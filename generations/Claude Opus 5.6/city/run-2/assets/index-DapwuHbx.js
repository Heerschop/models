(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var To=1e3,el=1001,tl=1002,dl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,N=2400,ft=2401,pt=2402,mt=3200,ht=`srgb`,P=`srgb-linear`,gt=`linear`,F=`srgb`,I=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,L(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:z,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new V,mn=new fn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new H,gn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vn=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:F,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function yn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xn,Sn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xn===void 0&&(xn=yt(`canvas`)),xn.width=e.width,xn.height=e.height;let t=xn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yn(t[e]/255)*255):t[e]=yn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Cn=0,wn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Tn(r[t].image)):e.push(Tn(r[t]))}else e=Tn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Tn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Sn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var En=0,er=new V,tr=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=el,i=el,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:En++}),this.uuid=rn(),this.name=``,this.source=new wn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case To:e.x-=Math.floor(e.x);break;case el:e.x=e.x<0?0:1;break;case tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case To:e.y-=Math.floor(e.y);break;case el:e.y=e.y<0?0:1;break;case tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1;var U=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new U(0,0,e,t),this.scissorTest=!1,this.viewport=new U(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new tr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dl,this.minFilter=dl,this.wrapR=el,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ar=class extends rr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ir(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},or=class extends tr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=dl,this.minFilter=dl,this.wrapR=el,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),i=1/sr.setFromMatrixColumn(e,1).length(),a=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lr,e,ur)}lookAt(e,t,n){let r=this.elements;return pr.subVectors(e,t),pr.lengthSq()===0&&(pr.z=1),pr.normalize(),dr.crossVectors(n,pr),dr.lengthSq()===0&&(Math.abs(n.z)===1?pr.x+=1e-4:pr.z+=1e-4,pr.normalize(),dr.crossVectors(n,pr)),dr.normalize(),fr.crossVectors(pr,dr),r[0]=dr.x,r[4]=fr.x,r[8]=pr.x,r[1]=dr.y,r[5]=fr.y,r[9]=pr.y,r[2]=dr.z,r[6]=fr.z,r[10]=pr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=sr.set(r[0],r[1],r[2]).length(),o=sr.set(r[4],r[5],r[6]).length(),s=sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),cr.copy(this);let c=1/a,l=1/o,u=1/s;return cr.elements[0]*=c,cr.elements[1]*=c,cr.elements[2]*=c,cr.elements[4]*=l,cr.elements[5]*=l,cr.elements[6]*=l,cr.elements[8]*=u,cr.elements[9]*=u,cr.elements[10]*=u,t.setFromRotationMatrix(cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new V,cr=new W,lr=new V(0,0,0),ur=new V(1,1,1),dr=new V,fr=new V,pr=new V,mr=new W,hr=new fn,gr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hr.setFromEuler(this),this.setFromQuaternion(hr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gr.DEFAULT_ORDER=`XYZ`;var _r=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},vr=0,yr=new V,br=new fn,xr=new W,Sr=new V,Cr=new V,wr=new V,Tr=new fn,Er=new V(1,0,0),ei=new V(0,1,0),ti=new V(0,0,1),ni={type:`added`},ri={type:`removed`},ii={type:`childadded`,child:null},ai={type:`childremoved`,child:null},oi=!0,si=!0,ci=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new gr,r=new fn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new H}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=oi,this.matrixWorldAutoUpdate=si,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.multiply(br),this}rotateOnWorldAxis(e,t){return br.setFromAxisAngle(e,t),this.quaternion.premultiply(br),this}rotateX(e){return this.rotateOnAxis(Er,e)}rotateY(e){return this.rotateOnAxis(ei,e)}rotateZ(e){return this.rotateOnAxis(ti,e)}translateOnAxis(e,t){return yr.copy(e).applyQuaternion(this.quaternion),this.position.add(yr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Er,e)}translateY(e){return this.translateOnAxis(ei,e)}translateZ(e){return this.translateOnAxis(ti,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Sr.copy(e):Sr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Cr,Sr,this.up):xr.lookAt(Sr,Cr,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),br.setFromRotationMatrix(xr),this.quaternion.premultiply(br.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,wr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Tr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),oi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),si=e}};ci.DEFAULT_UP=new V(0,1,0);var li=class extends ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ui={type:`move`},di=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ui)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new li;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vn.workingColorSpace){return this.r=e,this.g=t,this.b=n,vn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vn.workingColorSpace){if(e=an(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return vn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=fi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return vn.workingToColorSpace(gi.copy(this),e),Math.round(z(gi.r*255,0,255))*65536+Math.round(z(gi.g*255,0,255))*256+Math.round(z(gi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vn.workingColorSpace){vn.workingToColorSpace(gi.copy(this),t);let n=gi.r,r=gi.g,i=gi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vn.workingColorSpace){return vn.workingToColorSpace(gi.copy(this),t),e.r=gi.r,e.g=gi.g,e.b=gi.b,e}getStyle(e=ht){vn.workingToColorSpace(gi.copy(this),e);let t=gi.r,n=gi.g,r=gi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi),pi.s===0&&(pi.h=mi.h),mi.s===0&&(mi.h=pi.h);let n=on(pi.h,mi.h,t),r=on(pi.s,mi.s,t),i=on(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new G;G.NAMES=fi;var _i=class extends ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gr,this.environmentIntensity=1,this.environmentRotation=new gr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new V,Ti=new V,Ei=new V,ea=new V,ta=new U,na=new U,ra=new U,ia=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),vi.subVectors(e,t),r.cross(vi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){vi.subVectors(r,t),yi.subVectors(n,t),bi.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(yi),s=vi.dot(bi),c=yi.dot(yi),l=yi.dot(bi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)!==null&&xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,xi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,xi.x),s.addScaledVector(a,xi.y),s.addScaledVector(o,xi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ta.setScalar(0),na.setScalar(0),ra.setScalar(0),ta.fromBufferAttribute(e,t),na.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ta,i.x),a.addScaledVector(na,i.y),a.addScaledVector(ra,i.z),a}static isFrontFacing(e,t,n,r){return vi.subVectors(n,t),yi.subVectors(e,t),vi.cross(yi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),vi.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Si.subVectors(r,n),Ci.subVectors(i,n),Ti.subVectors(e,n);let s=Si.dot(Ti),c=Ci.dot(Ti);if(s<=0&&c<=0)return t.copy(n);Ei.subVectors(e,r);let l=Si.dot(Ei),u=Ci.dot(Ei);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Si,a);ea.subVectors(e,i);let f=Si.dot(ea),p=Ci.dot(ea);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ci,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return wi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(wi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Si,a).addScaledVector(Ci,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},aa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sa):sa.fromBufferAttribute(r,t),sa.applyMatrix4(e.matrixWorld),this.expandByPoint(sa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,sa),sa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ha),ga.subVectors(this.max,ha),la.subVectors(e.a,ha),ua.subVectors(e.b,ha),da.subVectors(e.c,ha),!ba(ya,la,ua,da,ga)))return!1;fa.subVectors(ua,la),pa.subVectors(da,ua),ma.subVectors(la,da);let t=[0,-fa.z,fa.y,0,-pa.z,pa.y,0,-ma.z,ma.y,fa.z,0,-fa.x,pa.z,0,-pa.x,ma.z,0,-ma.x,-fa.y,fa.x,0,-pa.y,pa.x,0,-ma.y,ma.x,0];return ba(t,la,ua,da,ga)?(_a.crossVectors(fa,pa),t=[_a.x,_a.y,_a.z],ba(t,la,ua,da,ga)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oa=[new V,new V,new V,new V,new V,new V,new V,new V],sa=new V,ca=new aa,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new V,va=new V,ya=[1,0,0,0,1,0,0,0,1];function ba(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){va.fromArray(e,a);let o=i.x*Math.abs(va.x)+i.y*Math.abs(va.y)+i.z*Math.abs(va.z),s=t.dot(va),c=n.dot(va),l=r.dot(va);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var xa=new V,Sa=new B,Ca=0,wa=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ca++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXY(t,Sa.x,Sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix4(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyNormalMatrix(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.transformDirection(e),this.setXYZ(t,xa.x,xa.y,xa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ta=class extends wa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ea=class extends wa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends wa{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new aa,to=new V,no=new V,ro=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new W,oo=new ci,so=new V,co=new aa,lo=new aa,uo=new V,fo=new V,po=new V,mo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ea:Ta)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new aa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new wa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new wa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new wa(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=new V,go=new V,_o=new H,vo=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ho.subVectors(n,t).cross(go.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ho),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_o.getNormalMatrix(e),r=this.coplanarPoint(ho).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yo=0,bo=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=I,this.stencilZFail=I,this.stencilZPass=I,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xo=new V,So=new V,Co=new V,wo=new V,e=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xo.copy(this.origin).addScaledVector(this.direction,t),xo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){So.copy(e).add(t).multiplyScalar(.5),Co.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(So);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Co),o=wo.dot(this.direction),s=-wo.dot(Co),c=wo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(So).addScaledVector(Co,d),f}intersectSphere(e,t){if(e.radius<0)return null;xo.subVectors(e.center,this.origin);let n=xo.dot(this.direction),r=xo.dot(xo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Eo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},es=new W,ts=new e,ns=new ro,rs=new V,is=new V,as=new V,os=new V,ss=new V,cs=new V,ls=new V,us=new B,ds=new B,fs=new B,ps=new U,ms=new U,hs=new V,gs=new V,_s=class extends ci{constructor(e=new mo,t=new Eo){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ms.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ps.fromBufferAttribute(a[e],t),o?ms.addScaledVector(ps,r):ms.addScaledVector(ps.sub(n),r))}n.add(ms)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ns.copy(n.boundingSphere),ns.applyMatrix4(i),ts.copy(e.ray).recast(e.near),ns.containsPoint(ts.origin)===!1&&(ts.intersectSphere(ns,rs)===null||ts.origin.distanceToSquared(rs)>(e.far-e.near)**2)||(es.copy(i).invert(),ts.copy(e.ray).applyMatrix4(es),(n.boundingBox===null||ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function vs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,is),e.getVertexAttribute(`position`,c,as),e.getVertexAttribute(`position`,l,os);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;gs.copy(s),gs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(gs);return c<n.near||c>n.far?null:{distance:c,point:gs.clone(),object:e}}(e,t,n,r,is,as,os,hs);if(u){let t=new V;ia.getBarycoord(hs,is,as,os,t),i&&(e.getVertexAttribute(`uv`,s,us),e.getVertexAttribute(`uv`,c,ds),e.getVertexAttribute(`uv`,l,fs),u.uv=new B().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,us),e.getVertexAttribute(`uv1`,c,ds),e.getVertexAttribute(`uv1`,l,fs),u.uv1=new B().addScaledVector(us,t.x).addScaledVector(ds,t.y).addScaledVector(fs,t.z)),o&&(e.getVertexAttribute(`normal`,s,ss),e.getVertexAttribute(`normal`,c,cs),e.getVertexAttribute(`normal`,l,ls),u.normal=new V().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ia.getNormal(is,as,os,n.normal),u.face=n,u.barycoord=t}return u}var ys=class extends tr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=dl,l=dl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bs=class extends wa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new W,Ss=new W,Cs=[],ws=new aa,Ts=new W,Es=new _s,ec=new ro,tc=class extends _s{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ts)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new aa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ws.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(ws)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xs),ec.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(ec)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Es.geometry=this.geometry,Es.material=this.material,Es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ec.copy(this.boundingSphere),ec.applyMatrix4(n),e.ray.intersectsSphere(ec)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xs),Ss.multiplyMatrices(n,xs),Es.matrixWorld=Ss,Es.raycast(e,Cs);for(let e=0,n=Cs.length;e<n;e++){let n=Cs[e];n.instanceId=i,n.object=this,t.push(n)}Cs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nc=new ro,rc=new B(.5,.5),ic=new V,ac=class{constructor(e=new vo,t=new vo,n=new vo,r=new vo,i=new vo,a=new vo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nc)}intersectsSprite(e){return nc.center.set(0,0,0),nc.radius=.7071067811865476+rc.distanceTo(e.center),nc.applyMatrix4(e.matrixWorld),this.intersectsSphere(nc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ic.x=r.normal.x>0?e.max.x:e.min.x,ic.y=r.normal.y>0?e.max.y:e.min.y,ic.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new W,sc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ac),n[e].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ac),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cc=class extends bo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lc=new W,uc=new e,dc=new ro,fc=new V,pc=class extends ci{constructor(e=new mo,t=new cc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(r),dc.radius+=i,e.ray.intersectsSphere(dc)===!1)return;lc.copy(r).invert(),uc.copy(e.ray).applyMatrix4(lc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);fc.fromBufferAttribute(l,n),mc(fc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)fc.fromBufferAttribute(l,a),mc(fc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function mc(e,t,n,r,i,a,o){let s=uc.distanceSqToPoint(e);if(s<n){let n=new V;uc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var hc=class extends tr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},gc=class extends tr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_c=class extends tr{constructor(e,t,n=m,r,i,a,o=dl,s=dl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=m,n=301,r,i,a=dl,o=dl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends tr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends mo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new V,g=new V;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Sc=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cc=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class e extends mo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(z(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(z(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ec=class extends Tc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new B){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends Ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nl=new V,rl=new V,il=new n,al=new n,ol=new n,sl=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(rl.subVectors(n[0],n[1]).add(n[0]),s=rl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(nl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=nl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),il.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),al.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ol.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(il.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),al.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ol.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(il.calc(o),al.calc(o),ol.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ll(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ul(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var r=class extends Tc{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Tc{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ul(e,n.x,r.x,i.x,a.x),ul(e,n.y,r.y,i.y,a.y),ul(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Tc{constructor(e=new B,t=new B){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tc{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Tc{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Tc{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(ll(e,n.x,r.x,i.x),ll(e,n.y,r.y,i.y),ll(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:sl,CubicBezierCurve:r,CubicBezierCurve3:fl,EllipseCurve:Ec,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:class extends Tc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new B){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(cl(a,o.x,s.x,c.x,l.x),cl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this}}}),vl=class e extends wc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yl=class e extends mo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=z(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`uv`,new K(o,2)),this.setAttribute(`normal`,new K(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},bl=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xl=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sl=class e extends mo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new V,f=new V,p=new V;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Cl=class e extends mo{constructor(e=new gl(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,s=new V,c=new B,l=new V,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new _l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function wl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(El(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(El(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Tl(e){let t={};for(let n=0;n<e.length;n++){let r=wl(e[n]);for(let e in r)t[e]=r[e]}return t}function El(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vn.workingColorSpace}var tu={clone:wl,merge:Tl},nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ru=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,iu=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nu,this.fragmentShader=ru,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},au=class extends iu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ou=class extends bo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},su=class extends ou{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new G(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new G(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new G(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return z(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ct(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},cu=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lu=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function uu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function du(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},pu=class extends fu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},hu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gu=class extends fu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=yu(n,t,g,y,r);i[p]=_u(x,o,_,b,m)}return i}};function _u(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function vu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function yu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_u(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=vu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var bu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=uu(t,this.TimeBufferType),this.values=uu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uu(e.times,Array),values:uu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),du(e.settings)&&(n.settings={inTangents:uu(e.settings.inTangents,Array),outTangents:uu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;du(this.settings)&&(xu(this.settings.inTangents,e),xu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;du(this.settings)&&(Su(this.settings.inTangents,e),Su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,du(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function xu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Su(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}bu.prototype.ValueTypeName=``,bu.prototype.TimeBufferType=Float32Array,bu.prototype.ValueBufferType=Float32Array,bu.prototype.DefaultInterpolation=lt;var Cu=class extends bu{constructor(e,t,n){super(e,t,n)}};Cu.prototype.ValueTypeName=`bool`,Cu.prototype.ValueBufferType=Array,Cu.prototype.DefaultInterpolation=ct,Cu.prototype.InterpolantFactoryMethodLinear=void 0,Cu.prototype.InterpolantFactoryMethodSmooth=void 0;var wu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};wu.prototype.ValueTypeName=`color`;var Tu=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};Tu.prototype.ValueTypeName=`number`;var Eu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ed=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}};ed.prototype.ValueTypeName=`quaternion`,ed.prototype.InterpolantFactoryMethodSmooth=void 0;var td=class extends bu{constructor(e,t,n){super(e,t,n)}};td.prototype.ValueTypeName=`string`,td.prototype.ValueBufferType=Array,td.prototype.DefaultInterpolation=ct,td.prototype.InterpolantFactoryMethodLinear=void 0,td.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends bu{constructor(e,t,n,r){super(e,t,n,r)}};nd.prototype.ValueTypeName=`vector`;var rd=class extends ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},id=new W,ad=new V,od=new V,sd=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ac,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new U(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ad.setFromMatrixPosition(e.matrixWorld),t.position.copy(ad),od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){id.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(id,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cd=new V,ld=new fn,ud=new V,dd=class extends ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cd,ld,ud),ud.x===1&&ud.y===1&&ud.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cd,ld,ud.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(cd,ld,ud),ud.x===1&&ud.y===1&&ud.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cd,ld,ud.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},fd=new V,pd=new B,md=new B,hd=class extends dd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fd.x,fd.y).multiplyScalar(-e/fd.z),fd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fd.x,fd.y).multiplyScalar(-e/fd.z)}getViewSize(e,t){return this.getViewBounds(e,pd,md),t.subVectors(md,pd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gd=class extends sd{constructor(){super(new hd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},_d=class extends rd{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new gd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},vd=class extends sd{constructor(){super(new hd(90,1,.5,500)),this.isPointLightShadow=!0}},yd=class extends rd{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new vd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bd=class extends dd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xd=class extends sd{constructor(){super(new bd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sd=class extends rd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new xd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Cd=class extends mo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},wd=-90,Td=1,Ed=class extends ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new hd(wd,Td,e,t);r.layers=this.layers,this.add(r);let i=new hd(wd,Td,e,t);i.layers=this.layers,this.add(i);let a=new hd(wd,Td,e,t);a.layers=this.layers,this.add(a);let o=new hd(wd,Td,e,t);o.layers=this.layers,this.add(o);let s=new hd(wd,Td,e,t);s.layers=this.layers,this.add(s);let c=new hd(wd,Td,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ef=class extends hd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tf=RegExp(`[\\[\\]\\.:\\/]`,`g`),nf=`[^\\[\\]\\.:\\/]`,rf=`((?:WC+[\\/:])*)`.replace(`WC`,nf),af=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,nf),of=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,nf),sf=RegExp(`^`+rf+`([^\\[\\]:\\/]+)?`+af+of+`$`),cf=[`material`,`materials`,`bones`,`map`],lf=[`__proto__`,`constructor`,`prototype`],uf=class{constructor(e,t,n){let r=n||df.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},df=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tf,``)}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lf.includes(r)||lf.includes(n.objectIndex)||lf.includes(i)||lf.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};df.Composite=uf,df.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},df.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},df.prototype.GetterByBindingType=[df.prototype._getValue_direct,df.prototype._getValue_array,df.prototype._getValue_arrayElement,df.prototype._getValue_toArray],df.prototype.SetterByBindingTypeAndVersioning=[[df.prototype._setValue_direct,df.prototype._setValue_direct_setNeedsUpdate,df.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[df.prototype._setValue_array,df.prototype._setValue_array_setNeedsUpdate,df.prototype._setValue_array_setMatrixWorldNeedsUpdate],[df.prototype._setValue_arrayElement,df.prototype._setValue_arrayElement_setNeedsUpdate,df.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[df.prototype._setValue_fromArray,df.prototype._setValue_fromArray_setNeedsUpdate,df.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};var ff=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),pf=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=z(e,-65504,65504),ff.floatView[0]=e;let t=ff.uint32View[0],n=t>>23&511;return ff.baseTable[n]+((t&8388607)>>ff.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return ff.uint32View[0]=ff.mantissaTable[ff.offsetTable[t]+(e&1023)]+ff.exponentTable[t],ff.floatView[0]}(e)}};function mf(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},_f=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new iu({name:`CubemapFromEquirect`,uniforms:wl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new _s(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ed(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ed(1,10,null),this._boxMesh=new _s(new bc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yf(e,t,n){return new _f(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function bf(e,t,n){return new iu({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xf(e){return bf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Sf(e){return bf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cf=256,wf=256,Tf=512,Ef=class{constructor(e){this._cubeMapGenerator=new vf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),Cf),s=Math.min(2*a,wf),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yf(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),wf),Tf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},ep={basic:{uniforms:Tl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:Tl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:Tl([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:Tl([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:Tl([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:Tl([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:Tl([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:Tl([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:Tl([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:Tl([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:Tl([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:Tl([J.common,J.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:Tl([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};ep.physical={uniforms:Tl([ep.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var tp={r:0,b:0,g:0},np=new W,rp=new H;rp.set(-1,0,0,0,1,0,0,0,1);function ip(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Ef(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(tp,eu(e)),n.buffers.color.setClear(tp.r,tp.g,tp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new _s(new bc(1,1,1),new iu({name:`BackgroundCubeMaterial`,uniforms:wl(ep.backgroundCube.uniforms),vertexShader:ep.backgroundCube.vertexShader,fragmentShader:ep.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(np.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rp),l.material.toneMapped=vn.getTransfer(i.colorSpace)!==F,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new _s(new bl(2,2),new iu({name:`BackgroundMaterial`,uniforms:wl(ep.background.uniforms),vertexShader:ep.background.vertexShader,fragmentShader:ep.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vn.getTransfer(i.colorSpace)!==F,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ap(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function op(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vo,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lp=256,up=3,dp=20,fp=256,pp=16,mp=3,hp=new V,gp=new G,_p=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gp));let h=new Ed(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lp,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yf(e,!1,!1),n=Math.log2(e)-up;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fp}u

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
	`),this._integrationMaterial=bf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mp)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _p(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _p(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _f(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ea:Ta)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cp(e,t,n){let r=new WeakMap,i=new U;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ir(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ep(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new au({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new _s(u,d),p=new bd(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _c(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var em=new tr,tm=new _c(1,1),nm=new vc(1),rm=new ir,im=new or,am=new hc,om=[],sm=[],cm=new Float32Array(16),lm=new Float32Array(9),um=new Float32Array(4);function dm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=om[i];if(a===void 0&&(a=new Float32Array(i),om[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function pm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function mm(e,t){let n=sm[t];n===void 0&&(n=new Int32Array(t),sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2fv(this.addr,t),pm(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fm(n,t))return;e.uniform3fv(this.addr,t),pm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4fv(this.addr,t),pm(n,t)}}function ym(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;um.set(r),e.uniformMatrix2fv(this.addr,!1,um),pm(n,r)}}function bm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;lm.set(r),e.uniformMatrix3fv(this.addr,!1,lm),pm(n,r)}}function xm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),pm(n,t)}else{if(fm(n,r))return;cm.set(r),e.uniformMatrix4fv(this.addr,!1,cm),pm(n,r)}}function Sm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2iv(this.addr,t),pm(n,t)}}function wm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fm(n,t))return;e.uniform3iv(this.addr,t),pm(n,t)}}function Tm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4iv(this.addr,t),pm(n,t)}}function Em(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fm(n,t))return;e.uniform2uiv(this.addr,t),pm(n,t)}}function th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fm(n,t))return;e.uniform3uiv(this.addr,t),pm(n,t)}}function nh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fm(n,t))return;e.uniform4uiv(this.addr,t),pm(n,t)}}function rh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ih(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?rh(tm):em,n.setTexture2D(t||a,i)}function ah(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||im,i)}function oh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?rh(nm):am,n.setTextureCube(t||a,i)}function sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rm,i)}function ch(e,t){e.uniform1fv(this.addr,t)}function lh(e,t){let n=dm(t,this.size,2);e.uniform2fv(this.addr,n)}function uh(e,t){let n=dm(t,this.size,3);e.uniform3fv(this.addr,n)}function dh(e,t){let n=dm(t,this.size,4);e.uniform4fv(this.addr,n)}function fh(e,t){let n=dm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ph(e,t){let n=dm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mh(e,t){let n=dm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function hh(e,t){e.uniform1iv(this.addr,t)}function gh(e,t){e.uniform2iv(this.addr,t)}function _h(e,t){e.uniform3iv(this.addr,t)}function vh(e,t){e.uniform4iv(this.addr,t)}function yh(e,t){e.uniform1uiv(this.addr,t)}function bh(e,t){e.uniform2uiv(this.addr,t)}function xh(e,t){e.uniform3uiv(this.addr,t)}function Sh(e,t){e.uniform4uiv(this.addr,t)}function Ch(e,t,n){let r=this.cache,i=t.length,a=mm(n,i),o;fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?rh(tm):em;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wh(e,t,n){let r=this.cache,i=t.length,a=mm(n,i);fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||im,a[e])}function Th(e,t,n){let r=this.cache,i=t.length,a=mm(n,i),o;fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?rh(nm):am;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Eh(e,t,n){let r=this.cache,i=t.length,a=mm(n,i);fm(r,a)||(e.uniform1iv(this.addr,a),pm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rm,a[e])}var eg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return hm;case 35664:return gm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return xm;case 5124:case 35670:return Sm;case 35667:case 35671:return Cm;case 35668:case 35672:return wm;case 35669:case 35673:return Tm;case 5125:return Em;case 36294:return eh;case 36295:return th;case 36296:return nh;case 35678:case 36198:case 36298:case 36306:case 35682:return ih;case 35679:case 36299:case 36307:return ah;case 35680:case 36300:case 36308:case 36293:return oh;case 36289:case 36303:case 36311:case 36292:return sh}}(t.type)}},tg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ch;case 35664:return lh;case 35665:return uh;case 35666:return dh;case 35674:return fh;case 35675:return ph;case 35676:return mh;case 5124:case 35670:return hh;case 35667:case 35671:return gh;case 35668:case 35672:return _h;case 35669:case 35673:return vh;case 5125:return yh;case 36294:return bh;case 36295:return xh;case 36296:return Sh;case 35678:case 36198:case 36298:case 36306:case 35682:return Ch;case 35679:case 36299:case 36307:return wh;case 35680:case 36300:case 36308:case 36293:return Th;case 36289:case 36303:case 36311:case 36292:return Eh}}(t.type)}},ng=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},rg=/(\w+)(\])?(\[|\.)?/g;function ig(e,t){e.seq.push(t),e.map[t.id]=t}function ag(e,t,n){let r=e.name,i=r.length;for(rg.lastIndex=0;;){let a=rg.exec(r),o=rg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ig(n,l===void 0?new eg(s,e,t):new tg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ng(s),ig(n,e)),n=e}}}var og=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ag(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function sg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var cg=37297,lg=0,ug=new H;function dg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var fg={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},pg=new V;function mg(e){return e!==``}function hg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function gg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function vg(e){return e.replace(_g,yg)}function yg(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return vg(n)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xg(e){return e.replace(bg,Sg)}function Sg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Cg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var wg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Tg={302:`ENVMAP_MODE_REFRACTION`},Eg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function e_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return wg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Tg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Eg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(mg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(mg).join(`
`)).length>0&&(g+=`
`)):(h=[Cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(mg).join(`
`),g=[Cg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fg[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){vn._getMatrix(ug,vn.workingColorSpace,e);let t=`mat3( ${ug.elements.map(e=>e.toFixed(4))} )`;switch(vn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vn.getLuminanceCoefficients(pg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${pg.x.toFixed(4)}, ${pg.y.toFixed(4)}, ${pg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(mg).join(`
`)),o=vg(o),o=hg(o,n),o=gg(o,n),s=vg(s),s=hg(s,n),s=gg(s,n),o=xg(o),s=xg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=sg(i,i.VERTEX_SHADER,v),x=sg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dg(i,b,`vertex`),n=dg(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new og(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,cg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var t_=0,n_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new r_(e),t.set(e,n)),n}},r_=class{constructor(e){this.id=t_++,this.code=e,this.usedTimes=0}};function i_(e,t,n,r,i,a){let o=new _r,s=new n_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ep[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:vn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&vn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&vn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ep[t];n=tu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new e_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function a_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function o_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function c_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||o_),r.length>1&&r.sort(t||s_),i.length>1&&i.sort(t||s_)}}}function l_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new c_,e.set(t,[i])):n>=r.length?(i=new c_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function u_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new G};break;case`SpotLight`:n={position:new V,direction:new V,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var d_=0;function f_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p_(e){let t=new u_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m_(e){let t=new p_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m_(e),t.set(n,[a])):r>=i.length?(a=new m_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`,v_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],y_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],b_=new W,x_=new V,S_=new V;function C_(e,t,n){let r=new ac,i=new B,a=new B,s=new U,c=new cu,l=new lu,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new iu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:g_,fragmentShader:__}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new mo;v.setAttribute(`position`,new wa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _s(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new rr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new _c(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=dl,f.map.depthTexture.magFilter=dl}else u.isPointLight?(f.map=new _f(i.x),f.map.depthTexture=new vc(i.x,m)):(f.map=new rr(i.x,i.y),f.map.depthTexture=new _c(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=dl,f.map.depthTexture.magFilter=dl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x_.setFromMatrixPosition(u.matrixWorld),e.position.copy(x_),S_.copy(e.position),S_.add(v_[t]),e.up.copy(y_[t]),e.lookAt(S_),e.updateMatrixWorld(),n.makeTranslation(-x_.x,-x_.y,-x_.z),b_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(b_,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w_(e,t){let n=new function(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new U().fromArray(re),M=new U().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T_(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new B,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:vn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[To]:e.REPEAT,[el]:e.CLAMP_TO_EDGE,[tl]:e.MIRRORED_REPEAT},le={[dl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=dl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:dl),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=vn.getPrimaries(vn.workingColorSpace),r=i.colorSpace===``?null:vn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=mf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=mf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function E_(e,t){return{convert:function(n,r=``){let i,a=vn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t1=`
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

}`,n1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new iu({vertexShader:e1,fragmentShader:t1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _s(new bl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},r1=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new n1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new B,ee=null,k=null,te=new hd;te.viewport=new U;let ne=new hd;ne.viewport=new U;let A=[te,ne],j=new ef,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new di,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _c(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new hf;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new hd,o.layers.enable(n),o.viewport=new U,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},i1=new W,a1=new H;a1.set(-1,0,0,0,1,0,0,0,1);function o1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(a1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function s1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var c1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),l1=null,u1=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new U,_e=new U,ve=null,ye=new G(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new U(0,0,xe,Se),et=new U(0,0,xe,Se),tt=!1,nt=new ac,rt=new sc,it=!1,at=!1,ot=new W,st=new V,ct=new U,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,I,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,z,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,B,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function un(){pt=new yp(N),pt.init(),sn=new E_(N,pt),mt=new sp(N,pt,e,sn),P=new w_(N,pt),mt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new Sp(N),F=new a_,I=new T_(N,pt,P,F,mt,sn,gt),_t=new vp(M),bt=new gf(N),cn=new ap(N,bt),St=new bp(N,bt,gt,cn),Ct=new wp(N,St,bt,cn,gt),z=new Cp(N,mt,I),tn=new cp(F),wt=new i_(M,_t,pt,mt,cn,tn),Tt=new o1(M,F),Et=new l_,en=new h_(pt),rn=new ip(M,_t,P,Ct,S,u),nn=new C_(M,Ct,mt),ln=new s1(N,gt,mt,P),an=new op(N,pt,gt),on=new xp(N,pt,gt),gt.programs=wt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=Et,M.shadowMap=nn,M.state=P,M.info=gt}C!==1009&&(ae=new Ep(C,t.width,t.height,s,r,i));let dn=new r1(M,N);function B(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),oe=!0}function fn(){xt(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),gt.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function H(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=dn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,B,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ae!==null&&ae.dispose(),rn.dispose(),Et.dispose(),en.dispose(),I.dispose(),F.dispose(),_t.dispose(),Ct.dispose(),St.dispose(),cn.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,gn),dn.removeEventListener(`sessionend`,_n),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),I.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:vn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):En(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,I),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,I),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,I),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,I)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,I),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,I),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&z.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(l1===null&&(l1=new ys(c1,16,16,ee,g),l1.name=`DFG_LUT`,l1.minFilter=o,l1.magFilter=o,l1.wrapS=el,l1.wrapT=el,l1.generateMipmaps=!1,l1.needsUpdate=!0),l1)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Tt.refreshFogUniforms(k,a),Tt.refreshMaterialUniforms(k,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}og.upload(N,er(b),k,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(og.upload(N,er(b),k,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=St.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let _,v=an;if(l!==null&&(_=bt.get(l),(v=on).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?bt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=en.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=tn.init(this.clippingPlanes,at))===!0&&tn.setGlobalState(this.clippingPlanes,t),se!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){yn.stop()}function _n(){yn.start()}let yn=new hf;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=Ct.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ct.z,s,t)}}else a.visible&&A.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&tn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&rn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&tn.setGlobalState(M.clippingPlanes,r),Cn(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=wt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=og.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){hn=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,gn),dn.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=en.get(e,ie.length),j.init(t),j.state.textureUnits=I.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,vt,t.reversedDepth),at=this.localClippingEnabled,it=tn.init(this.clippingPlanes,at),A=Et.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,M.sortObjects)}bn(e,t,0,M.sortObjects),A.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(we,Te),(ut=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),it===!0&&tn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ut&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(A,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ut&&rn.render(e),xn(A,e,t)}pe!==null&&fe===0&&(I.updateMultisampleRenderTarget(pe),I.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],I.setTextureUnits(j.state.textureUnits),it===!0&&tn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vn._getDrawingBufferColorSpace(e),t.unpackColorSpace=vn._getUnpackColorSpace()}},d1=new bd(-1,1,1,-1,0,1),f1=new class extends mo{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},p1=class{constructor(e){this._mesh=new _s(f1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,d1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},m1=`
uniform sampler2D uNoise; // rgba: four independent tileable fbm fields

float hash11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 hash22(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
`,h1=`
uniform vec3 uSunDir;
uniform vec3 uSunColor;     // radiance of the direct sun after the clouds have had their say
uniform vec3 uSkyZenith;
uniform vec3 uSkyHorizon;
uniform vec3 uGlowColor;    // light bleeding around the horizon beneath the sun
uniform vec3 uFogColor;
uniform vec4 uFogParams;    // density at ground, falloff per metre, distance haze, sun scatter
uniform float uTime;

float phaseHG(float mu, float g){ float g2 = g * g; return (1. - g2) / (12.566 * pow(max(1. + g2 - 2. * g * mu, 1e-4), 1.5)); }

// Sky radiance without clouds or disc; cheap enough to use as image-based ambient light.
vec3 skyBase(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uSkyHorizon, uSkyZenith, pow(h, .42));
  float mu = max(dot(d, uSunDir), 0.);
  float az = pow(max(dot(normalize(vec3(d.x, 0., d.z) + 1e-5), normalize(vec3(uSunDir.x, 0., uSunDir.z))), 0.), 3.);
  c += uGlowColor * (exp(-h * 7.) * az * .75 + pow(mu, 9.) * .55);
  return c;
}

// Height fog with an analytic integral. Returns in-scattered light (rgb) and transmittance (a).
vec4 atmosphere(vec3 from, vec3 to){
  vec3 d = to - from;
  float L = max(length(d), 1e-3);
  d /= L;
  float k = uFogParams.y * d.y;
  float x = k * L;
  float od = uFogParams.x * exp(-uFogParams.y * max(from.y, 0.)) * L * (abs(x) < 1e-3 ? 1. - .5 * x : (1. - exp(-clamp(x, -60., 60.))) / x);
  od += uFogParams.z * L;
  float T = exp(-max(od, 0.));
  float mu = dot(d, uSunDir);
  vec3 sky = skyBase(vec3(d.x, max(d.y, .02), d.z));
  vec3 c = mix(uFogColor, sky, smoothstep(150., 1600., L) * .8);
  c += (uSunColor * .5 + uGlowColor) * uFogParams.w * (phaseHG(mu, .72) + .05);
  return vec4(c * (1. - T), T);
}
`,g1=`
uniform highp sampler3D uFieldA; // rgb steady signs, a: warm lamps
uniform highp sampler3D uFieldB; // rgb signs that flicker
uniform vec3 uFieldMin;
uniform vec3 uFieldSize;
uniform vec4 uNeon;       // steady, flicker, lamps, unused

vec3 lightField(vec3 p){
  vec3 q = (p - uFieldMin) / uFieldSize;
  vec3 e = smoothstep(vec3(0.), vec3(.03), q) * smoothstep(vec3(0.), vec3(.03), 1. - q);
  float w = e.x * e.y * e.z;
  if (w <= 0.) return vec3(0.);
  vec4 a = texture(uFieldA, q);
  vec3 b = texture(uFieldB, q).rgb;
  return (a.rgb * uNeon.x + b * uNeon.y + a.a * vec3(.58, .80, 1.) * uNeon.z) * w;
}
`,_1=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,v1=`
uniform highp sampler2D tDepth;
uniform vec4 uLens; // near, far, tan(fovY/2)*aspect, tan(fovY/2)
float linDepth(float z){ return uLens.x * uLens.y / (uLens.y - z * (uLens.y - uLens.x)); }
float depthAt(vec2 uv){ return linDepth(textureLod(tDepth, uv, 0.).r); }
vec3 viewPos(vec2 uv, float d){ return vec3((uv * 2. - 1.) * uLens.zw * d, -d); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
float luma(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
`,y1=`
varying vec2 vUv; ${v1}
uniform vec2 uTexel; uniform float uFrame; uniform vec3 uAO; // radius, distance scale, power
void main(){
  float d = depthAt(vUv);
  if (d > uLens.y * .5) { gl_FragColor = vec4(1.); return; }
  vec3 P = viewPos(vUv, d);
  vec2 e = uTexel;
  float dr = depthAt(vUv + vec2(e.x, 0.)), dl = depthAt(vUv - vec2(e.x, 0.)), du = depthAt(vUv + vec2(0., e.y)), dd = depthAt(vUv - vec2(0., e.y));
  vec3 dx = abs(dr - d) < abs(d - dl) ? viewPos(vUv + vec2(e.x, 0.), dr) - P : P - viewPos(vUv - vec2(e.x, 0.), dl);
  vec3 dy = abs(du - d) < abs(d - dd) ? viewPos(vUv + vec2(0., e.y), du) - P : P - viewPos(vUv - vec2(0., e.y), dd);
  vec3 N = normalize(cross(dx, dy));
  float R = uAO.x + d * uAO.y;
  vec2 rad = R / (uLens.zw * d) * .5;
  rad *= min(1., .22 / max(rad.x, rad.y));
  float phi = ign(gl_FragCoord.xy + uFrame * 5.588) * 6.2831853, occ = 0.;
  for (int i = 0; i < 10; i++) {
    float r = sqrt((float(i) + fract(phi * 3.7)) / 10.), a = float(i) * 2.399963 + phi;
    vec2 uv = vUv + vec2(cos(a), sin(a)) * r * rad;
    vec3 v = viewPos(uv, depthAt(uv)) - P;
    float vv = dot(v, v), vn = dot(v, N) - .015 * d * .05 - .004;
    float f = max(1. - vv / (R * R), 0.);
    occ += f * f * max(vn, 0.) / (sqrt(vv) + 1e-4);
  }
  gl_FragColor = vec4(pow(clamp(1. - occ * .42, 0., 1.), uAO.z), clamp(d / uLens.y, 0., 1.), 0., 1.);
}`,b1=`
varying vec2 vUv; ${v1} ${m1} ${h1} ${g1}
uniform mat4 uCamWorld; uniform vec3 uCamPos; uniform float uFrame;
uniform vec4 uVol;       // mist density, neon scatter, shaft strength, bank density
uniform vec4 uVolRange;  // distance, mist height, bank altitude, bank thickness
uniform vec4 uLampPos;   // robot lamp: position, intensity
uniform vec3 uLampDir;
uniform vec4 uGlowPos;   // hologram / window: position, intensity
uniform vec3 uGlowCol;
uniform mediump sampler2DShadow uShadow; uniform mat4 uShadowMat; uniform float uShadowOn;

float mist(vec3 p){
  vec2 w = uTime * vec2(.35, .8);
  float n = texture(uNoise, (p.xz + w * 2. + p.y * vec2(.7, .4)) * .012).r * .6 + texture(uNoise, (p.xz - w + p.yy * 1.3) * .041).g * .4;
  float low = exp(-max(p.y, 0.) / uVolRange.y) * (.35 + 1.3 * smoothstep(.38, .66, n));
  float bank = 0.;
  if (uVol.w > 0.) {
    float b = texture(uNoise, (p.xz + w * 3.) * .00115).r * .62 + texture(uNoise, (p.xz - w * 4. + p.y * 1.4) * .0047).g * .30 + texture(uNoise, (p.xz + p.y * 2.) * .019).b * .10;
    float h = (p.y - uVolRange.z - (b - .5) * uVolRange.w * 1.7) / uVolRange.w;
    bank = smoothstep(.41, .60, b) * exp(-h * h) * uVol.w;
  }
  return low * uVol.x + bank;
}
void main(){
  float z = textureLod(tDepth, vUv, 0.).r, d = linDepth(z);
  vec3 vp = viewPos(vUv, 1.);
  vec3 dir = mat3(uCamWorld) * vp; float k = length(dir); dir /= k;
  float L = min(d * k, uVolRange.x);
  float jit = fract(ign(gl_FragCoord.xy) + uFrame * .61803);
  vec3 S = vec3(0.); float T = 1., prev = 0.;
  float mu = dot(dir, uSunDir), ph = phaseHG(mu, .70) + .035;
  vec3 far = skyBase(vec3(dir.x, max(dir.y, .02), dir.z)); // distant mist takes the colour of the haze it dissolves into
  for (int i = 0; i < STEPS; i++) {
    float t = L * pow((float(i) + jit) / float(STEPS), 1.7), dt = t - prev; prev = t;
    if (i == 0) dt = t * .7;
    vec3 p = uCamPos + dir * t;
    if (p.y < 0.) break;
    float rho = mist(p);
    vec3 Li = mix(uFogColor, far, smoothstep(150., 1300., t) * .9) * (1. + .5 * smoothstep(0., 160., p.y)) * 1.15;
    Li += lightField(p) * uVol.y * .42;
    if (uShadowOn > 0.) {
      vec4 s = uShadowMat * vec4(p, 1.); vec3 sc = s.xyz / s.w;
      float vis = all(greaterThan(sc.xy, vec2(0.))) && all(lessThan(sc.xy, vec2(1.))) ? texture(uShadow, vec3(sc.xy, sc.z - .0012)) : 1.;
      Li += uSunColor * ph * vis * uVol.z;
    }
    if (uLampPos.w > 0.) {
      vec3 v = p - uLampPos.xyz; float r = length(v); float c = dot(v / max(r, 1e-3), uLampDir);
      Li += vec3(.80, .92, 1.) * uLampPos.w * smoothstep(.90, .985, c) / (r * r * .5 + .35) ;
    }
    if (uGlowPos.w > 0.) { vec3 v = p - uGlowPos.xyz; Li += uGlowCol * uGlowPos.w / (dot(v, v) * 1.6 + .6); }
    float a = 1. - exp(-rho * dt);
    S += Li * a * T; T *= 1. - a;
    if (T < .02) break;
  }
  gl_FragColor = vec4(S, T);
}`,x1=`
varying vec2 vUv; ${v1}
uniform sampler2D tScene, tAO, tVol; uniform vec2 uVolTexel, uAOTexel; uniform vec3 uAOMix; // strength, fade near, fade far
void main(){
  vec3 c = textureLod(tScene, vUv, 0.).rgb;
  float d = depthAt(vUv);
  // joint-bilateral upsampling keeps fog from bleeding across silhouettes
  vec2 b = floor(vUv / uVolTexel - .5), f = vUv / uVolTexel - .5 - b; vec4 v = vec4(0.); float w = 0.;
  for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
    vec2 o = vec2(x, y), uv = (b + o + .5) * uVolTexel;
    float g = mix(1. - f.x, f.x, o.x) * mix(1. - f.y, f.y, o.y) * (1e-3 + 1. / (1. + abs(depthAt(uv) - d) / (d * .02 + .02) * 4.));
    v += textureLod(tVol, uv, 0.) * g; w += g;
  }
  v /= w;
  float ao = 0., aw = 0.; float dn = d / uLens.y;
  for (int y = -1; y <= 2; y++) for (int x = -1; x <= 2; x++) {
    vec2 a = textureLod(tAO, vUv + (vec2(x, y) - .5) * uAOTexel, 0.).rg; float g = 1. / (1e-3 + abs(a.y - dn) / (dn + 1e-5) * 40. + .08);
    ao += a.x * g; aw += g;
  }
  ao /= aw;
  float k = uAOMix.x * (1. - smoothstep(uAOMix.y, uAOMix.z, d)) * (1. - smoothstep(.8, 4., luma(c)));
  c *= mix(1., ao, k);
  gl_FragColor = vec4(min(c * v.a + v.rgb, vec3(400.)), 1.);
}`,S1=`
varying vec2 vUv; ${v1}
uniform sampler2D tNow, tHistory; uniform mat4 uReproject; uniform vec2 uTexel, uJitter; uniform float uBlend;
vec3 enc(vec3 c){ return c / (1. + luma(c)); }
vec3 dec(vec3 c){ return c / max(1. - luma(c), 1e-4); }
vec3 history(vec2 uv){ // Catmull-Rom, five taps
  vec2 s = uv / uTexel, c = floor(s - .5) + .5, f = s - c;
  vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f);
  vec2 w12 = w1 + w2, p0 = (c - 1.) * uTexel, p3 = (c + 2.) * uTexel, p12 = (c + w2 / w12) * uTexel;
  vec3 r = textureLod(tHistory, vec2(p12.x, p0.y), 0.).rgb * w12.x * w0.y + textureLod(tHistory, vec2(p0.x, p12.y), 0.).rgb * w0.x * w12.y
    + textureLod(tHistory, p12, 0.).rgb * w12.x * w12.y + textureLod(tHistory, vec2(p3.x, p12.y), 0.).rgb * w3.x * w12.y + textureLod(tHistory, vec2(p12.x, p3.y), 0.).rgb * w12.x * w3.y;
  return max(r / (w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y), 0.);
}
void main(){
  vec3 m1 = vec3(0.), m2 = vec3(0.), now = vec3(0.); float best = 1.; vec2 bo = vec2(0.); float ws = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y); vec3 c = enc(textureLod(tNow, vUv + o * uTexel, 0.).rgb);
    m1 += c; m2 += c * c;
    vec2 q = o - uJitter; float w = exp(-dot(q, q) * 2.1); now += c * w; ws += w;
    float z = textureLod(tDepth, vUv + o * uTexel, 0.).r; if (z < best) { best = z; bo = o; }
  }
  now /= ws; m1 /= 9.; vec3 sd = sqrt(max(m2 / 9. - m1 * m1, 0.));
  vec4 q = uReproject * vec4((vUv + bo * uTexel) * 2. - 1., best * 2. - 1., 1.);
  vec2 prev = q.xy / q.w * .5 + .5 - bo * uTexel;
  if (uBlend >= 1. || any(lessThan(prev, vec2(0.))) || any(greaterThan(prev, vec2(1.)))) { gl_FragColor = vec4(dec(now), 1.); return; }
  vec3 h = enc(history(prev)), e = sd * 1.15 + 1e-4, dlt = h - m1, a = abs(dlt / e);
  float mx = max(a.x, max(a.y, a.z)); h = mx > 1. ? m1 + dlt / mx : h;
  float speed = length((prev - vUv) / uTexel);
  gl_FragColor = vec4(dec(mix(h, now, clamp(uBlend + speed * .004, 0., .25))), 1.);
}`,C1=`
uniform vec4 uFocus; // focus distance, aperture (px at infinity), max radius px, near softness
float coc(float d){ return clamp((d - uFocus.x) / max(d, .05) * uFocus.y * (d < uFocus.x ? uFocus.w : 1.), -uFocus.z, uFocus.z); }`,w1=`
varying vec2 vUv; ${v1} ${C1}
uniform sampler2D tNow; uniform vec2 uTexel;
void main(){
  vec3 c = vec3(0.); float w = 0., cc = 0., far = 0.;
  for (int i = 0; i < 4; i++) {
    vec2 uv = vUv + (vec2(i & 1, i >> 1) - .5) * uTexel; vec3 s = textureLod(tNow, uv, 0.).rgb; float k = coc(depthAt(uv));
    float g = 1. / (1. + luma(s) * .25); c += s * g; w += g; cc += k * .25;
  }
  gl_FragColor = vec4(c / w, cc);
}`,T1=`
varying vec2 vUv; ${v1} ${C1}
uniform sampler2D tNow; uniform vec2 uTexel; uniform float uFrame;
void main(){
  vec4 o = textureLod(tNow, vUv, 0.); float base = o.a;
  vec3 sum = o.rgb; float w = 1.; vec3 near = vec3(0.); float nw = 0.;
  float rot = ign(gl_FragCoord.xy) * 6.2831853;
  float R = uFocus.z * .5;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)), a = float(i) * 2.399963 + rot * .35;
    vec2 off = vec2(cos(a), sin(a)) * vec2(.86, 1.12) * r * R; // slightly squeezed, like an anamorphic iris
    vec4 s = textureLod(tNow, vUv + off * uTexel, 0.);
    float sc = abs(s.a) * .5, dist = r * R;
    float bright = 1. + min(luma(s.rgb), 12.) * .30;
    float lim = s.a > base + 1. ? min(sc, max(abs(base) * .5, 0.) + 1.) : sc; // the background never spills over focus
    float g = smoothstep(dist - 1.2, dist + .2, lim) * bright / (1. + sc * .06);
    sum += s.rgb * g; w += g;
    if (s.a < -1.) { float n = smoothstep(dist - 1.2, dist + .2, sc); near += s.rgb * n * bright; nw += n * bright; }
  }
  vec3 c = sum / w; float na = clamp(nw / float(TAPS) * 2.6, 0., 1.);
  c = mix(c, near / max(nw, 1e-3), na * step(base, 1e6));
  gl_FragColor = vec4(c, max(na, smoothstep(.6, 2.6, abs(base))));
}`,E1=`
varying vec2 vUv; uniform sampler2D tNow, tBlur; uniform float uOn;
void main(){ vec3 c = textureLod(tNow, vUv, 0.).rgb; if (uOn > 0.) { vec4 b = textureLod(tBlur, vUv, 0.); c = mix(c, b.rgb, b.a); } gl_FragColor = vec4(c, 1.); }`,e0=`
varying vec2 vUv; uniform sampler2D tNow; uniform vec2 uTexel; uniform float uFirst;
float lu(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
vec3 s(float x, float y){ return textureLod(tNow, vUv + vec2(x, y) * uTexel, 0.).rgb; }
vec3 g4(vec3 a, vec3 b, vec3 c, vec3 d){ if (uFirst < .5) return (a + b + c + d) * .25;
  float wa = 1. / (1. + lu(a)), wb = 1. / (1. + lu(b)), wc = 1. / (1. + lu(c)), wd = 1. / (1. + lu(d)); return (a * wa + b * wb + c * wc + d * wd) / (wa + wb + wc + wd); }
void main(){
  vec3 a = s(-2., 2.), b = s(0., 2.), c = s(2., 2.), d = s(-2., 0.), e = s(0., 0.), f = s(2., 0.), g = s(-2., -2.), h = s(0., -2.), i = s(2., -2.);
  vec3 j = s(-1., 1.), k = s(1., 1.), l = s(-1., -1.), m = s(1., -1.);
  vec3 r = g4(j, k, l, m) * .5 + (g4(a, b, d, e) + g4(b, c, e, f) + g4(d, e, g, h) + g4(e, f, h, i)) * .125;
  gl_FragColor = vec4(max(r, 0.), 1.);
}`,t0=`
varying vec2 vUv; uniform sampler2D tNow, tHigh; uniform vec2 uTexel; uniform float uMix;
vec3 s(float x, float y){ return textureLod(tNow, vUv + vec2(x, y) * uTexel, 0.).rgb; }
void main(){
  vec3 r = s(0., 0.) * 4. + (s(1., 0.) + s(-1., 0.) + s(0., 1.) + s(0., -1.)) * 2. + s(1., 1.) + s(-1., 1.) + s(1., -1.) + s(-1., -1.);
  gl_FragColor = vec4(mix(textureLod(tHigh, vUv, 0.).rgb, r / 16., uMix), 1.);
}`,n0=`
varying vec2 vUv; uniform sampler2D tNow; uniform vec2 uTexel; uniform float uStride;
void main(){ vec3 c = vec3(0.); float w = 0.; for (int i = -7; i <= 7; i++) { float f = float(i), g = exp(-f * f * .055); vec3 s = textureLod(tNow, vUv + vec2(f * uStride * uTexel.x, 0.), 0.).rgb;
  if (uStride < 2.5) s = max(s - .9, 0.); c += s * g; w += g; } gl_FragColor = vec4(c / w, 1.); }`,r0=`
varying vec2 vUv; ${v1} uniform sampler2D tScene; uniform vec3 uSunScreen;
void main(){
  float z = textureLod(tDepth, vUv, 0.).r; vec3 c = textureLod(tScene, vUv, 0.).rgb;
  vec2 d = (vUv - uSunScreen.xy) * vec2(uLens.z / uLens.w, 1.); float r = length(d);
  gl_FragColor = vec4(step(.99999, z) * min(c, vec3(9.)) * exp(-r * 1.9), 1.);
}`,i0=`
varying vec2 vUv; ${v1} uniform sampler2D tNow; uniform vec3 uSunScreen; uniform float uLength, uFrame;
void main(){
  vec2 v = (uSunScreen.xy - vUv) * uLength / 14.; vec2 uv = vUv + v * ign(gl_FragCoord.xy + uFrame * 3.1); vec3 c = vec3(0.); float w = 0.;
  for (int i = 0; i < 14; i++) { float g = 1. - float(i) / 18.; c += textureLod(tNow, uv, 0.).rgb * g; w += g; uv += v; }
  gl_FragColor = vec4(c / w, 1.);
}`,a0=`
varying vec2 vUv;
uniform sampler2D tNow, tBloom, tStreak, tRays, tFrozen;
uniform vec2 uTexel; uniform float uSeed, uExposure, uFade, uDissolve, uAspect;
uniform vec4 uGrade;   // warmth, saturation, contrast, lift
uniform vec4 uOptics;  // bloom, streak, rays, vignette
uniform vec3 uShadowTint, uHighTint;

const mat3 AGX_IN = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
const mat3 AGX_OUT = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
vec3 agx(vec3 v){
  v = AGX_IN * max(v, 1e-10);
  v = clamp((log2(v) + 12.47393) / (4.026069 + 12.47393), 0., 1.);
  vec3 x2 = v * v, x4 = x2 * x2;
  v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232;
  return v;
}
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 lens(sampler2D t, vec2 uv){
  vec2 c = uv - .5; vec2 o = c * dot(c, c) * .0052;
  vec3 m; vec4 g = textureLod(t, uv, 0.); m.g = g.g; m.r = textureLod(t, uv + o, 0.).r; m.b = textureLod(t, uv - o, 0.).b;
  vec3 n = textureLod(t, uv + vec2(uTexel.x, 0.), 0.).rgb, s = textureLod(t, uv - vec2(uTexel.x, 0.), 0.).rgb, e = textureLod(t, uv + vec2(0., uTexel.y), 0.).rgb, w = textureLod(t, uv - vec2(0., uTexel.y), 0.).rgb;
  vec3 lo = min(min(n, s), min(e, w)), hi = max(max(n, s), max(e, w));
  return clamp(m + (m - (n + s + e + w) * .25) * .42, min(lo, m), max(hi, m) );
}
void main(){
  vec3 c = lens(tNow, vUv);
  if (uDissolve < 1.) c = mix(textureLod(tFrozen, vUv, 0.).rgb, c, uDissolve);
  c = mix(c, textureLod(tBloom, vUv, 0.).rgb, uOptics.x);
  c += textureLod(tStreak, vUv, 0.).rgb * vec3(.55, .8, 1.15) * uOptics.y;
  c += textureLod(tRays, vUv, 0.).rgb * uOptics.z;
  vec2 q = (vUv - .5) * vec2(min(uAspect, 2.) * .62, 1.);
  c *= mix(1., smoothstep(1.02, .12, length(q)), uOptics.w);
  c *= uExposure;
  c *= mix(vec3(1.), vec3(1.10, 1., .84), uGrade.x);
  c = agx(c);
  // split tone, contrast around mid grey, saturation
  float l = dot(c, vec3(.2126, .7152, .0722));
  c = mix(vec3(.44), c, uGrade.z);
  c = mix(vec3(l), c, uGrade.y);
  c *= mix(uShadowTint, uHighTint, smoothstep(.08, .72, l));
  c += uGrade.w * uShadowTint * (1. - l) * .5;
  c = AGX_OUT * c; // display-encoded from here on
  float g = hash(gl_FragCoord.xy + fract(uSeed) * 917.) + hash(gl_FragCoord.xy * 1.37 + fract(uSeed * 1.7) * 431.) - 1.;
  c += g * (.030 * (1. - smoothstep(.25, 1., l)) + .006);
  c *= uFade;
  gl_FragColor = vec4(clamp(c, 0., 1.), 1.);
}`,o0=(e=0,t=0,n=0)=>({value:new V(e,t,n)}),s0=(e=0)=>({value:e}),c0={uTime:s0(),uNoise:{value:null},uSunDir:o0(0,.1,-1),uSunColor:o0(),uSkyZenith:o0(),uSkyHorizon:o0(),uGlowColor:o0(),uFogColor:o0(),uFogParams:{value:new U(.002,.02,2e-4,.3)},uFieldA:{value:null},uFieldB:{value:null},uFieldMin:o0(),uFieldSize:o0(1,1,1),uNeon:{value:new U(1,1,1,0)},uWet:s0(1),uRain:s0(1),uAmbient:s0(1),uMirrorPass:s0(0)},l0=`
varying vec3 vWorldPos;
`,u0=`
varying vec3 vWorldPos;
uniform float uWet;
uniform float uRain;
uniform float uAmbient;
uniform float uMirrorPass;
${m1}
${h1}
${g1}

vec3 toWorld(vec3 v){ return (vec4(v, 0.) * viewMatrix).xyz; }

// What a surface sees in direction d. Between the avenue walls the horizon is not sky but the facade opposite,
// lit by whatever neon still burns there; above the roofs the sky opens up.
vec3 surroundings(vec3 p, vec3 d, float rough){
  vec3 sky = skyBase(d);
  vec3 ground = mix(uSkyHorizon, uFogColor, .5) * .16;
  vec3 c = mix(ground, sky, smoothstep(-.12 - rough * .5, .12 + rough * .5, d.y));
  if (abs(p.x) < 14.5 && p.y < 70.) {
    float tx = (14. - sign(d.x) * p.x) / max(abs(d.x), .02);
    float ty = d.y < 0. ? p.y / max(-d.y, 1e-3) : 1e4;
    float t = min(min(tx, ty), 60.);
    vec3 hit = p + d * t;
    float wall = 1. - smoothstep(38. - rough * 20., 74. + rough * 24., hit.y);
    wall *= 1. - smoothstep(30., 60., tx) * .8;
    vec3 bounce = lightField(vec3(clamp(hit.x, -12.4, 12.4), max(hit.y, .4), hit.z)) * .055 + ground * .35;
    c = mix(c, bounce, wall);
  }
  return c;
}
`,d0=`
{
  vec3 wN = toWorld(geometryNormal);
  vec3 wV = toWorld(geometryViewDir);
  float open = mix(.34, 1., smoothstep(0., 130., vWorldPos.y));
  open = mix(open, 1., smoothstep(60., 400., abs(vWorldPos.x)) * .4);
  vec3 up = skyBase(normalize(wN + vec3(0., .55, 0.)));
  vec3 low = mix(uSkyHorizon, uFogColor, .5) * .3;
  irradiance += PI * mix(low, up, wN.y * .5 + .5) * open * uAmbient * surfAO;
  vec3 neonE = lightField(vWorldPos + wN * .9); irradiance += mix(vec3(dot(neonE, vec3(.34, .46, .20))), neonE, fieldSat) * surfAO;
  vec3 R = reflect(-wV, wN);
  R = normalize(mix(R, wN, material.roughness * material.roughness * .7));
  radiance += surroundings(vWorldPos, R, material.roughness) * uAmbient * mix(surfAO, 1., .3);
  #ifdef USE_CLEARCOAT
    clearcoatRadiance += surroundings(vWorldPos, reflect(-wV, toWorld(geometryClearcoatNormal)), material.clearcoatRoughness) * uAmbient;
  #endif
}
`,f0=`
{
  vec3 eye = vec3(cameraPosition.x, abs(cameraPosition.y), cameraPosition.z);
  vec4 air = atmosphere(eye, vWorldPos);
  gl_FragColor.rgb = gl_FragColor.rgb * air.a + air.rgb FOG_PREMULT;
}
`;function p0(e,{key:t=`base`,uniforms:n={},vertexPars:r=``,vertexNormal:i=``,vertex:a=``,vertexEnd:o=``,fragmentPars:s=``,surface:c=``,after:l=``}={}){return e.fog=!1,e.onBeforeCompile=t=>{Object.assign(t.uniforms,c0,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${l0}
${r}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${i}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${a}`).replace(`#include <fog_vertex>`,`
        vec4 wPos = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wPos = instanceMatrix * wPos;
        #endif
        vWorldPos = (modelMatrix * wPos).xyz;
        ${o}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${u0}
${s}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
float surfAO = 1.; float fieldSat = 1.;
${c}`).replace(`#include <lights_fragment_maps>`,d0).replace(`#include <fog_fragment>`,l+f0.replace(`FOG_PREMULT`,e.transparent?`* gl_FragColor.a`:``))},e.customProgramCacheKey=()=>`tll-${t}`,e}function m0({uniforms:e={},vertexShader:t,fragmentShader:n,...r}){let i=new iu({vertexShader:t,fragmentShader:`${m1}
${h1}
${g1}
${n}`,...r});return i.uniforms={...c0,...e},i}var h0={halfRoad:8,halfWidth:13,zNear:260,zFar:-520,curb:.16},Y={z:-38,width:3.4,sill:.34,head:2.62,faceX:-13,depth:6.4,roomHalf:4.1,roomHeight:3.3};Y.family=[Y.faceX-1.55,.16,Y.z],Y.step={h:.11,depth:.52},Y.robotSpot=[Y.faceX+.215,h0.curb+Y.step.h,Y.z+.185];var g0={x:6,y:172,z:-1180,radius:158,tube:13},_0=[.6,0,-66],v0=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.surf=[],this.idx=[],this.ox=0,this.oy=0,this.oz=0,this.c=1,this.s=0,this.moss=0,this.lit=0}get vertices(){return this.pos.length/3}at(e=0,t=0,n=0,r=0){return this.ox=e,this.oy=t,this.oz=n,this.c=Math.cos(r),this.s=Math.sin(r),this}vert(e,t,n,r,i,a,o,s,c,l,u,d){let{c:f,s:p}=this;return this.pos.push(this.ox+e*f+n*p,this.oy+t,this.oz-e*p+n*f),this.nor.push(r*f+a*p,i,-r*p+a*f),this.uv.push(o,s),this.surf.push(c,l,u,d),this.vertices-1}quad(e,t,n,r,i,{ao:a=1,ao2:o=a,u0:s=0,v0:c=0,moss:l=this.moss,lit:u=this.lit}={}){let d=t[0]-e[0],f=t[1]-e[1],p=t[2]-e[2],m=r[0]-e[0],h=r[1]-e[1],g=r[2]-e[2],_=f*g-p*h,v=p*m-d*g,y=d*h-f*m,b=Math.hypot(_,v,y)||1;_/=b,v/=b,y/=b;let x=Math.hypot(d,f,p),S=Math.hypot(m,h,g),C=this.vert(...e,_,v,y,s,c,i,a,l,u);return this.vert(...t,_,v,y,s+x,c,i,a,l,u),this.vert(...n,_,v,y,s+x,c+S,i,o,l,u),this.vert(...r,_,v,y,s,c+S,i,o,l,u),this.idx.push(C,C+1,C+2,C,C+2,C+3),this}box(e,t,n,r,i,a,o,{top:s=o,ao:c=1,ao2:l=c,bottom:u=!1,moss:d,lit:f,v0:p=t,taper:m=0}={}){let h=r/2,g=a/2,_=h-m,v=g-m,y=t+i,b={ao:c,ao2:l,moss:d,lit:f,v0:p};return this.quad([e-h,t,n+g],[e+h,t,n+g],[e+_,y,n+v],[e-_,y,n+v],o,{...b,u0:e-h}),this.quad([e+h,t,n+g],[e+h,t,n-g],[e+_,y,n-v],[e+_,y,n+v],o,{...b,u0:-n-g}),this.quad([e+h,t,n-g],[e-h,t,n-g],[e-_,y,n-v],[e+_,y,n-v],o,{...b,u0:-e-h}),this.quad([e-h,t,n-g],[e-h,t,n+g],[e-_,y,n+v],[e-_,y,n-v],o,{...b,u0:n-g}),this.quad([e-_,y,n+v],[e+_,y,n+v],[e+_,y,n-v],[e-_,y,n-v],s,{ao:l,moss:d,lit:0,u0:e,v0:n}),u&&this.quad([e-h,t,n-g],[e+h,t,n-g],[e+h,t,n+g],[e-h,t,n+g],s,{ao:c*.6,moss:0,lit:0}),this}prism(e,t,n,r,{top:i=r,scale:a=1,ao:o=1,ao2:s=1,lit:c,moss:l,cx:u=0,cz:d=0,twist:f=0,cap:p=!0}={}){let m=e.length,h=Math.cos(f),g=Math.sin(f),_=e.map(([e,t])=>{let n=(e-u)*a,r=(t-d)*a;return[u+n*h-r*g,d+n*g+r*h]}),v=0;for(let i=0;i<m;i++){let a=e[i],u=e[(i+1)%m],d=_[(i+1)%m],f=_[i];this.quad([a[0],t,a[1]],[u[0],t,u[1]],[d[0],n,d[1]],[f[0],n,f[1]],r,{ao:o,ao2:s,lit:c,moss:l,u0:v,v0:t}),v+=Math.hypot(u[0]-a[0],u[1]-a[1])}if(p){let e=this.vertices;for(let[e,t]of _)this.vert(e,n,t,0,1,0,e,t,i,s,l??this.moss,0);for(let t=1;t<m-1;t++)this.idx.push(e,e+t,e+t+1)}return this}cylinder(e,t,n,r,i,a,{seg:o=10,r2:s=r,top:c=a,ao:l=1,ao2:u=l,moss:d,lit:f=0}={}){let p=[];for(let t=0;t<o;t++){let i=-t/o*Math.PI*2;p.push([e+Math.cos(i)*r,n+Math.sin(i)*r])}let m=this.nor.length;this.prism(p,t,t+i,a,{top:c,scale:s/r,ao:l,ao2:u,cx:e,cz:n,moss:d,lit:f});for(let e=0;e<o;e++)for(let t=0;t<4;t++){let n=-(e+ +(t===1||t===2))/o*Math.PI*2,r=m+(e*4+t)*3,i=Math.cos(n),a=Math.sin(n);this.nor[r]=i*this.c+a*this.s,this.nor[r+1]=0,this.nor[r+2]=-i*this.s+a*this.c}return this}tube(e,t,n,{seg:r=6,ao:i=1,moss:a,r2:o=t}={}){let s=e.map(e=>new V(...e)),c=s.length,l=new V,u=new V,d=new V,f=new V,p=0,m=this.vertices;for(let e=0;e<c;e++){l.subVectors(s[Math.min(e+1,c-1)],s[Math.max(e-1,0)]).normalize(),f.set(0,1,0),Math.abs(l.y)>.92&&f.set(1,0,0),u.crossVectors(f,l).normalize(),d.crossVectors(l,u),e&&(p+=s[e].distanceTo(s[e-1]));let m=t+(o-t)*(e/(c-1));for(let o=0;o<=r;o++){let c=o/r*Math.PI*2,l=Math.cos(c),f=Math.sin(c),h=u.x*l+d.x*f,g=u.y*l+d.y*f,_=u.z*l+d.z*f;this.vert(s[e].x+h*m,s[e].y+g*m,s[e].z+_*m,h,g,_,o/r*t*6.28,p,n,i,a??this.moss,0)}}for(let e=0;e<c-1;e++)for(let t=0;t<r;t++){let n=m+e*(r+1)+t,i=n+r+1;this.idx.push(n,n+1,i,i,n+1,i+1)}return this}cable(e,t,n,r,i,a=14){let o=[];for(let r=0;r<=a;r++){let i=r/a;o.push([e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i-n*4*i*(1-i),e[2]+(t[2]-e[2])*i])}return this.tube(o,r,i,{seg:4})}build(){let e=new mo;return e.setAttribute(`position`,new K(this.pos,3)),e.setAttribute(`normal`,new K(this.nor,3)),e.setAttribute(`uv`,new K(this.uv,2)),e.setAttribute(`aSurf`,new K(this.surf,4)),e.setIndex(this.vertices>65535?new Ea(this.idx,1):new Ta(this.idx,1)),e.computeBoundingSphere(),e.computeBoundingBox(),this.pos=this.nor=this.uv=this.surf=this.idx=null,e}},X={CONCRETE:0,CURTAIN:1,RIBBON:2,PUNCHED:3,FINS:4,MEGA:5,MECH:6,METAL:7,SHUTTER:8,ROOF:9,TILE:10,BALCONY:11},y0=12.8,b0=14.4,x0=12,S0=`
uniform int uLayer;
float h1(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hh(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hp(vec2 p, float per, float s){ return hh(mod(p, per) + s); }
float vn(vec2 p, float per, float s){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hp(i, per, s), hp(i + vec2(1, 0), per, s), f.x), mix(hp(i + vec2(0, 1), per, s), hp(i + vec2(1, 1), per, s), f.x), f.y); }
float fbm(vec2 uv, float per, float s){ float v = 0., a = .5; for (int i = 0; i < 5; i++){ v += a * vn(uv * per, per, s + float(i) * 9.1); per *= 2.; a *= .5; } return v; }
float box(vec2 p, vec2 b, float r){ vec2 d = abs(p) - b + r; return length(max(d, 0.)) + min(max(d.x, d.y), 0.) - r; }
float groove(float x, float w){ return smoothstep(w, w * .35, abs(x)); }

// x: relief height (m-ish), y: glass, z: material tone, w: grime trap
vec4 facade(vec2 uv){
  vec2 cell = vec2(uv.x * 4., uv.y * 4.);
  vec2 id = mod(floor(cell), 4.);
  vec2 f = fract(cell) - .5;
  float H = 0., G = 0., tone = .5, trap = 0.;
  if (uLayer == 0) { // board-formed concrete panels
    vec2 p = vec2(uv.x * 4., uv.y * 8.); vec2 q = fract(p) - .5; vec2 pid = mod(floor(p), vec2(4., 8.));
    float edge = min(.5 - abs(q.x), (.5 - abs(q.y)) * .5);
    float seam = smoothstep(.018, .006, edge);
    float hole = smoothstep(.028, .02, length((abs(q) - vec2(.3, .28)) * vec2(1., .5)));
    H = -seam * .5 - hole * .6 + (vn(vec2(uv.x * 96., uv.y * 6.), 96., 3.) - .5) * .1 + fbm(uv, 16., 5.) * .16;
    tone = .42 + hh(pid + 3.) * .16 + (fbm(uv, 8., 8.) - .5) * .34; trap = seam;
  } else if (uLayer == 1) { // curtain wall
    float mull = max(smoothstep(.455, .475, abs(f.x)), smoothstep(.462, .478, abs(f.y)));
    float span = smoothstep(.012, .0, box(f - vec2(0., -.36), vec2(.47, .11), .01));
    float tr = smoothstep(.012, .004, abs(f.x)) * .6;
    H = max(mull, tr) * .9 + span * .15; G = (1. - max(mull, tr)) * (1. - span); tone = mix(.3, .16, mull) + span * .12; trap = span * .4;
    H += (hh(id + 11.) - .5) * .05 * f.x * G;
  } else if (uLayer == 2) { // ribbon windows between concrete spandrels
    float win = smoothstep(.006, -.006, box(f - vec2(0., .06), vec2(.6, .24), .0));
    float m1 = smoothstep(.02, .012, abs(fract(f.x * 3.) - .5) * .333) * win;
    float lip = smoothstep(.02, .0, abs(f.y - .33)) + smoothstep(.02, .0, abs(f.y + .21));
    H = (1. - win) * .9 + m1 * .5 + lip * .5; G = win * (1. - m1); tone = mix(.52 + (fbm(uv, 10., 21.) - .5) * .3, .2, win); trap = lip * .5;
    float seam = groove(f.x - .5, .012) + groove(f.x + .5, .012); H -= seam * (1. - win) * .5; trap += seam;
  } else if (uLayer == 3) { // punched windows in cladding, some with a surviving AC unit
    vec2 w = f - vec2(0., .04); float r = box(w, vec2(.27, .30), .02);
    float win = smoothstep(.004, -.004, r); float frame = smoothstep(.03, .022, abs(r + .008));
    float bar = max(smoothstep(.014, .008, abs(w.x)), smoothstep(.014, .008, abs(w.y - .1))) * win;
    H = (1. - win) * 1. + frame * .35 + bar * .4; G = win * (1. - max(bar, frame));
    tone = mix(.46 + hh(id) * .12 + (fbm(uv, 12., 31.) - .5) * .26, .22, win);
    float sill = smoothstep(.01, .0, box(f - vec2(0., -.285), vec2(.32, .02), .005)); H += sill * .8; trap = sill;
    float ac = step(.55, hh(id + 5.)) * smoothstep(.008, .0, box(f - vec2(.05, -.38), vec2(.15, .075), .01));
    float fan = smoothstep(.055, .05, length((f - vec2(.09, -.38)) * vec2(1., 1.1)));
    H += ac * (1.2 - fan * .5 * (0.6 + .4 * sin(atan(f.y + .38, f.x - .09) * 12.))); tone = mix(tone, .62 - fan * .35, ac); G *= 1. - ac;
    float seam = groove(abs(f.x) - .5, .008) + groove(abs(f.y) - .5, .008); H -= seam * .4; trap += seam * .7;
  } else if (uLayer == 4) { // vertical fins over slit glazing
    float x = fract(uv.x * 16.) - .5; float fin = smoothstep(.2, .14, abs(x)); float fl = smoothstep(.47, .485, abs(f.y));
    H = fin * 1.6 + fl * .5; G = (1. - fin) * (1. - fl); tone = mix(.14, .36 + hh(vec2(floor(uv.x * 16.), 2.)) * .1, fin); trap = (1. - fin) * .4;
  } else if (uLayer == 5) { // stacked modules, deep and dense
    vec2 p = uv * vec2(8., 8.); vec2 pid = mod(floor(p), 8.); vec2 q = fract(p) - .5; float k = hh(pid + 71.);
    float mod1 = smoothstep(.0, -.02, box(q, vec2(.46, .45), .03));
    float inset = smoothstep(.0, -.02, box(q - vec2(k > .5 ? .1 : -.08, .02), vec2(.2 + .12 * k, .26), .02));
    float glass = inset * step(.38, k);
    float vent = (1. - step(.38, k)) * inset; float lou = .5 + .5 * sin(q.y * 95.);
    H = mod1 * (.7 + k * .7) - inset * (.6 + .5 * k) + vent * lou * .3; G = glass; tone = .34 + k * .2 + (fbm(uv, 16., 41.) - .5) * .25 - (1. - mod1) * .2; trap = 1. - mod1;
    float pipe = step(.7, hh(pid.xx + 9.)) * smoothstep(.05, .03, abs(q.x - .42)); H = mix(H, 1.6, pipe); tone = mix(tone, .5, pipe); G *= 1. - pipe;
  } else if (uLayer == 6) { // plant floors: louvres, ducts, cabinets
    vec2 p = uv * vec2(6., 8.); vec2 pid = mod(floor(p), vec2(6., 8.)); vec2 q = fract(p) - .5; float k = hh(pid + 17.);
    float b = smoothstep(.0, -.02, box(q, vec2(.45, .43), .04)); float lou = .5 + .5 * sin(q.y * 60.);
    H = b * (.4 + k) + (k > .5 ? lou * .35 * b : 0.); tone = .26 + k * .28; trap = 1. - b;
    float duct = smoothstep(.13, .1, abs(fract(uv.y * 2.) - .5 - .1)); float rib = .5 + .5 * sin(uv.x * 402.1);
    H = mix(H, 1.7 + rib * .1, duct); tone = mix(tone, .46, duct);
  } else if (uLayer == 7) { // riveted dark metal
    vec2 p = uv * vec2(6., 4.); vec2 q = fract(p) - .5; float edge = min(.5 - abs(q.x), .5 - abs(q.y));
    float seam = smoothstep(.02, .008, edge);
    vec2 rv = vec2(fract(q.x * 8.) - .5, .5 - abs(q.y) - .05); float rivet = smoothstep(.022, .012, length(rv * vec2(.125, 1.)));
    H = -seam * .7 + rivet * .5; tone = .3 + hh(mod(floor(p), vec2(6., 4.)) + 3.) * .1 + (fbm(uv, 12., 61.) - .5) * .3; trap = seam;
  } else if (uLayer == 8) { // roller shutter
    float w = .5 + .5 * sin(uv.y * 6.28318 * 96.); float post = smoothstep(.45, .47, abs(f.x));
    H = mix(w * .5, 1., post); tone = mix(.42 + (fbm(uv, 6., 71.) - .5) * .5, .25, post); trap = post * .4 + (1. - w) * .3;
  } else if (uLayer == 9) { // roof membrane and gravel
    float g = vn(uv * 256., 256., 81.); float seam = groove(fract(uv.x * 4.) - .5, .01);
    H = g * .25 - seam * .3; tone = .28 + (fbm(uv, 6., 82.) - .5) * .5 + g * .08; trap = seam + smoothstep(.55, .7, fbm(uv, 5., 83.));
  } else if (uLayer == 10) { // small glazed tile
    vec2 p = uv * vec2(64., 72.); vec2 q = abs(fract(p + vec2(mod(floor(p.y), 2.) * .5, 0.)) - .5); float gr = smoothstep(.42, .47, max(q.x, q.y));
    float k = hp(floor(p + vec2(mod(floor(p.y), 2.) * .5, 0.)), 64., 91.);
    float lost = step(.985, vn(uv * 24., 24., 92.) * .6 + k * .5);
    H = (1. - gr) * .6 * (1. - lost); tone = mix(.4 + k * .14, .55, max(gr, lost)); trap = gr * .5 + lost;
  } else { // balconies: slab, rail and a dark opening
    float slab = smoothstep(.055, .045, abs(f.y + .42)); float op = smoothstep(.005, -.005, box(f - vec2(0., .02), vec2(.43, .37), .01));
    float door = smoothstep(.005, -.005, box(f - vec2(.1, -.02), vec2(.24, .33), .01)); float jam = smoothstep(.014, .006, abs(f.x - .1)) * door;
    float rail = step(-.38, f.y) * step(f.y, -.12) * (smoothstep(.012, .006, abs(fract(f.x * 14.) - .5) * .0714) + smoothstep(.014, .008, abs(f.y + .13)));
    H = (1. - op) * .9 + slab * 1.4 + min(rail, 1.) * 1.2 * op + jam * .3; G = door * (1. - jam) * (1. - min(rail, 1.)) * (1. - slab);
    tone = mix(.5 + (fbm(uv, 9., 93.) - .5) * .28, .16, op) + slab * .2 + min(rail, 1.) * .14; trap = slab * .6;
  }
  return vec4(H, clamp(G, 0., 1.), tone, clamp(trap, 0., 1.));
}
`,C0=`${S0}
void main(){
  vec4 a = facade(vUv);
  float grime = fbm(vUv, 5., 101.), fine = fbm(vUv, 32., 102.);
  float drip = pow(vn(vec2(vUv.x * 64., vUv.y * 2.), 64., 103.), 3.) * fbm(vUv, 6., 104.);
  vec3 warm = vec3(1.04, 1., .93), cool = vec3(.93, 1., 1.05);
  vec3 c = a.z * mix(cool, warm, grime);
  if (uLayer == 8) c = mix(c * vec3(.86, .95, 1.), vec3(.36, .17, .09), smoothstep(.52, .72, fbm(vUv, 9., 105.) + a.w * .15));
  if (uLayer == 7 || uLayer == 6) c = mix(c, vec3(.27, .135, .08), smoothstep(.58, .76, fbm(vUv, 10., 106.) + a.w * .2) * .85);
  if (uLayer == 10) c *= mix(vec3(.62, .95, .92), vec3(1.), a.w);
  c *= 1. - a.w * .45;
  c *= .74 + .5 * fine;
  c = mix(c, c * vec3(.42, .43, .42), clamp(drip * 2.4, 0., .75) * (1. - a.y));
  c = mix(c, vec3(.035, .045, .052), a.y);
  gl_FragColor = vec4(sqrt(clamp(c, 0., 1.)), a.y);
}`,w0=`${S0}
void main(){
  float e = 1. / 1024.;
  vec4 a = facade(vUv);
  float hx = facade(vUv + vec2(e, 0.)).x - facade(vUv - vec2(e, 0.)).x;
  float hy = facade(vUv + vec2(0., e)).x - facade(vUv - vec2(0., e)).x;
  vec2 n = clamp(-vec2(hx, hy) * 1.15, -.92, .92);
  float cavity = 0.;
  for (int i = 0; i < 8; i++){ float t = float(i) * .7854; cavity += max(facade(vUv + vec2(cos(t), sin(t)) * e * 9.).x - a.x, 0.); }
  float rough = mix(.78 - a.z * .2 + (fbm(vUv, 20., 107.) - .5) * .3, .07 + .1 * fbm(vUv, 6., 108.), a.y);
  if (uLayer == 7 || uLayer == 6 || uLayer == 4) rough *= .72;
  if (uLayer == 10) rough = mix(.2, .8, a.w);
  gl_FragColor = vec4(n * .5 + .5, clamp(rough, .04, 1.), clamp(1. - cavity * .16, .12, 1.));
}`;function T0(e,t=1024){return{uFacadeA:{value:e.array(t,x0,C0)},uFacadeN:{value:e.array(t,x0,w0)}}}function E0(e,{near:t=!1}={}){return p0(new ou({color:0xffffff,roughness:1,metalness:0}),{key:`arch-${t}`,uniforms:e,vertexPars:`
      attribute vec4 aSurf;
      varying vec4 vSurf; varying vec2 vMetre; varying vec4 vInst; varying vec3 vWN;
      #ifdef USE_INSTANCING
        attribute vec4 iData;
      #endif`,vertexEnd:`
      vSurf = aSurf;
      vMetre = uv;
      vInst = vec4(.37, .5, 1., .5);
      vec3 on = normal;
      #ifdef USE_INSTANCING
        vInst = iData;
        // keep window sizes honest under non-uniform instance scale
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vMetre *= abs(normal.y) > .5 ? sc.xz : vec2(abs(normal.x) > .5 ? sc.z : sc.x, sc.y);
        on = mat3(instanceMatrix) * (normal / (sc * sc));
      #endif
      vWN = normalize(mat3(modelMatrix) * on);`,fragmentPars:`
      varying vec4 vSurf; varying vec2 vMetre; varying vec4 vInst; varying vec3 vWN;
      uniform mediump sampler2DArray uFacadeA;
      uniform mediump sampler2DArray uFacadeN;`,surface:`
      float layer = floor(vSurf.x + .5);
      vec2 muv = vMetre / vec2(${y0.toFixed(1)}, ${b0.toFixed(1)}) + floor(vInst.x * 7.) * .25;
      vec4 texA = texture(uFacadeA, vec3(muv, layer));
      vec4 texN = texture(uFacadeN, vec3(muv, layer));
      vec3 wN = normalize(vWN);
      vec3 T = normalize(abs(wN.y) > .9 ? vec3(1., 0., 0.) : cross(vec3(0., 1., 0.), wN));
      vec3 B = cross(wN, T);
      float dist = length(vWorldPos - cameraPosition);
      vec2 nt = (texN.xy * 2. - 1.) * mix(1., .35, smoothstep(60., 500., dist));
      vec3 bumped = normalize(wN * sqrt(max(1. - dot(nt, nt), .05)) + T * nt.x + B * nt.y);
      vec3 base = texA.rgb * texA.rgb;
      float glass = texA.a;
      float cavity = texN.a;

      // broad weathering in world space, so nothing betrays the tile
      vec2 wuv = abs(wN.y) > .7 ? vWorldPos.xz : vec2(dot(vWorldPos, T), vWorldPos.y);
      vec4 big = texture(uNoise, wuv * vec2(.011, .0062) + vInst.x);
      vec4 mid = texture(uNoise, wuv * vec2(.083, .021));
      vec3 tint = mix(vec3(.80, .92, 1.06), vec3(1.14, 1., .84), clamp(vInst.y + (big.r - .5) * .5, 0., 1.));
      base *= tint * (.62 + .75 * big.g);
      float streak = smoothstep(.45, .8, mid.b * .6 + big.a * .55) * (1. - abs(wN.y));
      base *= 1. - .5 * streak * (1. - glass);

      // moss climbs from ledges and from the ground; it also hangs from every horizontal edge
      float up = smoothstep(.35, .9, wN.y);
      float climb = smoothstep(26., 0., vWorldPos.y + (big.b - .5) * 60.) * (1. - smoothstep(.3, .9, abs(wN.y)) * .5);
      float green = max(up * smoothstep(.42, .62, mid.g + vSurf.z * .5 - .1), climb * smoothstep(.40, .66, mid.r + vSurf.z * .4));
      green = max(green, vSurf.z * smoothstep(.45, .6, big.a * .5 + mid.r * .6));
      green *= 1. - glass * .75;
      vec3 mossCol = mix(vec3(.018, .034, .014), vec3(.075, .105, .032), mid.b) * (.7 + mid.a * .8);
      base = mix(base, mossCol, green * .92);

      // rain
      float wet = uWet * (.55 + .45 * smoothstep(.3, .7, mid.a)) * (1. - green * .6);
      float sheet = up * smoothstep(.5, .56, big.r + mid.g * .22);
      base *= mix(1., .58, wet * (1. - glass));
      roughnessFactor = mix(texN.b, texN.b * .42 + .06, wet * (1. - glass));
      roughnessFactor = mix(roughnessFactor, .92, green);
      roughnessFactor = mix(roughnessFactor, .06, sheet * uWet * .9);
      bumped = normalize(mix(bumped, wN, sheet * uWet * .9));
      if (layer > 3.5 && layer < 4.5 || layer > 5.5 && layer < 7.5) metalnessFactor = .55 * (1. - green) * (1. - smoothstep(.2, .05, base.b / max(base.r, .01) - .2));

      // windows: broken, dark, or - very rarely - still lit
      vec2 wcell = floor(muv * (layer > 4.5 && layer < 5.5 ? 8. : 4.));
      vec2 wr = hash22(wcell + floor(vInst.x * 913.));
      float broken = step(.72, wr.y) * glass;
      base = mix(base, vec3(.006), broken * .85);
      roughnessFactor = mix(roughnessFactor, .8, broken * .8);
      float litChance = vSurf.w * vInst.z;
      float cellFade = 1. - smoothstep(.35, 1.1, fwidth(muv.y * 4.));
      float lit = step(1. - litChance, wr.x);
      float room = mix(litChance, lit, cellFade) * glass;
      float dying = .75 + .25 * step(.12, fract(uTime * (.13 + wr.y * .3) + wr.y * 7.)) - .35 * step(.985, hash11(floor(uTime * 11.) + wr.x * 91.));
      vec2 wf = fract(muv * 4.);
      vec3 lampCol = mix(vec3(.42, .74, .95), vec3(1., .62, .34), step(.8, fract(wr.x * 37.))); // warmth is rare here
      totalEmissiveRadiance += lampCol * room * dying * (.45 + .9 * wf.y) * 1.15 * uNeon.w;

      surfAO = cavity * vSurf.y;
      surfAO *= mix(.55, 1., smoothstep(0., 3.5, vWorldPos.y));
      base *= mix(.55, 1., cavity);
      diffuseColor.rgb = base;
      normal = normalize((viewMatrix * vec4(bumped, 0.)).xyz);`})}var Z=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Q=(e,t,n)=>e+(t-e)*n,ev=e=>(e=Z(e))*e*(3-2*e),tv=e=>(e=Z(e))*e*e*(e*(6*e-15)+10),$=(e,t,n)=>ev((n-e)/(t-e)),nv=(e,t)=>(e%t+t)%t,rv=Math.PI*2,iv={linear:e=>e,inOut:ev,inOutSoft:tv,rolling:e=>Q(e,ev(e),.35),depart:e=>Q(e*e*(2-e),ev(e),.5),settle:e=>1-(1-Z(e))**2.6};function av(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(n.range(e,t+1)),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n.sign=()=>n()<.5?-1:1,n}var ov=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},sv=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function cv(e){let t=Math.floor(e),n=e-t;return Q(ov(t),ov(t+1),n*n*n*(n*(n*6-15)+10))*2-1}function lv(e,t){let n=Math.floor(e),r=Math.floor(t),i=ev(e-n),a=ev(t-r);return Q(Q(sv(n,r),sv(n+1,r),i),Q(sv(n,r+1),sv(n+1,r+1),i),a)}var uv=(e,t,n=4)=>{let r=0,i=.5;for(let a=0;a<n;a++)r+=i*lv(e,t),e=e*2.03+17.1,t=t*2.03+9.2,i*=.5;return r},dv=class{constructor(e,{spline:t=!1}={}){this.keys=e,this.spline=t,this.size=Array.isArray(e[0][1])?e[0][1].length:0,t&&!this.size&&(this.tangents=function(e){let t=e.length,n=[],r=Array(t).fill(0);for(let r=0;r<t-1;r++)n.push((e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]));for(let e=1;e<t-1;e++)r[e]=n[e-1]*n[e]<=0?0:2*n[e-1]*n[e]/(n[e-1]+n[e]);return r}(e))}at(e,t){let n=this.keys,r=n.length;if(e<=n[0][0])return this.copy(n[0][1],t);if(e>=n[r-1][0])return this.copy(n[r-1][1],t);let i=1;for(;n[i][0]<e;)i++;let a=n[i-1],o=n[i],s=o[0]-a[0],c=(e-a[0])/s;if(this.tangents){let e=c*c,t=e*c;return(2*t-3*e+1)*a[1]+(t-2*e+c)*s*this.tangents[i-1]+(-2*t+3*e)*o[1]+(t-e)*s*this.tangents[i]}if(c=(o[2]||ev)(c),!this.size)return Q(a[1],o[1],c);t||=[];for(let e=0;e<this.size;e++)t[e]=Q(a[1][e],o[1][e],c);return t}copy(e,t){if(!this.size)return e;t||=[];for(let n=0;n<this.size;n++)t[n]=e[n];return t}},fv=4.8,pv=[[56,70],[-126,-110]],mv={resid:{layer:X.PUNCHED,floor:3.6},office:{layer:X.RIBBON,floor:3.6},glass:{layer:X.CURTAIN,floor:3.6},mega:{layer:X.MEGA,floor:3.6},deep:{layer:X.CONCRETE,floor:3.6},balcony:{layer:X.BALCONY,floor:3.6}};function hv(e,t){let n=[],r=170;for(;r>-330;){let i=t.range(17,31);e<0&&r>-20&&r-i<-20&&(i=r+20),e<0&&r<=-20&&r>-56&&(i=36);let a=r-i;for(let[e,t]of pv)r>t&&a<t?a=t:r<=t&&r>e&&(r=e,a=e-i);r-a>9&&n.push({z0:r,z1:a,home:e<0&&r>Y.z&&a<Y.z}),r=a-(t.chance(.3)?2.6:0)}return n}function gv(e,t,n,r,i){let a=t();if(a<.42){let i=t.chance(.3)?t.range(.6,1.6):0;e.quad([n-r/2,i,-.8],[n+r/2,i,-.8],[n+r/2,3.7,-.8],[n-r/2,3.7,-.8],X.SHUTTER,{ao:.75,u0:n,v0:i}),i&&e.quad([n-r/2,0,-1.4],[n+r/2,0,-1.4],[n+r/2,i,-1.4],[n-r/2,i,-1.4],X.METAL,{ao:.12}),e.box(n,3.2,-.6000000000000001,r,.5,.5,X.METAL,{bottom:!0,ao:.7})}else if(a<.72){e.box(n,0,-.8,r,.55,.24,X.TILE,{ao:.6}),e.quad([n-r/2,.55,-.8500000000000001],[n+r/2,.55,-.8500000000000001],[n+r/2,3.7,-.8500000000000001],[n-r/2,3.7,-.8500000000000001],X.CURTAIN,{ao:.55,u0:t.range(0,9),v0:t.range(0,9)});for(let t=0;t<=3;t++)e.box(n-r/2+t/3*r,.5,-.8,.09,3.2,.12,X.METAL,{ao:.7});e.box(n,2.6,-.8,r,.09,.12,X.METAL,{ao:.7})}else a<.86?(e.quad([n-r/2,0,-.8],[n+r/2,0,-.8],[n+r/2,3.7,-.8],[n-r/2,3.7,-.8],X.TILE,{ao:.6,u0:n}),e.box(n-r*.2,0,-.75,1.15,2.35,.14,X.METAL,{ao:.6}),e.box(n+r*.24,0,-.35000000000000003,1,1.85,.75,X.METAL,{ao:.6})):(e.quad([n-r/2,0,-3.4000000000000004],[n+r/2,0,-3.4000000000000004],[n+r/2,3.7,-3.4000000000000004],[n-r/2,3.7,-3.4000000000000004],X.CONCRETE,{ao:.1}),e.box(n+t.range(-.2,.2)*r,0,-2.2,r*.5,.9,1,X.CONCRETE,{ao:.25}));if(t.chance(.34)){let a=t.range(1.1,1.9),o=t.range(.25,.8);e.quad([n-r*.47,3.5-o,a-.1],[n+r*.47,3.5-o*t.range(.6,1.3),a-.1],[n+r*.47,3.5,-.1],[n-r*.47,3.5,-.1],X.SHUTTER,{ao:1,moss:.45}),e.quad([n+r*.47,3.5-o-.02,a-.1],[n-r*.47,3.5-o-.02,a-.1],[n-r*.47,3.48,-.1],[n+r*.47,3.48,-.1],X.METAL,{ao:.3}),i.ledges.push([n,3.5-o,a-.1,r*.9])}}function _v(e,t,n,r,i,a,{bays:o,home:s=!1}){let{layer:c,floor:l}=mv[i],u=-n/2,d=o||Math.max(3,Math.round(n/5.2)),f=n/d;e.moss=.18;for(let n=0;n<=d;n++)(!s||Math.abs(u+n*f-s)>3.1)&&e.box(u+n*f,0,-.4,.7,3.9,.8,t.chance(.5)?X.TILE:X.CONCRETE,{ao:.75,ao2:1});for(let n=0;n<d;n++){let r=u+(n+.5)*f;(!s||Math.abs(r-s)>4.6)&&gv(e,t,r,f-.7,a)}s===!1&&e.box(0,0,-12.1,n,fv,9.8,X.CONCRETE,{ao:.3}),e.box(0,3.6999999999999997,-.42,n,1.15,1.04,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.5}),a.ledges.push([0,fv,.1,n*.96]);for(let e=0;e<d;e++)a.bands.push([u+(e+.5)*f,4.25,.12,f]);let p=r>46?t.range(.45,.7)*r:r;e.box(0,fv,-8.75,n,p-fv,16.5,c,{top:X.ROOF,moss:.12}),a.walls.push([0,(fv+p)/2,-.24,n,p-fv]);let m=Math.floor((p-fv)/l);if(i===`office`){for(let t=0;t<=m;t++)e.box(0,fv+t*l-.2,0,n,.4,1.1,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.35});for(let t=0;t<=d;t++)e.box(u+t*f,fv,-.05,.5,p-fv,.6,X.CONCRETE)}else if(i===`glass`){let t=Math.round(n/3.2);for(let r=0;r<=t;r++)e.box(u+r/t*n,fv,0,.16,p-fv,.75,X.METAL);for(let t=0;t<=m;t+=2)e.box(0,fv+t*l,-.1,n,.22,.5,X.METAL,{top:X.ROOF})}else if(i===`mega`)for(let r=0;r<n*1.1;r++){let n=t.range(2,5.5),r=t.range(2.4,7),i=fv+t.range(.5,p-fv-r-1),o=t.range(.4,1.7),s=t.range(u+n/2,-u-n/2);e.box(s,i,o/2-.25,n,r,o+.3,t.pick([X.MEGA,X.PUNCHED,X.MECH,X.CONCRETE,X.METAL]),{top:X.ROOF,bottom:!0,moss:.35}),t.chance(.3)&&a.ledges.push([s,i,o-.1,n])}else if(i===`deep`){let r=Math.round(n/4.1);e.box(0,fv,-1.1,n-.6,p-fv,.2,X.CURTAIN,{ao:.6});for(let t=0;t<=r;t++)e.box(u+t/r*n,fv,.3,.85,p-fv,1.6,X.CONCRETE,{moss:.2});for(let r=0;r<=m;r++)e.box(0,fv+r*l-.5,.2,n,.9,1.5,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.5}),t.chance(.5)&&a.ledges.push([t.range(-.3,.3)*n,fv+r*l,.95,n*.4])}if(i===`balcony`||i===`resid`){let r=Math.round(n/3.2);for(let o=0;o<m;o++)for(let s=0;s<r;s++){let c=u+(s+.5)*(n/r),d=fv+o*l;if(i===`balcony`?t.chance(.8):t.chance(.16)){let o=i===`balcony`?1.25:.95,s=n/r-.3;if(e.box(c,d-.1,o/2-.2,s,.2,o,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.6}),t.chance(.55))e.box(c,d+.1,o-.24,s,.85,.07,t.pick([X.SHUTTER,X.METAL,X.CONCRETE]),{moss:.3});else{e.box(c,d+.95,o-.24,s,.05,.05,X.METAL);for(let t=0;t<7;t++)e.box(c-s/2+(t+.5)*s/7,d+.1,o-.24,.025,.86,.025,X.METAL)}for(let t of[-1,1])e.box(c+t*s/2,d+.1,o/2-.2,.05,.9,o,X.METAL);t.chance(.4)&&e.box(c+t.range(-.5,.5),d+.1,o*.4,.75,.6,.35,X.MECH),t.chance(.42)&&a.ledges.push([c,d,o-.2,s])}else t.chance(.2)&&e.box(c+t.range(-.6,.6),d+.25,.12,.95,.62,.62,X.MECH,{bottom:!0,ao:.9})}for(let t=0;t<=m;t+=3)e.box(0,fv+t*l-.15,-.05,n,.3,.6,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.4})}for(let r=0;r<4;r++){let r=u+t.range(.04,.96)*n,a=t.range(.5,1)*p,o=t.range(.06,.17),s=i===`deep`?1.2:i===`office`?.7:.2,c=t.range(.3,.7)*a,l=t.range(-1.6,1.6);e.tube([[r,3.9,s],[r,c,s],[r+l,c+Math.abs(l),s],[r+l,a,s]],o,X.METAL,{seg:6})}if(t.chance(.5)){let r=u+t.range(.2,.8)*n;e.box(r,5.8,.15,.9,p-fv-3,.6,X.MECH)}if(e.box(0,p,-.2,n+.3,1.1,.5,X.CONCRETE,{top:X.ROOF,moss:.7}),a.ledges.push([0,p+.9,.1,n*.9]),a.roofs.push([0,p,-4,n,6]),r>p+4){let i=n*t.range(.6,.86),o=t.range(-.1,.1)*n,s=t.pick([X.FINS,X.CURTAIN,X.PUNCHED,X.RIBBON,X.MEGA]);e.box(o,p,-10.5,i,r-p,11,s,{top:X.ROOF,moss:.1});for(let t=p+7.2;t<r;t+=10.8)e.box(o,t,-10.5,i+.9,.5,11.9,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.4});a.roofs.push([o,r,-9,i,8]),e.box(o,r,-11,i*.5,4.5,6,X.MECH,{top:X.ROOF}),e.cylinder(o+i*.2,r,-8,.28,t.range(8,19),X.METAL,{r2:.08,seg:5})}for(let r=0;r<5;r++)e.box(t.range(-.4,.4)*n,p+.02,t.range(-4.4,-1.6),t.range(1.4,3.4),t.range(1,2.8),t.range(1.2,2.4),t.pick([X.MECH,X.METAL]),{top:X.ROOF});if(t.chance(.6)){let r=t.range(-.3,.3)*n;for(let t=0;t<4;t++)e.box(r+(t%2?1:-1),p,-3+(t>1?1:-1),.16,2.2,.16,X.METAL);e.cylinder(r,p+2.2,-3,1.6,2.8,X.SHUTTER,{seg:12,top:X.ROOF}),e.cylinder(r,p+5,-3,1.75,.9,X.METAL,{seg:12,r2:.2})}return e.moss=0,p}function vv(e,t){let n=Y.width,r=n/2,i=3.75,a=4.6-r;for(let n of[-1,1])e.box(t+n*(r+a/2),0,-.16,a,i,.32,X.TILE,{ao:.8,moss:.3});e.box(t,0,-.16,n,Y.sill,.32,X.TILE,{ao:.7,moss:.4}),e.box(t,Y.head,-.16,n,i-Y.head,.32,X.TILE,{ao:.9,bottom:!0}),e.box(t,Y.sill-.06,.03,n+.36,.09,.5,X.CONCRETE,{top:X.ROOF,moss:.35,bottom:!0}),e.box(t,Y.head,.06,n+.5,.16,.42,X.CONCRETE,{top:X.ROOF,moss:.6,bottom:!0});for(let n of[-1,1])e.box(t+n*(r+.07),Y.sill,0,.14,Y.head-Y.sill,.24,X.METAL,{ao:.9});e.box(t+4.62,0,-.4,.6,i,.9,X.CONCRETE,{ao:.8}),e.box(t-4.62,0,-.4,.6,i,.9,X.CONCRETE,{ao:.8})}var yv={uMirror:{value:null},uMirrorMat:{value:new W},uMirrorOn:{value:0},uStep:{value:[0,1,2,3].map(()=>new U(0,0,0,-1))}},bv=g,xv=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},Sv=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.overlay=n,this.quad=new p1,this.frame=0,this.cut=!0,this.dissolve=1,this.width=this.height=0,this.quality={steps:20,taps:30,ao:!0,mirror:.45,volume:.42},this.prevVP=new W,this.vp=new W,this.invVP=new W,this.mirrorCam=new hd,this.mirrorCam.layers.set(1),this.sunScreen=new V,this.bias=new W().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);let r={tDepth:{value:null},uLens:{value:new U}};this.lens=r;let i=this.focus={uFocus:{value:new U(10,0,20,1)}},a=(e,t,n)=>new iu({vertexShader:_1,fragmentShader:e,uniforms:t,defines:n||{},depthTest:!1,depthWrite:!1,toneMapped:!1}),o=(e=0)=>({value:e}),s=()=>({value:new B}),c=(...e)=>({value:new U(...e)}),l=()=>({value:null});this.m={ao:a(y1,{...r,uTexel:s(),uFrame:o(),uAO:{value:new V(.55,.018,1.5)}}),volume:a(b1,{...r,...c0,uCamWorld:{value:new W},uCamPos:{value:new V},uFrame:o(),uVol:c(),uVolRange:c(120,6,90,40),uLampPos:c(),uLampDir:{value:new V(0,0,-1)},uGlowPos:c(),uGlowCol:{value:new V(1,.6,.3)},uShadow:l(),uShadowMat:{value:new W},uShadowOn:o()},{STEPS:this.quality.steps}),composite:a(x1,{...r,tScene:l(),tAO:l(),tVol:l(),uVolTexel:s(),uAOTexel:s(),uAOMix:{value:new V(.9,60,400)}}),taa:a(S1,{...r,tNow:l(),tHistory:l(),uReproject:{value:new W},uTexel:s(),uJitter:s(),uBlend:o(1)}),dofPre:a(w1,{...r,...i,tNow:l(),uTexel:s()}),dof:a(T1,{...r,...i,tNow:l(),uTexel:s(),uFrame:o()},{TAPS:this.quality.taps}),dofMix:a(E1,{tNow:l(),tBlur:l(),uOn:o()}),down:a(e0,{tNow:l(),uTexel:s(),uFirst:o()}),up:a(t0,{tNow:l(),tHigh:l(),uTexel:s(),uMix:o(.6)}),streak:a(n0,{tNow:l(),uTexel:s(),uStride:o(1)}),raysMask:a(r0,{...r,tScene:l(),uSunScreen:{value:this.sunScreen}}),rays:a(i0,{...r,tNow:l(),uSunScreen:{value:this.sunScreen},uLength:o(.4),uFrame:o()}),final:a(a0,{tNow:l(),tBloom:l(),tStreak:l(),tRays:l(),tFrozen:l(),uTexel:s(),uSeed:o(),uExposure:o(1),uFade:o(1),uDissolve:o(1),uAspect:o(1),uGrade:c(0,1,1,0),uOptics:c(.09,.05,0,.8),uShadowTint:{value:new V(1,1,1)},uHighTint:{value:new V(1,1,1)}})}}target(e,t,n={}){return new rr(Math.max(1,Math.round(e)),Math.max(1,Math.round(t)),{type:bv,depthBuffer:!1,...n})}setSize(e,t){if(e=Math.max(16,Math.round(e)),t=Math.max(16,Math.round(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t,this.disposeTargets();let n=new _c(e,t,m),r=this.quality,i=e,a=t,o=this.rt={scene:this.target(i,a,{depthBuffer:!0,depthTexture:n}),mirror:this.target(i*r.mirror,a*r.mirror,{depthBuffer:!0,generateMipmaps:!0,minFilter:c}),ao:this.target(i/2,a/2,{type:l,minFilter:dl,magFilter:dl}),volume:this.target(i*r.volume,a*r.volume),composite:this.target(i,a),historyA:this.target(i,a),historyB:this.target(i,a),dofPre:this.target(i/2,a/2),dof:this.target(i/2,a/2),post:this.target(i,a),frozen:this.target(i,a),raysA:this.target(i/4,a/4),raysB:this.target(i/4,a/4),streakA:this.target(i/8,a/4),streakB:this.target(i/8,a/4)};this.bloom=[],this.bloomUp=[];for(let e=0,t=i/2,n=a/2;e<7&&Math.min(t,n)>6;e++,t/=2,n/=2)this.bloom.push(this.target(t,n)),this.bloomUp.push(this.target(t,n));this.lens.tDepth.value=n,yv.uMirror.value=o.mirror.texture,this.cut=!0,this.dissolve=1}disposeTargets(){if(this.rt){this.rt.scene.depthTexture.dispose();for(let e of[...Object.values(this.rt),...this.bloom,...this.bloomUp])e.dispose()}}setQuality(e){Object.assign(this.quality,e),this.m.volume.defines.STEPS=this.quality.steps,this.m.volume.needsUpdate=!0,this.m.dof.defines.TAPS=this.quality.taps,this.m.dof.needsUpdate=!0,this.width=0}cutTo(e=0){this.cut=!0,e>0&&this.rt&&this.hasFrame?([this.rt.post,this.rt.frozen]=[this.rt.frozen,this.rt.post],this.dissolve=0,this.dissolveTime=e):this.dissolve=1}pass(e,t){this.renderer.setRenderTarget(t),this.quad.material=e,this.quad.render(this.renderer)}renderMirror(e){let t=this.mirrorCam,n=this.renderer;e.updateMatrixWorld();let r=e.position,i=this._e||={look:new V,up:new V,plane:new vo,clip:new U,q:new U};i.look.set(0,0,-1).applyQuaternion(e.quaternion),i.up.set(0,1,0).applyQuaternion(e.quaternion),t.position.set(r.x,-r.y,r.z),t.up.set(i.up.x,-i.up.y,i.up.z),i.look.set(r.x+i.look.x,-r.y-i.look.y,r.z+i.look.z),t.lookAt(i.look),t.near=e.near,t.far=e.far,t.updateMatrixWorld(),t.projectionMatrix.copy(this.cleanProjection),t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),yv.uMirrorMat.value.copy(this.bias).multiply(t.projectionMatrix).multiply(t.matrixWorldInverse),i.plane.setComponents(0,1,0,.03).applyMatrix4(t.matrixWorldInverse);let a=i.clip.set(i.plane.normal.x,i.plane.normal.y,i.plane.normal.z,i.plane.constant),o=t.projectionMatrix.elements,s=i.q;s.x=(Math.sign(a.x)+o[8])/o[0],s.y=(Math.sign(a.y)+o[9])/o[5],s.z=-1,s.w=(1+o[10])/o[14],a.multiplyScalar(2/a.dot(s)),o[2]=a.x,o[6]=a.y,o[10]=a.z+1,o[14]=a.w,c0.uMirrorPass.value=1,yv.uMirrorOn.value=0,n.setRenderTarget(this.rt.mirror),n.clear(),n.render(this.scene,t),c0.uMirrorPass.value=0,yv.uMirrorOn.value=1}render(e,t,n){let r=this.renderer,i=this.rt,a=this.m,o=this.width,s=this.height;this.frame++,e.updateMatrixWorld(),this.cleanProjection=(this.cleanProjection||new W).copy(e.projectionMatrix),this.lens.uLens.value.set(e.near,e.far,1/e.projectionMatrix.elements[0],1/e.projectionMatrix.elements[5]),this.vp.multiplyMatrices(this.cleanProjection,e.matrixWorldInverse),r.shadowMap.needsUpdate=!0,t.mirror?this.renderMirror(e):yv.uMirrorOn.value=0;let c=this.frame%8+1,l=xv(c,2)-.5,u=xv(c,3)-.5;e.projectionMatrix.elements[8]+=l*2/o,e.projectionMatrix.elements[9]+=u*2/s,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),r.setRenderTarget(i.scene),r.clear(),r.render(this.scene,e),e.projectionMatrix.copy(this.cleanProjection),e.projectionMatrixInverse.copy(this.cleanProjection).invert();let d=this.frame%64;this.quality.ao&&(a.ao.uniforms.uTexel.value.set(1/o,1/s),a.ao.uniforms.uFrame.value=d,a.ao.uniforms.uAO.value.set(t.aoRadius,.018,1.5),this.pass(a.ao,i.ao));let f=a.volume.uniforms,p=t.sunLight;f.uCamWorld.value.copy(e.matrixWorld),f.uCamPos.value.setFromMatrixPosition(e.matrixWorld),f.uFrame.value=d;let m=t.shafts>0&&p.shadow.map;f.uShadowOn.value=+!!m,f.uShadow.value=p.shadow.map?p.shadow.map.depthTexture:null,f.uShadowMat.value.copy(p.shadow.matrix),this.pass(a.volume,i.volume);let h=a.composite.uniforms;h.tScene.value=i.scene.texture,h.tAO.value=i.ao.texture,h.tVol.value=i.volume.texture,h.uVolTexel.value.set(1/i.volume.width,1/i.volume.height),h.uAOTexel.value.set(1/i.ao.width,1/i.ao.height),h.uAOMix.value.set(this.quality.ao?t.aoStrength:0,t.aoFade*.3,t.aoFade),this.pass(a.composite,i.composite);let g=a.taa.uniforms;this.invVP.copy(this.vp).invert(),g.uReproject.value.multiplyMatrices(this.prevVP,this.invVP),g.tNow.value=i.composite.texture,g.tHistory.value=i.historyA.texture,g.uTexel.value.set(1/o,1/s),g.uJitter.value.set(l,u),g.uBlend.value=this.cut?1:.09,this.pass(a.taa,i.historyB),[i.historyA,i.historyB]=[i.historyB,i.historyA],this.prevVP.copy(this.vp),this.cut=!1;let _=i.historyA,v=s/1080,y=t.aperture>.2;this.focus.uFocus.value.set(t.focus,t.aperture*v,26*v,t.nearBlur??1),y&&(a.dofPre.uniforms.tNow.value=_.texture,a.dofPre.uniforms.uTexel.value.set(1/o,1/s),this.pass(a.dofPre,i.dofPre),a.dof.uniforms.tNow.value=i.dofPre.texture,a.dof.uniforms.uTexel.value.set(2/o,2/s),this.pass(a.dof,i.dof)),a.dofMix.uniforms.tNow.value=_.texture,a.dofMix.uniforms.tBlur.value=i.dof.texture,a.dofMix.uniforms.uOn.value=+!!y,this.pass(a.dofMix,i.post),this.overlay.children.length&&(r.setRenderTarget(i.post),r.render(this.overlay,e)),_=i.post;let b=this.bloom.length,x=_;for(let e=0;e<b;e++){let t=a.down.uniforms;t.tNow.value=x.texture,t.uTexel.value.set(1/x.width,1/x.height),t.uFirst.value=+(e===0),this.pass(a.down,this.bloom[e]),x=this.bloom[e]}for(let e=b-2;e>=0;e--){let t=a.up.uniforms;t.tNow.value=x.texture,t.tHigh.value=this.bloom[e].texture,t.uTexel.value.set(1/x.width,1/x.height),t.uMix.value=.62,this.pass(a.up,this.bloomUp[e]),x=this.bloomUp[e]}let S=x,C=a.streak.uniforms;C.tNow.value=this.bloom[1].texture,C.uTexel.value.set(1/i.streakA.width,1),C.uStride.value=1.6,this.pass(a.streak,i.streakA),C.tNow.value=i.streakA.texture,C.uStride.value=5,this.pass(a.streak,i.streakB),this.sunScreen.copy(t.sunDir).multiplyScalar(1e3).add(f.uCamPos.value).applyMatrix4(this.vp);let w=t.sunDir.dot(this._f?this._f.set(0,0,-1).applyQuaternion(e.quaternion):this._f=new V(0,0,-1).applyQuaternion(e.quaternion));this.sunScreen.set(this.sunScreen.x*.5+.5,this.sunScreen.y*.5+.5,w);let T=t.rays>.001&&w>.1;if(T){a.raysMask.uniforms.tScene.value=i.scene.texture,this.pass(a.raysMask,i.raysA);let e=a.rays.uniforms;e.uFrame.value=0,e.tNow.value=i.raysA.texture,e.uLength.value=.62,this.pass(a.rays,i.raysB),e.tNow.value=i.raysB.texture,e.uLength.value=.16,this.pass(a.rays,i.raysA)}this.dissolve<1&&(this.dissolve=Math.min(1,this.dissolve+n/this.dissolveTime));let E=a.final.uniforms,D=this.dissolve;E.tNow.value=_.texture,E.tBloom.value=S.texture,E.tStreak.value=i.streakB.texture,E.tRays.value=i.raysA.texture,E.tFrozen.value=i.frozen.texture,E.uTexel.value.set(1/o,1/s),E.uSeed.value=this.frame*.7548%61,E.uAspect.value=o/s,E.uDissolve.value=D*D*(3-2*D),E.uExposure.value=t.exposure,E.uFade.value=t.fade,E.uGrade.value.set(t.warmth,t.saturation,t.contrast,t.lift),E.uOptics.value.set(t.bloom,t.streak,T?t.rays*dn.smoothstep(w,.1,.5):0,t.vignette),E.uShadowTint.value.fromArray(t.shadowTint),E.uHighTint.value.fromArray(t.highTint),this.pass(a.final,null),this.hasFrame=!0}dispose(){this.disposeTargets(),this.quad.dispose();for(let e of Object.values(this.m))e.dispose()}},Cv=13.5,wv=.58,Tv=[{steps:20,taps:30,ao:!0,mirror:.45,volume:.42},{steps:16,taps:22,ao:!0,mirror:.4,volume:.4},{steps:12,taps:16,ao:!1,mirror:.33,volume:.33}],Ev=class{constructor(e,t,n){this.gl=e.getContext(),this.pipe=t,this.resize=n,this.scale=.85,this.tier=0,this.queries=[],this.samples=[],this.frames=[],this.enabled=!0,this.ext=this.gl.getExtension(`EXT_disjoint_timer_query_webgl2`)}begin(){if(!this.ext||this.queries.length>4)return;let e=this.gl.createQuery();this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,e),this.open=e}end(){this.open&&=(this.gl.endQuery(this.ext.TIME_ELAPSED_EXT),this.queries.push(this.open),null)}tick(e,t){let n=this.gl;for(e<.2&&this.frames.push(e*1e3),this.frames.length>90&&this.frames.shift();this.queries.length&&n.getQueryParameter(this.queries[0],n.QUERY_RESULT_AVAILABLE);){let e=this.queries.shift();n.getParameter(this.ext.GPU_DISJOINT_EXT)||this.samples.push(n.getQueryParameter(e,n.QUERY_RESULT)/1e6),n.deleteQuery(e)}if(this.samples.length>60&&this.samples.shift(),!this.enabled||this.frames.length<45)return;let r=ey(this.frames,.8),i=this.ms=this.samples.length>20?ey(this.samples,.7):0;(t||r>42)&&(r>19?this.adjust(Math.max(.82,Math.min(.94,Math.sqrt(Cv/(i||r))))):i&&i<Cv*.7&&(this.scale<1||this.tier>0)&&this.adjust(Math.min(1.12,Math.sqrt(Cv*.86/i))))}adjust(e){let t=this.scale*e;if(this.samples.length=this.frames.length=0,t<wv&&this.tier<Tv.length-1)this.tier++,this.pipe.setQuality(Tv[this.tier]),this.scale=Math.max(wv,t*1.12);else if(t>.95&&this.tier>0)this.tier--,this.pipe.setQuality(Tv[this.tier]),this.scale=.82;else{let e=Math.min(1,Math.max(wv,t));if(Math.abs(e-this.scale)<.03)return;this.scale=e>.96?1:e}this.resize()}},ey=(e,t)=>{let n=[...e].sort((e,t)=>e-t);return n[Math.floor((n.length-1)*t)]},ty=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,ny=class{constructor(e){this.renderer=e,this.quad=new p1,this.aniso=Math.min(8,e.capabilities.getMaxAnisotropy())}options(e={}){return{depthBuffer:!1,generateMipmaps:!0,minFilter:c,magFilter:o,wrapS:To,wrapT:To,anisotropy:this.aniso,...e}}texture(e,t,n={},r){let i=new rr(e,e,this.options(r));return this.run(i,t,n),i.texture}array(e,t,n,r={},i){let a=new ar(e,e,t,this.options(i)),o=this.material(n,{...r,uLayer:{value:0}});a.texture.generateMipmaps=!1;for(let e=0;e<t;e++)e===t-1&&(a.texture.generateMipmaps=!0),o.uniforms.uLayer.value=e,this.draw(a,o,e);return o.dispose(),a.texture}material(e,t){return new iu({vertexShader:ty,fragmentShader:`varying vec2 vUv;
${e}`,uniforms:t,depthTest:!1,depthWrite:!1})}run(e,t,n){let r=this.material(t,n);this.draw(e,r,0),r.dispose()}draw(e,t,n){let r=this.renderer.getRenderTarget();this.renderer.setRenderTarget(e,n),this.quad.material=t,this.quad.render(this.renderer),this.renderer.setRenderTarget(r)}dispose(){this.quad.dispose()}},ry=(e,t,n)=>[[-e+n,t],[e-n,t],[e,t-n],[e,-t+n],[e-n,-t],[-e+n,-t],[-e,-t+n],[-e,t-n]];function iy(e,t,n,r,i,a,o,s){if(!s){e.box(n,i,r,a*.5,4,o*.4,X.MECH,{top:X.ROOF});return}e.box(n,i,r,a*.98,1.1,o*.98,X.CONCRETE,{top:X.ROOF,ao:.8});let c=t.int(4,8);for(let s=0;s<c;s++){let s=t.range(2,6);e.box(n+t.range(-.36,.36)*a,i+1,r+t.range(-.36,.36)*o,s,t.range(1.6,5),t.range(2,6),t.pick([X.MECH,X.METAL,X.CONCRETE]),{top:X.ROOF,ao:.7,ao2:1})}for(let s=0;s<3;s++)e.cylinder(n+t.range(-.3,.3)*a,i+1,r+t.range(-.3,.3)*o,t.range(1,2.2),t.range(2.4,4.4),X.METAL,{top:X.ROOF,seg:9});for(let s=0;s<2;s++){let s=n+t.range(-.3,.3)*a,c=r+t.range(-.3,.3)*o,l=t.range(9,24);e.cylinder(s,i+1,c,.35,l,X.METAL,{r2:.12,seg:5}),e.box(s,i+l*.55,c,2.2,.2,.2,X.METAL),e.box(s,i+l*.75,c,.2,.2,1.6,X.METAL)}}function ay(e,t,n,r,i,a,o,s,c,l,u=X.CONCRETE){if(l)for(let l=a;l<o-1;l+=s)e.box(t,l,n,r+c*2,.55,i+c*2,u,{top:X.ROOF,bottom:!0,lit:0})}function oy(e,t,n,r,i,a,o,s,c,l,u=X.METAL){if(l)for(let l=0;l<=s;l++){let d=-.5+l/s;for(let s of[-1,1])e.box(t+d*r,a,n+s*i/2,.55,o-a,c*2,u,{lit:0}),e.box(t+s*r/2,a,n+d*i,c*2,o-a,.55,u,{lit:0})}}var sy={slab(e,t,n){if(e.box(0,0,0,34,150,17,X.CURTAIN,{top:X.ROOF,lit:.02}),e.box(-12,0,0,8,166,20,X.CONCRETE,{top:X.ROOF}),e.box(9,40,0,17,10,19,X.MECH),e.box(9,104,0,17,7,19,X.MECH),e.box(0,0,0,40,14,24,X.PUNCHED,{top:X.ROOF,lit:.03}),ay(e,4,0,27,17,18,148,14.4,.7,n),oy(e,5,0,23,17,14,150,7,.45,n),iy(e,t,5,0,150,22,16,n),iy(e,t,-12,0,166,8,18,n),n)for(let n=0;n<5;n++)e.box(-17,24+n*26,t.range(-5,5),2.4,12,5,X.MEGA,{bottom:!0})},setback(e,t,n){let r=38,i=34,a=0,o=[X.PUNCHED,X.RIBBON,X.PUNCHED,X.FINS,X.CURTAIN,X.MECH];for(let t=0;t<6;t++){let s=[30,42,38,34,26,12][t];e.box(0,a,0,r,s,i,o[t],{top:X.ROOF,lit:.025,moss:.25}),n&&(e.box(0,a+s-1.4,0,r+1.6,1.6,i+1.6,X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.6}),oy(e,0,0,r,i,a,a+s,6-Math.min(t,3),.5,t<4,X.CONCRETE),ay(e,0,0,r,i,a+10.8,a+s-4,10.8,.35,!0)),a+=s,r-=5.4,i-=5}if(e.cylinder(0,a,0,.9,26,X.METAL,{r2:.14,seg:6}),e.cylinder(0,a,0,1.7,7,X.METAL,{r2:1.3,seg:6}),e.cylinder(5,a,-4,.35,13,X.METAL,{r2:.12,seg:5}),n)for(let t=0;t<4;t++)e.box(0,a+5+t*6,0,5-t,.4,5-t,X.METAL,{bottom:!0})},twin(e,t,n){for(let r of[-1,1]){let i=r>0?172:138;e.box(r*13,0,r*3,15,i,24,r>0?X.RIBBON:X.FINS,{top:X.ROOF,lit:.02}),e.box(r*13,0,r*3-13,7,i+7,5,X.CONCRETE,{top:X.ROOF}),ay(e,r*13,r*3,15,24,21.6,i,21.6,.8,n),oy(e,r*13,r*3,15,24,0,i,4,.35,n&&r>0),iy(e,t,r*13,r*3,i,14,22,n)}for(let t of[34,71,108])e.box(0,t,0,14,6,9,X.CURTAIN,{top:X.ROOF,bottom:!0,lit:.05}),n&&e.box(0,t-1.2,0,14,1.2,10,X.METAL,{bottom:!0});e.box(0,0,0,44,11,34,X.CONCRETE,{top:X.ROOF,moss:.5})},mega(e,t,n){e.prism(ry(22,20,3),0,26,X.CONCRETE,{scale:.88,top:X.ROOF,moss:.3}),e.box(0,24,0,35,96,31,X.MEGA,{top:X.ROOF,lit:.03}),e.box(0,120,0,27,22,25,X.MECH,{top:X.ROOF});let r=n?26:5;for(let n=0;n<r;n++){let n=t.sign(),r=t.range(28,108),i=t.range(5,13),a=t.range(6,20),o=t.range(1.2,4);t.chance(.5)?e.box(t.range(-10,10),r,n*(15.5+o/2),i,a,o,t.pick([X.MEGA,X.PUNCHED,X.CONCRETE]),{top:X.ROOF,bottom:!0,lit:.04}):e.box(n*(17.5+o/2),r,t.range(-9,9),o,a,i,t.pick([X.MEGA,X.PUNCHED,X.CONCRETE]),{top:X.ROOF,bottom:!0,lit:.04})}if(n)for(let n=0;n<14;n++){let n=t.sign(),r=t.range(-15,15);e.cylinder(r,26,n*16,t.range(.3,.8),t.range(50,94),X.METAL,{seg:6})}iy(e,t,0,0,142,26,24,n)},taper(e,t,n){let r=ry(18,18,6);e.prism(r,0,14,X.CONCRETE,{scale:.94,moss:.4});let i=r.map(([e,t])=>[e*.92,t*.92]),a=[[14,74,.86,X.CURTAIN],[78,136,.84,X.FINS],[140,188,.76,X.CURTAIN]];for(let[t,r,o,s]of a){e.prism(i,t,r,s,{scale:o,lit:.02,top:X.ROOF});let a=i.map(([e,t])=>[e*o,t*o]);if(e.prism(a.map(([e,t])=>[e*1.08,t*1.08]),r,r+4,X.MECH,{top:X.ROOF}),n)for(let n=0;n<8;n++)e.tube([[i[n][0]*1.02,t,i[n][1]*1.02],[a[n][0]*1.02,r,a[n][1]*1.02]],.6,X.METAL,{seg:5});i=a}if(e.cylinder(0,192,0,2.6,15,X.METAL,{r2:1.9,seg:8}),e.cylinder(0,207,0,1.1,34,X.METAL,{r2:.18,seg:6}),n)for(let t=0;t<5;t++)e.cylinder(0,196+t*7,0,5-t*.8,.7,X.METAL,{seg:10})},stack(e,t,n){let r=0,i=[X.CONCRETE,X.RIBBON,X.PUNCHED,X.CURTAIN,X.RIBBON,X.BALCONY,X.MECH];for(let a=0;a<7;a++){let o=[12,28,24,32,22,26,8][a],s=30-a*1.6+t.range(-3,3),c=27-a*1.4+t.range(-3,3),l=t.range(-4,4),u=t.range(-4,4);e.box(l,r,u,s,o,c,i[a],{top:X.ROOF,bottom:!0,lit:.03,moss:.35}),n&&(e.box(l,r+o,u,s*.72,1.6,c*.72,X.CONCRETE),ay(e,l,u,s,c,r+7.2,r+o,7.2,.5,!0),iy(e,t,l,u,r+o,s*.6,c*.6,a===6)),r+=o+1.6}},arcology(e,t,n){let r=n?11:6;for(let t=0;t<r;t++){let n=t/r,i=46*(1-n*.78),a=n*210,o=210/r,s=ry(i/2,i/2.2,i*.12);e.prism(s,a,a+o*.9,t%3==2?X.MECH:X.MEGA,{scale:.95,top:X.ROOF,lit:.025,moss:.5}),e.prism(s.map(([e,t])=>[e*1.03,t*1.03]),a+o*.88,a+o,X.CONCRETE,{top:X.ROOF,moss:.9})}if(n)for(let[t,n]of[[1,1],[-1,1],[1,-1],[-1,-1]])e.tube([[t*23,0,n*21],[t*14,105,n*13],[t*5.5,216,n*5]],1.6,X.CONCRETE,{seg:6,r2:.7});e.cylinder(0,210,0,1,27,X.METAL,{r2:.16,seg:6})},needle(e,t,n){e.box(0,0,0,30,9,30,X.CONCRETE,{top:X.ROOF,moss:.5}),e.cylinder(0,9,0,7,150,X.FINS,{r2:5,seg:n?14:8,top:X.ROOF,lit:.015});for(let[t,r,i]of[[96,13,7],[112,10,4],[150,15,9]])e.cylinder(0,t-3,0,r*.5,3,X.METAL,{r2:r,seg:n?16:8}),e.cylinder(0,t,0,r,i,X.CURTAIN,{seg:n?16:8,top:X.ROOF,lit:.05});if(e.cylinder(0,159,0,2.2,14,X.METAL,{r2:1.4,seg:7}),e.cylinder(0,173,0,.9,44,X.METAL,{r2:.16,seg:6}),n)for(let t=0;t<4;t++){let n=t*1.57+.4;e.tube([[Math.cos(n)*17,0,Math.sin(n)*17],[Math.cos(n)*8,60,Math.sin(n)*8],[Math.cos(n)*6,94,Math.sin(n)*6]],1,X.CONCRETE,{seg:6})}},block(e,t,n){if(e.box(0,0,0,38,34,30,X.BALCONY,{top:X.ROOF,lit:.03,moss:.4}),e.box(-6,34,2,22,18,20,X.PUNCHED,{top:X.ROOF,lit:.03,moss:.4}),e.box(12,0,-8,9,58,9,X.CONCRETE,{top:X.ROOF}),ay(e,0,0,38,30,7.2,34,7.2,.9,n),iy(e,t,8,6,34,18,14,n),iy(e,t,-6,2,52,20,18,n),n)for(let n=0;n<12;n++)e.box(t.range(-17,17),t.range(4,30),t.sign()*15.6,t.range(1.4,4),t.range(1,3),1.4,X.MECH,{bottom:!0})},ruin(e,t,n){e.box(0,0,0,32,74,26,X.PUNCHED,{top:X.ROOF,moss:.6,lit:.01}),e.box(-9,0,0,8,128,9,X.CONCRETE,{top:X.ROOF,moss:.3});let r=n?11:5,i=n?4.2:9;for(let a=0;a<r;a++){let o=78+a*i,s=1-a/r;if(e.box(-9+s*9,o,t.range(-1,1),14+18*s*t.range(.7,1),.7,25*(.45+.55*s),X.CONCRETE,{top:X.ROOF,bottom:!0,moss:.7,ao:.8}),n)for(let n=0;n<7;n++)t.chance(.9*s+.2)&&e.box(-14+n*4.6*s,o-3.7,t.sign()*10*s,.7,3.8,.7,X.CONCRETE,{ao:.7})}if(ay(e,0,0,32,26,10.8,72,10.8,.5,n),n)for(let n=0;n<16;n++){let n=t.range(-14,14),r=t.range(-11,11),i=t.range(74,104);e.tube([[n,i,r],[n+t.range(-2,2),i+t.range(1,4),r+t.range(-2,2)]],.09,X.METAL,{seg:3})}}};Object.keys(sy);var cy={slab:166,setback:190,twin:172,mega:142,taper:200,stack:162,arcology:215,needle:170,block:58,ruin:128};function ly(e,t){let n=new v0;return sy[e](n,av(e.length*977+e.charCodeAt(1)*31),t),n.build()}var uy={uCloud:{value:new U(.9,0,1,0)},uSunDisc:{value:0},uFlash:{value:new U(0,0,0,0)}},dy=2048,fy={rose:`#ff2a55`,cyan:`#25d6ff`,teal:`#1fffc0`,violet:`#8a5cff`,white:`#cfe6ff`,blue:`#3f7bff`,magenta:`#ff3fbf`};function py(e,t,n,r,i){let a=(e,t)=>[n+e/3*i,r+t/3*i];e.beginPath();for(let n=0,r=t.int(3,5);n<r;n++){let n=t.chance(.5),r=t.int(0,3),i=t.int(0,1),o=t.int(2,3);n?(e.moveTo(...a(i,r)),e.lineTo(...a(o,r)),t.chance(.3)&&e.lineTo(...a(o,Math.min(3,r+1)))):(e.moveTo(...a(r,i)),e.lineTo(...a(r,o)),t.chance(.3)&&e.lineTo(...a(Math.max(0,r-1),o)))}if(t.chance(.35)){let[n,r]=a(t.range(1,2),t.range(1,2));e.moveTo(n+i*.16,r),e.arc(n,r,i*.16,0,7)}e.stroke()}function my(e,t,n=m0){let r=[],i=[],a=[];for(let n of e.lamps){let[e,o,s]=n.p,c=r.length/3;r.push(e-.6,o,s-.14,e+.6,o,s-.14,e+.6,o,s+.14,e-.6,o,s+.14),i.push(c,c+1,c+2,c,c+2,c+3);for(let e=0;e<4;e++)a.push(+!!n.alive);n.alive&&t.add([e,o-.6,s],`#ffffff`,15,{group:`lamp`,radius:15,size:1.2,dir:[0,-1,0]})}let o=new mo;o.setAttribute(`position`,new K(r,3)),o.setAttribute(`aK`,new K(a,1)),o.setIndex(i);let s=new _s(o,n({side:2,vertexShader:`attribute float aK; varying float vK; varying vec3 vW; void main(){ vK = aK; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float vK; varying vec3 vW; void main(){ vec4 air = atmosphere(vec3(cameraPosition.x, abs(cameraPosition.y), cameraPosition.z), vW); gl_FragColor = vec4(vec3(.62, .84, 1.) * (vK * 16. * uNeon.z + .02) * air.a + air.rgb, 1.); }`}));return s.layers.enable(1),s.frustumCulled=!1,s}var hy=[-30,-1,-196],gy=[60,58,372],_y=[38,34,186],vy=class{constructor(){this.lights=[]}add(e,t,n,{radius:r=16,group:i=`steady`,size:a=.8,dir:o=null}={}){this.lights.push({p:e,c:new G(t),i:n,radius:r,group:i,size:a,dir:o})}build(){let[e,t,n]=_y,r=new Float32Array(e*t*n*4),i=new Float32Array(e*t*n*4),a=gy.map((e,t)=>e/_y[t]);for(let n of this.lights){let o=n.p.map((e,t)=>Math.max(0,Math.floor((e-n.radius-hy[t])/a[t]))),s=n.p.map((e,t)=>Math.min(_y[t]-1,Math.ceil((e+n.radius-hy[t])/a[t]))),c=n.group===`flicker`?i:r,l=[n.c.r*n.i,n.c.g*n.i,n.c.b*n.i];for(let i=o[2];i<=s[2];i++)for(let u=o[1];u<=s[1];u++)for(let d=o[0];d<=s[0];d++){let o=hy[0]+(d+.5)*a[0]-n.p[0],s=hy[1]+(u+.5)*a[1]-n.p[1],f=hy[2]+(i+.5)*a[2]-n.p[2],p=o*o+s*s+f*f,m=p/(n.radius*n.radius);if(m>=1)continue;let h=(1-m)*(1-m)/(p*.22+n.size+1);if(n.dir){let e=Math.sqrt(p)+.001;h*=Math.max(.12,(o*n.dir[0]+s*n.dir[1]+f*n.dir[2])/e)}let g=(i*e*t+u*e+d)*4;n.group===`lamp`?r[g+3]+=h*n.i:(c[g]+=l[0]*h,c[g+1]+=l[1]*h,c[g+2]+=l[2]*h)}}let s=r=>{let i=new Uint16Array(r.length);for(let e=0;e<r.length;e++)i[e]=pf.toHalfFloat(Math.min(r[e],6e4));let a=new or(i,e,t,n);return a.format=w,a.type=g,a.minFilter=a.magFilter=o,a.unpackAlignment=1,a.needsUpdate=!0,a};c0.uFieldA.value=s(r),c0.uFieldB.value=s(i),c0.uFieldMin.value.set(...hy),c0.uFieldSize.value.set(...gy)}},yy=512,by=class{constructor(){this.m=[],this.d=[],this.o=new ci}add(e,t,n,r,i,a,o,s,c,l,u,d){let f=this.o;f.position.set(e,t,n),f.rotation.set(o,a,s,`YXZ`),f.scale.set(r,i,r),f.updateMatrix(),this.m.push(...f.matrix.elements),this.d.push(c,l,u,d)}mesh(e,t){let n=this.d.length/4,r=e.clone();r.setAttribute(`iLeaf`,new bs(new Float32Array(this.d),4));let i=new tc(r,t,n);return i.instanceMatrix.array.set(this.m),i.instanceMatrix.needsUpdate=!0,i.receiveShadow=!0,i.computeBoundingSphere(),this.m=this.d=null,i}};function xy(e,t=1,n=.4){let r=[],i=[],a=[],o=[];for(let s=0;s<t;s++){let c=s/t*Math.PI,l=Math.cos(c),u=Math.sin(c);for(let[o,s]of[[0,0],[1,0],[1,1],[0,1]]){let c=o-.5,d=s-e;r.push(c*l,d,c*u);let f=new V(c*l*1.4+0,n+(s-.5)*.8,c*u*1.4+(t>1?0:.9)).normalize();i.push(f.x,f.y,f.z),a.push(o,s)}let d=s*4;o.push(d,d+1,d+2,d,d+2,d+3)}let s=new mo;return s.setAttribute(`position`,new K(r,3)),s.setAttribute(`normal`,new K(i,3)),s.setAttribute(`uv`,new K(a,2)),s.setIndex(o),s}function Sy(e,t,n,r,i,a,o=0){let s=[],c=(t,r,i,a,o)=>{let l=[t.slice()],u=t.slice(),d=r.slice();for(let e=0;e<4;e++){d=[d[0]+n.range(-.22,.22),d[1]+n.range(-.05,.2),d[2]+n.range(-.22,.22)];let t=Math.hypot(...d);if(d=d.map(e=>e/t),u=u.map((e,t)=>e+d[t]*i/4),l.push(u.slice()),o<3&&e>0){let e=n()*6.28,t=n.range(.6,1.1);c(u,[d[0]*.5+Math.cos(e)*t,d[1]*.6+n.range(0,.4),d[2]*.5+Math.sin(e)*t],i*n.range(.5,.72),a*.55,o+1)}}e.tube(l,a,X.CONCRETE,{seg:o>1?4:7,r2:a*.55,moss:o?.3:.75,ao:.8}),o>=2&&s.push(...l.slice(2))};c([r,o-.2,i],[n.range(-.14,.14),1,n.range(-.14,.14)],a*.62,a*.024,0);let l=o+a*.62;for(let e of s)for(let o=0;o<2;o++){let o=a*n.range(.13,.23),s=e[0]-r,c=e[1]-l,u=e[2]-i,d=Math.hypot(s,c,u)/(a*.42);t.add(e[0]+n.range(-.3,.3),e[1]+n.range(-.3,.3),e[2]+n.range(-.3,.3),o,o,n()*6.28,n.range(-.9,.5),n()*6.28,Math.min(1,Math.max(.05,.25+d*.4+c/a*.8+n.range(-.15,.15))),n(),2,.7)}}var Cy={deep:1.25,office:.7,mega:1.1,balcony:.95,resid:.5,glass:.45};function wy(e,t,n,r){let[i,a,o]=[0,1,2].map(e=>Math.ceil((n[e]-t[e])/r)+1),s=new Float32Array(i*a*o),c=Math.hypot(5,5,5)*.5*r*1.35;for(let n=0;n<o;n+=5)for(let l=0;l<a;l+=5)for(let u=0;u<i;u+=5){let d=e(t[0]+(u+2)*r,t[1]+(l+2)*r,t[2]+(n+2)*r),f=Math.abs(d)>c;for(let c=n;c<Math.min(n+5,o);c++)for(let n=l;n<Math.min(l+5,a);n++)for(let o=u,l=c*i*a+n*i+u;o<Math.min(u+5,i);o++,l++)s[l]=f?d:e(t[0]+o*r,t[1]+n*r,t[2]+c*r)}let l=new Int32Array(i*a*o).fill(-1),u=[],d=[],f=i,p=i*a,m=[0,1,f,f+1,p,p+1,p+f,p+f+1],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let e=0;e<o-1;e++)for(let n=0;n<a-1;n++)for(let a=0;a<i-1;a++){let i=e*p+n*f+a,o=0;for(let e=0;e<8;e++)s[i+m[e]]<0&&(o|=1<<e);if(o===0||o===255)continue;let c=0,d=0,g=0,_=0;for(let[e,t]of h){if((o>>e&1)==(o>>t&1))continue;let n=s[i+m[e]],r=n/(n-s[i+m[t]]);c+=(e&1)+r*((t&1)-(e&1)),d+=(e>>1&1)+r*((t>>1&1)-(e>>1&1)),g+=(e>>2&1)+r*((t>>2&1)-(e>>2&1)),_++}l[i]=u.length/3,u.push(t[0]+(a+c/_)*r,t[1]+(n+d/_)*r,t[2]+(e+g/_)*r)}let g=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?d.push(e,n,t,e,r,n):d.push(e,t,n,e,n,r))};for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=e*p+t*f+n,i=s[r]<0;i!==s[r+1]<0&&g(l[r-f-p],l[r-p],l[r],l[r-f],!i),i!==s[r+f]<0&&g(l[r-1-p],l[r-1],l[r],l[r-p],!i),i!==s[r+p]<0&&g(l[r-1-f],l[r-f],l[r],l[r-1],!i)}let _=new mo,v=new Float32Array(u.length),y=r*.6;for(let t=0;t<u.length;t+=3){let n=u[t],r=u[t+1],i=u[t+2],a=e(n+y,r,i)-e(n-y,r,i),o=e(n,r+y,i)-e(n,r-y,i),s=e(n,r,i+y)-e(n,r,i-y),c=Math.hypot(a,o,s)||1;v[t]=a/c,v[t+1]=o/c,v[t+2]=s/c}return _.setAttribute(`position`,new K(u,3)),_.setAttribute(`normal`,new wa(v,3)),_.setIndex(d),_}var Ty=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},Ey=(e,t,n)=>-Ty(-e,-t,n),e2=(e,t,n,r,i,a,o)=>{let s=Math.abs(e)-r+o,c=Math.abs(t)-i+o,l=Math.abs(n)-a+o;return Math.hypot(Math.max(s,0),Math.max(c,0),Math.max(l,0))+Math.min(Math.max(s,c,l),0)-o},t2=(e,t,n,r,i,a)=>{let o=Math.hypot(e/r,t/i,n/a),s=Math.hypot(e/(r*r),t/(i*i),n/(a*a));return s<1e-6?-Math.min(r,i,a):o*(o-1)/s},n2=(e,t,n,r,i,a,o)=>{let s=i[0]-r[0],c=i[1]-r[1],l=i[2]-r[2],u=e-r[0],d=t-r[1],f=n-r[2],p=Math.min(1,Math.max(0,(u*s+d*c+f*l)/(s*s+c*c+l*l)));return Math.hypot(u-s*p,d-c*p,f-l*p)-(a+(o-a)*p)},r2={coupe:{half:2.3,wb:1.42,r:.36,w:.93,sdf(e,t,n){let r=.1*Math.max(0,n-.8)**1.5,i=.05*Math.max(0,-n-1.2)**2,a=e2(e,t-.58+r*.5,n,.93-.05*Math.abs(n)*.5-.1*Math.max(0,t-.55),.33-r*.5-i,2.28,.17),o=t-.85,s=Ty(a,e2(e,o-.18,n+.22,.74-o*.42,.34-.13*Math.max(0,n+.22)**1.6-.1*Math.max(0,-n-.5)**1.8,1.52,.26),.16);for(let r of[1.42,-1.42])s=Ey(s,-Math.max(Math.hypot(t-.35,n-r)-.44,.6-Math.abs(e)),.05);return Math.max(s,.17-t)}},hauler:{half:2.7,wb:1.78,r:.41,w:1.02,sdf(e,t,n){let r=Math.max(0,n-1.7),i=e2(e,t-1.18,n+.1,1-.05*Math.max(0,t-1),.86-.22*r,2.58-.34*Math.max(0,t-.95),.2);for(let r of[1.78,-1.62])i=Ey(i,-Math.max(Math.hypot(t-.4,n-r)-.5,.7-Math.abs(e)),.05);return Math.max(i,.24-t)}},pod:{half:1.62,wb:.98,r:.31,w:.8,sdf(e,t,n){let r=e2(e,t-.86,n,.8-.14*Math.max(0,t-.8),.72-.1*n*n*.6,1.6-.25*Math.max(0,t-.7),.42);for(let i of[.98,-.98])r=Ey(r,-Math.max(Math.hypot(t-.3,n-i)-.38,.52-Math.abs(e)),.05);return Math.max(r,.16-t)}}};function i2(e){let t=wy(e.sdf,[-1.2,.02,-e.half-.15],[1.2,2.25,e.half+.15],.068),n=[];for(let t of[-1,1])for(let[r,i]of[[0,e.wb],[1,-e.wb*(e===r2.hauler?.91:1)]]){let a=new yl([[.02,-.1],[e.r*.55,-.1],[e.r*.62,-.13],[e.r*.94,-.13],[e.r,-.09],[e.r,.09],[e.r*.94,.13],[e.r*.62,.13],[e.r*.58,.07],[.02,.05]].map(([e,t])=>new B(e,t)),20);a.rotateZ(-Math.PI/2*t),a.scale(1,t>0&&r?.93:1,1),a.translate(t*(e.w-.13),e.r*(t>0&&r?.9:.97),i),n.push(a)}let r=[t,...n],i=[],a=[],o=[],s=[];r.forEach((e,t)=>{let n=i.length/3;i.push(...e.attributes.position.array),a.push(...e.attributes.normal.array);for(let n=0;n<e.attributes.position.count;n++)o.push(+!!t);s.push(...Array.from(e.index.array,e=>e+n))});let c=new mo;return c.setAttribute(`position`,new K(i,3)),c.setAttribute(`normal`,new K(a,3)),c.setAttribute(`aPart`,new K(o,1)),c.setIndex(s),c}var a2=`
  uniform highp sampler2D tDepth; uniform vec4 uLens; uniform vec2 uRes;
  float sceneDepth(){ float z = texture(tDepth, gl_FragCoord.xy / uRes).r; return uLens.x * uLens.y / (uLens.y - z * (uLens.y - uLens.x)); }`,[o2,s2]=[Y.faceX-.44,Y.faceX-Y.depth],c2=Y.z,l2=Y.roomHalf,u2=.16,d2=u2+Y.roomHeight,f2=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.kind=[],this.idx=[]}add(e,t,n=0,r){r&&e.applyMatrix4(r);let i=this.pos.length/3,a=e.attributes.position.count,o=new G(t);this.pos.push(...e.attributes.position.array),this.nor.push(...e.attributes.normal.array);for(let e=0;e<a;e++)this.col.push(o.r,o.g,o.b),this.kind.push(n);return this.idx.push(...Array.from(e.index?e.index.array:{length:a},(t,n)=>(e.index?t:n)+i)),this}box(e,t,n,r,i,a,o,{r:s=.02,kind:c=0,yaw:l=0,seg:u=4,pitch:d=0,roll:f=0}={}){let p=new bc(r,i,a,u,u,u),m=p.attributes.position,h=p.attributes.normal,g=new V,_=new V,v=new V(r/2,i/2,a/2);s=Math.min(s,r/2,i/2,a/2);for(let e=0;e<m.count;e++){g.fromBufferAttribute(m,e);for(let e of[`x`,`y`,`z`])Math.abs(g[e])<v[e]-1e-5&&(g[e]=Math.sign(g[e])*Math.min(v[e]-s,Math.abs(g[e])/(1-2/u+1e-6)*(v[e]-s)));_.set(Z(g.x,-v.x+s,v.x-s),Z(g.y,-v.y+s,v.y-s),Z(g.z,-v.z+s,v.z-s)),g.sub(_);let t=g.lengthSq()<1e-10?g.fromBufferAttribute(h,e):g.normalize();h.setXYZ(e,t.x,t.y,t.z),m.setXYZ(e,_.x+t.x*s,_.y+t.y*s,_.z+t.z*s)}return this.add(p,o,c,new W().makeRotationFromEuler(new gr(d,l,f)).setPosition(e,t+i/2,n))}mesh(e){let t=new mo;return t.setAttribute(`position`,new K(this.pos,3)),t.setAttribute(`normal`,new K(this.nor,3)),t.setAttribute(`color`,new K(this.col,3)),t.setAttribute(`aKind`,new K(this.kind,1)),t.setIndex(this.idx),new _s(t,e)}},p2={value:1},m2={uHeat:{value:1},uGT:{value:0},uTouch:{value:new U(0,0,0,0)}};function h2([e,t,n],r){let i=new f2,a=(e,t,n)=>{let r=new Cl(new sl(e.map(e=>new V(...e))),14,t,6);i.add(r,n,0)},o=(e,t,n,a,o)=>{let s=new fn().setFromUnitVectors(new V(0,0,1),new V(...n).normalize());for(let n=0;n<a;n++){let c=new xl(1,10,8);c.scale(.34*t,.62*t,.07*t),c.translate(0,.62*t,.1*t),c.rotateX(.32),c.rotateZ(n/a*6.283+r.range(-.1,.1)),c.applyQuaternion(s),c.translate(...e),i.add(c,o,0)}let c=new xl(.25*t,12,10);c.translate(...e),i.add(c,`#d99a1e`,0)},s=(e,t,n,a)=>{let o=new xl(1,10,6);o.scale(.32*t,.03*t,.9*t),o.translate(0,0,.8*t),o.rotateX(-a),o.rotateY(n),o.translate(...e),i.add(o,r.pick([`#3f5a26`,`#4c6b2c`,`#38502a`]),0)};for(let[r,i,s,c]of[[.07,.03,.3,.04],[-.03,.09,.22,.034],[.05,-.08,.18,.03]])a([[e,t-.05,n],[e+r*.3,t+s*.5,n+i*.4],[e+r,t+s,n+i]],.004,`#4b6330`),o([e+r+.012,t+s+.004,n+i],c,[.9,.42,.1],7,`#e9e2d3`);for(let i=0;i<16;i++)s([e,t+r.range(-.02,.12),n],r.range(.05,.09),r()*6.28,r.range(.1,.9));let c=new ou({vertexColors:!0,roughness:.55,side:2}),l=i.mesh(p0(c,{key:`flower`,surface:`float bk = pow(max(dot(normalize(vWorldPos - cameraPosition), uSunDir), 0.), 2.); totalEmissiveRadiance += diffuseColor.rgb * uSunColor * bk * .13; surfAO = .6;`}));return l.layers.enable(1),l}var g2=[`body`,`head`,`armL`,`foreL`,`handL`,`armR`,`foreR`,`handR`,`thighL`,`shinL`,`footL`,`thighR`,`shinR`,`footR`,`antenna`],_2={shell:0,rubber:1,metal:2,scarf:3,head:4,torso:5,lamp:6,tip:7},v2=.185,y2=.195,b2=.405,x2=.072,S2=.045,C2=(e,t)=>Math.sign(e)*Math.abs(e)**+t;function w2(e,t,n,r=.6,i=.6,a=28,o=18,s){let c=[],l=[],u=[];for(let d=0;d<=o;d++)for(let f=0;f<=a;f++){let p=(d/o-.5)*Math.PI,m=f/a*rv,h=Math.cos(p),g=Math.sin(p),_=Math.cos(m),v=Math.sin(m),y=e*C2(h,r)*C2(v,i),b=t*C2(g,r),x=n*C2(h,r)*C2(_,i);s&&([y,b,x]=s(y,b,x));let S=new V(C2(h,2-r)*C2(v,2-i)/e,C2(g,2-r)/t,C2(h,2-r)*C2(_,2-i)/n).normalize();if(c.push(y,b,x),l.push(S.x,S.y,S.z),f<a&&d<o){let e=d*(a+1)+f;u.push(e,e+1,e+a+2,e,e+a+2,e+a+1)}}let d=new mo;return d.setAttribute(`position`,new K(c,3)),d.setAttribute(`normal`,new K(l,3)),d.setIndex(u),s&&d.computeVertexNormals(),d}var T2=(e,t=20)=>new yl(e.map(([e,t])=>new B(e,t)),t),E2=(e,{p:t=[0,0,0],r:n=[0,0,0],s:r=[1,1,1]}={})=>{let i=new W().compose(new V(...t),new fn().setFromEuler(new gr(...n)),new V(...r));return e.applyMatrix4(i)},e4;function t4(){if(e4)return e4;let e={pos:[],nor:[],bone:[],part:[],idx:[],tail:[]},t=(t,n,r,i)=>{let a=e.pos.length/3,o=t.attributes.position.count;e.pos.push(...t.attributes.position.array),e.nor.push(...t.attributes.normal.array);for(let t=0;t<o;t++)e.bone.push(g2.indexOf(n)),e.part.push(_2[r]),i?e.tail.push(i[t*2],i[t*2+1]):e.tail.push(0,0);e.idx.push(...Array.from(t.index?t.index.array:{length:o},(e,n)=>(t.index?e:n)+a))};t(E2(w2(.168,.128,.138,.52,.62,44,28,(e,t,n)=>[e*(1-.1*Math.max(0,t/.128)**2),t-.012*(e/.168)**2,n*(1+t/.128*.04)]),{p:[0,.145,.012]}),`head`,`head`);for(let e of[-1,1])t(E2(T2([[.001,.034],[.03,.032],[.044,.022],[.05,.004],[.05,-.02],[.001,-.02]],24),{p:[e*.17,.142,0],r:[0,0,-e*Math.PI/2]}),`head`,`shell`),t(E2(T2([[.001,.012],[.016,.01],[.021,0],[.001,0]],16),{p:[e*.2,.142,0],r:[0,0,-e*Math.PI/2]}),`head`,`metal`);t(E2(T2([[.001,.02],[.022,.012],[.027,-.012],[.022,-.045],[.001,-.05]],18),{p:[-.15,.236,.062],r:[Math.PI/2,0,0]}),`head`,`metal`),t(E2(T2([[.001,.01],[.012,.008],[.0205,0],[.001,0]],16),{p:[-.15,.236,.08],r:[Math.PI/2,0,0]}),`head`,`lamp`),t(E2(new Cc(.0028,.0045,.16,6),{p:[0,.08,0]}),`antenna`,`metal`),t(E2(new xl(.0125,12,10),{p:[0,.166,0]}),`antenna`,`tip`),t(E2(T2([[.012,0],[.012,.01],[.006,.026],[.001,.026]],10)),`antenna`,`rubber`);for(let e=0;e<4;e++)t(E2(new Sl(.047-e*.003,.011,8,20),{p:[0,.3+e*.016,.004],r:[Math.PI/2,0,0]}),`body`,`rubber`);t(E2(w2(.136,.148,.112,.58,.72,40,26,(e,t,n)=>{let r=1-.2*Z((t-.02)/.13)**1.6-.1*Z(-t/.148)**2;return[e*r,t,n*(r*.6+.4)]}),{p:[0,.155,0]}),`body`,`torso`),t(E2(T2([[.074,.02],[.092,.006],[.092,-.014],[.07,-.03],[.001,-.034]],22),{p:[0,.012,0],s:[1.05,1,.86]}),`body`,`rubber`),t(E2(w2(.092,.105,.05,.45,.5,26,16),{p:[0,.175,-.125]}),`body`,`shell`);for(let e of[-1,1])t(E2(T2([[.001,.075],[.016,.07],[.024,.055],[.024,-.055],[.016,-.07],[.001,-.075]],14),{p:[e*.046,.18,-.176]}),`body`,`metal`);t(E2(w2(.045,.012,.014,.5,.5,14,6),{p:[0,.268,-.158]}),`body`,`rubber`);for(let e of[-1,1])t(E2(new Cl(new sl([[e*.05,.25,-.15],[e*.115,.265,-.11],[e*.128,.21,-.03],[e*.11,.15,.04]].map(e=>new V(...e))),18,.0055,6)),`body`,`rubber`);for(let[e,n]of[[-1,`L`],[1,`R`]]){t(E2(new xl(.033,16,12)),`arm${n}`,`rubber`),t(E2(w2(.04,.034,.042,.8,.8,18,12),{p:[e*.01,.012,0]}),`arm${n}`,`shell`),t(E2(new xc(.0155,.09,4,12),{p:[0,-.065,0]}),`arm${n}`,`metal`),t(E2(new xl(.022,14,10)),`fore${n}`,`rubber`),t(E2(T2([[.001,0],[.017,-.004],[.024,-.04],[.031,-.09],[.029,-.112],[.001,-.116]],18)),`fore${n}`,`shell`),t(E2(w2(.022,.018,.016,.8,.8,14,10),{p:[0,-.014,0]}),`hand${n}`,`rubber`);for(let e=0;e<3;e++){let r=(e-1)*.015;t(E2(new xc(.0062,.021,3,8),{p:[r,-.036,.002],r:[.12,0,r*5]}),`hand${n}`,`metal`),t(E2(new xc(.0055,.015,3,8),{p:[r*1.25,-.06,.008],r:[-.38,0,r*4]}),`hand${n}`,`rubber`)}t(E2(new xc(.0062,.021,3,8),{p:[-e*.026,-.024,.01],r:[-.3,0,-e*.8]}),`hand${n}`,`metal`),t(E2(new xl(.036,16,12)),`thigh${n}`,`rubber`),t(E2(new xc(.017,.13,4,12),{p:[0,-.09,0]}),`thigh${n}`,`metal`),t(E2(w2(.034,.055,.038,.7,.8,18,12),{p:[e*.004,-.062,.002]}),`thigh${n}`,`shell`),t(E2(new xl(.025,14,10),{s:[1.15,1,1]}),`shin${n}`,`rubber`),t(E2(T2([[.001,-.012],[.02,-.016],[.029,-.07],[.04,-.135],[.038,-.158],[.001,-.162]],20)),`shin${n}`,`shell`),t(E2(w2(.05,.034,.078,.7,.75,26,14,(e,t,n)=>[e,Math.max(t,-.018),n]),{p:[0,-.026,.02]}),`foot${n}`,`shell`),t(E2(w2(.053,.012,.083,.5,.75,24,8),{p:[0,-.034,.02]}),`foot${n}`,`rubber`)}{let e=[],n=[],r=[];for(let t=0;t<=56;t++)for(let i=0;i<=10;i++){let a=t/56*rv,o=i/10*rv,s=1+.16*Math.sin(a*3+1)+.1*Math.sin(a*7+o*2),c=.078+.008*Math.sin(a*2+.6),l=.0245*s*(1+.12*Math.sin(o*5+a*4)),u=Math.sin(a)*c,d=Math.cos(a)*c*.94,f=[Math.sin(a)*Math.cos(o),Math.sin(o),Math.cos(a)*Math.cos(o)];if(e.push(u+f[0]*l,.3+.012*Math.cos(a)*-1+f[1]*l*1.25+.006*Math.sin(a*4),d+f[2]*l+.004),n.push(...f),t<56&&i<10){let e=t*11+i;r.push(e,e+10+1,e+1,e+1,e+10+1,e+10+2)}}let i=new mo;i.setAttribute(`position`,new K(e,3)),i.setAttribute(`normal`,new K(n,3)),i.setIndex(r),i.computeVertexNormals(),t(i,`body`,`scarf`)}t(E2(w2(.026,.022,.018,.9,.9,14,10),{p:[.052,.292,-.07]}),`body`,`scarf`);for(let[e,n,r]of[[0,.33,.062],[1,.25,.056]]){let i=[],a=[],o=[],s=[];for(let t=0;t<=22;t++)for(let c=0;c<=5;c++){let l=t/22,u=c/5-.5;if(i.push(.052+u*r*(.55+.45*Math.min(1,l*3))+(e?.022:-.006),.288,-.082),a.push(0,0,-1),s.push(l*n,e+1+u*.5),t<22&&c<5){let e=t*6+c;o.push(e,e+1,e+5+1,e+1,e+5+2,e+5+1)}}let c=new mo;c.setAttribute(`position`,new K(i,3)),c.setAttribute(`normal`,new K(a,3)),c.setIndex(o),t(c,`body`,`scarf`,s)}let n=new mo;return n.setAttribute(`position`,new K(e.pos,3)),n.setAttribute(`normal`,new K(e.nor,3)),n.setAttribute(`aBone`,new K(e.bone,1)),n.setAttribute(`aPart`,new K(e.part,1)),n.setAttribute(`aTail`,new K(e.tail,2)),n.setIndex(e.idx),e4=n}var n4=`
attribute float aBone, aPart; attribute vec2 aTail;
uniform mat4 uBones[${g2.length}]; uniform float uWind; uniform float uClock;
// the free ends of the scarf: gravity, a trailing breeze, and a ripple that travels outwards
vec3 scarfTail(vec3 p, out vec3 n){
  float u = aTail.x, k = floor(aTail.y + .25), v = aTail.y - k; float lift = clamp(uWind, 0., 1.6);
  float ph = uClock * 5.2 - u * 21. + k * 1.7; float amp = u * (.10 + .24 * lift);
  float ang = mix(1.45, .52, clamp(lift, 0., 1.)) + .16 * sin(uClock * 1.7 + k * 2.);
  vec3 d = vec3(.10 * sin(uClock * 1.1 + k), -sin(ang), -cos(ang)); vec3 q = p + d * u;
  float w = sin(ph + v * 1.8) * amp * .22 + sin(ph * .53 + 1.) * amp * .20; q += vec3(w * .45, w * cos(ang), -w * sin(ang));
  q.z = min(q.z, -.142 - .05 * smoothstep(.0, .12, u)); 
  float s = cos(ph + v * 1.8) * amp * 3.4; n = normalize(vec3(s * .5, cos(ang), -sin(ang)) + d * s * .8); return q;
}`,r4=`
  vec3 rigTailN = objectNormal, rigTailP = position; if (aTail.y > .5) rigTailP = scarfTail(position, rigTailN);
  mat4 rigB = uBones[int(aBone + .5)]; objectNormal = mat3(rigB) * rigTailN;`,i4=`transformed = (rigB * vec4(rigTailP, 1.)).xyz;`,a4=`
// the face: two soft lights behind dark glass
float eyeShape(vec2 p, vec4 e, float side){ // e: openness, look x, look y, mood
  p -= vec2(side * .0545 + e.y * .020, e.z * .015); p.x *= side;
  float h = .0335 * max(e.x, .05), w = .0238 + .002 * (1. - e.x); vec2 q = abs(p) - vec2(w, h) + min(w, h) * .92;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - min(w, h) * .92;
  float joy = max(e.w, 0.), sad = max(-e.w, 0.);
  d = max(d, (.047 - .021 * joy) - length(p - vec2(0., -.047 - .012 * (1. - joy))) + (joy < .01 ? -1. : 0.));      // a smile lifts the lower lid
  d = max(d, dot(p - vec2(-.004, h * .62), normalize(vec2(.55, 1.))) - (sad < .01 ? 1. : .022 * (1. - sad)));          // sorrow lowers the outer corner
  return d;
}`,o4=class{constructor(){this.root=new ci,this.n={};for(let e of g2)this.n[e]=new ci;let e=this.n;this.root.add(e.body),e.body.add(e.head,e.armL,e.armR),e.head.add(e.antenna);for(let t of[`L`,`R`])e[`arm${t}`].add(e[`fore${t}`]),e[`fore${t}`].add(e[`hand${t}`]),this.root.add(e[`thigh${t}`]),e[`thigh${t}`].add(e[`shin${t}`]),e[`shin${t}`].add(e[`foot${t}`]);e.head.position.set(0,.352,.004),e.antenna.position.set(.085,.262,-.02);for(let[t,n]of[[-1,`L`],[1,`R`]])e[`arm${n}`].position.set(t*.148,.235,0),e[`fore${n}`].position.set(0,-.135,0),e[`hand${n}`].position.set(0,-.122,0),e[`shin${n}`].position.set(0,-.185,0),e[`foot${n}`].position.set(0,-.195,0);this.matrices=g2.map(()=>new W),this.inv=new W}pose(e){let t=this.n,n=e.stride,r=e.gait,i=e.phase,a=r*.013*Math.cos(i*2*rv),o=r*.016*Math.sin(i*rv);t.body.position.set(o,b2+a-e.crouch*.12+e.breath*.0025,0),t.body.rotation.set(e.lean+r*.045-e.crouch*.1,r*.075*Math.sin(i*rv),e.roll-o*1.6,`YXZ`),t.head.rotation.set(-e.headPitch-r*.03*Math.cos(i*2*rv+.6),e.headYaw-r*.05*Math.sin(i*rv),e.headRoll,`YXZ`),t.antenna.rotation.set(-.22+e.antenna*.6-r*.12*Math.sin(i*2*rv),0,-.24+.08*Math.sin(e.time*3.1)*(.2+r));for(let[a,s,c]of[[-1,`L`,0],[1,`R`,.5]]){let l=(i+c)%1,u,d=0,f=0;if(l<.5)u=Q(.5,-.5,l*2);else{let e=(l-.5)*2;u=Q(-.5,.5,e*e*(3-2*e)),d=Math.sin(e*Math.PI)*.062,f=Math.sin(e*rv)*.35+.15*Math.sin(e*Math.PI)}u*=n*r,d*=r,f*=r;let p=t.body.position.y-.012,m=p-(S2+d),h=+u,g=Math.min(Math.hypot(m,h),.378),_=Math.atan2(h,m),v=Math.acos(Z((v2**2+y2**2-g*g)/(2*v2*y2),-1,1)),y=-(_+Math.acos(Z((v2**2+g*g-y2**2)/(2*v2*g),-1,1))),b=Math.PI-v;t[`thigh${s}`].position.set(a*x2+o,p,0),t[`thigh${s}`].rotation.set(y,0,a*.02),t[`shin${s}`].rotation.x=b,t[`foot${s}`].rotation.x=-(y+b)+f;let x=e[`arm${s}`],S=r*.5*Math.sin((i+c+.5)*rv);t[`arm${s}`].rotation.set(-x[0]+S,x[3]||0,a*(.16+x[1]),`YXZ`),t[`fore${s}`].rotation.set(-x[2]-r*.35-Math.max(0,-S)*.5,0,0),t[`hand${s}`].rotation.set(-(x[4]||0),0,0)}this.root.position.set(e.x,e.y,e.z),this.root.rotation.y=e.yaw,this.root.updateMatrixWorld(!0),this.inv.copy(this.root.matrixWorld).invert(),g2.forEach((e,n)=>this.matrices[n].multiplyMatrices(this.inv,t[e].matrixWorld))}apply(e){e.position.copy(this.root.position),e.rotation.copy(this.root.rotation),e.updateMatrixWorld(!0)}},s4={x:0,y:0,z:0,yaw:0,phase:0,gait:0,stride:.3,crouch:0,breath:0,lean:0,roll:0,headYaw:0,headPitch:0,headRoll:0,antenna:0,time:0,armL:[.05,0,.35],armR:[.05,0,.35],open:1,lookX:0,lookY:0,mood:0,glow:1,lamp:1,warm:0,wind:.4},c4=class{constructor(){this.rig=new o4,this.uniforms={uBones:{value:this.rig.matrices},uWind:{value:.4},uClock:{value:0},uEye:{value:new U(1,0,0,0)},uEyeCol:{value:new G(.62,.9,1)},uEyeGlow:{value:1},uLampOn:{value:1},uTip:{value:1}},this.mesh=new _s(t4(),function(e){let t=new su({roughness:.5,metalness:0,clearcoat:.6,clearcoatRoughness:.2,side:2});p0(t,{key:`robot`,uniforms:e,vertexPars:`${n4}
varying vec3 vO, vON; varying float vPart; varying vec2 vTail;`,vertexNormal:r4,vertex:i4,vertexEnd:`vO = position; vON = normal; vPart = aPart; vTail = aTail;`,fragmentPars:`
      varying vec3 vO, vON; varying float vPart; varying vec2 vTail; uniform vec4 uEye; uniform vec3 uEyeCol; uniform float uEyeGlow, uLampOn, uTip;
      ${a4}
      vec4 tri(vec3 p, vec3 n, float s){ n = abs(n); n /= n.x + n.y + n.z; return texture(uNoise, p.zy * s) * n.x + texture(uNoise, p.xz * s + .3) * n.y + texture(uNoise, p.xy * s + .6) * n.z; }
      float line(float x, float w){ return smoothstep(w, w * .4, abs(x)); }
      // painted by a small hand, long ago
      float crayonSun(vec2 p){
        p += (texture(uNoise, p * 6.).rg - .5) * .006; float r = length(p), a = atan(p.y, p.x);
        float c = smoothstep(.0045, .002, abs(r - .0205)); float k = a / 6.28318 * 9.; float f = abs(fract(k) - .5) * r * .698; float ray = smoothstep(.0042, .002, f) * smoothstep(.028, .030, r) * smoothstep(.047 + .006 * sin(floor(k) * 5.), .043, r);
        float smile = smoothstep(.0035, .0015, abs(length(p - vec2(0., .0015)) - .0098)) * step(p.y, -.002); float eyes = smoothstep(.0036, .002, length(vec2(abs(p.x) - .0068, p.y - .0058)));
        return max(max(c, ray), max(smile, eyes)) * smoothstep(.25, .5, texture(uNoise, p * 9. + .2).g);
      }`,surface:`
      vec3 o = vO, n0 = normalize(vON); vec4 a = tri(o, n0, 3.1), b = tri(o, n0, 11.), c = tri(o, n0, 37.);
      float curv = length(fwidth(n0)) / (length(fwidth(o)) + 1e-5); float edge = smoothstep(26., 90., curv);
      float up = smoothstep(.2, .9, toWorld(normal).y);
      vec3 base; float rough, metal = 0.; coat = 0.;
      if (vPart > 2.5 && vPart < 3.5) { // wool, once bright red, knitted
        vec2 k = vTail.y > .5 ? vec2(vTail.x * 260., vTail.y * 34.) : vec2(atan(o.x, o.z) * 34., o.y * 330.);
        float knit = .5 + .5 * sin(k.x + abs(fract(k.y * .5) - .5) * 5.); base = mix(vec3(.30, .030, .020), vec3(.56, .085, .040), a.g + knit * .22 - .1);
        float stripe = vTail.y > .5 ? step(.5, fract(vTail.x * 11.)) * step(.22, vTail.x) : 0.; base = mix(base, vec3(.50, .40, .26), stripe * .8);
        base *= .45 + .75 * knit * .6 + .3 * b.g; base = mix(base, base * vec3(.45, .42, .4), smoothstep(.5, .72, a.b)); rough = .88; base *= mix(1., .62, uWet * .7);
      } else if (vPart > .5 && vPart < 1.5) { base = vec3(.026, .027, .029) * (.7 + b.g * .7); rough = .62; }
      else if (vPart > 1.5 && vPart < 2.5) { base = mix(vec3(.34, .335, .32), vec3(.16, .075, .035), smoothstep(.52, .66, a.g * .6 + b.r * .4)); metal = .8; rough = .34 + .3 * b.g; }
      else if (vPart > 5.5) { base = vec3(.5); rough = .2; totalEmissiveRadiance += (vPart < 6.5 ? vec3(.80, .92, 1.) * uLampOn * 9. : mix(vec3(1., .22, .08), uEyeCol, .6) * uTip * 3.5); }
      else {
        // enamel over steel: chipped along every edge it has ever fallen on
        base = mix(vec3(.56, .565, .525), vec3(.66, .66, .615), a.g); base *= .80 + .34 * b.g;
        if (vPart < .5) base = mix(base, vec3(.60, .33, .085) * (.7 + .5 * a.g), step(.0, 1.) * .0);
        float chip = smoothstep(.50, .60, b.r * .55 + c.g * .25 + edge * .34 + a.a * .06 - .06); vec3 under = mix(vec3(.17, .16, .15), vec3(.20, .082, .032), smoothstep(.4, .6, a.r));
        float seam = 0.;
        if (vPart > 4.5) { // torso: hatch, stripe, and the sun
          seam = line(o.y - .205, .0016) + line(o.y - .062, .0016) + line(abs(o.x) - .088, .0014) * step(.062, o.y) * step(o.y, .205) * step(0., o.z);
          float band = step(.216, o.y) * step(o.y, .243); base = mix(base, vec3(.60, .27, .055) * (.7 + .5 * b.g), band * .9);
          if (o.z > 0.) { float s = crayonSun((o.xy - vec2(-.004, .133)) * .82); base = mix(base, vec3(.86, .47, .03), s * .92); }
          for (int i = 0; i < 2; i++) seam += line(o.y - .030 - float(i) * .011, .0016) * step(abs(o.x), .05);
        } else if (vPart > 3.5) seam = line(o.z + .012, .0015) * step(.0, 1.) + line(o.y - .238, .0014) * step(o.z, .06);
        base = mix(base, under, chip); metal = chip * .5; rough = mix(.36, .62, chip); base *= 1. - clamp(seam, 0., 1.) * .8;
        float grime = smoothstep(.42, .7, a.b * .5 + a.a * .5) * .6 + (1. - edge) * .1; base *= mix(vec3(1.), vec3(.50, .45, .38), grime);
        float moss = up * smoothstep(.60, .72, a.r * .5 + b.b * .5) * .8; base = mix(base, vec3(.05, .075, .025), moss); coat = (1. - chip) * (1. - moss);
        if (vPart > 3.5 && vPart < 4.5) { // face
          vec2 f = vec2(o.x, o.y - .143); vec2 q = abs(f) - vec2(.128, .066) + .056; float plate = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .056;
          float g = smoothstep(.0012, -.0012, plate) * step(.02, o.z); float rim = smoothstep(.007, .004, abs(plate - .004)) * step(.02, o.z);
          base = mix(base, vec3(.045), rim); base = mix(base, vec3(.004, .005, .006), g); rough = mix(rough, .06, g); metal *= 1. - g; coat = mix(coat, 1., g);
          float d = min(eyeShape(f, uEye, 1.), eyeShape(f, uEye, -1.)); vec2 led = fract(f * 430.) - .5; float lp = mix(smoothstep(.52, .18, length(led)), .62, smoothstep(.2, .55, fwidth(f.x) * 430.));
          float on = smoothstep(.0012, -.0012, d); float halo = exp(-max(d, 0.) * 120.) * .11; float fall = .72 + .45 * smoothstep(-.03, .03, f.y);
          totalEmissiveRadiance += uEyeCol * g * (on * lp * fall * 1.35 + halo * .5) * uEyeGlow;
        }
      }
      // rain on enamel
      vec2 rp = (abs(n0.x) > .6 ? o.zy : abs(n0.y) > .6 ? o.xz : o.xy) * 150.; vec2 ri = floor(rp), rf = fract(rp) - .5; float rh = hash12(ri + vPart * 7.); vec2 ro = (hash22(ri) - .5) * .4; float rd = length(rf - ro);
      float bead = smoothstep(.34 * rh, .16 * rh, rd) * step(.45, rh) * uWet * step(.01, coat) * (1. - smoothstep(.15, .5, fwidth(rp.x)));
      if (vPart > 3.5 && vPart < 4.5 && o.z > .03 && abs(o.y - .143) < .06 && abs(o.x) < .12) bead *= step(.8, rh);
      normal = normalize(normal + vec3((rf - ro) * bead * 1.5, 0.)); rough = mix(rough, .05, bead);
      diffuseColor.rgb = base; roughnessFactor = mix(rough, rough * .72, uWet * coat); metalnessFactor = metal; surfAO = mix(.55, 1., smoothstep(-.05, .18, o.y + step(.5, abs(vPart - 5.) * .2)));`});let n=t.onBeforeCompile;return t.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace(`float fieldSat = 1.;`,`float fieldSat = .42; float coat = 0.;`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= coat;`)},t}(this.uniforms)),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.layers.enable(1),this.mesh.layers.enable(2);let e=new cu({side:2});e.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${n4}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec3 objectNormal = normal;
${r4}
${i4}`)},e.customProgramCacheKey=()=>`robot-depth`,this.mesh.customDepthMaterial=e,this.lamp=new _d(0xcfe8ff,0,22,.42,.75,1.6),this.lamp.layers.enableAll(),this.group=new li,this.group.add(this.mesh,this.lamp,this.lamp.target),this.cold=new G(.3,.8,1),this.warm=new G(1,.56,.2),this.head=new V,this.lampPos=new V,this.lampDir=new V(0,0,1),this.handR=new V,this.forward=new V,this.state={...s4}}update(e,t){let n=Object.assign(this.state,e),r=this.uniforms;n.time=t,n.breath=Math.sin(t*1.5),this.rig.pose(n),this.rig.apply(this.mesh);let i=t/3.7,a=Math.floor(i),o=(i-a)*3.7,s=.8+1.9*(cv(a*7.1)*.5+.5),c=1-Math.exp(-(((o-s)/.075)**2))-(cv(a*3.3)>.3?Math.exp(-(((o-s-.3)/.075)**2)):0);r.uEye.value.set(Z(n.open*c,.04,1.3),n.lookX+.12*cv(t*.7),n.lookY+.08*cv(t*.6+9),n.mood),r.uEyeCol.value.copy(this.cold).lerp(this.warm,n.warm),r.uEyeGlow.value=n.glow*(.96+.04*Math.sin(t*31)),r.uClock.value=t,r.uWind.value=n.wind+n.gait*.35+.12*cv(t*.8),r.uLampOn.value=n.lamp,r.uTip.value=(.2+.8*$(.5,.56,t*.6%1))*n.glow;let l=this.rig.n.head.matrixWorld;this.head.set(0,.14,.06).applyMatrix4(l),this.lampPos.set(-.15,.236,.09).applyMatrix4(l),this.handR.set(0,-.05,0).applyMatrix4(this.rig.n.handR.matrixWorld),this.lampDir.set(0,-.17,1).normalize().transformDirection(l),this.forward.set(0,0,1).transformDirection(this.rig.root.matrixWorld),this.lamp.position.copy(this.lampPos),this.lamp.target.position.copy(this.lampPos).add(this.lampDir),this.lamp.target.updateMatrixWorld(),this.lamp.intensity=n.lamp*26}},l4=(e,t,n,r,i,a=.03)=>({bone:e,k:a,d:(e,a,o)=>n2(e,a,o,t,n,r,i),c:[(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2],r:Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2])/2+Math.max(r,i)}),u4=(e,t,n,r,i,a=.03,o=0)=>{let s=Math.sin(o),c=Math.cos(o);return{bone:e,k:a,d:(e,a,o)=>(e-=t[0],a-=t[1],o-=t[2],t2(e,a*c+o*s,-a*s+o*c,n,r,i)),c:t,r:Math.max(n,r,i)}},d4=(e,t,n,r,i,a=0,o=.88)=>{let s=e-t,c=Math.cos(Math.atan2(r-n,s));return{bone:0,k:.035,c:[0,(e+t)/2,a],r:Math.hypot(s/2,r)*1.05,d:(l,u,d)=>{let f=(d-a)/o,p=Math.min(1,Math.max(0,(e-u)/s)),m=Math.atan2(l,f),h=1+(.03*Math.sin(m*i)+.018*Math.sin(m*(i*.5+1)+2))*p*p,g=(n+(r-n)*p**.85)*h,_=(Math.hypot(l,f)-g)*c;return Math.max(_*.9,t-.012*Math.sin(m*i)-u,u-e)}}};function f4(e,t,n,r,i,a=.3){let o=new V(...n).normalize(),s=new V(...r).normalize(),c=new V().crossVectors(o,s).normalize(),l=new V(...t),u=[],d=(e,t,n)=>l.clone().addScaledVector(o,e*i).addScaledVector(c,t*i).addScaledVector(s,n*i).toArray();u.push(l4(e,d(0,0,0),d(.045,0,0),.021*i,.027*i,.02),l4(e,d(.05,-.016,0),d(.075,.018,0),.02*i,.018*i,.02));for(let t=0;t<4;t++){let n=(t-1.5)*.0165,r=[.066,.078,.074,.058][t];u.push(l4(e,d(.085,n,0),d(.085+r,n*(1+a),-.006),.0088*i,.0066*i,.006))}return u.push(l4(e,d(.028,.026,0),d(.078,.056,-.004),.0105*i,.0078*i,.012)),u}function p4(e,t,n){let[r,i,a]=e,o=(e,n,o,s,c,l,u,d)=>u4(1,[r+e*t,i+n*t,a+o*t],s*t,c*t,l*t,u*t,d),s=[o(0,.022,-.012,.074,.088,.092,.03),o(0,-.036,.022,.054,.066,.06,.045),o(0,-.082,.042,.022,.017,.02,.03),o(0,-.012,.086,.0085,.021,.0135,.014,.35),o(0,-.027,.093,.0115,.0085,.01,.01),o(0,.017,.074,.043,.011,.013,.02),o(0,-.052,.078,.019,.0048,.0085,.008),o(0,-.0625,.0765,.015,.0052,.0085,.008),o(.073,-.008,-.004,.01,.023,.014,.008),o(-.073,-.008,-.004,.01,.023,.014,.008)];return s.carve=[[r+.028*t,i-5e-4*t,a+.09*t,.0165*t],[r-.028*t,i-5e-4*t,a+.09*t,.0165*t]],n===`short`&&s.push(o(0,.052,-.026,.083,.074,.092,.012),o(.012,.088,.038,.062,.028,.044,.02,.3)),n===`long`&&s.push(o(0,.044,-.026,.086,.082,.096,.012),o(0,-.05,-.062,.08,.105,.05,.05),o(.064,-.055,-.012,.024,.088,.046,.04),o(-.064,-.055,-.012,.024,.088,.046,.04),o(0,-.15,-.075,.064,.065,.036,.06),o(.022,.084,.044,.05,.025,.036,.02,.4)),n===`child`&&s.push(o(0,.046,-.022,.089,.082,.096,.012),o(0,.062,.058,.06,.024,.03,.02,.5),o(.098,.022,-.052,.032,.034,.03,.012),o(-.098,.022,-.052,.032,.034,.03,.012),o(.112,-.028,-.056,.022,.04,.02,.02),o(-.112,-.028,-.056,.022,.04,.02,.02)),s}var m4={father(){let e=[],t=[.185,1.435,-.005];e.push(u4(0,[0,1.29,0],.172,.19,.112),u4(0,[0,1.42,-.014],.17,.064,.078,.05),u4(0,[0,1.08,0],.152,.15,.108,.06),u4(0,[0,.93,-.006],.162,.13,.116,.05)),e.push(l4(0,[0,1.12,.005],[0,.8,0],.15,.172,.05)),e.push(l4(0,[0,1.42,-.012],[0,1.57,.006],.056,.05,.03),l4(0,[-.06,1.5,.02],[.06,1.5,.02],.026,.026,.02));for(let t of[-1,1])e.push(l4(0,[t*.088,.86,0],[t*.103,.49,.022],.088,.062),l4(0,[t*.103,.49,.022],[t*.112,.1,-.018],.062,.05),u4(0,[t*.12,.042,.04],.046,.042,.126,.02));e.push(l4(0,t,[.275,1.2,.09],.058,.047),l4(0,[.275,1.2,.09],[.33,1.075,.285],.046,.033),...f4(0,[.33,1.075,.285],[.22,-.32,.85],[.1,.92,.35],1)),e.push(l4(2,[-t[0],t[1],t[2]],[-.262,1.17,.05],.058,.047),l4(3,[-.262,1.17,.05],[-.18,1.02,.25],.046,.033),...f4(3,[-.18,1.02,.25],[.1,-.45,.85],[0,.88,.4],1));let n=p4([.012,1.665,.022],1.02,`short`);return{parts:e.concat(n),carve:n.carve,box:[[-.45,-.02,-.25],[.52,1.88,.55]],joints:{neck:[0,1.53,0],shoulder:[-.185,1.435,0],elbow:[-.262,1.17,.05]}}},mother(){let e=[];e.push(u4(0,[0,.8,0],.142,.165,.1),u4(0,[0,.925,-.012],.138,.052,.066,.05),u4(0,[0,.62,0],.118,.12,.092,.05),u4(0,[0,.47,-.02],.16,.12,.135,.06)),e.push(l4(0,[0,.93,-.01],[.006,1.045,.01],.044,.039,.03)),e.push(l4(0,[.085,.45,0],[.125,.44,.36],.092,.066,.04),l4(0,[.125,.44,.36],[.125,.09,.33],.062,.042),u4(0,[.125,.035,.375],.036,.035,.105,.02)),e.push(l4(0,[-.085,.45,0],[-.115,.085,.13],.094,.07,.04),l4(0,[-.115,.08,.13],[-.105,.065,-.26],.062,.04),u4(0,[-.105,.045,-.34],.036,.055,.06,.02)),e.push(d4(.56,.02,.135,.33,11,.06,1.02)),e.push(l4(0,[.152,.925,-.005],[.225,.715,.09],.046,.037),l4(0,[.225,.715,.09],[.135,.545,.285],.036,.026),...f4(0,[.135,.545,.285],[-.25,-.35,.8],[.1,.9,.3],.88)),e.push(l4(2,[-.152,.925,-.005],[-.27,.745,.085],.046,.037),l4(3,[-.27,.745,.085],[-.375,.69,.29],.036,.026),...f4(3,[-.375,.69,.29],[-.42,.1,.8],[-.2,.9,0],.88));let t=p4([0,1.13,.03],.95,`long`);return{parts:e.concat(t),carve:t.carve,box:[[-.6,-.02,-.44],[.42,1.32,.52]],joints:{neck:[0,1.01,0],shoulder:[-.152,.925,0],elbow:[-.27,.745,.085]}}},child(){let e=[];e.push(u4(0,[0,.7,0],.098,.115,.078),u4(0,[0,.785,-.006],.09,.038,.05,.04),u4(0,[0,.57,.002],.095,.09,.083,.05),d4(.62,.345,.088,.205,9)),e.push(l4(0,[0,.785,0],[0,.86,.012],.033,.031,.025));for(let t of[-1,1])e.push(l4(0,[t*.056,.4,0],[t*.06,.235,.012],.05,.038),l4(0,[t*.06,.235,.012],[t*.062,.06,-.008],.037,.028),u4(0,[t*.066,.032,.028],.032,.032,.074,.02));e.push(l4(0,[.104,.782,0],[.165,.64,.045],.034,.028),l4(0,[.165,.64,.045],[.215,.535,.13],.027,.021),...f4(0,[.215,.535,.13],[.25,-.65,.55],[.9,.2,0],.66));let t=[-.12,.765,.15],n=[-.095,.79,.285];e.push(l4(2,[-.104,.782,0],t,.034,.028),l4(3,t,n,.027,.021),...f4(3,n,[.05,1,.12],[0,.12,-1],.7,.7));let r=p4([0,.972,.022],.9,`child`);return{parts:e.concat(r),carve:r.carve,box:[[-.3,-.02,-.24],[.34,1.14,.42]],joints:{neck:[0,.845,.005],shoulder:[-.104,.782,0],elbow:t}}}};function h4(e,t,n,r=[`aWeight`]){let i=av(n),a=e.attributes.position.array,o=e.attributes.normal.array,s=e.index.array,c=s.length/3,l=new Float32Array(c),u=0;for(let e=0;e<c;e++){let[t,n,r]=[s[e*3]*3,s[e*3+1]*3,s[e*3+2]*3],i=a[n]-a[t],o=a[n+1]-a[t+1],c=a[n+2]-a[t+2],d=a[r]-a[t],f=a[r+1]-a[t+1],p=a[r+2]-a[t+2];u+=Math.hypot(o*p-c*f,c*d-i*p,i*f-o*d),l[e]=u}let d=[[`position`,a,3],[`normal`,o,3],...r.filter(t=>e.attributes[t]).map(t=>[t,e.attributes[t].array,e.attributes[t].itemSize])],f=d.map(([,,e])=>new Float32Array(t*e)),p=new Float32Array(t*4);for(let e=0;e<t;e++){let t=i()*u,n=0,r=c-1;for(;n<r;){let e=n+r>>1;l[e]<t?n=e+1:r=e}let a=i(),o=i();a+o>1&&(a=1-a,o=1-o);let m=1-a-o,[h,g,_]=[s[n*3],s[n*3+1],s[n*3+2]];d.forEach(([,t,n],r)=>{let i=n<=2;for(let s=0;s<n;s++)f[r][e*n+s]=i&&d[r][0]!==`aTail`?t[h*n+s]:t[h*n+s]*m+t[g*n+s]*a+t[_*n+s]*o}),p.set([i(),i(),i(),i()],e*4)}let m=new mo;return d.forEach(([e,,t],n)=>m.setAttribute(e,new wa(f[n],t))),m.setAttribute(`aRnd`,new wa(p,4)),m}var g4=`
uniform float uTime, uSolid, uGlitch, uLoss; uniform vec4 uTint; uniform vec3 uEmitter;
float hh(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
// tape damage: thin slabs of the image slip sideways
vec3 slip(vec3 w){ float t = floor(uTime * 13.); float b = floor(w.y * 34. + t * 3.); float k = step(1. - uGlitch * .55, hh(b + t * 17.)); float big = step(1. - uGlitch * .30, hh(floor(w.y * 6.) + t * 5.3));
  w.z += (hh(b * 1.7 + t) - .5) * .16 * k * uGlitch + (hh(t + 2.) - .5) * .10 * big * uGlitch; w.x += (hh(b + t * 2.) - .5) * .05 * k * uGlitch; return w; }`,_4=`attribute vec4 aWeight; uniform mat4 uSkin[4]; mat4 skin(){ return uSkin[0] * aWeight.x + uSkin[1] * aWeight.y + uSkin[2] * aWeight.z + uSkin[3] * aWeight.w; }`,v4=`
varying vec3 vW, vN; varying float vRed;
uniform float uSolid, uGlitch, uLoss; uniform vec4 uTint; uniform vec3 uKey;
void main(){
  vec3 V = normalize(cameraPosition - vW), N = normalize(vN); if (dot(N, V) < 0.) N = -N;
  float f = 1. - max(dot(N, V), 0.), rim = pow(f, 2.6);
  float key = max(dot(N, normalize(vec3(.35, .75, .55))), 0.), fill = max(dot(N, normalize(vec3(.2, -.6, -.5))), 0.);
  float y = vW.y; float lines = .5 + .5 * sin(y * 640. - uTime * 5.); lines = mix(lines, .5, smoothstep(.15, .6, fwidth(y * 640.) / 6.28));
  float sweep = exp(-pow((fract(y * .42 - uTime * .17) - .5) * 15., 2.));
  float n = texture(uNoise, vW.zy * 1.9 + vW.xx).g; float fray = smoothstep(uLoss - .06, uLoss + .10, n * .8 + .1 + (y - .2) * .08);
  float form = .055 + key * .30 + fill * .05 + rim * 1.15;
  vec3 c = mix(uTint.rgb, vec3(1., .80, .56), key * .35 + rim * .25);
  c = mix(c, vec3(.35, .86, 1.), clamp(rim * .30 + uGlitch * .30 * step(.6, fract(y * 17. + uTime * 3.)), 0., 1.));
  c = mix(c, vec3(1., .16, .09), vRed * .85);
  float a = form * (.64 + .5 * lines) * (1. + sweep * .7) * fray * uSolid * uTint.a;
  gl_FragColor = vec4(c * a * (1. + vRed * .5), 1.);
}`,y4=`
varying float vA; varying vec3 vC;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard; gl_FragColor = vec4(vC * exp(-r * 2.6) * vA, 1.); }`,b4=(e,t)=>`
${e}
attribute vec4 aRnd; varying float vA; varying vec3 vC; uniform float uPx; uniform vec2 uFocusD; ${g4}
void main(){
  ${t}
  // grains leave the figure when the recording fails, and rise like embers
  float leave = smoothstep(aRnd.x * .72, aRnd.x * .72 + .30, uLoss); vec3 drift = vec3(aRnd.y - .5, .35 + aRnd.z * .9, aRnd.w - .5) * leave * leave * 1.15;
  drift += .06 * leave * vec3(sin(uTime * 2. + aRnd.z * 20.), 0., cos(uTime * 1.7 + aRnd.y * 20.));
  w += drift + n * (.002 + .014 * leave * aRnd.y); w = slip(w);
  float tw = .55 + .45 * sin(uTime * (2. + aRnd.w * 7.) + aRnd.z * 40.); vec3 V = normalize(cameraPosition - w); float f = 1. - abs(dot(normalize(n), V)); float key = max(dot(n, normalize(vec3(.35, .75, .55))), 0.);
  vC = mix(mix(uTint.rgb, vec3(1., .82, .58), aRnd.w * .6 + leave * .3), vec3(.4, .88, 1.), step(.86, aRnd.y) * .75); vC = mix(vC, vec3(1., .16, .09), red * .8);
  vA = tw * (.26 + key * .55 + pow(f, 2.) * .95) * uSolid * uTint.a * (1. - smoothstep(.55, 1., leave) ) * step(aRnd.x, .25 + uSolid) * 1.25;
  vec4 mv = viewMatrix * vec4(w, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z; float blur = clamp(abs(d - uFocusD.x) / max(d, .3) * uFocusD.y, 0., 14.) * uPx;
  float s = max(1.25, (.0034 + .0030 * aRnd.z * aRnd.z) * projectionMatrix[1][1] * uPx * 540. / d); gl_PointSize = s + blur * .6; vA *= min(1., (s * s) / ((s + blur * .6) * (s + blur * .6)) * 1.6);
}`,x4=class{constructor(e){this.group=new li,this.u={uSolid:{value:0},uGlitch:{value:0},uLoss:{value:0},uPx:{value:1},uFocusD:e.uFocusD,uEmitter:{value:new V(...Y.family)}};let[t,n,r]=Y.family,i=new U(1,.56,.235,1),a=(e,i,a)=>new W().makeRotationY(Math.PI/2+a).setPosition(t+e,n,r+i);this.figures=[this.person(`father`,.0125,15e3,a(-.02,.16,0),i),this.person(`mother`,.0115,12e3,a(.52,.86,.3),i),this.person(`child`,.0085,11e3,a(1.02,.225,0),i)],this.little=this.robot(i),this.beam(t,n,r),this.light=new yd(0xffa552,0,9,1.7),this.light.position.set(t+.75,1.15,r+.1),this.light.layers.enableAll(),this.group.add(this.light),this.time=0,this.turn=new dv([[0,0],[8.6,0],[10.2,1],[22,1],[24,0]])}layersFor(e,t){return e.renderOrder=t,e.frustumCulled=!1,e.layers.enable(1),this.group.add(e),e}person(e,t,n,r,i){let a=function(e,t,n){let r=m4[e](),i=r.parts,a=i.length;new Float32Array(a);let o=wy((e,t,n)=>{let o=1e3;for(let r=0;r<a;r++){let a=i[r];Math.hypot(e-a.c[0],t-a.c[1],n-a.c[2])-a.r>o+.1||(o=Ty(o,a.d(e,t,n),a.k))}for(let i of r.carve)o=Ey(o,-(Math.hypot(e-i[0],t-i[1],n-i[2])-i[3]),.012);return o},r.box[0],r.box[1],t),s=o.attributes.position,c=new Float32Array(s.count*4);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=s.getZ(e),o=[1e3,1e3,1e3,1e3];for(let e=0;e<a;e++){let a=i[e].d(t,n,r);a<o[i[e].bone]&&(o[i[e].bone]=a)}let l=0;for(let t=0;t<4;t++)l+=c[e*4+t]=Math.exp(-o[t]*55);for(let t=0;t<4;t++)c[e*4+t]/=l}return o.setAttribute(`aWeight`,new wa(c,4)),{geometry:o,points:h4(o,n,e.length*77),joints:r.joints}}(e,t,n),o=[0,1,2,3].map(()=>new W),s={...this.u,uSkin:{value:o},uTint:{value:i}},c=`${_4}
`,l=`${c} varying vec3 vW, vN; varying float vRed; ${g4} void main(){ mat4 S = skin(); vec3 w = (S * vec4(position, 1.)).xyz; vN = normalize(mat3(S) * normal); w = slip(w); vW = w; vRed = 0.; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`;return this.passes(a.geometry,a.points,l,b4(c,`mat4 S = skin(); vec3 w = (S * vec4(position, 1.)).xyz; vec3 n = normalize(mat3(S) * normal); float red = 0.;`),s),{name:e,skin:o,place:r,joints:a.joints}}passes(e,t,n,r,i){let a=m0({uniforms:i,vertexShader:n,fragmentShader:`uniform float uSolid, uLoss; void main(){ if (uSolid < .04 || uLoss > .5) discard; gl_FragColor = vec4(0.); }`,colorWrite:!1,side:2}),o=m0({uniforms:i,vertexShader:n,fragmentShader:v4,transparent:!0,depthWrite:!1,blending:2,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),s=m0({uniforms:i,vertexShader:r,fragmentShader:y4,transparent:!0,depthWrite:!1,blending:2});this.layersFor(new _s(e,a),30),this.layersFor(new _s(e,o),31),this.layersFor(new pc(t,s),32)}robot(e){let t=new o4,n=t4(),r=h4(n,9e3,5,[`aBone`,`aPart`,`aTail`]),i={value:new W},a={...this.u,uTint:{value:e},uBones:{value:t.matrices},uWind:{value:.05},uClock:{value:0},uModel:i},o=`${n4}
uniform mat4 uModel;
`,s=`vec3 objectNormal = normal, transformed = position; ${r4} ${i4} vec3 w = (uModel * vec4(transformed, 1.)).xyz; vec3 n = normalize(mat3(uModel) * objectNormal); float red = step(2.5, aPart) * step(aPart, 3.5);`,c=`${o} varying vec3 vW, vN; varying float vRed; ${g4} void main(){ ${s} w = slip(w); vW = w; vN = n; vRed = red; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`;return this.passes(n,r,c,b4(o,s),a),{rig:t,model:i,uniforms:a}}beam(e,t,n){let r=new Cc(1.25,.06,2.1,40,1,!0);r.translate(0,1.05,0);let i=m0({uniforms:this.u,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec3 vW, vO, vN; void main(){ vO = position; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec3 vW, vO, vN; uniform float uSolid, uGlitch;
        void main(){ float a = atan(vO.z, vO.x); float s = texture(uNoise, vec2(a * .9 + uTime * .02, uTime * .013)).a * texture(uNoise, vec2(a * 2.2 - uTime * .03, .4)).g; float f = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
          float k = pow(s, 1.6) * exp(-vO.y * 1.15) * smoothstep(2.1, .9, vO.y) * f * f; gl_FragColor = vec4(vec3(1., .60, .27) * k * uSolid * (1.1 - uGlitch * .5) * .62, 1.); }`});this.layersFor(new _s(r,i),33).position.set(e,t+.07,n);let a=new _s(new Sc(1.5,48),m0({uniforms:this.u,transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 vP; uniform float uSolid; void main(){ float r = length(vP); float ring = smoothstep(.012, .0, abs(r - 1.06)) * .8 + smoothstep(.006, 0., abs(r - .98)) * .5 + smoothstep(.02, 0., abs(fract(r * 5. - uTime * .22) - .5) * .2) * .10 * smoothstep(1., .2, r); gl_FragColor = vec4(vec3(1., .58, .25) * (ring + exp(-r * 3.4) * .7) * uSolid * smoothstep(1.5, .9, r), 1.); }`}));a.rotation.x=-Math.PI/2,a.position.set(e,t+.022,n),this.layersFor(a,29)}update({t:e,solid:t,glitch:n,loss:r,reach:i},a,o){let s=t>.002;this.group.visible=!0;for(let e of this.group.children)e.isLight||(e.visible=s);let c=this.u;if(c.uSolid.value=t,c.uGlitch.value=n,c.uLoss.value=r,c.uPx.value=o,this.light.intensity=t*(1-r*.7)*5.2*(.92+.08*cv(a*7)),!s)return;let l=this.turn.at(e),u=Math.sin(e*1.6),d=new W,f=new W,p=new W,m=new gr,h=(e,t,n,r,i)=>e.makeTranslation(t[0],t[1],t[2]).multiply(f.makeRotationFromEuler(m.set(n,r,i,`YXZ`))).multiply(p.makeTranslation(-t[0],-t[1],-t[2]));for(let t of this.figures){let{skin:n,place:r,joints:a}=t,o=new W().copy(r),s=0,c=[0,0,0],f=[0,0,0],p=[0,0,0];if(t.name===`father`&&(s=.01*Math.sin(e*.7),c=[Q(.3,.1,l)+.02*u,Q(-.18,.02,l),.03],f=[.02*u,0,0]),t.name===`mother`&&(s=.012*Math.sin(e*.8+1),c=[Q(.16,.03,l),Q(.55,-.12,l)+.03*Math.sin(e*.9),Q(.12,-.05,l)],f=[.03*u,0,0]),t.name===`child`){s=.018*Math.sin(e*1.9)*(1-i),c=[Q(.22,-.02,l)-.04*i,Q(.95,0,l),Q(.14,-.05,l)+.05*Math.sin(e*1.3)*(1-i)];let t=(1-i)*l*$(9.6,10.4,e)*(1-$(13.2,14,e));f=[Q(Q(1.05,.35,t),.5,i),Q(Q(.75,.2,l),0,i),Q(Q(-.25,-.35,t),0,i)],p=[Q(Q(.25+.12*Math.sin(e*3.1)*(1-l),0,t),-.38,i),0,t*.45*Math.sin(e*7.2)]}o.multiply(h(d,[0,0,0],s*.4,s,s)),t.name===`child`&&o.multiply(new W().makeTranslation(0,0,.1*i)),n[0].copy(o),n[1].copy(o).multiply(h(d,a.neck,...c));let m=new W().copy(o).multiply(h(d,a.shoulder,...f));n[2].copy(m),n[3].copy(m).multiply(h(d,a.elbow,...p))}let{rig:g,model:_,uniforms:v}=this.little,[y,b,x]=Y.family;g.pose({...s4,time:e,breath:u,crouch:.02,headYaw:Q(-.75,.05,l),headPitch:Q(.42,.04,l),headRoll:.16*Math.sin(e*.8)*(1-l)-.1*l,armL:[.25,.1,.5],armR:[Q(.5,.2,l),.1,.7]}),v.uClock.value=e,_.value.makeRotationY(Math.PI/2+Q(.35,0,l)).setPosition(y+1,b,x-.24)}},S4=()=>new Promise(e=>setTimeout(e,0)),C4=class{constructor(e){this.renderer=e,this.scene=new _i,this.overlay=new _i,this.field=new vy,this.lens=null}async build(e){let t=[[`light`,()=>this.lights()],[`surfaces`,()=>this.surfaces()],[`avenue`,()=>this.avenue()],[`skyline`,()=>this.skyline()],[`signs`,()=>this.signs()],[`life`,()=>this.life()],[`air`,()=>this.air()],[`home`,()=>this.home()],[`memory`,()=>this.memory()]];for(let n=0;n<t.length;n++){e?.(n/t.length,t[n][0]),await S4();let r=performance.now();await t[n][1](),(this.timings||={})[t[n][0]]=Math.round(performance.now()-r)}e?.(1,`ready`)}lights(){let e=this.sun=new Sd(0xffffff,0);e.castShadow=!0,e.shadow.mapSize.set(2048,2048),e.shadow.bias=-6e-4,e.shadow.normalBias=.05,e.shadow.radius=2.2,e.shadow.camera.layers.set(2),e.layers.enableAll(),this.scene.add(e,e.target),this.sunFocus={center:new V(0,0,-60),radius:90}}surfaces(){let e=new ny(this.renderer);c0.uNoise.value=e.texture(512,`
  float h(vec2 p, float per, float s){ p = mod(p, per); vec3 q = fract(vec3(p.xyx + s) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float n(vec2 p, float per, float s){ vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.);
    return mix(mix(h(i, per, s), h(i + vec2(1, 0), per, s), f.x), mix(h(i + vec2(0, 1), per, s), h(i + vec2(1, 1), per, s), f.x), f.y); }
  float fbm(vec2 uv, float per, float s){ float v = 0., a = .5; for (int i = 0; i < 6; i++){ v += a * n(uv * per, per, s + float(i) * 7.3); per *= 2.; a *= .5; } return v; }
  void main(){
    float a = fbm(vUv, 4., 1.), b = fbm(vUv + vec2(.31, .17), 6., 31.), c = fbm(vUv, 16., 57.);
    vec2 w = vec2(fbm(vUv, 4., 91.), fbm(vUv, 4., 121.)) - .5;
    float ridge = 1. - abs(fbm(vUv + w * .22, 5., 151.) * 2. - 1.);   // cracks, veins, wisps
    gl_FragColor = vec4(a, b, c, ridge);
  }`),this.facades=T0(e),this.arch=E0(this.facades),e.dispose()}avenue(){let{geometries:e,mounts:t}=function(){let e=[new v0,new v0,new v0,new v0],t={ledges:[],walls:[],roofs:[],bands:[],buildings:[]},n=[`deep`,`resid`,`mega`,`balcony`,`glass`,`office`];for(let r of[-1,1]){let i=av(r<0?4111:9203),a=r<0?0:3;for(let o of hv(r,i)){let s=o.z0-o.z1-.4,c=(o.z0+o.z1)/2,l=o.home?`balcony`:n[a++%n.length],u=o.home?38:i.range(26,78),d=e[c>60?0:c>-56?1:c>-170?2:3],f=r<0?Math.PI/2:-Math.PI/2;d.at(r*h0.halfWidth,0,c,f);let p={ledges:[],walls:[],roofs:[],bands:[]},m=o.home?c-Y.z:0,h=_v(d,i,s,u,l,p,o.home?{home:m||1e-4}:{});o.home&&vv(d,m);let g=([e,t,n,...i])=>({p:r<0?[r*h0.halfWidth+n,t,c-e]:[r*h0.halfWidth-n,t,c+e],side:r,data:i});for(let e of[`ledges`,`walls`,`roofs`,`bands`])t[e].push(...p[e].map(g));t.buildings.push({side:r,z0:o.z0,z1:o.z1,zc:c,W:s,H:u,H1:h,style:l,home:o.home}),d.at()}}return function(e,t){let n=av(771),r=t=>e[t>60?0:t>-56?1:t>-170?2:3];t.lamps=[];let i=0;for(let e=150;e>-240;e-=27,i++){let a=i%2?1:-1,o=r(e),s=a*8.7,c=n.chance(.2)?n.range(-.09,.09):0;o.tube([[s,.1,e],[s+c*4,4,e+c*3],[s+c*8,7.6,e+c*6],[s-a*.5,8.5,e],[s-a*2.4,8.7,e]],.1,X.METAL,{seg:7,r2:.06}),o.box(s,.1,e,.34,1.1,.34,X.METAL,{ao:.7}),o.box(s-a*2.7,8.62,e,1.3,.12,.34,X.METAL,{bottom:!0}),t.lamps.push({p:[s-a*2.7,8.55,e],alive:i%3!=1,k:n()})}t.cables=[];for(let e=0;e<24;e++){let e=n.range(-210,140),i=n.range(-9,9),a=n.range(9,24),o=n.range(.8,3.2),s=[-13.1,a+n.range(-2,2),e],c=[13.1,a+n.range(-2,2),e+i];r(e).cable(s,c,o,n.range(.025,.05),X.METAL),n.chance(.45)&&t.cables.push({a:s,c,sag:o})}for(let e=0;e<10;e++){let e=n.sign(),t=n.range(-190,110);r(t).cable([e*12.9,n.range(5,9),t],[e*12.9,n.range(5,9),t-n.range(14,30)],n.range(.4,1.4),.03,X.METAL)}{let n=e[1];n.box(0,9.4,30,26.4,.5,3.4,X.CONCRETE,{bottom:!0,moss:.6,top:X.ROOF});for(let e of[-1,1])n.box(0,9.9,30+e*1.62,26.4,1.15,.1,X.METAL,{moss:.5}),n.box(0,13,30+e*1.5,26.4,.2,.2,X.METAL),t.ledges.push({p:[0,9.6,30+e*1.7],side:0,data:[22],along:`x`,out:e});for(let e=-12;e<=12;e+=4)for(let t of[-1,1])n.box(e,9.9,30+t*1.5,.14,3.2,.14,X.METAL);n.box(0,13.1,30,26.4,.12,3.5,X.SHUTTER,{bottom:!0,moss:.7})}{let r=e[2],i=-118;for(let[e,t]of[[-130,-9.4],[10.8,130]]){let n=(e+t)/2,a=t-e;r.box(n,15,i,a,1.7,3,X.CONCRETE,{bottom:!0,moss:.5,top:X.ROOF});for(let e of[-1.35,1.35])r.box(n,16.7,i+e,a-1.2,.6,.3,X.CONCRETE)}for(let[e,t]of[[-9.4,1],[10.8,-1]])for(let a=0;a<9;a++){let a=n.range(-1.3,1.3),o=n.range(15.1,16.6),s=n.range(.7,2.6);r.tube([[e,o,i+a],[e+t*s*.7,o-.1,i+a],[e+t*s,o-s*n.range(.4,1.1),i+a+n.range(-.4,.4)]],.035,X.METAL,{seg:4})}for(let e of[-70,-42,-14.5,14.5,42,70])r.box(e,0,i,2,13.4,2.4,X.CONCRETE,{moss:.4}),r.box(e,13,i,3,2,5,X.CONCRETE,{bottom:!0});for(let e=0;e<3;e++){let t=-19.2-e*16.6;r.box(t,17.2,i,16,3.3,2.9,X.RIBBON,{top:X.METAL,bottom:!0,v0:.4,moss:.25}),r.box(t,20.5,i,13,.4,1.8,X.MECH)}for(let e=0;e<16;e++){r.at(n.range(-7,7),0,i+n.range(-4,4),n.range(0,6.28));let e=n.range(.4,1.9);r.box(0,0,0,e*1.6,e*.6,e,X.CONCRETE,{moss:.6})}r.at();for(let[e,n]of[[-15,10],[16,10]])t.ledges.push({p:[e,15.1,-116.45],side:0,data:[n],along:`x`,out:1})}e[1].box(Y.faceX+Y.step.depth/2,h0.curb,Y.z,Y.step.depth,Y.step.h,Y.width+1.1,X.CONCRETE,{top:X.ROOF,moss:.3});for(let e=0;e<90;e++){let e=n.range(-190,130),t=n.sign(),i=r(e),a=t*n.range(8.5,12.3);if(Math.abs(e-Y.z)<5&&t<0)continue;let o=n();if(o<.28)i.cylinder(a,.14,e,.09,.95,X.METAL,{seg:7});else if(o<.45)i.at(a,.14,e,n.range(0,6.28)),i.box(0,0,0,.62,1.05,.55,X.METAL,{ao:.7}),i.box(0,1.05,0,.68,.08,.6,X.METAL),i.at();else if(o<.6){i.at(t*n.range(3,8),0,e,n.range(-.5,.5)),i.box(0,.35,0,2.1,.5,.09,X.SHUTTER,{bottom:!0});for(let e of[-.8,.8])i.box(e,0,0,.09,.9,.5,X.METAL);i.at()}else for(let r=0;r<9;r++){i.at(a+n.range(-1.2,1.2)-t*.8,.02,e+n.range(-1.3,1.3),n.range(0,6));let o=n.range(.08,.5)*(r?.7:1.3);i.box(0,0,0,o,o*n.range(.3,.8),o*n.range(.6,1.6),X.CONCRETE,{top:X.CONCRETE,taper:o*.1,moss:.4,ao:.6}),i.at()}}}(e,t),{geometries:e.map(e=>e.build()),mounts:t}}();this.mounts=t;for(let t of e)this.solid(new _s(t,this.arch));this.scene.add(function(){let e=[],t=[],n=(n,r,i,a)=>{let o=e.length/3;e.push(...n,...r,...i,...a),t.push(o,o+1,o+2,o,o+2,o+3)},{halfRoad:r,halfWidth:i,curb:a}=h0;n([-3200,0,1500],[3200,0,1500],[3200,0,-3600],[-3200,0,-3600]);let o=pv.map(([e,t])=>[Math.max(e,t),Math.min(e,t)]).sort((e,t)=>t[0]-e[0]);for(let e of[-1,1]){let t=300;for(let[s,c]of[...o,[-900,-901]]){let o=e*r,l=e*(i+.4),[u,d]=e>0?[o,l]:[l,o];n([u,a,t],[d,a,t],[d,a,s],[u,a,s]),e>0?n([o,0,s],[o,0,t],[o,a,t],[o,a,s]):n([o,0,t],[o,0,s],[o,a,s],[o,a,t]),n([u,0,t],[d,0,t],[d,a,t],[u,a,t]),t=c}}let s=new mo;s.setAttribute(`position`,new K(e,3)),s.setIndex(t),s.computeVertexNormals();let c=new _s(s,function(){let e=new ou({roughness:.8,metalness:0}),t=pv.map(([e,t])=>`max(${Math.min(e,t).toFixed(1)} - p.y, p.y - ${Math.max(e,t).toFixed(1)})`).reduce((e,t)=>`min(${e}, ${t})`);p0(e,{key:`ground`,uniforms:yv,fragmentPars:`
      uniform sampler2D uMirror; uniform mat4 uMirrorMat; uniform float uMirrorOn; uniform vec4 uStep[4];
      float gPuddle; vec3 gWN;

      vec2 ripples(vec2 p, float t){
        vec2 n = vec2(0.);
        for (int k = 0; k < 3; k++) {
          float fk = float(k); vec2 q = p * (2.1 + fk * .9) + fk * 17.3; vec2 c = floor(q), f = fract(q);
          float ph = hash12(c + fk * 31.) ; float tt = t * (1.15 + ph * .5) + ph * 9.; float age = fract(tt); vec2 o = hash22(c + floor(tt) * 7.7 + fk);
          vec2 d = f - (o * .5 + .25); float r = length(d);
          float w = sin((r - age * .42) * 58.) * exp(-abs(r - age * .42) * 24.) * (1. - age) * (1. - smoothstep(.18, .25, r));
          n += d / max(r, 1e-3) * w * step(ph, uRain * .95);
        }
        return n;
      }
      vec2 footfalls(vec2 p){
        vec2 n = vec2(0.);
        for (int i = 0; i < 4; i++) { vec4 s = uStep[i]; if (s.w <= 0.) continue; vec2 d = p - s.xy; float r = length(d); float f = s.z * .85;
          n += d / max(r, 1e-3) * sin((r - f) * 34.) * exp(-abs(r - f) * 9.) * exp(-s.z * 1.7) * smoothstep(1.9, .2, r) * s.w; }
        return n;
      }`,surface:`
      vec2 p = vWorldPos.xz;
      float dist = length(vWorldPos - cameraPosition);
      float detail = 1. - smoothstep(20., 110., dist);
      float walk = smoothstep(${(h0.halfRoad-.02).toFixed(2)}, ${h0.halfRoad.toFixed(2)}, abs(p.x)) * step(.05, vWorldPos.y);
      float onAvenue = 1. - smoothstep(14., 30., abs(p.x));
      vec4 n0 = texture(uNoise, p * .0113), n1 = texture(uNoise, p * .071 + .37), n2 = texture(uNoise, p * .43), n3 = texture(uNoise, p * 2.1);
      float speck = texture(uNoise, p * 5.3).b;

      // asphalt: patched, cracked, lines worn to ghosts
      vec3 asphalt = vec3(.052, .055, .060) * (.62 + .8 * n1.g) * (.7 + .6 * speck);
      vec2 patchId = floor(p * vec2(.24, .11) + n0.rg * 1.6);
      asphalt *= .84 + .32 * hash12(patchId);
      float crack = smoothstep(.958, .985, n1.a) * smoothstep(.42, .55, n0.b);
      float crack2 = smoothstep(.95, .985, texture(uNoise, p * .19 + .6).a) * smoothstep(.45, .6, n0.g);
      crack = max(crack, crack2 * .8) * onAvenue;
      float cross = ${t};
      float inCross = step(cross, 0.);
      float wear = smoothstep(.36, .60, n1.r * .55 + n2.g * .45);
      float dash = step(.5, fract(p.y / 9.)) ;
      float line = smoothstep(.09, .06, abs(abs(p.x) - .16)) + smoothstep(.09, .06, abs(abs(p.x) - 4.)) * dash + smoothstep(.09, .06, abs(abs(p.x) - 7.55));
      float zebra = step(.0, cross) * step(cross, 3.2) * step(.5, cross) * step(.5, fract(p.x / 1.15)) * step(abs(p.x), 7.4);
      float paint = clamp(line * (1. - inCross) * step(3.6, cross) + zebra, 0., 1.) * wear * onAvenue;
      asphalt = mix(asphalt, vec3(.34, .35, .34) * (.5 + .6 * n2.g), paint * .72);

      // pavement slabs
      vec2 sl = p / vec2(1.25, .9); sl.x += mod(floor(sl.y), 2.) * .5; vec2 sf = abs(fract(sl) - .5); vec2 sid = floor(sl);
      float joint = smoothstep(.468, .490, max(sf.x, sf.y));
      vec3 slab = vec3(.105, .108, .108) * (.72 + .42 * hash12(sid)) * (.6 + .75 * n2.r);
      slab *= 1. - joint * .7;
      vec3 base = mix(asphalt, slab, walk);
      base = mix(base, base * .3, crack * .9);

      // what the wind has brought and the cracks have kept
      float edgeX = smoothstep(6.4, 8., abs(p.x)) * (1. - walk) + walk * smoothstep(12.0, 13., abs(p.x));
      float damp = n0.g * .5 + n1.b * .5;
      float mossy = max(crack * smoothstep(.40, .5, damp), joint * walk * smoothstep(.42, .56, damp));
      mossy = max(mossy, smoothstep(.60, .74, damp + edgeX * .24 + n2.r * .12 - .06) * onAvenue);
      base = mix(base, mix(vec3(.018, .032, .012), vec3(.07, .092, .03), n2.b) * (.6 + speck * .8), mossy * .9);

      // standing water collects along the gutters and in every hollow
      float gutter = smoothstep(5.2, 7.9, abs(p.x)) * (1. - walk);
      float hollow = n0.r * .56 + n1.r * .30 + n2.r * .08 + gutter * .085 - walk * .055 + (1. - onAvenue) * -.2;
      gPuddle = smoothstep(.468, .512, hollow) * uWet;
      float film = uWet * (.72 + .28 * n1.g);
      base *= mix(1., .46, film);
      base = mix(base, base * vec3(.42, .5, .54), gPuddle);

      vec2 bump = (vec2(texture(uNoise, p * 2.1 + vec2(.012, 0.)).g, texture(uNoise, p * 2.1 + vec2(0., .012)).g) - n3.g) * 2.6;
      bump += (vec2(texture(uNoise, p * 5.3 + vec2(.02, 0.)).b, texture(uNoise, p * 5.3 + vec2(0., .02)).b) - speck) * .9;
      bump *= detail * (1. - gPuddle * .985) * mix(1., .65, walk);
      vec2 rip = (ripples(p, uTime) * uRain * .20 * (1. - smoothstep(7., 34., dist)) + footfalls(p) * .30) * mix(.14, 1., gPuddle);
      rip += (texture(uNoise, p * .35 + uTime * .035).rg - .5) * .018 * gPuddle;
      vec3 up = toWorld(normal);
      gWN = normalize(up + vec3(bump.x + rip.x, 0., bump.y + rip.y) * step(.5, up.y));
      normal = normalize((viewMatrix * vec4(gWN, 0.)).xyz);
      roughnessFactor = mix(mix(.86, .40 - .12 * n1.g, film), .035, gPuddle);
      roughnessFactor = mix(roughnessFactor, .95, mossy * (1. - gPuddle * .7));
      roughnessFactor = mix(roughnessFactor, .24, paint * film * .6 * (1. - gPuddle));
      surfAO = mix(1., .52, smoothstep(11.6, 13.2, abs(p.x)) * onAvenue) * (1. - crack * .5);
      diffuseColor.rgb = base;`});let n=e.onBeforeCompile;return e.onBeforeCompile=e=>{n(e),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`
      if (uMirrorOn > 0. && abs(vWorldPos.x) < 60.) {
        vec4 q = uMirrorMat * vec4(vWorldPos.x, 0., vWorldPos.z, 1.);
        vec2 uv = q.xy / q.w;
        float dd = length(vWorldPos - cameraPosition);
        uv += gWN.xz * vec2(.42, .9) * (1. / (1. + dd * .045)) * mix(.22, .36, gPuddle);
        float rr = material.roughness;
        float lod = rr * 7.2 * (1. - gPuddle) + gPuddle * .1;
        float spread = rr * rr * .30 * (1. - gPuddle);
        vec3 refl = vec3(0.); float ws = 0.;
        for (int i = -2; i <= 3; i++) { // rough wet ground smears light towards the viewer
          float fi = float(i); float w = exp(-fi * fi * .22);
          refl += min(textureLod(uMirror, uv + vec2(0., -fi * spread * .33), lod).rgb, vec3(14.)) * w; ws += w;
        }
        refl /= ws;
        float inside = smoothstep(0., .03, uv.x) * smoothstep(0., .03, 1. - uv.x) * smoothstep(-.02, .02, uv.y) * smoothstep(0., .02, 1. - uv.y);
        radiance = mix(radiance, refl * mix(1., 1.25, gPuddle), inside * uMirrorOn * (1. - smoothstep(.72, 1., rr)));
      }
      #include <lights_fragment_end>`)},e}());return c.receiveShadow=!0,c}())}skyline(){let e=function(e){let t=av(31337),n=new li,r=[],i=[],a=new Map,o=(e,n,r,i,o,s,c,l,u)=>{let d=`${e}|${+!!n}|${r}`;a.has(d)||a.set(d,[]),a.get(d).push({x:i,z:o,sx:s,sy:c,sz:l,yaw:u,seed:t(),hue:t(),lit:t.chance(.35)?t.range(.2,1.3):0,wear:t()})};for(let e of[-1,1])for(let n=0;n<26;n++)for(let a=520;a>-2300;a-=58){let s=e*(55+n*60+(n>0?t.range(-7,7):t.range(-3,5))),c=a+t.range(-8,8),l=Math.hypot(s,c+100);if(l>1950||n>0&&t.chance(.1)||Math.hypot(s-g0.x,c-g0.z)<250)continue;if(c<g0.z-120&&Math.abs(s)<330){t.chance(.5)&&o(`block`,!1,2,s,c,t.range(.8,1.3),t.range(.4,.8),1,0);continue}let u=60+300*$(.36,.74,uv(s*.0031+40,c*.0031+11,3))+t.range(-25,45),d;u*=1-.55*$(800,1800,l),n===0&&(u=Math.max(u,t.range(80,175))),c<-420&&Math.abs(s)<260&&(u=Math.min(u,t.range(46,128)+Math.abs(s)*.12)),d=u<74?t.pick([`block`,`block`,`ruin`,`stack`]):u>250?t.pick([`taper`,`setback`,`arcology`,`needle`,`twin`,`taper`]):t.pick([`slab`,`setback`,`twin`,`mega`,`mega`,`taper`,`stack`,`ruin`,`needle`,`slab`]);let f=Z(t.range(.82,1.2)*(u>220?1.25:1),.75,d===`arcology`?1.3:1.32),p=Z(u/cy[d],.42,1.9),m=t.int(0,3)*Math.PI/2;o(d,Math.abs(s)<190&&c<280&&c>-430,c>-60?0:c>-700?1:2,s,c,f,p,f,m);let h=cy[d]*p;Math.abs(s)<420&&c>-900&&[`slab`,`mega`,`block`,`ruin`,`stack`].includes(d)&&r.push([s,h-.2,c,13*f]),h>150&&t.chance(.4)&&i.push([s,h+(d===`needle`?50*p:16),c,t()])}let s={},c=new W,l=new fn,u=new V,d=new V,f=new V(0,1,0),p=0;for(let[t,r]of a){let[i,a]=t.split(`|`),o=s[`${i}${a}`]||=ly(i,a===`1`),m=new mo;for(let e of[`position`,`normal`,`uv`,`aSurf`])m.setAttribute(e,o.getAttribute(e));m.setIndex(o.index);let h=new Float32Array(r.length*4),g=new tc(m,e,r.length);r.forEach((e,t)=>{c.compose(u.set(e.x,-.2,e.z),l.setFromAxisAngle(f,e.yaw),d.set(e.sx,e.sy,e.sz)),g.setMatrixAt(t,c),h.set([e.seed,e.hue,e.lit,e.wear],t*4)}),m.setAttribute(`iData`,new bs(h,4)),g.computeBoundingSphere(),g.castShadow=g.receiveShadow=!0,g.userData.far=a!==`1`,g.layers.enable(1),n.add(g),p+=r.length}return{group:n,roofs:r,beacons:i,instances:p}}(this.arch);this.skylineInfo=e,e.group.children.forEach(e=>e.layers.enable(2)),this.scene.add(e.group,function(e,t){let n=new Cd,r=new bl(1,1);n.setIndex(r.index),n.setAttribute(`position`,r.getAttribute(`position`)),n.setAttribute(`iPos`,new bs(new Float32Array(e.flat()),4)),n.instanceCount=e.length;let i=new _s(n,t({transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 iPos; varying vec2 vP; varying float vI; varying vec3 vW; uniform float uTime;
      void main(){
        vP = position.xy * 2.;
        vec4 mv = viewMatrix * vec4(iPos.xyz, 1.);
        float beat = fract(uTime * .42 + iPos.w * .35);
        vI = smoothstep(0., .08, beat) * smoothstep(.5, .12, beat);
        float s = max(4.2, -mv.z * .0065);
        mv.xy += position.xy * s;
        vW = iPos.xyz;
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      varying vec2 vP; varying float vI; varying vec3 vW;
      void main(){
        float d = length(vP); if (d > 1.) discard;
        float T = atmosphere(cameraPosition, vW).a;
        gl_FragColor = vec4(vec3(1., .10, .06) * (exp(-d * d * 60.) * 16. + exp(-d * 5.) * .7 * (1. - d)) * vI * (T + .06), 1.);
      }`}));return i.frustumCulled=!1,i}(e.beacons,m0)),this.ring=function(e){let t=new v0,n=av(88),r=g0.radius,i=g0.tube,a=(e,t,n)=>[Math.sin(e)*t,Math.cos(e)*t,n],o=e=>e>.62&&e<1.12,s=(e,n,i,o,s,c,l={})=>{let u=(e,t,n)=>a(e,t,n),d={u0:e*r,v0:0,...l};t.quad(u(n,o,s),u(e,o,s),u(e,o,-s),u(n,o,-s),c,{...d,moss:.5}),t.quad(u(e,i,s),u(n,i,s),u(n,i,-s),u(e,i,-s),c,d),t.quad(u(e,o,s),u(n,o,s),u(n,i,s),u(e,i,s),c,d),t.quad(u(n,o,-s),u(e,o,-s),u(e,i,-s),u(n,i,-s),c,d),t.quad(u(e,o,-s),u(e,o,s),u(e,i,s),u(e,i,-s),X.MECH,{ao:.4}),t.quad(u(n,o,s),u(n,o,-s),u(n,i,-s),u(n,i,s),X.MECH,{ao:.4})};for(let e=0;e<132;e++){let c=e/132*Math.PI*2,l=(e+1)/132*Math.PI*2,u=(c+l)/2;if(o(u))continue;let d=o(u-.09)||o(u+.09),f=(l-c)*.035;if((!d||n.chance(.6))&&s(c+f,l-f,r-i*.5,r+i*.5,i*.62,e%6==0?X.MECH:e%2?X.CONCRETE:X.MEGA),s(c,l,r-i*.72,r-i*.5,i*.36,X.METAL),e%3==0&&s(c+f*6,c+f*16,r-i*.62,r+i*.66,i*.76,X.CONCRETE),d)for(let e=0;e<7;e++){let e=u>.87?-1:1,o=u+n.range(-.02,.02),s=r+n.range(-.45,.45)*i,c=n.range(-.5,.5)*i;t.tube([a(o,s,c),a(o+e*n.range(.02,.07),s+n.range(-6,2),c+n.range(-2,2)),a(o+e*n.range(.05,.1),s-n.range(4,16),c)],.32,X.METAL,{seg:4})}}for(let e of[-1,1])t.box(e*r*.42,-g0.y,0,62,34,54,X.CONCRETE,{top:X.ROOF,taper:9,moss:.7}),t.tube([[e*r*.95,-g0.y,0],[e*r*.93,-g0.y*.45,0],[e*r*.86,-r*.42,0]],7,X.CONCRETE,{seg:8,r2:4});for(let e=0;e<40;e++){let e=n.range(40,150),r=n.range(-60,70),i=n.range(4,17);t.at(e,-g0.y-1,r,n.range(0,6)),t.box(0,0,0,i,i*n.range(.4,1.1),i*1.4,X.CONCRETE,{taper:i*.12,moss:.6}),t.at()}let c=new _s(t.build(),e);return c.position.set(g0.x,g0.y,g0.z),c.rotation.y=.12,c.castShadow=c.receiveShadow=!0,c.layers.enable(1),c.userData.far=!0,c}(this.arch),this.ring.layers.enable(2),this.scene.add(this.ring,function(){let e=m0({side:1,depthWrite:!1,uniforms:uy,vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir = position;
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.);
        gl_Position = p.xyww;
      }`,fragmentShader:`
      varying vec3 vDir;
      uniform vec4 uCloud; uniform float uSunDisc; uniform vec4 uFlash;

      float cloud(vec2 p, float open){
        vec2 w = uCloud.w * vec2(.012, .02);
        vec4 a = texture(uNoise, p * .055 + w * .35);
        vec2 q = p + (a.rg - .5) * 2.6;
        float d = texture(uNoise, q * .031 + w * .22).r * .52 + texture(uNoise, q * .104 + w * .5).g * .28
                + texture(uNoise, q * .37 + w).b * .14 + texture(uNoise, q * .9 + w * 1.7).b * .06;
        return d + (uCloud.x - .5) * .62 - open;
      }

      // towering banks near the horizon, seen from the side
      float bank(vec2 q, float open){
        float w = uCloud.w * .05; vec4 a = texture(uNoise, q * vec2(.041, .062) + vec2(w * .3, 0.)); vec2 r = q * vec2(1., 1.55) + (a.rg - .5) * vec2(3.4, 2.2);
        float n = texture(uNoise, r * .037 + vec2(w * .3, 0.)).r * .50 + texture(uNoise, r * .098 + vec2(w * .6, 0.)).g * .27 + texture(uNoise, r * .27 + vec2(w, 0.)).b * .15 + texture(uNoise, r * .71 + vec2(w * 1.6, 0.)).b * .08;
        return n + (uCloud.x - .5) * .50 - open * 1.15;
      }

      void main(){
        vec3 d = normalize(vDir); d = normalize(vec3(d.x, max(d.y, .0), d.z));
        vec3 col = skyBase(d);
        float mu = max(dot(d, uSunDir), 0.);
        {
          float el = asin(clamp(d.y, 0., 1.)), az = atan(d.x, -d.z), h = d.y + .055, low = smoothstep(.62, .30, el);
          vec2 p = d.xz / h * 1.35, sp = uSunDir.xz / (max(uSunDir.y, 0.) + .055) * 1.35;
          vec2 q = vec2(az * 4.6, pow(el, .72) * 15.), sq = vec2(atan(uSunDir.x, -uSunDir.z) * 4.6, pow(max(uSunDir.y, .001), .72) * 15.);
          // the opening follows the sun: a long tear along the horizon, ragged at its edge
          float tear = exp(-pow((el - uSunDir.y * .9) * 4.4, 2.)) * exp(-pow(az * .95, 2.)), open = uCloud.y * (tear * .30 + .07 + pow(mu, 3.) * .08);
          float dn = low < 1. ? cloud(p, open) : 0., bn = low > 0. ? bank(q, open) : 0.; dn = mix(dn, bn, low);
          float dens = smoothstep(mix(.40, .47, low), mix(.74, .60, low), dn);
          vec2 toSun = normalize(sp - p + 1e-4), toSunQ = normalize(sq - q + 1e-4);
          float s1 = mix(smoothstep(.40, .80, cloud(p + toSun * .28, open)), smoothstep(.44, .70, bank(q + toSunQ * .45, open)), low);
          float s2 = mix(smoothstep(.40, .80, cloud(p + toSun * .85, open)), smoothstep(.44, .70, bank(q + toSunQ * 1.2, open)), low);
          float shade = exp(-(s1 * 1.5 + s2 * 1.1));
          vec3 clearSky = mix(uSkyHorizon * 1.15, uSkyZenith * 1.25, pow(d.y, .5)) + uGlowColor * (pow(mu, 6.) * .60 + exp(-d.y * 9.) * .5 * uCloud.y);
          float edge = smoothstep(.0, .45, dens) * smoothstep(1., .40, dens);
          vec3 lit = uSunColor * (shade * (.030 + phaseHG(mu, .55) * .13) + edge * (pow(mu, 10.) * .30 + pow(mu, 60.) * .35)) * uCloud.y;
          vec3 body = mix(uSkyHorizon, uSkyZenith, .35 + .4 * dn) * mix(1.34, .42, smoothstep(.40, .84, dn));
          body += uGlowColor * (.30 * shade + .06) * pow(mu, 2.);
          vec3 cl = (body + lit) * uCloud.z;
          vec2 fd = normalize(d.xz) - uFlash.xy;
          cl += vec3(.55, .68, 1.) * uFlash.z * exp(-dot(fd, fd) * 7.) * exp(-d.y * 2.5) * (.4 + dn);
          col = mix(clearSky, cl, dens);
          float clear = 1. - dens * .97;
          float disc = smoothstep(.99988, .99994, mu);
          col += uSunColor * uSunDisc * clear * (disc * 26. + pow(mu, 2600.) * 2.6 + pow(mu, 260.) * .16 + pow(mu, 30.) * .035);
        }
        vec4 air = atmosphere(vec3(0., max(cameraPosition.y, 1.), 0.), vec3(0., max(cameraPosition.y, 1.), 0.) + d * 3000.);
        col = col * air.a + air.rgb;
        gl_FragColor = vec4(col, 1.);
      }`}),t=new _s(new vl(1,3),e);return t.frustumCulled=!1,t.renderOrder=10,t.layers.enable(1),t}())}signs(){this.scene.add(function(e,t,n){let{texture:r,rects:i}=function(){let e=document.createElement(`canvas`);e.width=e.height=dy;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,dy,dy),av(515);let n={},r=0,i=0,a=0,o=(e,o,s,c)=>{r+o>dy&&(r=0,i+=a,a=0),n[e]=[r,i,o,s],a=Math.max(a,s),t.save(),t.beginPath(),t.rect(r,i,o,s),t.clip(),t.translate(r,i),t.lineCap=t.lineJoin=`round`,c((e,n)=>{t.globalCompositeOperation=`lighter`,t.shadowColor=`#00ff00`,t.strokeStyle=`#001800`,t.fillStyle=`transparent`;for(let[r,i]of[[34,n*1.6],[15,n*1.2],[6,n]])t.shadowBlur=r,t.lineWidth=i,t.strokeStyle=`#003c00`,e();t.shadowBlur=0,t.strokeStyle=`#ff0000`,t.lineWidth=n,e(),t.globalCompositeOperation=`source-over`},o,s),t.restore(),r+=o},s=(e,n=600)=>{t.font=`${n} ${e}px "Instrument Sans Variable", "Helvetica Neue", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`},l=(e,n,r,i,a,c=7)=>o(e,r,i,e=>{s(a),t.letterSpacing=`${a*.12}px`,e(()=>t.strokeText(n,r/2+a*.06,i*.53),c)}),u=(e,n,r,i,a,c=7)=>o(e,r,i*n.length+60,e=>{s(a),e(()=>[...n].forEach((e,n)=>t.strokeText(e,r/2,30+i*(n+.5))),c)});u(`aurora`,`AURORA`,190,150,138,9),u(`kino`,`KINO`,190,150,142,9);for(let[e,n]of[[`glyphA`,5],[`glyphB`,6],[`glyphC`,4]])o(e,180,n*160+40,r=>{let i=av(e.charCodeAt(5)*91);r(()=>{let r=av(e.charCodeAt(5)*91);for(let e=0;e<n;e++)py(t,r,40,40+e*160,100)},9),i()});l(`hotel`,`HOTEL`,620,200,150,9),l(`laundry`,`LAUNDRY`,700,170,118,7),l(`orbit`,`ORBIT 24`,660,170,124,7),l(`noodle`,`NOODLES`,720,170,122,7),l(`garden`,`SYNTHETIC GARDENS`,1180,150,92,6),l(`clinic`,`SLEEP CLINIC`,860,150,98,6),l(`records`,`RECORDS`,700,170,118,7),o(`glyphRow`,900,170,e=>e(()=>{let e=av(77);for(let n=0;n<6;n++)py(t,e,40+n*145,36,98)},8)),[...`TOMRW`].forEach(e=>o(`L${e}`,260,300,n=>{s(250,700),n(()=>t.strokeText(e,130,160),11)})),o(`ring`,300,300,e=>e(()=>{t.beginPath(),t.arc(150,150,96,-.4,5.1),t.stroke(),t.beginPath(),t.arc(150,150,58,0,7),t.stroke()},10)),o(`arrow`,420,200,e=>e(()=>{t.beginPath(),t.moveTo(60,100),t.lineTo(350,100),t.moveTo(290,50),t.lineTo(355,100),t.lineTo(290,150),t.stroke()},10)),o(`bar`,300,40,e=>e(()=>{t.beginPath(),t.moveTo(24,20),t.lineTo(276,20),t.stroke()},9));let d=new gc(e);return d.colorSpace=``,d.anisotropy=8,d.generateMipmaps=!0,d.minFilter=c,{texture:d,rects:n}}(),a=new v0,o=av(608),s=[],l=[],u=[],d=[],f=[],p=new G,m=(e,t,n,r,a,o,c,m)=>{let[h,g,_,v]=i[e],y=s.length/3;p.set(c);for(let[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.push(t[0]+a[0]*e*n/2+o[0]*i*r/2,t[1]+a[1]*e*n/2+o[1]*i*r/2,t[2]+a[2]*e*n/2+o[2]*i*r/2),l.push((h+(e+1)/2*_)/dy,1-(g+(1-(i+1)/2)*v)/dy),u.push(p.r,p.g,p.b),d.push(...m);f.push(y,y+1,y+2,y,y+2,y+3)},h=[0,1,0],g=e=>i[e][2]/i[e][3],_=(e,n,r,i,a)=>t.add(e,n,r*3.6*i[1],{group:i[0]===0?`steady`:`flicker`,radius:9+Math.sqrt(r)*3.6,size:r*.25,dir:a}),v=(e,t,n,r,i,o,s,c=1.35)=>{let l=i*g(e),u=t*(13-c-l/2+.5);for(let t of[1,-1])m(e,[u,r,n+t*.17],l,i,[t,0,0],h,o,s);a.box(u,r-i/2-.12,n,l+.22,i+.24,.3,X.METAL,{bottom:!0,ao:.8});for(let e of[-.3,.32])a.box(t*13-t*.9,r+i*e,n,2.2,.09,.09,X.METAL);for(let e=0;e<Math.ceil(i/3);e++)_([u,r-i/2+(e+.5)*3,n],o,l*Math.min(3,i),s)},y=(e,t,n,r,i,o,s,c=.16)=>{let l=i*g(e),u=t*(13-c);m(e,[u,r,n],l,i,[0,0,t],h,o,s),a.box(t*(13-c/2+.03),r-i/2-.05,n,c-.02,i+.1,l+.2,X.METAL,{bottom:!0,ao:.8}),_([u-t*.7,r,n],o,l*i,s,[-t,0,0])},b=(e=1)=>[0,e,o()],x=(e=1)=>[1,e,o()],S=(e=.6)=>[2,e,o()];v(`aurora`,1,47,14.5,9.2,fy.rose,x(1)),y(`hotel`,1,43,5.6,1.5,fy.rose,b(.7),.5),v(`glyphA`,-1,78,12,7,fy.cyan,b(.8)),v(`glyphB`,1,12,11.5,8,fy.teal,b(.85)),v(`kino`,-1,16,11,6.4,fy.violet,b(1)),v(`glyphC`,1,-45,8.6,4.4,fy.cyan,x(.9)),v(`glyphA`,1,-62,13,7.4,fy.magenta,b(.8)),v(`glyphB`,-1,-76,12.5,8,fy.blue,b(1)),v(`glyphC`,-1,-100,9.4,5,fy.rose,x(.8)),v(`aurora`,1,-101,15,8.4,fy.teal,b(.7)),v(`glyphA`,-1,-140,12,7.5,fy.cyan,b(.8)),v(`glyphB`,1,-156,13,8,fy.rose,b(.8)),v(`glyphC`,1,96,10,5,fy.violet,x(.9)),v(`glyphA`,1,118,13,7,fy.cyan,b(.7)),y(`orbit`,1,27,4.3,.95,fy.cyan,b(1)),y(`laundry`,-1,32,4.3,.95,fy.white,x(.8)),y(`noodle`,1,-10,4.3,1,fy.rose,b(1)),y(`garden`,-1,2,4.25,.72,fy.teal,b(1)),y(`clinic`,-1,-66,4.3,.8,fy.blue,x(1)),y(`records`,1,-40,4.3,.95,fy.violet,S(.8)),y(`glyphRow`,1,-78,4.3,.9,fy.cyan,b(.9)),y(`glyphRow`,-1,52,4.3,.85,fy.magenta,b(.8)),y(`noodle`,-1,-92,4.3,.95,fy.cyan,b(.7)),y(`orbit`,-1,-152,4.3,.95,fy.rose,b(.8)),y(`garden`,1,-134,4.3,.7,fy.white,x(.7)),y(`records`,1,84,4.3,.95,fy.cyan,b(.7)),y(`laundry`,-1,104,4.3,.95,fy.teal,b(.8)),y(`ring`,1,3,7.4,1.9,fy.white,x(.8),.3),y(`arrow`,-1,24,6.6,1,fy.rose,S(.7),.3);for(let t of e.bands)if(o.chance(.13)&&Math.abs(t.p[2]-Y.z)>16){let e=o.pick([fy.cyan,fy.white,fy.teal,fy.blue,fy.violet]);m(`bar`,[t.side*12.72,3.62,t.p[2]],2.6,2.6/g(`bar`),[0,0,t.side],h,e,o.chance(.3)?x(.8):b(.6)),_([t.side*12,3.4,t.p[2]],e,.5,b(.6))}{let e=6.2*g(`LT`),t=-112;[...`TOMORROW`].forEach((n,r)=>{let i=(r-3.5)*e*.93,a=r===2||r===5?[2,.05,.3]:r===6?[2,.55,.7]:[0,.75,o()];m(`L${n}`,[i,51.6,t],e,6.2,[1,0,0],h,fy.white,a)});for(let t=0;t<=9;t++){let n=(t-4.5)*e*.93;a.box(n,44.5,-112.4,.16,11.2,.16,X.METAL)}for(let t of[48.1,51.6,55])a.box(0,t,-112.4,e*8.6,.16,.16,X.METAL);a.cable([-13,41,t],[-e*4,45.5,t],0,.12,X.METAL,2),a.cable([13,41,t],[e*4,45.5,t],0,.12,X.METAL,2);for(let e of[-1,1])a.tube([[e*13.4,34,t],[e*13.4,54.7,t]],.35,X.METAL,{seg:6});a.box(0,47.3,-112.4,28,.7,.9,X.METAL,{bottom:!0})}let C=new mo;C.setAttribute(`position`,new K(s,3)),C.setAttribute(`uv`,new K(l,2)),C.setAttribute(`aCol`,new K(u,3)),C.setAttribute(`aSig`,new K(d,3)),C.setIndex(f),C.computeBoundingSphere();let w=new _s(C,m0({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,side:2,uniforms:{tAtlas:{value:r}},vertexShader:`
      attribute vec3 aCol, aSig; varying vec2 vUv; varying vec3 vCol, vSig, vW;
      void main(){ vUv = uv; vCol = aCol; vSig = aSig; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vCol, vSig, vW; uniform sampler2D tAtlas;
      void main(){
        vec4 t = texture(tAtlas, vUv);
        float k = vSig.x < .5 ? uNeon.x * (.94 + .06 * sin(uTime * 53. + vSig.z * 40.)) : vSig.x < 1.5 ? uNeon.y : uNeon.x * (.12 + .88 * step(.62, hash11(floor(uTime * 9.) + vSig.z * 100.)) * step(.4, hash11(floor(uTime * .9) + vSig.z * 50.)));
        k *= vSig.y;
        float core = smoothstep(.35, .9, t.r), dead = core * .10;
        vec3 c = mix(vCol, vec3(1.), .32) * core * 7.5 * k + vCol * t.g * 1.9 * k + vec3(.4, .45, .5) * dead * .3;
        vec4 air = atmosphere(vec3(cameraPosition.x, abs(cameraPosition.y), cameraPosition.z), vW);
        gl_FragColor = vec4(c * air.a, clamp(core * .8, 0., 1.) * 0.);
      }`}));w.layers.enable(1),w.frustumCulled=!1,w.renderOrder=20;let T=new _s(a.build(),n);T.castShadow=T.receiveShadow=!0,T.layers.enable(1);let E=new li;return E.add(w,T,function(e,t){let n=[12.55,19.5,-24],r=m0({vertexShader:`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vW;
      void main(){
        vec2 cell = vec2(150., 200.); vec2 uv = vUv; float t = uTime;
        float band = floor(uv.y * 34.); float gl = step(.93, hash11(band + floor(t * 7.) * 3.1)) * step(.5, hash11(floor(t * 1.3)));
        uv.x += gl * (hash11(band + floor(t * 11.)) - .5) * .35;
        vec2 px = (floor(uv * cell) + .5) / cell, q = (px - vec2(.5, .42 + .05 * sin(t * .13))) * vec2(1., 1.333);
        float r = length(q), sun = smoothstep(.232, .222, r);
        sun *= smoothstep(-.1, .16, sin(px.y * 105. - t * .7) * .5 + .5 - max(-q.y, 0.) * 3.2);
        vec3 sky = mix(vec3(.02, .05, .14), vec3(.30, .06, .16), smoothstep(.95, .1, px.y));
        vec3 c = sky + vec3(1., .20, .22) * sun * 1.5 + vec3(.5, .08, .12) * exp(-r * 5.) * .5;
        float water = step(px.y, .2); c = mix(c, sky * .3 + vec3(1., .2, .22) * step(.55, hash12(vec2(floor(px.y * 90.), floor(px.x * 24. + t * 2.)))) * smoothstep(.3, .0, abs(q.x)) * .9, water);
        vec2 f = fract(uv * cell) - .5; float led = smoothstep(.5, .2, max(abs(f.x), abs(f.y))); led = mix(led, .55, smoothstep(.25, .7, fwidth(uv.x * cell.x)));
        vec2 mod8 = floor(uv * vec2(6., 8.)); float dead = step(.17, hash12(mod8 + 4.)); float dim = .5 + .5 * hash12(mod8 + 9.);
        c *= led * dead * dim * (.8 + .2 * sin(px.y * 9. - t * 3.));
        c *= 2.1 * uNeon.y;
        vec4 air = atmosphere(vec3(cameraPosition.x, abs(cameraPosition.y), cameraPosition.z), vW);
        gl_FragColor = vec4((c + vec3(.006, .007, .008)) * air.a + air.rgb, 1.);
      }`}),i=new _s(new bl(10.5,14),r);i.position.set(...n),i.rotation.y=-Math.PI/2,i.layers.enable(1);let a=new v0;a.box(12.85,n[1]-7-.3,n[2],.5,14.6,11.1,X.METAL,{bottom:!0});let o=new _s(a.build(),t);o.layers.enable(1);for(let t=-1;t<=1;t++)for(let r of[-3,3])e.add([11,n[1]+t*4.5,n[2]+r],`#ff5058`,13,{group:`flicker`,radius:30,size:8,dir:[-1,0,0]});let s=new li;return s.add(i,o),s}(t,n)),E}(this.mounts,this.field,this.arch),my(this.mounts,this.field))}life(){this.vegetation=function(e,t,n){let r=function(e){return p0(new ou({map:e,alphaTest:.36,side:2,roughness:.62,metalness:0}),{key:`foliage`,vertexPars:`attribute vec4 iLeaf; varying vec4 vLeaf; uniform float uTime;`,vertex:`
      vLeaf = iLeaf;
      { float c = floor(iLeaf.z + .5); vMapUv = (uv + vec2(mod(c, 2.), floor(c * .5))) * .5; if (true) vMapUv.y = (floor(c * .5) + 1. - uv.y) * .5;
        vec3 o = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
        float hang = c > .5 && c < 1.5 ? 1. - uv.y : uv.y;
        float w = sin(uTime * 1.1 + iLeaf.y * 6.28 + o.x * .3 + o.z * .22) + .5 * sin(uTime * 2.7 + iLeaf.y * 21.);
        transformed.x += w * iLeaf.w * hang * hang * .16; transformed.z += w * iLeaf.w * hang * .07; }`,fragmentPars:`varying vec4 vLeaf;`,surface:`
      normal = normalize(vNormal); // leaves are lit as a mass, not as paper
      float shade = .62 + .75 * vLeaf.x;
      diffuseColor.rgb *= shade * mix(vec3(.92, 1., .95), vec3(1.18, 1.02, .62), smoothstep(.72, 1., vLeaf.x));
      diffuseColor.rgb *= 1.25;
      roughnessFactor = mix(.7, .38, uWet);
      vec3 vd = normalize(vWorldPos - cameraPosition);
      float back = pow(max(dot(vd, uSunDir), 0.), 4.);
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1.1, 1., .4) * uSunColor * back * .045 * smoothstep(1.5, 6., uSunColor.r);
      surfAO = mix(.45, 1., vLeaf.x);`})}(function(){let e=document.createElement(`canvas`);e.width=e.height=yy*2;let t=e.getContext(`2d`,{willReadFrequently:!0}),n=av(4242),r=(e,t=0)=>`hsl(${Q(118,66,n()*.6+t)}, ${n.range(24,48)}%, ${e}%)`,i=(e,n,i,a,o,s)=>{t.save(),t.translate(e,n),t.rotate(a),t.beginPath(),o===`ivy`?(t.moveTo(0,i*.1),t.bezierCurveTo(i*.5,i*.25,i*.62,-i*.1,i*.34,-i*.24),t.quadraticCurveTo(i*.3,-i*.5,0,-i*.82),t.quadraticCurveTo(-i*.3,-i*.5,-i*.34,-i*.24),t.bezierCurveTo(-i*.62,-i*.1,-i*.5,i*.25,0,i*.1)):(t.moveTo(0,i*.1),t.quadraticCurveTo(i*.36,-i*.35,0,-i),t.quadraticCurveTo(-i*.36,-i*.35,0,i*.1));let c=t.createLinearGradient(-i*.4,0,i*.4,-i*.4);c.addColorStop(0,r(s*.7)),c.addColorStop(1,r(s*1.15)),t.fillStyle=c,t.fill(),t.strokeStyle=`hsla(80, 30%, ${s*1.5}%, .5)`,t.lineWidth=Math.max(1,i*.03),t.beginPath(),t.moveTo(0,i*.08),t.lineTo(0,-i*.75),t.stroke(),t.restore()},a=(e,n)=>{t.save(),t.translate(e%2*yy,Math.floor(e/2)*yy),t.beginPath(),t.rect(0,0,yy,yy),t.clip(),n(),t.restore()};a(0,()=>{for(let e=0;e<170;e++){let t=n()*6.28,r=Math.sqrt(n())*205,a=Q(9,33,e/170);i(256+Math.cos(t)*r,256+Math.sin(t)*r,n.range(26,48),n.range(-1.1,1.1)+0,`ivy`,a)}}),a(1,()=>{for(let e=0;e<9;e++){let r=50+e*51+n.range(-14,14),a=n.range(200,500);t.strokeStyle=`hsl(60,20%,14%)`,t.lineWidth=3,t.beginPath(),t.moveTo(r,0);let o=[];for(let e=0;e<a;e+=13)r+=n.range(-3,3),t.lineTo(r,e),o.push([r,e]);t.stroke();for(let[e,t]of o)for(let r of[-1,1])n.chance(.82)&&i(e,t,n.range(15,27)*(1-t/512*.35),3.14+r*n.range(.5,1.3),`ivy`,n.range(13,31))}}),a(2,()=>{for(let e=0;e<250;e++){let t=n()*6.28,r=n()**.6*222;i(256+Math.cos(t)*r,256+Math.sin(t)*r,n.range(20,38),t+1.57+n.range(-.8,.8),`oval`,Q(9,32,e/250))}}),a(3,()=>{t.lineCap=`round`;for(let e=0;e<74;e++){let e=256+n.range(-105,105)*(.5+n()),i=n.range(120,500)*n.range(.6,1),a=(e-256)*n.range(.3,1.4)+n.range(-80,80),o=t.createLinearGradient(0,512,0,512-i);o.addColorStop(0,r(10)),o.addColorStop(1,r(n.range(20,36),.12)),t.fillStyle=o;let s=n.range(3,8);t.beginPath(),t.moveTo(e-s,514),t.quadraticCurveTo(e+a*.25,512-i*.6,e+a,512-i),t.quadraticCurveTo(e+a*.25+s,512-i*.55,e+s,514),t.fill()}for(let e=0;e<16;e++){let e=256+n.range(-120,120),i=n.range(300,480);t.strokeStyle=r(28,.5),t.lineWidth=2,t.beginPath(),t.moveTo(e*.6+102,512),t.quadraticCurveTo(e,512-i*.6,e+8,512-i),t.stroke(),t.fillStyle=`hsl(48,34%,44%)`;for(let r=0;r<9;r++)t.beginPath(),t.ellipse(e+8+n.range(-4,4),512-i+r*7,3,6,.3,0,7),t.fill()}});let s=t.getImageData(0,0,yy*2,yy*2).data;for(let e=0;e<s.length;e+=4)if(s[e+3]<200){let t=s[e+3]/255;s[e]=Q(38,s[e],t),s[e+1]=Q(50,s[e+1],t),s[e+2]=Q(24,s[e+2],t)}let l=new ys(new Uint8Array(s.buffer),yy*2,yy*2);return l.colorSpace=ht,l.generateMipmaps=!0,l.minFilter=c,l.magFilter=o,l.anisotropy=4,l.needsUpdate=!0,l}()),i=av(909),a=new li,s=new by,l=new by,u=new by,d=new by,f=new by,p=new v0;for(let{side:t,zc:n,W:r,H1:a,style:o,home:c}of e.buildings){if(n>130||n<-200)continue;let e=Math.floor(r*a*(c?2.1:1.9)),l=i.range(0,90),u=t<0?Math.PI/2:-Math.PI/2;for(let d=0;d<e;d++){let e=i.range(-.5,.5)*r,d=i()*a,f=n+e,p=uv(f*.16+l,d*.085+l,4)+.16*Math.exp(-d/5)+.14*Math.exp(-(a-d)/5)-.655;if(c){let e=Math.hypot((f-Y.z)/2.6,(d-2.6)/2);if(d<3&&Math.abs(f-Y.z)<2.25)continue;p+=.12*Math.exp(-e*.7)+.03}if(p<0)continue;let m=i.range(.5,.95)*(.8+p*1.6)*(c&&d<4?.72:1),h=d<4.6?c?.1:.12:Cy[o]*i.range(.35,1.05);s.add(t*(13-h-i.range(0,.16)),d,f,m,m,u+i.range(-.5,.5),i.range(-.55,.15),i()*6.28,i()*.62+p*.9,i(),0,.12)}}let m=(e,t,n,r,a,o=1.5)=>{let s=Math.ceil(r*o);for(let o=0;o<s;o++){let o=i.range(-.5,.5)*r;if(uv((a===`x`?e+o:n+o)*.35+t,t*.4+7,3)<.44)continue;let s=i.range(.8,3.9)*i.range(.6,1),c=i.range(.5,1.1);l.add(a===`x`?e+o:e+i.range(-.12,.12),t+.08,a===`x`?n+i.range(-.12,.12):n+o,c,s,(a===`x`?0:Math.PI/2)+i.range(-.7,.7),0,0,i.range(.15,.95),i(),1,.8)}};for(let t of e.ledges)t.p[2]>130||t.p[2]<-200||m(t.p[0]+(t.along?0:-t.side*.12),t.p[1],t.p[2],t.data[0],t.along||`z`,t.along?2.6:1.5);for(let{a:t,c:n,sag:r}of e.cables)for(let e=0;e<24;e++){let e=i();l.add(Q(t[0],n[0],e),Q(t[1],n[1],e)-r*4*e*(1-e)+.05,Q(t[2],n[2],e),i.range(.4,.8),i.range(.6,2.4),i.range(-.5,.5),0,0,i.range(.2,.9),i(),1,1)}for(let e=0;e<26;e++){let e=i.range(-2.4,2.4),t=Math.abs(e)/2.4;l.add(Y.faceX+i.range(.18,.4),Y.head+.24,Y.z+e,i.range(.4,.7),.35+t*t*i.range(.9,2.1),Math.PI/2+i.range(-.4,.4),0,0,i.range(.3,.95),i(),1,.7)}for(let e=0;e<9e3;e++){let e=i.range(-190,120),t=i.sign(),n=i(),r=n<.36?t*(7.95-Math.abs(i.range(-.7,.7))*i()-.12):n<.74?t*(12.85-i()*i()*1.2):i.range(-7.6,7.6),a=uv(r*.22+3,e*.12,4);if(a<(n<.74?.49:.575)+i.range(-.03,.05)||t<0&&Math.abs(e-Y.z)<1.2&&r<-11)continue;let o=i.range(.1,.44)*(.5+(a-.44)*6);u.add(r,Math.abs(r)>8?.15:-.01,e,o*i.range(.9,1.5),o,i()*3.14,i.range(-.15,.15),0,i.range(.15,.95),i(),3,.5)}{let e=Math.cos(.06),t=Math.sin(.06),n=(n,r)=>[-5.4+n*e+r*t,27-n*t+r*e],r=e=>Q(.9,1.36,Math.min(1,Math.max(0,1.55-Math.abs(e+.25)*1.05)));for(let e=0;e<520;e++){let e=i.range(-2.3,2.3),t=i.range(-.86,.86);if(uv(t*.9+4,e*.55+9,3)<.47+.1*Math.max(0,e))continue;let[a,o]=n(t,e),c=i.range(.16,.34);s.add(a,r(e)-.2*t*t+.02,o,c,c,i()*6.28,i.range(-1.45,-.9),i()*6.28,i.range(.25,1),i(),0,.05)}for(let e=0;e<46;e++){let e=i.range(-1.9,1.5),t=i.sign(),[a,o]=n(t*.9,e);uv(3,e*.8+t,3)<.46||l.add(a,r(e)-.12,o,i.range(.16,.34),i.range(.25,.75),Math.PI/2+i.range(-.5,.5),0,0,i.range(.3,1),i(),1,.4)}for(let e=0;e<70;e++){let[e,t]=n(i.sign()*i.range(.86,1.15),i.range(-2.5,2.5)),r=i.range(.12,.42);u.add(e,-.01,t,r*1.2,r,i()*3.14,i.range(-.2,.2),0,i.range(.2,.95),i(),3,.5)}}for(let[e,t,n]of[[-10.4,58,11],[10.6,38,8.5],[-10.8,22,7],[10.2,-20,9.5],[-10.6,-60,10.5],[10.9,-52,7],[5.6,-92,8],[-10.2,-98,12],[10.4,-120,13],[-6.4,-134,9],[10.8,84,9],[-10.3,98,10],[9.8,-160,11],[-10,-172,12],[3,-188,9]])Sy(p,d,i,e,t,n,Math.abs(e)>8?.1:0);let h=(e,t,n,r)=>f.add(e,t-r*.12,n,r*i.range(1,1.6),r,i()*3.14,0,0,i.range(.1,.85),i(),2,.12);for(let{p:t,data:n}of e.roofs)for(let e=0;e<16;e++)h(t[0]+i.range(-2.4,2.4),t[1]+.9,t[2]+i.range(-.5,.5)*n[0],i.range(1,3.2));for(let[e,n,r,a]of t){let t=i.chance(.65)?i.int(2,6):0;for(let o=0;o<t;o++)h(e+i.range(-.62,.62)*a,n,r+i.range(-.5,.5)*a,i.range(2,5.5))}for(let e=0;e<1500;e++){let e=i()*6.28,t=60+Math.sqrt(i())*260;h(g0.x+Math.cos(e)*t,0,g0.z+Math.sin(e)*t,i.range(6,17))}for(let e=0;e<900;e++){let e=i.range(-960,-330),t=i.sign()*i.range(9,34);i.chance(.25)&&h(t*.5,0,e,i.range(2,5)),h(t,0,e,i.range(4,11))}for(let e=0;e<500;e++){let e=i.pick([63,-118])+i.range(-5,5);h(i.sign()*i.range(16,220),0,e,i.range(2,7))}let g=new _s(p.build(),n);g.castShadow=g.receiveShadow=!0,g.layers.enable(1),g.layers.enable(2);let _={wall:s.mesh(xy(.5,1,.35),r),hang:l.mesh(xy(1,1,.2),r),grass:u.mesh(xy(0,3,.9),r),crown:d.mesh(xy(.5,1,.5),r),scrub:f.mesh(xy(0,3,.8),r)};for(let e of[`hang`,`crown`,`scrub`])_[e].layers.enable(1);for(let e of[`crown`,`hang`])_[e].castShadow=!0,_[e].layers.enable(2);return a.add(g,...Object.values(_)),a.userData.counts=Object.fromEntries(Object.entries(_).map(([e,t])=>[e,t.count])),{group:a,material:r}}(this.mounts,this.skylineInfo.roofs,this.arch),this.birds=function(){let e=av(303),t=new Cd,n=[[0,0,.42,0],[.07,0,-.1,0],[-.07,0,-.1,0],[0,0,-.5,0],[.05,0,.16,.05],[.05,0,-.12,.05],[.5,0,.12,.5],[1,0,-.12,1],[.48,0,-.14,.5],[-.05,0,.16,-.05],[-.05,0,-.12,-.05],[-.5,0,.12,-.5],[-1,0,-.12,-1],[-.48,0,-.14,-.5]];t.setAttribute(`position`,new K(n.flatMap(e=>e.slice(0,3)),3)),t.setAttribute(`aW`,new K(n.map(e=>e[3]),1)),t.setIndex([0,1,2,1,3,2,4,6,5,5,6,8,6,7,8,9,10,11,10,13,11,11,13,12]);let r=new Float32Array(360);for(let t=0;t<90;t++){let n=e()**.6,i=e()*6.28;r.set([Math.cos(i)*n,(e()-.5)*.7,Math.sin(i)*n,e()],t*4)}t.setAttribute(`iSeed`,new bs(r,4)),t.instanceCount=90;let i={uFlock:{value:new U(0,60,-200,0)},uHeading:{value:0},uScale:{value:1}},a=new _s(t,m0({side:2,uniforms:i,vertexShader:`
      attribute float aW; attribute vec4 iSeed; uniform float uTime, uHeading, uScale; uniform vec4 uFlock; varying vec3 vW; varying float vU;
      void main(){
        float ph = uTime * (7.5 + iSeed.w * 2.5) + iSeed.w * 40.; float glide = smoothstep(.2, .7, sin(uTime * .55 + iSeed.w * 19.));
        float flap = sin(ph) * mix(1., .10, glide) + .18; vec3 p = position; float w = abs(aW);
        p.y += flap * w * w * .62 + sin(ph - 1.) * w * .06; p.x *= 1. - abs(flap) * .22 * w; p *= .62 * uScale;
        float h = uHeading + .35 * sin(uTime * .3 + iSeed.w * 6.); float c = cos(h), s = sin(h); p.xz = mat2(c, s, -s, c) * p.xz;
        vec3 o = iSeed.xyz * vec3(17., 9., 21.) * uScale + vec3(sin(uTime * .42 + iSeed.w * 30.), .6 * sin(uTime * .53 + iSeed.x * 20.), cos(uTime * .37 + iSeed.z * 20.)) * 2.6;
        vec4 wp = vec4(uFlock.xyz + o + p, 1.); vW = wp.xyz; vU = flap; gl_Position = projectionMatrix * viewMatrix * wp; if (uFlock.w < .5) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      varying vec3 vW; varying float vU;
      void main(){ vec3 d = normalize(vW - cameraPosition); float b = pow(max(dot(d, uSunDir), 0.), 5.); vec3 c = uSkyHorizon * .05 + uSunColor * b * .012; vec4 air = atmosphere(cameraPosition, vW); gl_FragColor = vec4(c * air.a + air.rgb, 1.); }`}));return a.frustumCulled=!1,a.layers.enable(1),{mesh:a,uniforms:i}}(),this.scene.add(this.vegetation.group,function(){let e=av(1207),t=new li,n=p0(new su({color:0xffffff,roughness:.4,metalness:0,clearcoat:1,clearcoatRoughness:.12}),{key:`vehicle`,vertexPars:`attribute float aPart; attribute vec4 iCar; attribute vec4 iTint; varying vec3 vO, vON; varying float vPart; varying vec4 vCar, vTint;`,vertexEnd:`vO = position; vON = normal; vPart = aPart; vCar = iCar; vTint = iTint;`,fragmentPars:`
      varying vec3 vO, vON; varying float vPart; varying vec4 vCar, vTint;
      float rbox(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }`,surface:`
      vec3 o = vO; float ax = abs(o.x); vec3 n = normalize(vON); float side = smoothstep(.45, .7, abs(n.x));
      float glass = 0., seam = 0., lampF = 0., lampR = 0.; float px = fwidth(o.z) + fwidth(o.y) + 1e-4;
      if (vCar.x < .5) { // coupe
        glass = smoothstep(.01, -.01, rbox(vec2(o.z + .28 + (o.y - 1.05) * .55, o.y - 1.03), vec2(1.02, .145), .07)) * side;
        glass = max(glass, step(.84, o.y) * step(o.y, 1.24) * smoothstep(.66, .60, ax + (o.y - .85) * .4) * step(.5, abs(o.z + .22)) * (1. - side));
        seam = max(smoothstep(.012, .004, abs(o.z - .72 + (o.y - .6) * .12)), smoothstep(.012, .004, abs(o.z + .62))) * side * step(.3, o.y) * step(o.y, 1.2);
        seam = max(seam, smoothstep(.012, .004, abs(o.y - .845)) * step(.8, o.z)); lampF = step(2.05, o.z) * smoothstep(.02, .0, abs(o.y - .62) - .022); lampR = step(o.z, -2.1) * smoothstep(.02, .0, abs(o.y - .76) - .03);
      } else if (vCar.x < 1.5) { // hauler
        glass = smoothstep(.01, -.01, rbox(vec2(o.z - 1.62, o.y - 1.44), vec2(.56, .27), .08)) * side; glass = max(glass, step(1.6, o.z) * smoothstep(.01, -.01, rbox(vec2(o.x, o.y - 1.45), vec2(.80, .30), .1)) * (1. - side));
        seam = max(smoothstep(.014, .005, abs(o.z - .98)), smoothstep(.014, .005, abs(o.z + .75))) * side + smoothstep(.014, .005, abs(ax - .02)) * step(o.z, -2.4); seam = max(seam, smoothstep(.014, .005, abs(o.y - .72)) * side);
        lampF = step(2.3, o.z) * smoothstep(.02, 0., rbox(vec2(ax - .74, o.y - .78), vec2(.14, .05), .02)); lampR = step(o.z, -2.5) * smoothstep(.02, 0., rbox(vec2(ax - .84, o.y - 1.05), vec2(.05, .26), .02));
      } else { // pod
        glass = smoothstep(.01, -.01, rbox(vec2(o.z, o.y - 1.12), vec2(.98, .27), .2)) * side; glass = max(glass, step(.78, abs(o.z)) * smoothstep(.01, -.01, rbox(vec2(o.x, o.y - 1.12), vec2(.60, .28), .18)) * (1. - side));
        seam = smoothstep(.012, .004, abs(o.z)) * side + smoothstep(.012, .004, abs(o.y - .55)) * .6; lampF = step(1.3, o.z) * smoothstep(.02, 0., abs(length(vec2(ax - .5, o.y - .68)) - .085) - .012); lampR = step(o.z, -1.3) * smoothstep(.02, 0., rbox(vec2(ax - .52, o.y - .70), vec2(.10, .03), .02));
      }
      glass *= 1. - vPart; seam *= 1. - vPart;
      vec2 q = side > .5 ? o.zy : o.xz; vec4 a = texture(uNoise, q * .31 + vCar.y), b = texture(uNoise, q * 1.3 + vCar.y * 3.); vec4 dr = texture(uNoise, vec2(q.x * 1.1, q.y * .16) + vCar.y);
      float up = smoothstep(.35, .85, n.y);
      vec3 paint = vTint.rgb * (.75 + .4 * a.g);
      float low = smoothstep(.75, .2, o.y);
      float rust = smoothstep(.56, .68, a.r * .55 + b.g * .3 + low * .16 + seam * .18 + vCar.z * .12);
      vec3 rustC = mix(vec3(.10, .035, .016), vec3(.26, .10, .035), b.r);
      vec3 base = mix(paint, rustC, rust);
      base *= 1. - seam * .8; base *= mix(1., .55, smoothstep(.45, .75, dr.b * .5 + dr.g * .5) * side);
      base = mix(base, vec3(.05, .046, .04), low * .55 * (.5 + a.g));
      float moss = up * smoothstep(.44, .58, a.a * .3 + b.r * .4 + vCar.z * .24 + .02) * (1. - glass * .55); moss = max(moss, glass * smoothstep(.62, .5, fract(o.y * 1.) ) * 0.);
      base = mix(base, vec3(.010, .013, .016), glass); 
      base = mix(base, mix(vec3(.02, .036, .014), vec3(.08, .105, .035), b.b), moss);
      base = mix(base, vec3(.018), vPart * .92); if (vPart > .5) { float hub = smoothstep(.24, .22, length(vec2(o.y - .36, abs(o.z) - (vCar.x < .5 ? 1.42 : vCar.x < 1.5 ? 1.7 : .98)))); base = mix(base, vec3(.16, .15, .14) * (.5 + b.g), hub); }
      // beads and runs of water
      vec2 bp = q * 38.; vec2 bi = floor(bp); vec2 bf = fract(bp) - .5; float bh = hash12(bi); vec2 bo = (hash22(bi) - .5) * .5; float br = length(bf - bo); float bead = smoothstep(.30 * bh + .06, .12 * bh, br) * step(.35, bh) * uWet * (1. - moss) * (1. - smoothstep(.02, .05, px));
      vec3 wn = toWorld(normal); vec3 bn = vec3(bf - bo, 0.) * bead * 1.8; wn = normalize(wn + (side > .5 ? vec3(0., bn.y, bn.x) : vec3(bn.x, 0., bn.y)));
      normal = normalize((viewMatrix * vec4(wn, 0.)).xyz);
      diffuseColor.rgb = base; metalnessFactor = 0.; roughnessFactor = mix(mix(.42, .85, rust), .05, glass); roughnessFactor = mix(roughnessFactor, .95, max(moss, vPart * .7));
      float beat = step(.5, fract(uTime * .72)) * step(.2, hash11(floor(uTime * .72) + 3.));
      totalEmissiveRadiance += (vec3(.9, .95, 1.) * lampF * .06 + vec3(1., .05, .03) * lampR * .05) * (1. - rust);
      totalEmissiveRadiance += vec3(1., .30, .05) * vCar.w * beat * (lampF * step(.55, ax) + lampR * step(.55, ax)) * 14. * uNeon.x;
      surfAO = mix(.35, 1., smoothstep(.1, .8, o.y));
      float coat = (1. - rust) * (1. - moss) * (1. - vPart);`}),r=n.onBeforeCompile;n.onBeforeCompile=e=>{r(e),e.fragmentShader=e.fragmentShader.replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
material.clearcoat *= coat * .8;`)};let i={ash:[.22,.24,.25],bone:[.42,.41,.37],teal:[.05,.16,.18],rust:[.24,.08,.05],ink:[.03,.045,.07],olive:[.13,.14,.08],yellow:[.42,.28,.05]},a=[[`coupe`,-5.4,27,.06,0,`teal`],[`hauler`,6,17,Math.PI+.1,0,`bone`],[`pod`,5.8,47,.5,0,`yellow`],[`coupe`,5.9,1,Math.PI-.05,0,`ash`],[`pod`,-5.9,9,-.25,0,`bone`],[`coupe`,-5.8,-13,.03,0,`rust`,1],[`hauler`,5.7,-31,Math.PI,0,`olive`],[`coupe`,2.6,-50,2.2,0,`ink`],[`pod`,6.2,-64,Math.PI,0,`teal`],[`coupe`,-6.1,-74,.02,0,`bone`],[`hauler`,-5.6,-90,.3,0,`ash`],[`coupe`,6,-84,Math.PI+.04,0,`olive`],[`pod`,-2.4,-106,1.1,0,`rust`],[`coupe`,5.4,-132,2.9,0,`ash`],[`coupe`,-5.7,-148,0,0,`ink`],[`hauler`,5.8,-166,Math.PI,0,`bone`],[`pod`,-5.6,70,.1,0,`olive`],[`coupe`,5.8,74,Math.PI,0,`rust`],[`coupe`,-5.5,92,.05,0,`ash`],[`hauler`,5.9,104,Math.PI,0,`teal`],[`coupe`,-11,43,1.2,0,`bone`]].filter(e=>!(e[1]<-4&&Math.abs(e[2]-Y.z)<9)),o=new ci,s={coupe:0,hauler:1,pod:2};for(let r of Object.keys(r2)){let c=a.filter(e=>e[0]===r),l=i2(r2[r]),u=[],d=[],f=new tc(l,n,c.length);c.forEach(([,t,n,a,,c,l],p)=>{o.position.set(t,(Math.abs(t)>8?.14:0)-.03,n),o.rotation.set(e.range(-.012,.012),a,e.range(-.025,.025)),o.updateMatrix(),f.setMatrixAt(p,o.matrix),u.push(s[r],e()*9,e(),l||0),d.push(...i[c],1)}),l.setAttribute(`iCar`,new bs(new Float32Array(u),4)),l.setAttribute(`iTint`,new bs(new Float32Array(d),4)),f.castShadow=f.receiveShadow=!0,f.layers.enable(1),f.layers.enable(2),f.computeBoundingSphere(),t.add(f)}return t}(),this.birds.mesh)}air(){this.field.build(),this.weather=function(e){let t=av(66),n={...e,uRes:{value:new B(1,1)},uFocusD:{value:new B(10,0)},uSpill:{value:new U(0,0,0,0)},uSpillCol:{value:new V(1,.6,.3)},uDust:{value:0},uPollen:{value:0}},r=new bl(1,1),i=(e,t)=>{let n=new Cd;n.index=r.index,n.setAttribute(`position`,r.getAttribute(`position`));let i=new Float32Array(e*4);for(let n=0;n<e;n++)i.set(t(n),n*4);return n.setAttribute(`iSeed`,new bs(i,4)),n.instanceCount=e,n},a={transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:2,uniforms:n},o=[26,17,26],s=new _s(i(9e3,()=>[t(),t(),t(),t()]),m0({...a,vertexShader:`
      attribute vec4 iSeed; uniform float uTime, uRain; uniform vec2 uFocusD; varying vec2 vP; varying vec3 vW; varying float vD, vA;
      void main(){
        vec3 B = vec3(${o.map(e=>e.toFixed(1)).join(`, `)});
        vec3 vel = vec3(-.9, -10.5 - iSeed.w * 3.5, 1.1);
        vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        vec3 c = cameraPosition + fwd * vec3(1., .35, 1.) * B.x * .42;
        vec3 p = mod(iSeed.xyz * B + vel * uTime - c, B) - B * .5 + c;
        vec3 v = normalize(vel), to = p - cameraPosition; float d = length(to);
        vec3 s = normalize(cross(v, to));
        float len = .34 + iSeed.w * .26, blur = clamp(abs(d - uFocusD.x) / max(d, .3) * uFocusD.y, 0., 14.) * .0011 * d;
        float w = max(.0022, d * .00088) + blur * .8;
        vec3 q = p + v * position.y * (len + blur * 2.) + s * position.x * w * 2.;
        vP = position.xy * 2.; vW = p; vD = dot(q - cameraPosition, fwd);
        vA = step(iSeed.x * .999, uRain) * smoothstep(.5, 1.8, d) * (1. - smoothstep(10., 13., d)) * step(.0, p.y) * .0034 / (w + .0012) * mix(1., .42, smoothstep(.0, .02, blur)) * mix(1., .45, smoothstep(60., 220., cameraPosition.y));
        if (p.x < ${(-13.05).toFixed(2)} && p.x > -20. && abs(p.z + 38.) < 4.3 && p.y < 3.5) vA = 0.; // it is dry indoors
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); if (vA <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW; varying float vD, vA; ${a2} uniform vec4 uSpill; uniform vec3 uSpillCol;
      void main(){
        if (sceneDepth() < vD) discard;
        vec3 L = (uSkyHorizon * .55 + uGlowColor * .3) + lightField(vW) * .10;
        vec3 v = vW - uSpill.xyz; L += uSpillCol * uSpill.w / (dot(v, v) * .7 + 1.);
        float a = (1. - vP.x * vP.x) * smoothstep(1., .2, abs(vP.y));
        gl_FragColor = vec4(L * a * vA * 1.15, 1.);
      }`})),c=new _s(i(2200,()=>[t(),t(),t(),t()]),m0({...a,vertexShader:`
      attribute vec4 iSeed; uniform float uTime, uRain; varying vec2 vP; varying vec3 vW; varying float vD, vA, vK;
      float h1(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
      void main(){
        float T = uTime * (2.2 + iSeed.w) + iSeed.z * 20., k = floor(T); vK = fract(T);
        vec2 B = vec2(20.); vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]); vec2 c = cameraPosition.xz + normalize(fwd.xz + 1e-4) * 9.;
        vec2 g = mod(vec2(h1(k + iSeed.x * 77.), h1(k * 1.7 + iSeed.y * 131.)) * B - c, B) - B * .5 + c;
        vec3 p = vec3(g.x, abs(g.x) > 8. ? .165 : .005, g.y); float d = distance(p, cameraPosition);
        float s = .012 + .024 * iSeed.w * iSeed.w; vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 q = p + right * position.x * s * (1. + vK) * 1.6 + vec3(0., (position.y + .5) * s * (1.6 - vK * .5) * sin(vK * 3.14), 0.);
        vP = position.xy * 2.; vW = p; vD = dot(q - cameraPosition, fwd); vA = step(iSeed.x, uRain * .95) * (1. - smoothstep(9., 15., d)) * smoothstep(.4, 1.2, d); if (g.x < -13.) vA = 0.;
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); if (vA <= 0.) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW; varying float vD, vA, vK; ${a2} uniform vec4 uSpill; uniform vec3 uSpillCol;
      void main(){
        if (sceneDepth() < vD - .06) discard;
        float h = vP.y * .5 + .5, k0 = hash12(floor(vW.xz * 90.)); float crown = smoothstep(.55, .0, abs(vP.x)) * smoothstep(1., .0, h) * .7; float drops = 0.; for (int i = 0; i < 4; i++) { vec2 o = hash22(vec2(float(i) * 7.1, k0 * 90.)) * vec2(1.7, 1.) - vec2(.85, .2); drops += smoothstep(.26, .05, length((vP - o) * vec2(1., .8))); }
        vec3 v = vW - uSpill.xyz; vec3 L = uSkyHorizon * .8 + lightField(vW) * .07 + uSpillCol * uSpill.w / (dot(v, v) * .7 + 1.);
        gl_FragColor = vec4(L * (crown + drops * .8) * (1. - vK) * vA * .42, 1.);
      }`})),l=new _s(i(1400,()=>[t(),t(),t(),t()]),m0({...a,vertexShader:`
      attribute vec4 iSeed; uniform float uTime, uDust, uPollen; uniform vec2 uFocusD; varying vec2 vP; varying vec3 vW; varying float vD, vA, vS;
      void main(){
        bool in1 = iSeed.w < .28; vec3 p; float d, w; vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        vec3 dr = vec3(sin(uTime * .21 + iSeed.x * 40.), sin(uTime * .17 + iSeed.y * 40.), cos(uTime * .19 + iSeed.z * 40.));
        if (in1) { p = vec3(-19.2, .2, -41.8) + iSeed.xyz * vec3(6.1, 3., 7.6) + dr * .16; vA = uDust; w = .0028 + .003 * iSeed.w; }
        else { vec3 B = vec3(30., 15., 34.), c = cameraPosition + fwd * 11.; p = mod(iSeed.xyz * B + vec3(.18, .10 , .42) * uTime + dr * .55 - c, B) - B * .5 + c; vA = uPollen * step(.05, p.y) * .55; w = .005 + .009 * fract(iSeed.w * 7.); }
        vec3 to = p - cameraPosition; d = length(to); float blur = clamp(abs(d - uFocusD.x) / max(d, .3) * uFocusD.y, 0., 22.) * .00105 * d; float w0 = max(w, d * .0011); w = w0 + blur; vA *= (w0 * w0) / (w * w) * smoothstep(.3, .9, d); vA = min(vA, 1.);
        vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), U = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        vec3 q = p + (R * position.x + U * position.y) * w * 2.; vP = position.xy * 2.; vW = p; vD = dot(q - cameraPosition, fwd); vS = in1 ? 1. : 0.;
        gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.); if (vA <= .0005) gl_Position = vec4(2., 2., 2., 1.);
      }`,fragmentShader:`
      varying vec2 vP; varying vec3 vW; varying float vD, vA, vS; ${a2} uniform vec4 uSpill; uniform vec3 uSpillCol;
      void main(){
        float r = length(vP); if (r > 1. || sceneDepth() < vD) discard;
        vec3 v = vW - uSpill.xyz; float mu = max(dot(normalize(vW - cameraPosition), uSunDir), 0.);
        vec3 L = mix(uSunColor * (.10 + phaseHG(mu, .55) * .8) + uSkyHorizon * .2, uSpillCol * uSpill.w * 1.6 / (dot(v, v) * .8 + .5), vS);
        gl_FragColor = vec4(L * smoothstep(1., .35, r) * vA, 1.);
      }`}));for(let e of[s,c,l])e.frustumCulled=!1;let u=new li;return u.add(s,c,l),{group:u,uniforms:n,rain:s,splash:c,motes:l}}(this.lens),this.overlay.add(this.weather.group)}home(){this.house=function(e){let t=new f2,n=av(57),r=new li,i=(e,n,r,i,a,o)=>{let s=new mo;s.setAttribute(`position`,new K([...e,...n,...r,...i],3)),s.setIndex([0,1,2,0,2,3]),s.computeVertexNormals(),t.add(s,a,o)},[a,o]=[c2-l2,c2+l2];i([s2,u2,o],[o2,u2,o],[o2,u2,a],[s2,u2,a],`#7c5c40`,2),i([s2,d2,a],[o2,d2,a],[o2,d2,o],[s2,d2,o],`#8f897c`,1),i([s2,u2,o],[s2,u2,a],[s2,d2,a],[s2,d2,o],`#86988c`,1),i([s2,u2,a],[o2,u2,a],[o2,d2,a],[s2,d2,a],`#7f9187`,1),i([o2,u2,o],[s2,u2,o],[s2,d2,o],[o2,d2,o],`#7f9187`,1);let s=Y.width/2,c=o2+.005;for(let[e,t,n,r]of[[a,c2-s,u2,d2],[c2+s,o,u2,d2],[c2-s,c2+s,u2,Y.sill],[c2-s,c2+s,Y.head,d2]])i([c,n,e],[c,n,t],[c,r,t],[c,r,e],`#86988c`,1);t.box(s2+.03,u2,c2,.05,.14,l2*2,`#d8d0bd`),t.box((s2+o2)/2,u2,a+.03,Y.depth,.14,.05,`#d8d0bd`);for(let e of[-1,1])t.box(o2+.03,Y.sill-.02,c2+e*(s+.055),.12,Y.head-Y.sill+.14,.13,`#cbc2ae`,{r:.01});t.box(o2+.03,Y.head,c2,.12,.13,Y.width+.24,`#cbc2ae`,{r:.01});let l=s2+1.05,u=c2+1;t.box(l,.30000000000000004,u,.95,.3,2.1,`#5b6a66`,{r:.07,kind:3}),t.box(l-.4,.52,u,.26,.55,2.1,`#5b6a66`,{r:.1,kind:3,roll:.12});for(let e of[-1,1])t.box(l,.30000000000000004,u+e*1.06,.95,.5,.22,`#55635f`,{r:.08,kind:3});for(let e of[-1,1])t.box(l+.06,.58,u+e*.49,.8,.16,.94,`#66756f`,{r:.06,kind:3});t.box(l-.16,.7200000000000001,u-.7,.16,.4,.42,`#a8683a`,{r:.07,kind:3,roll:.35,yaw:.2}),t.box(l+.1,.735,u+.62,.66,.05,.7,`#8b4a3a`,{r:.02,kind:3,yaw:.2});let d=s2+.2,f=c2-1.9;for(let e of[-1,1])t.box(d,u2,f+e*.86,.34,2.1,.04,`#54402c`);for(let e=0;e<5;e++){let r=.24+e*.46;t.box(d,r,f,.34,.03,1.72,`#54402c`);let i=f-.82;for(;e<4&&i<f+.75;){let e=n.range(.018,.05),a=n.range(.19,.33);n.chance(.16)?i+=n.range(.06,.22):(t.box(d+n.range(-.02,.05),r+.03,i+e/2,n.range(.14,.22),a,e,n.pick([`#7a3b2e`,`#38506b`,`#8a7a4a`,`#4d6b52`,`#a59a83`,`#5b3d5c`,`#2f3a3f`,`#b0703a`]),{r:.004,seg:2,roll:0,pitch:n.chance(.2)?.14:0}),i+=e+.003)}}let p=s2+.85,m=c2-.55,h=(e,n,r,i,a,o,s,c=0,l=!1)=>{let u=new Cc(a,i,o,28,1,l);u.translate(e,n+o/2,r),t.add(u,s,c)};h(p,u2,m,.17,.16,.03,`#4a4238`,5),h(p,u2,m,.012,.012,1.36,`#6b5a3c`,5),h(p,1.44,m,.24,.15,.32,`#e8c79a`,4,!0),t.box(-17.3,.52,c2+.55,.62,.05,1.05,`#6a4e35`,{r:.02});for(let e of[-1,1])for(let n of[-1,1])t.box(-17.3+e*.25,u2,c2+.55+n*.45,.045,.37,.045,`#5a412c`,{seg:2});h(-17.25,.57,c2+.28,.034,.042,.085,`#c9bfa8`,5),t.box(-17.4,.57,c2+.8,.22,.03,.3,`#7a3b2e`,{yaw:.4});for(let e=0;e<9;e++)t.box(n.range(-16.4,-14.9),u2,c2+n.range(1.5,2.6),.085,.085,.085,n.pick([`#a8683a`,`#4d6b52`,`#38506b`,`#b09a5a`]),{r:.01,yaw:n()*3});t.box(-15.9,u2,c2-.1,2.9,.018,2.7,`#7b4d42`,{r:.008,kind:3});let[g,,_]=Y.family;h(g,.178,_,.17,.13,.05,`#33373a`,5),h(g,.228,_,.085,.07,.018,`#14171a`,5);let v=Y.faceX-.52,y=c2-1.32;t.box(v,Y.sill-.03,c2,.42,.04,Y.width,`#cfc6b2`),h(v,Y.sill+.01,y,.075,.105,.17,`#9a5b3e`,0);let b=p0(new ou({vertexColors:!0,roughness:.85,side:2}),{key:`interior`,vertexPars:`attribute float aKind; varying float vKind;`,vertexEnd:`vKind = aKind;`,uniforms:{uRoomLamp:p2},fragmentPars:`varying float vKind; uniform float uRoomLamp;`,surface:`
      vec3 p = vWorldPos, n = toWorld(normal); vec2 q = abs(n.y) > .6 ? p.xz : abs(n.x) > .6 ? p.zy : p.xy; vec4 a = texture(uNoise, q * .21), b = texture(uNoise, q * .93), c = texture(uNoise, q * 4.1);
      vec3 base = diffuseColor.rgb; float rough = .8;
      if (vKind > .5 && vKind < 1.5) { // wallpaper: faint stripes, damp blooms, peeling to plaster
        float st = smoothstep(.40, .46, abs(fract(q.x * 3.2) - .5)); base *= .9 + .16 * st; float bloom = smoothstep(.50, .66, a.g * .6 + b.r * .3 + (1. - smoothstep(.1, 1.1, p.y)) * .18); base = mix(base, base * vec3(.62, .60, .50), bloom);
        float peel = smoothstep(.60, .615, a.a * .4 + b.g * .5 + smoothstep(2.3, 3.4, p.y) * .10); base = mix(base, base * .55 + vec3(.135, .125, .105) * (.7 + .5 * c.g), peel); base = mix(base, vec3(.05, .06, .035), smoothstep(.66, .80, b.b * .6 + a.r * .4 + (1. - smoothstep(0., .8, p.y)) * .20) * .6);
      } else if (vKind > 1.5 && vKind < 2.5) { float bd = fract(p.z * 6.5); float gap = smoothstep(.04, .015, min(bd, 1. - bd)); float id = floor(p.z * 6.5); base *= .65 + .5 * hash11(id) + .25 * texture(uNoise, vec2(p.x * .4 + id * .37, p.z * 3.)).g; base *= 1. - gap * .8; base = mix(base, vec3(.05, .07, .025), smoothstep(.58, .72, a.r * .5 + b.g * .5 + smoothstep(-14.2, -13.2, p.x) * .10) * .85); rough = mix(.55, .8, b.r); base = mix(base, base * .5, smoothstep(.5, .7, a.g)); }
      else if (vKind > 2.5 && vKind < 3.5) { float wv = sin(q.x * 900.) * sin(q.y * 900.); base *= .8 + .10 * wv + .3 * b.g; base = mix(base, base * vec3(.55, .5, .42), smoothstep(.45, .7, a.r)); rough = .95; }
      else if (vKind > 3.5 && vKind < 4.5) { totalEmissiveRadiance += vec3(1., .54, .22) * uRoomLamp * (1.5 + 1.0 * smoothstep(.25, -.15, abs(p.y - 1.62))) * (.85 + .3 * c.g); }
      else if (vKind > 4.5) rough = .22;
      base = mix(base, vec3(.32, .29, .24) * (.6 + .4 * c.r), smoothstep(.4, .95, n.y) * .30 * step(vKind, 1.4 + step(2.5, vKind) * 9.)); // dust
      diffuseColor.rgb = base; roughnessFactor = rough; surfAO = .20 * (.6 + .4 * smoothstep(-19.4, -13., p.x)); // little sky reaches in here`}),x=t.mesh(b);x.receiveShadow=x.castShadow=!0,x.layers.enable(1),r.add(x);let S=function(){let e=document.createElement(`canvas`);e.width=2048,e.height=512;let t=e.getContext(`2d`),n=av(12),r=(e,t=5)=>e+n.range(-t,t);t.lineCap=t.lineJoin=`round`;let i=(e,i,a,o)=>{for(let s=0;s<3;s++)t.strokeStyle=e,t.globalAlpha=.55,t.lineWidth=i*n.range(.5,1),t.beginPath(),a.forEach(([e,n],i)=>i?t.lineTo(r(e,2.4),r(n,2.4)):t.moveTo(r(e,2.4),r(n,2.4))),o&&t.closePath(),t.stroke();t.globalAlpha=1},a=(e,t,n,a,o,s=0)=>i(e,t,Array.from({length:22},(e,t)=>[n+Math.cos(s+t*.3)*r(o,o*.05),a+Math.sin(s+t*.3)*r(o,o*.05)])),o=(e,t,n,r,a,o)=>i(e,9,Array.from({length:o},(e,i)=>[t+(i%2?r:0),n+i/o*a])),s=(e,t,n)=>{a(`#e09a1c`,10,e,t,n),a(`#eeb42e`,12,e,t,n*.55);for(let r=0;r<9;r++){let a=r*.7;i(`#e09a1c`,9,[[e+Math.cos(a)*n*1.35,t+Math.sin(a)*n*1.35],[e+Math.cos(a)*n*1.95,t+Math.sin(a)*n*1.95]])}},c=(e,t,n,r,s)=>{let c=n*.17,l=t-n;a(`#6b4a34`,6,e,l+c,c),i(s,12,[[e-c,l+c*.7],[e,l-2],[e+c,l+c*.7]]),a(`#222`,3,e-c*.35,l+c,2),a(`#222`,3,e+c*.35,l+c,2),i(`#222`,4,[[e-c*.4,l+c*1.4],[e,l+c*1.6],[e+c*.4,l+c*1.4]]),o(r,e-n*.12,l+c*2.1,n*.24,n*.36,9),i(r,8,[[e-n*.1,l+c*2.6],[e-n*.3,l+n*.56]]),i(r,8,[[e+n*.1,l+c*2.6],[e+n*.3,l+n*.56]]),i(`#3b3f52`,8,[[e-n*.06,l+n*.7],[e-n*.08,t]]),i(`#3b3f52`,8,[[e+n*.06,l+n*.7],[e+n*.08,t]])},l=(e,t,n)=>{let r=n*.62;i(`#77808a`,9,[[e-r/2,t-n],[e+r/2,t-n],[e+r/2,t-n*.58],[e-r/2,t-n*.58]],!0),a(`#2a86c4`,8,e-r*.2,t-n*.79,n*.06),a(`#2a86c4`,8,e+r*.2,t-n*.79,n*.06),o(`#c23a22`,e-r*.45,t-n*.57,r*.9,n*.1,5),i(`#c23a22`,9,[[e+r*.4,t-n*.5],[e+r*.85,t-n*.38]]),i(`#77808a`,9,[[e-r*.36,t-n*.46],[e+r*.36,t-n*.46],[e+r*.3,t-n*.14],[e-r*.3,t-n*.14]],!0),i(`#e09a1c`,7,[[e-5,t-n*.3],[e+5,t-n*.3]]);for(let a of[-1,1])i(`#77808a`,8,[[e+a*r*.18,t-n*.14],[e+a*r*.2,t]])};for(let e=0;e<4;e++){t.save(),t.beginPath(),t.rect(e*512,0,512,512),t.clip(),t.translate(e*512,0),t.fillStyle=[`#d9cfb4`,`#d3cbb6`,`#dbd2ba`,`#cfc6ad`][e],t.fillRect(0,0,512,512),t.globalAlpha=.12;for(let e=0;e<9;e++)t.fillStyle=`#6d5a38`,t.beginPath(),t.arc(n()*512,n()*512,n.range(20,90),0,7),t.fill();t.globalAlpha=1,e===0&&(s(400,105,44),c(112,440,280,`#3a6ea5`,`#33251a`),c(222,440,250,`#b2567a`,`#5b3417`),c(318,440,165,`#d8892b`,`#5b3417`),l(410,440,130),i(`#5d8a3a`,14,[[20,452],[180,446],[330,454],[495,448]])),e===1&&(l(260,440,300),s(110,100,34)),e===2&&(s(256,236,96),i(`#5d8a3a`,14,[[20,452],[256,440],[495,450]]),a(`#c94f6a`,9,90,404,13),a(`#c94f6a`,9,420,400,13),i(`#5d8a3a`,6,[[90,418],[90,450]]),i(`#5d8a3a`,6,[[420,414],[420,448]])),e===3&&(c(190,440,230,`#d8892b`,`#5b3417`),l(330,440,190),i(`#6b4a34`,7,[[250,320],[285,340]]),s(256,80,30)),t.restore()}let u=new gc(e);return u.colorSpace=ht,u.anisotropy=4,u}(),C=new mo,w=[],T=[],E=[],D=(e,t,n,r,i,a,o)=>{let s=w.length/3,c=Math.cos(o),l=Math.sin(o);for(let[o,s]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let u=o*n/2*c-s*r/2*l,d=o*n/2*l+s*r/2*c;w.push(t[0]+i[0]*u+a[0]*d,t[1]+i[1]*u+a[1]*d,t[2]+i[2]*u+a[2]*d),T.push((e+(o+1)/2)/4,(s+1)/2)}E.push(s,s+1,s+2,s,s+2,s+3)},O=[0,0,-1],ee=[0,1,0],k=s2+.02;D(0,[k,1.72,c2+.62],.74,.6,O,ee,.03),D(1,[k,1.94,c2+1.36],.42,.42,O,ee,-.06),D(2,[k,1.42,c2+1.46],.4,.4,O,ee,.08),D(3,[k,2.12,c2+.02],.4,.42,O,ee,-.04),D(3,[o2-.012,1.62,c2-s-.36],.34,.34,[0,0,1].map(e=>-e),ee,.05),C.setAttribute(`position`,new K(w,3)),C.setAttribute(`uv`,new K(T,2)),C.setIndex(E),C.computeVertexNormals();let te=new _s(C,p0(new ou({map:S,roughness:.95,side:2}),{key:`paper`,surface:`surfAO = .22; diffuseColor.rgb *= .82;`}));te.receiveShadow=!0,r.add(te),r.add(function(){let e=new _s(new bl(Y.width,Y.head-Y.sill,1,1),m0({uniforms:m2,transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
      varying vec3 vW; uniform float uHeat, uGT; uniform vec4 uTouch; uniform float uRain;
      vec3 drop(vec2 p, float sc, float speed, float dens){ // xy: normal, z: mask
        vec2 q = p * sc; float col = floor(q.x); float h = hash11(col * 1.7 + sc); q.y += uGT * speed * (.3 + h) * step(.55, h) ; vec2 id = vec2(col, floor(q.y)), f = fract(q) - .5; vec2 r = hash22(id + sc); vec2 o = (r - .5) * .55; vec2 d = (f - o) * vec2(1., .78 + r.x * .3); float s = (.10 + .24 * r.y * r.y) * step(1. - dens, r.x); float l = length(d); float mk = s < .01 ? 0. : smoothstep(s, s * .75, l); return vec3(d / max(s, .01) * mk, mk); }
      void main(){
        vec3 V = normalize(cameraPosition - vW); vec2 p = vW.zy; bool outside = cameraPosition.x > vW.x;
        float d = length(cameraPosition - vW); vec3 a = drop(p, 34., .0, .62), b = drop(p + 3.7, 15., .9, .34), c = drop(p + 9.1, 70., 0., .7); float fine = 1. - smoothstep(3., 9., d);
        vec3 n3 = a * .8 + b + c * .5 * fine; vec2 n = n3.xy; float mk = clamp(n3.z, 0., 1.);
        // each bead holds the world upside down: street light above, room light below
        vec3 cold = uSkyHorizon * 1.2 + lightField(vW + vec3(outside ? 1.5 : 1.5, 0., n.x)) * .05, hot = vec3(1., .56, .24) * uHeat; vec3 bead = outside ? mix(cold * 1.1, hot * .55, smoothstep(.3, -.7, n.y)) : mix(cold * 1.8, hot * .16, smoothstep(-.1, .8, n.y)); bead *= smoothstep(1.05, .3, length(n)) * .75 + .5 * pow(max(-n.y * .7 + n.x * .3, 0.), 3.);
        float cosT = abs(V.x), F = .03 + .97 * pow(1. - cosT, 5.); vec3 R = reflect(-V, vec3(sign(V.x), 0., 0.)); vec3 refl = outside ? (skyBase(vec3(R.x, abs(R.y), R.z)) * .4 + lightField(vW + R * 9.) * .05) : hot * .05; 
        float grime = texture(uNoise, p * .55).g * .6 + texture(uNoise, vec2(p.x * 2.6, p.y * .22)).b * .5; float corner = smoothstep(.75, 1.05, max(abs(p.x + 38.) / 1.7, abs(p.y - 1.48) / 1.14)); float dirt = smoothstep(.42, .85, grime + corner * .5) * .42;
        // breath and touch
        float hand = length((p - uTouch.xy) * vec2(1., .85)); float tg = uTouch.z * (exp(-hand * 16.) * .9 + smoothstep(.014, .0, abs(hand - uTouch.w * .55)) * exp(-uTouch.w * 2.2) * .8);
        vec3 col = refl * F * 1.6 + bead * mk * .60 + (outside ? hot * .13 : cold * .4) * dirt + vec3(1., .72, .42) * tg; gl_FragColor = vec4(col, clamp(dirt * .55 + mk * .20 + F * .4, 0., .85));
      }`}));e.position.set(Y.faceX-.16,(Y.sill+Y.head)/2,Y.z),e.rotation.y=Math.PI/2,e.renderOrder=40;let t=new li,n=p0(new ou({color:2828839,roughness:.6}),{key:`bar`,surface:`surfAO = .5;`});for(let[e,r,i,a]of[[-.56,1.48,.05,2.28],[.62,1.48,.05,2.28],[0,2.06,3.4,.05]]){let o=new _s(new bc(.06,a,i),n);o.position.set(Y.faceX-.16,r,Y.z+e),o.layers.enable(1),t.add(o)}let r=new li;return r.add(e,t),r}(),h2([v,Y.sill+.17,y],n));let ne=new yd(0xffa04a,3.2,9,1.6);ne.position.set(p+.05,1.5799999999999998,m),ne.layers.enableAll();let A=new _d(0xffa04e,60,26,.8,.55,1.35);A.position.set(-16.2,2.35,c2-.1),A.target.position.set(-9.5,0,c2+.1),A.layers.enableAll(),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),A.shadow.camera.near=.6,A.shadow.camera.far=24,A.shadow.bias=-.0012,A.shadow.normalBias=.012,A.shadow.radius=4.5,A.shadow.camera.layers.set(2);let j=new li,re=new Eo({colorWrite:!1,depthWrite:!1,side:2});for(let[e,t,n,r]of[[c2-s-2,2,4,5],[c2+s+2,2,4,5],[c2,Y.sill/2,Y.width,Y.sill],[c2,Y.head+1,Y.width,2],[c2-.56,1.4,.05,3],[c2+.62,1.4,.05,3],[c2,2.06,Y.width,.05]]){let i=new _s(new bl(n,r),re);i.position.set(Y.faceX-.16,t,e),i.rotation.y=Math.PI/2,i.castShadow=!0,i.layers.set(2),j.add(i)}return r.add(ne,A,A.target,j),{group:r,bulb:ne,shaft:A,update({lamp:t,holo:n,time:r}){p2.value=t,ne.intensity=t*3.4;let i=t*.62+n*1;A.intensity=i*21,A.shadow.autoUpdate=i>.02,e.uniforms.uSpill.value.set(Y.faceX-1.2,1.4,c2,i*1.5),e.uniforms.uSpillCol.value.set(1,.58,.27),m2.uHeat.value=i,m2.uGT.value=r}}}(this.weather),this.robot=new c4,this.scene.add(this.house.group,this.robot.group)}memory(){this.hologram=new x4(this.weather.uniforms),this.scene.add(this.hologram.group)}update({time:e,robot:t,memory:n,px:r}){this.robot.update(t,e),this.hologram.update(n,e,r);let i=this.hologram.u.uSolid.value*(1-n.loss*.8);this.house.update({lamp:n.lamp,holo:i,time:e});let a=this.robot.handR;m2.uTouch.value.set(Y.z+.335,.885,n.touch,n.touchAge),this.touchPoint=a,this.footsteps(t,e)}footsteps(e,t){let n=Math.floor(e.phase*2+1e-4),r=yv.uStep.value;this.steps||={k:n,scene:e.scene,slot:0,born:[-9,-9,-9,-9]};let i=this.steps;if(this.footfall=null,i.scene!==e.scene||Math.abs(n-i.k)>1)i.scene=e.scene,i.k=n;else if(n>i.k){i.k=n;let a=n%2?1:-1,o=Math.cos(e.yaw),s=Math.sin(e.yaw),c=e.stride*.5+.02,l=a*.072;e.gait>.25&&(this.footfall={x:e.x+s*c+o*l,y:e.y,z:e.z+o*c-s*l,k:n,gait:e.gait},r[i.slot].set(this.footfall.x,this.footfall.z,0,e.y<.08?1:.12),i.born[i.slot]=t,i.slot=(i.slot+1)%4)}for(let e=0;e<4;e++){let n=t-i.born[e];r[e].z=n,(n>3||n<0)&&(r[e].w=0)}}solid(e,{shadow:t=!0,mirror:n=!0}={}){return e.castShadow=e.receiveShadow=t,n&&e.layers.enable(1),t&&e.layers.enable(2),this.scene.add(e),e}updateSun(e){let{center:t,radius:n}=this.sunFocus,r=this.sun.shadow.camera;this.sun.position.copy(t).addScaledVector(e.sunDir,n*2+700),this.sun.target.position.copy(t),r.right!==n&&(r.left=r.bottom=-n,r.right=r.top=n,r.near=1,r.far=n*4+1500,r.updateProjectionMatrix()),this.sun.shadow.normalBias=n/1100,this.sun.shadow.autoUpdate=this.sun.intensity>.05,this.sun.shadow.needsUpdate=!this.sun.shadow.map}},w4=[{id:`awakening`,title:`The Awakening`,start:0,end:16},{id:`silence`,title:`The Silence`,start:16,end:32},{id:`wanderer`,title:`The Wanderer`,start:32,end:52},{id:`discovery`,title:`The Discovery`,start:52,end:64},{id:`memory`,title:`The Memory`,start:64,end:88},{id:`revelation`,title:`The Revelation`,start:88,end:100},{id:`last-light`,title:`The Last Light`,start:100,end:120}],T4=e=>{let t=w4.length-1;for(;t>0&&e<w4[t].start;)t--;return t},E4={puddleStep:33,noticeWindow:53.2,arriveWindow:62.6,holoOn:64.6,childTurns:73,robotHand:79.2,touch:82,holoFalter:84,holoOff:86.4,walkOut:91,cloudsOpen:99,sunBreaks:101.5,birds:102},e3={rain:20,rain_near:16,wind:24,city:32,neon:8,holo:12,birds:18},t3=[`step0`,`step1`,`step2`,`step3`,`servo0`,`servo1`,`servo2`,`voice_curious`,`voice_small`,`voice_tender`,`holo_on`,`holo_off`,`glitch0`,`glitch1`,`glitch2`,`thunder0`,`thunder1`,`dawn`,`touch`],n3=.5,r3=[[3,`thunder0`,.34,-.3],[9.9,`thunder1`,.26,.5],[22.8,`thunder1`,.14,.1],[45.4,`thunder0`,.13,-.3],[40.9,`servo1`,.12,0],[42.4,`servo0`,.16,0],[43.6,`voice_curious`,.17,0],[47,`servo1`,.12,0],[E4.noticeWindow+.5,`servo2`,.15,0],[54.7,`voice_curious`,.11,.1],[62.5,`servo1`,.1,0],[E4.holoOn,`holo_on`,.42,0],[E4.holoOn+.35,`glitch0`,.2,-.2],[E4.holoOn+.95,`glitch2`,.16,.2],[67.6,`servo0`,.08,0],[71.2,`glitch1`,.14,.1],[77.3,`glitch0`,.11,-.1],[77.9,`voice_small`,.1,0],[E4.robotHand-.5,`servo0`,.13,0],[80.6,`servo2`,.1,0],[E4.touch,`touch`,.4,0],[E4.holoFalter,`glitch2`,.26,.1],[84.9,`glitch1`,.24,-.1],[85.6,`glitch0`,.22,0],[E4.holoOff,`holo_off`,.42,0],[89,`voice_small`,.13,0],[90.7,`servo1`,.12,0],[E4.cloudsOpen+.2,`dawn`,.34,0],[108.7,`voice_tender`,.15,0],[109.6,`servo0`,.1,0]],i3=class{constructor(e=`./audio/`){this.base=e,this.buffers={},this.missing=[],this.volume=.85,this.muted=!1,this.started=!1,this.loops={},this.cursor=0}async load(e){let t=[`score`,...Object.keys(e3),...t3],n=0;this.raw={},await Promise.all(t.map(async r=>{try{let e=await fetch(`${this.base}${r}.mp3`);if(!e.ok)throw Error(e.status);this.raw[r]=await e.arrayBuffer()}catch(e){this.missing.push(r),console.warn(`[audio] ${r}.mp3 unavailable (${e.message}); continuing without it`)}e?.(++n/t.length)}))}async start(){if(this.started)return this.ctx.resume();this.started=!0;let e=window.AudioContext||window.webkitAudioContext;if(!e){this.missing.push(`AudioContext`);return}let t=this.ctx=new e({latencyHint:`playback`});t.resume(),this.master=t.createGain(),this.master.gain.value=this.output;let n=t.createDynamicsCompressor();n.threshold.value=-9,n.ratio.value=3,n.attack.value=.02,n.release.value=.35,this.master.connect(n).connect(t.destination),this.analyser=t.createAnalyser(),this.analyser.fftSize=1024,this.master.connect(this.analyser),this.bus={};for(let[e,n]of[[`music`,.92],[`beds`,1],[`foley`,1]])this.bus[e]=t.createGain(),this.bus[e].gain.value=n,this.bus[e].connect(this.master);this.world=t.createGain(),this.world.connect(this.bus.beds);let r=async e=>{if(this.raw?.[e]){try{this.buffers[e]=await t.decodeAudioData(this.raw[e])}catch(t){this.missing.push(e),console.warn(`[audio] could not decode ${e}: ${t.message}`)}this.raw[e]=null}};if(await r(`score`),this.pending){let e=this.pending;this.pending=null,this.playScore(e.offset())}Promise.all([...Object.keys(e3),...t3].map(r)).then(()=>{for(let e in e3)this.startLoop(e);this.ready=!0})}startLoop(e){let t=this.buffers[e];if(!t)return;let{ctx:n}=this,r=n.createBufferSource(),i=n.createGain(),a=n.createBiquadFilter(),o=n.createStereoPanner();a.type=`lowpass`,a.frequency.value=18e3,r.buffer=t,r.loop=!0,r.loopStart=n3+Math.max(0,(t.duration-(e3[e]+n3*2))/2),r.loopEnd=r.loopStart+e3[e],i.gain.value=0,r.connect(a).connect(o).connect(i).connect(this.world),r.start(0,r.loopStart+Math.random()*e3[e]),this.loops[e]={src:r,g:i,f:a,p:o}}playScore(e,{fade:t=.06,until:n}={}){if(!this.ctx)return;if(!this.buffers.score){this.pending={offset:()=>this.filmTime?.()??e};return}let{ctx:r}=this,i=r.currentTime;if(this.stopScore(t),e>=this.buffers.score.duration-.05)return;let a=r.createBufferSource(),o=r.createGain();a.buffer=this.buffers.score,o.gain.setValueAtTime(0,i),o.gain.linearRampToValueAtTime(1,i+t),a.connect(o).connect(this.bus.music),a.start(i,Math.max(0,e)),n&&a.stop(i+n-e+.05),this.music={src:a,g:o,at:i,offset:e,until:n}}stopScore(e=.12){let t=this.music;if(!t)return;let n=this.ctx.currentTime;t.g.gain.cancelScheduledValues(n),t.g.gain.setValueAtTime(t.g.gain.value,n),t.g.gain.linearRampToValueAtTime(0,n+e);try{t.src.stop(n+e+.02)}catch{}this.music=null}get scoreTime(){let e=this.music;return e&&this.ctx.state===`running`?e.offset+(this.ctx.currentTime-e.at):null}get latency(){return this.ctx?Math.min(.25,this.ctx.outputLatency||this.ctx.baseLatency||0):0}sustainScore(e,t){if(this.cue={from:e,to:t},!this.ctx)return;let n=this.scoreTime;(n===null||n<e-.5||n>t)&&this.playScore(e,{fade:2.2})}releaseScore(){this.cue=null}hit(e,t=1,n=0,r=1){if(!this.ready||!this.buffers[e]||this.ctx.state!==`running`)return;let{ctx:i}=this,a=i.createBufferSource(),o=i.createGain(),s=i.createStereoPanner();a.buffer=this.buffers[e],a.playbackRate.value=r,o.gain.value=t,s.pan.value=Z(n,-1,1),a.connect(s).connect(o).connect(this.bus.foley),a.start(),this.hits=(this.hits||0)+1}seek(e){this.cursor=r3.findIndex(t=>t[0]>=e-.02),this.cursor<0&&(this.cursor=r3.length)}follow(e){for(;this.cursor<r3.length&&r3[this.cursor][0]<=e;){let[t,n,r,i]=r3[this.cursor++];e-t<.4&&this.hit(n,r,i)}}footstep(e,t,n){let r=Math.hypot(e.x-t.x,t.y,e.z-t.z),i=.55/(1+r*r*.05);if(i<.012)return;let a=Z(((e.x-t.x)*t.rx+(e.z-t.z)*t.rz)/(r+1.5),-.8,.8);this.hit(`step${n%4}`,i*e.gait,a,.94+.12*(n*.618%1))}mix({altitude:e,rain:t,wind:n,neon:r,holo:i,birds:a,inside:o,city:s,time:c},l){if(!this.ctx)return;let u=this.ctx.currentTime,d=(e,t,n=18e3)=>{let r=this.loops[e];r&&(r.g.gain.setTargetAtTime(t,u,.25),r.f.frequency.setTargetAtTime(n,u,.3))},f=$(18,160,e);if(d(`rain`,t*Q(.3,.09,f)*(o?.45:1),o?1400:Q(16e3,5e3,f)),d(`rain_near`,t*.25*(1-$(1.2,9,e))*(o?.7:1),o?2600:18e3),d(`wind`,n*Q(.12,.36,f)*(.8+.2*cv(c*.2))*(o?.3:1)),d(`city`,s*Q(.22,.16,f)),d(`neon`,r*.1*(1-$(4,30,e))),d(`holo`,i*.34),d(`birds`,a*.34),this.cue&&this.buffers.score){let e=this.scoreTime;(e!==null&&e>=this.cue.to-1.1||e===null&&this.ctx.state===`running`)&&this.playScore(this.cue.from,{fade:2.2})}this.last=l}setVolume(e){this.volume=Z(e),this.apply()}setMuted(e){this.muted=e,this.apply()}get output(){return this.muted?0:this.volume*this.volume*1.15}apply(){this.master&&this.master.gain.setTargetAtTime(this.output,this.ctx.currentTime,.04)}hush(e){this.world&&this.world.gain.setTargetAtTime(e?.28:1,this.ctx.currentTime,.4)}get level(){if(!this.analyser)return 0;let e=this._a||=new Float32Array(this.analyser.fftSize);this.analyser.getFloatTimeDomainData(e);let t=0;for(let n of e)t+=n*n;return Math.sqrt(t/e.length)}},a3=(...e)=>{let t=new sl(e.map(e=>((e,t,n)=>new V(e,t,n))(...e)),!1,`centripetal`);return t.arcLengthDivisions=300,(e,n)=>t.getPointAt(Z(e),n)},o3=(e,t)=>(n,r)=>r.set(Q(e[0],t[0],n),Q(e[1],t[1],n),Q(e[2],t[2],n)),s3=_0,c3=(e,t,n)=>t*(n/t)**+e,l3=[{id:`descent`,t:[0,16],ease:e=>Q(e,tv(e),.72),fov:e=>Q(40,46,e),near:1.5,sway:.5,shadow:`none`,pos:a3([-150,318,560],[-96,296,430],[-40,236,316],[-8,146,226],[1.5,62,158],[1.6,21,112]),look:a3([60,236,-700],[44,210,-640],[20,158,-560],[6,98,-480],[2,44,-420],[0,17,-320]),focus:300,blur:0},{id:`avenue`,t:[16,23.5],cut:`dissolve`,len:1.6,ease:iv.rolling,fov:()=>37,near:.12,sway:.5,pos:o3([1,.62,61],[.5,.78,47.5]),look:o3([-.6,4.6,0],[-1.1,4,-12]),focus:26,blur:3},{id:`coupe`,t:[23.5,28],ev:1.35,ease:iv.rolling,fov:()=>27,near:.1,sway:.45,pos:o3([-2,.92,31.6],[-2.35,1,29.6]),look:o3([-5.7,.82,26.2],[-6,.86,24.6]),focus:e=>Q(4.3,3.6,e),blur:13},{id:`reclaimed`,t:[28,32],ease:iv.settle,fov:e=>Q(36,33,e),near:.12,sway:.4,pos:o3([-4.6,1.3,9.5],[-4.2,1.5,6.4]),look:o3([4.5,6.2,-18],[5.2,13.2,-23]),focus:24,blur:3},{id:`puddle`,t:[32,36.6],ease:iv.depart,fov:e=>Q(25,29,e),near:.05,sway:.2,pos:o3([.55,.115,-8.1],[.75,.24,-8.6]),look:(e,t,n)=>{let r=$(.18,.92,e);return t.set(Q(1.62,n.robot.x,r),Q(.02,.66,r),Q(-10.5,n.robot.z,r))},focus:(e,t,n)=>Q(2.3,n.distanceTo(t.head),$(.2,.6,e)),blur:13},{id:`companion`,t:[36.6,42],ease:iv.linear,fov:()=>25,near:.08,sway:.55,pos:(e,t,n)=>t.set(n.robot.x+Q(.95,.55,e),.7,n.robot.z-Q(3.1,2.55,e)),look:(e,t,n)=>t.set(n.head.x-.32,.7,n.head.z),focus:(e,t,n)=>n.distanceTo(t.head),blur:17},{id:`advertised-sun`,t:[42,47],ease:iv.settle,fov:e=>Q(25,21,e),near:.05,sway:.3,pos:(e,t,n)=>t.set(n.robot.x+Q(.52,.44,e),.76,n.robot.z-Q(1.36,1.18,e)),look:(e,t,n)=>t.set(n.head.x-.1,n.head.y+.015,n.head.z),focus:(e,t,n)=>n.distanceTo(t.head)-.03,blur:18},{id:`scale`,t:[47,52],ease:iv.rolling,fov:e=>Q(31,33,e),near:.12,sway:.4,pos:o3([1.9,.42,-10.2],[2.3,1.15,-9.3]),look:o3([0,4.2,-40],[-.4,6.4,-40]),focus:(e,t,n)=>n.distanceTo(t.head),blur:5},{id:`notice`,t:[52,57.2],ease:iv.rolling,fov:e=>Q(27,24,e),near:.06,sway:.35,pos:o3([3.55,.92,-25.6],[3.05,.94,-25.95]),look:o3([-3.4,1.12,-33],[-4.4,1.12,-33.9]),focus:(e,t,n)=>Q(n.distanceTo(t.head),21,$(.33,.52,e)-.86*$(.8,.98,e)),blur:13},{id:`approach`,t:[57.2,64],ease:iv.inOut,fov:e=>Q(34,29,e),near:.08,sway:.4,pos:a3([-3.6,.62,-31.4],[-6.2,.86,-33.6],[-8.9,1.04,-35.4]),look:o3([-13,1.42,-37.7],[-13.2,1.18,-37.85]),focus:(e,t,n)=>n.distanceTo(t.head),blur:7},{id:`inside`,t:[64,69.4],ease:iv.settle,fov:e=>Q(37,33,e),near:.08,sway:.25,pos:o3([-15.45,1.06,-41.45],[-15.15,1.09,-41.05]),look:o3([-13.45,1.03,-38.05],[-13.62,1.06,-37.95]),focus:(e,t,n)=>Q(n.distanceTo(t.head),4.1,$(.34,.62,e)),blur:8},{id:`family`,t:[69.4,75.6],cut:`dissolve`,len:.9,ease:iv.rolling,fov:e=>Q(33,28.5,e),near:.08,sway:.25,pos:o3([-10.55,1.24,-36.22],[-11.05,1.18,-36.4]),look:o3([-14,1.12,-37.86],[-14,1.09,-37.93]),focus:(e,t,n)=>n.distanceTo(t.child),blur:9},{id:`recognition`,t:[75.6,79.6],ease:iv.settle,fov:e=>Q(23,20.5,e),near:.05,sway:.2,pos:o3([-14.26,1.12,-38.215],[-14.14,1.12,-38.195]),look:(e,t,n)=>t.set(n.head.x,n.head.y+.01,n.head.z+.05),focus:(e,t,n)=>n.distanceTo(t.head)-.04,blur:11},{id:`touch`,t:[79.6,84.2],ease:iv.settle,fov:e=>Q(27,23.5,e),near:.05,sway:.18,pos:o3([-12.14,1.09,-36.6],[-12.26,1.07,-36.76]),look:o3([-13.12,1.025,-37.78],[-13.1,1.015,-37.76]),focus:(e,t,n)=>Math.hypot(n.x+13.13,n.z+37.66)+.02,blur:9},{id:`loss`,t:[84.2,88],ease:iv.rolling,fov:e=>Q(31,33,e),near:.08,sway:.25,pos:o3([-10.6,1.12,-39.2],[-10.25,1.12,-39.45]),look:o3([-13.5,1.06,-37.82],[-13.4,1.02,-37.86]),focus:(e,t,n)=>n.distanceTo(t.head),blur:8},{id:`ascent`,t:[88,100],cut:`dissolve`,len:1,ease:e=>Q(e,tv(e),.62),fov:e=>Q(31,47,$(0,.75,e)),near:e=>Q(.1,2,$(.1,.4,e)),sway:.35,shadow:`none`,mirrorUntil:.42,pos:(e,t)=>{let n=tv(Z(e*1.02)),r=c3(e,1.5,306);return t.set(Q(-9,-1.5,$(0,.32,e))-14*$(.72,1,e),r,Q(-34.4,118,n))},look:(e,t)=>{let n=$(0,.62,e),r=$(.3,1,e);return t.set(Q(-13,Q(-4,10,r),n),Q(1,Q(8,176,r),n),Q(-37.9,Q(-70,-900,r),n))},focus:(e,t,n)=>n.distanceTo(t.head),blur:e=>7*(1-$(.08,.32,e))},{id:`opening`,t:[100,105],ease:iv.linear,fov:e=>Q(40,36,e),near:3,sway:.35,shadow:`city`,pos:o3([30,300,150],[19,290,104]),look:o3([14,356,-1100],[10,344,-1100]),focus:900,blur:0},{id:`sill`,t:[105,107.2],ev:1.7,sunAz:1.05,ease:iv.linear,fov:()=>24,near:.05,sway:.2,shadow:`home`,pos:o3([-14.62,.9,-39.6],[-14.55,.9,-39.52]),look:o3([-13.45,.8,-39.16],[-13.45,.81,-39.18]),focus:1.16,blur:16},{id:`warmth`,t:[107.2,110],ease:iv.settle,fov:e=>Q(24,21,e),near:.05,sway:.3,shadow:`hero`,pos:(e,t,n)=>t.set(n.robot.x+Q(.82,.7,e),.7,n.robot.z-Q(1.44,1.28,e)),look:(e,t,n)=>t.set(n.head.x-.13,n.head.y-.02,n.head.z),focus:(e,t,n)=>n.distanceTo(t.head)-.03,blur:15},{id:`last-light`,t:[110,127],ease:e=>tv(Z(e*17/6.8)),fov:e=>Q(29,34,e),near:.15,sway:.3,shadow:`avenue`,pos:(e,t)=>t.set(Q(s3[0]+.42,s3[0]-.02,e),c3(e,.98,2.9),Q(s3[2]+2.5,s3[2]+15.5,e)),look:(e,t)=>t.set(Q(s3[0]-.05,3.4,e),Q(1.35,11.5,$(0,1,e)),Q(-90,-240,e)),focus:(e,t,n)=>n.distanceTo(t.head)*Q(1,1.6,e),blur:e=>10*(1-$(0,.7,e))}],u3={none:null,street:[0,0,-30,60],city:[0,60,-420,620],home:[-13,1,-39,9],hero:[.6,.6,-66,12],avenue:[0,20,-150,175]},d3=new V,f3=new V,p3=new V,m3=new fn,h3=new V(0,1,0),g3=(e,...t)=>typeof e==`function`?e(...t):e,_3=e=>{let t=l3.length-1;for(;t>0&&e<l3[t].t[0];)t--;return t},v3=new W;function y3(e,t,n){return n.setFromRotationMatrix(v3.lookAt(e,t,h3))}var b3=[{id:`aerial`,title:`Aerial City View`,at:9,pos:[-92,262,392],look:[40,176,-640],fov:43,pivot:330,yaw:[-1.1,1.1],pitch:[-.1,.42],roam:[160,60,200],floor:170,focus:400,blur:0,shadow:`none`,score:[0,32],life:`patrol`},{id:`street`,title:`Street Level`,at:23,pos:[1.9,1.32,14],look:[-.7,3.5,-30],fov:42,pivot:.01,yaw:[-Math.PI,Math.PI],pitch:[-.35,1],roam:[5.2,5,46],floor:.4,focus:16,blur:4,shadow:`none`,score:[16,52],life:`patrol`},{id:`robot`,title:`Robot Follow Camera`,at:40,follow:!0,pos:[.62,1.04,-2.55],look:[-.1,.7,.9],fov:34,yaw:[-Math.PI,Math.PI],pitch:[-.24,.9],roam:[0,0,0],floor:.14,blur:11,shadow:`none`,score:[32,64],life:`patrol`},{id:`memory`,title:`Memory Discovery`,at:76,pos:[-10.25,1.26,-36.05],look:[-14,1.12,-37.92],fov:32,pivot:3.3,yaw:[-.55,.62],pitch:[-.16,.4],roam:[.5,.35,.9],floor:.4,focus:3.7,blur:7,shadow:`home`,score:[64,88],life:`window`},{id:`rooftop`,title:`Rooftop Panorama`,at:101.2,pos:[-104,223,-72],look:[-40,215,-400],fov:46,pivot:.01,yaw:[-Math.PI,Math.PI],pitch:[-.55,.7],roam:[9,8,9],floor:218,focus:200,blur:0,shadow:`none`,score:[0,52],life:`dawn`},{id:`sunrise`,title:`Sunrise Finale`,at:116,pos:[_0[0]+.02,2.7,_0[2]+14],look:[2.6,13,-240],fov:37,pivot:.01,yaw:[-.95,.95],pitch:[-.5,.55],roam:[5.5,8,16],floor:.4,focus:60,blur:0,shadow:`avenue`,score:[100,126.5],life:`dawn`}],x3={sunElev:-2,sun:[0,0,0],zenith:[.03,.052,.074],horizon:[.105,.155,.18],glow:[0,0,0],fog:[.07,.108,.128],fogP:[.003,.016,22e-5,.2],cloud:[.95,0,1],sunDisc:0,rain:1,wet:1,neon:[1,1,1,1],ambient:1,vol:[.006,.9,0,0],volR:[130,5,90,30],shafts:0,exposure:2.6,warmth:0,saturation:1.02,contrast:1.12,lift:0,shadowTint:[.93,1,1.05],highTint:[1,1,.99],bloom:.1,streak:.1,rays:0,vignette:.75,aoStrength:.95},S3=e=>({...x3,...e}),C3={aerial:S3({zenith:[.04,.066,.092],horizon:[.155,.21,.238],fog:[.118,.166,.19],fogP:[.0023,.0145,2e-4,.2],vol:[0,.5,0,.0066],volR:[1900,20,66,30],exposure:2.35,contrast:1.16,bloom:.09,neon:[1.2,1.2,1.2,1.4],aoStrength:.7}),street:S3({glow:[.02,.03,.035],zenith:[.022,.042,.062],horizon:[.08,.128,.155],fog:[.048,.084,.106],contrast:1.18}),walk:S3({zenith:[.022,.04,.06],horizon:[.078,.124,.15],fog:[.044,.078,.1],contrast:1.2,exposure:2.7,vol:[.0055,1,0,0],volR:[120,4.5,90,30]}),window:S3({exposure:2.6,neon:[.55,.6,.6,1],zenith:[.024,.042,.062],horizon:[.08,.12,.145],warmth:.05,vol:[.008,.9,0,0]}),memory:S3({exposure:2.55,neon:[.34,.4,.4,1],zenith:[.018,.032,.048],horizon:[.058,.09,.112],warmth:.2,saturation:1.04,contrast:1.08,shadowTint:[.96,1,1.04],highTint:[1.03,1,.95],vol:[.006,.8,0,0],bloom:.13,streak:.06,vignette:.9,rain:.85}),after:S3({exposure:2.5,rain:.35,neon:[.5,.5,.5,1],zenith:[.034,.056,.08],horizon:[.12,.165,.19],vol:[.004,.8,0,0]}),reveal:S3({sunElev:.6,sun:[.8,.42,.2],glow:[.3,.155,.075],zenith:[.05,.08,.112],horizon:[.175,.215,.235],fog:[.12,.15,.165],fogP:[.0036,.0125,2e-4,.35],cloud:[.9,.22,1],rain:0,wet:.95,neon:[.8,.8,.8,1.2],vol:[0,.5,0,.01],volR:[2100,20,46,30],exposure:2.2,contrast:1.14,warmth:.1,bloom:.1,aoStrength:.7}),breaking:S3({sunElev:3.4,sun:[7.5,4.3,1.9],glow:[.5,.225,.075],zenith:[.08,.118,.16],horizon:[.215,.215,.22],fog:[.12,.136,.158],fogP:[.0017,.0125,12e-5,.075],cloud:[.8,.8,1.05],sunDisc:.8,rain:0,wet:.92,neon:[.4,.4,.3,.8],vol:[.0018,.3,.3,.0036],volR:[1500,12,40,28],shafts:1,exposure:1.42,warmth:.16,saturation:1.1,contrast:1.14,shadowTint:[.95,.99,1.06],highTint:[1.05,1,.92],bloom:.08,streak:.02,rays:.2,vignette:.7,aoStrength:.8}),sunrise:S3({sunElev:8.2,sun:[11.5,6.9,3.3],glow:[.56,.265,.09],zenith:[.1,.158,.232],horizon:[.285,.262,.245],fog:[.14,.152,.172],fogP:[.0012,.0125,9e-5,.065],cloud:[.7,1,1.12],sunDisc:1,rain:0,wet:.9,neon:[.05,.05,0,.3],vol:[.0012,.2,.32,.002],volR:[1500,12,36,26],shafts:1,exposure:1.1,warmth:.2,saturation:1.12,contrast:1.12,shadowTint:[.96,.99,1.05],highTint:[1.06,1,.91],bloom:.08,streak:.012,rays:.2,vignette:.65,aoStrength:.8})},w3=[[0,`aerial`],[12.5,`aerial`],[16,`street`],[31,`street`],[33,`walk`],[51,`walk`],[56,`window`],[63,`window`],[65.5,`memory`],[84,`memory`],[88,`after`],[90,`after`],[95.5,`reveal`],[99.2,`reveal`],[103.4,`breaking`],[110,`sunrise`],[130,`sunrise`]];function T3(e,t,n,r={}){for(let i in x3){let a=e[i],o=t[i];if(Array.isArray(a)){let e=r[i]||=[];for(let t=0;t<a.length;t++)e[t]=Q(a[t],o[t],n)}else r[i]=Q(a,o,n)}return r}function E3(e,t){let n=1;for(;n<w3.length-1&&w3[n][0]<e;)n++;let[r,i]=w3[n-1],[a,o]=w3[n];return T3(C3[i],C3[o],(a-r>5?tv:ev)(Z((e-r)/(a-r))),t)}var e6=Math.PI/180;function t6(e){let t=0,n=0;for(let[r,i,a]of[[2.4,.5,.9],[9.1,-.7,.6],[21.7,.2,.35],[44.2,-.4,.3]]){let o=e-r;if(o>0&&o<1.4){let e=Math.exp(-o*5)+.7*Math.exp(-Math.abs(o-.22)*22)+.4*Math.exp(-Math.abs(o-.5)*16);e*a>t&&(t=e*a,n=i)}}return uy.uFlash.value.set(Math.sin(n),-Math.cos(n),t*.55,0),t}var n6=(e,t)=>new V(e,0,t),r6=.32,i6=Y.robotSpot,a6=(...e)=>{let t=new sl(e,!1,`centripetal`);return t.arcLengthDivisions=160,t.len=t.getLength(),t},o6=iv.linear,s6=a6(n6(-7.5,-34.2),n6(-9.6,-36.2),n6(-11.2,-37.55),n6(i6[0],i6[2])),c6=[{from:0,to:52,path:a6(n6(1.7,-9.5),n6(1.75,-12.6),n6(1.45,-16.4),n6(.75,-20.5),n6(.4,-25)),s:new dv([[31,0],[41,6.4,o6],[42.2,6.85,iv.settle],[47.4,6.85,o6],[48.4,7.2,e=>e*e],[52,9.5,o6]])},{from:52,to:57.2,path:a6(n6(.9,-26.2),n6(.35,-29),n6(-.4,-30.6),n6(-2.4,-32.4)),s:new dv([[52,.2],[52.9,.72,o6],[53.4,.88,iv.settle],[55.7,.88,o6],[56.3,1.05,e=>e*e],[57.2,1.65,o6]])},{from:57.2,to:91,path:s6,s:new dv([[57.2,0],[61.2,.72,o6],[62.7,1,iv.settle]].map(([e,t,n])=>[e,t*s6.len,n])),face:-Math.PI/2,faceAt:61.3},{from:91,to:100,path:a6(n6(i6[0],i6[2]),n6(-10.6,-38.4),n6(-6,-42),n6(-1.5,-48)),s:new dv([[91,0],[92.2,0,o6],[93.2,.32,e=>e*e],[100,4.6,o6]]),turnFrom:-Math.PI/2},{from:100,to:1e9,path:a6(n6(.45,-61),n6(.55,-63.4),n6(_0[0],_0[2])),s:new dv([[100,0],[104,2.56,o6],[106.2,3.4,iv.settle]])}],l6={headYaw:new dv([[32,.05],[35,-.25],[37,.35],[39,.1],[40.5,-.15],[42.4,-.62],[46.4,-.66],[47.6,.1],[50,-.2],[52.6,.15],[E4.noticeWindow,.15],[54,.98],[55.4,.92],[57.2,.3],[59,.05],[62.6,0],[65,.02],[69,-.14],[73,.1],[77,.04],[82,.03],[88,0],[90.5,-.05],[92.4,-.3],[94,0],[103,0],[107,.05],[112,0]]),headPitch:new dv([[32,-.12],[34,-.05],[37,.02],[39,-.18],[41,.02],[42.6,.5],[46.2,.55],[47.6,-.05],[50,0],[53.2,0],[54.1,.06],[57.2,0],[62.6,.02],[64.4,-.08],[65.4,.1],[70,.14],[74,.06],[80,.04],[84.2,.08],[86.6,.02],[88.6,-.28],[91,-.24],[93,.04],[99,.1],[104.4,.02],[106.4,.22],[110,.27],[120,.25]]),headRoll:new dv([[32,0],[36.5,.1],[39,-.05],[42.6,0],[44,.18],[46,.14],[47.6,0],[54,0],[55,-.14],[56.4,0],[63,0],[66.4,.05],[68,.24],[71.5,.2],[74.5,-.06],[77,.1],[80,.05],[84.5,-.05],[88,0],[106,0],[108.6,.1],[113,.05]]),open:new dv([[32,.92],[42.2,.95],[43,1.12],[47,.95],[53.5,.95],[54,1.22],[57,1.05],[63,1],[64.8,.7],[65.3,1.25],[72,1.12],[76,1],[80,.96],[84,1.02],[84.5,1.25],[86.6,.9],[88.6,.62],[91,.72],[95,.9],[103.8,.95],[104.6,.52],[106.2,.8],[108.6,.95],[120,.9]]),mood:new dv([[32,0],[43,0],[44.6,.4],[46.8,.25],[48,0],[54,0],[55,.35],[62,.15],[65,0],[70,.35],[76,.6],[78.4,.35],[82,.75],[84,.7],[84.9,-.35],[87,-.85],[91,-.7],[96,-.2],[104.6,0],[107,.75],[120,.85]]),lookX:new dv([[42.4,0],[44,.3],[47,0],[53.4,0],[53.7,.55],[55,.1],[64,0],[69,.3],[71,-.3],[73.4,.1],[78,0],[88,0]]),lookY:new dv([[42,0],[43,.6],[47,0],[64,0],[65.6,.35],[72,.4],[76,.1],[86.4,0],[88.4,-.7],[91,-.3],[94,0],[104.4,0],[106.6,.5],[120,.45]]),lean:new dv([[41,0],[42.6,-.08],[47,-.06],[48,.02],[54,0],[54.6,.07],[57,.03],[62.4,.02],[63.4,.09],[78,.1],[81.7,.17],[87,.17],[90.6,.1],[92.4,.02],[105,0],[108,-.03],[112,-.04]]),antenna:new dv([[42,0],[43,.5],[47,0],[53.4,0],[53.9,.9],[57,.2],[64.6,0],[65,1],[76,.4],[84.4,.5],[87.5,-.7],[92,-.6],[100,0],[105,.3],[107,.8]]),armR:new dv([[42.4,[.05,0,.35,0,0]],[44.2,[.25,.02,.9,0,0]],[47,[.05,0,.35,0,0]],[54,[.05,0,.35,0,0]],[55,[.2,.05,.6,0,0]],[57,[.05,0,.35,0,0]],[77.6,[.08,0,.45,0,0]],[E4.robotHand,[.5,0,1.3,0,.1]],[81.7,[1.25,-.04,.6,0,.9]],[87.6,[1.25,-.04,.6,0,.9]],[90.4,[.35,0,.8,0,.2]],[92,[.05,0,.35,0,0]],[108.4,[.05,0,.35,0,0]],[111.2,[1.55,.06,.45,0,.5]],[117.5,[1.5,.06,.5,0,.5]],[122,[1.45,.06,.5,0,.5]]]),armL:new dv([[63,[.05,0,.35,0,0]],[66,[.22,.02,1,0,0]],[84,[.3,0,1.15,0,0]],[87,[.12,0,.6,0,0]],[91,[.05,0,.35,0,0]]]),warm:new dv([[63.5,0],[70,.35],[82,.8],[88,.72],[104,.75],[108,1]]),glow:new dv([[32,1],[84.2,1.1],[88.4,.6],[94,.75],[104,.9],[120,.85]]),lamp:new dv([[32,1],[54,1],[58,.7],[62.5,.25],[64.6,.1],[88,0],[92,.35],[100,.3],[103.4,0]]),wind:new dv([[32,.35],[57,.35],[62,.12],[90,.15],[98,.6],[106,.95],[120,.7]])},u6=new V,d6=new V,f6=e=>Math.atan2(e.x,e.z),p6=(e,t,n)=>e+(nv(t-e+Math.PI,2*Math.PI)-Math.PI)*n;function m6(e,t={}){let n=c6.find(t=>e<t.to),r=n.s.at(e),i=(n.s.at(e+.12)-n.s.at(e-.12))/.24,a=Z(r/n.path.len);n.path.getPointAt(a,u6),n.path.getTangentAt(a,d6);let o=f6(d6);n.face!==void 0&&(o=p6(o,n.face,$(n.faceAt,n.faceAt+1.4,e))),n.turnFrom!==void 0&&(o=p6(n.turnFrom,o,$(n.from+.1,n.from+1.9,e)));let s=n.turnFrom===void 0?0:$(n.from,n.from+.4,e)*(1-$(n.from+1.5,n.from+2,e))*.4;Object.assign(t,s4,{x:u6.x,z:u6.z,y:h6(u6.x),yaw:o,stride:r6,phase:r/(2*r6)+s*(e-n.from)*1.6+100,gait:Math.max(ev(Z(i/.42)),s),distance:r,scene:n});for(let n in l6)t[n]=l6[n].at(e);return t}var h6=e=>h0.curb*$(h0.halfRoad-.28,h0.halfRoad+.06,Math.abs(e))+Y.step.h*$(-h0.halfWidth+Y.step.depth+.2,-h0.halfWidth+Y.step.depth-.04,e);function g6(e,t={}){let n=$(E4.holoOn,E4.holoOn+2.6,e),r=tv((e-E4.holoFalter-.3)/(E4.holoOff-E4.holoFalter+.5)),i=.95*(1-$(E4.holoOn+.3,E4.holoOn+2.2,e))+.045+.06*Math.max(0,cv(e*1.7))**2;for(let t of[71.2,77.3])i+=.55*Math.exp(-(((e-t)/.13)**2));i+=$(E4.holoFalter-.1,E4.holoFalter+.5,e)*.75;let a=e>E4.holoOn&&e<E4.holoOn+1.7?cv(e*17)>-.15?1:.12:e>E4.holoFalter&&e<E4.holoOff?.72+.28*Math.sign(cv(e*14)+.35):1;return t.t=e-E4.holoOn,t.solid=n*a*(1-$(E4.holoOff-.2,E4.holoOff+1.3,e)),t.glitch=Z(i,0,1),t.loss=Z(r,0,1),t.reach=tv((e-79.8)/2.1),t.lamp=Q(1,.16,$(E4.holoOn-.4,E4.holoOn+1.4,e))*(1-$(E4.holoOff-.1,E4.holoOff+.9,e))*(.93+.07*cv(e*5)-.35*Math.exp(-(((e-58.9)/.09)**2))),t.touch=$(E4.touch-.05,E4.touch+.12,e)*(1-$(86.5,89,e)),t.touchAge=Math.max(0,e-E4.touch),t}var _6=new sl([n6(1.4,-8),n6(1.6,-26),n6(.6,-44),n6(1.8,-60),n6(.6,-72),n6(-1.2,-73),n6(-2,-60),n6(-1.2,-44),n6(-2.2,-26),n6(-1.2,-9),n6(.2,-6)],!0,`centripetal`);_6.arcLengthDivisions=400,_6.len=_6.getLength();function v6(e,t={}){let n=Math.floor(e/14),r=e-n*14,i=10.4,a=r<i?r:i,o=r>9.3&&r<i?9.3+(1-(1-(r-i+1.1)/1.1)**2)*.55:r>=i?9.85:r,s=Math.min(1,r/.9),c=(n*9.4+(r<.9?.45*s*s:Math.min(o,a)-.45))*.64,l=nv(c/_6.len,1);_6.getPointAt(l,u6),_6.getTangentAt(l,d6);let u=$(10,10.8,r)*(1-$(13.2,14,r)),d=cv(n*5.7),f=r<.9?s:1-$(9.4,i,r);return Object.assign(t,s4,{x:u6.x,z:u6.z,y:0,yaw:f6(d6),stride:r6,phase:c/(2*r6)+100,gait:f,distance:c,scene:_6,headYaw:.22*cv(e*.35)*(1-u)+u*.85*d,headPitch:-.05+u*(.35*cv(n*9.1)+.12),headRoll:u*.2*cv(n*3.3),open:1+u*.12,mood:.2+u*.3*cv(n*2.1),antenna:u*.5,armR:[.05+u*.2,0,.35+u*.5,0,0],armL:[.05,0,.35,0,0],lamp:1,wind:.4})}var y6=127,b6=new V(Y.family[0]+1.02,1.12,Y.family[2]+.225),x6=new V(0,1,0),S6=()=>({pos:new V,quat:new fn,fov:40,focus:10,aperture:0}),C6=new V,w6=new V,T6=new V,E6=new fn,eb=new W,tb=new ac,nb=class extends EventTarget{constructor({world:e,pipe:t,audio:n}){super(),Object.assign(this,{world:e,pipe:t,audio:n}),this.camera=new hd(40,2.39,.1,6e3),this.mode=`title`,this.t=0,this.clock=0,this.playing=!1,this.seen=!1,this.curtain=0,this.curtainTo=1,this.frame={...S6(),near:.1,mirror:!0,shot:null,u:0},this.look={},this.lookFrom={},this.lookTo={},this.robot={},this.robotB={},this.memory={},this.memoryTo={},this.ctx={robot:this.robot,head:e.robot?.head,child:b6},this.input={yaw:0,pitch:0,zoom:0,move:new V},this.eye={yaw:0,pitch:0,zoom:0,move:new V},this.keys=new Set,this.dest=S6(),this.from=S6(),this.cut=null,this.life=`patrol`,this.stats={shots:0},n.filmTime=()=>this.t}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t}))}setMode(e){e!==this.mode&&(this.mode=e,this.emit(`mode`,e))}async play(e){if(this.audio.start(),this.mode===`title`||this.mode===`end`)this.curtainTo=0,this.next=()=>this.roll(e??0,0),this.emit(`leaving`);else{if(this.mode===`director`)return this.roll(e??this.t,1.3);e!==void 0&&this.seek(e),this.playing=!0,this.audio.hush(!1),this.audio.releaseScore(),this.audio.seek(this.t),this.audio.playScore(this.t),this.emit(`play`)}}roll(e,t){this.t=this.clock=Z(e,0,y6-.1),this.flight=null,this.setMode(`film`),this.shot=null,this.dissolve=t,this.playing=!0,this.curtainTo=1,t||(this.curtain=1),this.audio.hush(!1),this.audio.releaseScore(),this.audio.seek(this.t),this.audio.playScore(this.t,{fade:t||.05}),this.emit(`play`)}pause(){this.mode===`film`&&this.playing&&(this.playing=!1,this.audio.stopScore(.5),this.audio.hush(!0),this.emit(`pause`))}toggle(){this.playing?this.pause():this.play()}seek(e){this.t=this.clock=Z(e,0,y6-.1),this.audio.seek(this.t),this.shot=null,this.dissolve=.28,this.stirred=0,this.playing&&this.audio.playScore(this.t,{fade:.12}),this.emit(`seek`,this.t)}chapter(e){let t=w4[Z(e,0,w4.length-1)].start;this.mode===`film`?(this.seek(t),this.playing||this.play()):this.play(t)}finish(){this.playing=!1,this.seen=!0,this.curtain=0,this.curtainTo=1,this.t=0,this.clock=0,this.audio.stopScore(1.5),this.setMode(`end`),this.pipe.cutTo(0),this.emit(`end`)}toTitle(){this.audio.stopScore(1.2),this.playing=!1,this.curtainTo=0,this.next=()=>{this.clock=0,this.t=0,this.setMode(`title`),this.curtainTo=1,this.pipe.cutTo(0)}}visit(e){this.audio.start();let t=b3[Z(e,0,b3.length-1)];this.mode!==`director`&&(this.life=this.mode===`film`?this.t<57?`patrol`:this.t<91?`window`:`dawn`:this.seen?`dawn`:`patrol`,this.windowT=this.t>64&&this.t<86.5?this.t:64,this.dawnT=this.t>100?this.t:108,this.playing=!1,this.audio.hush(!1),this.life===`patrol`&&this.joinPatrol());let n=this.frame;this.from.pos.copy(n.pos),this.from.quat.copy(n.quat),Object.assign(this.from,{fov:n.fov,focus:n.focus,aperture:n.aperture}),T3(this.look,this.look,0,this.lookFrom),this.from.aoRadius=this.look.aoRadius,this.view=t,this.viewIndex=e,this.recentre(!0),E3(t.at,this.lookTo),this.setMode(`director`),this.poseOf(t,0,this.dest);let r=this.from.pos.distanceTo(this.dest.pos);this.flight={u:0,len:Z(3+r/110,3.2,6.4),lift:Z(r*.16,0,46),d:r},this.followYaw=void 0,t.life===`window`&&this.life!==`window`&&(this.windowT=64),this.stats.shots++,this.audio.sustainScore(...t.score),this.emit(`view`,e)}resetView(){this.recentre(!1)}recentre(e){Object.assign(this.input,{yaw:0,pitch:0,zoom:0}),this.input.move.set(0,0,0),e&&(Object.assign(this.eye,{yaw:0,pitch:0,zoom:0}),this.eye.move.set(0,0,0))}turn(e,t){let n=this.view;if(this.mode!==`director`||!n)return;let r=n.yaw[1]>=Math.PI?[-1e4,1e4]:n.yaw,i=n.pivot>1||n.follow?1:this.frame.fov/42;this.input.yaw=Z(this.input.yaw+e*i,...r),this.input.pitch=Z(this.input.pitch+t*i,...n.pitch)}zoom(e){this.mode===`director`&&(this.input.zoom=Z(this.input.zoom+e,-.35,1))}wander(e){let t=this.view,n=this.keys,r=this.eye;if(!t)return;let i=+!!n.has(`KeyW`)-!!n.has(`KeyS`),a=+!!n.has(`KeyD`)-!!n.has(`KeyA`),o=+!!n.has(`KeyE`)-!!n.has(`KeyQ`);if((i||a||o)&&!t.follow){let n=this.input.move,r=e*Math.max(...t.roam)*.3;C6.set(0,0,-1).applyQuaternion(this.frame.quat).setY(0).normalize(),w6.crossVectors(C6,x6),n.addScaledVector(C6,i*r).addScaledVector(w6,a*r),n.y+=o*r*.4,n.set(Z(n.x,-t.roam[0],t.roam[0]),Z(n.y,-t.roam[1],t.roam[1]),Z(n.z,-t.roam[2],t.roam[2]))}let s=1-Math.exp(-e*4.2);r.yaw+=(this.input.yaw-r.yaw)*s,r.pitch+=(this.input.pitch-r.pitch)*s,r.zoom+=(this.input.zoom-r.zoom)*s,r.move.lerp(this.input.move,1-Math.exp(-e*2.6))}poseOf(e,t,n){let r=this.eye,i=this.clock,a=r.yaw+.02*cv(i*.09),o=Z(r.pitch,...e.pitch)+.008*cv(i*.11+7),s=e.fov;if(e.follow){let i=this.robot,s=i.yaw;this.followYaw===void 0&&(this.followYaw=s),this.followYaw+=(nv(s-this.followYaw+Math.PI,2*Math.PI)-Math.PI)*(1-Math.exp(-t*.9));let c=Q(1,.52,Math.max(0,r.zoom))*Q(1,1.9,Math.max(0,-r.zoom/.35)),l=this.followYaw+Math.PI+0;w6.set(i.x,i.y+.72,i.z),C6.set(e.pos[0],0,-e.pos[2]).multiplyScalar(c);let u=(e.pos[1]-.72)*c,d=C6.length(),f=l-a+Math.atan2(C6.x,C6.z),p=Z(Math.atan2(u,d)+o,-.2,1.25);n.pos.set(w6.x+Math.sin(f)*Math.cos(p)*d,Math.max(e.floor,w6.y+Math.sin(p)*d),w6.z+Math.cos(f)*Math.cos(p)*d),w6.y+=.03,w6.addScaledVector(C6.set(Math.sin(this.followYaw),0,Math.cos(this.followYaw)),.25*Math.max(0,Math.cos(a))),n.focus=n.pos.distanceTo(this.world.robot.head),y3(n.pos,w6,n.quat)}else{C6.set(...e.pos).add(r.move),w6.set(...e.look).add(r.move).sub(C6).normalize();let t=Math.atan2(w6.x,w6.z)-a,i=Z(Math.asin(w6.y)+(e.pivot>1?-o:o),-1.35,1.35);if(T6.set(Math.sin(t)*Math.cos(i),Math.sin(i),Math.cos(t)*Math.cos(i)),e.pivot>1){let t=e.pivot*(1-.35*Math.max(0,r.zoom));C6.addScaledVector(w6,e.pivot).addScaledVector(T6,-t)}C6.y=Math.max(C6.y,e.floor),n.pos.copy(C6),y3(C6,w6.copy(C6).add(T6),n.quat),s*=1-(e.pivot>1?.18:.52)*r.zoom,n.focus=e.focus}n.fov=s,n.aperture=e.blur}joinPatrol(){let{x:e,z:t}=this.robot,n=1e9,r=2.4;if(t!==void 0)for(let i=1;i<330;i+=.25){v6(i,this.robotB);let a=(this.robotB.x-e)**2+(this.robotB.z-t)**2+(Math.cos(this.robotB.yaw-this.robot.yaw)<0?40:0);a<n&&(n=a,r=i)}v6(r,this.robotB),this.patrol0=this.clock-r,this.slip=n<16?{x:e-this.robotB.x,z:t-this.robotB.z}:{x:0,z:0}}live(e){let t=this.clock;if(this.life===`patrol`){let n=this.slip,r=Math.exp(-e*.8);v6(t-this.patrol0,this.robot),this.robot.x+=n.x*=r,this.robot.z+=n.z*=r,g6(50,this.memoryTo)}else if(this.life===`window`){this.windowT+=e;let t=64+nv(this.windowT-64,22.9),n=ev(Z((t-64)/2.2));m6(t,this.robot),g6(t,this.memoryTo),n<1&&this.windowT>86.9&&function(e,t,n,r){for(let i in t){let a=e[i],o=t[i];if(Array.isArray(o)){let e=r[i]||=[];for(let t=0;t<o.length;t++)e[t]=Q(a?.[t]??o[t],o[t],n)}else r[i]=typeof o==`number`&&typeof a==`number`?Q(a,o,n):o}return r}(m6(t+22.9,this.robotB),this.robot,n,this.robot)}else this.dawnT+=e,m6(Math.min(116,this.dawnT),this.robot),g6(110,this.memoryTo);if(this.life===`window`)Object.assign(this.memory,this.memoryTo);else{let t=1-Math.exp(-e*2.2),n=this.memory.t;for(let e in this.memoryTo)this.memory[e]=Q(this.memory[e]??this.memoryTo[e],this.memoryTo[e],t);this.memory.t=n}}recast(){let e=this.view.life;if(e===this.life)return;let t=this.flight?this.flight.u:1,n=(e,t)=>(C6.set(e,.6,t),!tb.containsPoint(C6)||C6.distanceTo(this.frame.pos)>70);tb.setFromProjectionMatrix(eb.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let r=e===`window`?Y.robotSpot:e===`dawn`?[.6,0,-66]:[1.5,0,-10];(t>=.6||t>.1&&n(this.robot.x,this.robot.z)&&n(r[0],r[2]))&&(e===`patrol`&&(this.patrol0=this.clock-2.4,this.slip={x:0,z:0}),e===`window`&&(this.windowT=64),e===`dawn`&&(this.dawnT=109),this.life=e,this.followYaw=void 0)}update(e){let t=this.frame;this.mode===`film`?this.updateFilm(e):this.mode===`director`?this.updateDirector(e):this.updateTitle(e);let n=e/(this.curtainTo<this.curtain?.9:1.8);if(this.curtain+=Z(this.curtainTo-this.curtain,-n,n),this.look.fade=ev(this.curtain)*(this.mode===`film`?$(0,3.2,this.t)*(1-$(121.8,125.6,this.t)):1),this.curtain===0&&this.next){let e=this.next;this.next=null,e()}let r=this.camera;r.position.copy(t.pos),r.quaternion.copy(t.quat),r.near=t.near,this.project(t.fov),r.updateMatrixWorld(),this.expose(e)}updateFilm(e){if(this.playing){let t=this.audio.scoreTime,n=t===null?0:t-this.audio.latency-this.t;if(this.t+=e,t!==null&&(this.t=Math.abs(n)>.35?t-this.audio.latency:this.t+n*Math.min(1,e*3)),this.clock=this.t,this.audio.follow(this.t),this.t>=y6-.05)return this.finish()}let t=this.t;if(E3(t,this.look),m6(t,this.robot),g6(t,this.memory),t6(t),this.stage(),function(e,t,n){let r=l3[_3(e)],i=g3(r.ease,Z((e-r.t[0])/(r.t[1]-r.t[0])));r.pos(i,d3,t),r.look(i,f3,t);let a=d3.distanceTo(f3),o=(r.sway||0)*Math.min(a,6)*.0032;return d3.x+=o*(cv(e*.31)+.25*cv(e*1.3+5)),d3.y+=o*.8*(cv(e*.27+9)+.2*cv(e*1.5+2)),f3.x+=o*1.3*cv(e*.43+21),f3.y+=o*cv(e*.38+33),n.pos.copy(d3),y3(d3,f3,n.quat),m3.setFromAxisAngle(p3.set(0,0,1),(r.sway||0)*.004*cv(e*.22+50)),n.quat.multiply(m3),n.fov=g3(r.fov,i),n.near=g3(r.near,i),n.focus=g3(r.focus,i,t,d3),n.aperture=g3(r.blur,i),n.shot=r,n.u=i,n.mirror=r.mirrorUntil===void 0?d3.y<60:i<r.mirrorUntil,n}(t,this.ctx,this.frame),this.frame.shot!==this.shot){let e=this.frame.shot,t=this.shot!==null;this.shot=e,this.stats.shots++,this.pipe.cutTo(t?e.cut===`dissolve`?e.len:0:this.dissolve||0),this.dissolve=0}Object.assign(this.look,{focus:this.frame.focus,aperture:this.frame.aperture,mirror:this.frame.mirror,sunAz:this.shot.sunAz}),this.zone(this.shot.shadow),this.flock(t);let n=T4(t);n!==this.ch&&(this.ch=n,this.emit(`chapter`,n))}updateDirector(e){this.clock+=e,t6(-1),this.live(e),this.stage(),this.wander(e),this.recast(),this.poseOf(this.view,e,this.dest);let t=this.frame,n=this.dest,r=this.from,i=this.flight,a=1;if(i){i.u=Math.min(1,i.u+e/i.len);let o=tv(i.u);a=o;let s=C6.set(r.pos.x*(r.pos.y<60?.25:.8),r.pos.y+i.lift,Q(r.pos.z,n.pos.z,.22)),c=w6.set(n.pos.x*(n.pos.y<60?.25:.8),n.pos.y+i.lift,Q(r.pos.z,n.pos.z,.78)),l=1-o;t.pos.set(0,0,0).addScaledVector(r.pos,l*l*l).addScaledVector(s,3*l*l*o).addScaledVector(c,3*l*o*o).addScaledVector(n.pos,o*o*o),t.quat.copy(r.quat).slerp(E6.copy(n.quat),o),t.fov=Q(r.fov,n.fov,o),t.focus=1/Q(1/r.focus,1/n.focus,o),t.aperture=Q(r.aperture,n.aperture,o)*(1-.7*Math.sin(Math.PI*o)*Z(i.d/20)),i.u>=1&&(this.flight=null,this.emit(`arrived`,this.viewIndex))}else t.pos.copy(n.pos),t.quat.copy(n.quat),t.fov=n.fov,t.focus=n.focus,t.aperture=n.aperture;T3(this.lookFrom,this.lookTo,a,this.look),this.look.sunAz=void 0,t.near=Q(.07,2,$(12,120,t.pos.y)),Object.assign(this.look,{focus:t.focus,aperture:t.aperture,mirror:t.pos.y<60}),this.zone(a>.5?this.view.shadow:this.look.sun[0]>.05?`avenue`:`none`),this.flock(this.view.at>100?103+nv(this.clock,26):0)}updateTitle(e){this.clock+=e;let t=this.clock,n=this.frame,r=1-Math.exp(-t/40),i=this.seen;E3(i?116:21,this.look),t6(-1),i?(m6(116,this.robot),g6(110,this.memory)):(v6(t+2.4,this.robot),g6(50,this.memory)),this.stage(),i?(n.pos.set(Q(-14,-6,r),Q(64,58,r),Q(70,46,r)),C6.set(4,92,-700)):(n.pos.set(Q(2.2,1.2,r),Q(6.4,4.8,r),Q(26,12,r)),C6.set(.2,11.5,-80)),n.pos.x+=.12*cv(t*.12),n.pos.y+=.08*cv(t*.1+4),y3(n.pos,C6,n.quat),n.fov=i?34:33,n.near=.15,n.focus=60,n.aperture=0,Object.assign(this.look,{focus:60,aperture:0,mirror:n.pos.y<60}),this.zone(i?`avenue`:`none`),this.flock(i?111+nv(t,26):0)}stage(){this.world.update({time:this.clock,robot:this.robot,memory:this.memory,px:this.pipe.height/1080}),this.ctx.head=this.world.robot.head}zone(e){let t=u3[e];this.lit=!!t,t&&(this.world.sunFocus.center.set(t[0],t[1],t[2]),this.world.sunFocus.radius=t[3])}flock(e){let t=this.world.birds.uniforms,n=t.uFlock.value;if(e<E4.birds-.6)n.w=0;else if(n.w=1,e<107){let r=(e-101.4)/5.6;n.x=Q(-62,34,r),n.y=Q(172,214,r),n.z=Q(-70,-235,r),t.uHeading.value=Math.atan2(-96,-165),t.uScale.value=1}else{let r=(e-107)/22;n.x=Q(-26,16,r),n.y=Q(26,62,r),n.z=Q(-120,-330,r),t.uHeading.value=Math.atan2(-42,-210),t.uScale.value=1.1}}expose(e){let{world:t,pipe:n,look:r,camera:i}=this,a=i.position.y,o=t.weather.uniforms,s=i.position.x<Y.faceX-.1&&a<3.6&&Math.abs(i.position.z-Y.z)<4.3&&i.position.x>-20;this.inside=s,r.aoRadius=Q(Q(.35,.9,$(.5,3,a)),5,$(20,180,a)),r.aoFade=Q(160,1400,$(10,180,a)),this.mode===`film`&&this.shot?.ev&&(r.exposure*=this.shot.ev),function(e,t,n){let r=e.sunElev*e6,i=e.sunAz??.006;e.sunDir=c0.uSunDir.value.set(Math.sin(i)*Math.cos(r),Math.sin(r),-Math.cos(i)*Math.cos(r)),c0.uSunColor.value.fromArray(e.sun),c0.uSkyZenith.value.fromArray(e.zenith),c0.uSkyHorizon.value.fromArray(e.horizon),c0.uGlowColor.value.fromArray(e.glow),c0.uFogColor.value.fromArray(e.fog),c0.uFogParams.value.fromArray(e.fogP),c0.uWet.value=e.wet,c0.uRain.value=e.rain,c0.uAmbient.value=e.ambient,c0.uTime.value=t;let a=cv(t*2.3)*.5+cv(t*9.7)*.5;return e.flicker=Z((cv(t*.9+40)>.32?cv(t*23)>-.1?.12:.9:1)*(.86+.2*a),.03,1.1),c0.uNeon.value.set(e.neon[0],e.neon[1]*e.flicker,e.neon[2],e.neon[3]),uy.uCloud.value.set(e.cloud[0],e.cloud[1],e.cloud[2],t*.02),uy.uSunDisc.value=e.sunDisc,e.sunLight=n,n.color.setRGB(...e.sun.map(t=>t/Math.max(...e.sun,1e-4))),n.intensity=Math.max(...e.sun),e}(r,this.clock,t.sun),this.lit||(t.sun.intensity=0,r.shafts=0),t.updateSun(r),t.sun.castShadow=this.lit&&t.sun.intensity>.05,o.uRes.value.set(n.width,n.height),o.uFocusD.value.set(r.focus,r.aperture),o.uDust.value=s||this.shot?.id===`sill`&&this.mode===`film`?1:0,o.uPollen.value=$(.3,.9,r.cloud[1])*(1-r.rain)*(1-$(20,60,a));let c=n.m.volume.uniforms,l=t.robot,u=this.robot.lamp??0;c.uVol.value.fromArray(r.vol),c.uVolRange.value.fromArray(r.volR),c.uLampPos.value.set(l.lampPos.x,l.lampPos.y,l.lampPos.z,u*2.2),c.uLampDir.value.copy(l.lampDir);let d=t.hologram.u.uSolid.value*(1-(this.memory.loss??0)*.8);c.uGlowPos.value.set(Y.family[0]+.5,1.3,Y.family[2],s?0:d*1.6+this.memory.lamp*.8),c.uGlowCol.value.set(1,.58,.27);let f=i.matrixWorld.elements,p=t.footfall;p&&this.audio.footstep(p,{x:i.position.x,y:a-.2,z:i.position.z,rx:f[0],rz:f[2]},p.k);let m=$(.35,1,r.cloud[1]);this.audio.mix({altitude:a,rain:r.rain*(this.mode===`film`?$(0,3,this.t):1),wind:Q(.8,.55,m)*(this.mode===`film`?1-$(122,127,this.t):1),neon:r.neon[1]*(1-m)*(r.flicker>.5?1:.25),holo:d,birds:m*(this.mode===`film`?1-$(121,126.5,this.t):1),city:1-.6*m,inside:s,time:this.clock},e)}project(e){let t=this.camera,n=this.aspect||2.39,r=Q(.6,1,$(.85,1.6,n)),i=Math.tan(e*Math.PI/360)*(2.39/n)**r;t.aspect=n,t.fov=Math.atan(i)*360/Math.PI,t.updateProjectionMatrix()}},rb=e=>document.querySelector(e),ib=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,ab=(e,t={},...n)=>{let r=Object.assign(document.createElement(e),t);return r.append(...n),r},ob=class{constructor(e,t){this.d=e,this.audio=t,this.body=document.body,this.last=performance.now(),this.touched=!1,this.build(),this.wire(),this.restore()}build(){this.segments=w4.map(e=>{let t=ab(`i`);return t.style.flex=String(e.end-e.start),t}),rb(`.segments`).append(...this.segments),this.chapterButtons=w4.map((e,t)=>{let n=ab(`button`,{type:`button`,onclick:()=>{this.menu(!1),this.d.chapter(t)}},ab(`span`,{textContent:e.title}),ab(`time`,{textContent:ib(e.start)}));return rb(`#chapter-list`).append(ab(`li`,{},n)),n}),this.viewButtons=b3.map((e,t)=>{let n=ab(`button`,{type:`button`,textContent:e.title,title:`Key ${t+1}`,onclick:()=>this.d.visit(t)});return rb(`#views`).append(ab(`li`,{},n)),n})}wire(){let{d:e}=this,t=(e,t)=>rb(e).addEventListener(`click`,t);t(`#play-film`,()=>e.play(0)),t(`#replay`,()=>e.play(0)),t(`#open-director`,()=>e.visit(0)),t(`#explore-after`,()=>e.visit(5)),t(`#toggle`,()=>e.toggle()),t(`#director`,()=>e.visit(this.nearestView())),t(`#return`,()=>e.play()),t(`#reset`,()=>e.resetView()),t(`#chapters`,()=>this.menu()),t(`#mute`,()=>this.mute()),t(`#desk-mute`,()=>this.mute()),t(`#sound`,()=>{this.audio.start(),this.mute()}),t(`#fullscreen`,()=>this.fullscreen()),rb(`#volume`).addEventListener(`input`,e=>{let t=e.target.value/100;this.audio.setVolume(t),this.audio.setMuted(t===0),this.paint()}),e.addEventListener(`mode`,e=>{this.body.dataset.mode=e.detail,this.body.classList.remove(`leaving`),this.menu(!1),this.wake(),e.detail===`director`&&this.hint(matchMedia(`(pointer: coarse)`).matches?`Drag to look around, pinch to move closer`:`Drag to look around, scroll to move closer, W A S D to wander`)}),e.addEventListener(`leaving`,()=>this.body.classList.add(`leaving`)),e.addEventListener(`view`,e=>this.viewButtons.forEach((t,n)=>{t.toggleAttribute(`aria-current`,n===e.detail),n===e.detail&&t.scrollIntoView({inline:`center`,block:`nearest`,behavior:`smooth`})}));for(let t of[`play`,`pause`,`end`,`mode`])e.addEventListener(t,()=>{this.body.classList.toggle(`playing`,e.playing),rb(`#toggle`).setAttribute(`aria-label`,e.playing?`Pause`:`Play`)});let n=rb(`#timeline`),r=e=>{let t=n.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-t.left)/t.width))*120},i=e=>{let t=n.querySelector(`.tip`),r=n.clientWidth;t.textContent=`${w4[T4(e)].title}, ${ib(e)}`;let i=t.offsetWidth/2;t.style.left=`${Math.min(r-i,Math.max(i,e/120*r))}px`};n.addEventListener(`pointerdown`,t=>{n.setPointerCapture(t.pointerId),n.classList.add(`scrubbing`),this.scrub=r(t),this.held=e.playing,e.playing&&e.pause(),e.seek(this.scrub),i(this.scrub)}),n.addEventListener(`pointermove`,t=>{let n=r(t);i(n),this.scrub!==void 0&&Math.abs(n-this.scrub)>.12&&(this.scrub=n,e.seek(n))});let a=()=>{this.scrub!==void 0&&(this.scrub=void 0,n.classList.remove(`scrubbing`),this.held&&e.play())};n.addEventListener(`pointerup`,a),n.addEventListener(`pointercancel`,a),n.addEventListener(`keydown`,t=>{let n={ArrowRight:5,ArrowLeft:-5,PageUp:15,PageDown:-15}[t.key];n?(t.preventDefault(),t.stopPropagation(),e.seek(e.t+n)):t.key===`Home`&&e.seek(0)});let o=rb(`#stage`),s=new Map,c=0;o.addEventListener(`pointerdown`,t=>{this.menu(!1),e.mode===`director`&&(o.setPointerCapture(t.pointerId),s.set(t.pointerId,[t.clientX,t.clientY]),o.classList.add(`dragging`),this.touched=!0)}),o.addEventListener(`pointermove`,t=>{let n=s.get(t.pointerId);if(!n)return;let r=t.clientX-n[0],i=t.clientY-n[1];if(n[0]=t.clientX,n[1]=t.clientY,s.size===2){let[t,n]=[...s.values()],r=Math.hypot(t[0]-n[0],t[1]-n[1]);c&&e.zoom((r-c)/260),c=r;return}let a=2.1/Math.max(innerWidth,700);e.turn(-r*a,i*a)});let l=e=>{s.delete(e.pointerId),c=0,s.size||o.classList.remove(`dragging`)};o.addEventListener(`pointerup`,l),o.addEventListener(`pointercancel`,l),o.addEventListener(`wheel`,t=>{e.mode===`director`&&(t.preventDefault(),e.zoom(-Math.sign(t.deltaY)*Math.min(.12,Math.abs(t.deltaY)/900)))},{passive:!1}),o.addEventListener(`dblclick`,()=>{e.mode===`film`&&this.fullscreen()}),o.addEventListener(`click`,()=>{e.mode===`film`&&matchMedia(`(pointer: fine)`).matches&&e.toggle()});for(let e of[`pointermove`,`pointerdown`,`keydown`])addEventListener(e,()=>this.wake(),{passive:!0});addEventListener(`keydown`,e=>this.key(e)),addEventListener(`keyup`,t=>e.keys.delete(t.code)),addEventListener(`blur`,()=>e.keys.clear())}key(e){if(e.ctrlKey||e.metaKey||e.altKey||this.body.classList.contains(`loading`))return;let{d:t}=this,n=e.target.matches?.(`input`),r=e.code;if(r===`Escape`){if(!rb(`#chapter-list`).hidden)return this.menu(!1);if(t.mode===`director`)return t.play()}if(!(n&&r.startsWith(`Arrow`))){if(r===`Space`){if(e.target.closest?.(`button`))return;e.preventDefault(),t.mode===`film`?t.toggle():t.play(t.mode===`director`?void 0:0)}else{if(r===`KeyM`)return this.mute();if(r===`KeyF`)return this.fullscreen();t.mode===`film`?r===`ArrowRight`?t.seek(t.t+5):r===`ArrowLeft`?t.seek(t.t-5):/^Digit[1-7]$/.test(r)?t.chapter(r[5]-1):r===`KeyD`&&t.visit(this.nearestView()):t.mode===`director`&&(/^Digit[1-6]$/.test(r)?t.visit(r[5]-1):r===`KeyR`?t.resetView():/^Key[WASDQE]$/.test(r)&&(t.keys.add(r),this.touched=!0))}}}nearestView(){let e=this.d.t;return e<16?0:e<32?1:e<57?2:e<91?3:e<100?4:5}menu(e=rb(`#chapter-list`).hidden){rb(`#chapter-list`).hidden=!e,rb(`#chapters`).setAttribute(`aria-expanded`,String(e))}mute(e=!this.audio.muted){this.audio.setMuted(e),!e&&this.audio.volume===0&&this.audio.setVolume(.6),this.paint()}fullscreen(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}paint(){let{muted:e,volume:t}=this.audio,n=rb(`#volume`);n.value=String(Math.round(t*100)),n.style.setProperty(`--v`,`${t*100}%`),this.body.classList.toggle(`muted`,e);for(let t of[`#mute`,`#desk-mute`])rb(t).setAttribute(`aria-label`,e?`Unmute`:`Mute`);rb(`#sound`).setAttribute(`aria-pressed`,String(!e)),rb(`.sound-label`).textContent=e?`Sound off`:`Sound on`;try{localStorage.setItem(`last-light`,JSON.stringify({muted:e,volume:t}))}catch{}}restore(){try{let e=JSON.parse(localStorage.getItem(`last-light`));e&&(this.audio.setVolume(e.volume??.85),this.audio.setMuted(!!e.muted))}catch{}this.paint()}hint(e){rb(`#hint`).textContent=e,this.body.classList.add(`hinting`),clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>this.body.classList.remove(`hinting`),7e3)}progress(e){let t=rb(`.loading-line`);t.firstElementChild.style.transform=`scaleX(${e})`,t.setAttribute(`aria-valuenow`,String(Math.round(e*100)))}ready(){this.body.classList.remove(`loading`),rb(`#play-film`).disabled=rb(`#open-director`).disabled=!1}fault(e){let t=rb(`#fault`);t.hidden=!1,t.querySelector(`p`).textContent=e,t.querySelector(`button`).onclick=()=>location.reload()}wake(){this.last=performance.now(),this.body.classList.remove(`idle`)}tick(e){let{d:t}=this;if(rb(`#chapter-list`).hidden&&this.scrub===void 0&&(t.mode!==`film`||t.playing)&&t.mode!==`title`&&t.mode!==`end`&&e-this.last>(t.mode===`director`?5200:2600)&&this.body.classList.add(`idle`),this.body.classList.toggle(`carded`,t.mode===`film`&&t.t>121.6&&t.t<126.2),t.mode!==`film`)return;let n=Math.min(120,t.t),r=Math.floor(n);r!==this.sec&&(this.sec=r,rb(`#time`).textContent=ib(r),rb(`#timeline`).setAttribute(`aria-valuenow`,String(r)),rb(`#timeline`).setAttribute(`aria-valuetext`,`${ib(r)}, ${w4[T4(n)].title}`)),w4.forEach((e,t)=>{let r=Math.min(1,Math.max(0,(n-e.start)/(e.end-e.start))).toFixed(3);this.segments[t].k!==r&&(this.segments[t].k=r,this.segments[t].style.setProperty(`--k`,r))});let i=T4(n);i!==this.ch&&(this.ch=i,rb(`#chapters span`).textContent=w4[i].title,this.chapterButtons.forEach((e,t)=>e.toggleAttribute(`aria-current`,t===i)))}},sb=document.querySelector(`#picture`),cb=document.documentElement,lb=document.body,ub=new URLSearchParams(location.search);{let e=`lights_fragment_begin`;q[e].includes(`directLight.visible ) RE_Direct(`)||(q[e]=q[e].replaceAll(`RE_Direct( directLight,`,`if ( directLight.visible ) RE_Direct( directLight,`))}var db=null;try{db=new u1({canvas:sb,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1})}catch(e){console.error(e)}var fb=new i3;db?async function(){db.autoClear=!1,db.setClearColor(0,1),db.info.autoReset=!1,db.shadowMap.enabled=!0,db.shadowMap.autoUpdate=!1;let e=new C4(db),t=new Sv(db,e.scene,e.overlay);e.lens=t.lens;let n=new nb({world:e,pipe:t,audio:fb}),r=new ob(n,fb),i=new Ev(db,t,()=>s());Object.assign(window,{film:{director:n,world:e,pipe:t,audio:fb,ui:r,governor:i,renderer:db}});let a=!1,o=0;function s(){let e=innerWidth,r=innerHeight,o=e/r,s=o>=1.55?2.39:o>=1?1.85:Math.max(o,.8),c=Math.min(r,e/s),l=Math.min(e,c*s);cb.style.setProperty(`--bar`,`${Math.max(0,(r-c)/2)}px`);let u=a?l:e,d=a?c:r,f=Math.min(devicePixelRatio||1,2),p=f*Math.sqrt(Math.min(1,34e5/(u*d*f*f)))*i.scale;sb.style.width=`${u}px`,sb.style.height=`${d}px`,n.aspect=u/d;let m=Math.max(2,Math.round(u*p/2)*2),h=Math.max(2,Math.round(d*p/2)*2);(sb.width!==m||sb.height!==h)&&db.setDrawingBufferSize(m,h,1),t.setSize(m,h)}n.addEventListener(`mode`,function(){let e=n.mode===`film`;clearTimeout(o),lb.classList.toggle(`wide`,e),e?n.curtain===0?(a=!0,s()):o=setTimeout(()=>{a=!0,s()},1e3):(a=!1,s())}),addEventListener(`resize`,()=>{s(),l=0}),sb.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),c=!0,n.pause(),r.fault(`The graphics driver stopped responding, so the picture was lost.`)});let c=!1,l=0,u=fb.load();await Promise.race([Promise.all([document.fonts.load(`600 100px "Instrument Sans Variable"`),document.fonts.load(`400 40px Marcellus`)]),new Promise(e=>setTimeout(e,2500))]).catch(()=>{}),await e.build(e=>r.progress(e*.62)),s(),await async function(){let i=n,a=[6,26,45,66.5,72,83,94,103,106,109,118];i.mode=`film`,i.playing=!1;for(let e=0;e<a.length;e++)i.t=i.clock=a[e],i.shot=null,i.update(0),t.render(i.camera,i.look,0),db.getContext().finish(),r.progress(.62+.36*((e+1)/a.length)),await new Promise(e=>setTimeout(e,0));i.mode=`title`,i.t=i.clock=0,i.shot=null,i.curtain=0,i.ch=void 0,i.frame.shot=null,i.stats.shots=0,e.steps=null,t.cutTo(0)}(),await u,r.progress(1),r.ready(),lb.classList.add(`lit`);let d=performance.now(),f=0;function p(e){if(c)return;requestAnimationFrame(p);let a=Math.min(.25,Math.max(0,(e-d)/1e3));if(d=e,r.tick(e),l=n.mode===`film`&&!n.playing&&!n.next?l+1:0,n.t!==n._seen&&(n._seen=n.t,l=Math.min(l,1)),l>40)return;db.info.reset(),n.update(a),i.begin(),t.render(n.camera,n.look,a),i.end();let o=n.stats.shots!==f;f=n.stats.shots,i.tick(a,o||n.mode===`title`||n.mode===`end`)}ub.has(`hold`)||requestAnimationFrame(e=>{d=e,p(e)}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(fb.ctx?.suspend(),n.away=n.playing,n.playing&&=!1):(fb.ctx?.resume(),n.away&&=(n.playing=!0,!1),d=performance.now())}),addEventListener(`pagehide`,e=>{e.persisted||(t.dispose(),fb.ctx?.close(),db.dispose())})}():new ob(Object.assign(new EventTarget,{mode:`title`,keys:new Set}),fb).fault(`This film is drawn live and needs WebGL 2. Try a recent version of Chrome, Edge, Firefox or Safari with hardware acceleration switched on.`);
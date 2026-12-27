(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var So=`attached`,cl=1e3,yl=1001,gu=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,O=1029,k=1030,A=1031,te=1033,j=33776,M=33777,ne=33778,re=33779,N=35840,P=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,F=2303,ut=2400,dt=2401,ft=2402,I=3200,pt=`srgb`,mt=`srgb-linear`,L=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function rn(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ln.copy(this).projectOnVector(e),this.sub(ln)}reflect(e){return this.sub(ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ln=new V,un=new cn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new H,fn=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:mt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?L:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[mt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=yt(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new V,wn=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=yl,i=yl,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=nn(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cl:e.x-=Math.floor(e.x);break;case yl:e.x=e.x<0?0:1;break;case gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case cl:e.y-=Math.floor(e.y);break;case yl:e.y=e.y<0?0:1;break;case gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rn(this.x,e.x,t.x),this.y=rn(this.y,e.y,t.y),this.z=rn(this.z,e.z,t.z),this.w=rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rn(this.x,e,t),this.y=rn(this.y,e,t),this.z=rn(this.z,e,t),this.w=rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=yl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=yl,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),i=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ar,e,or)}lookAt(e,t,n){let r=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),sr.crossVectors(n,lr),sr.lengthSq()===0&&(Math.abs(n.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),sr.crossVectors(n,lr)),sr.normalize(),cr.crossVectors(lr,sr),r[0]=sr.x,r[4]=cr.x,r[8]=lr.x,r[1]=sr.y,r[5]=cr.y,r[9]=lr.y,r[2]=sr.z,r[6]=cr.z,r[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*ne,i[12]=a*w+o*ee+s*te+c*re,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*ne,i[13]=l*w+u*ee+d*te+f*re,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*ne,i[14]=p*w+m*ee+h*te+g*re,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*ne,i[15]=_*w+v*ee+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),s=rr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ir.copy(this);let c=1/a,l=1/o,u=1/s;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=l,ir.elements[5]*=l,ir.elements[6]*=l,ir.elements[8]*=u,ir.elements[9]*=u,ir.elements[10]*=u,t.setFromRotationMatrix(ir),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new V,ir=new U,ar=new V(0,0,0),or=new V(1,1,1),sr=new V,cr=new V,lr=new V,ur=new U,dr=new cn,fr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ur.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ur,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dr.setFromEuler(this),this.setFromQuaternion(dr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER=`XYZ`;var pr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mr=0,hr=new V,gr=new cn,_r=new U,vr=new V,yr=new V,br=new V,xr=new cn,Sr=new V(1,0,0),Cr=new V(0,1,0),wr=new V(0,0,1),Tr={type:`added`},Er={type:`removed`},ei={type:`childadded`,child:null},ti={type:`childremoved`,child:null},ni=!0,ri=!0,ii=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new fr,r=new cn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=ni,this.matrixWorldAutoUpdate=ri,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Sr,e)}rotateY(e){return this.rotateOnAxis(Cr,e)}rotateZ(e){return this.rotateOnAxis(wr,e)}translateOnAxis(e,t){return hr.copy(e).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sr,e)}translateY(e){return this.translateOnAxis(Cr,e)}translateZ(e){return this.translateOnAxis(wr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vr.copy(e):vr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(yr,vr,this.up):_r.lookAt(vr,yr,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(_r),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,br),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,xr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ni=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ri}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ri=e}};ii.DEFAULT_UP=new V(0,1,0);var ai=class extends ii{constructor(){super(),this.isGroup=!0,this.type=`Group`}},oi={type:`move`},si=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ci={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},li={h:0,s:0,l:0},ui={h:0,s:0,l:0};function di(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=di(i,r,e+1/3),this.g=di(i,r,e),this.b=di(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=ci[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return mn.workingToColorSpace(fi.copy(this),e),Math.round(rn(fi.r*255,0,255))*65536+Math.round(rn(fi.g*255,0,255))*256+Math.round(rn(fi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(fi.copy(this),t);let n=fi.r,r=fi.g,i=fi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(fi.copy(this),t),e.r=fi.r,e.g=fi.g,e.b=fi.b,e}getStyle(e=pt){mn.workingToColorSpace(fi.copy(this),e);let t=fi.r,n=fi.g,r=fi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ui),li.s===0&&(li.h=ui.h),ui.s===0&&(ui.h=li.h);let n=an(li.h,ui.h,t),r=an(li.s,ui.s,t),i=an(li.l,ui.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new W;W.NAMES=ci;var pi=class extends ii{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fr,this.environmentIntensity=1,this.environmentRotation=new fr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new V,hi=new V,gi=new V,_i=new V,vi=new V,yi=new V,bi=new V,xi=new V,Si=new V,Ci=new V,wi=new Tn,Ti=new Tn,Ei=new Tn,ea=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mi.subVectors(e,t),r.cross(mi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){mi.subVectors(r,t),hi.subVectors(n,t),gi.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(hi),s=mi.dot(gi),c=hi.dot(hi),l=hi.dot(gi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)!==null&&_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,_i)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,_i.x),s.addScaledVector(a,_i.y),s.addScaledVector(o,_i.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return wi.setScalar(0),Ti.setScalar(0),Ei.setScalar(0),wi.fromBufferAttribute(e,t),Ti.fromBufferAttribute(e,n),Ei.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wi,i.x),a.addScaledVector(Ti,i.y),a.addScaledVector(Ei,i.z),a}static isFrontFacing(e,t,n,r){return mi.subVectors(n,t),hi.subVectors(e,t),mi.cross(hi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),mi.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;vi.subVectors(r,n),yi.subVectors(i,n),xi.subVectors(e,n);let s=vi.dot(xi),c=yi.dot(xi);if(s<=0&&c<=0)return t.copy(n);Si.subVectors(e,r);let l=vi.dot(Si),u=yi.dot(Si);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(vi,a);Ci.subVectors(e,i);let f=vi.dot(Ci),p=yi.dot(Ci);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return bi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(bi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(vi,a).addScaledVector(yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ta=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ra.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ra.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ra.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ra):ra.fromBufferAttribute(r,t),ra.applyMatrix4(e.matrixWorld),this.expandByPoint(ra);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ra),ra.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(da),fa.subVectors(this.max,da),aa.subVectors(e.a,da),oa.subVectors(e.b,da),sa.subVectors(e.c,da),!ga(ha,aa,oa,sa,fa)))return!1;ca.subVectors(oa,aa),la.subVectors(sa,oa),ua.subVectors(aa,sa);let t=[0,-ca.z,ca.y,0,-la.z,la.y,0,-ua.z,ua.y,ca.z,0,-ca.x,la.z,0,-la.x,ua.z,0,-ua.x,-ca.y,ca.x,0,-la.y,la.x,0,-ua.y,ua.x,0];return ga(t,aa,oa,sa,fa)?(pa.crossVectors(ca,la),t=[pa.x,pa.y,pa.z],ga(t,aa,oa,sa,fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ra).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ra).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(na[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),na[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),na[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),na[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),na[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),na[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),na[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),na[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(na)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},na=[new V,new V,new V,new V,new V,new V,new V,new V],ra=new V,ia=new ta,aa=new V,oa=new V,sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=[1,0,0,0,1,0,0,0,1];function ga(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ma.fromArray(e,a);let o=i.x*Math.abs(ma.x)+i.y*Math.abs(ma.y)+i.z*Math.abs(ma.z),s=t.dot(ma),c=n.dot(ma),l=r.dot(ma);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _a=new V,va=new B,ya=0,ba=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ya++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix4(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyNormalMatrix(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.transformDirection(e),this.setXYZ(t,_a.x,_a.y,_a.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},xa=class extends ba{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sa=class extends ba{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ca=class extends ba{constructor(e,t,n){super(new Float32Array(e),t,n)}},wa=new ta,Ta=new V,Ea=new V,eo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ta,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Ea)),this.expandByPoint(Ta.copy(e.center).sub(Ea)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=0,no=new U,ro=new ii,io=new V,ao=new ta,oo=new ta,so=new V,co=new V,lo=new V,uo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Sa:xa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return no.makeRotationFromQuaternion(e),this.applyMatrix4(no),this}rotateX(e){return no.makeRotationX(e),this.applyMatrix4(no),this}rotateY(e){return no.makeRotationY(e),this.applyMatrix4(no),this}rotateZ(e){return no.makeRotationZ(e),this.applyMatrix4(no),this}translate(e,t,n){return no.makeTranslation(e,t,n),this.applyMatrix4(no),this}scale(e,t,n){return no.makeScale(e,t,n),this.applyMatrix4(no),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ca(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ta);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,ao.min),lo.addVectors(this.boundingBox.max,ao.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ao.min),this.boundingBox.expandByPoint(ao.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(ao.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(ao.min,oo.min),lo.addVectors(ao.max,oo.max),ao.expandByPoint(co),ao.expandByPoint(lo)):(ao.expandByPoint(oo.min),ao.expandByPoint(oo.max))}ao.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)so.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(so));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)so.fromBufferAttribute(a,t),o&&(io.fromBufferAttribute(e,t),so.add(io)),r=Math.max(r,n.distanceToSquared(so))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ba(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ba(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)so.fromBufferAttribute(e,t),so.normalize(),e.setXYZ(t,so.x,so.y,so.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ba(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=new V,po=new V,mo=new H,ho=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fo.subVectors(n,t).cross(po.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mo.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},go=0,_o=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ho().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vo=new V,yo=new V,bo=new V,xo=new V,e=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vo.copy(this.origin).addScaledVector(this.direction,t),vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(yo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),s=-xo.dot(bo),c=xo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vo.subVectors(e.center,this.origin);let n=vo.dot(this.direction),r=vo.dot(vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,N=T-M*D,P=E-ne*D,ie=ee-M*k,ae=O-ne*k,oe=A-M*j,se=te-ne*j,ce=oe*ae-se*ie,le=N*se-P*oe,ue=ie*P-ae*N;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*k+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=new U,To=new e,Eo=new eo,es=new V,ts=new V,ns=new V,rs=new V,is=new V,as=new V,os=new V,ss=new B,cs=new B,ls=new B,us=new Tn,ds=new Tn,fs=new V,ps=new V,ms=class extends ii{constructor(e=new uo,t=new Co){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ds.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(us.fromBufferAttribute(a[e],t),o?ds.addScaledVector(us,r):ds.addScaledVector(us.sub(n),r))}n.add(ds)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),To.copy(e.ray).recast(e.near),Eo.containsPoint(To.origin)===!1&&(To.intersectSphere(Eo,es)===null||To.origin.distanceToSquared(es)>(e.far-e.near)**2)||(wo.copy(i).invert(),To.copy(e.ray).applyMatrix4(wo),(n.boundingBox===null||To.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ts),e.getVertexAttribute(`position`,c,ns),e.getVertexAttribute(`position`,l,rs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ps.copy(s),ps.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ps);return c<n.near||c>n.far?null:{distance:c,point:ps.clone(),object:e}}(e,t,n,r,ts,ns,rs,fs);if(u){let t=new V;ea.getBarycoord(fs,ts,ns,rs,t),i&&(e.getVertexAttribute(`uv`,s,ss),e.getVertexAttribute(`uv`,c,cs),e.getVertexAttribute(`uv`,l,ls),u.uv=new B().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ss),e.getVertexAttribute(`uv1`,c,cs),e.getVertexAttribute(`uv1`,l,ls),u.uv1=new B().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),o&&(e.getVertexAttribute(`normal`,s,is),e.getVertexAttribute(`normal`,c,as),e.getVertexAttribute(`normal`,l,os),u.normal=new V().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ea.getNormal(ts,ns,rs,n.normal),u.face=n,u.barycoord=t}return u}var gs=new Tn,_s=new Tn,vs=new Tn,ys=new Tn,bs=new Tn,xs=new V,Ss=new eo,Cs=new U,ws=new e,Ts=class extends ms{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=So,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ta),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xs),this.boundingBox.expandByPoint(xs)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new eo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xs),this.boundingSphere.expandByPoint(xs)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(r),e.ray.intersectsSphere(Ss)!==!1&&(Cs.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Cs),this.boundingBox===null||ws.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ws))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(bs.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,bs),n.x=bs.x,n.y=bs.y,n.z=bs.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Tn,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_s.fromBufferAttribute(r.attributes.skinIndex,e),vs.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gs.copy(t),t.set(0,0,0,0)):(gs.set(t.x,t.y,t.z,1),t.set(0,0,0)),gs.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vs.getComponent(e);if(r!==0){let i=_s.getComponent(e);ys.copy(gs).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ys,r)}}return t.isVector4&&(t.w=gs.w),t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends ii{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ec=class extends wn{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tc=new U,nc=new U,rc=class e{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:nc;tc.multiplyMatrices(i,t[r]),tc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ec(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new Es),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ic=class extends ba{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ac=new U,oc=new U,sc=[],cc=new ta,lc=new U,uc=new ms,dc=new eo,fc=class extends ms{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,lc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ta),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),cc.copy(e.boundingBox).applyMatrix4(ac),this.boundingBox.union(cc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ac),dc.copy(e.boundingSphere).applyMatrix4(ac),this.boundingSphere.union(dc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(uc.geometry=this.geometry,uc.material=this.material,uc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(n),e.ray.intersectsSphere(dc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ac),oc.multiplyMatrices(n,ac),uc.matrixWorld=oc,uc.raycast(e,sc);for(let e=0,n=sc.length;e<n;e++){let n=sc[e];n.instanceId=i,n.object=this,t.push(n)}sc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,ee,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pc=new eo,mc=new B(.5,.5),hc=new V,gc=class{constructor(e=new ho,t=new ho,n=new ho,r=new ho,i=new ho,a=new ho){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pc)}intersectsSprite(e){return pc.center.set(0,0,0),pc.radius=.7071067811865476+mc.distanceTo(e.center),pc.applyMatrix4(e.matrixWorld),this.intersectsSphere(pc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hc.x=r.normal.x>0?e.max.x:e.min.x,hc.y=r.normal.y>0?e.max.y:e.min.y,hc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_c=new U,vc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gc),n[e].setFromProjectionMatrix(_c,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yc=class extends _o{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new W(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bc=new U,xc=new e,Sc=new eo,Cc=new V,wc=class extends ii{constructor(e=new uo,t=new yc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=i,e.ray.intersectsSphere(Sc)===!1)return;bc.copy(r).invert(),xc.copy(e.ray).applyMatrix4(bc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Cc.fromBufferAttribute(l,n),Tc(Cc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Cc.fromBufferAttribute(l,a),Tc(Cc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Tc(e,t,n,r,i,a,o){let s=xc.distanceSqToPoint(e);if(s<n){let n=new V;xc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ec=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},el=class extends wn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tl=class extends wn{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends tl{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rl=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},il=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ca(c,3)),this.setAttribute(`normal`,new Ca(l,3)),this.setAttribute(`uv`,new Ca(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},al=class e extends uo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ca(a,3)),this.setAttribute(`normal`,new Ca(o,3)),this.setAttribute(`uv`,new Ca(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ol=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ca(u,3)),this.setAttribute(`normal`,new Ca(d,3)),this.setAttribute(`uv`,new Ca(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new B:new V);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],i=[],a=[],o=new V,s=new U;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new V)}i[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(rn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(rn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function t(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ll=new V,ul=new V,dl=new t,fl=new t,pl=new t,ml=class extends sl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ul.subVectors(n[0],n[1]).add(n[0]),s=ul);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ll.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ll),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),dl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),fl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),pl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(dl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),fl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),pl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(dl.calc(o),fl.calc(o),pl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},hl=class e extends uo{constructor(e=[new B(0,-.5),new B(.5,0),new B(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new V,d=new B,f=new V,p=new V,m=new V,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Ca(a,3)),this.setAttribute(`uv`,new Ca(o,2)),this.setAttribute(`normal`,new Ca(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},gl=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_l=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ca(p,3)),this.setAttribute(`normal`,new Ca(m,3)),this.setAttribute(`uv`,new Ca(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function vl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(bl(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(bl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function n(e){let t={};for(let n=0;n<e.length;n++){let r=vl(e[n]);for(let e in r)t[e]=r[e]}return t}function bl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var Sl={clone:vl,merge:n},Cl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tl=class extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cl,this.fragmentShader=wl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},El=class extends Tl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},eu=class extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tu=class extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=I,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ru(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function iu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var au=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ou=class extends au{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},su=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lu=class extends au{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fu(n,t,g,y,r);i[p]=uu(x,o,_,b,m)}return i}};function uu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function du(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=du(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ru(t,this.TimeBufferType),this.values=ru(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ru(e.times,Array),values:ru(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),iu(e.settings)&&(n.settings={inTangents:ru(e.settings.inTangents,Array),outTangents:ru(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case F:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;iu(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;iu(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,iu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pu.prototype.ValueTypeName=``,pu.prototype.TimeBufferType=Float32Array,pu.prototype.ValueBufferType=Float32Array,pu.prototype.DefaultInterpolation=ct;var r=class extends pu{constructor(e,t,n){super(e,t,n)}};r.prototype.ValueTypeName=`bool`,r.prototype.ValueBufferType=Array,r.prototype.DefaultInterpolation=st,r.prototype.InterpolantFactoryMethodLinear=void 0,r.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};_u.prototype.ValueTypeName=`color`;var vu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};vu.prototype.ValueTypeName=`number`;var yu=class extends au{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},bu=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yu(this.times,this.values,this.getValueSize(),e)}};bu.prototype.ValueTypeName=`quaternion`,bu.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends pu{constructor(e,t,n){super(e,t,n)}};xu.prototype.ValueTypeName=`string`,xu.prototype.ValueBufferType=Array,xu.prototype.DefaultInterpolation=st,xu.prototype.InterpolantFactoryMethodLinear=void 0,xu.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends pu{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`vector`;var Cu=class extends ii{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wu=new U,Tu=new V,Eu=new V,ed=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gc,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},td=new V,nd=new cn,rd=new V,id=class extends ii{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(td,nd,rd),rd.x===1&&rd.y===1&&rd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(td,nd,rd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(td,nd,rd),rd.x===1&&rd.y===1&&rd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(td,nd,rd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ad=new V,od=new B,sd=new B,cd=class extends id{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ad.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ad.x,ad.y).multiplyScalar(-e/ad.z),ad.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ad.x,ad.y).multiplyScalar(-e/ad.z)}getViewSize(e,t){return this.getViewBounds(e,od,sd),t.subVectors(sd,od)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ld=class extends ed{constructor(){super(new cd(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ud=class extends Cu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ld}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},dd=class extends id{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fd=class extends ed{constructor(){super(new dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pd=class extends Cu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},md=class extends uo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},hd=-90,gd=1,_d=class extends ii{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cd(hd,gd,e,t);r.layers=this.layers,this.add(r);let i=new cd(hd,gd,e,t);i.layers=this.layers,this.add(i);let a=new cd(hd,gd,e,t);a.layers=this.layers,this.add(a);let o=new cd(hd,gd,e,t);o.layers=this.layers,this.add(o);let s=new cd(hd,gd,e,t);s.layers=this.layers,this.add(s);let c=new cd(hd,gd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vd=class extends cd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yd=RegExp(`[\\[\\]\\.:\\/]`,`g`),bd=`[^\\[\\]\\.:\\/]`,xd=`((?:WC+[\\/:])*)`.replace(`WC`,bd),Sd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bd),Cd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bd),wd=RegExp(`^`+xd+`([^\\[\\]:\\/]+)?`+Sd+Cd+`$`),Td=[`material`,`materials`,`bones`,`map`],Ed=[`__proto__`,`constructor`,`prototype`],ef=class{constructor(e,t,n){let r=n||tf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yd,``)}static parseTrackName(e){let t=wd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Td.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ed.includes(r)||Ed.includes(n.objectIndex)||Ed.includes(i)||Ed.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function nf(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case ee:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case te:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ne:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}tf.Composite=ef,tf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tf.prototype.GetterByBindingType=[tf.prototype._getValue_direct,tf.prototype._getValue_array,tf.prototype._getValue_arrayElement,tf.prototype._getValue_toArray],tf.prototype.SetterByBindingTypeAndVersioning=[[tf.prototype._setValue_direct,tf.prototype._setValue_direct_setNeedsUpdate,tf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_array,tf.prototype._setValue_array_setNeedsUpdate,tf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_arrayElement,tf.prototype._setValue_arrayElement_setNeedsUpdate,tf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tf.prototype._setValue_fromArray,tf.prototype._setValue_fromArray_setNeedsUpdate,tf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function rf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function af(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var of={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},sf=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new il(5,5,5),i=new Tl({name:`CubemapFromEquirect`,uniforms:vl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ms(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new _d(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},cf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _d(1,10,null),this._boxMesh=new ms(new il(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lf(e,t,n){return new sf(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:mt,depthBuffer:n})}function uf(e,t,n){return new Tl({name:e,uniforms:t,vertexShader:of.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function df(e){return uf(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ff(e){return uf(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pf=256,mf=256,hf=512,gf=class{constructor(e){this._cubeMapGenerator=new cf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),pf),o=Math.min(2*a,mf),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lf(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uf(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),mf),hf);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},G={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},_f={basic:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:of.meshbasic_vert,fragmentShader:of.meshbasic_frag},lambert:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:of.meshlambert_vert,fragmentShader:of.meshlambert_frag},phong:{uniforms:n([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:of.meshphong_vert,fragmentShader:of.meshphong_frag},standard:{uniforms:n([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:of.meshphysical_vert,fragmentShader:of.meshphysical_frag},toon:{uniforms:n([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new W(0)}}]),vertexShader:of.meshtoon_vert,fragmentShader:of.meshtoon_frag},matcap:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:of.meshmatcap_vert,fragmentShader:of.meshmatcap_frag},points:{uniforms:n([G.points,G.fog]),vertexShader:of.points_vert,fragmentShader:of.points_frag},dashed:{uniforms:n([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:of.linedashed_vert,fragmentShader:of.linedashed_frag},depth:{uniforms:n([G.common,G.displacementmap]),vertexShader:of.depth_vert,fragmentShader:of.depth_frag},normal:{uniforms:n([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:of.meshnormal_vert,fragmentShader:of.meshnormal_frag},sprite:{uniforms:n([G.sprite,G.fog]),vertexShader:of.sprite_vert,fragmentShader:of.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:of.background_vert,fragmentShader:of.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:of.backgroundCube_vert,fragmentShader:of.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:of.cube_vert,fragmentShader:of.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:of.equirect_vert,fragmentShader:of.equirect_frag},distance:{uniforms:n([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:of.distance_vert,fragmentShader:of.distance_frag},shadow:{uniforms:n([G.lights,G.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:of.shadow_vert,fragmentShader:of.shadow_frag}};_f.physical={uniforms:n([_f.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:of.meshphysical_vert,fragmentShader:of.meshphysical_frag};var vf={r:0,b:0,g:0},yf=new U,bf=new H;bf.set(-1,0,0,0,1,0,0,0,1);function xf(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new gf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(vf,xl(e)),n.buffers.color.setClear(vf.r,vf.g,vf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ms(new il(1,1,1),new Tl({name:`BackgroundCubeMaterial`,uniforms:vl(_f.backgroundCube.uniforms),vertexShader:_f.backgroundCube.vertexShader,fragmentShader:_f.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(yf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bf),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ms(new gl(2,2),new Tl({name:`BackgroundMaterial`,uniforms:vl(_f.background.uniforms),vertexShader:_f.background.vertexShader,fragmentShader:_f.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Cf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Tf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ho,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ef=256,ep=3,tp=20,np=256,rp=16,ip=3,ap=new V,op=new W,sp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ap}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(op));let h=new _d(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=lf(e,!1,!1),n=Math.log2(e)-ep;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lf(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${np}u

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
	`),this._integrationMaterial=uf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ip)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(np*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tp}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function cp(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new sp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new sf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function lp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function up(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Sa:xa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function dp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function fp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function pp(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new tr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function mp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var hp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function gp(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uo;u.setAttribute(`position`,new Ca([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ca([0,2,0,0,2,0],2));let d=new El({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ms(u,d),p=new dd(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new tl(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=hp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var _p=new wn,vp=new tl(1,1),yp=new nl(1),bp=new tr,xp=new nr,Sp=new Ec,Cp=[],wp=[],Tp=new Float32Array(16),Ep=new Float32Array(9),em=new Float32Array(4);function tm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Cp[i];if(a===void 0&&(a=new Float32Array(i),Cp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function nm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function rm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function im(e,t){let n=wp[t];n===void 0&&(n=new Int32Array(t),wp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function am(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2fv(this.addr,t),rm(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nm(n,t))return;e.uniform3fv(this.addr,t),rm(n,t)}}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4fv(this.addr,t),rm(n,t)}}function lm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;em.set(r),e.uniformMatrix2fv(this.addr,!1,em),rm(n,r)}}function um(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;Ep.set(r),e.uniformMatrix3fv(this.addr,!1,Ep),rm(n,r)}}function dm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(nm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),rm(n,t)}else{if(nm(n,r))return;Tp.set(r),e.uniformMatrix4fv(this.addr,!1,Tp),rm(n,r)}}function fm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2iv(this.addr,t),rm(n,t)}}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nm(n,t))return;e.uniform3iv(this.addr,t),rm(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4iv(this.addr,t),rm(n,t)}}function gm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nm(n,t))return;e.uniform2uiv(this.addr,t),rm(n,t)}}function vm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nm(n,t))return;e.uniform3uiv(this.addr,t),rm(n,t)}}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nm(n,t))return;e.uniform4uiv(this.addr,t),rm(n,t)}}function bm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function xm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?bm(vp):_p,n.setTexture2D(t||a,i)}function Sm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||xp,i)}function Cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?bm(yp):Sp,n.setTextureCube(t||a,i)}function wm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||bp,i)}function Tm(e,t){e.uniform1fv(this.addr,t)}function Em(e,t){let n=tm(t,this.size,2);e.uniform2fv(this.addr,n)}function eh(e,t){let n=tm(t,this.size,3);e.uniform3fv(this.addr,n)}function th(e,t){let n=tm(t,this.size,4);e.uniform4fv(this.addr,n)}function nh(e,t){let n=tm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function rh(e,t){let n=tm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ih(e,t){let n=tm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ah(e,t){e.uniform1iv(this.addr,t)}function oh(e,t){e.uniform2iv(this.addr,t)}function sh(e,t){e.uniform3iv(this.addr,t)}function ch(e,t){e.uniform4iv(this.addr,t)}function lh(e,t){e.uniform1uiv(this.addr,t)}function uh(e,t){e.uniform2uiv(this.addr,t)}function dh(e,t){e.uniform3uiv(this.addr,t)}function fh(e,t){e.uniform4uiv(this.addr,t)}function ph(e,t,n){let r=this.cache,i=t.length,a=im(n,i),o;nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?bm(vp):_p;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function mh(e,t,n){let r=this.cache,i=t.length,a=im(n,i);nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||xp,a[e])}function hh(e,t,n){let r=this.cache,i=t.length,a=im(n,i),o;nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?bm(yp):Sp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function gh(e,t,n){let r=this.cache,i=t.length,a=im(n,i);nm(r,a)||(e.uniform1iv(this.addr,a),rm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||bp,a[e])}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return am;case 35664:return om;case 35665:return sm;case 35666:return cm;case 35674:return lm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return hm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return wm}}(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Tm;case 35664:return Em;case 35665:return eh;case 35666:return th;case 35674:return nh;case 35675:return rh;case 35676:return ih;case 5124:case 35670:return ah;case 35667:case 35671:return oh;case 35668:case 35672:return sh;case 35669:case 35673:return ch;case 5125:return lh;case 36294:return uh;case 36295:return dh;case 36296:return fh;case 35678:case 36198:case 36298:case 36306:case 35682:return ph;case 35679:case 36299:case 36307:return mh;case 35680:case 36300:case 36308:case 36293:return hh;case 36289:case 36303:case 36311:case 36292:return gh}}(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function xh(e,t){e.seq.push(t),e.map[t.id]=t}function Sh(e,t,n){let r=e.name,i=r.length;for(bh.lastIndex=0;;){let a=bh.exec(r),o=bh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xh(n,l===void 0?new _h(s,e,t):new vh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yh(s),xh(n,e)),n=e}}}var Ch=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Th=37297,Eh=0,eg=new H;function tg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ng={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},rg=new V;function ig(e){return e!==``}function ag(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function og(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function cg(e){return e.replace(sg,lg)}function lg(e,t){let n=of[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return cg(n)}var ug=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dg(e){return e.replace(ug,fg)}function fg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function pg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var mg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},hg={302:`ENVMAP_MODE_REFRACTION`},gg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _g(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return mg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:hg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:gg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ig).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ig).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ig).join(`
`)).length>0&&(g+=`
`)):(h=[pg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ig).join(`
`),g=[pg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:of.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ng[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,of.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(eg,mn.workingColorSpace,e);let t=`mat3( ${eg.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case L:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(rg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rg.x.toFixed(4)}, ${rg.y.toFixed(4)}, ${rg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ig).join(`
`)),o=cg(o),o=ag(o,n),o=og(o,n),s=cg(s),s=ag(s,n),s=og(s,n),o=dg(o),s=dg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wh(i,i.VERTEX_SHADER,v),x=wh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=tg(i,b,`vertex`),n=tg(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ch(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Th)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var vg=0,yg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bg(e),t.set(e,n)),n}},bg=class{constructor(e){this.id=vg++,this.code=e,this.usedTimes=0}};function xg(e,t,n,r,i,a){let o=new pr,s=new yg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,ee,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_f[S];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,N=!!x,P=N&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=P?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:P,envMapMaxLod:P?ft.length-1:null,envMapSize:P?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_f[t];n=Sl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _g(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function Sg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Cg),r.length>1&&r.sort(t||wg),i.length>1&&i.sort(t||wg)}}}function Eg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Tg,e.set(t,[i])):n>=r.length?(i=new Tg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var t_=0;function n_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function r_(e){let t=new e_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(n_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=t_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function i_(e){let t=new r_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function a_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new i_(e),t.set(n,[a])):r>=i.length?(a=new i_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`,c_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],l_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],u_=new U,d_=new V,f_=new V;function p_(e,t,n){let r=new gc,a=new B,o=new B,c=new Tn,l=new tu,u=new nu,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Tl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:o_,fragmentShader:s_}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new uo;y.setAttribute(`position`,new ba(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ms(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new er(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new tl(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new sf(a.x),p.map.depthTexture=new nl(a.x,h)):(p.map=new er(a.x,a.y),p.map.depthTexture=new tl(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),d_.setFromMatrixPosition(d.matrixWorld),e.position.copy(d_),f_.copy(e.position),f_.add(c_[t]),e.up.copy(l_[t]),e.lookAt(f_),e.updateMatrixWorld(),n.makeTranslation(-d_.x,-d_.y,-d_.z),u_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(u_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function m_(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,A=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),k=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(te)[1]),k=A>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),N=new Tn().fromArray(ne),P=new Tn().fromArray(re);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||ee!==i)&&(D=n,ee=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+O-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+O-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){N.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),N.copy(t))},viewport:function(t){P.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),P.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,ee=null,N.set(0,0,e.canvas.width,e.canvas.height),P.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function h_(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new B,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?L:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function j(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function M(e){re(e.target)}function ne(e){N(e.target)}function re(e){e.removeEventListener(`dispose`,M),j(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function N(t){t.removeEventListener(`dispose`,ne),j(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function oe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),C;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[cl]:e.REPEAT,[yl]:e.CLAMP_TO_EDGE,[gu]:e.MIRRORED_REPEAT},ce={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,se[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),te(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=xe(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=nf(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=nf(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=Se(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=O(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?oe(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)be(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(u.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ie;return e>=u.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=oe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,ne),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?N(t):re(t))}b.clear(),_.clear()}}function g_(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var __=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,y_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Tl({vertexShader:__,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ms(new gl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},b_=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new y_,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new B,O=null,k=null,A=new cd;A.viewport=new Tn;let te=new cd;te.viewport=new Tn;let j=[A,te],M=new vd,ne=null,re=null;function N(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new si,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new tl(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=A.near=t,M.far=te.far=A.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new rf;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new cd,o.layers.enable(n),o.viewport=new Tn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new rl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},x_=new U,S_=new H;S_.set(-1,0,0,0,1,0,0,0,1);function C_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(S_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function w_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var T_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),E_=null,e1=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,A,O]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new Tn,he=new Tn,ge=null,_e=new W(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new Tn(0,0,ye,be),Te=new Tn(0,0,ye,be),Ee=!1,et=new gc,tt=new vc,nt=!1,rt=!1,it=new U,at=new V,ot=new Tn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,B,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,H,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function ln(){dt=new lp(F),dt.init(),sn=new g_(F,dt),ft=new wf(F,dt,e,sn),I=new m_(F,dt),ft.reversedDepthBuffer&&g&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new fp(F),L=new Sg,ht=new h_(F,dt,I,L,ft,sn,mt),gt=new cp(P),_t=new af(F),B=new Sf(F,_t),bt=new up(F,_t,mt,B),St=new mp(F,bt,_t,B,mt),rn=new pp(F,ft,ht),en=new Tf(L),Ct=new xg(P,gt,dt,ft,B,en),wt=new C_(P,L),Tt=new Eg,Et=new a_(dt),nn=new xf(P,gt,I,St,S,c),tn=new p_(P,St,ft),cn=new w_(F,mt,ft,I),an=new Cf(F,dt,mt),on=new dp(F,dt,mt),mt.programs=Ct.programs,P.capabilities=ft,P.extensions=dt,P.properties=L,P.renderLists=Tt,P.shadowMap=tn,P.state=I,P.info=mt}C!==1009&&(N=new gp(C,t.width,t.height,o,r,i));let un=new b_(P,F);function H(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ie=!0}function dn(){xt(`WebGLRenderer: Context Restored.`),ie=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;ln(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function hn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,tr(e,t,r),e.side=0,e.needsUpdate=!0,tr(e,t,r),e.side=2):tr(e,t,r)}this.xr=un,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){un.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}N.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,H,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),N!==null&&N.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),L.dispose(),gt.dispose(),St.dispose(),bt.dispose(),B.dispose(),cn.dispose(),Ct.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,_n),un.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:mn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(g=P.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===En(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=tr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):tr(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ht),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&rn.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(E_===null&&(E_=new ec(T_,16,16,k,_),E_.name=`DFG_LUT`,E_.minFilter=s,E_.magFilter=s,E_.wrapS=yl,E_.wrapT=yl,E_.generateMipmaps=!1,E_.needsUpdate=!0),E_)),E){if(O.setValue(F,`toneMappingExposure`,P.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}Ch.upload(F,nr(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ch.upload(F,nr(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,w),cn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;B.setup(i,r,c,n,l);let g,v=an;if(l!==null&&(g=_t.get(l),(v=on).setIndex(g)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),ae!==null&&ae.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),ae!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),M=re.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new rf;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&en.setGlobalState(P.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(_e),(ve=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ct&&nn.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&en.setGlobalState(P.clippingPlanes,r),Cn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),P.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function tr(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=Ct.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,P),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ch.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,un.setAnimationLoop(e),e===null?yn.stop():yn.start()},un.addEventListener(`sessionstart`,_n),un.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=N!==null&&(de===null||n)&&N.begin(P,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,de),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,vt,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,P.sortObjects)}bn(e,t,0,P.sortObjects),j.finish(),ae!==null&&ae.updateLights(M.state.lightsArray),P.sortObjects===!0&&j.sort(Se,Ce),(ct=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&N.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(j,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&nn.render(e),xn(j,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&N.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),B.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),nt===!0&&en.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),B.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}},t1=e=>Array.from({length:e},()=>new Tn),n1=(e,t,n)=>({value:new W(e,t,n)}),r1=e=>({value:e}),K={uTime:r1(0),uFrame:r1(0),uNoise:r1(null),uNoise3D:r1(null),uCamPos:{value:new V},uReflPass:r1(0),uSkyHorizon:n1(.1,.16,.19),uSkyMid:{value:new W(.08,.12,.15)},uSkyZenith:n1(.03,.05,.07),uAmbSky:n1(.1,.14,.17),uAmbGround:n1(.03,.035,.04),uSunDir:{value:new V(0,.2,-1).normalize()},uSunColor:n1(0,0,0),uSunGlow:n1(0,0,0),uCloudCover:r1(1),uCloudBreak:r1(0),uCloudLit:n1(.2,.25,.3),uCloudDark:n1(.03,.045,.06),uFogColor:n1(.07,.11,.13),uFogDensity:r1(.004),uFogFall:r1(.02),uHaze:r1(4e-4),uCityGlow:r1(1),uMist:r1(0),uMistTop:r1(100),uRain:r1(1),uWet:r1(1),uWind:r1(1),uNeon:r1(1),uMoss:r1(1),uLP:{value:t1(14)},uLC:{value:t1(14)},uRoomMin:{value:new V},uRoomMax:{value:new V},uRoomAmb:n1(.02,.018,.016),uReflTex:r1(null),uReflOn:r1(0),uReflRes:{value:new B(1,1)},uReflMat:{value:new U},uFl:{value:new Float32Array(8).fill(1)}},q=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),J=(e,t,n)=>e+(t-e)*n,i1=(e,t,n)=>q((n-e)/(t-e)),Y=(e,t,n)=>{let r=i1(e,t,n);return r*r*(3-2*r)},a1=(e,t,n,r)=>J(e,t,1-Math.exp(-n*r)),o1={linear:e=>e,inOut:e=>e*e*(3-2*e),heavy:e=>e*e*e*(e*(e*6-15)+10),in:e=>e*e,out:e=>1-(1-e)*(1-e),outCubic:e=>1-(1-e)**3,inCubic:e=>e*e*e,sine:e=>.5-.5*Math.cos(Math.PI*e),settle:e=>1-(1-e)**2.4,depart:e=>e**1.8};function s1(e){let t=e*0x9e3779b1>>>0||1,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(n.range(e,t+1)),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n.sign=()=>n()<.5?-1:1,n.gauss=()=>(n()+n()+n()+n()-2)*.5,n}function c1(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296}function l1(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),J(J(c1(n,r),c1(n+1,r),i),J(c1(n,r+1),c1(n+1,r+1),i),a)}function u1(e,t=0){return Math.sin(e*.73+t*12.9)*.5+Math.sin(e*1.31+t*78.2+1.3)*.3+Math.sin(e*2.17+t*37.7+4.1)*.2}var d1=class{constructor(e){this.points=e.map(e=>e.isVector3?e.clone():new V(...e)),this.static=this.points.length===1||this.points.every(e=>e.distanceTo(this.points[0])<1e-5),this.static?this.length=0:(this.curve=new ml(this.points,!1,`centripetal`),this.curve.arcLengthDivisions=240,this.length=this.curve.getLength())}at(e,t=new V){return this.static?t.copy(this.points[0]):this.curve.getPointAt(q(e),t)}tangent(e,t=new V){return this.static?t.set(0,0,1):this.curve.getTangentAt(q(e),t)}},f1=new uo;f1.setAttribute(`position`,new ba(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),f1.setAttribute(`uv`,new ba(new Float32Array([0,0,2,0,0,2]),2));var p1=new dd(-1,1,1,-1,0,1),m1=class{constructor(e,t,n={}){this.uniforms=t,this.material=new Tl({uniforms:t,fragmentShader:e,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),this.mesh=new ms(f1,this.material),this.mesh.frustumCulled=!1,this.scene=new pi,this.scene.add(this.mesh),this.scene.matrixWorldAutoUpdate=!1}render(e,t){e.setRenderTarget(t),e.render(this.scene,p1)}dispose(){this.material.dispose()}},h1=`
varying vec2 vUv;
vec2 hh(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
vec2 gr(vec2 i,float per,float s){ i=mod(i,per); float a=6.28318*hh(i+s*17.13).x; return vec2(cos(a),sin(a)); }
float perlin(vec2 p,float per,float s){
  vec2 i=floor(p),f=fract(p); vec2 u=f*f*f*(f*(f*6.-15.)+10.);
  float a=dot(gr(i,per,s),f), b=dot(gr(i+vec2(1,0),per,s),f-vec2(1,0));
  float c=dot(gr(i+vec2(0,1),per,s),f-vec2(0,1)), d=dot(gr(i+vec2(1,1),per,s),f-vec2(1,1));
  return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
}
float fbm(vec2 uv,float per,float s,int oct){
  float v=0.,a=.5; for(int i=0;i<oct;i++){ v+=a*perlin(uv*per,per,s+float(i)); per*=2.; a*=.52; } return v;
}
vec2 worley(vec2 uv,float per,float s){
  vec2 p=uv*per, i=floor(p), f=fract(p); float f1=9.,f2=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=hh(mod(i+g,per)+s*31.7); float d=length(g+o-f); if(d<f1){f2=f1;f1=d;} else if(d<f2)f2=d; }
  return vec2(f1,f2-f1);
}
void main(){
  float r=fbm(vUv,4.,1.,7)*1.05+.5;
  float g=fbm(vUv,8.,9.,6)*1.05+.5;
  float b=1.-worley(vUv,16.,3.).x;
  vec2 w=vUv+.03*vec2(fbm(vUv,8.,21.,4),fbm(vUv,8.,33.,4));
  float a=worley(w,10.,7.).y;
  gl_FragColor=vec4(r,g,b,a);
}`;function g1(e,t=512){let n=new er(t,t,{type:_,format:T,depthBuffer:!1,wrapS:cl,wrapT:cl,minFilter:l,magFilter:s,generateMipmaps:!0,anisotropy:8}),r=new m1(h1,{});return r.render(e,n),r.dispose(),n.texture}function _1(e=48){let t=new Uint8Array(e*e*e),n=new Uint8Array(512);for(let e=0;e<256;e++)n[e]=e;let r=1234567;for(let e=255;e>0;e--){r=Math.imul(r,0x41c64e6d)+12345>>>0;let t=r%(e+1);[n[e],n[t]]=[n[t],n[e]]}for(let e=0;e<256;e++)n[256+e]=n[e];let i=e=>e*e*e*(e*(e*6-15)+10),a=(e,t,n,r)=>{let i=e&8?n:t,a=e&4?r:e&8?t:n;return(e&1?-i:i)+(e&2?-a:a)},o=(e,t,r,o)=>{let s=Math.floor(e),c=Math.floor(t),l=Math.floor(r),u=e-s,d=t-c,f=r-l,p=i(u),m=i(d),h=i(f),g=(e,t,r)=>a(n[n[n[(s+e)%o]+(c+t)%o]+(l+r)%o],u-e,d-t,f-r),_=(e,t,n)=>e+(t-e)*n;return _(_(_(g(0,0,0),g(1,0,0),p),_(g(0,1,0),g(1,1,0),p),m),_(_(g(0,0,1),g(1,0,1),p),_(g(0,1,1),g(1,1,1),p),m),h)},c=0;for(let n=0;n<e;n++)for(let r=0;r<e;r++)for(let i=0;i<e;i++){let a=0,s=.55,l=4;for(let t=0;t<3;t++)a+=s*o(i/e*l,r/e*l,n/e*l,l),l*=2,s*=.5;t[c++]=Math.max(0,Math.min(255,(a*.85+.5)*255))}let l=new nr(t,e,e,e);return l.format=ee,l.type=u,l.wrapS=l.wrapT=l.wrapR=cl,l.minFilter=l.magFilter=s,l.unpackAlignment=1,l.needsUpdate=!0,l}var v1=`
#define NL 14
uniform float uTime, uFrame, uReflPass;
uniform sampler2D uNoise;
uniform vec3 uCamPos;
uniform vec3 uSkyHorizon, uSkyMid, uSkyZenith, uAmbSky, uAmbGround, uSunDir, uSunColor, uSunGlow;
uniform vec3 uFogColor; uniform float uFogDensity, uFogFall, uHaze, uCityGlow;
uniform float uRain, uWet, uWind, uNeon, uMoss;
uniform vec4 uLP[NL]; uniform vec4 uLC[NL];
uniform vec3 uRoomMin, uRoomMax, uRoomAmb;

float sat1(float x){ return clamp(x,0.,1.); }
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h22(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy); }
float ign(vec2 p){ p+=5.588238*mod(uFrame,64.); return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
vec4 nz(vec2 p){ return texture2D(uNoise,p); }
float lum(vec3 c){ return dot(c,vec3(.2126,.7152,.0722)); }

bool inRoom(vec3 p){ return all(greaterThan(p,uRoomMin))&&all(lessThan(p,uRoomMax)); }

// cloudless sky, used for ambient reflections and fog tint
vec3 skyBase(vec3 d){
  float h=d.y;
  // three stops: the band of light along the horizon stays on the sun's side
  float q=sqrt(sat1(h)), side=smoothstep(.1,1.,dot(d.xz,uSunDir.xz)/max(length(d.xz)*length(uSunDir.xz),1e-4));
  vec3 c=mix(mix(uSkyMid,uSkyHorizon,.45+.55*side),uSkyMid,smoothstep(.05,.44,q)); c=mix(c,uSkyZenith,smoothstep(.30,1.,q));
  c=mix(c,uFogColor*.6,smoothstep(.02,-.25,h));
  float s=max(dot(d,uSunDir),0.);
  float s2=s*s, s8=s2*s2; s8*=s8;
  c+=uSunGlow*(s2*s2*.16+s8*.34+pow(s,64.)*.9);
  return c;
}
vec3 fogTint(vec3 d){
  float s=max(dot(normalize(vec3(d.x,max(d.y,0.),d.z)),uSunDir),0.);
  float s4=s*s*s*s;
  return uFogColor*(1.+.25*sat1(d.y*2.+.3))+uSunGlow*(s4*.17+pow(s,24.)*.4);
}
// analytic exponential height fog + uniform haze. returns extinction
float fogAmount(vec3 ro, vec3 p){
  vec3 v=p-ro; float d=length(v); float dy=v.y/max(d,1e-4);
  float b=uFogFall;
  float k=b*d*dy;
  float integ=abs(k)<1e-3? d : d*(1.-exp(-k))/k;
  float od=uFogDensity*exp(-b*max(ro.y,0.))*integ+uHaze*d;
  return 1.-exp(-od);
}
vec3 cityGlow(vec3 p){
  // coloured light trapped in low fog above streets that still have power
  float low=exp(-max(p.y,0.)*.018);
  vec4 n=nz(p.xz*.00115+.37);
  vec4 m=nz(p.xz*.0031+.11);
  float a=smoothstep(.52,.8,n.r), b=smoothstep(.56,.82,n.g), c=smoothstep(.58,.8,m.r);
  vec3 g=vec3(1.,.36,.10)*a*1.1+vec3(.08,.55,.62)*b+vec3(.75,.10,.30)*c*.45;
  return g*low*uCityGlow*uNeon*exp(-max(length(p.xz)-500.,0.)*.0016);
}
vec3 applyFog(vec3 col, vec3 p){
  if(inRoom(p)&&inRoom(uCamPos)) return col;
  vec3 d=normalize(p-uCamPos);
  float f=fogAmount(uCamPos,p);
  vec3 fc=fogTint(d)+cityGlow(p)*.35;
  return mix(col,fc,f);
}
`,y1=`
uniform sampler2D tDepth; uniform mat4 uInvVP; uniform vec2 uNF;
float linZ(float d){ return uNF.x*uNF.y/(uNF.y-d*(uNF.y-uNF.x)); }
vec3 wpos(vec2 uv,float d){ vec4 p=uInvVP*vec4(vec3(uv,d)*2.-1.,1.); return p.xyz/p.w; }
`,b1=`
varying vec2 vUv; ${v1} ${y1} uniform vec2 uRes; uniform float uProjK;
void main(){
  float d=texture2D(tDepth,vUv).x; if(d>=.9999999){ gl_FragColor=vec4(1.); return; }
  float z=linZ(d); vec3 p=wpos(vUv,d); vec2 e=1./uRes;
  float dl=texture2D(tDepth,vUv-vec2(e.x,0.)).x, dr=texture2D(tDepth,vUv+vec2(e.x,0.)).x, db=texture2D(tDepth,vUv-vec2(0.,e.y)).x, dt=texture2D(tDepth,vUv+vec2(0.,e.y)).x;
  vec3 dx=abs(linZ(dl)-z)<abs(linZ(dr)-z)? p-wpos(vUv-vec2(e.x,0.),dl) : wpos(vUv+vec2(e.x,0.),dr)-p;
  vec3 dy=abs(linZ(db)-z)<abs(linZ(dt)-z)? p-wpos(vUv-vec2(0.,e.y),db) : wpos(vUv+vec2(0.,e.y),dt)-p;
  vec3 n=normalize(cross(dx,dy));
  float R=clamp(z*.055,.28,16.); float rp=min(R*uProjK/z,.22);
  float o=0.; float a0=ign(gl_FragCoord.xy)*6.28318; float j=fract(ign(gl_FragCoord.xy+17.3));
  for(int i=0;i<12;i++){
    float k=(float(i)+j)/12.; float r=k*k*.92+.08; float a=a0+float(i)*2.39996;
    vec2 u=vUv+vec2(cos(a)*uRes.y/uRes.x,sin(a))*rp*r;
    float sd=texture2D(tDepth,u).x; vec3 v=wpos(u,sd)-p; float vv=dot(v,v);
    float f=max(0.,1.-vv/(R*R)); o+=f*max(0.,dot(v,n)-.004*z-.004)/(sqrt(vv)+1e-3);
  }
  float ao=1.-o/12.*1.75; ao=clamp(ao,0.,1.);
  gl_FragColor=vec4(mix(ao,1.,smoothstep(350.,1500.,z)));
}`,x1=`
precision highp sampler3D; precision highp sampler2DShadow;
varying vec2 vUv; ${v1} ${y1}
uniform sampler3D uNoise3D; uniform sampler2DShadow tShadow; uniform mat4 uShadowMat; uniform float uMist,uMistTop,uSunVol;
float n3(vec3 p){ return texture(uNoise3D,p).r; }
float shadowAt(vec3 p){ vec4 c=uShadowMat*vec4(p,1.); c.xyz/=c.w; if(any(lessThan(c.xy,vec2(.002)))||any(greaterThan(c.xy,vec2(.998)))||c.z>1.) return 1.; return texture(tShadow,vec3(c.xy,c.z-.0006)); }
void main(){
  float d=texture2D(tDepth,vUv).x; vec3 wp=wpos(vUv,d); vec3 v=wp-uCamPos; float D=length(v); vec3 rd=v/D;
  float maxD=min(D,2600.);
  float jit=ign(gl_FragCoord.xy);
  bool inside=inRoom(uCamPos);
  vec3 S=vec3(0.); float Tr=1.;
  // 1. analytic air-light around every local source
  for(int i=0;i<NL;i++){
    vec4 lp=uLP[i]; if(lp.w==0.||uLC[i].w<=0.) continue;
    vec3 q=uCamPos-lp.xyz; float b=dot(q,rd); float hm=abs(lp.w)*.045; float h=sqrt(max(dot(q,q)-b*b,0.)+hm*hm+.02); 
    float t1=min(D,abs(lp.w)*4.+length(q)); 
    float I=(atan((t1+b)/h)-atan(b/h))/h;
    // colour falls off quickly with distance from the ray, wide halo from the soft term
    float soft=exp(-h*.35/ max(abs(lp.w)*.08,.4));
    S+=uLC[i].rgb*I*uLC[i].w*(.35+.65*soft)*exp(-uHaze*4.*length(q));
  }
  // 2. drifting mist banks and shadowed sunlight
  if(!inside && (uMist>0.001||uSunVol>0.001)){
    float t0=0., t1=maxD;
    if(uCamPos.y>uMistTop){ if(rd.y>=-1e-4) t1=0.; else t0=(uCamPos.y-uMistTop)/-rd.y; }
    else if(rd.y>1e-4) t1=min(t1,(uMistTop-uCamPos.y)/rd.y);
    if(t1>t0){
      float cosS=max(dot(rd,uSunDir),0.); float g=.62; float ph=(1.-g*g)/pow(1.+g*g-2.*g*cosS,1.5)*.25+.12;
      vec3 amb=fogTint(rd);
      const int NS=26; float prev=t0; float span=t1-t0;
      for(int i=0;i<NS;i++){
        float k=(float(i)+jit)/float(NS); float t=t0+span*k*k*(.35+.65*k); float ke=(float(i)+1.)/float(NS); float te=t0+span*ke*ke*(.35+.65*ke); float dt=te-prev; prev=te;
        vec3 p=uCamPos+rd*t; float hy=sat1(p.y/uMistTop);
        vec3 w=vec3(uTime*.35,uTime*-.05,uTime*.9)*uWind;
        float n=n3((p+w)*vec3(.0042,.0068,.0042))*.66+n3((p+w*1.7)*vec3(.017,.024,.017))*.34;
        float prof=1.-smoothstep(.35,1.,hy+(n-.5)*.55);
        float dn=smoothstep(.40,.74,n)*prof*uMist+ .10*uMist*prof;
        if(dn<=0.) continue;
        float ex=exp(-dn*dt);
        vec3 L=amb*(.55+.75*hy)+cityGlow(p)*.9;
        if(uSunVol>.001) L+=uSunColor*uSunVol*ph*shadowAt(p)*(.4+.6*hy);
        S+=Tr*(1.-ex)*L; Tr*=ex; if(Tr<.01) break;
      }
    }
  }
  gl_FragColor=vec4(S,Tr);
}`,S1=`
varying vec2 vUv; ${v1} ${y1} uniform sampler2D tColor,tAO,tVol; uniform vec2 uHalf; uniform float uAOAmt;
void main(){
  vec4 c=texture2D(tColor,vUv); float d=texture2D(tDepth,vUv).x; float z=linZ(d);
  // depth-aware upsample of the half resolution buffers
  vec2 p=vUv*uHalf-.5; vec2 b=floor(p), f=p-b; vec4 vol=vec4(0.); float ao=0.,w=0.;
  for(int y=0;y<2;y++)for(int x=0;x<2;x++){ vec2 o=vec2(x,y); vec2 u=(b+o+.5)/uHalf; float zz=linZ(texture2D(tDepth,u).x);
    float k=mix(1.-f.x,f.x,o.x)*mix(1.-f.y,f.y,o.y)*(1e-3+1./(1e-3+abs(zz-z)/z*30.)); vol+=texture2D(tVol,u)*k; ao+=texture2D(tAO,u).x*k; w+=k; }
  vol/=w; ao/=w;
  float l=lum(c.rgb); ao=mix(ao,1.,smoothstep(.8,3.,l)); // light sources are not occluded
  c.rgb*=mix(1.,ao,uAOAmt);
  c.rgb=c.rgb*vol.a+vol.rgb;
  gl_FragColor=vec4(min(max(c.rgb,0.),vec3(400.)),1.);
}`,C1=`
varying vec2 vUv; ${y1} uniform sampler2D tColor,tHist; uniform mat4 uPrevVP,uCurVP; uniform vec2 uRes; uniform float uReset;
vec3 yc(vec3 c){ return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25))); }
vec3 rgb(vec3 c){ float t=c.x-c.z; return vec3(t+c.y,c.x+c.z,t-c.y); }
vec3 tm(vec3 c){ return c/(1.+max(c.r,max(c.g,c.b))); } vec3 itm(vec3 c){ return c/max(1e-4,1.-max(c.r,max(c.g,c.b))); }
vec3 hist(vec2 uv){ // 5-tap Catmull-Rom keeps the history crisp
  vec2 p=uv*uRes, c=floor(p-.5)+.5, f=p-c; vec2 w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f);
  vec2 w12=w1+w2, t0=(c-1.)/uRes, t3=(c+2.)/uRes, t12=(c+w2/w12)/uRes;
  vec4 r=vec4(texture2D(tHist,vec2(t12.x,t0.y)).rgb,1.)*(w12.x*w0.y)+vec4(texture2D(tHist,vec2(t0.x,t12.y)).rgb,1.)*(w0.x*w12.y)+vec4(texture2D(tHist,t12).rgb,1.)*(w12.x*w12.y)+vec4(texture2D(tHist,vec2(t3.x,t12.y)).rgb,1.)*(w3.x*w12.y)+vec4(texture2D(tHist,vec2(t12.x,t3.y)).rgb,1.)*(w12.x*w3.y);
  return max(r.rgb/r.a,0.);
}
void main(){
  vec2 e=1./uRes; vec3 cur=texture2D(tColor,vUv).rgb;
  if(uReset>.5){ gl_FragColor=vec4(cur,1.); return; }
  float dm=1.; vec2 du=vUv;
  for(int i=0;i<5;i++){ vec2 o=i==0?vec2(0.):i==1?vec2(1,1):i==2?vec2(-1,1):i==3?vec2(1,-1):vec2(-1,-1); float dd=texture2D(tDepth,vUv+o*e).x; if(dd<dm){ dm=dd; du=vUv+o*e; } }
  vec3 w=wpos(du,dm); vec4 a=uCurVP*vec4(w,1.), b=uPrevVP*vec4(w,1.); vec2 vel=(a.xy/a.w-b.xy/b.w)*.5; vec2 hu=vUv-vel;
  vec3 m1=vec3(0.),m2=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec3 s=yc(tm(texture2D(tColor,vUv+vec2(x,y)*e).rgb)); m1+=s; m2+=s*s; }
  m1/=9.; m2/=9.; vec3 sg=sqrt(max(m2-m1*m1,0.))*1.15;
  if(any(lessThan(hu,vec2(0.)))||any(greaterThan(hu,vec2(1.)))){ gl_FragColor=vec4(cur,1.); return; }
  vec3 h=yc(tm(hist(hu))); vec3 dlt=h-m1; vec3 u=abs(dlt/max(sg,1e-5)); float mu=max(u.x,max(u.y,u.z)); if(mu>1.) h=m1+dlt/mu;
  float k=mix(.075,.16,clamp(length(vel*uRes)*.06,0.,1.));
  vec3 o=mix(h,yc(tm(cur)),k);
  gl_FragColor=vec4(itm(clamp(rgb(o),0.,.9985)),1.);
}`,w1=`
varying vec2 vUv; ${y1} uniform sampler2D tColor; uniform vec2 uRes; uniform float uFocus,uAp,uMaxC;
void main(){
  vec2 e=.5/uRes; vec4 s=vec4(0.); float cn=0.; float cf=1e3;
  for(int i=0;i<4;i++){ vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*e; vec3 c=texture2D(tColor,vUv+o).rgb; float w=1./(1.+max(c.r,max(c.g,c.b))); s+=vec4(c*w,w);
    float z=linZ(texture2D(tDepth,vUv+o).x); float k=uAp*(1.-uFocus/z); cn=min(cn,k); cf=min(cf,k); }
  float coc=clamp(cn<-.0005?cn:cf,-uMaxC,uMaxC);
  gl_FragColor=vec4(s.rgb/s.a,coc);
}`,T1=`
varying vec2 vUv; uniform sampler2D tCoc; uniform vec2 uRes; uniform float uMaxC,uFrame;
float ig(vec2 p){ p+=5.588238*mod(uFrame,64.); return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  vec4 c0=texture2D(tCoc,vUv); float cs=abs(c0.a)*uRes.y; float mx=uMaxC*uRes.y; vec3 col=c0.rgb; float tot=1.,nearW=0.;
  float a0=ig(gl_FragCoord.xy)*6.28318;
  const int N=46;
  for(int i=1;i<=N;i++){
    float r=sqrt((float(i)-.5)/float(N))*mx; float a=a0+float(i)*2.39996323; vec2 o=vec2(cos(a)*.86,sin(a)*1.06)*r; // slightly anamorphic iris
    vec4 s=texture2D(tCoc,vUv+o/uRes); float ss=abs(s.a)*uRes.y; if(s.a>c0.a) ss=min(ss,cs*1.6+.4);
    float m=smoothstep(r-1.2,r+1.2,ss); col+=mix(col/tot,s.rgb,m); tot+=1.; nearW+=m*step(s.a,-.0008);
  }
  gl_FragColor=vec4(col/tot,clamp(nearW/float(N)*2.4,0.,1.));
}`,E1=`
varying vec2 vUv; ${y1} uniform sampler2D tColor,tDof; uniform vec2 uRes; uniform float uFocus,uAp,uMaxC;
void main(){
  vec3 c=texture2D(tColor,vUv).rgb; vec2 e=.5/uRes*2.;
  vec4 b=(texture2D(tDof,vUv+vec2(-e.x,-e.y)*.5)+texture2D(tDof,vUv+vec2(e.x,-e.y)*.5)+texture2D(tDof,vUv+vec2(-e.x,e.y)*.5)+texture2D(tDof,vUv+vec2(e.x,e.y)*.5))*.25;
  float z=linZ(texture2D(tDepth,vUv).x); float k=abs(clamp(uAp*(1.-uFocus/z),-uMaxC,uMaxC))*uRes.y;
  gl_FragColor=vec4(mix(c,b.rgb,max(smoothstep(.55,2.2,k),smoothstep(.02,.5,b.a))),1.);
}`,e0=`
varying vec2 vUv; uniform sampler2D tColor; uniform vec2 uTexel; uniform float uFirst;
vec4 s(vec2 o){ vec3 c=min(texture2D(tColor,vUv+o*uTexel).rgb,vec3(60.)); float w=uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))):1.; return vec4(c*w,w); }
void main(){
  vec4 a=s(vec2(0.))*.125; a+=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125; a+=(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625; a+=(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;
  gl_FragColor=vec4(a.rgb/a.a,1.);
}`,t0=`
varying vec2 vUv; uniform sampler2D tColor,tBase; uniform vec2 uTexel; uniform float uMix;
void main(){
  vec2 e=uTexel; vec3 c=texture2D(tColor,vUv).rgb*4.; c+=(texture2D(tColor,vUv+vec2(e.x,0.)).rgb+texture2D(tColor,vUv-vec2(e.x,0.)).rgb+texture2D(tColor,vUv+vec2(0.,e.y)).rgb+texture2D(tColor,vUv-vec2(0.,e.y)).rgb)*2.;
  c+=texture2D(tColor,vUv+e).rgb+texture2D(tColor,vUv-e).rgb+texture2D(tColor,vUv+vec2(e.x,-e.y)).rgb+texture2D(tColor,vUv+vec2(-e.x,e.y)).rgb;
  gl_FragColor=vec4(mix(texture2D(tBase,vUv).rgb,c/16.,uMix),1.);
}`,n0=`
varying vec2 vUv; ${v1} uniform sampler2D tColor,tDepth; uniform vec3 uSunUV; uniform float uAspect;
void main(){
  if(uSunUV.z<=0.){ gl_FragColor=vec4(0.); return; }
  vec2 dl=(uSunUV.xy-vUv); float j=ign(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.;
  for(int i=0;i<36;i++){ vec2 u=vUv+dl*(float(i)+j)/36.*.92; float sky=step(.99999,texture2D(tDepth,u).x);
    vec2 q=(u-uSunUV.xy)*vec2(uAspect,1.); float near=exp(-dot(q,q)*9.);
    c+=min(texture2D(tColor,u).rgb,vec3(14.))*sky*near*w; w*=.965; }
  gl_FragColor=vec4(c/36.*uSunUV.z,1.);
}`,r0=`
varying vec2 vUv; ${v1}
uniform sampler2D tColor,tBloom,tShaft; uniform vec2 uRes; uniform float uExposure,uSat,uContrast,uBloom,uVig,uFade,uGrain,uAspect,uFlash,uLens,uCA; uniform vec3 uShadowTint,uHighTint;
vec3 agxC(vec3 x){ vec3 x2=x*x,x4=x2*x2; return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232; }
vec3 agx(vec3 c){
  const mat3 toR=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956), fromR=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
  const mat3 ins=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);
  const mat3 outs=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
  c=ins*(toR*c); c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.); c=agxC(c);
  // look: slope / power / saturation in log space
  float l=lum(c); c=pow(max(c,0.),vec3(uContrast)); l=lum(c); c=l+(c-l)*uSat;
  c=outs*c; c=pow(max(c,0.),vec3(2.2)); return clamp(fromR*c,0.,1.);
}
// water on the lens
vec2 drops(vec2 uv,float t,out float m){
  vec2 q=uv*vec2(uAspect,1.)*7.; vec2 i=floor(q), f=fract(q)-.5; vec2 o=vec2(0.); m=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 h=h22(i+g+7.); float lf=fract(h.x*7.+t*(.05+.08*h.y)); float r=.17*h.y*smoothstep(0.,.08,lf)*(1.-smoothstep(.55,1.,lf)); vec2 v=f-g-(h-.5)*.8; float d=length(v*vec2(1.,.86)); float k=smoothstep(r,r*.55,d)*step(.62,h.x); o+=v*k*2.4; m+=k; }
  return o;
}
void main(){
  vec2 uv=vUv; vec2 c=uv-.5; float lm=0.; vec2 lo=vec2(0.);
  if(uLens>.001){ lo=drops(uv,uTime,lm)*uLens; uv-=lo*.12; }
  float r2=dot(c*vec2(uAspect*.6,1.),c*vec2(uAspect*.6,1.)); vec2 ca=c*r2*uCA; vec2 e=1./uRes;
  vec3 col; vec3 m=texture2D(tColor,uv).rgb; col=vec3(texture2D(tColor,uv+ca).r,m.g,texture2D(tColor,uv-ca).b);
  vec3 nb=(texture2D(tColor,uv+vec2(e.x,0.)).rgb+texture2D(tColor,uv-vec2(e.x,0.)).rgb+texture2D(tColor,uv+vec2(0.,e.y)).rgb+texture2D(tColor,uv-vec2(0.,e.y)).rgb)*.25;
  vec3 det=m-nb; float dl=max(lum(m),.02); col+=clamp(det,-dl*.35,dl*.35)*.42;
  col=max(col,0.);
  vec3 bl=texture2D(tBloom,uv).rgb; col=mix(col,bl,uBloom)+bl*vec3(1.,.42,.22)*uBloom*.22; // halation leans red, like film stock
  col+=texture2D(tShaft,uv).rgb;
  col*=1.-lm*.12*uLens;
  col*=uExposure; col+=uFlash*vec3(1.,.82,.6);
  float vig=1.-uVig*smoothstep(.12,1.05,r2*2.2); col*=vig;
  float l=lum(col); float sh=1.-smoothstep(0.,.35,l); col*=mix(vec3(1.),uShadowTint,sh); col*=mix(vec3(1.),uHighTint,smoothstep(.15,1.6,l));
  col=agx(col);
  float g=h12(gl_FragCoord.xy+fract(uTime*7.13+uFrame*.618)*vec2(917.,431.))-.5; float g2=h12(floor(gl_FragCoord.xy*.62)+fract(uFrame*.377)*913.)-.5; float dk=1.-smoothstep(.0,.7,lum(col));
  col=pow(col,vec3(1./2.2)); col+=(g*.65+g2*.5)*uGrain*(.45+.55*dk); 
  col*=uFade;
  gl_FragColor=vec4(col+(h12(gl_FragCoord.yx+uFrame)-.5)/255.,1.);
}`,i0=`varying vec2 vUv; uniform sampler2D tA,tB; uniform float uK; void main(){ vec3 a=texture2D(tA,vUv).rgb; vec3 c=a; if(uK>0.){ vec3 b=texture2D(tB,vUv).rgb; c=sqrt(mix(a*a,b*b,uK)); } gl_FragColor=vec4(c,1.); }`,a0=(e,t)=>{let n=1,r=0;for(;e>0;)n/=t,r+=e%t*n,e=Math.floor(e/t);return r},X=e=>({value:e}),o0=class{constructor(e){this.r=e,this.frame=0;let t=(e={})=>new er(4,4,{type:_,depthBuffer:!1,minFilter:s,magFilter:s,...e});this.scene=t({depthBuffer:!0}),this.scene.depthTexture=new tl(4,4,g),this.scene.depthTexture.minFilter=this.scene.depthTexture.magFilter=i,this.comp=t(),this.hA=t(),this.hB=t(),this.dofOut=t(),this.ao=t({type:u}),this.vol=t(),this.coc=t(),this.dof=t(),this.ldr=t({type:u}),this.frozen=t({type:u}),this.dissolveT=0,this.dissolveLen=1,this.shaft=t(),this.down=Array.from({length:6},()=>t()),this.up=Array.from({length:5},()=>t()),this.prevVP=new U,this.curVP=new U,this.invVP=new U,this.reset=!0,this.black=new ec(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0;let n={tDepth:X(this.scene.depthTexture),uInvVP:X(this.invVP),uNF:X(new B)};this.d=n,this.pAO=new m1(b1,{...K,...n,uRes:X(new B),uProjK:X(1)}),this.pVol=new m1(x1,{...K,...n,tShadow:X(null),uShadowMat:X(new U),uSunVol:X(0)}),this.pComp=new m1(S1,{...K,...n,tColor:X(this.scene.texture),tAO:X(this.ao.texture),tVol:X(this.vol.texture),uHalf:X(new B),uAOAmt:X(.9)}),this.pTAA=new m1(C1,{...n,tColor:X(this.comp.texture),tHist:X(null),uPrevVP:X(this.prevVP),uCurVP:X(this.curVP),uRes:X(new B),uReset:X(1)});let r={uFocus:X(10),uAp:X(0),uMaxC:X(.024)};this.lens=r,this.pCoc=new m1(w1,{...n,...r,tColor:X(null),uRes:X(new B)}),this.pDof=new m1(T1,{...r,tCoc:X(this.coc.texture),uRes:X(new B),uFrame:K.uFrame}),this.pMix=new m1(E1,{...n,...r,tColor:X(null),tDof:X(this.dof.texture),uRes:X(new B)}),this.pDown=new m1(e0,{tColor:X(null),uTexel:X(new B),uFirst:X(0)}),this.pUp=new m1(t0,{tColor:X(null),tBase:X(null),uTexel:X(new B),uMix:X(.6)}),this.pShaft=new m1(n0,{...K,tColor:X(null),tDepth:n.tDepth,uSunUV:X(new V),uAspect:X(1)}),this.grade={uExposure:X(1),uSat:X(1.15),uContrast:X(1.2),uBloom:X(.12),uVig:X(.5),uFade:X(1),uGrain:X(.035),uFlash:X(0),uLens:X(0),uCA:X(.006),uShadowTint:X(new W(.9,1.02,1.08)),uHighTint:X(new W(1.05,1,.94)),uAspect:X(1)},this.pFinal=new m1(r0,{...K,...this.grade,tColor:X(null),tBloom:X(this.up[0].texture),tShaft:X(this.shaft.texture),uRes:X(new B)}),this.pPresent=new m1(i0,{tA:X(null),tB:X(null),uK:X(0)}),this.shaftStrength=0,this.sunVol=0,this.dofEnabled=!0,this._v=new Tn}setSize(e,t){if(e=Math.max(8,e|0),t=Math.max(8,t|0),e===this.w&&t===this.h)return;this.w=e,this.h=t;let n=e+1>>1,r=t+1>>1;this.hw=n,this.hh=r;for(let n of[this.scene,this.comp,this.hA,this.hB,this.dofOut,this.ldr,this.frozen])n.setSize(e,t);this.dissolveT=0;for(let e of[this.ao,this.vol,this.coc,this.dof])e.setSize(n,r);this.shaft.setSize(n>>1,r>>1);let i=n,a=r;this.down.forEach((e,t)=>{e.setSize(Math.max(2,i),Math.max(2,a)),t<5&&this.up[t].setSize(Math.max(2,i),Math.max(2,a)),i>>=1,a>>=1});for(let n of[this.pTAA,this.pFinal])n.uniforms.uRes.value.set(e,t);for(let e of[this.pAO,this.pCoc,this.pDof,this.pMix])e.uniforms.uRes.value.set(n,r);this.pComp.uniforms.uHalf.value.set(n,r),this.reset=!0}dissolve(e){e<=0?this.dissolveT=0:([this.ldr,this.frozen]=[this.frozen,this.ldr],this.dissolveT=this.dissolveLen=e)}begin(e){e.updateMatrixWorld(),e.updateProjectionMatrix(),this.curVP.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let t=this.frame%16+1;e.projectionMatrix.elements[8]+=(a0(t,2)-.5)*2/this.w,e.projectionMatrix.elements[9]+=(a0(t,3)-.5)*2/this.h,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),this.invVP.multiplyMatrices(e.matrixWorld,e.projectionMatrixInverse)}finish(e,t,n=0,r=null){let i=this.r;this.d.uNF.value.set(e.near,e.far),this.pAO.uniforms.uProjK.value=.5/Math.tan(e.fov*Math.PI/360),this.pAO.render(i,this.ao);let a=t.shadow.map;this.pVol.uniforms.tShadow.value=a?a.depthTexture:null,this.pVol.uniforms.uShadowMat.value.copy(t.shadow.matrix),this.pVol.uniforms.uSunVol.value=a?this.sunVol:0,this.pVol.render(i,this.vol),this.pComp.render(i,this.comp),this.pTAA.uniforms.tHist.value=this.hB.texture,this.pTAA.uniforms.uReset.value=+!!this.reset,this.pTAA.render(i,this.hA);let o=this.hA;this.dofEnabled&&this.lens.uAp.value>6e-4&&(this.pCoc.uniforms.tColor.value=o.texture,this.pCoc.render(i,this.coc),this.pDof.render(i,this.dof),this.pMix.uniforms.tColor.value=o.texture,this.pMix.render(i,this.dofOut),o=this.dofOut);let s=o;this.down.forEach((e,t)=>{let n=this.pDown.uniforms;n.tColor.value=s.texture,n.uTexel.value.set(1/s.width,1/s.height),n.uFirst.value=+(t===0),this.pDown.render(i,e),s=e});let c=this.down[5];for(let e=4;e>=0;e--){let t=this.pUp.uniforms;t.tColor.value=c.texture,t.tBase.value=this.down[e].texture,t.uTexel.value.set(1/c.width,1/c.height),t.uMix.value=.62,this.pUp.render(i,this.up[e]),c=this.up[e]}let l=this._v.set(K.uSunDir.value.x,K.uSunDir.value.y,K.uSunDir.value.z,0).applyMatrix4(this.curVP),u=this.pShaft.uniforms;if(l.w>0&&this.shaftStrength>.001){let e=l.x/l.w*.5+.5,t=l.y/l.w*.5+.5,n=Math.max(Math.abs(e-.5),Math.abs(t-.5))-.5;u.uSunUV.value.set(e,t,this.shaftStrength*Math.max(0,1-Math.max(0,n)*2.5))}else u.uSunUV.value.z=0;u.tColor.value=this.hA.texture,u.uAspect.value=this.w/this.h,this.pShaft.render(i,this.shaft),this.grade.uAspect.value=this.w/this.h,this.pFinal.uniforms.tColor.value=o.texture,this.pFinal.render(i,this.ldr),this.dissolveT=Math.max(0,this.dissolveT-n);let d=this.dissolveT/this.dissolveLen,f=this.pPresent.uniforms;f.tA.value=this.ldr.texture,f.tB.value=this.frozen.texture,f.uK.value=d*d*(3-2*d),this.pPresent.render(i,r),[this.hA,this.hB]=[this.hB,this.hA],this.prevVP.copy(this.curVP),this.reset=!1,this.frame++,K.uFrame.value=this.frame}},s0=new ho,c0=new Tn,l0=new Tn,u0=new V,d0=new V,f0=new V,p0=new U,m0=class{constructor(){this.camera=new cd,this.rt=new er(4,4,{type:_,generateMipmaps:!0,minFilter:l,magFilter:s}),K.uReflTex.value=this.rt.texture}setSize(e,t){this.rt.setSize(Math.max(4,e|0),Math.max(4,t|0)),K.uReflRes.value.set(e,t)}render(e,t,n,r){let i=this.camera;u0.setFromMatrixPosition(n.matrixWorld),p0.extractRotation(n.matrixWorld),d0.set(0,0,-1).applyMatrix4(p0).add(u0),f0.set(d0.x,-d0.y,d0.z),i.position.set(u0.x,-u0.y,u0.z),i.up.set(0,1,0).applyMatrix4(p0),i.up.y*=-1,i.up.negate(),i.lookAt(f0),i.near=n.near,i.far=n.far,i.aspect=n.aspect,i.fov=n.fov,i.updateMatrixWorld(),i.updateProjectionMatrix(),K.uReflMat.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(i.projectionMatrix).multiply(i.matrixWorldInverse),s0.setFromNormalAndCoplanarPoint(d0.set(0,1,0),f0.set(0,-.02,0)),s0.applyMatrix4(i.matrixWorldInverse),c0.set(s0.normal.x,s0.normal.y,s0.normal.z,s0.constant);let a=i.projectionMatrix.elements;l0.x=(Math.sign(c0.x)+a[8])/a[0],l0.y=(Math.sign(c0.y)+a[9])/a[5],l0.z=-1,l0.w=(1+a[10])/a[14],c0.multiplyScalar(2/c0.dot(l0)),a[2]=c0.x,a[6]=c0.y,a[10]=c0.z+1,a[14]=c0.w,i.projectionMatrixInverse.copy(i.projectionMatrix).invert();let o=r.map(e=>e.visible);r.forEach(e=>e.visible=!1),K.uReflPass.value=1,K.uCamPos.value.copy(i.position),e.setRenderTarget(this.rt),e.clear(),e.render(t,i),K.uReflPass.value=0,K.uCamPos.value.copy(u0),r.forEach((e,t)=>e.visible=o[t])}},h0=new V,g0=new V,_0=class{constructor(){this.lights=[],this.active=[]}add(e){let t={pos:new V(...e.pos),color:new W(...e.color),radius:e.radius??14,power:e.power??1,vol:e.vol??.5,group:e.group??-1,interior:!!e.interior,master:e.master??`neon`,prio:e.prio??1,vis:0,level:1};return this.lights.push(t),t}updateFlicker(e){let t=K.uFl.value;t[0]=1,t[1]=.86+.14*u1(e*3,1);for(let n=2;n<8;n++){let r=u1(e*(.35+n*.07),n*3.3),i=Math.sin(Math.floor(e*(13+n*2))*(12.9898+n)*78.233)*43758.5453,a=i-Math.floor(i);t[n]=r>.1+(n-2)*.06?a>.42?1:.12:r<-.55?.03:.9+.1*a}}update(e,t,n){let r=K.uNeon.value,i=h0.setFromMatrixPosition(e.matrixWorld);g0.set(0,0,-1).transformDirection(e.matrixWorld);for(let e of this.lights){e.eff=e.power*e.level*(e.master===`neon`?r:1);let t=e.pos.x-i.x,n=e.pos.y-i.y,a=e.pos.z-i.z,o=Math.hypot(t,n,a),s=(t*g0.x+n*g0.y+a*g0.z)/Math.max(o,.01);e.score=e.eff<=.001?0:e.prio*(e.power*e.radius)*(.55+.45*q(s*1.6+.7))/(6+o*o*.035+o*.4)}let a=this.lights.filter(e=>e.score>.004).sort((e,t)=>t.score-e.score),o=new Set(a.slice(0,12));for(let e of this.lights){let r=+!!o.has(e);e.vis=n?r:e.vis+q(r-e.vis,-t*1.8,t*1.8)}let s=this.lights.filter(e=>e.vis>.003&&e.eff>5e-4).sort((e,t)=>t.vis*t.score-e.vis*e.score).slice(0,14);for(let e=0;e<14;e++){let t=K.uLP.value[e],n=K.uLC.value[e],r=s[e];if(!r){t.set(0,0,0,0),n.set(0,0,0,0);continue}let i=r.eff*r.vis*(r.group>=0?K.uFl.value[r.group]:1);t.set(r.pos.x,r.pos.y,r.pos.z,r.interior?-r.radius:r.radius),n.set(r.color.r*i,r.color.g*i,r.color.b*i,r.vol)}this.on=s}},v0=class{constructor(e){let t=this.renderer=new e1({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1,depth:!1});t.toneMapping=0,t.outputColorSpace=mt,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.info.autoReset=!1,t.setPixelRatio(1),t.setClearColor(0,1),K.uNoise.value=g1(t),K.uNoise3D.value=_1(),this.scene=new pi,this.scene.matrixWorldAutoUpdate=!0,this.camera=new cd(35,16/9,.2,6e3),this.camera.layers.enable(1),this.key=new pd(0xffffff,1),this.key.castShadow=!0,this.key.shadow.mapSize.set(3072,3072),this.key.shadow.bias=-4e-4,this.key.shadow.normalBias=.05,this.key.shadow.radius=1.6,this.keyDir=new V(0,1,0),this.scene.add(this.key,this.key.target),this.shadowBox={center:new V,size:60,depth:400},this.spot=new ud(0xffffff,0,60,.6,.7,2),this.spot.castShadow=!0,this.spot.shadow.mapSize.set(1024,1024),this.spot.shadow.bias=-6e-4,this.spot.shadow.normalBias=.02,this.spot.shadow.radius=3,this.spot.shadow.camera.near=.1,this.scene.add(this.spot,this.spot.target),this.post=new o0(t),this.reflection=new m0,this.pool=new _0,this.reflHide=[],this.reflect=0,this.scale=1,this.maxPixels=26e5,this.ema=14,this.hold=0,this.adaptive=!0,this.shadowTick=0,this.shadowEvery=1,this._key=``}resize(e,t,n){this.cssW=e,this.cssH=t,this.dpr=n;let r=e*t*n*n,i=Math.min(1,Math.sqrt(this.maxPixels/r))*n*this.scale,a=Math.max(320,Math.round(e*i)),o=Math.max(180,Math.round(t*i));this.renderer.setSize(a,o,!1),this.post.setSize(a,o),this.reflection.setSize(a*.5,o*.5),this.camera.aspect=e/t,this.pw=a,this.ph=o}adapt(e){if(!this.adaptive||e>250||(this.ema+=(e-this.ema)*.05,this.hold-->0))return;let t=this.scale;this.ema>21?t*=.88:this.ema<12.5&&t<1&&(t*=1.08),t=q(t,.5,1),Math.abs(t-this.scale)>.01?(this.scale=t,this.resize(this.cssW,this.cssH,this.dpr),this.hold=120):this.hold=20}render(e,t){let{renderer:n,scene:r,camera:i,post:a}=this;n.info.reset(),i.updateMatrixWorld(),K.uCamPos.value.setFromMatrixPosition(i.matrixWorld),this.pool.update(i,e,t),t&&(a.reset=!0);let o=this.shadowBox,s=this.key.shadow.camera,c=o.size*2/this.key.shadow.mapSize.x*8,l=Math.round(o.center.x/c)*c,u=Math.round(o.center.y/c)*c,d=Math.round(o.center.z/c)*c;this.key.target.position.set(l,u,d),this.key.position.copy(this.keyDir).multiplyScalar(o.depth).add(this.key.target.position),(s.right!==o.size||s.far!==o.depth*2)&&(s.left=s.bottom=-o.size,s.right=s.top=o.size,s.near=1,s.far=o.depth*2,s.updateProjectionMatrix(),this.key.shadow.normalBias=Math.max(.03,o.size*.0011)),(t||this.shadowTick++%this.shadowEvery===0)&&(n.shadowMap.needsUpdate=!0),K.uReflOn.value=this.reflect,this.reflect>.001&&this.reflection.render(n,r,i,this.reflHide),a.begin(i),n.setRenderTarget(a.scene),n.clear(),n.render(r,i),this.stats={calls:n.info.render.calls,tris:n.info.render.triangles},a.finish(i,this.key,e)}},y0=`
varying vec3 vWPos;
${v1}

void localLights(vec3 P, vec3 N, vec3 V, float rough, vec3 F0, float wrap, out vec3 diff, out vec3 spec){
  diff=vec3(0.); spec=vec3(0.);
  bool ins=inRoom(P);
  float a=max(rough*rough,.004), a2=a*a;
  float nv=max(dot(N,V),1e-3);
  for(int i=0;i<NL;i++){
    vec4 lp=uLP[i]; vec3 lc=uLC[i].rgb;
    if(lp.w==0.) continue;
    if((lp.w<0.)!=ins) continue;
    float r=abs(lp.w);
    vec3 L=lp.xyz-P; float d2=dot(L,L);
    float w=d2/(r*r); w=sat1(1.-w*w); if(w<=0.) continue;
    float at=w*w/(d2+.35);
    L*=inversesqrt(d2);
    float nl=dot(N,L);
    diff+=lc*at*sat1((nl+wrap)/(1.+wrap));
    if(nl>0.){
      vec3 H=normalize(L+V); float nh=sat1(dot(N,H)), lh=sat1(dot(L,H));
      float dd=nh*nh*(a2-1.)+1.; float D=min(a2/(3.14159*dd*dd),60.);
      float vis=.5/mix(2.*nl*nv,nl+nv,a);
      spec+=lc*at*nl*D*vis*(F0+(1.-F0)*pow(1.-lh,5.));
    }
  }
  diff*=.31831;
}

struct Surf { vec3 albedo; float rough; float metal; vec3 N; vec3 emissive; float ao; float trans; float spec; };

// bump from a scalar height (metres) using screen derivatives, in world space
vec3 bumpN(vec3 N, vec3 P, float h, float amt){
  vec3 dpx=dFdx(P), dpy=dFdy(P); float dhx=dFdx(h), dhy=dFdy(h);
  vec3 r1=cross(dpy,N), r2=cross(N,dpx); float det=dot(dpx,r1);
  vec3 g=sign(det)*(dhx*r1+dhy*r2);
  return normalize(max(abs(det),1e-9)*N-g*amt);
}
float canyon(vec3 P){ return mix(.42,1.,smoothstep(-5.,120.,P.y)); }
vec3 envRefl(vec3 R,float rough,vec3 P){
  if(inRoom(P)) return uRoomAmb*1.6;
  vec3 sky=skyBase(normalize(vec3(R.x,max(R.y,.01),R.z)));
  float az=atan(R.z,R.x);
  float sil=nz(vec2(az*.55+P.x*.0004,.21+P.z*.0002)).r*.8+nz(vec2(az*2.3,.63)).g*.25;
  float edge=clamp((95.-P.y)/125.,-.12,.72)*(.35+.9*sil);
  vec3 q=P+R*70.;
  vec3 city=fogTint(R)*.42+cityGlow(vec3(q.x,max(q.y,2.),q.z))*.30;
  float soft=.05+rough*.55;
  return mix(city,sky,smoothstep(edge-soft,edge+soft,R.y));
}
`,b0=`
  vec3 wN=normalize((vec4(normal,0.)*viewMatrix).xyz);
  vec3 wV=normalize(uCamPos-vWPos);
  Surf S; S.albedo=diffuseColor.rgb; S.rough=roughnessFactor; S.metal=metalnessFactor; S.N=wN;
  S.emissive=totalEmissiveRadiance; S.ao=1.; S.trans=0.; S.spec=1.;
  surf(S,vWPos,wV);
  // where the normal varies inside one pixel the highlight must widen, or wet bumps flash as the camera moves
  vec3 dnx=dFdx(S.N), dny=dFdy(S.N); float rr=clamp(S.rough,.03,1.); rr*=rr; rr=sqrt(rr*rr+min(.5*(dot(dnx,dnx)+dot(dny,dny)),.18));
  diffuseColor.rgb=S.albedo; roughnessFactor=min(sqrt(rr),1.); metalnessFactor=S.metal;
  normal=normalize((viewMatrix*vec4(S.N,0.)).xyz);
  totalEmissiveRadiance=S.emissive;
`,x0=`
  {
    vec3 F0=material.specularColorBlended; vec3 ld,ls;
    localLights(vWPos,S.N,wV,material.roughness,F0,WRAP,ld,ls);
    bool ins=inRoom(vWPos);
    vec3 amb=ins? uRoomAmb*(.75+.5*(S.N.y*.5+.5)) : mix(uAmbGround,uAmbSky,S.N.y*.5+.5)*canyon(vWPos)+cityGlow(vWPos)*.05;
    reflectedLight.indirectDiffuse+=amb*material.diffuseContribution*S.ao;
    reflectedLight.directDiffuse+=ld*material.diffuseContribution*S.ao;
    vec3 R=reflect(-wV,S.N);
    vec3 env=envRefl(R,material.roughness,vWPos);
    reflectedLight.indirectSpecular+=env*(F0*material.dfg.x+material.specularF90*material.dfg.y)*S.ao*S.spec;
    reflectedLight.directSpecular=(reflectedLight.directSpecular+ls)*S.spec;
    #if NUM_DIR_LIGHTS > 0
    if(S.trans>0.){
      float bl=pow(sat1(dot(-wV,uSunDir)),3.)*.9+.25*sat1(dot(-S.N,uSunDir));
      reflectedLight.directDiffuse+=directLight.color*bl*S.trans*S.albedo*vec3(1.2,1.25,.5);
    }
    #endif
  }
`,S0=0;function C0(e){let{surface:t=`void surf(inout Surf s, vec3 P, vec3 V){}`,fragPars:n=``,vertexPars:r=``,vertexNormal:i=``,vertexPos:a=``,vertexEnd:o=``,uniforms:s={},params:c={},defines:l={},wrap:u=.18}=e,d=new eu({roughness:.8,metalness:0,...c});d.defines={...d.defines,...l,WRAP:u.toFixed(3)};let f=`tll`+S0++,p=(e,t)=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${t?`varying vec3 vWPos;`:``}
uniform float uTime; uniform float uWind;
${r}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${a}`),t&&(e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${i}`).replace(`#include <fog_vertex>`,`
          vec4 wp0=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            wp0=instanceMatrix*wp0;
          #endif
          vWPos=(modelMatrix*wp0).xyz;
          ${o}`))};return d.onBeforeCompile=e=>{Object.assign(e.uniforms,K,s),p(e,!0),e.fragmentShader=e.fragmentShader.replace(`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
${y0}
${n}
${t}`).replace(`#include <emissivemap_fragment>`,b0).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
${x0}`).replace(`#include <fog_fragment>`,`gl_FragColor.rgb=applyFog(gl_FragColor.rgb,vWPos);`)},d.customProgramCacheKey=()=>f,d.makeDepth=()=>{let e=new tu({side:c.side??0});return e.defines={...l},e.onBeforeCompile=e=>{Object.assign(e.uniforms,K,s),p(e,!1)},e.customProgramCacheKey=()=>f+`d`,e},d}var Z={CONCRETE:0,FACADE:1,GLASS:2,METAL:3,RUST:4,EMISSIVE:5,SHUTTER:6,SHOP:7,WOOD:8,FABRIC:9,PLASTER:10,DARK:11,BOOKS:12,PAVING:13,PHOTO:14},w0=`
attribute vec4 aStyle; // type, seed, variant, moss/lights
attribute vec4 aShape; // taper x, taper z, bevel radius, extra
varying vec4 vFace; // u, v, half u, half v (metres on this face)
flat varying vec4 vStyle; flat varying vec4 vShape;
flat varying vec3 vFT; flat varying vec3 vFB; varying float vRad;
`,T0=`
#ifndef CYL
  objectNormal.y+=abs(objectNormal.x)*.5*(1.-aShape.x)+abs(objectNormal.z)*.5*(1.-aShape.y);
  if(abs(normal.y)>.5) objectNormal=normal;
#endif
`,E0=`
  transformed.x*=mix(1.,aShape.x,position.y+.5);
  transformed.z*=mix(1.,aShape.y,position.y+.5);
`,ev=`
  {
    mat3 im3=mat3(instanceMatrix);
    vec3 sc=vec3(length(im3[0]),length(im3[1]),length(im3[2]));
    vec3 lp=transformed*sc; vec3 n0=abs(normal); vec3 t,b;
    vStyle=aStyle; vShape=aShape; vRad=0.;
    #ifdef CYL
      if(n0.y>.5){ t=vec3(1,0,0); b=vec3(0,0,1); vFace=vec4(lp.x,lp.z,sc.x*.5,sc.z*.5); }
      else { t=vec3(-normal.z,0,normal.x); b=vec3(0,1,0); vFace=vec4(uv.x*3.14159*sc.x,lp.y,1e3,sc.y*.5); }
    #else
      float hx=sc.x*.5*mix(1.,aShape.x,position.y+.5), hz=sc.z*.5*mix(1.,aShape.y,position.y+.5);
      if(n0.y>.5){ t=vec3(1,0,0); b=vec3(0,0,1); vFace=vec4(lp.x,lp.z,hx,hz); }
      else if(n0.x>.5){ t=vec3(0,0,1); b=vec3(0,1,0); vFace=vec4(lp.z,lp.y,hz,sc.y*.5); }
      else { t=vec3(1,0,0); b=vec3(0,1,0); vFace=vec4(lp.x,lp.y,hx,sc.y*.5); }
    #endif
    vFT=normalize(mat3(modelMatrix)*(im3*(t/sc))); vFB=normalize(mat3(modelMatrix)*(im3*(b/sc)));
  }
`,tv=`
varying vec4 vFace; flat varying vec4 vStyle; flat varying vec4 vShape; flat varying vec3 vFT; flat varying vec3 vFB; varying float vRad;

float lineAA(float x,float w,float fw){ return 1.-smoothstep(w,w+fw,abs(x)); }
// 1 inside [m,1-m]
float boxAA(vec2 f,vec2 m,vec2 fw){ vec2 a=smoothstep(m-fw,m+fw,f)*(1.-smoothstep(1.-m-fw,1.-m+fw,f)); return a.x*a.y; }

vec3 neonHue(float v){
  if(v<.5) return vec3(1.,.42,.13); if(v<1.5) return vec3(.12,.85,.95); if(v<2.5) return vec3(1.,.12,.28);
  if(v<3.5) return vec3(.95,.85,.68); if(v<4.5) return vec3(.32,.42,1.); if(v<5.5) return vec3(1.,.09,.04); return vec3(.35,1.,.55);
}
float flick(float seed){
  float k=h11(seed*91.7);
  float t=uTime;
  if(k<.55) return 1.;
  float a=step(.18,h11(floor(t*11.)+seed*37.)); float b=smoothstep(.25,.6,nz(vec2(t*.031+seed*3.1,seed*7.7)).r);
  return mix(.12,1.,a*b);
}

// a dim, long-abandoned room behind a pane
vec3 interior(vec2 f,vec2 cell,vec3 vd,float seed,float lit,vec3 litCol){
  // vd: view direction into the room in (T,B,-N) space; f in [0,1]
  vec3 rs=vec3(cell,4.6); vec3 ro=vec3(f*cell,0.); vec3 rd=vd; rd.z=max(rd.z,.05);
  vec3 inv=1./(rd+sign(rd)*1e-4);
  vec3 tt=(step(0.,rd)*rs-ro)*inv; float t=min(tt.x,min(tt.y,tt.z)); vec3 h=ro+rd*t; vec3 q=h/rs;
  float dep=q.z; vec3 c=vec3(.5,.48,.44);
  float shade=1.;
  if(t==tt.y) shade=rd.y>0.? .85:.45; else if(t==tt.z){ shade=.7; float sh=step(.55,fract(q.x*2.7+seed))*step(q.y,.62*h11(seed+floor(q.x*2.7))); shade*=mix(1.,.35,sh); }
  else shade=.55;
  float lamp=1./(1.+3.*distance(h,vec3(rs.x*.5,rs.y*.95,2.4)));
  vec3 day=uAmbSky*exp(-dep*2.4)*.55;
  return c*shade*(day+litCol*lit*lamp*2.2);
}
`,nv=`
float mossH(vec2 q){ vec2 a=vec2(q.x*.83+q.y*.56,q.y*.83-q.x*.56), b=vec2(q.x*.31-q.y*.95,q.y*.31+q.x*.95); q+=.09*(nz(q*.37).ba-.5); return nz(a*1.31+q*.4).r*.9+nz(b*2.17+.37).g*.65+nz(a*.47).b*.8; } // turned and warped so its tiling never lines up
void surf(inout Surf s, vec3 P, vec3 V){
  float type=floor(vStyle.x+.5), seed=vStyle.y, var=vStyle.z, mossK=vStyle.w;
  vec3 N=s.N, T=vFT, B=vFB; bool top=abs(N.y)>.7;
  vec2 lo=vFace.xy, hf=vFace.zw;
  vec2 uv=top? P.xz : vec2(lo.x+seed*131.,P.y);
  float dist=length(uCamPos-P);
  float px=max(length(fwidth(lo)),1e-5); // metres per pixel
  float near=1.-smoothstep(25.,90.,dist);

  vec4 nA=nz(uv*.027+seed), nB=nz(uv*.19+seed*3.); vec4 nC=near>0.? nz(uv*1.1):vec4(.5);
  float grime=nA.r, mid=nB.g, fine=mix(.5,nC.r,near);
  float streak=nz(vec2(uv.x*.23+seed*5.,uv.y*.011)).g;
  float dTop=hf.y-lo.y; // distance below the top edge of this face
  float h=0.; float bumpAmt=0.; float wetSheen=0.;

  if(type==0.){ // board-marked concrete
    vec3 base=mix(vec3(.20,.205,.205),vec3(.31,.30,.28),h11(seed*7.3)); if(var==1.) base*=.55; if(var==2.) base=vec3(.42,.40,.36);
    s.albedo=base*(.55+.75*grime)*(.8+.4*mid)*(.85+.3*fine);
    vec2 pg=vec2(uv.x/3.2,uv.y/1.65); vec2 pf=fract(pg); vec2 fw=vec2(px/3.2,px/1.65);
    float jn=max(lineAA(min(pf.x,1.-pf.x),.004,fw.x*1.5),lineAA(min(pf.y,1.-pf.y),.007,fw.y*1.5))*(1.-smoothstep(.02,.12,px));
    float pv=h12(floor(pg)+seed*13.); s.albedo*=.9+.2*pv; s.albedo*=1.-.45*jn;
    vec2 bh=abs(pf-.5)-vec2(.38,.32); float hole=1.-smoothstep(.0,.012,length(bh*vec2(3.2,1.65))-.028); s.albedo*=1.-.6*hole*near;
    if(!top) s.albedo*=mix(1.,.38,smoothstep(.45,.75,streak)*(.4+.6*exp(-dTop*.06)));
    h=fine*.010+mid*.02-jn*.02-hole*.02; bumpAmt=near; s.rough=.88-.2*mid;
  }
  else if(type==1.||type==2.||type==7.){
    // window grids -----------------------------------------------------------------
    float k=h11(seed*3.1+1.7);
    vec2 cell,mar; vec3 frameC;
    if(type==1.){ cell=vec2(mix(1.5,2.9,k),3.1); mar=vec2(mix(.14,.3,h11(seed*9.)),mix(.17,.3,h11(seed*5.))); frameC=mix(vec3(.19,.195,.2),vec3(.30,.28,.25),h11(seed*7.3)); }
    else if(type==2.){ cell=vec2(mix(1.2,1.8,k),3.1); mar=vec2(.035,.055); frameC=vec3(.055,.06,.065); }
    else { cell=vec2(2.4,3.6); mar=vec2(.03,.03); frameC=vec3(.04); }
    if(var==1.) cell.x*=3.; // ribbon windows
    vec2 g=uv/cell; vec2 id=floor(g), f=fract(g); vec2 fw=fwidth(g)+1e-5;
    float fade=smoothstep(.28,.75,max(fw.x,fw.y));
    float glass=mix(boxAA(f,mar,fw),(1.-2.*mar.x)*(1.-2.*mar.y),fade);
    if(top) glass=0.;
    float r1=h12(id+seed*57.), r2=h12(id*1.7+seed*17.+3.);
    // recess: the head of the opening shades the glass
    float rec=smoothstep(0.,.35,(1.-mar.y-f.y)*cell.y)*smoothstep(0.,.2,(f.x-mar.x)*cell.x+.1);
    vec3 wall=frameC*(.55+.75*grime)*(.8+.4*mid)*(.88+.24*fine);
    wall*=mix(1.,.36,smoothstep(.42,.75,streak));
    float sill=smoothstep(mar.y*.55,mar.y,f.y)*step(f.y,mar.y); wall*=1.+.35*sill*(1.-fade);
    // spandrel lines between floors
    float fl=lineAA(min(f.y,1.-f.y),.012,fw.y*1.5)*(1.-fade); wall*=1.-.4*fl;
    // power that never fully went out
    float floorLit=step(.86,h12(vec2(floor(id.x/6.),id.y)+seed*3.)); float p=mossK<0.? -mossK:.0065;
    float lit=step(1.-p*(1.+9.*floorLit),r1)*uNeon; lit*=.55+.45*sin(uTime*(2.+9.*r2)+r2*50.)*step(.8,r2);
    lit=max(lit,0.)*(.25+.75*r2);
    vec3 litC=r2<.6? vec3(1.,.62,.28):(r2<.85? vec3(.55,.85,1.):vec3(1.,.3,.2));
    float broken=type==7.? step(.55,r1):step(.86,r2); // panes lost to the weather
    vec3 vd=vec3(dot(-V,T),dot(-V,B),abs(dot(-V,N)));
    vec3 inn; if(fade<.99&&uReflPass<.5&&dist<260.) inn=interior(f,cell,vd,r1*40.,lit,litC*3.); else inn=litC*lit*1.1*glass+uAmbSky*.03;
    if(fade>0.) inn=mix(inn,litC*lit*.8+uAmbSky*.03,fade);
    float jag=0.; if(broken>.5&&near>0.){ float e=nz(f*.35+r1*9.).a; jag=smoothstep(.02,.05,min(min(f.x-mar.x,1.-mar.x-f.x)*cell.x,min(f.y-mar.y,1.-mar.y-f.y)*cell.y)-e*.9+.15); }
    float pane=glass*(1.-broken*mix(1.,jag,near));
    float dirt=smoothstep(.35,.8,nz(uv*.33+seed).r)*.7+.25*smoothstep(.5,.9,streak);
    s.albedo=mix(wall,vec3(.05,.055,.055)*dirt,glass);
    s.rough=mix(.82,mix(.07,.55,dirt),pane); s.rough=mix(s.rough,.9,glass*(1.-pane/max(glass,1e-3)));
    s.spec=mix(1.,.25,glass-pane);
    s.metal=0.;
    // each pane sits at a slightly different angle: reflections break up like a real curtain wall
    vec3 Ng=normalize(N+T*(r1-.5)*.035+B*(r2-.5)*.035+T*(nz(uv*.05).r-.5)*.02);
    s.N=normalize(mix(N,Ng,pane));
    s.emissive=inn*glass*mix(1.,.55,dirt)*rec;
    s.ao=mix(1.,rec,glass*.8);
    if(type==2.){ s.albedo=mix(s.albedo,vec3(.02,.03,.035),.5*pane); }
    h=(1.-glass)*.02+fine*.006*(1.-glass); bumpAmt=near*(1.-fade)*.5;
  }
  else if(type==3.||type==4.){ // painted / corroded steel
    vec3 paint=vec3(.13,.14,.145);
    if(var==1.) paint=vec3(.34,.33,.30); else if(var==2.) paint=vec3(.30,.105,.045); else if(var==3.) paint=vec3(.05,.12,.13); else if(var==4.) paint=vec3(.42,.27,.05); else if(var==5.) paint=vec3(.03);
    float rust=smoothstep(.50,.72,nB.r*.6+grime*.45+(type==4.? .22:0.)-.02);
    rust=max(rust,smoothstep(.55,.7,streak)*.55);
    vec3 rc=mix(vec3(.17,.062,.024),vec3(.30,.13,.05),fine);
    vec2 pg=uv/vec2(1.6,2.2); vec2 pf=fract(pg); float jn=type==3.? max(lineAA(min(pf.x,1.-pf.x),.006,px/1.6),lineAA(min(pf.y,1.-pf.y),.005,px/2.2))*(1.-smoothstep(.02,.1,px))*step(1.2,min(hf.x,hf.y)):0.;
    s.albedo=mix(paint*(.65+.5*mid+.2*h12(floor(pg)+seed)),rc,rust)*(1.-.5*jn);
    s.metal=mix(.55,.1,rust); s.rough=mix(.42+.25*fine,.85,rust);
    h=rust*fine*.01-jn*.012; bumpAmt=near;
  }
  else if(type==5.){ // luminous strips
    float fl=flick(seed)*uNeon; vec3 c=neonHue(var);
    float tube=top?0.:1.-smoothstep(.2,1.,abs(lo.y)/max(hf.y,.001))*.5;
    s.albedo=vec3(.03); s.emissive=c*fl*tube*mossK; s.rough=.3;
  }
  else if(type==6.){ // roller shutter with ghosted graffiti
    float w=.5+.5*sin(uv.y*52.); w=mix(w,.5,smoothstep(.012,.05,px));
    float rust=smoothstep(.52,.74,nB.r*.6+grime*.5);
    vec3 paint=mix(vec3(.16,.17,.17),mix(vec3(.10,.17,.18),vec3(.25,.2,.13),h11(seed*2.)),.6);
    float gz=smoothstep(.55,.58,nz(uv*.12+seed*9.).g)-smoothstep(.66,.69,nz(uv*.12+seed*9.).g);
    paint=mix(paint,neonHue(floor(h11(seed)*5.))*.22,gz*.55*step(.45,h11(seed*4.)));
    s.albedo=mix(paint,vec3(.17,.07,.03),rust)*(.5+.6*w); s.rough=.55+.3*rust; s.metal=.35*(1.-rust);
    h=w*.018; bumpAmt=near;
  }
  else if(type==8.){ // timber
    float gr=nz(vec2(lo.x*.6+seed,lo.y*7.+seed)).r; if(hf.y>hf.x) gr=nz(vec2(lo.y*.6+seed,lo.x*7.)).r;
    vec3 c=mix(vec3(.075,.038,.02),vec3(.24,.13,.065),gr); if(var==1.) c=mix(vec3(.28,.25,.20),vec3(.42,.38,.31),gr);
    s.albedo=c*(.6+.6*grime); s.rough=.55+.3*fine; h=gr*.004; bumpAmt=near;
  }
  else if(type==9.){ // cloth
    float wv=.5+.25*sin(lo.x*900.)+.25*sin(lo.y*900.); wv=mix(wv,.5,smoothstep(.001,.004,px));
    vec3 c=var==1.? vec3(.30,.065,.045):var==2.? vec3(.07,.14,.15):var==3.? vec3(.34,.29,.2):vec3(.16,.13,.10);
    s.albedo=c*(.5+.6*mid)*(.75+.5*wv)*(.7+.5*grime); s.rough=.95; h=mid*.05+nz(uv*.6).g*.03+wv*.0006; bumpAmt=near;
  }
  else if(type==10.){ // peeling wallpaper over plaster
    vec2 wp=uv*vec2(2.4,2.4); vec2 wf=fract(wp)-.5; if(mod(floor(wp.x),2.)>.5) wf.y=fract(wp.y+.5)-.5;
    float a=atan(wf.y,wf.x), r=length(wf); float petal=smoothstep(.03,0.,r-.2-.07*cos(a*5.))-smoothstep(.03,0.,r-.12-.05*cos(a*5.+3.));
    vec3 paper=mix(vec3(.30,.235,.165),vec3(.42,.31,.20),petal*.7)*(.7+.5*mid);
    float peel=smoothstep(.56,.585,nz(uv*.11+.31).r*.7+nz(uv*.5).g*.3+.10*smoothstep(1.2,3.4,P.y)); 
    vec3 plaster=vec3(.36,.345,.32)*(.6+.5*fine);
    s.albedo=mix(paper,plaster,peel)*(.55+.6*grime); s.albedo*=mix(1.,.45,smoothstep(.48,.8,streak));
    h=-peel*.03+fine*.003; bumpAmt=near; s.rough=.9;
  }
  else if(type==11.){ s.albedo=vec3(.012); s.rough=.9; s.spec=.3; }
  else if(type==12.){ // rows of books
    float w=.045; float i=floor(lo.x/w+seed*50.), f=fract(lo.x/w+seed*50.); float hh=h11(i*1.31+seed);
    vec3 c=mix(vec3(.22,.05,.035),vec3(.06,.10,.12),h11(i*2.7)); c=mix(c,vec3(.30,.24,.15),step(.6,h11(i*5.1)));
    float on=step(lo.y/hf.y*.5+.5,.62+.36*hh); s.albedo=mix(vec3(.01),c*(.5+.6*sin(f*3.14159))*(.5+.6*grime),on); s.rough=.8;
    if(top) s.albedo=vec3(.2,.17,.12);
  }
  else if(type==13.){ // paving slabs
    vec2 pg=uv/vec2(1.2,.8); pg.x+=.5*mod(floor(pg.y),2.); vec2 pf=fract(pg),fw=vec2(px/1.2,px/.8);
    float jn=max(lineAA(min(pf.x,1.-pf.x),.012,fw.x),lineAA(min(pf.y,1.-pf.y),.016,fw.y)); jn*=1.-smoothstep(.05,.25,px);
    float pv=h12(floor(pg)); s.albedo=vec3(.165,.165,.16)*(.7+.45*pv)*(.6+.6*grime)*(.8+.4*fine);
    float cr=1.-smoothstep(.0,.035,nz(uv*.11).a); cr*=near*step(.4,nA.g);
    s.albedo*=1.-.6*max(jn,cr); s.albedo=mix(s.albedo,vec3(.035,.055,.018),jn*.6*smoothstep(.4,.6,nB.r)*uMoss);
    h=pv*.012-jn*.02-cr*.02+fine*.004; bumpAmt=near; s.rough=.75;
  }
  else if(type==14.){ // framed family photograph, faded almost to nothing
    vec2 q=lo/hf; float fr=step(.82,max(abs(q.x),abs(q.y)));
    float a=smoothstep(.02,-.02,length((q-vec2(-.25,.22))*vec2(1.,1.1))-.15), b=smoothstep(.02,-.02,length((q-vec2(.25,.27))*vec2(1.,1.1))-.155), c=smoothstep(.02,-.02,length((q-vec2(.0,-.1))*vec2(1.,1.1))-.11);
    float bd=smoothstep(.02,-.02,length((q-vec2(-.25,-.55))*vec2(1.,.55))-.33)+smoothstep(.02,-.02,length((q-vec2(.25,-.5))*vec2(1.,.55))-.35);
    vec3 ph=mix(vec3(.44,.37,.27),vec3(.17,.12,.085),sat1(a+b+c+bd))*(.8+.3*mid);
    s.albedo=mix(ph,vec3(.05,.03,.018),fr); s.rough=mix(.15,.5,fr);
  }

  // rounded edges: bend the normal toward the neighbouring face so nothing is razor sharp
  float br=vShape.z; vec2 ed=hf-abs(lo);
  if(br>0.&&px<br*1.5){
    vec2 e=1.-smoothstep(vec2(0.),vec2(br),ed); e*=e;
    s.N=normalize(s.N+T*sign(lo.x)*e.x*.85+B*sign(lo.y)*e.y*.85);
    float wear=max(e.x,e.y)*smoothstep(.45,.65,mid+.2*fine)*step(type,6.);
    s.albedo=mix(s.albedo,s.albedo*1.7+.03,wear*.6*step(type,4.));
  }
  if(bumpAmt>0.) s.N=bumpN(s.N,P,h,bumpAmt);

  bool ins=inRoom(P);
  // contact darkening at street level and under ledges
  if(!top&&!ins) s.ao*=mix(.45,1.,smoothstep(0.,2.2,P.y))*mix(.75,1.,smoothstep(0.,.5,dTop));

  // life returning ----------------------------------------------------------------
  if(mossK>0.&&type!=5.){
    float up=top? step(0.,N.y):0.;
    float g=nz(uv*.055+seed*.7).r*.62+nz(uv*.42).g*.38;
    float low=exp(-max(P.y,0.)*.05);
    float m=smoothstep(.60,.72,g+up*.20+low*.09*(1.-up)+(mossK-.5)*.22+(1.-up)*.10*smoothstep(.5,.75,streak)*exp(-dTop*.12)-(ins?.22:0.));
    m*=uMoss*(1.-s.emissive.r*.2);
    vec3 mc=mix(vec3(.028,.048,.014),vec3(.085,.115,.030),nB.r)*(.6+.8*fine);
    s.albedo=mix(s.albedo,mc,m*.92); s.rough=mix(s.rough,.95,m); s.metal*=1.-m; s.spec*=1.-.75*m;
    if(near*m>.01){ // slope read from the texture, not from screen derivatives: those come in 2x2 blocks and make low sun sparkle
      float e=max(.012,px*.7), h0=mossH(uv); vec2 g=vec2(mossH(uv+vec2(e,0.)),mossH(uv+vec2(0.,e)))-h0; g*=.05*m*near/e;
      s.N=normalize(s.N-(top?vec3(g.x,0.,g.y):T*g.x+vec3(0.,g.y,0.)));
    }
  }
  // rain film ---------------------------------------------------------------------
  if(!ins){
    float w=uWet*(top?1.:.35+.65*smoothstep(.35,.7,streak));
    float por=1.-s.metal;
    s.albedo*=mix(1.,.58,w*por*step(type,6.));
    float pud=top? smoothstep(.50,.62,nz(P.xz*.09).r):0.;
    s.rough=mix(s.rough,mix(.34,.07,pud),w*(top?.85:.45));
    if(top&&pud>0.) s.N=normalize(mix(s.N,N,pud*uWet));
  }
}
`;function rv(e=!1){return C0({surface:nv,fragPars:tv,vertexPars:w0,vertexNormal:T0,vertexPos:E0,vertexEnd:ev,defines:e?{CYL:1}:{},params:{roughness:.85}})}var iv=new U,av=new cn,ov=new V,sv=new V,cv=new fr,lv=new V,uv=new V,dv=new V(0,1,0),fv=class{constructor(){this.m=[],this.st=[],this.sh=[],this.n=0}},pv=class{constructor(e=260){this.solids=[],this.chunk=e,this.buckets=new Map,this.layer=`main`,this.boxMat=rv(!1),this.cylMat=rv(!0),this.boxDepth=this.boxMat.makeDepth(),this.cylDepth=this.cylMat.makeDepth(),this.lodDist={main:1e9,mid:620,near:190,room:60}}_bucket(e,t,n){let r=this.layer===`near`||this.layer===`mid`?130:this.layer===`room`?1e3:this.chunk,i=`${e}|${this.layer}|${Math.floor(t/r)}|${Math.floor(n/r)}`,a=this.buckets.get(i);return a||this.buckets.set(i,a=new fv),a}_push(e,t){let n=this._bucket(e,ov.x,ov.z);iv.compose(ov,av,sv),n.m.push(...iv.elements),n.st.push(t.t??0,t.s??.5,t.v??0,t.m??.4),n.sh.push(t.tx??1,t.tz??t.tx??1,t.bev??.03,0),n.n++}box(e,t,n,r,i,a,o={}){return Math.max(r,a)>6&&Math.min(r,a)>2.4&&i>.6&&!o.rx&&!o.rz&&this.solids.push([e-r/2,t,n-a/2,e+r/2,t+i,n+a/2]),ov.set(e,t+i/2,n),sv.set(r,i,a),o.q?av.copy(o.q):av.setFromEuler(cv.set(o.rx||0,o.ry||0,o.rz||0)),this._push(`box`,o),this}cyl(e,t,n,r,i,a={}){return ov.set(e,t+i/2,n),sv.set(r*2,i,(a.r2??r)*2),a.q?av.copy(a.q):av.setFromEuler(cv.set(a.rx||0,a.ry||0,a.rz||0)),this._push(a.hi?`cylh`:`cyl`,a),this}beam(e,t,n,r,i,a,o,s={}){lv.set(e,t,n),uv.set(r,i,a),ov.addVectors(lv,uv).multiplyScalar(.5);let c=uv.sub(lv),l=c.length();return av.setFromUnitVectors(dv,c.divideScalar(l)),sv.set(o*2,l,(s.r2??o)*2),this._push(s.square?`box`:`cyl`,{bev:0,m:.2,...s}),this}build(e){let t=new il(1,1,1),n=new ol(.5,.5,1,10,1),r=new ol(.5,.5,1,40,1);this.lods=[];let i=0;for(let[a,o]of this.buckets){let[s,c]=a.split(`|`),l=s===`box`?t:s===`cyl`?n:r,u=new uo;u.index=l.index;for(let e of[`position`,`normal`,`uv`])u.setAttribute(e,l.attributes[e]);u.setAttribute(`aStyle`,new ic(new Float32Array(o.st),4)),u.setAttribute(`aShape`,new ic(new Float32Array(o.sh),4));let d=new fc(u,s===`box`?this.boxMat:this.cylMat,o.n);d.instanceMatrix=new ic(new Float32Array(o.m),16),d.customDepthMaterial=s===`box`?this.boxDepth:this.cylDepth,d.castShadow=!0,d.receiveShadow=!0,d.computeBoundingSphere(),d.matrixAutoUpdate=!1,d.name=a,e.add(d),i+=o.n;let f=this.lodDist[c];f<1e8&&this.lods.push({mesh:d,c:d.boundingSphere.center.clone(),r:d.boundingSphere.radius,max:f})}return this.buckets.clear(),i}updateLOD(e){for(let t of this.lods)t.mesh.visible=t.c.distanceTo(e)-t.r<t.max}},mv=new V(18.05,.2,5.3),hv=new V(17.3,1.02,1.262),gv=class{constructor(e,t){this.group=new ai,K.uRoomMin.value.set(14.2,.1,e.z0-.02),K.uRoomMax.value.set(e.x1+.02,e.y1+.02,e.z1+.02);let n=new ms(new gl(.62,.465,12,8),C0({params:{map:function(){let e=document.createElement(`canvas`);e.width=1024,e.height=768;let t=e.getContext(`2d`);t.fillStyle=`#d8cdb4`,t.fillRect(0,0,1024,768);let n=s1(33);t.lineCap=`round`,t.lineJoin=`round`;let r=(e,r,i,a=3)=>{for(let o=0;o<a;o++)t.strokeStyle=e,t.globalAlpha=.55,t.lineWidth=r*n.range(.6,1.1),t.beginPath(),i.forEach(([e,r],i)=>{let a=e+n.range(-4,4),o=r+n.range(-4,4);i?t.lineTo(a,o):t.moveTo(a,o)}),t.stroke();t.globalAlpha=1},i=(e,t,n,r=0,i=6.5)=>Array.from({length:22},(a,o)=>{let s=r+(i-r)*o/21;return[e+Math.cos(s)*n,t+Math.sin(s)*n]}),a=(e,t,i,a,o,s,c)=>{let l=[];for(let e=0;e<c;e++)l.push([i+(e%2?o:-o)*n.range(.75,1),a-s+2*s*e/c]);r(e,t,l,2)};a(`#d98a1c`,13,800,160,78,78,24),r(`#c46a12`,9,i(800,160,96));for(let e=0;e<14;e++){let t=e/14*6.28;r(`#d98a1c`,9,[[800+Math.cos(t)*122,160+Math.sin(t)*122],[800+Math.cos(t)*178,160+Math.sin(t)*178]])}a(`#5d7a3a`,14,512,706,490,32,17);let o=(e,t,n,o,s,c)=>{if(r(`#4a3526`,7*n,i(e,t-190*n,44*n)),r(s,13*n,i(e,t-200*n,46*n,3.2,6.2)),c){r(s,12*n,[[e-46*n,t-200*n],[e-50*n,t-140*n]]),r(s,12*n,[[e+46*n,t-200*n],[e+50*n,t-140*n]]);for(let i=0;i<9;i++)r(o,13*n,[[e,t-140*n],[e+(i-4)*14*n,t-40*n]],2)}else a(o,13*n,e,t-95*n,34*n,46*n,12);r(`#4a3526`,8*n,[[e-17*n,t-45*n],[e-21*n,t+20*n]]),r(`#4a3526`,8*n,[[e+17*n,t-45*n],[e+21*n,t+20*n]]),r(`#4a3526`,5*n,i(e,t-184*n,20*n,.4,2.7),2);for(let i of[-1,1])r(`#2c2018`,8*n,[[e+i*14*n,t-202*n],[e+i*14*n,t-198*n]])};o(215,650,1.45,`#35586e`,`#3a2a1e`),o(415,652,1.3,`#a5522c`,`#6b3a1c`,!0),o(585,655,.86,`#c79a2a`,`#6b3a1c`,!0),r(`#c0281a`,13,[[555,548],[585,560],[618,546],[648,585]]),r(`#4a3526`,8,[[282,505],[350,560],[372,505]]),r(`#4a3526`,8,[[470,515],[520,590],[552,560]]),r(`#6f7578`,11,[[693,505],[797,505],[799,573],[691,573],[693,505]]);for(let e of[-1,1])r(`#2d88a0`,11,i(745+e*23,539,13)),r(`#6f7578`,10,[[745+e*20,645],[745+e*22,677]]);r(`#6f7578`,11,[[709,585],[781,585],[787,643],[703,643],[709,585]]),r(`#6f7578`,7,[[777,503],[785,465]]),r(`#6f7578`,9,[[701,597],[659,559]]),r(`#4a3526`,8,[[618,575],[656,562]]),t.globalCompositeOperation=`multiply`;for(let e=0;e<7;e++){let e=n.range(0,1024),r=n.range(0,768),i=n.range(60,260),a=t.createRadialGradient(e,r,i*.6,e,r,i);a.addColorStop(0,`rgba(200,175,130,.12)`),a.addColorStop(.92,`rgba(175,140,95,.17)`),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.fillRect(0,0,1024,768)}let s=new el(e);return s.anisotropy=8,s.colorSpace=pt,s}(),side:2},surface:`void surf(inout Surf s, vec3 P, vec3 V){ s.rough=.85; s.albedo*=.62+.35*nz(P.xy*.9).r; }`})),r=n.geometry.attributes.position;for(let e=0;e<r.count;e++){let t=r.getX(e)/.31,n=r.getY(e)/.23;r.setZ(e,.022*Math.max(0,t*.5-n*.8-.25)**2+.002*Math.sin(t*5))}n.geometry.computeVertexNormals(),n.position.copy(hv),n.rotation.z=-.035,n.receiveShadow=!0,this.group.add(n),this.paper=n;let i=new Tl({uniforms:{...K,uInner:this.uInner={value:new W(0,0,0)}},transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,vertexShader:`varying vec3 vW; varying vec2 vS; attribute vec4 aEdge; varying vec4 vE; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vS=uv; vE=aEdge; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec3 vW; varying vec4 vE; ${v1} uniform vec3 uInner;
        void main(){ vec2 p=vW.zy; vec3 V=normalize(uCamPos-vW); 
          float brk=vE.z; if(brk>.5){ float e=nz(p*.27+.3).a*.55+nz(p*.9).g*.22; vec2 q=vec2(min(vW.z-vE.x,vE.y-vW.z),min(vW.y-.2,3.-vW.y)); float m=min(q.x,q.y*.8); if(m>.02+e*.55*step(.12,nz(p*.13).r)) discard; }
          float dirt=smoothstep(.40,.80,nz(p*.31).r*.7+nz(p*1.3).g*.3)*.6+.35*smoothstep(1.,.2,vW.y)+.3*smoothstep(.22,.0,min(vW.z-vE.x,vE.y-vW.z)); 
          float px=length(fwidth(p)); float drop=0.; vec2 d=vec2(0.); float r=1.; for(int q=0;q<2;q++){ float sc=q==0?62.:27.; vec2 g=p*sc+float(q)*3.7; vec2 i=floor(g), f=fract(g)-.5; vec2 h=h22(i)-.5; float cl=smoothstep(.42,.62,nz(p*.8+float(q)*.3).r); float rr=(.08+.27*h12(i+5.)*h12(i+8.)); vec2 dd=f-h*.62; float kk=smoothstep(rr,rr*.55,length(dd*vec2(1.,.86)))*step(.30+.35*(1.-cl),h12(i+2.)); if(kk>drop){ drop=kk; d=dd; r=rr; } } drop*=uWet; float dfar=smoothstep(.002,.009,px); drop=mix(drop,.10*uWet,dfar);
          float cx=floor(p.x*16.); float sp=.35+h11(cx)*.8; float ty=fract(p.y*.32+uTime*sp*.16+h11(cx*3.)); float run=smoothstep(.10,.0,abs(fract(p.x*16.)-.5+.18*sin(p.y*9.+cx)))*smoothstep(0.,.02,ty)*smoothstep(.55,.02,ty)*step(.45,h11(cx*7.))*uRain;
          vec3 n=normalize(vec3(-1.,0.,0.)*sign(-V.x+1e-4)*-1.); n=dot(n,V)<0.?-n:n; float F=.03+.97*pow(1.-sat1(dot(n,V)),5.); vec3 Rr=reflect(-V,n);
          vec3 refl=fogTint(Rr)*.42+cityGlow(vW+Rr*30.)*.6; if(inRoom(uCamPos)) refl=uInner*.05+uRoomAmb;
          vec3 c=refl*F*1.3; float a=F*.5; bool fromIn=inRoom(uCamPos); vec3 dl=fromIn?uAmbSky*.10+uInner*.012:uAmbSky*.04+uInner*vec3(.24,.17,.10); c+=dirt*dl; a+=dirt*(fromIn?.10:.34); 
          float up=drop*(.18+.82*smoothstep(.1,.8,-d.y/r)); vec3 dc=(uAmbSky*.9+uInner*.35+cityGlow(vec3(4.,2.,vW.z)));
          c+=dc*(up*.42+run*.16*(1.-.7*dfar)); a+=drop*.22+run*.16; 
          float ed=brk>.5?.0:0.; c+=ed; gl_FragColor=vec4(c,min(a,.9)); }`}),a=(e,t,n,r,a)=>{let o=new gl(t-e,r-n).rotateY(Math.PI/2);o.setAttribute(`aEdge`,new Ca([,,,,].fill([e,t,a,0]).flat(),4));let s=new ms(o,i);s.position.set(14.13,(n+r)/2,(e+t)/2),s.renderOrder=70,s.layers.set(1),this.group.add(s)},o=[e.z0,3.25,4.55,6.05,7.7,e.z1];for(let t=0;t<5;t++)a(o[t]+.05,o[t+1]-.05,.2,3,+(t===2)),a(o[t]+.05,o[t+1]-.05,3.09,e.y1-.1,0);this.glow=t.add({pos:[mv.x-.4,1.25,mv.z],color:[1,.58,.25],power:6.5,radius:8.5,vol:.0016,master:`room`,interior:!0,prio:40}),this.fill=t.add({pos:[20.3,1.9,6.7],color:[1,.56,.25],power:2.6,radius:6.5,vol:.0012,master:`room`,interior:!0,prio:20}),this.spill=t.add({pos:[13,1.5,mv.z],color:[1,.54,.22],power:9,radius:12,vol:.0035,master:`room`,prio:14})}set(e,t=1){this.glow.level=e,this.fill.level=e*t,this.spill.level=e,this.uInner.value.setRGB(1.6*e,.95*e,.42*e)}},_v=e=>[-58-86*e,14-86*e],vv={z:-520,y:98,r:31},yv={x0:14,x1:54,z0:28,z1:100,y:118},bv={x0:14.35,x1:21.6,y0:.16,y1:3.75,z0:1.2,z1:9.4},xv={"-3":150,"-2":105,"-1":138,0:92,1:152,2:112,3:178,4:104,5:146,6:120,7:160},Sv={"-3":120,"-2":160,0:58,1:74,2:52,3:88,4:66,5:92,6:80,7:96},Cv=class{constructor(){this.group=new ai,this.b=new pv,this.signSlots=[],this.ledges=[],this.roofs=[],this.cables=[],this.beacons=[],this.generate(),this.count=this.b.build(this.group)}crown(e,t,n,r,i,a,o=1){let s=this.b,c=a();s.box(e,t,n-i/2+.25,r,1.4,.5,{s:c}),s.box(e,t,n+i/2-.25,r,1.4,.5,{s:c}),s.box(e-r/2+.25,t,n,.5,1.4,i,{s:c}),s.box(e+r/2-.25,t,n,.5,1.4,i,{s:c});let l=s.layer;l===`main`&&(s.layer=`mid`);let u=a.int(3,6);for(let c=0;c<u;c++){let c=a.range(2,r*.3),l=a.range(2,i*.3),u=a.range(1.6,6)*o;s.box(e+a.range(-.34,.34)*r,t,n+a.range(-.34,.34)*i,c,u,l,{t:a.pick([Z.METAL,Z.CONCRETE,Z.RUST]),s:a(),v:a.int(0,3),m:.55})}if(a.chance(.6)){let o=e+a.range(-.3,.3)*r,c=n+a.range(-.3,.3)*i;s.cyl(o,t+2.4,c,1.7,3.4,{t:Z.WOOD,s:a()});for(let e=0;e<4;e++)s.box(o+(e&1?1:-1),t,c+(e&2?1:-1),.18,2.4,.18,{t:Z.RUST})}if(s.layer=l,a.chance(.55)){let c=a.range(12,34)*o,l=e+a.range(-.2,.2)*r,u=n+a.range(-.2,.2)*i;s.box(l,t,u,.7,c*.6,.7,{t:Z.RUST,tx:.5}),s.box(l,t+c*.6,u,.22,c*.4,.22,{t:Z.RUST}),a.chance(.5)&&this.beacons.push([l,t+c+(s.yOff||0),u])}this.roofs.push([e,t+(s.yOff||0),n,r,i])}slab(e,t,n,r,i,a,o={}){let s=this.b,c=a(),l=o.y??0,u=a.chance(.72)?Z.FACADE:Z.GLASS;s.box(e,l,t,n-1.6,i,r-1.6,{t:u,s:c,v:+!!a.chance(.3),m:.42});let d=a.pick([3.9,5.2,7.6]),f=a.range(.7,1.7),p=a.range(.35,.95),m=Math.max(2,Math.round(n/d)),h=Math.max(2,Math.round(r/d));for(let a=0;a<=m;a++){let o=e-n/2+n*a/m;s.box(o,l,t-r/2+f/2-.2,p,i+1.2,f,{s:c}),s.box(o,l,t+r/2-f/2+.2,p,i+1.2,f,{s:c})}for(let a=0;a<=h;a++){let o=t-r/2+r*a/h;s.box(e-n/2+f/2-.2,l,o,f,i+1.2,p,{s:c}),s.box(e+n/2-f/2+.2,l,o,f,i+1.2,p,{s:c})}for(let o=l+a.range(18,30);o<l+i-8;o+=a.pick([24.5,31.5,38.5]))s.box(e,o,t,n+.9,a.range(1.6,3.4),r+.9,{s:c+.1,m:.62});this.crown(e,l+i,t,n,r,a)}stack(e,t,n,r,i,a){let o=this.b,s=0,c=a.int(3,5),l=0,u=0,d=n,f=r;for(let p=0;p<c;p++){let p=i/c*a.range(.8,1.2),m=a(),h=a.pick([Z.FACADE,Z.FACADE,Z.GLASS,Z.CONCRETE]);if(o.box(e+l,s,t+u,d,p,f,{t:h,s:m,v:+!!a.chance(.4),m:.45}),o.box(e+l,s+p-1.1,t+u,d+.8,1.1,f+.8,{s:m,m:.7}),h===Z.CONCRETE)for(let n=0;n<5;n++)o.box(e+l+a.range(-.45,.45)*d,s+a.range(.1,.7)*p,t+u,a.range(1.5,5),a.range(3,p*.3),f+.6,{t:Z.GLASS,s:a()});s+=p,o.box(e+l,s,t+u,d*.82,3,f*.82,{t:Z.DARK}),s+=3,d=n*a.range(.62,.98),f=r*a.range(.62,.98),l=(n-d)*a.range(-.5,.5),u=(r-f)*a.range(-.5,.5)}this.crown(e+l,s-3,t+u,d,f,a)}exo(e,t,n,r,i,a){let o=this.b,s=a();o.box(e,0,t,n-2.4,i,r-2.4,{t:Z.GLASS,s,m:.35});for(let a of[-1,1])for(let c of[-1,1])o.box(e+a*(n-1.9)/2,0,t+c*(r-1.9)/2,1.9,i+5,1.9,{s});for(let a=28;a<i;a+=28)o.box(e,a-1,t,n,1.8,r,{s,m:.65});for(let a=0,c=0;a+28<=i;a+=28,c++){let i=c%2?1:-1;for(let c of[-1,1])o.beam(e-i*(n-1.9)/2,a,t+c*(r-1)/2,e+i*(n-1.9)/2,a+28,t+c*(r-1)/2,.45,{square:1,t:Z.CONCRETE,s}),o.beam(e+c*(n-1)/2,a,t-i*(r-1.9)/2,e+c*(n-1)/2,a+28,t+i*(r-1.9)/2,.45,{square:1,t:Z.CONCRETE,s})}this.crown(e,i,t,n-2.4,r-2.4,a)}ziggurat(e,t,n,r,i,a,o=!0){let s=this.b,c=a(),l=a.int(2,4),u=0,d=n,f=r;for(let n=0;n<l;n++){let r=i*(l-n)/(l*(l+1)/2),p=a.range(.7,.88);s.box(e,u,t,d,r,f,{s:c,tx:p,m:.5});for(let n=0;n<9;n++){let i=(n+.5)/9-.5;s.box(e+i*d*.92*(1+p)*.5,u,t,1.1,r*.985,f+1.4,{s:c,tx:1,tz:+p,m:.4}),s.box(e,u,t+i*f*.92*(1+p)*.5,d+1.4,r*.985,1.1,{s:c,tx:p,tz:1,m:.4})}d*=p,f*=p,u+=r,o&&a.chance(.7)&&s.box(e,u-.2,t,d+.5,.5,f+.5,{t:Z.EMISSIVE,s:a(),v:a.pick([0,0,5,1]),m:2.6,bev:0}),d*=.93,f*=.93}this.crown(e,u,t,d,f,a,1.6)}drum(e,t,n,r,i,a){let o=this.b,s=a(),c=Math.min(n,r)*.48;o.cyl(e,0,t,c,i,{t:Z.FACADE,s,v:1,hi:1,m:.4});for(let n=7;n<i;n+=7)o.cyl(e,n-.5,t,c+1.1,.9,{s,hi:1,m:.62});o.cyl(e,i,t,c*.6,7,{t:Z.METAL,s,hi:1}),o.cyl(e,i+7,t,c*.8,1,{s,hi:1}),a.chance(.5)&&(o.box(e,i+8,t,.6,24,.6,{t:Z.RUST,tx:.3}),this.beacons.push([e,i+32,t]))}ruin(e,t,n,r,i,a){let o=i*a.range(.55,.78);this.slab(e,t,n,r,o,a);let s=this.b,c=a();for(let l=o;l<i;l+=3.6){let u=(l-o)/(i-o),d=J(1,a.range(.2,.8),u),f=J(1,a.range(.3,.9),u);s.box(e-n*(1-d)/2,l+3.2,t+r*(1-f)/2,n*d*.96,.4,r*f*.96,{s:c,m:.75,v:1});for(let i=0;i<=4;i++)for(let o=0;o<=4;o++){let u=i/4,p=1-o/4;u>d||1-p>1-(1-f)+.01||a.chance(.12)||s.box(e-n/2+.6+u*(n-1.2),l,t+r/2-.6-(1-p)*(r-1.2),.65,3.6*a.range(.8,1.25),.65,{s:c})}}}hive(e,t,n,r,i,a,o=[1,1,1,1]){let s=this.b,c=a();s.box(e,0,t,n,i,r,{t:Z.FACADE,s:c,m:.42});let l=s.layer;s.layer=`mid`;let u=(n,r,o,l)=>{let u=Math.floor(o/4.6);for(let d=7;d<i-3;d+=3.5)for(let i=0;i<u;i++){if(a.chance(.34))continue;let f=-o/2+(i+.5)*(o/u),p=4.6*.8,m=(i,a,o,c,u,d,f)=>{n?s.box(e+i,a,t+r*(l+o),c,u,d,f):s.box(e+r*(l+o),a,t+i,d,u,c,f)};if(m(f,d,.625,p,.16,1.25,{s:c,m:.7}),a.chance(.6))m(f,d+.16,1.21,p,.92,.06,{t:a.pick([Z.METAL,Z.CONCRETE,Z.RUST]),s:a(),v:a.int(0,3),m:.55});else for(let e=0;e<5;e++)m(f-p/2+e*p/4,d+.16,1.21,.05,.95,.05,{t:Z.RUST,bev:0});a.chance(.4)&&m(f+p*.36,d+.3,.3,.8,.6,.4,{t:Z.METAL,s:a(),v:1})}};o[0]&&u(!0,-1,n,r/2),o[1]&&u(!0,1,n,r/2),o[2]&&u(!1,-1,r,n/2),o[3]&&u(!1,1,r,n/2),s.layer=l;for(let a=24.5;a<i;a+=24.5)s.box(e,a,t,n+.6,1,r+.6,{s:c});this.crown(e,i,t,n,r,a)}mono(e,t,n,r,i,a){let o=this.b,s=a(),c=a();if(c<.34)o.box(e,0,t,n,i,r,{t:Z.CONCRETE,s,tx:a.range(.55,.95),m:.4}),o.box(e,i,t,n*.3,i*.12,r*.3,{s});else if(c<.7){o.box(e,0,t,n,i*.62,r,{t:Z.FACADE,s,v:1,m:-.03}),o.box(e+n*.1,i*.62,t,n*.68,i*.38,r*.8,{t:Z.FACADE,s,m:-.03});for(let a=0;a<4;a++)o.box(e+(a/3-.5)*n,0,t,1.6,i*.66,r+2,{s})}else{o.box(e-n*.28,0,t,n*.36,i,r,{t:Z.FACADE,s,v:1,m:-.025}),o.box(e+n*.28,0,t,n*.36,i*a.range(.7,1),r,{t:Z.FACADE,s,v:1,m:-.025});for(let a=1;a<4;a++)o.box(e,i*a/4.4,t,n*.5,6,r*.4,{t:Z.GLASS,s})}if(a.chance(.35)){let n=i*a.range(.1,.3);o.box(e,i,t,1.6,n,1.6,{t:Z.RUST,tx:.2}),a.chance(.6)&&this.beacons.push([e,i+n,t])}}frontage(e,t,n,r,i,a){let o=this.b,s=e*14,c=t=>s+e*t,l=n-t;s+e*40/2;let u=(t+n)/2,d=e>0&&t<5&&n>5;o.layer=`main`;let f=Math.max(2,Math.round(l/26)),p=t;for(let t=0;t<f;t++){let n=l/f-0,a=r*i.range(.72,1.02)*(t===0&&e>0?.9:1),o=p+n/2;p+=n;let s=i.range(0,3.2),u=i.pick([`slab`,`hive`,`hive`,`stack`,`slab`]),d=40-s,m=c(s+d/2),h=this.b,g=Object.create(h);g.yOff=7.2,g.box=(e,t,n,r,i,a,o)=>h.box(e,t+7.2,n,r,i,a,o),g.cyl=(e,t,n,r,i,a)=>h.cyl(e,t+7.2,n,r,i,a),g.beam=(e,t,n,r,i,a,o,s)=>h.beam(e,t+7.2,n,r,i+7.2,a,o,s),Object.defineProperty(g,"layer",{get:()=>h.layer,set:e=>{h.layer=e}}),this.b=g,u===`slab`?this.slab(m,o,d,n-.4,a-7.2,i):u===`hive`?this.hive(m,o,d,n-.4,a-7.2,i,e>0?[0,0,1,0]:[0,0,0,1]):this.stack(m,o,d,n-.4,a-7.2,i),this.b=h}if(d){let e=bv;o.box(c(24.2),0,u,31.6,7.2,l,{s:.31}),o.box(s+4.2,0,(t+e.z0-.25)/2,8.4,7.2,e.z0-.25-t,{s:.31,m:.5}),o.box(s+4.2,0,(n+e.z1+.25)/2,8.4,7.2,n-e.z1-.25,{s:.31,m:.5}),o.box(s+4.2,e.y1+.35,(e.z0+e.z1)/2,8.4,7.2-e.y1-.35,e.z1-e.z0+.5,{s:.31,m:.55})}else o.box(c(20.9),0,u,38.2,7.2,l,{t:Z.DARK});o.box(c(.6),6.9,u,2.4,.75,l+.4,{s:i(),m:.82}),this.ledges.push({side:e,x:s-e*.6,y:7.3,z0:t,z1:n}),o.layer=a?`near`:`mid`;let m=t;for(;m<n-3;){let t=Math.min(n-m,i.range(5.2,8.6)),r=m+t/2,a=i();if(d&&m+t>bv.z0-.6&&m<bv.z1+.6){m+=t;continue}let s=i();if(o.box(c(.35),0,m,.9,7.2,.62,{s:a,m:.5}),o.box(c(.75),0,r,.5,.55,t,{s:a,m:.6}),s<.36)o.box(c(.62),0,r,.12,3.5,t-.7,{t:Z.SHUTTER,s:a,m:.35});else if(s<.85){o.box(c(1.1),.5,r,.2,3.3,t-.7,{t:Z.SHOP,s:a,m:i.chance(.18)?-.5:-.02});let e=Math.round(t/2);for(let n=1;n<e;n++)o.box(c(.92),.5,m+n*t/e,.12,3.3,.08,{t:Z.METAL,v:5,bev:.01})}else o.box(c(1.6),0,r,.2,3.6,t-.7,{t:Z.DARK}),o.box(c(.9),0,r+t*.2,.08,2.3,1,{t:Z.METAL,v:2,s:a,ry:.7*e});if(o.box(c(.42),3.65,r,.5,.34,t,{t:Z.METAL,v:i.int(0,5),s:a}),i.chance(.72)?this.signSlots.push({kind:`band`,side:e,x:c(.1),y:4.55,z:r,w:t*.78,h:.95}):o.box(c(.35),4.05,r,.4,1.1,t*.8,{t:Z.METAL,v:i.int(0,5),s:a,m:.5}),i.chance(.34))for(let n=0;n<5;n++)o.box(c(-.75),3.35-i()*.12,m+.5+(t-1)*(n+.5)/5,1.9,.05,(t-1)/5-.03,{t:i.chance(.8)?Z.FABRIC:Z.RUST,v:i.int(1,3),s:a,rz:e*-.28,m:.6});for(let e=0,n=i.int(1,3);e<n;e++){let e=m+i.range(.6,t-.6),n=i.range(5.3,6.5);o.box(c(-.1),n,e,.62,.72,.95,{t:Z.METAL,v:1,s:i(),m:.45}),o.cyl(c(-.44),n+.36-.03,e,.27,.06,{rz:Math.PI/2,t:Z.METAL,v:5})}if(i.chance(.7)){let e=m+i.range(.1,.5);o.cyl(c(-.14),0,e,.065,7.2+i.range(4,22),{t:Z.RUST,s:a});for(let t=1;t<7.2;t+=1.9)o.box(c(-.1),t,e,.24,.07,.24,{t:Z.RUST,bev:0})}i.chance(.5)&&o.box(c(0),1.1,m+.05,.3,.75,.5,{t:Z.METAL,v:i.int(0,4),s:i()}),m+=t}for(let c=0;c<(a?26:10);c++){let a=i.range(t+1,n-1),c=i.range(9.2,Math.min(r*.6,46));o.box(s-e*.35,c,a,.7,i.range(.6,1.4),i.range(.7,1.5),{t:i.pick([Z.METAL,Z.RUST]),v:i.int(0,4),s:i(),m:.5})}for(let c=0;c<(a?9:4);c++){let a=i.range(t+.5,n-.5);o.cyl(s-e*.18,7.2,a,i.range(.05,.16),i.range(10,Math.max(14,r*.5)),{t:Z.RUST,s:i()})}for(let n=0,r=Math.round(l/7);n<r;n++)this.signSlots.push({kind:`blade`,side:e,x:s-e*1.35,y:i.range(6.5,26),z:t+i.range(2,l-2),w:i.range(1.1,1.9),h:i.range(3.2,8.5)});i.chance(.75)&&this.signSlots.push({kind:`panel`,side:e,x:s-e*.5,y:i.range(18,34),z:u+i.range(-12,12),w:i.range(8,15),h:i.range(5,9)}),o.layer=`main`}generate(){let e=s1(77),t=this.b;for(let t=-4;t<=13;t++){let[n,r]=_v(t),i=t>=-1&&t<=1,a=t>=-2&&t<=3,o=xv[t]??e.range(80,170),s=Sv[t]??e.range(70,130);if(a)this.frontage(-1,n,r,o,e,i),t!==-1&&this.frontage(1,n,r,s,e,i);else for(let t of[-1,1]){let r=t<0?o:s;for(let i=0;i<2;i++)this.any(t*34,n+72*(.25+.5*i),38,35,r*e.range(.75,1.05),e)}}this.rooftopBuilding(e);for(let n=1;n<=9;n++)for(let r of[-1,1])for(let i=-5;i<=16;i++){let[a,o]=_v(i),s=r*(34+n*54),c=(a+o)/2,l=Math.hypot(s,c),u=l1(s*.0045+7.3,c*.0045+2.1),d=l1(s*.013+1.1,c*.013+9.4),f=40+150*u*u*1.6+70*d;d>.74&&(f*=1.7),e.chance(.06)&&(f=e.range(270,400));let p=Math.atan2(s-34,-(c-40));c<60&&p>-.12&&p<1.15&&(f=Math.min(f,58+Math.hypot(s-34,c-40)*.05+e()*26)),r>0&&n===1&&i>=-1&&i<=2&&(f=Math.min(f,84));let m=e.chance(.55)&&f<170;l<640?m?(this.any(s,a+17,42,33,f*e.range(.6,1),e),this.any(s,a+54,42,34,f,e)):this.any(s,c,44,e.range(44,70),f,e):(t.layer=`main`,this.mono(s,c,e.range(26,44),e.range(30,64),f,e))}for(let t=0;t<760;t++){let t=e()*Math.PI*2,n=J(760,3300,e()**.7),r=Math.sin(t)*n,i=-Math.cos(t)*n-250;if(Math.abs(r)<40&&i<0||Math.abs(r)<540&&i>-1440&&i<460)continue;let a=l1(r*.0016+3,i*.0016+8),o=e.range(50,150)+330*a**2.4,s=Math.atan2(r-34,-(i-40));i<0&&Math.abs(s-.42)<.42&&(o=Math.min(o,e.range(60,170)+n*.03)),this.mono(r,i,e.range(28,80),e.range(28,80),o,e)}for(let[t,n,r,i]of[[-760,-1500,210,470],[260,-2300,260,520],[-1500,-2300,330,700],[2100,-1500,300,640],[-330,-2500,170,430],[1900,-650,250,560],[-1300,-500,220,520],[-620,620,180,380]])this.ziggurat(t,n,r,r*.85,i,e);this.gate(e),this.bridges(e),this.street(e),this.wires(e),function(e,t){let n=s1(612);e.layer=`room`;let r=t.y0,i=(t.x0+t.x1)/2,a=(t.z0+t.z1)/2,o=t.x1-t.x0,s=t.z1-t.z0,c=t.y1-t.y0;for(let i=0;i<38;i++){let a=t.z0+(i+.5)*(s/38),o=t.x0-.05;for(;o<t.x1;){let i=Math.min(t.x1-o,n.range(1.2,2.8));e.box(o+i/2,r-.05+n.range(-.004,.004),a,i-.006,.05,s/38-.006,{t:Z.WOOD,s:n(),m:o<15.8?.62:.2,bev:.006}),o+=i}}e.box(i,0,a,o,.1,s,{t:Z.DARK}),e.box(t.x1+.1,r,a,.2,c,s,{t:Z.PLASTER,s:.2,m:.3}),e.box(i,r,t.z0-.1,o,c,.2,{t:Z.PLASTER,s:.7,m:.3}),e.box(i,r,t.z1+.1,o,c,.2,{t:Z.PLASTER,s:.45,m:.45}),e.box(i,t.y1,a,o+.4,.3,s+.4,{s:.6,m:.4});for(let[n,c,l,u]of[[t.x1-.02,a,.03,s],[i,t.z0+.02,o,.03],[i,t.z1-.02,o,.03]])e.box(n,r,c,l,.14,u,{t:Z.WOOD,v:1,s:.3,bev:.008});let l=14.12;for(let n of[t.z0,3.25,4.55,6.05,7.7,t.z1])e.box(l,r,n,.12,c,n===4.55||n===6.05?.09:.11,{t:Z.METAL,v:5,s:.2,m:.45,bev:.012});e.box(l,3,a,.12,.09,s,{t:Z.METAL,v:5,s:.2,m:.5,bev:.012}),e.box(l,r-.02,a,.18,.05,s,{t:Z.METAL,v:5,s:.2,m:.5}),e.box(l,t.y1-.1,a,.2,.2,s,{t:Z.METAL,v:5,s:.2,m:.5}),e.box(13.94,t.y1+.02,a,.7,.14,s+.8,{s:.31,m:.95}),e.box(17.7,r,5.3,3.5,.018,3,{t:Z.FABRIC,v:1,s:.4,m:.3,ry:.05,bev:.004}),e.box(17.7,r+.006,5.3,2.9,.018,2.4,{t:Z.FABRIC,v:3,s:.6,m:.3,ry:.05,bev:.004});let u=(t,n,i,a,o,s,c={})=>e.box(t,r+n,i,a,o,s,{t:Z.FABRIC,v:2,s:.33,bev:.09,m:.42,...c});u(20.75,.12,5.2,1,.32,2.4),u(21.18,.3,5.2,.3,.62,2.4,{rz:-.08}),u(20.72,.12,3.92,1,.56,.26),u(20.72,.12,6.48,1,.56,.26);for(let e of[-1,1])u(20.62,.42,5.2+e*.58,.82,.17,1.1,{s:.4+e*.1,bev:.07});u(20.95,.6,4.4,.16,.42,.46,{v:1,rz:-.35,rx:.2,bev:.08}),u(20.9,.58,6,.16,.4,.44,{v:3,rz:-.3,rx:-.3,bev:.08});for(let t of[-1,1])for(let n of[-1,1])e.box(20.75+t*.42,r,5.2+n*1.1,.06,.13,.06,{t:Z.WOOD});for(let t of[7.35,9.15])e.box(21.38,r,t,.36,2.5,.05,{t:Z.WOOD,s:.6,bev:.008});for(let t=0;t<6;t++){let i=r+.06+t*.47;if(e.box(21.38,i,8.25,.36,.035,1.8,{t:Z.WOOD,s:.6,bev:.006,m:.35}),t<5){let t=7.42;for(;t<9;){let r=n.range(.25,.6);n.chance(.72)&&e.box(21.36,i+.035,Math.min(t+r/2,8.95),.2,n.range(.24,.33),Math.min(r,9.05-t),{t:Z.BOOKS,s:n(),bev:0}),t+=r+n.range(.03,.25)}}}for(let[i,a,o,s,c]of[[1.55,3.6,.42,.32,.02],[1.75,4.45,.3,.4,-.03],[1.5,5.15,.36,.28,.01],[1.82,5.9,.44,.34,.16],[1.45,6.45,.26,.32,-.02]])e.box(t.x1-.03,r+i,a,.03,s,o,{t:Z.PHOTO,s:n(),bev:.008,m:0,rx:c});e.box(21.3,r+.02,3.3,.03,.3,.4,{t:Z.PHOTO,s:.3,bev:.008,m:0,rz:-.3}),e.cyl(20.9,r,7,.15,.03,{t:Z.METAL,v:5}),e.cyl(20.9,r,7,.013,1.55,{t:Z.METAL,v:5}),e.cyl(20.9,r+1.45,7,.19,.27,{t:Z.FABRIC,v:3,s:.2,hi:1}),e.box(20.8,r+.46,3.45,.5,.03,.5,{t:Z.WOOD,bev:.01});for(let t of[-1,1])for(let n of[-1,1])e.box(20.8+t*.21,r,3.45+n*.21,.035,.46,.035,{t:Z.WOOD});e.cyl(20.75,r+.49,3.4,.04,.095,{s:.5,v:2}),e.box(20.88,r+.49,3.55,.19,.035,.14,{t:Z.BOOKS,ry:.4});let d=[4,2,1,3];for(let t=0;t<9;t++)e.box(17+n.range(-.4,.45),r+.024+(t===4?.075:0),6.45+n.range(-.25,.3),.075,.075,.075,{t:Z.METAL,v:d[t%4],s:n(),ry:n()*3,bev:.008,m:.25});e.cyl(16.6,r+.02,3.9,.11,.05,{t:Z.FABRIC,v:1});let f=(t,n,i,a,o,s,c={})=>e.box(15.55+t,r+n,8.35+i,a,o,s,{t:Z.WOOD,s:.45,bev:.008,m:.4,...c});f(0,.44,0,.44,.035,.44);for(let e of[-1,1])for(let t of[-1,1])f(e*.19,0,t*.19,.035,e>0?.95:.44,.035);for(let e=0;e<3;e++)f(.19,.58+e*.13,0,.02,.05,.36);e.box(18.9,r+.08,t.z0+.24,1.5,.55,.42,{t:Z.WOOD,s:.8,bev:.012,m:.3}),e.box(18.9,r+.12,t.z0+.46,.7,.46,.02,{t:Z.WOOD,s:.2,bev:.006}),e.cyl(19.3,r+.63,t.z0+.22,.1,.16,{s:.3,v:2,hi:1}),e.box(18.5,r+.63,t.z0+.2,.24,.17,.12,{t:Z.METAL,v:5,bev:.02});for(let t=0;t<46;t++){let t=n.range(.02,.12);e.box(n.range(14.6,20),r,n.chance(.6)?n.range(7.4,9.2):n.range(1.4,3),t*n.range(1,2),t*.5,t*n.range(1,2),{s:n(),v:2,ry:n()*6,m:.4})}e.cyl(mv.x,r+.02,mv.z,.27,.055,{t:Z.METAL,v:5,hi:1,m:0}),e.cyl(mv.x,r+.07,mv.z,.21,.02,{t:Z.METAL,v:0,hi:1,m:0}),e.beam(mv.x+.26,r+.03,mv.z,21.4,r+.03,6.8,.009,{t:Z.DARK})}(this.b,bv)}any(e,t,n,r,i,a){this.b.layer=`main`;let o=a();i>190?(o<.35?this.ziggurat:o<.7?this.exo:this.slab).call(this,e,t,n,r,i,a):o<.34?this.slab(e,t,n,r,i,a):o<.52?this.stack(e,t,n,r,i,a):o<.66?this.exo(e,t,n,r,i,a):o<.76?this.drum(e,t,n,r,i,a):o<.88?this.ruin(e,t,n,r,i,a):this.ziggurat(e,t,n,r,i,a)}gate(e){let t=this.b,{z:n,y:r,r:i}=vv;t.layer=`main`;for(let e of[-1,1]){t.box(e*52,0,n,34,158,34,{s:.63,tx:.86,tz:.8,m:.45});for(let r=0;r<5;r++)t.box(e*(39+r*6.4),0,n,1.4,150,37,{s:.63,m:.4});t.box(e*52,158,n,22,26,20,{s:.63,tx:.8}),t.box(e*52,184,n,1.2,42,1.2,{t:Z.RUST,tx:.2}),this.beacons.push([e*52,226,n])}t.box(0,134,n,110,17,26,{s:.63,m:.55}),t.box(0,151,n,96,3,22,{s:.63,m:.7});for(let e=0;e<24;e++){let a=e/24*Math.PI*2,o=(e+1)/24*Math.PI*2;t.beam(Math.cos(a)*(i+2.2),r+Math.sin(a)*(i+2.2),n+1,Math.cos(o)*(i+2.2),r+Math.sin(o)*(i+2.2),n+1,1.5,{square:1,r2:3,t:Z.METAL,s:.63,v:5})}for(let[e,a]of[[-1,.4],[1,.4],[-.7,1],[.7,1],[-1,-.5],[1,-.5]])t.beam(e*(i+2)*.86,r+a*i*.75,n,e*46,r+a*44,n,.8,{square:1,t:Z.METAL,v:5,s:.63});t.cyl(0,r-1.5,n-2.5,i+1,3,{rx:Math.PI/2,t:Z.METAL,v:5,hi:1,s:.63})}bridges(e){let t=this.b;t.layer=`main`,t.box(0,7.4,-64,30,.8,4.6,{s:.2,m:.78}),t.box(0,6.7,-65.5,30,.7,.5,{s:.2}),t.box(0,6.7,-62.5,30,.7,.5,{s:.2});for(let n of[-1,1]){t.box(0,8.200000000000001,-64+n*2.2,30,.18,.14,{t:Z.RUST}),t.box(0,9.15,-64+n*2.2,30,.08,.08,{t:Z.RUST}),t.layer=`mid`;for(let r=0;r<40;r++)e.chance(.86)&&t.box(-14.6+r*.75,8.200000000000001,-64+n*2.2,.05,1,.05,{t:Z.RUST,bev:0});t.layer=`main`,t.box(n*11.6,0,-64,.8,6.800000000000001,1.6,{s:.7,m:.6})}this.ledges.push({along:`x`,y:8.1,z:-61.7,x0:-14,x1:14});let n=-149;t.box(0,17,n,190,1.7,8,{s:.44,m:.6}),t.box(0,18.7,-152.7,190,1,.4,{s:.44,m:.7}),t.box(0,18.7,-145.3,190,1,.4,{s:.44,m:.7});for(let e of[-70,-40,-11.8,11.8,40,70])t.box(e,0,n,2.2,17,3,{s:.44,tx:1.25,tz:1.6,m:.6});for(let e=0;e<4;e++){let r=-34+e*15.6;t.box(r,19.3,n,15,3.4,3.1,{t:Z.METAL,v:1,s:.52,bev:.25,m:.55}),t.box(r,20.6,-147.48,13.6,1.15,.1,{t:Z.SHOP,s:.12+e,m:e===2?-.6:-.03}),t.box(r,22.7,n,13,.35,2,{t:Z.METAL,s:.1,v:5})}this.ledges.push({along:`x`,y:18.2,z:-144.95,x0:-60,x1:60});for(let[n,r,i]of[[52,-100,42],[74,-196,46],[44,-262,40],[88,-330,60],[61,-420,46]])t.box(0,n,r,i,4.4,5,{t:Z.GLASS,s:e(),m:.4}),t.box(0,n-.7,r,i,.7,5.8,{s:e(),m:.7}),t.box(0,n+4.4,r,i,.5,5.8,{s:e(),m:.8}),this.ledges.push({along:`x`,y:n-.4,z:r+2.9,x0:-i/2+2,x1:i/2-2,long:1})}street(e){let t=this.b;for(let e=-4;e<=9;e++){let[n,r]=_v(e);t.layer=e>-3&&e<4?`mid`:`main`;for(let e of[-1,1])t.box(e*11.62,0,(n+r)/2,4.9,.16,r-n+3,{t:Z.PAVING,s:.3,m:.5,bev:.02}),t.box(e*9.05,0,(n+r)/2,.3,.17,r-n+3,{s:.8,v:2,m:.6})}this.lamps=[];for(let n=0;n<26;n++)for(let r of[-1,1]){let i=70-n*23-(r>0?11:0),a=r*9.7;t.layer=`mid`;let o=e.chance(.2)?e.range(-.12,.12):0;if(e.chance(.12)||r>0&&i>-2&&i<12)continue;t.cyl(a,.1,i,.16,.9,{t:Z.METAL,v:5}),t.cyl(a+o*3.6,.8,i,.075,7.2,{t:Z.METAL,v:5,s:e(),rz:-o});let s=a+o*7.5;t.beam(s,7.9,i,s-r*2.3,8.35,i,.055,{t:Z.METAL,v:5}),t.box(s-r*2.4,8.28,i,.95,.11,.3,{t:Z.METAL,v:5}),this.lamps.push({x:s-r*2.4,y:8.22,z:i,on:e()})}t.layer=`near`;for(let n=0;n<520;n++){let n=e.sign(),r=e.range(-150,50),i=e(),a=e.chance(.72)?n*e.range(8.2,13.6):e.range(-8,8);if(Math.abs(a)<3.4&&r>-52&&r<12||a>8&&r>-1&&r<12)continue;let o=Math.abs(a)>9.2?.16:0,s=e.range(.06,.42)*(i<.1?2:1);t.box(a,o-s*.12,r,s*e.range(.7,2.1),s*e.range(.25,.9),s*e.range(.7,1.9),{t:e.pick([0,0,0,Z.METAL,Z.RUST]),s:e(),v:e.int(0,2),ry:e()*6,rx:e.range(-.2,.2),rz:e.range(-.2,.2),m:.5})}for(let n=0;n<17;n++){let r=e.sign(),i=-140+n*11+e.range(-3,3);r>0&&i>-3&&i<13||t.box(r*12.2,.16,i,.95,.62,e.range(1.8,3.4),{s:e(),m:.9})}for(let n=0;n<9;n++){let r=-26-n*1.65+e.range(-.2,.2),i=-5.4+e.range(-.3,.3);if(n>3)break;t.box(i,0,r,.55,.82,1.5,{s:.2+n,tx:.45,tz:1,v:2,ry:e.range(-.2,.2),m:.5})}{let e=-11.6;for(let n of[-1,1])for(let r of[-1,1])t.box(e+r*.7,.16,-17+n*2.1,.09,2.5,.09,{t:Z.METAL,v:5});t.box(e,2.66,-17,1.9,.12,4.8,{t:Z.METAL,v:5,m:.95}),t.box(-12.32,.4,-17,.03,2.1,4,{t:Z.SHOP,s:.77,m:-.02}),t.box(-11.85,.6,-17,.45,.06,3,{t:Z.WOOD}),t.box(e,.3,-14.879999999999999,1.25,2.1,.12,{t:Z.METAL,v:5}),this.signSlots.push({kind:`poster`,x:e,y:1.36,z:-14.8,w:1.12,h:1.85,side:0})}t.cyl(9.8,0,-56,.1,6.4,{t:Z.METAL,v:5}),t.beam(9.8,6.1,-56,3.2,6.35,-56,.07,{t:Z.METAL,v:5});for(let e of[3.6,6.4])t.box(e,5.35,-56,.42,1.15,.35,{t:Z.METAL,v:5,s:.1});this.signal={x:3.6,y:5.9,z:-55.8},t.beam(-9,.2,-108,4,5.6,-112,.16,{t:Z.RUST}),t.beam(-9,1.2,-108.4,4,6.6,-112.4,.1,{t:Z.RUST}),t.box(-1,2.1,-110.4,4.4,2,.12,{t:Z.METAL,v:3,rz:.39,s:.3,m:.6})}wires(e){let t=this.b;t.layer=`mid`;for(let n=0;n<46;n++){let n=e.range(-190,60),r=n+e.range(-14,14),i=e.range(8.5,26),a=i+e.range(-4,4),o=e.range(.8,3.2),s=e.chance(.7)?13.8:e.range(-4,6);if(n>20&&i>12)continue;let c=[];for(let e=0;e<=12;e++){let t=e/12;c.push([J(-13.8,s,t),J(i,a,t)-o*4*t*(1-t),J(n,r,t)])}for(let n=0;n<12;n++)t.beam(...c[n],...c[n+1],e.range(.014,.03),{t:Z.DARK});e.chance(.4)&&this.cables.push(c)}for(let e of[-1,1])for(let n=0;n<3;n++)for(let r=0;r<9;r++){let i=60-r*23,a=8+n*.35,o=null;for(let r=0;r<=6;r++){let s=r/6,c=[e*(9.7+n*.1),a-4.4*s*(1-s)*(.6+.2*n),i-23*s];o&&t.beam(...o,...c,.014,{t:Z.DARK}),o=c}}}rooftopBuilding(e){let t=this.b,{x0:n,x1:r,z0:i,z1:a,y:o}=yv,s=(n+r)/2,c=(i+a)/2,l=r-n,u=a-i;t.layer=`main`,t.box(s,0,c,l-1,o-.6,u-1,{t:Z.FACADE,s:.37,m:.45});for(let e=0;e<=8;e++){let r=n+l*e/8;t.box(r,0,i+.3,.8,o-1,1.6,{s:.37})}for(let e=0;e<=14;e++){let r=i+u*e/14;t.box(n+.3,0,r,1.6,o-1,.8,{s:.37})}for(let e=26;e<o-10;e+=24.5)t.box(s,e,c,l+1.16,2,u+1.16,{s:.4,m:.7});t.box(s,o-1.2,c,l+1.6,1.2,u+1.6,{s:.36,m:.72,bev:.05});let d=(e,n,r={})=>t.box((e+n)/2,o,i-.45,n-e,.95,.42,{s:.36,m:.75,bev:.05,...r});d(n-.7,22.5),d(37.2,r+.7),t.box(23.1,o,i-.42,1,.5,.42,{s:.36,rz:.1,m:.7}),t.box(36.5,o,i-.4,1.2,.36,.42,{s:.36,rz:-.14,m:.7});for(let n=0;n<7;n++)t.beam(24+n*1.9+e()*.5,o-.1,i-.45,24+n*1.9+e.range(-.3,.5),o+e.range(.2,.75),i-.5+e.range(-.3,.1),.012,{t:Z.RUST});t.box(n-.45,o,c,.42,.95,u,{s:.36,m:.75}),t.box(r+.45,o,c,.42,.95,u,{s:.36,m:.75}),t.layer=`near`;for(let a=0;a<70;a++){let a=e.range(.05,.3);t.box(e.range(n+1,r-1),o-a*.1,e.range(i,i+26),a*e.range(.8,2),a*.6,a*e.range(.8,2),{s:e(),ry:e()*6,rx:e.range(-.2,.2),m:.7})}t.layer=`mid`,t.box(47,o,i+17,9,4.6,7,{s:.2,m:.6}),t.box(47,o+4.6,i+17,9.8,.35,7.8,{s:.2,m:.85}),t.box(42.4,o,i+16,.1,2.2,1.1,{t:Z.METAL,v:2,s:.5});for(let e=0;e<4;e++)t.box(17.8,o+.2,i+8+e*3.4,2.6,1.5,2.6,{t:Z.METAL,v:1,s:.1*e,m:.6}),t.cyl(17.8,o+1.7,i+8+e*3.4,1,.22,{t:Z.METAL,v:5,hi:1});t.cyl(48,o+6.8,i+17,2,4,{t:Z.WOOD,s:.7,hi:1,m:.5}),t.cyl(48,o+10.8,i+17,2.1,.9,{t:Z.METAL,v:5,hi:1});for(let e of[-1,1])for(let n of[-1,1])t.box(48+e*1.3,o+4.9,i+17+n*1.3,.16,2,.16,{t:Z.RUST});t.beam(20,o+.35,i+7,20,o+.35,i+26,.16,{t:Z.RUST}),t.beam(20,o+.35,i+7,32,o+.35,i+7.4,.16,{t:Z.RUST}),t.box(41,o,i+4.2,.35,11,.35,{t:Z.RUST,tx:.5});for(let e=0;e<6;e++)t.box(41,o+5+e*.9,i+4.2,2.6-e*.3,.05,.05,{t:Z.RUST,bev:0});t.box(33.6,o+.42,i+3.1,.55,.05,.5,{t:Z.WOOD,v:1}),t.box(33.6,o+.45,i+3.36,.55,.6,.05,{t:Z.WOOD,v:1,rx:.2});for(let e of[-1,1])for(let n of[-1,1])t.box(33.6+e*.24,o,i+3.1+n*.21,.04,.44,.04,{t:Z.WOOD,v:1});this.roofs.push([s,o,c,l,u])}},wv=`
uniform sampler2D uReflTex; uniform mat4 uReflMat; uniform float uReflOn; uniform vec2 uReflRes;
vec2 rings(vec2 p,float sc,float seed,float rate){
  vec2 q=p*sc; vec2 i=floor(q), f=fract(q); vec2 h=h22(i+seed); float t=fract(uTime*rate*(.7+.6*h.x)+h.y);
  vec2 cell=h22(i+seed+floor(uTime*rate*(.7+.6*h.x)+h.y)*3.7); vec2 c=.28+.44*cell; vec2 v=f-c; float d=length(v);
  float r=t*.30; float w=.030; float a=exp(-pow((d-r)/w,2.))*(1.-t)*(1.-t); float s=sin((d-r)/w*2.6);
  return v/max(d,.01)*a*s;
}
`,Tv=`
void surf(inout Surf s, vec3 P, vec3 V){
  vec2 p=P.xz; float dist=length(uCamPos-P); float near=1.-smoothstep(18.,70.,dist); float px=max(length(fwidth(p)),1e-5);
  vec4 a=nz(p*.021), b=nz(p*.083+.3), c=nz(p*.37), d=mix(vec4(.5),nz(p*1.9),near);
  float av=step(abs(P.x),9.);
  // asphalt ----------------------------------------------------------------------
  vec3 col=mix(vec3(.030,.032,.035),vec3(.072,.072,.070),a.r*.6+b.g*.4)*(.72+.56*d.r);
  vec2 pc=floor(p/vec2(3.3,6.1)+a.g*.15); float patchv=step(.80,h12(pc)); col*=mix(1.,.62,patchv);
  float cr=max(1.-smoothstep(.012,.05+px,nz(p*.046+c.rg*.012).a), .8*(1.-smoothstep(.01,.07+px*2.,nz(p*.16+c.gr*.02).a))*smoothstep(.45,.6,b.r));
  cr*=1.-smoothstep(.02,.12,px);
  col*=1.-.75*cr;
  // paint, worn to a memory
  float wear=smoothstep(.34,.62,c.r*.55+b.g*.45+d.g*.12-.03);
  float ln=0.; float ax=abs(P.x);
  ln=max(ln,1.-smoothstep(.055,.055+px,abs(ax-.17)));
  ln=max(ln,(1.-smoothstep(.06,.06+px,abs(ax-4.55)))*step(.5,fract(P.z/7.)));
  ln=max(ln,(1.-smoothstep(.07,.07+px,abs(ax-8.25))));
  float zc=mod(P.z+58.+5.2,86.); float cross=step(zc,3.)*step(ax,8.6); ln=mix(ln,step(.5,fract(P.x/1.15)),cross); // crossings
  ln*=av*(1.-smoothstep(.05,.4,px)*.4);
  vec3 paint=mix(vec3(.42,.40,.36),vec3(.46,.30,.07),step(ax,.4));
  col=mix(col,paint*(.6+.4*d.r),ln*wear*.62);
  // drain covers
  vec2 mc=vec2(P.x-2.3,mod(P.z+9.,31.)-15.5); float mr=length(mc); float mh=1.-smoothstep(.40,.40+px,mr); float mg=step(.5,fract(mc.x*9.))*step(.5,fract(mc.y*9.));
  col=mix(col,vec3(.05,.045,.04)*(.6+.8*mg),mh*av); 
  // water level --------------------------------------------------------------------
  float hgt=a.r*.42+nz(p*.057+.7).g*.40+b.r*.22+.05*d.r*near-.05; 
  hgt-=.16*exp(-pow((ax-8.3)/.7,2.))*av;          // gutters run full
  hgt-=.10*exp(-pow((ax-2.9)/.55,2.))*av;         // wheel ruts
  hgt-=.09*patchv;
  float level=mix(.20,.425,uWet);
  float pud=smoothstep(-.012,.022,level-hgt); float shore=smoothstep(-.10,.0,level-hgt);
  float wet=uWet;
  col*=mix(1.,.46,shore*wet); 
  // moss, leaf litter
  float mo=smoothstep(.52,.70,cr*.32+b.r*.5+c.g*.28+.16*smoothstep(5.5,8.6,ax)*av-.02)*uMoss*(1.-pud);
  vec3 mc2=mix(vec3(.026,.043,.013),vec3(.075,.095,.028),c.r)*(.6+.8*d.g); col=mix(col,mc2,mo*.85);
  // normals --------------------------------------------------------------------------
  vec3 N=vec3(0.,1.,0.);
  float hh=(d.r*.010+c.r*.012)*(1.-pud)-cr*.02+mo*.02*d.g;
  vec3 Na=near>0.? bumpN(N,P,hh,near*1.1):N;
  vec2 rp=vec2(0.);
  if(uRain>.01&&dist<34.){ float rf=1.-smoothstep(14.,34.,dist); rp=(rings(p,1.6,1.,1.1)+rings(p+.37,2.3,5.,1.35)+rings(p*mat2(.8,.6,-.6,.8),3.1,9.,1.6)*.8+rings(p+3.1,1.1,13.,.8))*rf*min(uRain*1.2,1.); }
  float e=.02; float wv0=nz(p*.34+uTime*vec2(.012,.02)).r; vec2 wind=vec2(nz((p+vec2(e*3.,0.))*.34+uTime*vec2(.012,.02)).r-wv0,nz((p+vec2(0.,e*3.))*.34+uTime*vec2(.012,.02)).r-wv0)*.5;
  vec3 Np=normalize(vec3(rp.x*.42-wind.x,1.,rp.y*.42-wind.y));
  s.N=normalize(mix(Na,Np,pud));
  s.albedo=mix(col,col*.35+vec3(.004,.006,.006),pud);
  s.rough=mix(mix(.92,.44,shore*wet*.8+.2*wet),.045,pud); s.rough=mix(s.rough,.95,mo*.7);
  // reflection --------------------------------------------------------------------------
  float nv=sat1(dot(s.N,V)); float film=wet*mix(mix(.30,.62,shore),1.,pud)*(1.-.85*mo);
  float F=(.022+.978*pow(1.-nv,5.))*film; F=min(F*1.55,1.);
  if(uReflOn>.001&&uReflPass<.5){
    vec4 rc=uReflMat*vec4(P,1.); vec2 ruv=rc.xy/rc.w;
    float rg=mix(.60,.03,pud); 
    vec2 off=s.N.xz*vec2(.55,1.1)/(1.+dist*.10)*mix(.55,.42,pud);
    float j=ign(gl_FragCoord.xy); vec3 rf=vec3(0.); float tw=0.;
    // tall, narrow kernel: this is why wet streets draw lights into long vertical streaks
    for(int i=0;i<7;i++){ float k=(float(i)+j)/7.*2.-1.; float g=exp(-k*k*2.2); vec2 o=vec2((h12(gl_FragCoord.xy+float(i)*7.3+uFrame)-.5)*.034,k*.17)*rg;
      vec2 u=ruv+off+o; float ed=smoothstep(0.,.03,u.x)*smoothstep(1.,.97,u.x)*smoothstep(0.,.02,u.y)*smoothstep(1.,.98,u.y);
      vec3 q=min(textureLod(uReflTex,clamp(u,.001,.999),rg*3.6).rgb,vec3(30.)); rf+=mix(fogTint(vec3(V.x,.2,V.z)*-1.)*.35,q,ed)*g; tw+=g; }
    rf/=tw;
    s.emissive+=rf*F*uReflOn; s.spec=1.-uReflOn; 
  } else s.spec=mix(.6,1.2,film);
  s.ao=mix(1.,.55,smoothstep(1.4,0.,abs(ax-9.2))*av);
}
`,Ev=class{constructor(){let e=C0({surface:Tv,fragPars:wv,params:{roughness:.9}}),t=new gl(9e3,9e3,1,1).rotateX(-Math.PI/2);this.mesh=new ms(t,e),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}},ey=`
${v1}
uniform float uCloudCover, uCloudBreak; uniform vec3 uCloudLit, uCloudDark;
varying vec3 vDir;
float cl(vec2 p, vec2 w){
  vec4 a=nz(p*.021+w*.4); vec2 q=p+(a.gr-.5)*3.2;
  return nz(q*.043+w).r*.56+nz(q*.131+w*1.9).g*.29+nz(q*.41+w*3.1).r*.15;
}
void main(){
  vec3 d=normalize(vDir);
  float sd=max(dot(d,uSunDir),0.);
  vec3 col=skyBase(d);
  // the disc itself
  float open=smoothstep(.30,.60,uCloudBreak); float disc=smoothstep(.99962,.99990,sd);
  col+=uSunColor*(disc*9.+pow(sd,2600.)*1.1)*open;
  if(d.y>-.02){
    float y=max(d.y,0.)+.075;
    vec2 p=d.xz/y*2.6; vec2 w=vec2(uTime*.0011,uTime*.0006);
    vec2 sp=uSunDir.xz/(max(uSunDir.y,0.)+.075)*2.6; vec2 toS=sp-p; float ld=length(toS); toS/=max(ld,.001);
    // the opening: a long horizontal tear around the sun
    vec2 az=vec2(atan(d.x,-d.z)-atan(uSunDir.x,-uSunDir.z), d.y-uSunDir.y);
    float tear=exp(-(az.x*az.x*1.5+pow(az.y-.02,2.)*62.))+.35*exp(-(az.x*az.x*5.+pow(az.y-.24,2.)*60.));
    float n=cl(p,w);
    float cover=uCloudCover-uCloudBreak*tear*.95;
    float thr=mix(.80,.24,cover);
    float dens=smoothstep(thr,thr+.24,n);
    float thick=smoothstep(thr+.02,thr+.42,n);
    float occ=0.; if(uSunColor.r>.01){ float st=.5; for(int i=0;i<4;i++){ occ+=smoothstep(thr,thr+.3,cl(p+toS*st,w)); st*=1.9; } }
    float lit=exp(-occ*.85);
    vec3 c=mix(uCloudLit,uCloudDark,thick*.85+.15*(1.-nz(p*.09-w).g));
    vec3 sunset=uSunColor*(.10+.55*pow(sd,5.)+1.3*pow(sd,40.));
    c+=sunset*lit*(1.-.72*thick);
    c+=uSunColor*pow(sd,90.)*(1.-thick)*2.2; // silver lining
    float hz=smoothstep(-.02,.10,d.y); // clouds dissolve in horizon haze
    col=mix(col,c,dens*mix(.25,1.,hz));
    col=mix(fogTint(d)*1.05,col,mix(.12,1.,smoothstep(-.01,.16,d.y)));
  } else col=fogTint(d);
  gl_FragColor=vec4(col,1.);
}`,ty=class{constructor(){let e=new Tl({uniforms:{...K},vertexShader:`varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; gl_Position.z=p.w*.9999995; }`,fragmentShader:ey,side:1,depthWrite:!1});this.mesh=new ms(new _l(10,32,24),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=50}},ny=[[1,.36,.1],[.1,.8,.95],[1,.1,.26],[1,.82,.6],[.26,.4,1],[1,.08,.035],[.95,.55,.12]];function ry(e,t,n,r,i){let a=(e,i)=>[t+e/4*r,n+i/4*r],o=(t,n)=>{e.beginPath(),e.moveTo(...a(...t)),e.lineTo(...a(...n)),e.stroke()},s=[()=>{o([0,0],[4,0]),o([2,0],[2,4])},()=>{o([0,0],[0,4]),o([0,4],[4,4])},()=>{e.strokeRect(...a(1,1.5),r/2,r/2.4)},()=>{o([0,1.4],[4,1.4]),o([1,1.4],[0,4]),o([3,1.4],[4,4])},()=>{o([4,0],[4,4]),o([1.6,2],[4,2])},()=>{e.beginPath(),e.arc(...a(2,2.6),r*.24,0,7),e.stroke()},()=>{o([0,0],[4,0]),o([0,0],[0,2]),o([4,0],[4,2])},()=>{o([0,4],[4,4]),o([2,2.4],[2,4])},()=>{o([.2,0],[1.4,1.2]),o([3.8,0],[2.6,1.2])}],c=i.int(2,3),l=new Set;for(let e=0;e<c;e++){let e;do e=i.int(0,s.length-1);while(l.has(e));l.add(e),s[e]()}}var iy=[`HOTEL`,`AURORA`,`ARCADE`,`NOODLES`,`CLINIC`,`RECALL`,`TOMORROW`,`OPEN`,`LUMEN`,`CINEMA`,`HOME`,`TEA`,`OPTICS`,`MIRAI`,`SLEEP`,`RADIO`],ay=class{constructor(e,t){this.group=new ai;let n=s1(4021),r=e.signSlots.length,i=new il(1,1,1),a=new Float32Array(r*4),o=new Float32Array(r*4),s=new U,c=new cn,u=new V,d=new V,f=new V(0,1,0),p=new fc(i,C0({vertexPars:`attribute vec4 aSign; attribute vec4 aRect; varying vec2 vSu; flat varying vec4 vSign; flat varying vec4 vRect; varying vec3 vOb; flat varying vec3 vSc;`,vertexEnd:`vSu=position.xy+.5; vSign=aSign; vRect=aRect; vOb=normal; vSc=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));`,fragPars:`uniform sampler2D uAtlas; uniform float uFl[8]; varying vec2 vSu; flat varying vec4 vSign; flat varying vec4 vRect; varying vec3 vOb; flat varying vec3 vSc;
        vec3 hue(float h){ ${ny.map((e,t)=>`if(h<${t}.5) return vec3(${e.map(e=>e.toFixed(3)).join(`,`)});`).join(` `)} return vec3(1.); }`,surface:`void surf(inout Surf s, vec3 P, vec3 V){
        float grime=nz(P.xy*.21+P.z*.17+vSign.y).r; float st=nz(vec2((P.x+P.z)*.9,P.y*.04)).g;
        s.albedo=mix(vec3(.05,.052,.055),vec3(.15,.06,.025),smoothstep(.5,.68,grime*.7+st*.35)); s.rough=.55; s.metal=.3;
        if(abs(vOb.z)>.5){
          vec2 u=vSu; if(vOb.z<0.) u.x=1.-u.x; float on=vSign.z*uFl[int(vSign.w+.5)]*uNeon; vec3 c=hue(vSign.x);
          if(vRect.w<0.){ // large display: slow image, dead rows, colour drift
            vec2 q=(u-.5)*vSc.xy; vec2 cell=fract(q*7.); float led=smoothstep(.5,.2,max(abs(cell.x-.5),abs(cell.y-.5))); led=mix(led,.45,smoothstep(.2,1.,length(fwidth(q*7.))));
            float t=uTime*.12+vSign.y*9.; vec2 w=q*.24; float a=length(w-vec2(sin(t)*.5,-.2)); float pet=sin(atan(w.y+.2,w.x)*5.+t*2.)*.18; float img=smoothstep(.06,0.,abs(a-.75-pet)-.02)+smoothstep(.05,0.,abs(a-.42-pet*.6)-.015)+.35*smoothstep(.9,.0,a);
            float row=step(.14,h12(vec2(floor(u.y*26.),floor(vSign.y*99.)))); float tear=step(.965,h12(vec2(floor(u.y*40.),floor(uTime*9.)))); float seg=step(.22,h12(floor(u*vec2(6.,4.))+vSign.y*31.));
            vec3 pic=mix(c,vec3(.9,.95,1.),.25)*(img+.10)+c*tear*.7; s.emissive=pic*led*row*seg*on*2.3; s.albedo=vec3(.02); s.rough=.25;
          } else {
            vec2 uv=vRect.xy+vec2(u.x,1.-u.y)*vRect.zw; vec4 a=texture2D(uAtlas,uv); float dirt=mix(.35,1.,smoothstep(.75,.35,st))*(.6+.6*grime);
            float dead=step(.86,h12(vec2(floor(u.y*5.),vSign.y*77.))); on*=1.-.9*dead;
            float bx=smoothstep(.4,.6,a.b);
            vec3 tube=mix(c,vec3(1.),.34)*a.r*7.5+c*a.g*2.0; vec3 lb=c*(bx*1.05*dirt)*(1.-a.r*.93);
            s.emissive=(bx>.5?lb:tube)*on; s.albedo=mix(s.albedo,bx>.5?vec3(.30,.29,.26)*dirt:mix(s.albedo,vec3(.3),a.r*.8),max(bx,a.r)); s.rough=mix(.5,.2,bx); s.metal=0.;
          }
        }
        s.albedo*=.7;
      }`,uniforms:{uAtlas:{value:function(e){let t=document.createElement(`canvas`);t.width=t.height=2048;let n=t.getContext(`2d`);n.fillStyle=`#000`,n.fillRect(0,0,2048,2048),n.lineCap=`round`,n.lineJoin=`round`;let r=(e,t,r)=>{n.globalCompositeOperation=`lighter`;for(let[i,a,o]of[[3.4,.16,14],[2,.3,6]])n.filter=`blur(${o}px)`,n.strokeStyle=n.fillStyle=`rgba(0,255,0,${a})`,n.lineWidth=t*i,e(r);n.filter=`none`,n.strokeStyle=n.fillStyle=`#ff0000`,n.lineWidth=t,e(r),n.globalCompositeOperation=`source-over`};for(let t=0;t<8;t++){let i=t*256;n.save(),n.beginPath(),n.rect(i,0,256,1024),n.clip();let a=e.int(3,5),o=Math.min(150,860/a/1.28),s=t%3==1;s&&(n.fillStyle=`rgba(0,0,255,1)`,n.fillRect(i+18,18,220,988)),s||r(()=>{n.strokeRect(i+26,26,204,972)},7);let c=a*o*1.28;r(()=>{let e=s1(100+t);for(let t=0;t<a;t++)ry(n,i+128-o/2,512-c/2+t*o*1.28+o*.14,o,e)},s?17:12),n.restore()}for(let e=0;e<16;e++){let t=e%2*1024,i=1024+(e>>1)*128;n.save(),n.beginPath(),n.rect(t,i,1024,128),n.clip();let a=e%3==0;a&&(n.fillStyle=`rgba(0,0,255,1)`,n.fillRect(t+6,i+8,1012,112)),n.textAlign=`left`,n.textBaseline=`middle`;let o=iy[e];n.font=`${a?500:300} 84px Jost, Futura, "Century Gothic", sans-serif`,`letterSpacing`in n&&(n.letterSpacing=`18px`),r(()=>{let r=s1(300+e);for(let e=0;e<2;e++)ry(n,t+46+e*100,i+28,72,r);a?n.fillText(o,t+290,i+68):n.strokeText(o,t+290,i+68);for(let e=0;e<2;e++)ry(n,t+830+e*92,i+34,60,r)},a?9:5),n.restore()}let i=new el(t);return i.generateMipmaps=!0,i.minFilter=l,i.anisotropy=8,i.flipY=!1,i.colorSpace=``,i}(n)},uFl:K.uFl}}),r);e.signSlots.forEach((e,r)=>{let i=e.z>-140&&e.z<60,l=+!!n.chance(i?.6:.42),m=n.pick([0,0,0,1,1,2,3,3,5,6,4]),h=n.chance(.5)?n.int(0,1):n.int(2,7),g=0,_=.22,v=e.w,y=e.h,b;if(e.kind===`blade`)b=[n.int(0,7)/8,0,1/8,.5],v=y*.25,u.set(e.side*-1*(14.25+v/2)*-1,e.y,e.z),u.x=e.side*(13.7-v/2);else if(e.kind===`band`){let t=n.int(0,15);b=[t%2*.5,.5+(t>>1)/16,.5,1/16],g=e.side*-Math.PI/2,y=Math.min(e.h,v/6.2),v=y*8<e.w?y*8:e.w,u.set(e.x,e.y,e.z)}else e.kind===`poster`?(b=[0,0,1,-1],m=l=1,h=3,u.set(e.x,e.y,e.z),_=.06):(b=[0,0,1,-1],g=e.side*-Math.PI/2,_=.5,m=n.pick([1,0,2]),u.set(e.x,e.y,e.z),h=n.int(2,7),l=+!!n.chance(.7));if(e.side>0&&e.z>-3&&e.z<16&&(l=0),c.setFromAxisAngle(f,g),d.set(v,y,_),s.compose(u,c,d),p.setMatrixAt(r,s),a.set([m,n(),l,h],r*4),o.set(b,r*4),l&&e.z>-260&&e.z<90){let n=ny[m],r=e.kind===`panel`,i=e.kind===`blade`?0:-e.side*(r?3:.8);t.add({pos:[u.x+i,u.y-(e.kind===`band`?.2:0),u.z+(e.kind===`poster`?.6:0)],color:n,power:r?46:e.kind===`blade`?5.2*y**.8:e.kind===`poster`?3:6.5,radius:r?42:e.kind===`blade`?13+y*1.6:11,vol:r?.0022:.0065,group:h})}}),i.setAttribute(`aSign`,new ic(a,4)),i.setAttribute(`aRect`,new ic(o,4)),p.computeBoundingSphere(),p.castShadow=!1,this.group.add(p),this.mesh=p,this.sun(t),this.ghost(),this.beaconPoints(e),this.lamps(e,t)}sun(e){let t=new Tl({uniforms:{...K},vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU=uv*2.-1.; vW=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vW; ${v1}
      void main(){ float r=length(vU); if(r>1.) discard; float y=vU.y;
        float sl=fract(y*34.); float slat=smoothstep(.0,.18,sl)*smoothstep(1.,.82,sl); slat=mix(slat,.75,smoothstep(.15,.6,fwidth(y*34.)));
        float id=floor(y*34.); float dead=step(.12,h11(id*1.7+3.)); vec2 blk=floor(vec2(vU.x*9.,y*17.)); float bk=step(.13,h12(blk+4.)); 
        float gl=step(.93,h12(vec2(id,floor(uTime*7.)))); float dim=.72+.28*sin(uTime*.5+y*2.); float brown=mix(.55,1.,smoothstep(.2,.5,nz(vec2(uTime*.05,.3)).r));
        vec3 c=mix(vec3(1.,.50,.17),vec3(1.,.20,.045),smoothstep(-.7,.9,-y+r*.4)); c*=(1.-.35*smoothstep(.75,1.,r))*slat*mix(.12,1.,dead)*mix(.25,1.,bk)*dim*brown*(1.-.6*gl);
        vec3 col=c*13.*uNeon+vec3(.01); 
        // punch through more haze than physics allows: it is the city's last beacon
        vec3 d=normalize(vW-uCamPos); float f=fogAmount(uCamPos,vW); f=min(f,mix(f,.86,.9)); col=mix(col,fogTint(d)+cityGlow(vW)*.35,f); gl_FragColor=vec4(col,1.); }`}),n=new ms(new al(vv.r,96),t);n.position.set(0,vv.y,vv.z+.4),this.group.add(n),this.sunDisc=n,this.sunLight=e.add({pos:[0,vv.y,vv.z+14],color:[1,.33,.09],power:26e3,radius:620,vol:.001,prio:.6,group:1})}ghost(){let e=new Tl({uniforms:{...K,uFl:K.uFl},transparent:!0,depthWrite:!1,blending:2,side:2,vertexShader:`varying vec2 vU; varying vec3 vW; void main(){ vU=uv; vec3 p=position; p.x+=sin(p.y*.4+position.y)*.1; vW=(modelMatrix*vec4(p,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }`,fragmentShader:`varying vec2 vU; varying vec3 vW; ${v1} uniform float uFl[8];
      float petal(vec2 p,float n,float r,float o){ float a=atan(p.y,p.x)+o; float l=length(p); float k=r*(.62+.38*abs(cos(a*n*.5))); return l-k; }
      void main(){ vec2 p=(vU-.5)*vec2(1.25,2.)*1.18; float t=uTime*.17; float open=.55+.45*sin(t); p.y-=.18; float sh=step(.97,h12(vec2(floor(vU.y*60.),floor(uTime*12.)))); p.x+=sh*.09;
        float a=0.; vec3 c=vec3(0.); for(int i=0;i<5;i++){ float k=float(i); float r=(.16+.115*k)*mix(.7,1.,open); float d=petal(p,5.,r,t*(k*.12+.2)+k*.63); float ln=.0035/(abs(d)+.004); float fill=smoothstep(.0,-.22,d)*.10; c+=mix(vec3(.18,.85,.95),vec3(1.,.42,.55),k/5.+.2*sin(uTime*.3))*(ln*.55+fill); }
        float stem=.004/(abs(p.x-.05*sin(p.y*4.))+.005)*step(p.y,-.12)*step(-.95,p.y); c+=vec3(.1,.7,.6)*stem*.4;
        float scan=.65+.35*sin(vU.y*520.); float roll=.75+.25*smoothstep(.0,.2,fract(vU.y*1.2-uTime*.09)); float ed=smoothstep(0.,.08,vU.x)*smoothstep(1.,.92,vU.x)*smoothstep(0.,.05,vU.y)*smoothstep(1.,.95,vU.y);
        c*=scan*roll*ed*uFl[4]*uNeon*.95; float f=fogAmount(uCamPos,vW); gl_FragColor=vec4(c*(1.-f*.9),1.); }`}),t=new ms(new gl(17,28,1,20),e);t.position.set(-7.6,33,-118),t.rotation.y=.32,t.renderOrder=60,this.group.add(t),this.ghostMesh=t}beaconPoints(e){let t=e.beacons,n=new uo;n.setAttribute(`position`,new Ca(t.flat(),3)),n.setAttribute(`seed`,new Ca(t.map((e,t)=>t*.618%1),1));let r=new Tl({uniforms:{...K,uPx:{value:1e3}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute float seed; varying float vB; varying vec3 vW; uniform float uTime,uPx; void main(){ vW=position; float a=step(.35,seed); float t=fract(uTime*.38+seed*7.); vB=a*pow(max(0.,1.-abs(t-.3)*4.),2.); vec4 p=viewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p; gl_PointSize=clamp(uPx*2.2/-p.z,2.,60.); }`,fragmentShader:`varying float vB; varying vec3 vW; ${v1} void main(){ vec2 q=gl_PointCoord-.5; float d=length(q)*2.; float k=exp(-d*d*18.)*2.5+exp(-d*3.5)*.16*(1.-smoothstep(.7,1.,d)); float f=fogAmount(uCamPos,vW); gl_FragColor=vec4(vec3(1.,.10,.04)*k*vB*5.*uNeon*(1.-f*.8),1.); }`});this.beacons=new wc(n,r),this.beacons.frustumCulled=!1,this.beacons.renderOrder=61,this.group.add(this.beacons)}lamps(e,t){let n=new il(.8,.03,.22),r=e.lamps,i=new fc(n,new Co({color:0xffffff}),r.length),a=new U,o=new W;this.lampState=r.map((e,n)=>{let r=e.on>.86?0:e.on>.72?6:e.on>.6?3:-1,s=r>=0&&!(e.x>0&&e.z>-8&&e.z<18);return a.makeTranslation(e.x,e.y-.04,e.z),i.setMatrixAt(n,a),i.setColorAt(n,o.setRGB(.01,.01,.01)),s&&t.add({pos:[e.x,e.y-.4,e.z],color:[1,.72,.42],power:30,radius:17,vol:.0075,group:r}),s?r:-1}),i.computeBoundingSphere(),this.lampMesh=i,this.group.add(i),this._c=o;let s=e.signal;this.signal=t.add({pos:[s.x,s.y-.55,s.z+.5],color:[1,.42,.05],power:5,radius:13,vol:.005}),this.signalMesh=new ms(new al(.13,20),new Co({color:0xffffff})),this.signalMesh.position.set(s.x,s.y-.18,s.z+.03),this.group.add(this.signalMesh)}update(e,t){let n=K.uNeon.value;this.lampState.forEach((e,t)=>{let r=e>=0?K.uFl.value[e]*14*n:.01;this.lampMesh.setColorAt(t,this._c.setRGB(r,r*.72,r*.42))}),this.lampMesh.instanceColor.needsUpdate=!0;let r=+(e%1.7<.85);this.signal.level=r,this.signalMesh.material.color.setRGB(12*r*n+.02,5*r*n+.01,.6*r*n),this.beacons.material.uniforms.uPx.value=t}},{sqrt:oy,abs:sy,min:cy,max:ly,hypot:uy}=Math,dy={union:cy,smin:(e,t,n)=>{let r=ly(n-sy(e-t),0)/n;return cy(e,t)-r*r*n*.25},smax:(e,t,n)=>-dy.smin(-e,-t,n),sphere:(e,t,n,r)=>uy(e,t,n)-r,ellipsoid:(e,t,n,r,i,a)=>{let o=uy(e/r,t/i,n/a),s=uy(e/(r*r),t/(i*i),n/(a*a));return s<1e-6?-cy(r,i,a):o*(o-1)/s},box:(e,t,n,r,i,a,o=0)=>{let s=sy(e)-r+o,c=sy(t)-i+o,l=sy(n)-a+o;return uy(ly(s,0),ly(c,0),ly(l,0))+cy(ly(s,c,l),0)-o},capsule:(e,t,n,r,i,a)=>{let o=i[0]-r[0],s=i[1]-r[1],c=i[2]-r[2],l=e-r[0],u=t-r[1],d=n-r[2],f=ly(0,cy(1,(l*o+u*s+d*c)/(o*o+s*s+c*c)));return uy(l-o*f,u-s*f,d-c*f)-a},cone:(e,t,n,r,i,a,o)=>{let s=i[0]-r[0],c=i[1]-r[1],l=i[2]-r[2],u=e-r[0],d=t-r[1],f=n-r[2],p=ly(0,cy(1,(u*s+d*c+f*l)/(s*s+c*c+l*l)));return uy(u-s*p,d-c*p,f-l*p)-(a+(o-a)*p)},cylX:(e,t,n,r,i,a=0)=>{let o=uy(t,n)-r+a,s=sy(e)-i+a;return cy(ly(o,s),0)+uy(ly(o,0),ly(s,0))-a},cylY:(e,t,n,r,i,a=0)=>{let o=uy(e,n)-r+a,s=sy(t)-i+a;return cy(ly(o,s),0)+uy(ly(o,0),ly(s,0))-a},cylZ:(e,t,n,r,i,a=0)=>{let o=uy(e,t)-r+a,s=sy(n)-i+a;return cy(ly(o,s),0)+uy(ly(o,0),ly(s,0))-a},torusZ:(e,t,n,r,i)=>uy(uy(e,t)-r,n)-i};function fy(e,t,n,r,{slack:i=1.25}={}){let a=Math.ceil((n[0]-t[0])/r)+1,o=Math.ceil((n[1]-t[1])/r)+1,s=Math.ceil((n[2]-t[2])/r)+1,c=a*o*s,l=new Float32Array(c).fill(1),u=oy(3)*6*.5*r*i,d=[];for(let n=0;n<s;n+=6)for(let i=0;i<o;i+=6)for(let c=0;c<a;c+=6){let f=e(t[0]+(c+3)*r,t[1]+(i+3)*r,t[2]+(n+3)*r),p=cy(c+6,a),m=cy(i+6,o),h=cy(n+6,s);if(sy(f)>u+r){if(f<0)for(let e=n;e<h;e++)for(let t=i;t<m;t++)l.fill(-1,c+a*(t+o*e),p+a*(t+o*e))}else{d.push([c,i,n,p,m,h]);for(let s=n;s<h;s++)for(let n=i;n<m;n++){let i=c+a*(n+o*s);for(let a=c;a<p;a++)l[i++]=e(t[0]+a*r,t[1]+n*r,t[2]+s*r)}}}let f=new Int32Array(c).fill(-1),p=[],m=a*o,h=[0,1,a,1+a,m,1+m,a+m,1+a+m],g=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],_=new Float32Array(8),v=(e,n,i)=>{let s=e+a*(n+o*i);if(f[s]>=0)return;let c=0;for(let e=0;e<8;e++)_[e]=l[s+h[e]],_[e]<0&&(c|=1<<e);if(c===0||c===255)return;let u=0,d=0,m=0,v=0;for(let[e,t]of g){if((c>>e&1)==(c>>t&1))continue;let n=_[e]/(_[e]-_[t]);u+=(e&1)+((t&1)-(e&1))*n,d+=(e>>1&1)+((t>>1&1)-(e>>1&1))*n,m+=(e>>2)+((t>>2)-(e>>2))*n,v++}f[s]=p.length/3,p.push(t[0]+(e+u/v)*r,t[1]+(n+d/v)*r,t[2]+(i+m/v)*r)};for(let[e,t,n,r,i,c]of d)for(let l=ly(0,n-1);l<cy(c,s-1);l++)for(let n=ly(0,t-1);n<cy(i,o-1);n++)for(let t=ly(0,e-1);t<cy(r,a-1);t++)v(t,n,l);let y=[],b=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?y.push(e,n,t,e,r,n):y.push(e,t,n,e,n,r))};for(let[e,t,n,r,i,c]of d)for(let u=ly(1,n);u<cy(c,s-1);u++)for(let n=ly(1,t);n<cy(i,o-1);n++)for(let t=ly(1,e);t<cy(r,a-1);t++){let e=t+a*(n+o*u),r=l[e]<0;r!==l[e+1]<0&&b(f[e-a-m],f[e-m],f[e],f[e-a],!r),r!==l[e+a]<0&&b(f[e-1-m],f[e-1],f[e],f[e-m],!r),r!==l[e+m]<0&&b(f[e-1-a],f[e-a],f[e],f[e-1],!r)}let x=p.length/3,S=new Float32Array(p.length),C=r*.35;for(let t=0;t<x;t++){let n=p[t*3],i=p[t*3+1],a=p[t*3+2];for(let o=0;o<2;o++){let s=e(n+C,i,a)-e(n-C,i,a),c=e(n,i+C,a)-e(n,i-C,a),l=e(n,i,a+C)-e(n,i,a-C),u=uy(s,c,l)||1;if(s/=u,c/=u,l/=u,S[t*3]=s,S[t*3+1]=c,S[t*3+2]=l,o===0){let t=ly(-r,cy(r,e(n,i,a)))*.8;n-=s*t,i-=c*t,a-=l*t}}p[t*3]=n,p[t*3+1]=i,p[t*3+2]=a}let w=new uo;return w.setAttribute(`position`,new Ca(p,3)),w.setAttribute(`normal`,new ba(S,3)),w.setIndex(y),w.computeBoundingSphere(),w.computeBoundingBox(),w}var py=(e,t,n)=>Y(e,t,n),my=[{name:`coupe`,L:2.25,W:.98,roof:1.3,belt:.8,nose:.5,tail:.7,cab:[-1.45,1.05],win:[-1.02,.42],r:.36,wb:1.38},{name:`van`,L:2.45,W:1.02,roof:2.02,belt:1.02,nose:.86,tail:1.02,cab:[-1.75,2.25],win:[-1.25,1.85],r:.38,wb:1.52}];function hy(e){let t=t=>{let n=J(e.nose,e.belt+.03,py(-e.L,-e.L+1.05,t)),r=J(e.belt+.03,e.tail,py(e.L-.55,e.L,t)),i=t<0?n:r,a=py(e.cab[0]-.02,e.win[0]+.12,t)*(1-py(e.win[1],e.cab[1]+.35,t));return i+(e.roof-i)*a};return(n,r,i)=>{let a=Math.abs(n),o=t(i),s=e.W*(1-.16*py(e.L-1,e.L,Math.abs(i))-.05*py(.55,.2,r))-Math.max(0,r-e.belt)*.3-.03*py(.62,.7,r)*py(.8,.72,r),c=dy.smax(dy.smax(a-s,r-o,.16),dy.smax(.22-r,Math.abs(i)-e.L+.12*(a/e.W)**2+.1*Math.abs(r-.5),.12),.1)*.86;for(let t of[-e.wb,e.wb]){let n=dy.cylX(a-e.W,r-e.r,i-t,e.r+.075,.3,.03);c=dy.smax(c,-n,.03);let o=Math.abs(dy.cylX(a-e.W,r-e.r,i-t,e.r+.1,.5))-.025;r>.2&&(c=dy.smin(c,Math.max(o,a-s-.028,.75*e.W-a),.03))}return c=Math.max(c,-dy.box(a-e.W*.62,r-(e.nose-.05),i+e.L,.25,.045,.1,.03)),c=Math.max(c,-dy.box(n,r-(e.tail-.14),i-e.L,e.W*.76,.035,.09,.02)),c=Math.max(c,-dy.box(n,r-.34,i+e.L,.5,.07,.11,.02))}}var gy=`
varying vec3 vO; varying vec3 vON; flat varying vec4 vCar;
uniform vec4 uC1; uniform vec4 uC2; // belt, roof, winA, winB | W, L, nose, tail
float ln(float x,float w){ return 1.-smoothstep(w,w+.012,abs(x)); }
void surf(inout Surf s, vec3 P, vec3 V){
  vec3 o=vO; float ax=abs(o.x); float seed=vCar.x; vec3 n=vON;
  float belt=uC1.x, roof=uC1.y, wa=uC1.z, wb=uC1.w;
  vec4 a=nz(o.zy*.23+seed), b=nz(o.xz*.31+seed*2.), c=nz(o.zy*1.7+o.x), f=nz((o.zy+o.xx)*5.1);
  // glazing
  float side=step(.55,abs(n.x)); float h=(o.y-belt-.035)/(roof-belt-.13);
  float g=0.;
  if(side>.5){ float za=wa+.10+h*.10, zb=wb+.25+(1.-h)*.20; g=step(0.,h)*step(h,1.)*step(za,o.z)*step(o.z,zb); g*=1.-ln(o.z-(wa+wb)*.5-.12,.035); }
  else { g=step(.05,h)*step(h,.98)*step(ax,uC2.x*.80-h*.14)*step(.25,abs(n.z)); }
  float hole=g*step(.60,h11(seed*17.+floor(o.z*.7)*3.+sign(o.x)*7.)); 
  float crack=g*(1.-smoothstep(.0,.03,nz(o.zy*.35+o.x*.2+seed).a))*step(.35,seed);
  // paint
  vec3 p=vCar.y<.5? vec3(.20,.215,.22):vCar.y<1.5? vec3(.045,.10,.115):vCar.y<2.5? vec3(.34,.085,.035):vCar.y<3.5? vec3(.34,.31,.25):vec3(.038,.04,.045);
  float rust=smoothstep(.56,.70,a.r*.55+b.g*.35+.12*smoothstep(.6,.25,o.y)+c.g*.10+(vCar.z-.5)*.14);
  float dirt=smoothstep(.42,.70,b.r*.6+a.g*.4+.10*smoothstep(.7,.2,o.y));
  vec3 rc=mix(vec3(.13,.045,.018),vec3(.27,.11,.04),f.r)*(.6+.8*c.r);
  vec3 col=mix(p*(.75+.4*c.r),vec3(.085,.075,.058),dirt*.6); col=mix(col,rc,rust);
  s.rough=mix(mix(.28,.62,dirt),.88,rust); s.metal=mix(.25,.05,rust);
  float trim=step(o.y,.33); col=mix(col,vec3(.018),trim); s.rough=mix(s.rough,.7,trim);
  if(side>.5){ float zm=(wa+wb)*.5+.12; float sl=max(max(ln(o.z-(wa+.12),.004),ln(o.z-zm,.004)),ln(o.z-(wb+.10),.004))*step(.36,o.y)*step(o.y,belt+.03); sl=max(sl,ln(o.y-.36,.004)*step(wa+.12,o.z)*step(o.z,wb+.10)); col*=1.-.85*sl; float hd=step(abs(o.y-belt+.11),.014)*(step(abs(o.z-(zm-.16)),.085)+step(abs(o.z-(wb-.06)),.085)); col=mix(col,vec3(.02),hd); s.rough=mix(s.rough,.4,hd); col*=mix(1.,1.25,ln(o.y-belt+.03,.006)); }
  else if(o.z<0.){ float gr=step(abs(o.y-.40),.07)*step(ax,.52)*step(o.z,-uC2.y+.2); col=mix(col,vec3(.012)*(1.+step(.5,fract(o.y*40.))),gr); }
  // glass
  vec3 gl=mix(vec3(.012,.018,.02),vec3(.07,.07,.06),dirt*.55); col=mix(col,gl,g); s.rough=mix(s.rough,mix(.05,.35,dirt),g); s.emissive+=g*(1.-hole)*pow(1.-sat1(dot(s.N,V)),2.5)*fogTint(reflect(-V,s.N))*.5; s.metal*=1.-g; col=mix(col,vec3(.004),hole); s.rough=mix(s.rough,.9,hole); s.spec=1.-.9*hole; col+=crack*(1.-hole)*.12;
  // lamps
  float hl=step(o.z,-uC2.y+.17)*step(abs(o.y-uC2.z+.05),.05)*step(uC2.x*.36,ax)*step(ax,uC2.x*.88); float tl=step(uC2.y-.17,o.z)*step(abs(o.y-uC2.w+.14),.04)*step(ax,uC2.x*.76);
  col=mix(col,vec3(.22,.24,.25),hl); col=mix(col,vec3(.14,.008,.006),tl); s.rough=mix(s.rough,.12,max(hl,tl));
  s.emissive+=vec3(1.,.05,.02)*tl*vCar.w*(4.*uNeon)+vec3(1.,.9,.7)*hl*max(-vCar.w,0.)*3.*uNeon;
  // growth and leaf litter settle on every ledge
  float up=smoothstep(.45,.85,s.N.y); float mo=smoothstep(.50,.64,nz(P.xz*.55+seed).r*.5+c.g*.2+up*.22+(vCar.z-.5)*.20+.12*smoothstep(.5,.1,o.y))*uMoss; vec3 mc=mix(vec3(.026,.046,.012),vec3(.085,.115,.030),f.g)*(.55+.9*f.r); col=mix(col,mc,mo*.94); s.rough=mix(s.rough,.96,mo); s.metal*=1.-mo; s.spec*=1.-.8*mo;
  s.albedo=col; float hgt=mo*(f.r*.02+.012)+rust*f.g*.003; s.N=bumpN(s.N,P,hgt,1.);
  // standing drops
  if(!inRoom(P)){ vec2 q=(side>.5?o.zy:o.xz)*26.; vec2 id=floor(q); vec2 fr=fract(q)-.5; vec2 hh=h22(id+seed*9.)-.5; vec2 v=fr-hh*.55; float r=.10+.17*h12(id); float k=smoothstep(r,r*.4,length(v))*(1.-mo)*(1.-smoothstep(3.,8.,length(uCamPos-P)))*uWet; s.N=normalize(s.N+(vec3(0.,v.y,v.x)*side+vec3(v.x,0.,v.y)*(1.-side))*k*2.4); s.rough=mix(s.rough,.05,k); }
  s.ao=mix(.35,1.,smoothstep(.05,.55,o.y));
}`,_y=`varying vec3 vO; flat varying vec4 vCar;
void surf(inout Surf s, vec3 P, vec3 V){ float r=length(vO.yz); float a=atan(vO.z,vO.y); float rim=step(r,.68); float sp=smoothstep(.1,.35,abs(sin(a*5.)))*rim*step(.18,r); vec4 n=nz(P.xy*.7+P.z); s.albedo=mix(vec3(.018,.018,.019)*(.6+.8*n.r),mix(vec3(.16,.155,.15),vec3(.2,.08,.03),smoothstep(.4,.6,n.r))*(1.-.85*sp),rim); s.rough=mix(.85,.45,rim); s.metal=.3*rim; float m=smoothstep(.5,.62,n.g+.25*smoothstep(.0,-.8,vO.y)); s.albedo=mix(s.albedo,vec3(.045,.065,.018),m*.7); s.ao=.7; }`,vy=class{constructor(){this.group=new ai,this.spots=[];let e=s1(88),t=[[-5.9,-8.5,.1,0,1,.55,0],[6.4,-21,-.06,0,3,.75,0],[-6.7,-27.5,.16,1,0,.72,0],[2.9,-39,.42,0,4,.45,.8],[6.7,-34,3.2,1,3,.6,0],[-3.4,-47,-.5,0,2,.8,0],[6.8,19,3.1,0,0,.6,0],[-6.6,11.5,.03,1,4,.7,0],[-6.8,26,0,0,3,.9,0],[6.6,38,3.18,1,1,.8,0]];for(let n=0;n<40;n++){let r=e.sign();t.push([r*e.range(2.4,7.2),-56-n*7.5+e.range(-2,2),(r>0?Math.PI:0)+e.range(-.35,.35),+!e.chance(.68),e.int(0,4),e.range(.3,1),+!!e.chance(.12)])}for(let n=0;n<26;n++){let n=e.sign();t.push([n*e.range(18,90),21+e.range(-4,4)-86*e.int(0,2),Math.PI/2*n+e.range(-.4,.4),+!e.chance(.7),e.int(0,4),e.range(.4,1),0])}let n=e=>Math.abs(e[0])<10&&e[1]>-62&&e[1]<45;for(let[r,i]of[[0,!0],[1,!0],[0,!1],[1,!1]]){let a=my[r],o=t.filter(e=>e[3]===r&&n(e)===i),s=fy(hy(a),[-1.12,.16,-a.L-.1],[1.12,a.roof+.1,a.L+.1],i?.036:.1),c=new fc(s,C0({vertexPars:`attribute vec4 aCar; varying vec3 vO; varying vec3 vON; flat varying vec4 vCar;`,vertexEnd:`vO=position; vON=normal; vCar=aCar;`,surface:gy,uniforms:{uC1:{value:new Tn(a.belt,a.roof,...a.win)},uC2:{value:new Tn(a.W,a.L,a.nose,a.tail)}}}),o.length),l=new U,u=new cn,d=new fr,f=new V,p=new V(1,1,1),m=new Float32Array(o.length*4),h=new fc(new ol(1,1,1,28,1).rotateZ(Math.PI/2),C0({vertexPars:`varying vec3 vO; flat varying vec4 vCar;`,vertexEnd:`vO=position; vCar=vec4(0.);`,surface:_y}),o.length*4),g=new U;o.forEach((t,n)=>{let r=e.range(.02,.1);u.setFromEuler(d.set(e.range(-.012,.012),t[2],e.range(-.03,.03))),l.compose(f.set(t[0],-r,t[1]),u,p),c.setMatrixAt(n,l),m.set([e(),t[4],t[5],t[6]],n*4),this.spots.push({x:t[0],z:t[1],ry:t[2],type:a,green:t[5],m:l.clone(),lamp:t[6]});let i=0;for(let e of[-1,1])for(let o of[-a.wb,a.wb])g.makeTranslation(e*(a.W-.13),a.r+r*.3,o),o<0&&g.multiply(new U().makeRotationY(t[0]*7%1*.5)),g.multiply(new U().makeScale(.23,a.r,a.r)),h.setMatrixAt(n*4+i++,g.premultiply(l))}),s.setAttribute(`aCar`,new ic(m,4));for(let e of[c,h])e.castShadow=e.receiveShadow=!0,e.computeBoundingSphere(),this.group.add(e)}}},yy=`
  vec3 iw=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;
`,by=`
flat varying vec4 vLf; varying vec2 vLu;
void surf(inout Surf s, vec3 P, vec3 V){
  float k=vLf.x; vec3 c=mix(vec3(.030,.058,.014),vec3(.105,.150,.034),k); c=mix(c,vec3(.19,.115,.030),smoothstep(.86,1.,vLf.y)); c=mix(c,vec3(.10,.028,.018),step(.965,vLf.y)); 
  float mid=1.-smoothstep(.0,.07,abs(vLu.x)); c*=(.72+.5*vLu.y)*(1.+.35*mid); s.albedo=c*1.15; s.rough=mix(.62,.30,uWet); s.trans=.85; s.ao=vLf.z; s.spec=.8;
}`;function xy(e,t,n,r){let i=[],a=[],o=[],s=[];for(let c=0;c<t;c++){let t=e()*6.28,c=e()*.07*r,l=Math.cos(t)*c,u=Math.sin(t)*c,d=e()*6.28,f=e.range(.25,.75)*r,p=n*e.range(.45,1),m=e.range(.004,.0085)*(.6+r*.5),h=Math.cos(d),g=Math.sin(d),_=i.length/3;for(let e=0;e<=4;e++){let t=e/4,n=t*t*f*p,r=m*(1-t*.92),c=l+h*n,d=p*(t-.22*f*t*t),v=u+g*n;if(i.push(c-g*r,d,v+h*r,c+g*r,d,v-h*r),a.push(h*-t,.8,g*-t,h*-t,.8,g*-t),o.push(0,t,1,t),e<4){let t=_+e*2;s.push(t,t+1,t+2,t+1,t+3,t+2)}}}let c=new uo;return c.setAttribute(`position`,new Ca(i,3)),c.setAttribute(`normal`,new Ca(a,3)),c.setAttribute(`uv`,new Ca(o,2)),c.setIndex(s),c}var Sy=new U,Cy=new cn,wy=new V,Ty=new V,Ey=new fr,e2=new cn,t2=new V(1,0,0),n2=new V(0,1,0),r2=class{constructor(){this.b=new Map,this.n=0}add(e,t,n,r,i,a,o,s,c={}){let l=`${c.set||0}|${Math.floor(e/60)}|${Math.floor(n/60)}`,u=this.b.get(l);u||this.b.set(l,u={m:[],a:[]}),wy.set(r,i,a).normalize(),Cy.setFromUnitVectors(new V(0,0,1),wy),e2.setFromAxisAngle(new V(0,0,1),Math.PI+s.range(-.9,.9)),Cy.multiply(e2),e2.setFromAxisAngle(t2,s.range(-.75,.35)),Cy.multiply(e2),e2.setFromAxisAngle(n2,s.range(-.5,.5)),Cy.multiply(e2);let d=o*s.range(.6,1.25);Sy.compose(wy.set(e,t,n),Cy,Ty.set(d,d,d)),u.m.push(...Sy.elements),u.a.push(q((c.tone??.45)+s.range(-.28,.32)),s()*(c.dry??1),c.ao??.9,s()),this.n++}},i2=class{constructor(e,t){this.group=new ai,this.r=s1(909),this.L=new r2,this.stems=[],this.lods=[],this.city=e,this.ivy(),this.vines(),this.cars(t),this.trees(),this.bushes(),this.grass(t),this.flowers(),this.build()}ivy(){let{L:e,r:t}=this,n=(n,r,i,a,o,s,c=0,l=.15)=>{let u=Math.floor(i*a*s),d=t()*90;for(let s=0;s<u;s++){let s=t.range(-.5,.5),u=t(),f=l1(s*i*.8+d,u*a*.5+d)*.75+l1(s*i*2.7+d,u*a*2.1)*.35;if(f<.3+u*.42+Math.abs(s)*.5)continue;let p=t.range(.02,.22)*(.5+f);e.add(n*(14+c)-n*p,o+u*a,r+s*i,-n,t.range(-.1,.55),t.range(-.45,.45),l,t,{tone:.32+f*.35,ao:.55+p*2})}};for(let[e,t,r,i]of[[-1,-4,9,13],[-1,-31,12,16],[-1,-50,8,11],[1,-13,10,14],[1,-37,13,18],[1,12.4,4,13],[-1,9,6,10],[1,-54,7,12],[-1,36,12,13],[1,34,12,12],[-1,-84,16,18],[1,-96,18,20],[-1,-120,16,18],[1,-130,14,16]])n(e,t,r,i,.1,Math.abs(t)<60?78:34,0,Math.abs(t)<60?.145:.24);n(1,5.4,11,4,3.7,90,0,.13)}strand(e,t,n,r,i,a={}){let{L:o}=this,s=i.range(-.12,.12),c=i.range(-.12,.12),l=a.step??.075,u=[];for(let d=0;d<r;d+=l){let l=d/r,f=e+Math.sin(d*1.3+e*3)*.05+s*l,p=n+Math.cos(d*1.1+n*2)*.05+c*l;u.push([f,t-d,p]);let m=a.leaves??2;for(let e=0;e<m;e++){let e=i()*6.28;i.chance(.2+l*.25)||o.add(f+Math.cos(e)*.05,t-d,p+Math.sin(e)*.05,Math.cos(e),.25,Math.sin(e),(a.size??.1)*(1-l*.4),i,{tone:.35+l*.25,ao:.85,dry:.95})}}a.stem!==!1&&this.stems.push(u)}vines(){let e=this.r;for(let t of this.city.ledges)if(t.along===`x`){let n=t.z>-80,r=Math.floor((t.x1-t.x0)*(n?2.6:t.long?.8:.7));for(let i=0;i<r;i++){let r=e.range(t.x0,t.x1),i=l1(r*.35+t.z,3.1);i<.38||this.strand(r,t.y,t.z+e.range(-.1,.08),e.range(.8,n?4.4:9)*i*(n?1:1.3),e,n?{}:{size:.3,step:.28,leaves:2,stem:!1})}}else if(t.z0>-150){let n=t.z0>-70&&t.z1<30,r=Math.floor((t.z1-t.z0)*(n?2.2:.8));for(let i=0;i<r;i++){let r=e.range(t.z0,t.z1),i=l1(r*.22+t.side*9,7.7);i<.46||(t.side>0&&r>bv.z0-.4&&r<bv.z1+.4?e.chance(.5)&&this.strand(t.x,t.y,r,e.range(2.2,3.7)*i,e):this.strand(t.x+e.range(-.1,.1),t.y,r,e.range(.8,5.2)*i,e,n?{}:{size:.24,step:.2,stem:!1}))}}for(let t of this.city.cables)for(let n=0;n<t.length-1;n++){let r=e.int(0,3);for(let i=0;i<r;i++){let r=e();this.strand(J(t[n][0],t[n+1][0],r),J(t[n][1],t[n+1][1],r),J(t[n][2],t[n+1][2],r),e.range(.3,2.4),e,{size:.12,step:.1})}}}cars(e){let t=this.r,n=this.L;for(let r of e.spots){if(r.z<-75||Math.abs(r.x)>10||r.z>30)continue;let e=Math.floor(1500*r.green*r.green),i=t()*50,a=r.type;for(let o=0;o<e;o++){let e=t.range(-a.L,a.L),o=t.range(-a.W,a.W),s=l1(o*1.5+i,e*.9+i);if(s<.46)continue;let c,l=e>a.cab[0]+.45&&e<a.cab[1]-.1,u=Math.abs(o);c=u>a.W*.86?t.range(.2,a.belt):l?u>a.W*.72?t.range(a.belt,a.roof):a.roof:a.belt-.12*Y(a.L-1,a.L,Math.abs(e))*2,wy.set(o*(c>a.belt+.1?.86:1.02),c+t.range(0,.05),e).applyMatrix4(r.m),n.add(wy.x,wy.y,wy.z,t.range(-.5,.5)+(u>a.W*.8?Math.sign(o):0),u>a.W*.8?.4:1,t.range(-.5,.5),.1,t,{tone:.3+s*.4})}}}tree(e,t,n,r,i,a={}){let o=s1(i),s=this.L,c=this.stems,l=[],u=(e,t,n,r,i)=>{let a=[[...e,r]],s=[...e],d=[...t];for(let e=1;e<=5;e++){d[0]+=o.range(-.22,.22),d[1]+=o.range(-.06,.16),d[2]+=o.range(-.22,.22);let t=Math.hypot(...d);for(let e=0;e<3;e++)d[e]/=t,s[e]+=d[e]*n/5;a.push([...s,r*(1-e/5*.45)])}if(c.push(a),i<=0){l.push([...s]),l.push(a[3].slice(0,3));return}let f=i>2?3:o.int(2,3);for(let e=0;e<f;e++){let t=e/f*6.28+o()*1.4,a=o.range(.45,.95);u(s,[d[0]*.5+Math.cos(t)*a,d[1]*.75+o.range(0,.35),d[2]*.5+Math.sin(t)*a],n*o.range(.62,.82),r*.55,i-1)}};u([e,t,n],[o.range(-.1,.1),1,o.range(-.1,.1)],r*.34,r*.022,a.dep??3);let d=a.per??34;for(let e of l){let t=r*.085;for(let n=0;n<d;n++){let n=o()*6.28,r=Math.acos(o.range(-1,1)),i=t*Math.cbrt(o())*1.15,c=Math.sin(r)*Math.cos(n),l=Math.cos(r),u=Math.sin(r)*Math.sin(n);s.add(e[0]+c*i,e[1]+l*i*.72,e[2]+u*i,c,l+.5,u,a.leaf??.16,o,{tone:.42+l*.2,ao:.55+i/t*.45*(.6+.4*l),dry:.93})}}}trees(){let e=this.r;this.tree(-11.4,.1,-36,8.5,5),this.tree(-4.6,0,-58.5,7.4,8,{per:40}),this.tree(11.8,.1,-47,7.2,12),this.tree(-11.7,.1,4.5,6.6,15),this.tree(12,.1,-26,6,19),this.tree(11.9,.1,24,8,21),this.tree(-12,.1,21,7,23);for(let[t,n,r]of[[-9,-92,9],[8,-104,8],[-6,-128,10],[9,-170,11],[-8,-196,11],[5,-236,12]])this.tree(t,0,n,r,e.int(30,99),{leaf:.32,per:14});let t=yv.y;this.tree(39.8,t,34.6,4.6,41,{leaf:.12,per:44}),this.tree(17,t,47,5.4,43,{leaf:.13}),this.tree(51,t,38,5.8,45,{leaf:.14})}bushes(){let e=this.r;for(let[t,n,r,i,a]of this.city.roofs){let o=Math.hypot(t,r-40);if(o>700)continue;let s=Math.floor(i*a/(o<260?60:130)*e.range(.2,1.3)),c=o<260;for(let o=0;o<s;o++){let o=t+e.range(-.44,.44)*i,s=r+e.range(-.44,.44)*a;if(n===yv.y&&s<60&&Math.abs(t-34)<1)continue;let l=e.range(.8,2.6),u=c?30:13;for(let t=0;t<u;t++){let t=e()*6.28,r=e()*1.5,i=Math.sin(r)*Math.cos(t),a=Math.cos(r),u=Math.sin(r)*Math.sin(t);this.L.add(o+i*l,n+a*l*.8+.3,s+u*l,i,a+.4,u,c?.75:1.25,e,{tone:.25+a*.3,ao:.5+.5*a,set:`far`})}}}}grass(e){let t=this.r,n=[xy(t,16,.42,1),xy(t,22,.3,1.5),xy(t,12,.75,1.1)],r=n.map(()=>({m:[],a:[]})),i=(e,n,i,a,o)=>{let s=r[o??t.int(0,2)];Cy.setFromAxisAngle(n2,t()*6.28),Sy.compose(wy.set(e,n,i),Cy,Ty.set(a,a*t.range(.7,1.25),a)),s.m.push(...Sy.elements),s.a.push(q(t.range(.1,.95)),t(),.8,t())},a=e=>Math.abs(e)<2.1;for(let e=0;e<5200;e++){let e=t.range(-150,60),n=t.sign(),r=t(),o,s=0;r<.42?o=n*(8.85+t.gauss()*.35):r<.62?(o=n*(13.6+t.gauss()*.5),s=.16):r<.8?(o=n*t.range(9.3,13.5),s=.16):o=t.range(-8.5,8.5),o>13&&e>bv.z0&&e<bv.z1||l1(o*.35+5,e*.16)*.7+l1(o*1.3,e*.8)*.4<(r>.8?.68:.42)||a(o)&&e>-52&&e<10&&t.chance(.75)||i(o,s,e,t.range(.5,1.25)*(r>.8?.7:1))}for(let n of e.spots){if(n.z<-120||Math.abs(n.x)>12)continue;let e=Math.floor(46*n.green);for(let r=0;r<e;r++){let e=t()*6.28;wy.set(Math.cos(e)*(n.type.W+t.range(-.12,.25)),0,Math.sin(e)*(n.type.L+t.range(-.2,.25)));let r=Math.cos(n.ry),a=Math.sin(n.ry);i(n.x+wy.x*r+wy.z*a,0,n.z-wy.x*a+wy.z*r,t.range(.5,1.15))}}let{x0:o,x1:s,z0:c,y:l}=yv;for(let e=0;e<3400;e++){let e=t.range(o,s),n=c+t()**1.5*26-.2;l1(e*.28+1.7,n*.32+4)*.75+l1(e*1.1,n*1.2)*.35<.46||Math.abs(e-30)<.9&&n<c+1.6||i(e,l,n,t.range(.55,1.2))}for(let e=0;e<120;e++){let e=30+t.gauss()*7,n=c-.25+t()*.35;Math.abs(e-30)<.5||i(e,l-.02,n,t.range(.4,.9))}let u=C0({params:{side:2},wrap:.5,vertexPars:`attribute vec4 aLf; flat varying vec4 vLf; varying vec2 vLu;`,vertexPos:`${yy} float fy=uv.y*uv.y; float ph=iw.x*.5+iw.z*.7; transformed.x+=(sin(uTime*1.7+ph)+.5*sin(uTime*3.9+ph*2.3))*.035*fy*uWind; transformed.z+=cos(uTime*1.3+ph)*.022*fy*uWind;`,vertexEnd:`vLf=aLf; vLu=vec2(uv.x-.5,uv.y);`,surface:by.replace(`float mid=1.-smoothstep(.0,.07,abs(vLu.x));`,`float mid=0.; c=mix(c*.8,vec3(.12,.105,.038),vLf.y*.5*vLu.y);`).replace(`s.rough=mix(.62,.30,uWet); s.trans=.85; s.ao=vLf.z; s.spec=.8;`,`s.rough=.62; s.trans=.85*vLu.y; s.ao=vLf.z*mix(.35,1.,vLu.y); s.spec=.18*vLu.y;`)});n.forEach((e,t)=>{let n=r[t];e.setAttribute(`aLf`,new ic(new Float32Array(n.a),4));let i=new fc(e,u,n.m.length/16);i.instanceMatrix=new ic(new Float32Array(n.m),16),i.receiveShadow=!0,i.computeBoundingSphere(),i.name=`grass`,this.group.add(i)})}flowers(){let e=this.r,t=new uo,n=[],r=[],i=[],a=(e,t,i,a,o)=>(n.push(e,t,i),r.push(a,o),n.length/3-1);for(let e=0;e<13;e++){let t=e/13*6.283+e%2*.05,n=Math.cos(t),r=Math.sin(t),o=e%2?.035:0,s=-1,c=-1;for(let[e,t,l,u]of[[.1,.03,.01,0],[.3,.098,.055,.45],[.47,.092,.045,.8],[.57,.03,.012,1]]){let d=a(n*e-r*t,l+o,r*e+n*t,0,u),f=a(n*e+r*t,l+o,r*e-n*t,0,u);s>=0&&i.push(s,d,c,c,d,f),s=d,c=f}}let o=a(0,.075,0,1,1),s=null,c=null;for(let e=0;e<9;e++){let t=e/9*6.283,n=a(Math.cos(t)*.15,.02,Math.sin(t)*.15,1,0);s===null?c=n:i.push(o,n,s),s=n}i.push(o,c,s),a(0,0,0,2,0),i.pop,t.setAttribute(`position`,new Ca(n,3)),t.setAttribute(`uv`,new Ca(r,2)),t.setIndex(i),t.computeVertexNormals();let l=[];this.flowerPos=new V(.62,0,-5.2);let u=(t,n,r,i,a,o)=>{let s=o?o[0]*.06:e.range(-.05,.05),c=o?o[2]*.06:e.range(-.05,.05);this.stems.push([[t,n,r,.0035],[t+s*.5,n+i*.5,r+c*.5,.003],[t+s,n+i,r+c,.0025]]),l.push([t+s,n+i,r+c,a,o]);for(let a=0;a<4;a++){let a=e()*6.28;this.L.add(t,n+i*e.range(.05,.4),r,Math.cos(a),1.2,Math.sin(a),.055,e,{tone:.6,dry:.8})}},d=this.flowerPos;u(d.x,0,d.z,.225,.098,[.3,.62,.66]),u(d.x+.085,0,d.z+.03,.145,.07,[.62,.66,.3]),u(d.x-.07,0,d.z-.02,.105,.052,[-.35,.72,.52]);let{z0:f,y:p}=yv;for(let t=0;t<1500;t++){let t=e.range(15,53),n=f+e()**1.7*18;l1(t*.42+8,n*.5+1)<.5||Math.abs(t-30)<.45&&n<f+1.2||u(t,p,n,e.range(.12,.42),e.range(.05,.095))}u(30.62,p,f+.35,.26,.09),u(30.75,p,f+.5,.18,.07),u(30.5,p,f+.62,.14,.06);let m=new fc(t,C0({params:{side:2},wrap:.6,vertexPars:`varying vec2 vLu;`,vertexPos:`${yy} float ph=iw.x*.5+iw.z*.7; transformed.x+=sin(uTime*1.7+ph)*.16*uWind; transformed.z+=cos(uTime*1.3+ph)*.1*uWind;`,vertexEnd:`vLu=uv;`,surface:`varying vec2 vLu; void surf(inout Surf s, vec3 P, vec3 V){ s.albedo=vLu.x>.5?vec3(.62,.36,.04):mix(vec3(.62,.50,.30),vec3(.86,.82,.72),vLu.y); s.rough=.6; s.trans=.8; }`}),l.length),h=new V(0,1,0);l.forEach(([t,n,r,i,a],o)=>{a?Cy.setFromUnitVectors(h,wy.set(...a).normalize()):Cy.setFromEuler(Ey.set(e.range(-.55,.1),e()*6,e.range(-.3,.3))),m.setMatrixAt(o,Sy.compose(wy.set(t,n,r),Cy,Ty.set(i,i,i)))}),m.receiveShadow=!0,m.castShadow=!1,m.computeBoundingSphere(),this.group.add(m)}build(){let e=function(){let e=new uo;return e.setAttribute(`position`,new Ca([0,0,0,-.42,.42,.1,0,.45,-.03,.42,.42,.1,0,1.05,.06],3)),e.setAttribute(`uv`,new Ca([0,0,-.42,.42,0,.45,.42,.42,0,1],2)),e.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]),e.computeVertexNormals(),e}(),t=C0({params:{side:2},wrap:.45,vertexPars:`attribute vec4 aLf; flat varying vec4 vLf; varying vec2 vLu;`,vertexPos:`${yy} float ph=aLf.w*6.28; float hz=clamp(iw.y*.12,.15,1.); vec3 sw=vec3(sin(uTime*1.1+iw.x*.6+iw.z*.35)+.4*sin(uTime*2.7+ph),.3*sin(uTime*2.1+ph),cos(uTime*.9+iw.z*.5)); transformed+=sw*.10*hz*uWind; transformed.z+=sin(uTime*4.3+ph)*.05*uWind*position.y;`,vertexEnd:`vLf=aLf; vLu=uv;`,surface:by}),n=t.makeDepth();for(let[r,i]of this.L.b){let a=r.startsWith(`far`),o=new uo;o.index=e.index;for(let t of[`position`,`normal`,`uv`])o.setAttribute(t,e.attributes[t]);o.setAttribute(`aLf`,new ic(new Float32Array(i.a),4));let s=new fc(o,t,i.m.length/16);s.instanceMatrix=new ic(new Float32Array(i.m),16),s.customDepthMaterial=n,s.castShadow=!a,s.receiveShadow=!0,s.computeBoundingSphere(),s.name=`leaves`,this.group.add(s),this.lods.push({mesh:s,c:s.boundingSphere.center.clone(),r:s.boundingSphere.radius,max:a?900:260})}this.L.b.clear();let r=[],i=[],a=[],o=new V,s=new V,c=new V;for(let e of this.stems){let t=e[0][3]>.03?8:4,n=e[0].length===3?4:1,l=e.filter((t,r)=>r%n===0||r===e.length-1);if(l.length<2)continue;let u=r.length/3;l.forEach((e,n)=>{let d=l[Math.min(n+1,l.length-1)],f=l[Math.max(n-1,0)];o.set(d[0]-f[0],d[1]-f[1],d[2]-f[2]).normalize(),s.set(0,0,1),Math.abs(o.z)>.9&&s.set(1,0,0),s.cross(o).normalize(),c.crossVectors(o,s);let p=e[3]??.006;for(let o=0;o<t;o++){let d=o/t*6.283,f=Math.cos(d),m=Math.sin(d),h=s.x*f+c.x*m,g=s.y*f+c.y*m,_=s.z*f+c.z*m;if(r.push(e[0]+h*p,e[1]+g*p,e[2]+_*p),i.push(h,g,_),n<l.length-1){let e=(o+1)%t,r=u+n*t;a.push(r+o,r+e,r+t+o,r+e,r+t+e,r+t+o)}}})}let l=new uo;l.setAttribute(`position`,new Ca(r,3)),l.setAttribute(`normal`,new Ca(i,3)),l.setIndex(a);let u=new ms(l,C0({surface:`void surf(inout Surf s, vec3 P, vec3 V){ vec4 n=nz(vec2(P.x+P.z,P.y*.3)*1.7), m=nz(P.xy*.4+P.z); s.albedo=mix(vec3(.045,.032,.020),vec3(.13,.10,.07),n.r)*(.6+.7*n.g); s.albedo=mix(s.albedo,vec3(.05,.075,.02),smoothstep(.45,.62,m.r)*.8); s.rough=.85; s.N=bumpN(s.N,P,n.r*.02,1.); }`}));u.castShadow=u.receiveShadow=!0,this.group.add(u),this.stems=null}updateLOD(e){for(let t of this.lods)t.mesh.visible=t.c.distanceTo(e)-t.r<t.max}},a2=`
vec3 airLight(vec3 p, float fwd){ // cheap light pickup for tiny things in the air; brighter when back-lit
  vec3 c=vec3(0.); vec3 v=normalize(p-uCamPos); bool ins=inRoom(p);
  for(int i=0;i<NL;i++){ if(uLP[i].w==0.||(uLP[i].w<0.)!=ins) continue; vec3 L=uLP[i].xyz-p; float d2=dot(L,L); float r=abs(uLP[i].w); float w=sat1(1.-d2/(r*r)); float ph=.35+fwd*pow(sat1(dot(v,L)*inversesqrt(d2)),6.); c+=uLC[i].rgb*w*ph/(d2+1.2); }
  float s=sat1(dot(v,uSunDir)); return c+(ins?uRoomAmb*.5:uAmbSky*.28)+uSunColor*(.05+fwd*.35*pow(s,10.));
}`,o2=class{constructor(){this.group=new ai;let e=s1(5);this.rain=[this.makeRain(12e3,19,13,.0013,.42,e),this.makeRain(9e3,64,40,.0036,1.15,e)],this.makeSplash(e),this.makeMotes(e),this.makeBirds(e),this.uMotes.value=.4,this.group.traverse(e=>{(e.isMesh||e.isPoints)&&e.layers.set(1)})}makeRain(e,t,n,r,i,a){let o=new md;o.setAttribute(`position`,new Ca([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),o.setIndex([0,1,2,1,3,2]);let s=new Float32Array(e*4);for(let t=0;t<e*4;t++)s[t]=a();o.setAttribute(`aR`,new ic(s,4)),o.instanceCount=e;let c=new ms(o,new Tl({uniforms:{...K,uBox:{value:new V(t,n,t)},uDim:{value:new B(r,i)},uPxS:this.uPxS||={value:.001}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${v1} ${a2} attribute vec4 aR; uniform vec3 uBox; uniform vec2 uDim; uniform float uPxS; varying vec3 vC; varying vec2 vQ; varying vec3 vW;
        void main(){ vec3 vel=vec3(.9*uWind+(aR.w-.5)*.5,-(8.2+aR.w*2.6),.5*uWind); vec3 p=aR.xyz*uBox+vel*uTime; vec3 c=uCamPos; p=mod(p-c+uBox*.5,uBox)-uBox*.5+c;
          vec3 ax=normalize(vel); vec3 q=p-ax*position.y*uDim.y*(.6+.8*aR.w); vec3 vd=normalize(q-uCamPos); float dist=length(q-uCamPos); vec3 sd=normalize(cross(ax,vd)); float w=max(uDim.x,uPxS*dist*.62); float a=uDim.x/w; q+=sd*position.x*w;
          bool shel=inRoom(q)||(q.x>14.1&&q.x<22.&&q.z>.8&&q.z<9.8&&q.y<7.3)||q.y<0.; float show=step(aR.x*.97+.015,uRain*1.0);
          vec3 lp=airLight(p,2.6); vC=lp*a*show*(shel?0.:1.)*smoothstep(.5,2.4,dist)*smoothstep(uBox.x*.5,uBox.x*.32,dist); vQ=position.xy; vW=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); if(show*a<.001||shel) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`${v1} varying vec3 vC; varying vec2 vQ; varying vec3 vW; void main(){ float k=(1.-vQ.x*vQ.x)*smoothstep(0.,.25,vQ.y)*smoothstep(1.,.45,vQ.y); gl_FragColor=vec4(vC*k*.95*(1.-fogAmount(uCamPos,vW)),1.); }`}));return c.frustumCulled=!1,c.renderOrder=80,this.group.add(c),c}makeSplash(e){let t=new md;t.setAttribute(`position`,new Ca([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),t.setIndex([0,1,2,1,3,2]);let n=new Float32Array(10400);for(let t=0;t<10400;t++)n[t]=e();t.setAttribute(`aR`,new ic(n,4)),t.instanceCount=2600;let r=new ms(t,new Tl({uniforms:{...K},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${v1} ${a2} attribute vec4 aR; varying vec3 vC; varying vec2 vQ; varying float vT; varying float vS;
        void main(){ float ph=uTime*(2.6+aR.w)+aR.z*10.; float t=fract(ph); vec2 h=h22(aR.xy*97.+floor(ph)); vec2 bx=vec2(17.); vec2 p=mod(h*bx-uCamPos.xz+bx*.5,bx)-bx*.5+uCamPos.xz; float ax=abs(p.x); float y=ax>8.9&&ax<14.1?.17:0.; vec3 c=vec3(p.x,y,p.y); float d=length(c-uCamPos); vec3 rt=normalize(cross(vec3(0,1,0),c-uCamPos)); float s=.016+.030*aR.x; vec3 q=c+rt*position.x*s*(.5+t)*1.3+vec3(0.,position.y*s*1.9,0.); vT=t; vQ=position.xy; vS=aR.x*50.; float show=step(aR.y,uRain)*step(ax,14.)*step(uCamPos.y,12.); vC=airLight(c+vec3(0,.05,0),1.8)*show*smoothstep(.4,1.2,d)*smoothstep(8.5,5.,d); gl_Position=show>0.?projectionMatrix*viewMatrix*vec4(q,1.):vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec3 vC; varying vec2 vQ; varying float vT; varying float vS; void main(){ vec2 q=vec2(vQ.x,vQ.y); float a=0.; for(int i=0;i<6;i++){ float f=float(i); float an=(f-2.5)*.42+sin(vS+f*4.)*.15; float sp=.62+.38*sin(vS*1.7+f*2.3); vec2 v=vec2(sin(an),cos(an))*sp; vec2 pp=vec2(v.x*vT*1.2, v.y*vT*1.75-1.55*vT*vT); float d=length((q-pp)*vec2(1.,1.)); a+=smoothstep(.11*(1.-vT*.5),.0,d); } float cr=smoothstep(.10,.0,abs(length(vec2(q.x*1.0,(q.y-.05)*3.4))-vT*.85))*.4*(1.-vT); gl_FragColor=vec4(vC*(a+cr)*(1.-vT)*2.2,1.); }`}));r.frustumCulled=!1,r.renderOrder=81,this.group.add(r),this.splash=r}makeMotes(e){let t=new Float32Array(6e3);for(let n=0;n<6e3;n++)t[n]=e();let n=new uo;n.setAttribute(`position`,new ba(new Float32Array(4500),3)),n.setAttribute(`aR`,new ba(t,4)),this.uMotes={value:.4},this.uMoteGlow={value:new W(0,0,0)};let r=new wc(n,new Tl({uniforms:{...K,uPxS:this.uPxS,uMotes:this.uMotes,uMoteGlow:this.uMoteGlow},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${v1} ${a2} attribute vec4 aR; uniform float uPxS,uMotes; uniform vec3 uMoteGlow; varying vec3 vC; varying float vS;
        void main(){ bool ci=inRoom(uCamPos); vec3 bx=ci?vec3(7.,3.6,8.):vec3(15.,9.,15.); vec3 p=aR.xyz*bx+vec3(sin(uTime*.21+aR.w*40.)*.5+uTime*(ci?.02:.16)*uWind,sin(uTime*.17+aR.x*30.)*.35+uTime*.03,cos(uTime*.19+aR.y*30.)*.5+uTime*(ci?.01:.10)); p=mod(p-uCamPos+bx*.5,bx)-bx*.5+uCamPos; float d=length(p-uCamPos); float tw=.5+.5*sin(uTime*(.6+aR.w*1.4)+aR.z*50.); float s=mix(.0022,.0075,aR.w*aR.w)*(1.+2.2*smoothstep(1.4,.2,d)); float px=s/(uPxS*d); vC=(airLight(p,3.4)+uMoteGlow*step(.72,aR.z)*2.)*tw*min(1.,px*px)*uMotes*smoothstep(.12,.5,d)*smoothstep(bx.x*.5,bx.x*.3,d)*step(.0,p.y); if(inRoom(p)!=ci) vC*=0.; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(px*2.6,1.6,34.); }`,fragmentShader:`varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*smoothstep(1.,.25,d)*1.5,1.); }`}));r.frustumCulled=!1,r.renderOrder=82,this.group.add(r)}makeBirds(e){let t=new md;t.setAttribute(`position`,new Ca([0,0,.42,0,0,-.5,.55,0,.05,.5,0,-.22,1.25,0,-.32,-.55,0,.05,-.5,0,-.22,-1.25,0,-.32,.09,-.05,0,-.09,-.05,0],3)),t.setIndex([0,2,1,1,2,3,2,4,3,0,1,5,1,6,5,5,6,7,0,8,9,1,9,8]);let n=new Float32Array(296);for(let t=0;t<74;t++)n[t*4]=e.gauss(),n[t*4+1]=e.gauss(),n[t*4+2]=e.gauss(),n[t*4+3]=e();t.setAttribute(`aR`,new ic(n,4)),t.instanceCount=74,this.uBird={value:new Tn(0,0,0,0)},this.uBirdDir={value:new V(1,0,0)};let r=new ms(t,new Tl({uniforms:{...K,uBird:this.uBird,uBirdDir:this.uBirdDir},side:2,vertexShader:`${v1} attribute vec4 aR; uniform vec4 uBird; uniform vec3 uBirdDir; varying vec3 vW; void main(){ float t=uTime; vec3 f=normalize(uBirdDir+vec3(sin(t*.3+aR.w*9.),cos(t*.41+aR.w*7.)*.6,sin(t*.37+aR.x*8.))*.14); vec3 rt=normalize(cross(vec3(0,1,0),f)); vec3 up=cross(f,rt); float gl=smoothstep(.2,.7,sin(t*.9+aR.w*30.)); float fl=sin(t*(8.5+aR.w*2.5)+aR.w*60.)*mix(1.,.12,gl); float ax=abs(position.x); vec3 p=position; p.y+=ax*fl*.55-max(ax-.5,0.)*fl*.35+ax*.10; vec3 o=vec3(aR.x*34.+sin(t*.5+aR.y*20.)*2.5,aR.y*13.+sin(t*.7+aR.w*20.)*1.4,aR.z*26.+cos(t*.45+aR.x*20.)*2.5); vec3 w=uBird.xyz+o+(rt*p.x+up*p.y+f*p.z)*(.62+.2*aR.w); vW=w; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(uBird.w<.5) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`${v1} varying vec3 vW; void main(){ vec3 c=mix(vec3(.012,.011,.012),uAmbSky*.2,.4); gl_FragColor=vec4(applyFog(c,vW),1.); }`}));r.frustumCulled=!1,r.renderOrder=55,this.group.add(r),this.birds=r}update(e,t){this.uPxS.value=2*Math.tan(e.fov*Math.PI/360)/t;let n=K.uRain.value>.02;for(let e of this.rain)e.visible=n;this.splash.visible=n&&e.position.y<12,this.birds.visible=this.uBird.value.w>.5}};function s2(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new uo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=c2(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=c2(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function c2(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ba(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var{smin:l2,smax:u2,box:d2,capsule:f2,cone:p2,cylX:m2,cylY:h2,cylZ:g2,sphere:_2,ellipsoid:v2,torusZ:y2}=dy;function b2(e,t,n,r,i){let a=fy(e,t,n,r),o=a.attributes.position,s=a.attributes.normal,c=o.count,l=new Float32Array(c*3),u=.016;for(let t=0;t<c;t++){let n=o.getX(t),r=o.getY(t),a=o.getZ(t),c=s.getX(t),d=s.getY(t),f=s.getZ(t);l[t*3]=typeof i==`function`?i(n,r,a,c,d,f):i,l[t*3+1]=q(e(n+c*.03,r+d*.03,a+f*.03)/.03),l[t*3+2]=q(1.35+e(n-c*u,r-d*u,a-f*u)/u)}return a.setAttribute(`aPart`,new ba(l,3)),a}function x2(e,t,n,r=72){let i=new hl(e.map(e=>new B(e[0],e[1])),r);i.deleteAttribute(`uv`);let a=i.attributes.position.count,o=e.length,s=new Float32Array(a*3);for(let n=0;n<a;n++){let r=e[n%o];s[n*3]=t,s[n*3+1]=r[2]??1,s[n*3+2]=r[3]??.35}return i.setAttribute(`aPart`,new ba(s,3)),i.applyMatrix4(n),i}var S2=(...e)=>s2(e.map(e=>e.index?e.toNonIndexed():e)),C2=`
varying vec3 vO; flat varying float vId; varying vec2 vAE;
void surf(inout Surf s, vec3 P, vec3 V){
  vec3 o=vO; vec4 a=nz(o.xy*1.9+o.z*1.3), b=nz(o.zy*4.1+o.x*2.), c=nz(o.xz*9.+o.y*7.); float ao=vAE.x, edge=vAE.y;
  vec3 col; float ro,me; float id=vId;
  if(id>9.5){ if(id<10.5){ vec2 q=abs(vec2(o.x,o.y-.004))-vec2(.146,.082)+.052; float f=length(max(q,0.))-.052; id=(f<0.&&o.z>.085)?3.:(abs(o.x)>.1975?2.:0.); } else if(id<11.5) id=o.y<-.098?1.:0.; else if(id<12.5) id=o.x<-.0975?4.:0.; else if(id<13.5) id=o.y<-.095?2.:0.; else id=o.y<.004?1.:0.; }
  float sv=1.; // panel seams are drawn, not modelled, so they stay crisp at any distance
  if(vId>9.5){ if(vId<10.5) sv=abs(o.z+.022); else if(vId<11.5){ sv=abs(o.y+.098); if(o.z>0.){ vec2 q=abs(vec2(o.x,o.y-.012))-vec2(.082)+.028; sv=min(sv,abs(length(max(q,0.))+min(max(q.x,q.y),0.)-.028)); } } else if(vId>14.5) sv=abs(o.y+.055); else if(vId>13.5) sv=abs(o.y-.004); else if(vId>12.5) sv=abs(o.y+.045); }
  if(vId>14.5) id=0.;
  float vent=1.; if(vId>10.5&&vId<11.5&&o.z>0.){ for(int i=0;i<3;i++){ vec2 q=abs(vec2(o.x+.030,o.y+.026+float(i)*.017))-vec2(.034,.0045)+.004; vent=min(vent,length(max(q,0.))-.004); } }
  float scr=smoothstep(.66,.72,nz(vec2(o.x*4.+o.z*5.,o.y*47.)).r)*.28+smoothstep(.70,.74,nz(vec2(o.y*6.,o.x*39.+o.z*31.)).g)*.22;
  if(id<.5||(id>1.5&&id<2.5)){
    col=id<.5?vec3(.56,.535,.475):vec3(.47,.155,.042); float wear=smoothstep(.42,.78,edge*.95+b.r*.42-.14+scr*.28); float rust=smoothstep(.55,.72,a.r*.6+b.g*.35+(1.-ao)*.22);
    vec3 bare=mix(vec3(.17,.16,.15),vec3(.20,.085,.035),rust); col*=.80+.35*c.r; float dirt=smoothstep(.35,.95,(1.-ao)*1.15+a.g*.55+.10*smoothstep(.1,-.2,o.y)-.12); col=mix(col,vec3(.085,.068,.046),dirt*.72); float run=smoothstep(.50,.72,nz(vec2(o.x*6.+o.z*5.,o.y*.8)).g); col=mix(col,col*.62,run*.32); col=mix(col,bare,max(wear*.85,rust*.55)); ro=mix(.34,.6,max(dirt,rust)); me=mix(.0,.7,wear*(1.-rust));
  } else if(id<1.5){ col=vec3(.030,.031,.033)*(.7+.7*c.r); ro=.55; me=.2; col=mix(col,vec3(.12,.05,.02),smoothstep(.6,.75,b.g)*.5); }
  else if(id<3.5){ col=vec3(.008,.009,.011); ro=.10+.25*smoothstep(.55,.75,a.r); me=0.; col+=.02*scr; }
  else { col=mix(vec3(.30,.295,.28),vec3(.20,.09,.04),smoothstep(.5,.7,b.r))*(.7+.5*c.g); ro=.36; me=.8; }
  s.albedo=col*mix(.5,1.,ao); s.rough=ro; s.metal=me; s.ao=mix(.30,1.,ao)*mix(.6,1.,smoothstep(.0,.3,P.y-uFloor));
  float fw=max(fwidth(o.x)+fwidth(o.y)+fwidth(o.z),1e-5)*.6; float sk=1.-smoothstep(.0022-fw*.5,.0022+fw,sv), lip=smoothstep(.0085,.0025,sv)*(1.-sk); s.albedo=mix(s.albedo,vec3(.15,.135,.12)*(.6+.8*c.g),lip*smoothstep(.35,.62,b.r)*.75);
  float hole=1.-smoothstep(-fw,fw,vent); sk=max(sk,hole); s.albedo*=1.-.93*sk; s.ao*=1.-.75*sk; s.metal*=1.-sk; s.rough=mix(s.rough,.7,sk);
  if(!inRoom(P)&&uWet>.3){ // beads of rain gather and run
    vec2 q=(abs(s.N.z)>.5?o.xy:(abs(s.N.x)>.5?o.zy:o.xz))*62.; vec2 i=floor(q), f=fract(q)-.5; vec2 h=h22(i)-.5; vec2 v=f-h*.55; float r=.13+.17*h12(i+3.); float k=smoothstep(r,r*.35,length(v))*step(.42,h12(i+9.))*uWet*(1.-smoothstep(2.,5.,length(uCamPos-P)));
    vec3 t=normalize(cross(s.N,vec3(.0,1.,.013))), u=cross(t,s.N); s.N=normalize(s.N-(t*v.x+u*v.y)*k*2.6); s.rough=mix(s.rough*.72,.05,k); }
}`,w2=class{constructor(e){this.root=new ai,this.root.name=`wanderer`,this.uFloor={value:0};let t=C0({vertexPars:`attribute vec3 aPart; varying vec3 vO; flat varying float vId; varying vec2 vAE;`,vertexEnd:`vO=position; vId=aPart.x; vAE=aPart.yz;`,fragPars:`uniform float uFloor;`,surface:C2,uniforms:{uFloor:this.uFloor},wrap:.12}),n=(e,n,r,i,a)=>{let o=new ai;if(o.position.set(n,r,i),e.add(o),a){let e=new ms(a,t);e.castShadow=e.receiveShadow=!0,o.add(e),o.mesh=e}return o},r=.0075,i=(e,t,n)=>{let r=t*.16,i=d2(e,t,n,.158-r*.25,.17,.128-r*.2,.098);return i=l2(i,v2(e,t+.075,n-.012,.172,.115,.142),.05),i=Math.max(i,-g2(e-.045,t-.05,n-.13,.021,.02))},a=b2(i,[-.2,-.21,-.17],[.2,.19,.17],r,11),o=b2((e,t,n)=>Math.max(Math.abs(i(e,t,n)-.0015)-.0022,Math.abs(e+.108)-.013,-n,Math.abs(t-.02)-.115),[-.2,-.15,0],[-.05,.15,.17],.005,2),s=b2((e,t,n)=>{let r=d2(e,t-.01,n+.152,.098,.105,.045,.026);for(let i=0;i<4;i++)r=Math.max(r,-d2(e,t-.055+i*.024,n+.2,.066,.006,.014,.004));return r=Math.min(r,dy.capsule(e,t,n,[-.115,-.06,-.12],[-.115,.07,-.13],.019))},[-.15,-.11,-.22],[.12,.13,-.08],r,12),c=b2((e,t,n)=>{let r=.046+.006*Math.cos(t*380);return h2(e,t-.2,n,r,.045)*.7},[-.07,.14,-.07],[.07,.26,.07],.006,1),l=b2((e,t,n)=>dy.sphere(Math.abs(e)-.158,t-.075,n,.041),[-.21,.02,-.05],[.21,.13,.05],r,1),u=b2((e,t,n)=>{let r=d2(e,t,n,.182-t*.1,.128,.128-t*.1,.082);r=l2(r,v2(e,t+.012,n+.015,.194,.112,.138),.04);let i=d2(e,t-.004,n-.15,.15,.086,.04,.062);return r=u2(r,-i,.012)},[-.23,-.15,-.17],[.23,.15,.15],r,10),d=(e,t,n,r,i)=>new U().makeRotationFromEuler(new fr(r,0,i)).setPosition(e,t,n),f=[[.059,-.03],[.0592,.016],[.0592,.021,1,.4],[.058,.0262,1,.8],[.0552,.029,1,.9],[.0524,.0288,1,.8],[.0502,.0262,.9,.6],[.0492,.0215,.7],[.0488,.017,.55],[.0486,-.022,.25]],p=S2(...[-1,1].map(e=>x2(f,4,d(e*.071,.004,.125,Math.PI/2,0)))),m=[[.052,-.02],[.052,.008],[.0518,.0115,1,.5],[.05,.0155,1,.8],[.0465,.0175,1,.8],[.042,.0178,1,.5],[.0375,.0174,.9,.5],[.0355,.015,.5],[.0335,.0136,.5],[.015,.0136,.8],[.013,.015,.9,.7],[.011,.016,1,.7],[0,.0162]],h=S2(...[-1,1].map(e=>x2(m,2,d(e*.187,-.004,-.01,0,-e*Math.PI/2)))),g=b2((e,t,n)=>Math.min(f2(e,t,n,[.125,.1,-.03],[.15,.215,-.05],.0045),_2(e-.15,t-.217,n+.05,.011),f2(e,t,n,[-.12,.1,-.03],[-.133,.15,-.035],.0045),h2(e-.125,t-.118,n+.03,.013,.012),h2(e+.12,t-.118,n+.03,.013,.012)),[-.16,.08,-.08],[.18,.24,0],.005,(e,t)=>t>.2?2:1);this.L1=.125,this.L2=.125,this.A1=.115,this.A2=.115;let _=S2(b2((e,t,n)=>f2(e,t,n,[0,0,0],[0,-.115,0],.0195),[-.03,-.14,-.03],[.03,.03,.03],.006,1),b2((e,t,n)=>p2(e,t,n,[0,-.012,0],[0,-.07,0],.04,.03),[-.05,-.11,-.05],[.05,.04,.05],.006,15)),v=S2(b2((e,t,n)=>{let r=p2(e,t,n,[0,-.025,0],[0,-.088,0],.027,.037);return Math.max(r,-(t+.13))},[-.05,-.14,-.05],[.05,.02,.05],.006,13),b2((e,t,n)=>Math.min(_2(e,t,n,.0245),m2(e,t,n,.02,.031,.004)),[-.04,-.03,-.03],[.04,.03,.03],.006,1)),y=(e,t,n,r,i)=>{let a=Math.cos(r),o=Math.sin(r),s=[a*i,-.036,o*i],c=[a*i*1.12,-.066,o*i*1+.004];return Math.min(f2(e,t,n,[a*i*.6,-.012,o*i*.6],s,.0088),f2(e,t,n,s,c,.0078))},b=b2((e,t,n)=>{let r=v2(e,t+.004,n,.027,.02,.023);for(let i of[.55,2.59,4.71])r=Math.min(r,y(e,t,n,i,.021));return r},[-.045,-.085,-.045],[.045,.03,.045],.0046,1),x=S2(b2((e,t,n)=>f2(e,t,n,[0,0,0],[0,-.125,0],.024),[-.035,-.16,-.035],[.035,.035,.035],.006,1),b2((e,t,n)=>p2(e,t,n,[0,-.03,.002],[0,-.075,.002],.04,.034),[-.05,-.12,-.05],[.05,.02,.05],.006,0)),S=S2(b2((e,t,n)=>Math.min(m2(e,t,n,.029,.034,.006),f2(e,t,n,[0,0,0],[0,-.125,0],.019)),[-.045,-.15,-.04],[.045,.035,.04],.006,1),b2((e,t,n)=>p2(e,t,n,[0,-.045,.002],[0,-.095,.002],.034,.043),[-.055,-.15,-.055],[.055,0,.055],.006,0)),C=b2((e,t,n)=>{let r=d2(e,t-.024,n-.024,.052,.04,.088,.034);return r=l2(r,v2(e,t-.032,n-.055,.05,.036,.052),.02),Math.max(r,-(t+.012))},[-.07,-.03,-.08],[.07,.08,.13],.0065,14);this.hips=n(this.root,0,.4,0),this.torso=n(this.hips,0,.105,0,S2(a,o,s,c,l)),this.head=n(this.torso,0,.345,.012,S2(u,p,h,g)),this.arms=[-1,1].map(e=>{let t=n(this.torso,e*.172,.075,0,_),r=n(t,0,-this.A1,0,v);return{s:e,u:t,f:r,h:n(r,0,-this.A2,0,b)}}),this.legs=[-1,1].map(e=>{let t=n(this.hips,e*.076,-.03,0,x),r=n(t,0,-.125,0,S);return{s:e,t,k:r,f:n(r,0,-.125,0,C)}}),this.makeEyes(),this.makeScarf(),this.makeLights(e),this.makeContact(),this.pose=null,this.last=new V(1e9,0,0),this.time=0}makeEyes(){this.uEye={uEyeCol:{value:new W(.35,.85,1)},uEyePow:{value:1},uLid:{value:0},uLow:{value:0},uTilt:{value:0},uLook:{value:new B},uPupil:{value:.5},uReflect:{value:new W(0,0,0)}};let e=new _l(.075,28,14,0,6.2832,0,.72).rotateX(Math.PI/2);e.translate(0,0,-.0565);let t=e=>new Tl({uniforms:{...K,...this.uEye,uSide:{value:e}},vertexShader:`varying vec2 vE; varying vec3 vN; varying vec3 vW; void main(){ vE=position.xy/.049; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vE; varying vec3 vN; varying vec3 vW; uniform float uTime,uEyePow,uLid,uLow,uTilt,uPupil,uSide; uniform vec2 uLook; uniform vec3 uEyeCol,uReflect,uCamPos,uAmbSky,uSkyHorizon;
      void main(){ vec3 V=normalize(uCamPos-vW), N=normalize(vN); vec2 p=vE-uLook*.22; float r=length(p), a=atan(p.y,p.x); float R=.74;
        float iris=smoothstep(R,R-.05,r)*smoothstep(uPupil*.56,uPupil*.56+.10,r); float fins=.72+.28*sin(a*26.+sin(r*18.)*.6); float ring=exp(-pow((r-R+.05)/.055,2.))*1.5+exp(-pow((r-uPupil*.56-.06)/.05,2.))*.9; float core=exp(-r*r*34.)*1.9; float halo=exp(-r*r*2.2)*.16;
        vec3 c=uEyeCol*(iris*fins*.50+ring*.9+halo)+mix(uEyeCol,vec3(1.),.35)*core*.8; 
        float y=vE.y+uTilt*uSide*vE.x*.55; float top=1.-2.*uLid; float lid=smoothstep(top+.03,top-.03,y); float lo=smoothstep(-1.+uLow*1.1-.03,-1.+uLow*1.1+.03,vE.y+vE.x*vE.x*.35*uLow); float open=lid*lo; vec3 shut=vec3(.035,.034,.032)*(.6+.4*smoothstep(.0,.2,abs(y-top)));
        vec3 col=mix(shut,c*uEyePow*1.5,open); 
        float f=pow(1.-max(dot(N,V),0.),3.); vec3 Rr=reflect(-V,N); vec3 env=mix(vec3(.01),uSkyHorizon*1.6,smoothstep(.1,.9,Rr.y)); float gl=smoothstep(.86,.97,dot(Rr,normalize(vec3(.35,.72,.45)+V*.2))); col+=env*(.05+f)+(uSkyHorizon*1.2+uReflect*.35)*gl*.45+uReflect*(.008+f*.55);
        col*=smoothstep(1.02,.93,length(vE)); gl_FragColor=vec4(col,1.); }`});this.eyes=[-1,1].map(n=>{let r=new ms(e,t(n));return r.position.set(n*.071,.004,.128),this.head.add(r),r}),this.uHeart={value:new W(.1,.3,.35)},this.heart=new ms(new al(.019,24),new Tl({uniforms:{c:this.uHeart},vertexShader:`varying vec2 u; void main(){u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 u; uniform vec3 c; void main(){ float r=length(u); gl_FragColor=vec4(c*(exp(-r*r*2.)+.4*smoothstep(.1,.0,abs(r-.8)))+.004,1.); }`})),this.heart.position.set(.045,.05,.119),this.torso.add(this.heart)}makeScarf(){this.NS=9;let e=this.NS,t=b2((e,t,n)=>{let r=Math.atan2(n,e),i=.01*Math.sin(r*5)+.006*Math.sin(r*11+1);return dy.torusZ(e,n,t-.195-.012*Math.sin(r*2+.6)+.022*Math.max(0,n/.1),.083+i*.5,.03+i*.4)*.8},[-.14,.13,-.14],[.14,.26,.14],.007,5),n=C0({params:{side:2},wrap:.35,surface:`void surf(inout Surf s, vec3 P, vec3 V){ vec4 a=nz(P.xy*2.3+P.z), b=nz(P.zy*9.); s.albedo=vec3(.46,.040,.026)*(.55+.55*a.r)*(.7+.6*b.g); s.rough=.93; s.trans=.35; s.N=bumpN(s.N,P,b.r*.006,1.); s.spec=.4; }`}),r=new ms(t,n);r.castShadow=r.receiveShadow=!0,this.torso.add(r),this.tails=[0,1].map(t=>{let r=new uo;r.setAttribute(`position`,new ba(new Float32Array(e*6),3)),r.setAttribute(`normal`,new ba(new Float32Array(e*6),3));let i=[];for(let t=0;t<e-1;t++){let e=t*2;i.push(e,e+1,e+2,e+1,e+3,e+2)}r.setIndex(i);let a=new ms(r,n);return a.frustumCulled=!1,a.castShadow=!0,{m:a,g:r,k:t,p:Array.from({length:e},()=>new V),q:Array.from({length:e},()=>new V),seg:t?.034:.043,w:.034}}),this.scarfGroup=new ai,this.tails.forEach(e=>this.scarfGroup.add(e.m))}makeLights(e){this.eyeLight=e.add({pos:[0,0,0],color:[.4,.85,1],power:.5,radius:3.4,vol:.003,master:`robot`,prio:30}),this.eyeLightIn=e.add({pos:[0,0,0],color:[.4,.85,1],power:.5,radius:3.4,vol:0,master:`robot`,prio:30,interior:!0})}makeContact(){this.uFeet={value:[new Tn,new Tn]},this.uBody={value:new Tn};let e=new Tl({uniforms:{uFeet:this.uFeet,uBody:this.uBody},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,blendSrcAlpha:200,blendDstAlpha:201,vertexShader:`varying vec2 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vP; uniform vec4 uFeet[2]; uniform vec4 uBody; void main(){ float k=1.; for(int i=0;i<2;i++){ vec2 d=vP-uFeet[i].xy; float h=uFeet[i].z; float r=.074+h*1.1; k*=1.-.80*exp(-pow(dot(d,d)/(r*r),1.35))/(1.+h*26.); } vec2 b=vP-uBody.xy; k*=1.-.50*exp(-dot(b,b)/.042); gl_FragColor=vec4(vec3(mix(1.,k,uBody.w)),1.); }`});this.contact=new ms(new gl(1.5,1.5).rotateX(-Math.PI/2),e),this.contact.renderOrder=1,this.contact.layers.set(1),this.contact.frustumCulled=!1}setContact(e){let t=this._c||=new V;this.legs.forEach((n,r)=>{t.set(0,0,.022).applyMatrix4(n.f.matrixWorld),this.uFeet.value[r].set(t.x,t.z,Math.max(0,t.y-e.y-.03),0)}),t.setFromMatrixPosition(this.hips.matrixWorld),this.uBody.value.set(t.x,t.z,0,1-q((e.sit??0)*3)),this.contact.position.set(e.x,e.y+.008,e.z),this.contact.visible=this._vis&&(e.sit??0)<.3}addTo(e){e.add(this.root,this.scarfGroup,this.contact)}set visible(e){this.root.visible=e,this.scarfGroup.visible=e,this.contact&&(this.contact.visible=e),this.eyeLight.level=this.eyeLightIn.level=+!!e,this._vis=e}get visible(){return this._vis}leg(e,t,n,r,i){let{L1:a,L2:o}=this,s=n-e.t.position.y,c=q(Math.hypot(s,r),.05,a+o-.002),l=Math.atan2(r,-s),u=q((a*a+c*c-o*o)/(2*a*c),-1,1),d=q((a*a+o*o-c*c)/(2*a*o),-1,1),f=Math.acos(u),p=Math.PI-Math.acos(d);e.t.rotation.set(-l-f,0,t),e.k.rotation.set(p,0,0),e.f.rotation.set(l+f-p+i,0,-t)}apply(e,t,n,r){this.root.position.set(e.x,e.y,e.z),this.root.rotation.set(0,e.yaw,0),this.uFloor.value=e.y;let i=e.walk??0,a=e.gait??0,o=e.sit??0,s=i/.52,c=Math.sin(t*1.5)*.004,l=-Math.abs(Math.sin(s*Math.PI*2))*.014*a+.006*a,u=J(.272-(e.crouch??0)*.085+l,.045,o);this.hips.position.set(Math.sin(s*Math.PI*2)*.012*a,u,o*-.02),this.hips.rotation.set((e.lean??0)*.4,Math.sin(s*Math.PI*2)*.09*a,Math.sin(s*Math.PI*2)*.055*a);for(let n of this.legs){let r=((s+(n.s>0?.5:0))%1+1)%1,i,c,l=0;if(r<.6)i=J(.156,-.156,r/.6),c=.014,l=r>.48?(r-.48)*2.2:0;else{let e=(r-.6)/.4;i=J(-.156,.156,e*e*(3-2*e)),c=.014+Math.sin(e*Math.PI)*.062,l=J(.26,-.22,e)}if(i*=a,c=J(.014,c,a),l*=a,o<.999&&this.leg(n,0,c-this.hips.position.y,i-.005,l),o>0){let r=Math.sin(t*1.25+(n.s>0?1.4:0))*.1*(e.swing??1);n.t.rotation.x=J(n.t.rotation.x,-1.42,o),n.k.rotation.x=J(n.k.rotation.x,1.34+r,o),n.f.rotation.x=J(n.f.rotation.x,.12,o)}}this.torso.rotation.set((e.lean??0)+.035*a+c,-Math.sin(s*Math.PI*2)*.1*a+(e.twist??0),-Math.sin(s*Math.PI*2)*.03*a),this.torso.position.y=.105+c,this.head.rotation.set(-(e.headPitch??0)-.02*Math.sin(s*Math.PI*4)*a,e.headYaw??0,e.headRoll??0,`YXZ`),this.head.position.y=.345+c*.6+(e.stretch??0)*.02;for(let t of this.arms){let n=t.s>0?e.armR:e.armL,r=Math.sin(s*Math.PI*2+(t.s>0?0:Math.PI))*.42*a,i=n?.[0]??0,o=n?.[1]??.13,c=n?.[2]??.32,l=n?.[3]??0;t.u.rotation.set(-i+r,0,t.s*o,`ZXY`),t.f.rotation.set(-c-Math.max(0,-r)*.4,0,0),t.h.rotation.set(l,0,0)}e.reach&&e.reachW>.001&&this.reachFor(this.arms[1],e.reach,e.reachW);let d=this.uEye,f=e.warm??0,p=e.eye??1;d.uEyeCol.value.setRGB(J(.2,1,f),J(.72,.42,f),J(1,.09,f)),d.uEyePow.value=p,d.uLid.value=q(e.lid??.08),d.uLow.value=e.low??0,d.uTilt.value=e.tilt??0,d.uLook.value.set(e.lookX??0,e.lookY??0),d.uPupil.value=e.pupil??.5,e.reflect?d.uReflect.value.setRGB(...e.reflect):d.uReflect.value.setRGB(0,0,0);let m=e.heart??0,h=.55+.45*(.5+.5*Math.sin(t*(2.2+m*1.2)))**3;this.uHeart.value.setRGB(J(.05,5.5,m)*h,J(.28,2.3,m)*h,J(.34,.5,m)*h),this.root.updateMatrixWorld(!0);let g=new V(0,0,.34).applyMatrix4(this.head.matrixWorld);for(let t of[this.eyeLight,this.eyeLightIn])t.pos.copy(g),t.color.copy(d.uEyeCol.value),t.power=.62*p*(1-.8*(e.lid??0));this.scarf(t,n,r||this.last.distanceTo(this.root.position)>.6,e),this.last.copy(this.root.position),this.setContact(e)}reachFor(e,t,n){this.root.updateMatrixWorld(!0);let r=this._v||={t:new V,q:new cn,q2:new cn,d:new V(0,-1,0),x:new V(1,0,0)};r.t.copy(t),this.torso.worldToLocal(r.t).sub(e.u.position);let i=this.A1,a=this.A2+.062,o=q(r.t.length(),.08,i+a-.004);r.t.normalize();let s=Math.acos(q((i*i+o*o-a*a)/(2*i*o),-1,1)),c=Math.PI-Math.acos(q((i*i+a*a-o*o)/(2*i*a),-1,1));r.q.setFromUnitVectors(r.d,r.t).multiply(r.q2.setFromAxisAngle(r.x,s)),e.u.quaternion.slerp(r.q,n),e.f.rotation.set(J(e.f.rotation.x,-c,n),0,0),e.h.rotation.x=J(e.h.rotation.x,.06,n)}eyeWorld(e=new V){return e.set(0,.004,.13).applyMatrix4(this.head.matrixWorld)}handWorld(e=1,t=new V){return t.set(0,-.06,0).applyMatrix4(this.arms[+(e>0)].h.matrixWorld)}scarf(e,t,n,r){let i=new V,a=new V,o=new V,s=new V,c=(r.wind??1)*K.uWind.value,l=n?90:Math.max(1,Math.min(4,Math.round(t/.008))),u=n?.011:q(t/l,1e-4,.012);for(let r of this.tails){i.set(r.k?-.052:-.085,.185,-.075).applyMatrix4(this.torso.matrixWorld);let d=o.set(0,0,-1).transformDirection(this.torso.matrixWorld).clone(),f=this.NS;if(n)for(let e=0;e<f;e++)r.p[e].copy(i).addScaledVector(d,e*r.seg*.5),r.p[e].y-=e*r.seg*.8,r.q[e].copy(r.p[e]);if(t>0||n)for(let t=0;t<l;t++){for(let t=1;t<f;t++){let n=r.p[t],i=r.q[t];a.set(1+Math.sin(e*2.1+t*.7+r.k*2)*1,Math.sin(e*3.7+t*.9+r.k)*.8+.35,.6+Math.cos(e*1.7+t*.5)*.9).multiplyScalar(2.2*c);let o=(n.x-i.x)*.965,s=(n.y-i.y)*.965,l=(n.z-i.z)*.965;i.copy(n),n.x+=o+a.x*u*u,n.y+=s+(a.y-9)*u*u,n.z+=l+a.z*u*u}r.p[0].copy(i);for(let e=0;e<5;e++)for(let e=1;e<f;e++){let t=r.p[e-1],n=r.p[e];o.subVectors(n,t);let a=o.length()||1e-5,s=(a-r.seg)/a;e===1?n.addScaledVector(o,-s):(t.addScaledVector(o,s*.5),n.addScaledVector(o,-s*.5)),o.set(n.x-i.x,0,n.z-i.z);let c=o.dot(d),l=.028+Math.min(e,3)*.022;c<l&&n.addScaledVector(d,(l-c)*.8)}}s.set(1,0,0).transformDirection(this.torso.matrixWorld);let p=r.g.attributes.position.array,m=r.g.attributes.normal.array;for(let t=0;t<f;t++){let n=r.p[Math.max(0,t-1)],i=r.p[Math.min(f-1,t+1)];o.subVectors(i,n).normalize();let a=Math.sin(e*1.9+t*.6+r.k)*.25*c,l=s.x+a*d.x,u=s.y+.15*Math.sin(t*.8+e*2)*c,h=s.z+a*d.z,g=Math.hypot(l,u,h),_=r.w*(.75+t/f*.35);for(let e of[0,1]){let n=(t*2+e)*3,i=e?_:-_;p[n]=r.p[t].x+l/g*i,p[n+1]=r.p[t].y+u/g*i,p[n+2]=r.p[t].z+h/g*i,m[n]=u/g*o.z-h/g*o.y,m[n+1]=h/g*o.x-l/g*o.z,m[n+2]=l/g*o.y-u/g*o.x}}r.g.attributes.position.needsUpdate=r.g.attributes.normal.needsUpdate=!0}}},{smin:T2,smax:E2,ellipsoid:e4,cone:t4,capsule:n4,box:r4,sphere:i4,torusZ:a4}=dy,o4=[`pelvis`,`chest`,`head`,`uaL`,`faL`,`uaR`,`faR`,`thL`,`shL`,`thR`,`shR`];function s4(e){let t=e===`man`,n=e===`woman`,r=e===`child`,i=t?1.79:n?1.67:1.1,a=i/1.75,o=r?{pel:.52,chest:.7,neck:.835,head:.955,shX:.1,shY:.782,hipX:.055,hip:.51,knee:.28,ank:.055,elb:[.15,.632],wr:[.178,.49]}:{pel:.95*a,chest:1.27*a,neck:1.475*a,head:1.615*a,shX:(t?.17:.14)*a,shY:1.388*a,hipX:.085*a,hip:.93*a,knee:.5*a,ank:.075*a,elb:[(t?.232:.196)*a,1.115*a],wr:[(t?.262:.222)*a,.875*a]},s=r?.9:t?1:.94,c=o.head,l=(e,n,i)=>{let a=e/s,o=(n-c)/s,l=i/s,u=Math.abs(a),d=e4(a,o-.022,l+.008,.075,.094,.094);return d=T2(d,e4(a,o+.05,l-.022,r?.055:t?.054:.048,.058,.057),.05),d=T2(d,i4(a,o+(r?.086:.094),l-.054,t?.02:.014),.03),d=T2(d,e4(u-.036,o+.028,l-.062,.022,.018,.018),.025),d=E2(d,-e4(u-.03,o-.002,l-.103,.02,.011,.014),.022),d=T2(d,t4(a,o,l,[0,.006,.082],[0,-.026,r?.094:.101],.006,.0095),.014),d=E2(d,-n4(u,o,l,[0,-.0585,.09],[.016,-.053,.082],.0025),.007),(d=T2(d,e4(u-.077,o+.006,l+.006,.008,.024,.015),.008))*s},u=(e,r,i)=>{let a=e/s,o=(r-c)/s,l=i/s,u=Math.abs(a),d;if(t)d=e4(a,o-.038,l+.014,.0835,.09,.098),d=E2(d,-(o-.034+Math.max(0,l)*-.42+Math.max(0,-l)*.85),.02),d=T2(d,e4(a-.022,o-.104,l-.04,.052,.024,.052),.03),d+=.0022*Math.sin(a*210+l*60)*q((o+.02)*20);else if(n){d=e4(a,o-.028,l+.016,.088,.098,.1),d=E2(d,-(o-.034-Math.max(0,l)*.34+Math.max(0,-l)*6),.022);let e=T2(e4(u-.066,o+.07,l+.004,.024,.115,.042),e4(a,o+.075,l+.056,.078,.125,.038),.05);d=T2(d,e,.045),d=T2(d,e4(a+.034,o-.082,l-.062,.048,.022,.034),.03),d+=.0022*Math.sin(Math.atan2(a,l+.02)*42+o*14)}else d=e4(a,o-.03,l+.014,.0865,.095,.1),d=E2(d,-(o-.028-Math.max(0,l)*.26+Math.max(0,-l)*1.6),.02),d=T2(d,e4(a-.01,o-.066,l-.076,.058,.024,.026),.025),d=Math.min(d,T2(e4(u-.104,o+.012,l+.036,.022,.026,.024),e4(u-.116,o+.076,l+.034,.024,.062,.025),.03)),d+=.0018*Math.sin(a*260+o*90);return d*s},d=r?.036:t?.054:.041,f=r?.028:t?.042:.031,p=r?.0195:t?.029:.0215,m=[o.shX,o.shY,0],h=[o.elb[0],o.elb[1],-.008],g=[o.wr[0],o.wr[1],.025],_=r?.62:t?1:.88,v=(e,t,n,r)=>T2(t4(e,t,n,m,h,d+r,f+r),t4(e,t,n,h,g,f+r,p+r),.003),y=(e,t,n)=>{let r=_,i=e-g[0]-.006*r,a=t-g[1],o=n-g[2],s=e4(i,a+.05*r,o-.004,.016*r,.05*r,.035*r);for(let e=0;e<4;e++){let t=(e-1.5)*.0175*r,n=[.158,.176,.17,.142][e]*r;s=T2(s,n4(i,a,o,[0,-.085*r,t],[-.012*r,-n,t*1.2+.006],.0083*r),.008*r)}return T2(s,n4(i,a,o,[-.004,-.035*r,.028*r],[-.014*r,-.1*r,.058*r],.0098*r),.014*r)},b=[o.hipX*1.06,o.knee,.012],x=[o.hipX*1.08,o.ank+.02,-.01],S=[o.hipX,o.hip,0],C=r?.05:t?.088:.07,w=r?.033:t?.058:.043,T=r?.024:t?.047:.027,E=r?.6:t?1:.86,D=(e,n,i)=>{let a=T2(t4(e,n,i,S,b,C,w),t4(e,n,i,b,x,w,T),.003);return t||(a=T2(a,e4(e-(b[0]+x[0])/2,n-J(o.knee,o.ank,.32),i+.016,w*.98,r?.075:.13,w*1.1),.03)),a},ee=(e,t,n)=>Math.max(T2(e4(e-x[0]-.004,t-.03*E,n-.058*E,.041*E,.044*E,.112*E),e4(e-x[0],t-.045*E,n+.012*E,.036*E,.055*E,.045*E),.03),-t+.003),O=t?o.pel-.1:n?.5:.33,k=(e,r,i)=>{let a=Math.abs(e),s;if(t)s=T2(e4(e,r-o.chest-.01,i,.158,.205,.108),e4(e,r-o.pel-.06,i+.004,.136,.165,.094),.12),s=T2(s,t4(a,r,i,[.03,o.neck-.035,-.015],[o.shX-.018,o.shY-.008,-.004],.046,.053),.06),s=T2(s,Math.max((Math.hypot(e,i*1.42)-.146-.03*q((O+.1-r)*4)*.3)*.72,O-r,r-O-.2),.05),s=T2(s,a4(e,i*1.12+.01,r-o.neck+.028+i*.22,.06,.015),.014),s+=.004*Math.sin(r*46+Math.sin(e*22)*1.6)*q((o.chest-r)*5)*q((r-O)*14);else if(n){s=T2(e4(e,r-o.chest,i,.124,.18,.088),e4(e,r-o.pel-.1,i,.106,.14,.084),.1),s=T2(s,e4(a-.054,r-o.chest-.004,i-.062,.054,.052,.044),.05),s=T2(s,t4(a,r,i,[.025,o.neck-.045,-.012],[o.shX-.016,o.shY-.01,-.004],.032,.04),.05);let t=q((o.pel+.13-r)/(o.pel+.13-O)),n=Math.atan2(i,e),c=.104+.125*t**.85+.013*Math.sin(n*8+.6*Math.sin(r*9))*t;s=T2(s,Math.max((Math.hypot(e,i*1.12)-c)*.8,O-r,r-o.pel-.15),.05)}else{s=T2(e4(e,r-o.chest,i,.088,.125,.072),e4(e,r-o.pel-.04,i,.086,.1,.075),.07),s=T2(s,t4(a,r,i,[.02,o.neck-.035,-.006],[o.shX-.01,o.shY-.006,0],.028,.033),.04);let t=q((o.pel+.1-r)/(o.pel+.1-O)),n=Math.atan2(i,e),c=.08+.098*t**.8+.01*Math.sin(n*7)*t;s=T2(s,Math.max((Math.hypot(e,i*1.08)-c)*.78,O-r,r-o.pel-.12),.045)}return s},A=t?o.wr[1]+.012:n?o.elb[1]-.09:o.elb[1]+.055,te=(e,n,i)=>Math.max(v(e,n,i,t?.009:r?.01:.007),A-n)+.0025*Math.sin(n*70+e*30),j=(e,n,i)=>{let a=Math.abs(e),d=n>o.neck-.24,f=Math.min(d?T2(l(e,n,i),t4(e,n,i,[0,o.neck-.05,-.012],[0,c-.05*s,-.002],r?.034:t?.056:.042,r?.032:t?.052:.038),.025):1,n<o.shY+.05?T2(v(a,n,i,0),y(a,n,i),.014):1,t?1:D(a,n,i)),p=d?u(e,n,i):1,m=T2(k(e,n,i),te(a,n,i),t?.038:.026);return t&&(m=Math.min(m,T2(D(a,n,i),Math.max(e4(e,n-o.pel+.045,i+.004,.132,.12,.09),n-o.pel),.05)+.0022*Math.sin(n*30+a*14))),[f,p,m,ee(a,n,i),r?Math.min(a4(e,i,n-o.neck+.01+.01*Math.sin(Math.atan2(i,e)*2),.052,.027+.003*Math.sin(Math.atan2(i,e)*9)),n4(e,n,i,[.036,o.neck-.02,.066],[.06,o.neck-.22,.094],.021),n4(e,n,i,[.018,o.neck-.02,.068],[.008,o.neck-.16,.096],.019)):1]},M=fy((e,t,n)=>{let r=j(e,t,n);return T2(T2(T2(r[0],r[2],.01),r[1],.006),Math.min(r[3],r[4]),.004)},[-.42*a-.05,-.02,-.24],[.42*a+.05,i+.1,.27],r?.0082:.0112,{slack:1.5}),ne={pelvis:[0,o.pel,0],chest:[0,o.chest-.1*a,0],head:[0,o.neck,0],uaL:[-o.shX,o.shY,0],faL:[-o.elb[0],o.elb[1],0],uaR:[o.shX,o.shY,0],faR:[o.elb[0],o.elb[1],0],thL:[-o.hipX,o.hip,0],shL:[-o.hipX*1.06,o.knee,0],thR:[o.hipX,o.hip,0],shR:[o.hipX*1.06,o.knee,0]},re={chest:`pelvis`,head:`chest`,uaL:`chest`,faL:`uaL`,uaR:`chest`,faR:`uaR`,thL:`pelvis`,shL:`thL`,thR:`pelvis`,shR:`thR`},N=o4.map(e=>{let t=new Es;return t.name=e,t});o4.forEach((e,t)=>{let n=re[e],r=ne[e];if(n){let e=ne[n];N[t].position.set(r[0]-e[0],r[1]-e[1],r[2]-e[2]),N[o4.indexOf(n)].add(N[t])}else N[t].position.set(...r)});let P=[[ne.pelvis,[0,o.pel+.12*a,0],.1],[[0,o.chest-.05,0],[0,o.neck-.04,0],.115],[[0,o.neck+.035,0],[0,i,0],.1],[ne.uaL,ne.faL,.045],[ne.faL,[-o.wr[0],o.wr[1]-.12*a,.03],.035],[ne.uaR,ne.faR,.045],[ne.faR,[o.wr[0],o.wr[1]-.12*a,.03],.035],[ne.thL,ne.shL,.06],[ne.shL,[-o.hipX*1.08,0,.03],.05],[ne.thR,ne.shR,.06],[ne.shR,[o.hipX*1.08,0,.03],.05]],ie=M.attributes.position,ae=ie.count,oe=new Uint16Array(ae*4),se=new Float32Array(ae*4),ce=new Float32Array(ae*4),le=new Float32Array(ae),ue=new Float32Array(11),de=[...ue.keys()];for(let e=0;e<ae;e++){let n=ie.getX(e),r=ie.getY(e),i=ie.getZ(e),s=Math.abs(n),c=j(n,r,i);Math.min(...c);for(let t=0;t<4;t++){let n=9;for(let e=0;e<5;e++)e!==t+1&&(n=Math.min(n,c[e]));ce[e*4+t]=q((n-c[t+1])*60,-1,1)}let l=k(n,r,i),u=Math.min(v(s,r,i,.008),y(s,r,i)),d=Math.min(D(s,r,i),ee(s,r,i)),f=u<l-.004&&u<d&&s>o.shX*.9&&r<o.shY-.1*a,p=!f&&r<o.hip-.12&&!(!t&&l<.012),m=q((u-l)/.03+.4),h=!t&&r<o.pel+.05&&l<.012;le[e]=t&&r<O+.004&&l>-.002?1:0;for(let e=0;e<11;e++){let[t,c,l]=P[e];if(f&&(e<3||e>6)||p&&e<7){ue[e]=0;continue}let u=Math.max(.006,n4(n,r,i,t,c,l*.8)+.028);if(e>=3&&e<=6&&(e<5==n>0?u=9:u+=m*.3*Y(o.shX*1.05,o.shX*.6,s)+(r<o.pel+.06?m*2:0)),e>=7){if(e<9==n>.003&&(u=9),h)u+=.055;else if(p){let t=q((r-o.knee)/(.16*a)*.5+.5),n=t*t*(3-2*t);ue[e]=e===7||e===9?n+1e-6:1-n+1e-6;continue}}e<3&&m<.4&&s>o.shX&&(u+=.12),e>=3&&e<=6&&!f&&r<o.pel+.06?ue[e]=0:ue[e]=1/u**3.4}if(h&&!f){ue[0]*=2.5;for(let e=3;e<7;e++)ue[e]=0}ue.some(e=>e>0)||(ue[0]=1),de.sort((e,t)=>ue[t]-ue[e]);let g=0;for(let e=0;e<4;e++)g+=ue[de[e]];for(let t=0;t<4;t++)oe[e*4+t]=de[t],se[e*4+t]=ue[de[t]]/g}{let e=(e,t,n)=>{let r=0;for(let i=0;i<4;i++)oe[e*4+i]>=t&&oe[e*4+i]<=n&&(r+=se[e*4+i]);return r},t=(t,n,r)=>{let i=t.map(t=>e(t,n,r));return Math.max(...i)-Math.min(...i)},n=M.index.array,r=[];for(let e=0;e<n.length;e+=3){let i=[n[e],n[e+1],n[e+2]],s=Math.min(...i.map(e=>ie.getY(e)));s<o.shY-.15*a&&t(i,3,6)>.35||s<o.hip-.16&&(t(i,7,8)>.5||t(i,9,10)>.5)||r.push(...i)}M.setIndex(r)}return M.setAttribute(`skinIndex`,new ba(oe,4)),M.setAttribute(`skinWeight`,new ba(se,4)),M.setAttribute(`aMat`,new ba(ce,4)),M.setAttribute(`aTone`,new ba(le,1)),{g:M,bones:N,J:o}}var c4=`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 aMat; attribute float aTone; varying vec4 vM; varying float vTone; varying vec3 vO, vW, vN; uniform float uTime, uGlitch;
float hs(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
void main(){
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vO=position; vM=aMat; vTone=aTone; vec4 w=modelMatrix*vec4(transformed,1.);
  float sl=floor(w.y*24.), tk=floor(uTime*11.); float tear=step(1.-.035-uGlitch*.5,hs(sl+tk*17.)); w.z+=tear*(hs(sl*3.+tk)-.5)*(.05+.35*uGlitch); w.x+=tear*(hs(sl*5.+tk)-.5)*.10*uGlitch;
  w.z+=sin(w.y*60.+uTime*30.)*.0012*(1.+uGlitch*6.);
  vW=w.xyz; vN=normalize(mat3(modelMatrix)*objectNormal); gl_Position=projectionMatrix*viewMatrix*w;
}`,l4=`
varying vec4 vM; varying float vTone; varying vec3 vO, vW, vN; ${v1} uniform float uForm, uGlitch, uPower, uTouch; uniform vec3 uTouchPos; uniform vec2 uWho; uniform vec2 uHead;
void main(){
  vec3 V=normalize(uCamPos-vW), N=normalize(vN); float nv=abs(dot(N,V));
  // the image resolves out of noise from the ground up, and is lost the same way
  float n=nz(vO.xy*1.9+vO.z*1.7).r*.6+nz(vO.yx*6.3+vO.z).g*.4; float cut=uForm*1.9-.35-vO.y*.35; float k=smoothstep(n-.10,n+.02,cut); if(k<.02) discard; float rim=smoothstep(.0,.5,k)*(1.-smoothstep(.5,1.,k));
  // what the camera once recorded: skin, hair, cloth, shoes, and one red scarf
  float hair=smoothstep(-.05,.05,vM.x), cloth=smoothstep(-.05,.05,vM.y), shoe=smoothstep(-.05,.05,vM.z), scarf=smoothstep(-.05,.05,vM.w);
  float al=.92; vec3 tint=vec3(1.,.74,.46);
  float an=atan(vO.z,vO.x); float pat;
  if(uWho.x<.5){ pat=mix(.50+.10*step(.5,fract(vO.y*22.)),.23,smoothstep(.3,.7,vTone)); } // knitted stripes, dark trousers
  else if(uWho.x<1.5){ vec2 q=vec2(an*9.,vO.y*34.); vec2 c=fract(q+vec2(.5*mod(floor(q.y),2.),0.))-.5; pat=.40+.42*(1.-smoothstep(.13,.22,length(c))); } // a dress with dots
  else pat=.66-.16*step(.5,fract(vO.y*16.));
  al=mix(al,pat,cloth); tint=mix(tint,uWho.x<.5?vec3(.85,.80,.66):uWho.x<1.5?vec3(1.,.62,.40):vec3(1.,.78,.36),cloth);
  float st=.5+.5*sin(an*70.+vO.y*30.); al=mix(al,.17+.12*st,hair); tint=mix(tint,vec3(1.,.58,.30),hair); al=mix(al,.20,shoe); al=mix(al,.95,scarf); tint=mix(tint,vec3(1.,.075,.04)*1.35,scarf);
  // eyes, brows and a mouth, drawn the way a low resolution recording would keep them
  vec2 hp=vec2(abs(vO.x),vO.y-uHead.x)/uHead.y; float fz=step(.02,vO.z)*(1.-hair)*(1.-cloth); vec2 ep=(hp-vec2(.0305,-.003))/vec2(.0125,uWho.x<1.5?.0068:.0088); float eye=smoothstep(1.25,.75,length(ep)); vec2 bp=hp-vec2(.031,.0165-.28*pow(hp.x-.031,2.)*30.); float brow=smoothstep(.0042,.0022,abs(bp.y))*smoothstep(.0185,.014,abs(bp.x)); vec2 mp=hp-vec2(0.,-.0560+hp.x*hp.x*(uWho.x<1.5?9.:13.)); float mo=smoothstep(.0044,.0018,abs(mp.y))*smoothstep(.0225,.017,hp.x);
  al=mix(al,.14,fz*max(eye*.92,max(brow*.62,mo*.58)));
  float fr=pow(1.-nv,2.4); float key=sat1(dot(N,normalize(vec3(-.50,.72,.25)))*.75+.25), bk=sat1(dot(N,normalize(vec3(.8,.35,-.5))));
  float px=length(fwidth(vW)); float ln=.5+.5*sin(vW.y*820.); ln=mix(ln,.5,smoothstep(.0015,.004,px)); vec3 cell=abs(fract(vO*150.)-.5); float dots=1.-smoothstep(.16,.34,length(cell.xy)); dots=mix(dots,.4,smoothstep(.0015,.004,px));
  float band=.80+.20*smoothstep(.0,.35,fract(vW.y*.55-uTime*.16)); float fl=.92+.08*sin(uTime*37.)*sin(uTime*13.7); float drop=step(h12(vec2(floor(vW.y*150.),floor(uTime*13.))),.975-uGlitch*.35);
  float body=al*(.05+.62*key*key+.16*bk); float mod1=(.55+.55*ln)*(.70+.55*dots)*band*fl*mix(.45,1.,drop);
  float side=sat1(.5-N.z*.7); vec3 edge=mix(vec3(1.,.66,.36),vec3(.34,.78,1.),side*.75);
  vec3 o=(tint*body*1.18+edge*fr*(.50+.45*al))*mod1;
  o=mix(o,o.bgr*vec3(.8,1.1,1.3),sat1(rim*.6+uGlitch*.25*step(.8,h12(vec2(floor(vW.y*30.),floor(uTime*9.))))));
  float td=length(vW-uTouchPos); float rip=uTouch*exp(-td*2.4)*(.45+.55*sin(td*46.-uTime*9.));
  o+=vec3(1.,.72,.38)*rim*1.2+vec3(1.,.66,.32)*max(rip,0.)*.6;
  gl_FragColor=vec4(o*k*uPower,1.);
}`,u4=class{constructor(e){this.group=new ai,this.u={uForm:{value:0},uGlitch:{value:0},uPower:{value:1},uTouch:{value:0},uTouchPos:{value:new V}};let t=e=>new Tl({uniforms:{...K,...this.u,...e},vertexShader:c4,fragmentShader:l4.replace(`gl_FragColor=vec4(o*k*uPower,1.)`,`gl_FragColor=vec4(0.)`),colorWrite:!1,depthWrite:!0}),n=e=>new Tl({uniforms:{...K,...this.u,...e},vertexShader:c4,fragmentShader:l4,blending:2,transparent:!0,depthWrite:!1,depthFunc:3});this._l=new V,this.people={};for(let[e,r,i,a]of[[`man`,.04,.31,.1],[`woman`,.06,-.29,-.12],[`child`,-.24,.02,0]]){let o=s4(e),s={uWho:{value:new B(e===`man`?0:e===`woman`?1:2,0)},uHead:{value:new B(o.J.head,e===`man`?1:e===`woman`?.94:.9)}},c=new ai,l=new rc(o.bones),u=new Ts(o.g,t(s)),d=new Ts(o.g,n(s));u.add(o.bones[0]),u.updateMatrixWorld(!0),u.bind(l),d.bind(l,u.bindMatrix),d.bindMode=u.bindMode=`attached`,u.renderOrder=62,d.renderOrder=63;for(let e of[u,d])e.frustumCulled=!1,c.add(e);c.position.set(mv.x+r,.19,mv.z+i),c.rotation.y=-Math.PI/2+a,this.group.add(c);let f=Object.fromEntries(o.bones.map(e=>[e.name,e]));this.people[e]={root:c,b:f,a:u,home:c.position.clone(),base:f.pelvis.position.clone(),J:o.J}}this.motes(),this.beam(),this.hand=new V}beam(){let e=new Tl({uniforms:{...K,...this.u,uBeam:this.uBeam={value:0}},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`varying vec2 vU; varying vec3 vW,vN; void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`varying vec2 vU; varying vec3 vW,vN; ${v1} uniform float uBeam,uForm; void main(){ vec3 V=normalize(uCamPos-vW); float e=pow(abs(dot(normalize(vN),V)),1.6); float ray=.45+.55*nz(vec2(vU.x*2.2+uTime*.013,uTime*.02)).r+.35*smoothstep(.6,.8,nz(vec2(vU.x*7.,uTime*.05)).g); float f=pow(1.-vU.y,2.2); gl_FragColor=vec4(vec3(1.,.63,.30)*e*ray*f*uBeam*.34,1.); }`}),t=new ms(new ol(.98,.17,1.95,48,1,!0),e);t.position.set(mv.x,.26+.975,mv.z),t.renderOrder=64,this.group.add(t);let n=new ms(new al(.2,48).rotateX(-Math.PI/2),new Tl({uniforms:{...K,uBeam:this.uBeam,uIdle:this.uIdle={value:1}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 u; void main(){ u=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 u; uniform float uTime,uBeam,uIdle; void main(){ float r=length(u), a=atan(u.y,u.x); float g=smoothstep(.05,.0,abs(r-.86))+smoothstep(.03,.0,abs(r-.58))*step(.0,sin(a*3.+uTime*1.3))+.7*smoothstep(.04,.0,abs(r-.36))*step(.2,sin(a*2.-uTime*2.1))+exp(-r*r*16.)*1.4; gl_FragColor=vec4(vec3(1.,.60,.27)*g*(uBeam*4.+uIdle*1.6),1.); }`}));n.position.set(mv.x,.256,mv.z),n.renderOrder=64,this.group.add(n)}motes(){let e=s1(8);this.perform(16.2),this.group.updateMatrixWorld(!0);let t=[],n=[],r=new V;for(let i of[`man`,`woman`,`child`]){let a=this.people[i].a;a.skeleton.update();let o=a.geometry.attributes.position.count,s=i===`child`?2300:3600;for(let i=0;i<s;i++)a.getVertexPosition(Math.floor(e()*o),r).applyMatrix4(a.matrixWorld),t.push(r.x,r.y,r.z),n.push(e(),e(),e(),0)}let i=new uo;i.setAttribute(`position`,new Ca(t,3)),i.setAttribute(`aR`,new Ca(n,4)),this.uGo={value:0},this.uPxS={value:.001};let a=new wc(i,new Tl({uniforms:{...K,uGo:this.uGo,uPxS:this.uPxS},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime,uGo,uPxS; attribute vec4 aR; varying vec3 vC; void main(){ float d=aR.x*.38+position.y*.13; float t=clamp((uGo-d)/(1.-d*.6),0.,1.); vec3 p=position; float q=t*t; p.y+=q*(1.1+aR.y*1.6)+t*.10; p.x+=sin(p.y*2.6+aR.z*6.28)*.22*t-q*(.5+1.3*aR.y); p.z+=cos(p.y*2.1+aR.x*6.28)*.26*t; float a=step(.001,uGo)*smoothstep(0.,.05,t)*(1.-smoothstep(.55,1.,t)); vC=mix(vec3(1.,.60,.26),vec3(1.,.86,.62),aR.y)*a*(.6+.6*sin(uTime*7.+aR.x*60.)); vec4 v=viewMatrix*modelMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float px=(.0042+.0045*aR.z)/(uPxS*-v.z); gl_PointSize=clamp(px*2.4,1.5,26.); if(a<.004) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*(smoothstep(1.,.0,d)*.6+exp(-d*d*14.)*2.2),1.); }`}));a.frustumCulled=!1,a.renderOrder=65,this.group.add(a)}perform(e){let t=Math.sin,n=t(e*1.4)*.012,r=t(e*.55)*.02,{man:i,woman:a,child:o}=this.people,s=(e,t,n,r)=>e.rotation.set(t,n,r),c=Y(9,12.6,e),l=Y(3.4,5,e),u=Y(4.2,5,e)*(1-Y(7.4,8.4,e)),d=1-c;s(i.b.pelvis,0,.1,.045+r*.4),s(i.b.chest,.07+.07*d+n,-.12*d,-.07-r),s(i.b.head,.26-.06*c-.02*t(e*.8),J(-.34,-.12,c)+.05*t(e*.43),.06),s(i.b.uaL,J(-.1,-.5,d),0,J(-.04,.2,d)),s(i.b.faL,J(-.2,-.34,d),0,J(0,.1,d)),s(i.b.uaR,.02+.02*t(e*1.1),0,-.06),s(i.b.faR,-.34,0,-.06),s(i.b.thL,-.03,0,-.05),s(i.b.shL,.04,0,0),s(i.b.thR,-.13,.12,-.01),s(i.b.shR,.2,0,0),s(a.b.pelvis,0,-.1,-.05-r*.5),s(a.b.chest,.06+.05*d+n,.14*d,.05+r),s(a.b.head,J(.34,.08,l)+.02*t(e*.7),J(.42,.14,l),-.13+.03*t(e*.5)),s(a.b.uaR,J(-.18,-.46,d),0,J(-.02,-.2,d)),s(a.b.faR,J(-.45,-.42,d),0,-.05),s(a.b.uaL,J(-.04,-.3,l),0,.02),s(a.b.faL,J(-.3,-1.15,l),0,J(0,.55,l)),s(a.b.thL,-.1,0,.02),s(a.b.shL,.16,0,0),s(a.b.thR,.02,0,.03),s(a.b.shR,.03,0,0);let f=Math.max(0,t(e*4.4))*(Y(2.2,3,e)*(1-Y(5.4,6.4,e)))*.035,p=c*(1-c)*4;o.root.position.copy(o.home),o.root.position.x-=c*.34,o.b.pelvis.position.copy(o.base),o.b.pelvis.position.y+=f-c*.085,s(o.b.pelvis,c*.1,.05*t(e*1.1)*(1-c),.03*t(e*2.2)*(1-c)),s(o.b.chest,c*.26+n,-c*.16,.02*t(e*1.7)),s(o.b.head,J(-.02,.06,c)-c*.16,J(.1*t(e*.9),.05,c),.08+.05*t(e*.8));let m=u*(.32*t(e*9.5));s(o.b.uaR,J(J(-.1,-.25,u),.3,c),0,J(J(-.12,-2.35,u),-.22,c)),s(o.b.faR,J(-.25,-.55,c),0,u*-.35+m),s(o.b.uaL,J(-.12,-1.36,c),J(0,.1,c),J(.14,.18,c)),s(o.b.faL,J(-.3,-.3,c)-.04*t(e*1.6)*c,0,0),o.root.updateMatrixWorld(!0);let h=1-Y(8.6,9.8,e);o.b.chest.localToWorld(this._l.set(.082,o.J.shY-o.b.chest.position.y-o.J.pel+.052,-.012)),this.touch(i,`L`,this._l,h),o.b.chest.localToWorld(this._l.set(-.082,o.J.shY-o.b.chest.position.y-o.J.pel+.052,-.03)),this.touch(a,`R`,this._l,h),s(o.b.thL,-c*.62-p*.35*t(e*7),0,0),s(o.b.shL,c*.98+p*.35,0,0),s(o.b.thR,-c*.2+p*.35*t(e*7),0,0),s(o.b.shR,c*.72+p*.35,0,0)}touch(e,t,n,r){if(r<.01)return;let i=e.b,a=i[`ua`+t],o=i[`fa`+t];e.root.updateMatrixWorld(!0);let s=this._v||={t:new V,q:new cn,r:new cn,a:new V,b:new V,x:new V(1,0,0)},c=t===`L`?-1:1,l=e.J;s.t.copy(n),i.chest.worldToLocal(s.t).sub(a.position),s.a.set(c*(l.elb[0]-l.shX),l.elb[1]-l.shY,0);let u=s.a.length();s.b.set(c*(l.wr[0]-l.elb[0]),l.wr[1]-l.elb[1]-.085,.02);let d=s.b.length(),f=q(s.t.length(),.1,u+d-.003);s.t.normalize();let p=Math.acos(q((u*u+f*f-d*d)/(2*u*f),-1,1)),m=Math.PI-Math.acos(q((u*u+d*d-f*f)/(2*u*d),-1,1));s.q.setFromUnitVectors(s.a.normalize(),s.t).multiply(s.r.setFromAxisAngle(s.x,p)),a.quaternion.slerp(s.q,r),s.r.setFromAxisAngle(s.x,-m),o.quaternion.slerp(s.r,r)}childHand(e=this.hand){return e.set(-.012,-.2,.045).applyMatrix4(this.people.child.b.faL.matrixWorld)}apply(e,t){let n=e.form>.001||e.go>.001||e.beam>.001||e.idle>.001;if(this.group.visible=n,!n)return;let r=this.u;r.uForm.value=e.form,r.uGlitch.value=e.glitch,r.uPower.value=e.power??1,r.uTouch.value=e.touch??0,this.uBeam.value=e.beam,this.uIdle.value=e.idle??0,this.uGo.value=e.go??0,this.uPxS.value=t;let i=e.form>.001;for(let e in this.people)this.people[e].root.visible=i;i&&(this.perform(e.t),this.group.updateMatrixWorld(!0),this.childHand(),r.uTouchPos.value.copy(this.hand))}};async function d4(e,t=()=>{}){let n={},r=e=>n.stage.scene.add(e.group||e.mesh||e),i=[[`Raising the city`,()=>{n.stage=new v0(e),n.city=new Cv,r(n.city)}],[`Wetting the streets`,()=>{n.ground=new Ev,r(n.ground),n.stage.reflHide.push(n.ground.mesh),n.sky=new ty,r(n.sky),n.signs=new ay(n.city,n.stage.pool),r(n.signs)}],[`Abandoning vehicles`,()=>{n.vehicles=new vy,r(n.vehicles)}],[`Letting the forest in`,()=>{n.vegetation=new i2(n.city,n.vehicles),r(n.vegetation)}],[`Waking the wanderer`,()=>{n.robot=new w2(n.stage.pool),n.robot.addTo(n.stage.scene),n.weather=new o2,r(n.weather)}],[`Recovering a memory`,()=>{n.room=new gv(bv,n.stage.pool),r(n.room),n.memory=new u4(n.stage.pool),r(n.memory)}]];for(let e=0;e<i.length;e++)t(e/i.length,i[e][0]),await new Promise(e=>setTimeout(e,0)),i[e][1]();return t(1,``),n.update=(e,t)=>{let r=n.stage.camera;n.stage.pool.updateFlicker(K.uTime.value),r.updateMatrixWorld(),n.city.b.updateLOD(r.position),n.vegetation.updateLOD(r.position),n.signs.update(K.uTime.value,n.stage.ph),n.weather.update(r,n.stage.ph)},n}var f4=yv.y,p4=yv.z0,m4=[{id:`aerial`,t0:0,t1:16,into:0,cam:[[-250,452,690],[-168,352,470],[-66,214,268],[-8,112,96]],look:[[40,150,-640],[30,120,-600],[8,86,-560],[0,72,-520]],e:e=>o1.sine(e*.96+.02),fov:[44,37],near:3,box:[0,60,-60,520,900],sway:.5,lens:.25,shadowEvery:6},{id:`puddle`,t0:16,t1:23.5,into:1.2,cam:[[1.9,.34,7.6],[1.3,.42,2.8],[.5,.62,-2.2]],look:[[.7,1.5,-20],[.4,2.3,-30],[.1,3.7,-40]],e:o1.inOut,fov:[31,34],focus:[2.6,17],ap:.0036,near:.08,reflect:1,box:[0,4,-16,34,200],sway:.35},{id:`car`,t0:23.5,t1:29.5,into:.7,cam:[[-2.1,.8,-2.6],[-2.75,.92,-5.4],[-3.15,1.02,-7.9]],look:[[-5.4,.78,-7.6],[-5.8,.84,-9.2],[-6.4,.95,-11.4]],e:o1.inOut,fov:[36,33],focus:[4.6,3.3],ap:.0062,near:.08,reflect:1,box:[-6,2,-10,14,120],sway:.35},{id:`canyon`,t0:29.5,t1:36,into:.7,cam:[[2.6,.9,-69.5],[2.2,1.5,-72],[1.4,2.6,-75.5]],look:[[-.5,7.5,-100],[-2,15.5,-112],[-3.4,26,-120]],e:o1.inOut,fov:[44,48],focus:[14,45],ap:.0022,near:.1,reflect:.6,box:[0,10,-70,46,240],sway:.4,lens:1},{id:`arrival`,t0:36,t1:42.5,into:.9,cam:[[-.55,.62,-15.2],[-.38,.6,-16]],look:[[.05,1.12,-31],[.1,.86,-28.5]],e:o1.inOut,fov:[17,15],focus:`robot`,ap:.0085,near:.2,reflect:1,box:[0,1,-28,18,160],sway:.25},{id:`tracking`,t0:42.5,t1:49,into:0,cam:`track`,fov:[30,27],focus:`robot`,ap:.007,near:.08,reflect:1,box:[1,1,-15,16,120],sway:.35},{id:`flower`,t0:49,t1:56,into:.5,cam:[[.92,.25,-4.5],[1.02,.3,-4.4],[1.2,.46,-4.18]],look:[[.52,.25,-5.35],[.47,.34,-5.5],[.42,.53,-5.62]],e:o1.inOut,fov:[32,31],focus:`rack`,ap:.0085,near:.05,reflect:1,box:[.5,.5,-5.5,6,60],sway:.2},{id:`window`,t0:56,t1:62.5,into:.6,cam:[[-4.4,1.35,-.8],[-1.8,1.16,.7],[1.7,1.02,2.6]],look:[[12,2.2,5.3],[13,1.9,5.3],[14,1.55,5.3]],e:o1.inOut,fov:[36,33],focus:`robot`,ap:.005,near:.1,reflect:1,box:[8,2,3,16,120],sway:.35},{id:`threshold`,t0:62.5,t1:68,into:0,cam:[[17.75,.8,6.75],[17.3,.84,6.45],[16.95,.88,6.2]],look:[[13.6,.95,5.05],[13.9,.85,5.1],[14.6,.72,5.15]],e:o1.inOut,fov:[37,34],focus:`robot`,ap:.0068,near:.05,reflect:0,box:[15,1,5,8,80],sway:.25},{id:`recording`,t0:68,t1:73.6,into:.5,cam:[[15.35,1.32,2.35],[15.55,1.2,2.75],[15.72,1.08,3.12]],look:[[17.55,.88,5.2],[17.72,.92,5.25],[17.86,.96,5.3]],e:o1.inOut,fov:[42,38],focus:[3.1,2.9],ap:.004,near:.05,box:[17,1,5,6,60],sway:.2},{id:`family`,t0:73.6,t1:78.4,into:.8,cam:[[15.18,.88,6.3],[15.42,.92,6.12]],look:[[18,1.17,5.02],[18,1.17,5.1]],e:o1.inOut,fov:[41,37],focus:[2.95,2.65],ap:.0058,near:.05,box:[17,1,5,6,60],sway:.2},{id:`eyes`,t0:78.4,t1:81.4,into:0,cam:[[17.42,.88,4.72],[17.36,.875,4.76]],look:[[16.68,.87,5.3],[16.68,.875,5.31]],e:o1.inOut,fov:[27,24],focus:`eyes`,ap:.0095,near:.05,box:[16.7,.8,5.3,4,40],sway:.15},{id:`drawing`,t0:81.4,t1:83.4,into:0,cam:[[17.24,1,1.98],[17.37,1,1.86]],look:[[17.27,1.015,1.26],[17.4,.995,1.26]],e:o1.inOut,fov:[35,34],focus:[.72,.6],ap:.005,near:.05,box:[17.3,1,1.4,4,40],sway:.15},{id:`touch`,t0:83.4,t1:88,into:0,cam:[[16.98,.84,3.55],[16.99,.83,3.72],[17.02,.86,3.86]],look:[[17.02,.79,5.3],[17.03,.8,5.3],[17.03,.86,5.3]],e:o1.inOut,fov:[35,33],focus:[1.72,1.45],ap:.0062,near:.05,box:[17,.8,5.3,5,40],sway:.15},{id:`crane`,t0:88,t1:100,into:1.1,cam:[[8.2,1.35,5.2],[6.4,6.5,6.2],[2,34,13],[-3,96,34],[-16,205,105],[-34,292,205]],look:[[14.6,.95,5.25],[14.2,5,3],[9,30,-40],[4,72,-160],[2,88,-420],[6,98,-620]],e:e=>{let t=e**2.5;return t/(t+(1-e)**1.5)},fov:[34,46],focus:[6.5,400],ap:.0024,near:.25,reflect:`low`,box:[0,60,-40,420,700],sway:.35,shadowEvery:6},{id:`ledge`,t0:100,t1:106,into:1,cam:[[31.35,f4+.5,p4+6.4],[31.1,f4+.62,p4+5.2],[30.88,f4+.8,p4+4]],look:[[29.6,f4+1.1,p4-14],[29.8,f4+1,p4-16],[30.1,f4+.95,p4-18]],e:o1.inOut,fov:[38,36],focus:`robot`,ap:.0042,near:.1,box:[30,118,20,60,500],sway:.35},{id:`dawnface`,t0:106,t1:110.6,into:0,cam:[[29.02,f4+.66,p4-2.05],[29.1,f4+.62,p4-2.12]],look:[[30.16,f4+.45,p4-.6],[30.14,f4+.45,p4-.6]],e:o1.inOut,fov:[28,26],focus:`eyes`,ap:.0085,near:.05,box:[30,118,28,7,160],sway:.25},{id:`finale`,t0:110.6,t1:120,into:.9,cam:[[29.1,f4+1.25,p4+4.4],[28.5,f4+2.05,p4+7],[27.9,f4+2.95,p4+9.6]],look:[[38,f4+3.2,p4-60],[39,f4+3,p4-60],[40,f4+2.6,p4-60]],e:e=>1-(1-Math.min(1,e*1.45))**3,fov:[37,41],focus:[6,11],ap:.001,near:.2,box:[30,100,-120,420,700],sway:.22,shadowEvery:4}],h4=[{t:0,name:`The Awakening`},{t:16,name:`The Silence`},{t:36,name:`The Wanderer`},{t:56,name:`The Discovery`},{t:68,name:`The Memory`},{t:88,name:`The Revelation`},{t:100,name:`The Last Light`}],g4=e=>{let t=0;for(;t<h4.length-1&&e>=h4[t+1].t;)t++;return t},Q={flower:49.6,flicker:53.9,arrive:67,recordOn:69.4,recordFull:72.4,wave:74.2,warmEyes:79,touch:84.6,dissolve:85.9,dark:88,rainStops:96,breakClouds:101.5,sunHits:106,birds:107.5,hold:114.5,fade:118.2},_4={skyHorizon:[.115,.185,.215],skyZenith:[.035,.062,.085],ambSky:[.115,.165,.195],ambGround:[.03,.034,.038],cloudCover:1,cloudBreak:0,cloudLit:[.15,.215,.245],cloudDark:[.03,.05,.064],sunAz:27,sunEl:8.5,sun:[0,0,0],sunGlow:[0,0,0],sunVol:0,shafts:0,key:[.2,.3,.36],keyDir:[.35,.8,-.55],fog:[.07,.115,.135],fogDensity:.0024,fogFall:.011,haze:42e-5,cityGlow:1,mist:.012,mistTop:150,rain:1,wet:1,wind:1,neon:1,moss:1,roomAmb:[.02,.018,.016],exposure:1.62,sat:1.22,contrast:1.27,bloom:.13,vig:.55,grain:.03,shadowTint:[.88,1.02,1.1],highTint:[1.05,1,.94]},v4=e=>e.skyHorizon.map((t,n)=>t+(e.skyZenith[n]-t)*.42);_4.skyMid=v4(_4);var y4=(e,t)=>{let n={...e,...t};return t.skyMid||(n.skyMid=v4(n)),n},b4=y4(_4,{fogDensity:.004,fogFall:.02,haze:5e-4,mist:.0075,mistTop:46,ambSky:[.085,.125,.148],ambGround:[.022,.025,.028],key:[.13,.2,.25],exposure:1.95,cityGlow:.8}),x4=y4(b4,{neon:.8,exposure:1.65,ambSky:[.075,.108,.128]}),S4=y4(b4,{exposure:1.72,key:[.12,.19,.24],roomAmb:[.016,.021,.027],sat:1.18,contrast:1.22,shadowTint:[.94,1,1.06],highTint:[1.06,1,.92],vig:.62,bloom:.16}),C4=y4(_4,{skyHorizon:[.185,.235,.255],skyZenith:[.06,.09,.118],ambSky:[.15,.19,.215],cloudLit:[.235,.285,.305],cloudDark:[.055,.078,.095],cloudCover:.96,cloudBreak:.1,fog:[.125,.165,.182],fogDensity:.0026,fogFall:.01,haze:36e-5,mist:.011,mistTop:125,rain:.35,cityGlow:.55,neon:.6,exposure:1.4,key:[.1,.13,.15]}),w4=y4(C4,{skyHorizon:[.285,.265,.245],skyZenith:[.075,.115,.158],ambSky:[.165,.19,.215],ambGround:[.045,.042,.042],cloudLit:[.28,.295,.305],cloudDark:[.075,.095,.115],cloudCover:.95,cloudBreak:.12,sun:[.5,.2,.07],sunGlow:[.1,.045,.018],fog:[.165,.175,.18],mist:.01,mistTop:120,rain:.05,cityGlow:.25,neon:.3,key:[.25,.11,.04],keyDir:[.449,.1478,-.8812],exposure:1.3,sunVol:.5}),T4={storm:_4,street:b4,dim:x4,room:S4,lull:C4,predawn:w4,gold:y4(w4,{skyHorizon:[.82,.47,.235],skyMid:[.3,.395,.44],skyZenith:[.07,.15,.3],ambSky:[.135,.19,.29],ambGround:[.07,.052,.046],cloudLit:[.33,.3,.33],cloudDark:[.105,.118,.165],cloudCover:.93,cloudBreak:.66,sun:[6,2.55,.8],sunGlow:[.8,.315,.085],fog:[.12,.15,.205],fogDensity:.00165,haze:24e-5,mist:.007,mistTop:104,rain:0,wet:.9,cityGlow:0,neon:0,key:[13.5,5.9,1.95],keyDir:[.449,.1478,-.8812],sunVol:.62,shafts:.3,exposure:.98,sat:1.3,contrast:1.26,bloom:.15,vig:.42,grain:.022,shadowTint:[.93,.99,1.08],highTint:[1.05,1,.93],wind:.7})};function E4(e,t,n,r={}){for(let i in e){let a=e[i],o=t[i];if(Array.isArray(a)){let e=r[i]||(r[i]=[]);for(let t=0;t<a.length;t++)e[t]=J(a[t],o[t],n)}else r[i]=J(a,o,n)}return r}var e3=(e,t)=>e.value.setRGB(t[0],t[1],t[2]),t3=Math.PI/180,n3=new V,r3=yv.y,i3=yv.z0,a3=Math.PI,o3=[38.1,41.7,44.2,47.9,50.9,52.4,57.3,61,64.4,66.1,70.8,74.9,79.35,80.6,86.9,90.2,94,101.9,104.7,107.2,109.4,112.8,116.2];function s3(e,t=o3){let n=0;for(let r of t){let t=Math.abs(e-r);t<.13&&(n=Math.max(n,1-Y(.02,.13,t)))}return n}var c3=e=>{let t=Math.floor(e/3.7),n=t*3.7+1.2+t*.618%1*1.8;return s3(e,[n,t*.37%1>.7?n+.32:-9])};function l3(e,t,n,r,i,a=e=>e){let o=q((e-t)/(n-t)),s=a(o),c=Math.hypot(i[0]-r[0],i[2]-r[2]),l=Y(0,.35,e-t)*(1-Y(-.45,0,e-n));return{x:J(r[0],i[0],s),y:J(r[1],i[1],Y(0,1,s)),z:J(r[2],i[2],s),yaw:Math.atan2(i[0]-r[0],i[2]-r[2]),walk:c*s,gait:o<=0||o>=1?0:l}}var u3=e=>e<.88?e/.94:.88/.94+.12/.94*.5*(1-(1-(e-1+.12)/.12)**2),d3=[.05,.13,.34,0],f3=(e,t,n)=>e.map((e,r)=>J(e,t[r],n));function p3(e,t={}){let n={lid:.1,low:0,tilt:0,warm:0,eye:1,heart:.04,headYaw:0,headPitch:0,headRoll:0,lean:0,armL:d3,armR:d3,pupil:.5,sit:0,crouch:0,wind:1,lookX:0,lookY:0,reachW:0,visible:!0},r=(t=1)=>{n.headYaw+=u1(e*.7,3)*.1*t,n.headPitch+=u1(e*.55,8)*.05*t};if(e<36)Object.assign(n,l3(e,30,42.5,[.1,0,-37.5],[.1,0,-28.4])),n.visible=e>35;else if(e<42.5)Object.assign(n,l3(e,30,43.2,[.1,0,-37.6],[.1,0,-28])),n.headYaw=.32*Y(38.4,39.4,e)*(1-Y(40.6,41.4,e)),n.headPitch=.1*Y(38.4,39.4,e)*(1-Y(40.6,41.4,e)),r(.6),n.eye=1.15;else if(e<49){Object.assign(n,l3(e,41.5,49.6,[.25,0,-20.2],[.45,0,-14.3]));let t=Y(44,44.8,e)*(1-Y(46.4,47.2,e));n.headYaw=.75*t,n.headPitch=.22*t,n.headRoll=.1*t,r(.7),n.lid=.12-.08*t}else if(e<56){Object.assign(n,l3(e,47.8,49.9,[.28,0,-7],[.36,0,-5.8],u3));let t=Y(50,51.3,e)*(1-Y(54,55,e));n.crouch=t,n.lean=.3*t,n.headPitch=-.62*t-.12*(1-t),n.yaw=J(n.yaw,.4,Y(49.5,50.4,e)),n.headRoll=.2*Y(51.4,52.2,e)*(1-Y(53.6,54.2,e)),n.low=.42*Y(51.6,52.6,e)*(1-Y(53.5,54,e)),n.lid=.12,n.pupil=.5+.22*t,n.armR=f3(d3,[1.02,-.05,.42,.25],t*Y(50.8,52,e)),n.armL=f3(d3,[.3,.18,.8,0],t);let r=Y(54.15,54.75,e);n.headYaw=J(n.headYaw,1.02,r),n.headPitch=J(n.headPitch,.12,r),n.lid=J(n.lid,0,r),n.headRoll*=1-r,n.pupil=J(n.pupil,.42,r),n.reflect=[2.4*r,1.4*r,.6*r]}else if(e<62.5)Object.assign(n,l3(e,55.2,63.4,[2,0,.9],[8.35,0,4.15])),n.headPitch=.14,r(.5),n.lid=.03;else if(e<68){Object.assign(n,l3(e,60.6,66.9,[10.4,.16,4.75],[15.35,.2,5.28],u3)),n.y=.16+.04*Y(13.6,14.4,n.x);let t=Y(13.5,14,n.x)*(1-Y(14.5,15,n.x));n.lean=.1*t,n.headPitch=.1-.3*t;let i=Y(66.4,67.1,e);n.headYaw=-.42*Y(64.6,65.3,e)*(1-Y(65.9,66.5,e))+.05*i,n.lid=.02,n.reflect=[1.8,1.05,.45],r(.4)}else if(e<88){let t=l3(e,67.4,69.5,[15.5,.2,5.28],[16.42,.2,5.3],u3),r=l3(e,79.6,81.2,[16.42,.2,5.3],[16.8,.2,5.3],u3);Object.assign(n,e<79?t:r),n.yaw=a3/2;let i=Y(Q.recordOn,Q.recordOn+.5,e),a=Y(70.4,71.6,e),o=1-Y(78.4,79.2,e);n.lean=-.1*Y(69.45,69.75,e)*(1-Y(70.6,71.6,e)),n.crouch=.2*Y(69.45,69.75,e)*(1-Y(70.8,72,e)),n.headPitch=J(-.1,.36,a)*o+(1-o)*.05,n.headYaw=.18*Y(72.4,73.2,e)*(1-Y(74.4,75.2,e))-.16*Y(75.6,76.4,e)*o,n.headRoll=.17*Y(74.6,75.6,e)*o+.13*Y(79.3,80.3,e)*(1-Y(82.6,83.4,e)),n.lid=J(.12,0,i),n.warm=Y(Q.warmEyes,Q.warmEyes+1.7,e),n.pupil=.45+.28*Y(78.6,80.4,e),n.low=.4*Y(79.7,80.8,e),n.tilt=.16*Y(79.2,80.4,e),n.heart=.04+.5*n.warm+.46*Y(Q.touch-.1,Q.touch+.7,e);{let e=i*(1-.6*n.warm);n.reflect=[3*e,1.75*e,.75*e]}let s=Y(80.9,81.4,e)*(1-Y(82.6,83.4,e));n.armL=f3(d3,[1.55,-.3,1.35,.3],Math.max(s,0)),n.reachW=Y(83.2,Q.touch,e)*(1-Y(86.6,87.9,e));let c=Y(Q.dissolve+.2,87.6,e);n.headPitch=J(n.headPitch,.42,c),n.low*=1-c,n.lid=J(n.lid,.1,c),n.tilt=J(n.tilt,.24,c),n.reflect=n.reflect.map(e=>e*(1-c))}else if(e<100)Object.assign(n,{x:14.95,y:.2,z:5.25,yaw:-a3/2,warm:1,heart:.8,headPitch:.3*Y(88,90,e),lid:.08,tilt:.1,eye:1.25}),r(.6);else if(e<106){Object.assign(n,l3(e,98.4,103.6,[30.02,r3,i3+4.1],[30.02,r3,i3+.1],u3)),n.warm=1,n.heart=.85;let t=Y(103.4,104.6,e);n.headPitch=.1+.05*t,n.lid=.06,n.armL=f3(d3,[.25,.42,.25,0],t*.5),n.armR=f3(d3,[.25,.42,.25,0],t*.5),n.wind=1.7,r(.7)}else{Object.assign(n,{x:30.02,y:r3,z:i3-.62,yaw:a3,sit:1,warm:1,heart:1,swing:.8,wind:1.7}),n.armL=[.3,.24,.12,0],n.armR=[.3,.24,.12,0];let t=Y(Q.sunHits+.1,Q.sunHits+1.3,e);n.lid=J(.04,.34,t)*(1-Y(108.2,109.2,e))+.12*Y(108.2,109.2,e),n.low=.46*Y(108,109.2,e),n.tilt=.1,n.headPitch=.05+.1*Y(107.6,109,e),n.headYaw=.06*u1(e*.6,2),n.headRoll=.08*Y(108.4,109.6,e),n.pupil=.5-.12*t,n.reflect=[4.2*t,2.3*t,.95*t],e>110.6&&(n.headYaw=.1*u1(e*.5,5),n.headRoll=.1*Y(113,115,e))}return n.lid=Math.max(n.lid,s3(e)),Object.assign(t,{reflect:void 0,swing:0,stretch:0,twist:0,walk:0,gait:0,x:0,y:0,z:0,yaw:0},n)}function m3(e){let t=e<Q.dissolve?Y(Q.recordOn,Q.recordFull,e):1-Y(Q.dissolve,Q.dark-.15,e),n=e>55&&e<101,r=.05+.75*(1-Y(Q.recordOn+.3,Q.recordFull+.3,e))+.55*Y(Q.dissolve-.2,Q.dissolve+.8,e)+.5*Math.exp(-(((e-76.9)/.13)**2))+.1*Math.exp(-(((e-Q.touch-.05)/.16)**2)),i=e<Q.recordOn?.8+.2*u1(e*2.4,6)+(e>Q.flicker&&e<Q.flicker+.9?.7*Math.sin(e*40):0):1,a=Y(Q.recordOn-.1,Q.recordOn+.7,e)*(1-Y(86.6,Q.dark,e));return{form:e>=Q.recordOn&&e<Q.dark?t:0,glitch:q(r,0,1),t:e-Q.recordOn,beam:a,idle:n?Math.max(.12,i*(1-Y(87,88.5,e)*.75)):0,touch:Y(Q.touch-.12,Q.touch+.25,e)*(1-Y(Q.touch+.6,Q.dark,e)),go:e>Q.dissolve-.1&&e<93?i1(Q.dissolve-.1,Q.dissolve+4.6,e):0,room:e<50||e>101?.7:e<Q.recordOn?i*.9:J(.9,1.5,a)*(1+.05*Math.sin(e*37)*Math.sin(e*13))+.9*Math.exp(-(((e-Q.touch-.25)/.5)**2))-Y(86.8,88.4,e)*.72}}var h3=T4,g3=[[0,`storm`],[15.4,`storm`],[16,`street`],[62.4,`street`],[62.5,`room`],[88,`room`],[88.01,`dim`],[91,`dim`],[97.5,`lull`],[100,`predawn`],[Q.breakClouds,`predawn`],[107.4,`gold`],[120,`gold`]],_3={};function v3(e){let t=0;for(;t<g3.length-2&&e>=g3[t+1][0];)t++;let[n,r]=g3[t],[i,a]=g3[t+1];return E4(h3[r],h3[a],o1.inOut(q((e-n)/(i-n))),_3)}var y3={p:new V,t:new V,c:[1,1,1],i:0,a:.6,pen:.8};function b3(e,t){let n=y3,r=(e,t,r,i,a)=>(n.p.set(...e),n.t.set(...t),n.c=r,n.i=i,n.a=a,n);if(e>=23.5&&e<29.5)return r([-10.5,5.6,-15],[-5.6,.7,-8.6],[.55,.85,1],150,.62);if(e>=36&&e<42.5)return r([t.x+1.8,5.2,t.z-6],[t.x,.4,t.z],[1,.5,.2],330,.5);if(e>=42.5&&e<49)return r([t.x+3.2,3.6,t.z-2.6],[t.x,.45,t.z],[1,.52,.24],85,.55);if(e>=49&&e<56){let t=Y(Q.flicker,Q.flicker+.3,e);if(e<Q.flicker)return r([2.5,1.9,-3.9],[.6,.22,-5.3],[.72,.9,1],26*Y(49,50.2,e)*(1-Y(Q.flicker-.9,Q.flicker-.1,e)),.42);let n=.75+.25*Math.sin(e*41)*Math.sin(e*17);return r([4.6,2.3,-4.6],[.4,.35,-5.6],[1,.6,.29],9+t*62*n,.5)}if(e>=56&&e<62.5)return r([12.6,2.9,5.3],[6,.2,3.4],[1,.56,.24],130,.95);if(e>=62.5&&e<68)return r([18,1.35,5.3],[14.2,.5,5.1],[1,.58,.26],21,.85);if(e>=68&&e<81.4){let t=Y(Q.recordOn,Q.recordFull,e);return r([17.62,1.45,5.18],[16.3,.55,5.3],[1,.62,.31],2+8*t+1*Math.sin(e*37)*t,.95)}return e>=81.4&&e<83.4?r([17.9,1.75,3.6],[17.3,.95,1.2],[1,.72,.42],26+2*Math.sin(e*37),.5):e>=83.4&&e<88?r([18,1.35,5.42],[16.8,.6,5.3],[1,.62,.31],(7.5+10*Math.exp(-(((e-Q.touch-.3)/.7)**2)))*(1-Y(86.2,88,e))+.4,.9):e>=88&&e<94?r([17.4,1.5,5.3],[14.4,.5,5.2],[1,.56,.26],9*(1-Y(91,94,e)),.9):r([0,20,0],[0,0,0],[0,0,0],0,.5)}var x3=(e,t)=>Array.isArray(e)?J(e[0],e[1],t):e;new V;var S3=new V,C3=new V,w3=new V,T3=e=>Math.min(1,e/(e>=1.6?2.39:e>=1.2?2.1:e>=.8?1.6:Math.max(e,.9))),E3=class{constructor(e){this.w=e,this.shot=null,this.pose={},this.bars=0,this.shots=m4.map(e=>({...e,camPath:Array.isArray(e.cam)?new d1(e.cam):null,lookPath:e.look?new d1(e.look):null}))}shotAt(e){for(let t of this.shots)if(e<t.t1)return t;return this.shots[this.shots.length-1]}stageStory(e,t,n,r={}){let{stage:i,robot:a,memory:o,room:s,weather:c}=this.w,l=K.uTime.value;this.mood=r.mood??v3(e),function(e,t){e3(K.uSkyHorizon,e.skyHorizon),e3(K.uSkyMid,e.skyMid),e3(K.uSkyZenith,e.skyZenith),e3(K.uAmbSky,e.ambSky),e3(K.uAmbGround,e.ambGround),K.uCloudCover.value=e.cloudCover,K.uCloudBreak.value=e.cloudBreak,e3(K.uCloudLit,e.cloudLit),e3(K.uCloudDark,e.cloudDark);let n=e.sunAz*t3,r=e.sunEl*t3;K.uSunDir.value.set(Math.sin(n)*Math.cos(r),Math.sin(r),-Math.cos(n)*Math.cos(r)),e3(K.uSunColor,e.sun),e3(K.uSunGlow,e.sunGlow),e3(K.uFogColor,e.fog),K.uFogDensity.value=e.fogDensity,K.uFogFall.value=e.fogFall,K.uHaze.value=e.haze,K.uCityGlow.value=e.cityGlow,K.uMist.value=e.mist,K.uMistTop.value=e.mistTop,K.uRain.value=e.rain,K.uWet.value=e.wet,K.uWind.value=e.wind,K.uNeon.value=e.neon,K.uMoss.value=e.moss,e3(K.uRoomAmb,e.roomAmb);let i=t.post,a=i.grade;a.uExposure.value=e.exposure,a.uSat.value=e.sat,a.uContrast.value=e.contrast,a.uBloom.value=e.bloom,a.uVig.value=e.vig,a.uGrain.value=e.grain,e3(a.uShadowTint,e.shadowTint),e3(a.uHighTint,e.highTint),i.sunVol=e.sunVol,i.shaftStrength=e.shafts,t.key.color.setRGB(e.key[0],e.key[1],e.key[2]),t.keyDir.copy(n3.set(...e.keyDir).normalize())}(this.mood,i);let u=this.memoryState=r.memory??m3(e);o.apply(u,this.pxS()),s.set(u.room);let d=this.robotState=r.robot??p3(e,this.pose);d.reachW>.001&&(d.reach=this._hand||=new V,d.reach.copy(o.childHand()),d.reach.x-=.03,d.reach.y+=.004),a.visible=d.visible!==!1,a.visible&&a.apply(d,l,t,n);let f=r.spot??b3(e,d),p=i.spot;if(p.position.copy(f.p),p.target.position.copy(f.t),p.color.setRGB(...f.c),p.intensity=f.i,p.angle=f.a,c.uBird.value.set(150-(e-Q.birds)*15,166+(e-Q.birds)*1.8,-190-(e-Q.birds)*5,+(e>Q.birds-1&&r.birds!==!1)),c.uBirdDir.value.set(-1,.1,-.32),r.birds){let e=l*9%420;c.uBird.value.set(230-e,168+10*Math.sin(l*.1),-170-e*.2,1)}return d}pxS(){return 2*Math.tan(this.w.stage.camera.fov*Math.PI/360)/this.w.stage.ph}camera(e,t){let{stage:n,robot:r,vegetation:i}=this.w,a=n.camera,o=this.shotAt(e),s=q((e-o.t0)/(o.t1-o.t0)),c=o.e?q(o.e(s)):s;o.cam===`track`?(a.position.set(t.x-J(2.55,2.05,s),J(.4,.52,s),t.z+J(2.55,1.75,s)),S3.set(t.x+.25,t.y+J(.74,.7,s),t.z+J(.3,.16,s))):(o.camPath.at(c,a.position),o.lookPath.at(c,S3));let l=o.sway??.3,u=K.uTime.value,d=a.position.distanceTo(S3);S3.x+=u1(u*.42,1)*.006*d*l,S3.y+=u1(u*.37,2)*.005*d*l,a.position.y+=u1(u*.5,4)*.012*l,a.position.x+=u1(u*.33,6)*.01*l,a.up.set(0,1,0),a.lookAt(S3),a.rotateZ(u1(u*.23,9)*.0035*l),a.fov=x3(o.fov,c),a.near=o.near??.1,a.far=6e3,this.fitAspect(a);let f=x3(o.focus??40,c);o.focus===`robot`?f=a.position.distanceTo(C3.copy(r.root.position).setY(r.root.position.y+.6)):o.focus===`eyes`?f=a.position.distanceTo(r.eyeWorld(C3)):o.focus===`rack`&&(w3.copy(i.flowerPos).setY(.23),f=J(a.position.distanceTo(w3),a.position.distanceTo(r.eyeWorld(C3)),(e=>Y(51.7,52.7,e))(e))),n.post.lens.uFocus.value=f,n.post.lens.uAp.value=o.ap??0,n.post.grade.uLens.value=o.lens?o.lens*K.uRain.value:0,n.post.grade.uCA.value=.0042,n.reflect=o.reflect===`low`?1-Y(16,46,a.position.y):o.reflect??0;let p=o.box;n.shadowBox.center.set(p[0],p[1],p[2]),n.shadowBox.size=p[3],n.shadowBox.depth=p[4],n.shadowEvery=o.shadowEvery??1,n.spotShadow=!0;let m=this.w.weather,h=e>62.5&&e<88,g=Y(103,107,e);m.uMotes.value=h?1:e<16?0:J(.35,.85,g);let _=e>88&&e<100?.75*Y(88,89.5,e)*(1-Y(95,99.5,e)):0;return m.uMoteGlow.value.setRGB(_,_*.6,_*.26),o}fitAspect(e){this.rawFov=e.fov;let t=this.w.stage.camera.aspect,n=J(1,T3(t),this.bars),r=Math.tan(e.fov*Math.PI/360)/n;t/n<1.7&&(r*=1.7/(t/n)),e.fov=2*Math.atan(r)*180/Math.PI}update(e,t,n){let{stage:r}=this.w,i=this.shotAt(e),a=i!==this.shot,o=this.shot===null;a&&(o||r.post.dissolve(n?.45:i.into),this.shot=i);let s=a||n,c=this.stageStory(e,t,s);return this.camera(e,c),r.post.grade.uFade.value=Y(0,2.2,e)*(1-Y(Q.fade,119.9,e)),r.post.grade.uFlash.value=.05*Math.exp(-(((e-Q.touch-.25)/.4)**2)),s}},e6=yv.y,t6=yv.z0,n6=(e,t,n)=>new V(e,t,n),r6=e=>{let t=m3(60);return t.idle=.8+.2*u1(e*2.4,6),t.room=.9*t.idle,t.t=e,t},i6=b3(10,null)&&{p:n6(0,20,0),t:n6(0,0,0),c:[0,0,0],i:0,a:.5},a6=e=>({p:e.p.clone(),t:e.t.clone(),c:[...e.c],i:e.i,a:e.a}),o6=class{constructor(){this.path=new ml([[.1,-9],[0,-16],[.15,-24],[.05,-31],[.5,-34],[1.25,-33.4],[1.5,-29],[1.35,-21],[1.45,-13],[1.2,-7.4],[.6,-6.6]].map(([e,t])=>n6(e,0,t)),!0,`centripetal`),this.path.arcLengthDivisions=500,this.len=this.path.getLength(),this.s=14,this.v=0,this.walk=0,this.mode=`walk`,this.left=9,this.r=s1(303),this.look=0,this.yaw=0,this.pitch=0,this.roll=0,this.t=n6(0,0,0),this.p=n6(0,0,0)}near(e,t){let n=1e9;for(let r=0;r<200;r++){this.path.getPointAt(r/200,this.p);let i=Math.hypot(this.p.x-e,this.p.z-t);i<n&&(n=i,this.s=r/200*this.len)}return n}step(e,t){if(this.left-=e,this.left<0){let e=this.r;this.mode===`walk`?(this.mode=e.pick([`up`,`viewer`,`viewer`,`side`]),this.left=e.range(3.2,5.2),this.side=e.sign()):(this.mode=`walk`,this.left=e.range(8,15))}this.v=a1(this.v,this.mode===`walk`?.72:0,3.2,e),this.v<.02&&this.mode!==`walk`&&(this.v=0),this.s=(this.s+this.v*e)%this.len,this.walk+=this.v*e;let n=this.s/this.len;this.path.getPointAt(n,this.p),this.path.getTangentAt(n,this.t);let r=Math.atan2(this.t.x,this.t.z),i=.12*u1(K.uTime.value*.6,3),a=.05*u1(K.uTime.value*.5,8),o=0;if(this.mode===`up`)a=.52,i=.35*this.side;else if(this.mode===`side`)i=.95*this.side,a=.06,o=.08*this.side;else if(this.mode===`viewer`){let e=t.x-this.p.x,n=t.z-this.p.z,s=Math.atan2(e,n)-r;s=Math.atan2(Math.sin(s),Math.cos(s)),i=q(s,-1.25,1.25),a=q(Math.atan2(t.y-.8,Math.hypot(e,n)),-.3,.6),o=.14}this.yaw=a1(this.yaw,i,3.4,e),this.pitch=a1(this.pitch,a,3.4,e),this.roll=a1(this.roll,o,3.4,e);let s=this.v/.72,c=K.uTime.value;return{x:this.p.x,y:0,z:this.p.z,yaw:r,walk:this.walk,gait:Y(.03,.8,s),headYaw:this.yaw,headPitch:this.pitch,headRoll:this.roll,lid:Math.max(.09,c3(c)),low:0,tilt:0,warm:0,eye:1.05,heart:.06,lean:0,crouch:0,sit:0,armL:d3,armR:d3,pupil:this.mode===`viewer`?.62:.5,lookX:0,lookY:0,reachW:0,wind:1,visible:!0,swing:0,stretch:0,twist:0}}},s6=(e,t)=>{let n={...p3(e)};return n.headYaw=.22*u1(t*.33,5),n.headPitch=.09+.06*u1(t*.27,2),n.headRoll=.09*u1(t*.19,8),n.lid=Math.max(.08,c3(t)),n.gait=0,n},c6=e=>({p:n6(e.x+3.2,3.6,e.z-2.6),t:n6(e.x,.45,e.z),c:[1,.52,.24],i:62,a:.55}),l6=[{id:`aerial`,name:`Aerial City View`,fov:42,move:34,rig:{type:`free`,pos:[-72,226,296],look:[6,92,-560],drift:[16,5,60],box:[[-260,120,60],[220,420,620]]},lens:{focus:500,ap:0},shadow:[0,60,-60,520,900,6],drops:.25,story:(e,t)=>{let n=K.uTime.value,r=e.patrol.step(t,e.eye);return{mood:T4.storm,memory:r6(n),robot:r,spot:c6(r),birds:!1}}},{id:`street`,name:`Street Level`,fov:40,move:2.6,rig:{type:`free`,pos:[-.9,1.15,1.5],look:[.3,3,-30],drift:[.1,.03,.2],box:[[-10.5,.35,-58],[10.5,5.5,34]]},lens:{focus:13,ap:.0018},shadow:[0,4,-16,34,200,1],story:(e,t)=>{let n=K.uTime.value,r=e.patrol.step(t,e.eye);return{mood:T4.street,memory:r6(n),robot:r,spot:c6(r),birds:!1}}},{id:`follow`,name:`Robot Follow Camera`,fov:34,rig:{type:`orbit`,on:`robot`,height:.62,radius:2.7,range:[1.15,7],az:2.55,el:.1,limit:[-9,9,-.12,1.1],floor:.16},lens:{focus:`robot`,ap:.0052},shadow:[`robot`,0,0,12,120,1],story:(e,t)=>{let n=K.uTime.value,r=e.patrol.step(t,e.eye);return{mood:T4.street,memory:r6(n),robot:r,spot:c6(r),birds:!1}}},{id:`memory`,name:`Memory Discovery`,fov:41,rig:{type:`orbit`,on:[17.35,1,5.22],height:0,radius:2.35,range:[1.35,2.75],az:-2.05,el:.02,limit:[-2.95,-.55,-.16,.42],floor:.5,room:!0},lens:{focus:`subject`,ap:.0034},shadow:[17,1,5,6,60,1],story:(e,t)=>{e.loop+=t,e.loop>87.95&&(e.loop=68.6,e.jump=!0);let n=e.loop,r={...p3(n)};return{mood:T4.room,memory:m3(n),robot:r,spot:b3(n,r),birds:!1,T:n}}},{id:`rooftop`,name:`Rooftop Panorama`,fov:46,move:4,rig:{type:`free`,pos:[33,e6+2.05,t6+7],look:[14,e6-5,t6-90],drift:[.35,.12,.4],box:[[17,e6+.6,t6+.6],[51,e6+9,t6+40]]},lens:{focus:16,ap:.001},shadow:[30,100,-120,420,700,4],story:e=>({mood:T4.predawn,memory:{...m3(104),room:0},robot:s6(105.6,K.uTime.value),spot:i6,birds:!1})},{id:`sunrise`,name:`Sunrise Finale`,fov:41,move:4,rig:{type:`free`,pos:[28.2,e6+2.35,t6+8.2],look:[39.2,e6+2.7,t6-60],drift:[.35,.1,.4],box:[[17,e6+.6,t6+.6],[51,e6+9,t6+40]]},lens:{focus:9,ap:.001},shadow:[30,100,-120,420,700,4],story:e=>{let t=s6(118,K.uTime.value);return t.lid=Math.max(.12,c3(K.uTime.value)),t.low=.4,t.reflect=[4.2,2.3,.95],{mood:T4.gold,memory:{...m3(104),room:0},robot:t,spot:i6,birds:!0}}}],u6=[0,1,2,1,3,4,5],d6=new cn,f6=new cn,p6=new U,m6=n6(0,0,0),h6=n6(0,0,0),g6=n6(0,1,0),_6=(e,t,n)=>n.setFromRotationMatrix(p6.lookAt(e,t,g6)),v6=class{constructor(e,t){this.w=e,this.film=t,this.solids=e.city.b.solids,this.patrol=new o6,this.eye=n6(0,1,0),this.loop=71,this.vp=null,this.flight=null,this.keys=new Set,this.user={yaw:0,pitch:0,zoom:0,off:n6(0,0,0)},this.soft={yaw:0,pitch:0,zoom:0,off:n6(0,0,0)},this.pose={pos:n6(0,0,0),q:new cn,fov:40,focus:20,ap:0},this.touched=!1}get index(){return this.vp?l6.indexOf(this.vp):-1}get flying(){return!!this.flight}enter(e,t=null){let n=t??(e===null?0:u6[g4(e)]);e!==null&&(e>24&&e<62&&this.patrol.near(this.film.robotState.x,this.film.robotState.z),this.loop=e>Q.recordOn&&e<87?e:70.6),this.vp=null,this.go(n)}go(e){let t=l6[e];!t||t===this.vp&&!this.flight?.home?this.reset():(t.id===`memory`&&this.vp&&(this.loop=70.6),this.takeOff(t,null))}leave(e){this.takeOff(null,e)}takeOff(e,t){let n=this.w.stage.camera,r={pos:n.position.clone(),q:n.quaternion.clone(),fov:this.film.rawFov,focus:this.w.stage.post.lens.uFocus.value,ap:this.w.stage.post.lens.uAp.value,mood:structuredClone(this.film.mood),memory:{...this.film.memoryState},robot:{...this.film.robotState},spot:a6(this._spot??b3(t??10,this.film.robotState)),birds:this._birds??!1,box:this._box,indoors:this.indoors(n.position)};this.vp=e;for(let e of[this.user,this.soft])e.yaw=e.pitch=e.zoom=0,e.off.set(0,0,0);this.flight={t:0,from:r,home:t,path:null,len:3},this.snapNext=!1}reset(){this.user.yaw=this.user.pitch=this.user.zoom=0,this.user.off.set(0,0,0),this.touched=!1}drag(e,t){if(!this.vp||this.flight)return;this.touched=!0;let n=this.w.stage.camera.fov/40*.0021,r=this.vp.rig.type===`orbit`;this.user.yaw+=(r?-e*1.9:e)*n,this.user.pitch+=(r?t*1.4:t)*n;let i=this.vp.rig.limit;r?(this.user.yaw=q(this.user.yaw,i[0]-this.vp.rig.az,i[1]-this.vp.rig.az),this.user.pitch=q(this.user.pitch,i[2]-this.vp.rig.el,i[3]-this.vp.rig.el)):this.user.pitch=q(this.user.pitch,-1.15,1.15)}zoom(e){this.vp&&!this.flight&&(this.touched=!0,this.user.zoom=q(this.user.zoom+e,-1,1))}indoors(e){return e.x>14&&e.x<21.8&&e.y<3.9&&e.z>1&&e.z<9.6}hit(e,t=1.2){for(let n of this.solids)if(e.x>n[0]-t&&e.x<n[3]+t&&e.z>n[2]-t&&e.z<n[5]+t&&e.y>n[1]-t&&e.y<n[4]+t)return n;return null}free(e,t=1.6){for(let n=0;n<4;n++){let n=this.hit(e,t);if(!n)return;let r=[[e.x-(n[0]-t),-1,0,0],[n[3]+t-e.x,1,0,0],[e.z-(n[2]-t),0,0,-1],[n[5]+t-e.z,0,0,1],[n[4]+t-e.y,0,1,0]].sort((e,t)=>e[0]-t[0])[0];e.x+=r[1]*(r[0]+.01),e.y+=r[2]*(r[0]+.01),e.z+=r[3]*(r[0]+.01)}}exits(e){let t=[],n=e;return this.indoors(e)&&(t.push([14.9,1.5,5.3],[11.6,1.8,5.2],[6,3.4,4.6]),n=n6(3,6,5)),n.y<60&&Math.abs(n.x)<14.5&&t.push([n.x*.25,Math.max(n.y+5,9),q(n.z+5,-22,30)]),t}plan(e,t){let n=this.indoors(e)&&this.indoors(t),r=n?[]:this.exits(e),i=n?[]:this.exits(t).reverse(),a=n=>[e.toArray(),...r,...n,...i,t.toArray()],o=e=>{let t=Math.min(260,30+Math.ceil(e.length/2));for(let n=4;n<t-3;n++)if(e.at(n/t,m6),!this.indoors(m6)&&!(m6.x>9&&m6.x<16&&m6.y<4)&&this.hit(m6,.9))return!1;return!0};if(n||!this.indoors(e)&&!this.indoors(t)){let r=new d1([e.toArray(),[J(e.x,t.x,.5),J(e.y,t.y,.5)+(n?0:e.distanceTo(t)*.04),J(e.z,t.z,.5)],t.toArray()]);if(r.static||o(r))return{path:r,clear:!0}}let s=[[]],c=J(e.x,t.x,.5),l=J(e.z,t.z,.5),u=Math.max(e.y,t.y),d=e.y<60?e:t.y<60?t:null;if(d){let n=d===e?t:e,r=q(d.z+9,-4,34);for(let t of[40,90,150,210]){let i=[[0,t*.5,r+2],[-2,t,r+16]];n.y>60&&i.push([J(-2,n.x,.5),Math.max(t,n.y)+16,J(r+16,n.z,.5)]),s.push(d===e?i:i.reverse())}for(let t of[150,220]){let n=[[0,t*.4,r],[-3,t*.85,6],[14,t,-8]];s.push(d===e?n:n.reverse())}}for(let e of[6,20,45,90,150])s.push([[c,u+e,l]]);for(let n of[60,140,240])s.push([[J(e.x,t.x,.25),u+n,J(e.z,t.z,.25)],[J(e.x,t.x,.75),u+n,J(e.z,t.z,.75)]]);let f=null;for(let e of s){let t=new d1(a(e));if(t.static)return{path:t,clear:!0};if(o(t)&&(!f||t.length<f.length)&&(f=t),f&&e.length===0)break}return{path:f??new d1(a([[c,u+240,l]])),clear:!!f}}rest(e,t,n,r){let i=e.rig,a=this.user,o=this.soft,s=K.uTime.value,c=this.rdt;if(o.yaw=a1(o.yaw,a.yaw,7,c),o.pitch=a1(o.pitch,a.pitch,7,c),o.zoom=a1(o.zoom,a.zoom,6,c),i.type===`free`){let t=m6.set(...i.pos),n=i.drift;t.x+=n[0]*u1(s*.11,3),t.y+=n[1]*u1(s*.13,7),t.z+=n[2]*u1(s*.07,11)*.5,h6.set(...i.look);let l=h6.x-i.pos[0],u=h6.y-i.pos[1],d=h6.z-i.pos[2],f=Math.atan2(-l,-d)+o.yaw,p=q(Math.atan2(u,Math.hypot(l,d))+o.pitch,-1.3,1.3);if(f+=.006*u1(s*.3,1),p+=.004*u1(s*.27,2),this.keys.size&&!this.flight){let t=this.keys,n=e.move*c*(t.has(`shift`)?2.4:1),r=+!!t.has(`w`)-!!t.has(`s`),o=+!!t.has(`d`)-!!t.has(`a`),s=+!!t.has(`e`)-!!t.has(`q`);(r||o||s)&&(this.touched=!0),a.off.x+=(-Math.sin(f)*r+Math.cos(f)*o)*n,a.off.z+=(-Math.cos(f)*r-Math.sin(f)*o)*n,a.off.y+=s*n*.6;let l=i.box[0],u=i.box[1];a.off.set(q(a.off.x,l[0]-i.pos[0],u[0]-i.pos[0]),q(a.off.y,l[1]-i.pos[1],u[1]-i.pos[1]),q(a.off.z,l[2]-i.pos[2],u[2]-i.pos[2]))}o.off.x=a1(o.off.x,a.off.x,4.5,c),o.off.y=a1(o.off.y,a.off.y,4.5,c),o.off.z=a1(o.off.z,a.off.z,4.5,c),r.pos.copy(t).add(o.off),o.off.lengthSq()>.01&&this.free(r.pos,e.id===`aerial`?4:.5),r.q.setFromEuler(new fr(p,f,0,`YXZ`)),r.fov=e.fov*(1-o.zoom*(o.zoom>0?.55:-.45))}else{let a=h6;if(i.on===`robot`){let e=this.track||=n6(t.robot.x,0,t.robot.z),r=m6.set(t.robot.x,t.robot.y,t.robot.z);e.distanceTo(r)>3||this.flight?e.copy(r):e.lerp(r,1-Math.exp(-5*n)),this.head=this.head===void 0||this.flight?t.robot.yaw:this.head+Math.atan2(Math.sin(t.robot.yaw-this.head),Math.cos(t.robot.yaw-this.head))*(1-Math.exp(-.8*n)),a.copy(e),a.y+=i.height}else a.set(...i.on);let c=(i.on===`robot`?this.head:0)+i.az+o.yaw+.05*u1(s*.13,4),l=q(i.el+o.pitch+.012*u1(s*.17,6),i.limit[2],i.limit[3]),u=q(i.radius*2**(-o.zoom*1.35),i.range[0],i.range[1]);r.pos.set(a.x+Math.sin(c)*Math.cos(l)*u,Math.max(a.y+Math.sin(l)*u,i.floor),a.z+Math.cos(c)*Math.cos(l)*u),i.room?(r.pos.x=q(r.pos.x,14.75,21),r.pos.z=q(r.pos.z,1.75,8.85),r.pos.y=q(r.pos.y,.5,2.6)):r.pos.x=q(r.pos.x,-11,11),_6(r.pos,a,r.q),r.fov=e.fov}let l=e.lens.focus;return r.focus=l===`robot`?r.pos.distanceTo(m6.set(t.robot.x,t.robot.y+.6,t.robot.z)):l===`subject`?r.pos.distanceTo(m6.set(17.6,1,5.25)):l,r.ap=e.lens.ap,r}update(e,t){let{stage:n}=this.w,r=n.camera;this.rdt=t;let i=this.flight,a=!1,o=null;this.eye.copy(r.position),this.jump=!1;let s,c=1,l=1;i&&(i.t+=t);let u=i&&i.home!==null,d=u?i.home:0;if(u){let e={...p3(d)};s={mood:v3(d),memory:m3(d),robot:e,spot:b3(d,e),birds:!1,T:d}}else s=this.vp.story(this,e);let f=this.pose;if(u?(this.film.stageStory(d,0,!1,{robot:s.robot,spot:a6(s.spot)}),this.film.camera(d,s.robot),f.pos.copy(r.position),f.q.copy(r.quaternion),f.fov=this.film.rawFov,f.focus=n.post.lens.uFocus.value,f.ap=n.post.lens.uAp.value):this.rest(this.vp,s,e,f),i){if(!i.path){let e=this.plan(i.from.pos,f.pos);i.path=e.path,i.clear=e.clear,i.end=f.pos.clone(),i.len=q(2.6+e.path.length/105,3,7),i.rot=i.from.q.angleTo(f.q)}c=q(i.t/i.len),l=o1.heavy(c);let e=i.from;i.path.at(l,m6),m6.addScaledVector(h6.subVectors(f.pos,i.end),Y(.4,1,l)),d6.copy(e.q);let t=Y(0,.5,l)*(1-Y(.5,1,l));d6.slerp(f.q,o1.inOut(c)),i.path.length>60&&(_6(m6,n6(0,70,-520),f6),d6.slerp(f6,t*.75)),f.pos.copy(m6),f.q.copy(d6),f.fov=J(e.fov,f.fov,l),f.focus=Math.exp(J(Math.log(Math.max(.3,e.focus)),Math.log(Math.max(.3,f.focus)),l)),f.ap=J(e.ap,f.ap,l)*(1-.8*Math.sin(Math.PI*c));let n=l>=.5,r=Y(.22,.78,l);s={...s,mood:E4(e.mood,s.mood,r,{})};let d=Math.hypot(e.robot.x-s.robot.x,e.robot.y-s.robot.y,e.robot.z-s.robot.z);if(d<7){let t={...s.robot},n=Y(0,.7,l);for(let r of[`x`,`y`,`z`,`lean`,`crouch`,`headYaw`,`headPitch`,`headRoll`,`lid`,`low`,`tilt`,`warm`,`heart`,`pupil`,`sit`])t[r]=J(e.robot[r]??0,s.robot[r]??0,n);let r=Math.atan2(Math.sin(s.robot.yaw-e.robot.yaw),Math.cos(s.robot.yaw-e.robot.yaw));t.yaw=e.robot.yaw+r*n,s.robot=t}else n||(s.robot=e.robot);let p=Math.abs(2*l-1);n?s.spot={...a6(s.spot),i:s.spot.i*p}:(s.memory=e.memory,s.spot={...e.spot,i:e.spot.i*p},s.birds=e.birds),n!==i.half&&(i.half=n,n&&d>=7&&(a=!1)),c>=1&&(this.flight=null,u&&(o=i.home))}else this.jump&&(n.post.dissolve(1.4),a=!0);this._spot=a6(s.spot),this._birds=s.birds,this.memory=s.memory;let p={mood:s.mood,memory:s.memory,robot:s.robot,spot:this._spot,birds:s.birds||!1};this.film.stageStory(s.birds?118:s.T??0,e,a||this.jump,p),r.up.set(0,1,0),r.position.copy(f.pos),r.quaternion.copy(f.q),r.fov=f.fov,r.far=6e3,(!u||i)&&(r.near=q(f.pos.y*.012,.06,2.2)),this.film.fitAspect(r);let m=n.post,h=m.grade;m.lens.uFocus.value=f.focus,m.lens.uAp.value=f.ap,h.uCA.value=.0042,h.uFade.value=a1(h.uFade.value,1,3,t),h.uFlash.value=0,h.uLens.value=a1(h.uLens.value,this.vp?.drops&&!this.flight?this.vp.drops*K.uRain.value:0,2,t);let g=this.indoors(f.pos);n.reflect=g?0:1-Y(14,46,f.pos.y);let _=this.vp&&(!i||l>.5)?this.vp.shadow:null,v=n.shadowBox;_&&(_[0]===`robot`?v.center.set(s.robot.x,1,s.robot.z):this.vp.id===`street`?v.center.set(f.pos.x,4,f.pos.z-14):v.center.set(_[0],_[1],_[2]),v.size=_[3],v.depth=_[4],n.shadowEvery=_[5]),this._box=_;let y=this.w.weather;return y.uMotes.value=g?1:J(.3,.85,Y(0,3,K.uSunColor.value.r)),y.uMoteGlow.value.setRGB(0,0,0),{snap:a||this.jump,landed:o,T:s.T??null,robot:s.robot,memory:s.memory}}},y6=48e3,b6=[`deep`,`strings`,`piano`];Q.touch,Q.sunHits;var x6={deep:.92,strings:2.05,piano:.98},S6={score:null};async function C6(e,t){let n=S6[t];if(!n)return null;try{let t=await fetch(n);if(!t.ok)throw Error(`HTTP `+t.status);return await e.decodeAudioData(await t.arrayBuffer())}catch(e){return console.warn(`[audio] "${n}" could not be used for "${t}" (${e.message}). Using the synthesised version.`),null}}var w6=new URL(`worker-BrOT-g0T.js`,import.meta.url).href,T6=(e,t,n)=>new Promise((r,i)=>{e.onmessage=t=>{r(t.data),e.terminate()},e.onerror=t=>{t.preventDefault?.(),i(Error(t.message||`audio worker failed`)),e.terminate()},e.postMessage(t,n)});async function E6(e,t=[]){if(!E6.blob)try{return await T6(new Worker(w6,{type:`module`}),e,t)}catch(e){if(t.length)throw e;E6.blob=URL.createObjectURL(new Blob([await(await fetch(w6)).text()],{type:`text/javascript`}))}return T6(new Worker(E6.blob),e,t)}var eb=class{constructor(){this.ok=!1,this.volume=.8,this.muted=!1,this.scoreReady=!1,this.fxReady=!1,this.src=null,this.want=null,this.fx={},this.loops={},this.r=s1(77),this.next={groan:6,thunder:14,bird:1,drip:2},this.fired=new Set;let e=window.AudioContext||window.webkitAudioContext;if(e)try{try{this.ctx=new e({sampleRate:y6,latencyHint:`balanced`})}catch{this.ctx=new e}this.graph(),this.ok=!0}catch(e){console.warn(`[audio] unavailable:`,e.message)}}graph(){let e=this.ctx,t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r};this.limiter=e.createDynamicsCompressor(),this.limiter.threshold.value=-5,this.limiter.knee.value=4,this.limiter.ratio.value=12,this.limiter.attack.value=.004,this.limiter.release.value=.22,this.analyser=e.createAnalyser(),this.analyser.fftSize=1024,this.limiter.connect(this.analyser),this.analyser.connect(e.destination),this.out=t(this.volume,this.limiter),this.master=t(0,this.out),this.music=t(1.3,this.master),this.world=t(.62,this.master),this.wall=e.createBiquadFilter(),this.wall.type=`lowpass`,this.wall.frequency.value=18e3,this.wall.Q.value=.4,this.wall.connect(this.world),this.inside=t(1,this.world)}async prepare(){if(!this.ok)return;let e=(async()=>{let e=await E6({job:`sfx`});for(let t in e)this.fx[t]=await C6(this.ctx,t)||this.toBuffer(e[t]);this.startLoops(),this.fxReady=!0})().catch(e=>console.warn(`[audio] effects unavailable:`,e.message)),t=(async()=>{if(this.score=await C6(this.ctx,`score`),!this.score){let e=await Promise.all(b6.map(e=>E6({job:`stem`,name:e}))),t=await E6({job:`master`,stems:e.map((e,t)=>[e.L,e.R,x6[b6[t]]])},e.flatMap(e=>[e.L.buffer,e.R.buffer]));this.score=this.toBuffer([t.L,t.R])}if(this.scoreReady=!0,this.want!==null){let e=this.want();this.want=null,e!==null&&this.playScore(e,1.6)}})().catch(e=>console.warn(`[audio] score unavailable:`,e.message));await Promise.all([e,t])}toBuffer(e){let t=this.ctx.createBuffer(e.length,e[0].length,y6);return e.forEach((e,n)=>t.copyToChannel(e,n)),t}unlock(){this.ok&&this.ctx.state===`suspended`&&!this.held&&this.ctx.resume(),this.ok&&this.ramp(this.master.gain,+!this.held,.6)}ramp(e,t,n=.3){let r=this.ctx.currentTime;e.cancelScheduledValues(r),e.setTargetAtTime(t,r,Math.max(.004,n/4))}setVolume(e){this.volume=q(e),this.ok&&this.ramp(this.out.gain,this.muted?0:this.volume**1.6*1.25,.15)}setMuted(e){this.muted=e,this.setVolume(this.volume)}time(){return!this.src||this.ctx.state!==`running`?null:this.src.offset+(this.ctx.currentTime-this.src.t0)-(this.ctx.outputLatency||this.ctx.baseLatency||0)}playScore(e,t=.12){if(!this.ok)return;if(!this.scoreReady){let t=performance.now();this.want=this.clock??(()=>e+(performance.now()-t)/1e3);return}if(this.stopScore(t>.5?1.2:.08),e>=this.score.duration-.05)return;let n=this.ctx,r=n.createBufferSource(),i=n.createGain();r.buffer=this.score,r.connect(i),i.connect(this.music);let a=n.currentTime+.02;i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(1,a+(e<.2?.02:t)),r.start(a,Math.max(0,e)),this.src={n:r,g:i,t0:a,offset:e},r.onended=()=>{this.src?.n===r&&(this.src=null)}}stopScore(e=.3){if(this.want=null,!this.src)return;let{n:t,g:n}=this.src,r=this.ctx.currentTime;this.src=null,n.gain.cancelScheduledValues(r),n.gain.setValueAtTime(n.gain.value,r),n.gain.linearRampToValueAtTime(0,r+e),t.stop(r+e+.02)}hold(e){this.ok&&this.held!==e&&(this.held=e,clearTimeout(this._s),e?(this.ramp(this.master.gain,0,.35),this._s=setTimeout(()=>this.held&&this.ctx.suspend(),420)):(this.ctx.resume(),this.ramp(this.master.gain,1,.5)))}startLoops(){let e=this.ctx;for(let[t,n]of[[`rainFar`,this.wall],[`rainNear`,this.wall],[`wind`,this.wall],[`city`,this.wall],[`buzz`,this.wall],[`servo`,this.inside],[`holo`,this.inside],[`glitch`,this.inside]]){let r=e.createBufferSource();r.buffer=this.fx[t],r.loop=!0;let i=e.createGain();i.gain.value=0;let a=r,o={n:r,g:i,v:0};(t===`buzz`||t===`servo`||t===`glitch`)&&(o.pan=e.createStereoPanner(),a.connect(o.pan),a=o.pan),a.connect(i),i.connect(n),r.start(0,Math.random()*r.buffer.duration*.5),this.loops[t]=o}}level(e,t,n=.12){let r=this.loops[e];!r||Math.abs(r.v-t)<.002||(r.v=t,r.g.gain.setTargetAtTime(t,this.ctx.currentTime,n))}shot(e,t=.5,{pan:n=0,rate:r=1,inside:i=!1,delay:a=0}={}){let o=this.fx[e];if(!o||t<.003)return;let s=this.ctx,c=s.createBufferSource(),l=s.createGain(),u=s.createStereoPanner();c.buffer=o,c.playbackRate.value=r,l.gain.value=t,u.pan.value=q(n,-1,1),c.connect(u),u.connect(l),l.connect(i?this.inside:this.wall),c.start(s.currentTime+a)}update(e){if(!this.ok||!this.fxReady||this.ctx.state!==`running`)return;let{dt:t,cam:n,pose:r,memory:i}=e,a=this.ctx.currentTime,o=n.position.y,s=+!!e.indoors,c=K.uRain.value,l=K.uWind.value,u=K.uNeon.value,d=Y(8,160,o);this.hush=a1(this.hush??0,i.beam*s,.9,t);let f=1-.55*this.hush;this.wall.frequency.setTargetAtTime(s?950:18e3,a,e.snap?.03:.25),this.level(`rainFar`,c*J(.23,.13,d)*(s?1.3*f:1),.25),this.level(`rainNear`,c*J(.34,.03,Y(2,40,o))*(s?.7*f:1),.25),this.level(`wind`,(.05+.24*d*(.7+.3*l))*(s?.8:1),.4),this.level(`city`,(.1*u+.03)*J(1,.55,d),.4);let p=0,m=null;for(let t of e.lights){if(t.group<2||t.interior)continue;let e=t.eff*t.vis/(6+t.pos.distanceToSquared(n.position));e>p&&(p=e,m=t)}let h=m?K.uFl.value[m.group]:0;this.level(`buzz`,m?q(p*.9,0,.12)*h*(s?.3:1):0,.012),m&&this.loops.buzz&&this.loops.buzz.pan.pan.setTargetAtTime(this.panOf(m.pos,n),a,.1);let g=r&&e.robot.visible?1/(1+(e.robot.root.position.distanceTo(n.position)/4.2)**2):0,_=g?this.panOf(e.robot.root.position,n)*.7:0;if(g>0){let n=Math.floor((r.walk??0)/.26);if(!e.snap&&t>0&&n!==this.step&&(r.gait??0)>.25){let e=n&3,t=r.y>100?`moss`:r.y>.17?`wood`:`wet`;this.shot(t+e,g*(t===`wet`?.34:.42)*(.85+.3*this.r()),{pan:_+(n&1?.08:-.08),rate:.94+.12*this.r(),inside:t===`wood`})}this.step=n;let i=[+r.headYaw,r.headPitch*1.1,r.headRoll,r.crouch*1.2,r.lean,(r.reachW??0)*1.4,r.armR[0]*.6,r.sit],o=0;if(this.j&&!e.snap&&t>0)for(let e=0;e<i.length;e++)o+=Math.abs(i[e]-this.j[e])/t;this.j=i,this.sp=a1(this.sp??0,Math.min(o,4),14,t||.016);let s=Y(.12,1.5,this.sp);this.level(`servo`,s*g*.085+(r.gait??0)*g*.012,.04),this.loops.servo.n.playbackRate.setTargetAtTime(.7+s*.75,a,.06),this.loops.servo.pan.pan.setTargetAtTime(_,a,.1)}else this.level(`servo`,0),this.j=null;let v=1/(1+(n.position.distanceTo(e.projector)/5)**2),y=i.form*i.beam;this.level(`holo`,(y*.15+i.idle*.035)*v,.1),this.level(`glitch`,i.glitch>.12&&y>.02?(i.glitch-.1)*.3*v:0,.03),this.cues(e,v,s)}panOf(e,t){let n=t.matrixWorld.elements,r=e.x-t.position.x,i=e.y-t.position.y,a=e.z-t.position.z;return q((r*n[0]+i*n[1]+a*n[2])/(Math.hypot(r,i,a)+.5),-1,1)}cues(e,t,n){let r=e.T,i=this.r;if(r!==null){let t=this.lastT??r;if(this.lastT=r,e.snap&&Math.abs(r-t)>.2)return;let n=e=>t<e&&r>=e;n(2.6)&&this.shot(`thunder0`,.42,{pan:-.3}),n(9.6)&&this.shot(`groan0`,.13,{pan:.4}),n(20.4)&&this.shot(`thunder1`,.3,{pan:.35}),n(26.8)&&this.shot(`groan1`,.17,{pan:-.5}),n(31.4)&&this.shot(`groan2`,.14,{pan:.45}),n(45.2)&&this.shot(`groan0`,.09,{pan:.6,rate:.8}),n(60.5)&&this.shot(`thunder0`,.24,{pan:.5,rate:.9}),n(Q.flicker)&&this.shot(`spark`,.22,{pan:.75}),n(Q.recordOn-.12)&&this.shot(`relay`,.34,{inside:!0}),(n(Q.recordOn+.7)||n(76.86)||n(Q.dissolve))&&this.shot(`spark`,.07,{inside:!0,rate:1.5});for(let e of[89.6,101.2,103.1,105])n(e)&&this.shot(`drip`+Math.round(e)%3,.16,{pan:Math.sin(e)*.6});n(92.5)&&this.shot(`groan1`,.16,{pan:.2,rate:.85});for(let[e,t,r,i]of[[104.6,2,.05,.6],[107.6,0,.12,.5],[109.3,1,.1,-.5],[110.9,3,.09,.2],[112.9,0,.08,-.7],[114.9,2,.11,.45],[116.4,1,.09,-.2],[118.1,3,.07,.7]])n(e)&&this.shot(`bird`+t,r,{pan:i,rate:.92+e%1*.2});return}this.lastT=null;let a=this.next,o=K.uRain.value;for(let t in a)a[t]-=e.dt;a.groan<0&&(a.groan=13+i()*18,o>.02&&this.shot(`groan`+i.int(0,2),.08+i()*.08,{pan:i.range(-.8,.8),rate:i.range(.8,1.1)})),a.thunder<0&&(a.thunder=22+i()*26,o>.5&&this.shot(`thunder`+i.int(0,1),.14+i()*.18,{pan:i.range(-.7,.7),rate:i.range(.85,1.05)})),a.bird<0&&(a.bird=1.2+i()*3.2,o<.02&&K.uSunColor.value.r>2&&this.shot(`bird`+i.int(0,3),.05+i()*.07,{pan:i.range(-.9,.9),rate:i.range(.88,1.1)})),a.drip<0&&(a.drip=1.5+i()*4,n||o<.4)&&this.shot(`drip`+i.int(0,2),.05+i()*.08,{pan:i.range(-.8,.8),inside:n>0,rate:i.range(.85,1.2)})}meter(){if(!this.ok||this.ctx.state!==`running`||this.muted)return 0;let e=this._a||=new Float32Array(this.analyser.fftSize);this.analyser.getFloatTimeDomainData(e);let t=0;for(let n of e)t+=n*n;return q(Math.sqrt(t/e.length)*5.5)}},tb={pos:[-5.2,108,118],look:[-60,98,-520],fov:38},nb=class extends EventTarget{constructor(e){super(),this.canvas=e,this.mode=`loading`,this.T=0,this.playing=!1,this.scale=1,this.want=1,this.seeked=!1,this.dawn=!1,this.last=0,this.fade=0,this.fadeTo=1,this.still=0,this.frames=0,this.errors=0,this.look=new V,this.pointer={x:0,y:0,sx:0,sy:0},this.sound=new eb,this.sound.clock=()=>this.mode===`film`?this.playing?this.T:null:this.mode===`director`?this.scoreAt??0:null}emit(e){this.dispatchEvent(new Event(e))}async load(e){this.world=await d4(this.canvas,(t,n)=>e(t*.6,n)),this.film=new E3(this.world),this.director=new v6(this.world,this.film),this.resize(),this.sound.prepare().then(()=>this.emit(`sound`)),await this.warm(t=>e(.6+.4*t,`Waiting for the rain`)),this.setMode(`title`)}async warm(e){let{stage:t}=this.world,n=t.adaptive;t.adaptive=!1,t.resize(320,180,1);let r=[6,18,26,33,39,46,52,59,66,72,76,80,82,85,87,92,98,103,108.5,116];for(let n=0;n<r.length;n++){let i=this.film.update(r[n],.016,!0);this.world.update(.016,i),t.render(.016,i),t.post.dissolveT=0,e((n+1)/r.length),await new Promise(e=>setTimeout(e,0))}this.film.shot=null,t.adaptive=n,t.post.dissolveT=0,this.resize()}setMode(e){this.mode=e,this.still=0,document.documentElement.dataset.mode=e,this.emit(`mode`)}async throughBlack(e,t=.7){let n=this._cut=(this._cut||0)+1;this.fadeRate=1/t,this.fadeTo=0,await new Promise(e=>{this._black=e}),n===this._cut&&(e(),this.fadeTo=1)}playFromStart(){return this.throughBlack(()=>{this.film.bars=1,this.T=0,this.film.shot=null,this.setMode(`film`),this.setPlaying(!0,!0),this.sound.playScore(0,.05)})}setPlaying(e,t=!1){(this.mode===`film`||this.mode===`director`||t)&&(this.playing=e,this.want=+!!e,e&&(this.scale=Math.max(this.scale,.02)),this.still=0,this.sound.hold(!e),e&&this.mode===`film`&&!this.sound.src&&this.sound.playScore(this.T),this.emit(`play`))}toggle(){this.mode===`title`||this.mode===`end`?this.playFromStart():this.setPlaying(!this.playing)}seek(e,t=!0){this.mode===`film`&&(this.T=q(e,0,119.95),this.seeked=!0,this.still=0,t&&(this.sound.stopScore(.08),this.sound.playScore(this.T,.25)),this.emit(`seek`))}chapter(e){let t=h4[e].t;this.mode===`film`?(this.seek(t),this.playing||this.setPlaying(!0)):this.mode===`director`?this.returnToFilm(t):this.throughBlack(()=>{this.film.bars=1,this.film.shot=null,this.setMode(`film`),this.T=t,this.seeked=!0,this.setPlaying(!0,!0),this.sound.playScore(t,.4)})}enterDirector(e=null){if(this.mode===`director`||this.mode===`loading`){e!==null&&this.director.go(e);return}let t=this.mode;this.resumeAt=t===`film`?this.T:0,this.scoreAt=this.resumeAt,t===`film`?(this.playing||this.setPlaying(!0),this.director.enter(this.T,e),this.setMode(`director`)):(this.sound.playScore(0,1.5),this.film.robotState??=p3(0),this.director.enter(null,e??(this.dawn?5:0)),this.setMode(`director`),this.playing=!0,this.want=1,this.emit(`play`))}view(e){this.mode===`director`?(this.playing||this.setPlaying(!0),this.director.go(e),this.emit(`view`)):this.enterDirector(e)}returnToFilm(e=null){if(this.mode!==`director`||this.leaving)return;this.playing||this.setPlaying(!0),this.leaving=!0;let t=e??Math.min(this.resumeAt,116);this.director.leave(t),this.emit(`view`)}resize(){let e=innerWidth,t=innerHeight;e&&t&&(this.world.stage.resize(e,t,Math.min(devicePixelRatio||1,2)),this.still=0)}start(){let e=t=>{this.raf=requestAnimationFrame(e);let n=t-this.last;if(!(n<9.5)){this.last=t;try{this.frame(Math.min(n/1e3,.1),n)}catch(e){this.fail(e)}}};this.last=performance.now(),this.raf=requestAnimationFrame(e)}fail(e){console.error(e),++this.errors>3&&(cancelAnimationFrame(this.raf),this.failure=e,this.emit(`failure`))}frame(e,t=16){let{stage:n,weather:r}=this.world,i=this.sound;this.scale=this.want>this.scale?Math.min(1,this.scale+e*2.6):Math.max(0,this.scale-e*3.4);let a=this.scale*this.scale*(3-2*this.scale),o=Math.min(e,.05)*a;if(a===0){if(++this.still>24&&this.mode===`film`&&this.fade===this.fadeTo){this.emit(`tick`);return}}else this.still=0;K.uTime.value+=o;let s=!1,c=null,l=null,u,d=this.film;if(d.bars=a1(d.bars,this.mode===`film`||this.leaving?1:0,3.2,e),d.bars<5e-4&&(d.bars=0),d.bars>.9995&&(d.bars=1),this.mode===`film`){this.T+=o;let t=i.time();if(t!==null&&this.playing&&a===1){let n=t-this.T;Math.abs(n)>.3?(this.T=t,Math.abs(n)>1.2&&(this.seeked=!0)):this.T+=n*Math.min(1,e*1.6)}this.T>=120&&(this.T=120,this.finish()),c=Math.min(this.T,119.99),s=d.update(c,o,this.seeked),l=d.robotState,u=d.memoryState,this.seeked=!1}else if(this.mode===`director`){let t=this.director.update(o,e);s=t.snap,c=t.T,l=t.robot,u=t.memory;let n=i.time();n===null?i.scoreReady&&this.playing&&a===1&&(this.rest=(this.rest??0)+e,this.rest>5&&(this.rest=0,i.playScore(0,.5))):this.scoreAt=n,t.landed!==null&&(this.leaving=!1,this.T=t.landed,d.shot=d.shotAt(this.T),this.setMode(`film`),i.playScore(this.T,1))}else this.titleFrame(o),c=null,u=d.memoryState,l=null;if(this.fade!==this.fadeTo){let t=e*(this.fadeRate??1.2);if(this.fade=this.fadeTo>this.fade?Math.min(1,this.fade+e*.8):Math.max(0,this.fade-t),this.fade===0&&this._black){let e=this._black;this._black=null,e()}}let f=this.fade;n.post.grade.uFade.value*=f*f*(3-2*f),this.world.update(o,s),n.render(o,s),a===1&&n.adapt(t),i.update({dt:o,T:this.mode===`title`?null:c,snap:s,cam:n.camera,indoors:this.director.indoors(n.camera.position),robot:this.world.robot,pose:l,memory:u,lights:n.pool.on??[],projector:mv}),this.frames++,this.emit(`tick`)}titleFrame(e){let{stage:t,weather:n}=this.world,r=t.camera,i=K.uTime.value,a=t.post,o=this.pointer,s=this.dawn;o.sx=a1(o.sx,o.x,2,e||.016),o.sy=a1(o.sy,o.y,2,e||.016);let c=m3(s?104:40);this.film.stageStory(s?118:0,e,!1,{mood:s?T4.gold:T4.storm,memory:c,robot:{...p3(0),visible:!1},spot:{p:this.look,t:this.look,c:[0,0,0],i:0,a:.5},birds:s}),r.position.set(tb.pos[0]+1.6*u1(i*.12,2)+o.sx*1.5,tb.pos[1]+1.2*u1(i*.1,5)-o.sy*.8,tb.pos[2]-5*u1(i*.05,1)),r.up.set(0,1,0),this.look.set(...tb.look),this.look.x+=o.sx*7,r.lookAt(this.look),r.near=1,r.far=6e3,r.fov=tb.fov,this.film.fitAspect(r),a.lens.uFocus.value=400,a.lens.uAp.value=0,a.grade.uFade.value=1,a.grade.uFlash.value=0,a.grade.uLens.value=s?0:.2,a.grade.uCA.value=.0042,t.reflect=0,t.shadowBox.center.set(0,60,-60),t.shadowBox.size=520,t.shadowBox.depth=900,t.shadowEvery=6,n.uMotes.value=0,n.uMoteGlow.value.setRGB(0,0,0)}finish(){this.mode!==`film`||this.ending||(this.ending=!0,this.playing=!1,this.emit(`play`),this.throughBlack(()=>{this.ending=!1,this.dawn=!0,this.film.bars=0,this.setMode(`end`)},.4))}barFraction(){return(1-T3(innerWidth/innerHeight))/2*this.film.bars}dispose(){cancelAnimationFrame(this.raf),this.sound.ctx?.close(),this.world?.stage.renderer.dispose()}},$=(e,t={},...n)=>{let r=document.createElement(e);for(let e in t)if(e===`on`)for(let e in t.on)r.addEventListener(e,t.on[e]);else e===`html`?r.innerHTML=t.html:t[e]!==null&&t[e]!==void 0&&r.setAttribute(e,t[e]);return r.append(...n.filter(Boolean)),r},rb=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`,ib=(e,t=``)=>`<svg viewBox="0 0 24 24" aria-hidden="true" ${t}>${e}</svg>`,ab={play:ib(`<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>`),pause:ib(`<path d="M8.5 5.5v13M15.5 5.5v13"/>`),sound:ib(`<path d="M4 9.8v4.4h3.2L11.5 18V6L7.2 9.8z"/><path class="w1" d="M14.6 9.2a4 4 0 0 1 0 5.6"/><path class="w2" d="M17.2 6.8a7.4 7.4 0 0 1 0 10.4"/>`),muted:ib(`<path d="M4 9.8v4.4h3.2L11.5 18V6L7.2 9.8z"/><path d="M15 9.6l4.8 4.8M19.8 9.6L15 14.4"/>`)},ob=class{constructor(e,t){this.app=t,this.root=e,this.idle=0,this.build(),this.bind()}build(){let e=this.app,t=this.root;this.barT=$(`div`,{class:`bar top`}),this.barB=$(`div`,{class:`bar bottom`}),this.loadLine=$(`i`),this.loadText=$(`p`,{},``),this.loading=$(`div`,{class:`loading`,role:`status`},$(`div`,{class:`line`},this.loadLine),this.loadText),this.playBtn=$(`button`,{class:`cta`,type:`button`,on:{click:()=>e.playFromStart()}},$(`span`,{class:`disc`,html:ab.play}),this.playLabel=$(`span`,{},`Play film`)),this.explore=$(`button`,{class:`quiet`,type:`button`,on:{click:()=>e.enterDirector()}},`Director Mode`),this.titleSound=$(`button`,{class:`quiet soundline`,type:`button`,on:{click:e=>{e.stopPropagation(),this.toggleMute()}}},this.eq=$(`span`,{class:`eq`,"aria-hidden":`true`},$(`i`),$(`i`),$(`i`),$(`i`)),this.titleSoundText=$(`span`,{},`Sound on`)),this.title=$(`section`,{class:`title`,"aria-label":`Opening`},$(`div`,{class:`words`},$(`h1`,{},...`The Last Light`.split(` `).map(e=>$(`span`,{},e))),$(`p`,{class:`sub`},`A journey through a forgotten world`),$(`div`,{class:`go`},this.playBtn,this.explore)),$(`footer`,{},this.titleSound)),this.pp=$(`button`,{class:`icon`,type:`button`,on:{click:()=>e.toggle()}}),this.fill=$(`i`,{class:`fill`}),this.ghost=$(`i`,{class:`ghost`}),this.knob=$(`i`,{class:`knob`}),this.tip=$(`span`,{class:`tip`}),this.track=$(`div`,{class:`track`,role:`slider`,tabindex:`0`,"aria-label":`Timeline`,"aria-valuemin":`0`,"aria-valuemax":`120`},$(`div`,{class:`rail`},this.ghost,this.fill,...h4.slice(1).map(e=>$(`b`,{style:`left:${e.t/120*100}%`})),this.knob),this.tip),this.now=$(`span`,{class:`now`}),this.time=$(`span`,{class:`time`}),this.chapBtn=$(`button`,{class:`chapter`,type:`button`,"aria-haspopup":`true`,"aria-expanded":`false`,on:{click:()=>this.toggleChapters()}},this.now,$(`span`,{class:`caret`,"aria-hidden":`true`})),this.chapItems=h4.map((t,n)=>$(`button`,{type:`button`,on:{click:()=>{this.toggleChapters(!1),e.chapter(n)}}},$(`span`,{},t.name),$(`time`,{},rb(t.t)))),this.chapList=$(`div`,{class:`chapters`,role:`group`,"aria-label":`Chapters`},...this.chapItems),this.vols=[],this.film=$(`section`,{class:`film`,"aria-label":`Playback`},this.track,$(`div`,{class:`row`},$(`div`,{class:`left`},this.pp,$(`div`,{class:`chapwrap`},this.chapBtn,this.chapList),this.time),$(`div`,{class:`right`},this.volume(),$(`button`,{class:`quiet dir`,type:`button`,on:{click:()=>e.enterDirector()}},`Director Mode`)))),this.views=l6.map((t,n)=>$(`button`,{type:`button`,on:{click:()=>e.view(n)}},$(`span`,{class:`n`,"aria-hidden":`true`},String(n+1)),$(`span`,{},t.name))),this.hint=$(`p`,{class:`hint`}),this.back=$(`button`,{class:`quiet`,type:`button`,on:{click:()=>e.returnToFilm()}},`Return to the film`),this.resetBtn=$(`button`,{class:`quiet`,type:`button`,on:{click:()=>e.director.reset()}},`Reset camera`),this.dpp=$(`button`,{class:`icon`,type:`button`,on:{click:()=>e.toggle()}}),this.dir=$(`section`,{class:`director`,"aria-label":`Director Mode`},$(`nav`,{class:`views`,"aria-label":`Viewpoints`},...this.views),this.hint,$(`div`,{class:`tools`},this.dpp,this.volume(),this.resetBtn,this.back)),this.fault=$(`div`,{class:`fault`,role:`alert`,hidden:``}),this.live=$(`p`,{class:`sr`,"aria-live":`polite`}),t.append(this.barT,this.barB,this.title,this.film,this.dir,this.loading,this.fault,this.live),this.sync()}volume(){let e=$(`button`,{class:`icon`,type:`button`,on:{click:()=>this.toggleMute()}}),t=$(`input`,{type:`range`,min:`0`,max:`100`,step:`1`,"aria-label":`Volume`,on:{input:()=>{let e=this.app.sound;e.muted&&+t.value>0&&e.setMuted(!1),e.setVolume(t.value/100),this.app.sound.unlock(),this.sync(),this.save()}}});return(this.vols||=[]).push({b:e,r:t}),$(`div`,{class:`vol`},e,t)}save(){try{localStorage.setItem(`last-light`,JSON.stringify({v:this.app.sound.volume,m:this.app.sound.muted}))}catch{}}restore(){try{let e=JSON.parse(localStorage.getItem(`last-light`)||`null`);e&&(this.app.sound.setVolume(e.v),this.app.sound.setMuted(e.m))}catch{}}toggleMute(){let e=this.app.sound;e.setMuted(!e.muted),e.unlock(),this.sync(),this.save()}toggleChapters(e=!this.film.classList.contains(`open`)){this.film.classList.toggle(`open`,e),this.chapBtn.setAttribute(`aria-expanded`,String(e))}bind(){let e=this.app,t=e.canvas;for(let t of[`mode`,`play`,`view`,`sound`,`seek`])e.addEventListener(t,()=>this.sync());e.addEventListener(`tick`,()=>this.tick()),e.addEventListener(`mode`,()=>this.enter()),e.addEventListener(`failure`,()=>this.fail(`The film stopped because of a graphics error. Reload the page to start again.`));let n=()=>{this.idle=performance.now(),this.awake||(this.awake=!0,this.root.classList.add(`awake`))};for(let e of[`pointermove`,`pointerdown`,`keydown`,`focusin`])addEventListener(e,n,{passive:!0});n(),addEventListener(`pointerdown`,()=>e.sound.unlock(),{passive:!0}),addEventListener(`keydown`,()=>e.sound.unlock()),addEventListener(`pointermove`,t=>{e.pointer.x=t.clientX/innerWidth*2-1,e.pointer.y=t.clientY/innerHeight*2-1},{passive:!0});let r;addEventListener(`resize`,()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>e.world&&e.resize())}),document.addEventListener(`visibilitychange`,()=>{document.hidden?e.playing&&e.mode===`film`?(e.setPlaying(!1),this.auto=!0):e.mode!==`film`&&e.sound.hold(!0):this.auto?(this.auto=!1,e.setPlaying(!0)):e.mode!==`film`&&(e.playing||e.mode!==`director`)&&e.sound.hold(!1)});let i=new Map,a=0;t.addEventListener(`pointerdown`,e=>{this.toggleChapters(!1),this.down={x:e.clientX,y:e.clientY,t:performance.now()},i.set(e.pointerId,e),t.setPointerCapture(e.pointerId)}),t.addEventListener(`pointermove`,t=>{let n=i.get(t.pointerId);if(n&&(i.size===1&&e.director?.drag(t.clientX-n.clientX,t.clientY-n.clientY),i.set(t.pointerId,t),i.size===2)){let[t,n]=[...i.values()],r=Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY);a&&e.director?.zoom((r-a)/260),a=r}});let o=e=>{i.delete(e.pointerId),a=0};t.addEventListener(`pointerup`,t=>{o(t);let n=this.down;if(e.mode===`film`&&n&&Math.hypot(t.clientX-n.x,t.clientY-n.y)<6&&performance.now()-n.t<400){if(t.pointerType===`touch`&&!this.wasAwake){this.wasAwake=!0;return}e.toggle()}}),t.addEventListener(`pointercancel`,o),t.addEventListener(`wheel`,t=>{e.mode===`director`&&(t.preventDefault(),e.director.zoom(-t.deltaY*(t.ctrlKey?.006:.0011)))},{passive:!1});let s=e=>{let t=this.track.getBoundingClientRect();return Math.min(1,Math.max(0,(e.clientX-t.left)/t.width))},c=!1;this.track.addEventListener(`pointerdown`,t=>{this.track.setPointerCapture(t.pointerId),this.scrub=!0,(c=e.playing)&&e.setPlaying(!1),e.scale=0,e.seek(s(t)*120,!1),this.hover(s(t))}),this.track.addEventListener(`pointermove`,t=>{let n=s(t);this.hover(n),this.scrub&&e.seek(n*120,!1)});let l=()=>{this.scrub&&(this.scrub=!1,e.seek(e.T,!1),e.sound.stopScore(.02),c&&e.setPlaying(!0))};this.track.addEventListener(`pointerup`,l),this.track.addEventListener(`pointercancel`,l),this.track.addEventListener(`keydown`,t=>{let n={ArrowLeft:-5,ArrowRight:5,PageDown:-15,PageUp:15}[t.key];n&&(e.seek(e.T+n),t.preventDefault(),t.stopPropagation())});let u={w:`w`,a:`a`,s:`s`,d:`d`,q:`q`,e:`e`,arrowup:`w`,arrowdown:`s`,arrowleft:`a`,arrowright:`d`,shift:`shift`};addEventListener(`keydown`,t=>{if(t.metaKey||t.ctrlKey||t.altKey)return;let n=t.key.toLowerCase(),r=t.target.matches?.(`input`);e.mode!==`loading`&&(e.mode===`director`&&u[n]&&!r?(e.director.keys.add(u[n]),t.preventDefault()):n===` `&&!t.target.closest?.(`button`)?(t.preventDefault(),t.repeat||e.toggle()):n===`m`?this.toggleMute():n===`escape`?this.film.classList.contains(`open`)?this.toggleChapters(!1):e.returnToFilm():n===`f`?this.fullscreen():e.mode===`director`?/^[1-6]$/.test(n)?e.view(n-1):n===`r`&&e.director.reset():e.mode===`film`&&(n===`arrowleft`&&!r?e.seek(e.T-5):n===`arrowright`&&!r?e.seek(e.T+5):(n===`arrowup`||n===`arrowdown`)&&!r?(e.sound.setVolume(e.sound.volume+(n===`arrowup`?.05:-.05)),this.sync(),this.save(),t.preventDefault()):n===`d`&&e.enterDirector()))}),addEventListener(`keyup`,t=>e.director?.keys.delete(u[t.key.toLowerCase()])),addEventListener(`blur`,()=>e.director?.keys.clear())}fullscreen(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}hover(e){this.ghost.style.width=e*100+`%`,this.tip.textContent=`${h4[g4(e*120)].name}   ${rb(e*120)}`,this.tip.style.left=`clamp(5.5rem, ${e*100}%, calc(100% - 5.5rem))`}progress(e,t){this.loadLine.style.transform=`scaleX(${e})`,t&&(this.loadText.textContent=t)}fail(e){this.fault.textContent=e,this.fault.hidden=!1,this.loading.classList.add(`gone`)}enter(){let e=this.app.mode;e!==`loading`&&this.loading.classList.add(`gone`),this.toggleChapters(!1),this.playLabel.textContent=e===`end`?`Watch again`:`Play film`;for(let[t,n]of[[this.title,e===`title`||e===`end`],[this.film,e===`film`],[this.dir,e===`director`]])t.classList.toggle(`on`,n),t.inert=!n;e===`director`&&(this.hintUntil=performance.now()+9e3),e===`title`&&this.playBtn.focus({preventScroll:!0,focusVisible:!1})}sync(){let e=this.app,t=e.sound,n=t.muted||t.volume===0;for(let e of this.vols)e.b.innerHTML=n?ab.muted:ab.sound,e.b.setAttribute(`aria-label`,n?`Unmute`:`Mute`),e.b.setAttribute(`aria-pressed`,String(n)),e.b.classList.toggle(`low`,!n&&t.volume<.5),(document.activeElement!==e.r||n)&&(e.r.value=n?0:Math.round(t.volume*100)),e.r.style.setProperty(`--v`,(n?0:t.volume*100)+`%`);this.titleSoundText.textContent=t.ok?n?`Sound off`:`Sound on`:`Sound unavailable`,this.titleSound.setAttribute(`aria-pressed`,String(!n)),this.titleSound.classList.toggle(`off`,n);for(let t of[this.pp,this.dpp])t.innerHTML=e.playing?ab.pause:ab.play,t.setAttribute(`aria-label`,e.playing?`Pause`:`Play`);let r=e.director?.index??-1;this.views.forEach((e,t)=>{e.classList.toggle(`on`,t===r),t===r?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)});let i=l6[r];i&&(this.hint.textContent=i.rig.type===`orbit`?`Drag to circle. Scroll to move closer.`:`Drag to look. Scroll to zoom. W A S D to move.`),this.back.disabled=!!e.leaving,this.root.classList.toggle(`paused`,!e.playing)}tick(){let e=this.app,t=performance.now(),n=this.scrub||this.film.classList.contains(`open`)||this.root.querySelector(`.film :focus-visible, .director :focus-visible`)||!e.playing&&e.mode===`film`;this.awake&&!n&&t-this.idle>(e.mode===`director`?5200:2400)&&(this.awake=!1,this.wasAwake=!1,this.root.classList.remove(`awake`));let r=e.film?e.barFraction():0;if(Math.abs(r-(this.f??-1))>1e-4&&(this.f=r,this.barT.style.height=this.barB.style.height=r*100+`%`,this.root.style.setProperty(`--bar`,r*innerHeight+`px`)),e.mode===`film`){let t=e.T/120;if(Math.abs(t-(this.k??-1))>2e-4){this.k=t,this.fill.style.width=this.knob.style.left=t*100+`%`;let n=Math.floor(e.T);n!==this.s&&(this.s=n,this.time.textContent=`${rb(e.T)} / ${rb(120)}`,this.track.setAttribute(`aria-valuenow`,String(n)),this.track.setAttribute(`aria-valuetext`,`${rb(e.T)}, ${h4[g4(e.T)].name}`));let r=g4(e.T);r!==this.c&&(this.c=r,this.now.textContent=h4[r].name,this.chapItems.forEach((e,t)=>e.classList.toggle(`on`,t===r)))}}if(e.mode===`title`||e.mode===`end`){let n=e.sound.meter();[...this.eq.children].forEach((e,r)=>{e.style.transform=`scaleY(${(.14+n*(.5+.5*Math.sin(t*.006*(1+r*.27)+r*1.9))).toFixed(3)})`})}e.mode===`director`&&(this.hint.classList.toggle(`gone`,t>(this.hintUntil??0)||e.director.touched),this.resetBtn.disabled=!e.director.touched)}},sb=document.getElementById(`film`),cb=new nb(sb),lb=new ob(document.getElementById(`ui`),cb),ub=document.createElement(`canvas`).getContext(`webgl2`);sb.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),cancelAnimationFrame(cb.raf),cb.setPlaying(!1,!0),lb.fail(`The graphics driver was reset. Reload the page to continue.`)}),ub?(ub.getExtension(`WEBGL_lose_context`)?.loseContext(),cb.load((e,t)=>lb.progress(e,t)).then(()=>{lb.restore(),cb.start()}).catch(e=>{console.error(e),lb.fail(`The city could not be built: `+e.message)})):lb.fail(`This film is rendered live and needs WebGL 2, which this browser or device does not offer. Try a current desktop version of Chrome, Edge, Firefox or Safari.`),window.lastLight=cb;
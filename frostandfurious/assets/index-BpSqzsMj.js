(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,M=33777,N=33778,te=33779,P=35840,ne=35841,re=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,F=2302,ct=2303,lt=2400,ut=2401,I=2402,dt=3200,ft=`srgb`,L=`srgb-linear`,pt=`linear`,mt=`srgb`,R=7680,ht=35044,gt=35048,_t=2e3;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function xt(){let e=bt(`canvas`);return e.style.display=`block`,e}var St={};function Ct(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function wt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=wt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Tt(...e){let t=e.join(` `);t in St||(St[t]=!0,z(...e))}function Et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var en={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},tn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rn=Math.PI/180,an=180/Math.PI;function on(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nn[e&255]+nn[e>>8&255]+nn[e>>16&255]+nn[e>>24&255]+`-`+nn[t&255]+nn[t>>8&255]+`-`+nn[t>>16&15|64]+nn[t>>24&255]+`-`+nn[n&63|128]+nn[n>>8&255]+`-`+nn[n>>16&255]+nn[n>>24&255]+nn[r&255]+nn[r>>8&255]+nn[r>>16&255]+nn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function sn(e,t){return(e%t+t)%t}function cn(e,t,n){return(1-n)*e+n*t}function ln(e){return 2**Math.floor(Math.log2(e))}function un(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function dn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=un(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mn.copy(this).projectOnVector(e),this.sub(mn)}reflect(e){return this.sub(mn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mn=new U,hn=new pn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Tt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gn.makeScale(e,t)),this}rotate(e){return Tt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gn.makeRotation(-e)),this}translate(e,t){return Tt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gn=new W,_n=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),yn=function(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bn(e.r),e.g=bn(e.g),e.b=bn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xn(e.r),e.g=xn(e.g),e.b=xn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:_n,fromXYZ:vn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function bn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Sn,Cn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=bt(`canvas`)),Sn.width=e.width,Sn.height=e.height;let t=Sn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bn(t[e]/255)*255):t[e]=bn(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wn=0,Tn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wn++}),this.uuid=on(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(En(r[t].image)):e.push(En(r[t]))}else e=En(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function En(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Cn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var er=0,tr=new U,nr=class r extends tn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=on(),this.name=``,this.source=new Tn(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tr).x}get height(){return this.source.getSize(tr).y}get depth(){return this.source.getSize(tr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nr.DEFAULT_IMAGE=null,nr.DEFAULT_MAPPING=300,nr.DEFAULT_ANISOTROPY=1;var rr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ir=class extends tn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rr(0,0,e,t),this.scissorTest=!1,this.viewport=new rr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new nr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class extends ir{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},or=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sr=class extends nr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},cr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/lr.setFromMatrixColumn(e,0).length(),i=1/lr.setFromMatrixColumn(e,1).length(),a=1/lr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dr,e,fr)}lookAt(e,t,n){let r=this.elements;return hr.subVectors(e,t),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),pr.crossVectors(n,hr),pr.lengthSq()===0&&(Math.abs(n.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),pr.crossVectors(n,hr)),pr.normalize(),mr.crossVectors(hr,pr),r[0]=pr.x,r[4]=mr.x,r[8]=hr.x,r[1]=pr.y,r[5]=mr.y,r[9]=hr.y,r[2]=pr.z,r[6]=mr.z,r[10]=hr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=lr.set(r[0],r[1],r[2]).length(),o=lr.set(r[4],r[5],r[6]).length(),s=lr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ur.copy(this);let c=1/a,l=1/o,u=1/s;return ur.elements[0]*=c,ur.elements[1]*=c,ur.elements[2]*=c,ur.elements[4]*=l,ur.elements[5]*=l,ur.elements[6]*=l,ur.elements[8]*=u,ur.elements[9]*=u,ur.elements[10]*=u,t.setFromRotationMatrix(ur),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},lr=new U,ur=new cr,dr=new U(0,0,0),fr=new U(1,1,1),pr=new U,mr=new U,hr=new U,gr=new cr,_r=new pn,vr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _r.setFromEuler(this),this.setFromQuaternion(_r,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER=`XYZ`;var yr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},br=0,xr=new U,Sr=new pn,Cr=new cr,wr=new U,Tr=new U,Er=new U,ei=new pn,ti=new U(1,0,0),ni=new U(0,1,0),ri=new U(0,0,1),ii={type:`added`},ai={type:`removed`},oi={type:`childadded`,child:null},si={type:`childremoved`,child:null},ci=!0,li=!0,ui=class e extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=on(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new vr,r=new pn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new cr},normalMatrix:{value:new W}}),this.matrix=new cr,this.matrixWorld=new cr,this.matrixAutoUpdate=ci,this.matrixWorldAutoUpdate=li,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(ti,e)}rotateY(e){return this.rotateOnAxis(ni,e)}rotateZ(e){return this.rotateOnAxis(ri,e)}translateOnAxis(e,t){return xr.copy(e).applyQuaternion(this.quaternion),this.position.add(xr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ti,e)}translateY(e){return this.translateOnAxis(ni,e)}translateZ(e){return this.translateOnAxis(ri,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Tr,wr,this.up):Cr.lookAt(wr,Tr,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(Cr),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ai),si.child=e,this.dispatchEvent(si),si.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Er),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,ei,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ci=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Tt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),li=e}};ui.DEFAULT_UP=new U(0,1,0);var di=class extends ui{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fi={type:`move`},pi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hi={h:0,s:0,l:0},gi={h:0,s:0,l:0};function _i(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=yn.workingColorSpace){return this.r=e,this.g=t,this.b=n,yn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=yn.workingColorSpace){if(e=sn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_i(i,r,e+1/3),this.g=_i(i,r,e),this.b=_i(i,r,e-1/3)}return yn.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=mi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bn(e.r),this.g=bn(e.g),this.b=bn(e.b),this}copyLinearToSRGB(e){return this.r=xn(e.r),this.g=xn(e.g),this.b=xn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return yn.workingToColorSpace(vi.copy(this),e),Math.round(V(vi.r*255,0,255))*65536+Math.round(V(vi.g*255,0,255))*256+Math.round(V(vi.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yn.workingColorSpace){yn.workingToColorSpace(vi.copy(this),t);let n=vi.r,r=vi.g,i=vi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=yn.workingColorSpace){return yn.workingToColorSpace(vi.copy(this),t),e.r=vi.r,e.g=vi.g,e.b=vi.b,e}getStyle(e=ft){yn.workingToColorSpace(vi.copy(this),e);let t=vi.r,n=vi.g,r=vi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(gi),hi.s===0&&(hi.h=gi.h),gi.s===0&&(gi.h=hi.h);let n=cn(hi.h,gi.h,t),r=cn(hi.s,gi.s,t),i=cn(hi.l,gi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new G;G.NAMES=mi;var yi=class extends ui{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new U,xi=new U,Si=new U,Ci=new U,wi=new U,Ti=new U,Ei=new U,ea=new U,ta=new U,na=new U,ra=new rr,ia=new rr,aa=new rr,oa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bi.subVectors(e,t),r.cross(bi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bi.subVectors(r,t),xi.subVectors(n,t),Si.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(xi),s=bi.dot(Si),c=xi.dot(xi),l=xi.dot(Si),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ci)!==null&&Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ci)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ci.x),s.addScaledVector(a,Ci.y),s.addScaledVector(o,Ci.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ra.setScalar(0),ia.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),ia.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ra,i.x),a.addScaledVector(ia,i.y),a.addScaledVector(aa,i.z),a}static isFrontFacing(e,t,n,r){return bi.subVectors(n,t),xi.subVectors(e,t),bi.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),bi.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wi.subVectors(r,n),Ti.subVectors(i,n),ea.subVectors(e,n);let s=wi.dot(ea),c=Ti.dot(ea);if(s<=0&&c<=0)return t.copy(n);ta.subVectors(e,r);let l=wi.dot(ta),u=Ti.dot(ta);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wi,a);na.subVectors(e,i);let f=wi.dot(na),p=Ti.dot(na);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ti,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ei.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ei,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wi,a).addScaledVector(Ti,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,la):la.fromBufferAttribute(r,t),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),va.subVectors(this.max,_a),da.subVectors(e.a,_a),fa.subVectors(e.b,_a),pa.subVectors(e.c,_a),!Sa(xa,da,fa,pa,va)))return!1;ma.subVectors(fa,da),ha.subVectors(pa,fa),ga.subVectors(da,pa);let t=[0,-ma.z,ma.y,0,-ha.z,ha.y,0,-ga.z,ga.y,ma.z,0,-ma.x,ha.z,0,-ha.x,ga.z,0,-ga.x,-ma.y,ma.x,0,-ha.y,ha.x,0,-ga.y,ga.x,0];return Sa(t,da,fa,pa,va)?(ya.crossVectors(ma,ha),t=[ya.x,ya.y,ya.z],Sa(t,da,fa,pa,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ca)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ca=[new U,new U,new U,new U,new U,new U,new U,new U],la=new U,ua=new sa,da=new U,fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=[1,0,0,0,1,0,0,0,1];function Sa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ba.fromArray(e,a);let o=i.x*Math.abs(ba.x)+i.y*Math.abs(ba.y)+i.z*Math.abs(ba.z),s=t.dot(ba),c=n.dot(ba),l=r.dot(ba);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ca=new U,wa=new H,Ta=0,K=class extends tn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ta++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:un(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix4(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyNormalMatrix(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.transformDirection(e),this.setXYZ(t,Ca.x,Ca.y,Ca.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fn(e,this.array):Math.round(e*t)}},Ea=class extends K{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends K{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends K{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new sa,ro=new U,io=new U,ao=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new cr,co=new ui,lo=new U,uo=new sa,fo=new sa,po=new U,mo=new U,ho=new U,go=class e extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=on(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new K(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new K(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new K(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new U,vo=new U,yo=new W,bo=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=on(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=R,this.stencilZFail=R,this.stencilZPass=R,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new U,wo=new U,To=new U,Eo=new U,es=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*A,ae=k-te*A,oe=ee-N*M,se=j-te*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new cr,rs=new es,is=new ao,as=new U,os=new U,ss=new U,cs=new U,ls=new U,us=new U,ds=new U,fs=new H,ps=new H,ms=new H,hs=new rr,gs=new rr,_s=new U,vs=new U,ys=class extends ui{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=bs(e,t,n,r,os,ss,cs,_s);if(u){let t=new U;oa.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new H().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new H().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new U().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};oa.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var Ss=class extends nr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends K{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new ao,Ts=new H(.5,.5),Es=new U,ec=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476+Ts.distanceTo(e.center),ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Es.x=r.normal.x>0?e.max.x:e.min.x,Es.y=r.normal.y>0?e.max.y:e.min.y,Es.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Es)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=new cr,nc=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ec),n[e].setFromProjectionMatrix(tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ec),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rc=class extends So{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ic=new cr,ac=new es,oc=new ao,sc=new U,cc=class extends ui{constructor(e=new go,t=new rc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=i,e.ray.intersectsSphere(oc)===!1)return;ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);sc.fromBufferAttribute(l,n),lc(sc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)sc.fromBufferAttribute(l,a),lc(sc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lc(e,t,n,r,i,a,o){let s=ac.distanceSqToPoint(e);if(s<n){let n=new U;ac.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var uc=class extends nr{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=r,this.minFilter=r,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this}},dc=class extends nr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fc=class extends nr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pc=class extends nr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mc=class extends pc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hc=class extends nr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gc=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_c=class e extends go{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new to(u,3)),this.setAttribute(`normal`,new to(d,3)),this.setAttribute(`uv`,new to(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vc=class e extends _c{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yc=class e extends go{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new to(i,3)),this.setAttribute(`normal`,new to(i.slice(),3)),this.setAttribute(`uv`,new to(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new cr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xc=class extends bc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends xc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Cc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var wc=new U,Tc=new U,Ec=new Cc,el=new Cc,tl=new Cc,nl=class extends bc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(Tc.subVectors(r[0],r[1]).add(r[0]),c=Tc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(wc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=wc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ec.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),el.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),tl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ec.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),el.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),tl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ec.calc(s),el.calc(s),tl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function il(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function al(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var ol=class extends bc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(al(e,r.x,i.x,a.x,o.x),al(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends bc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(al(e,r.x,i.x,a.x,o.x),al(e,r.y,i.y,a.y,o.y),al(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends bc{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends bc{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends bc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(il(e,r.x,i.x,a.x),il(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends bc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(il(e,r.x,i.x,a.x),il(e,r.y,i.y,a.y),il(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends bc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(rl(o,s.x,c.x,l.x,u.x),rl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},pl=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:nl,CubicBezierCurve:ol,CubicBezierCurve3:sl,EllipseCurve:xc,LineCurve:cl,LineCurve3:ll,QuadraticBezierCurve:ul,QuadraticBezierCurve3:dl,SplineCurve:fl}),ml=class extends bc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new pl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new pl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},hl=class extends ml{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new cl(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ul(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ol(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new fl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new xc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gl=class extends hl{constructor(e){super(e),this.uuid=on(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new hl().fromJSON(n))}return this}};function _l(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=vl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=Tl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return bl(a,o,n,s,c,l,0),o}function vl(e,t,n,r,i){let a;if(i===Su(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=yu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=yu(i/r|0,e[i],e[i+1],a);return a&&du(a,a.next)&&(bu(a),a=a.next),a}function yl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(du(n,n.next)||uu(n.prev,n,n.next)===0)){if(bu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function bl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ru(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Sl(e,r,i,a):xl(e))t.push(c.i,e.i,l.i),bu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Cl(yl(e),t),bl(e,t,n,r,i,a,2)):o===2&&wl(e,t,n,r,i,a):bl(yl(e),t,n,r,i,a,1);break}}}function xl(e){let t=e.prev,n=e,r=e.next;if(uu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&cu(i,s,a,c,o,l,m.x,m.y)&&uu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(uu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=au(p,m,t,n,r),v=au(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cu(s,u,c,d,l,f,y.x,y.y)&&uu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cu(s,u,c,d,l,f,b.x,b.y)&&uu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&cu(s,u,c,d,l,f,y.x,y.y)&&uu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&cu(s,u,c,d,l,f,b.x,b.y)&&uu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Cl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!du(r,i)&&fu(r,n,n.next,i)&&gu(r,i)&&gu(i,r)&&(t.push(r.i,n.i,i.i),bu(n),bu(n.next),n=e=i),n=n.next}while(n!==e);return yl(n)}function wl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&lu(o,e)){let s=vu(o,e);o=yl(o,o.next),s=yl(s,s.next),bl(o,t,n,r,i,a,0),bl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Tl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=vl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ou(o))}i.sort(El);for(let e=0;e<i.length;e++)n=eu(i[e],n);return n}function El(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function eu(e,t){let n=tu(e,t);if(!n)return t;let r=vu(n,e);return yl(r,r.next),yl(n,n.next)}function tu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(du(e,n))return n;do{if(du(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&su(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);gu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function nu(e,t){return uu(e.prev,e,t.prev)<0&&uu(t.next,e,e.next)<0}function ru(e,t,n,r){let i=e;do i.z===0&&(i.z=au(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,iu(i)}function iu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function au(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ou(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function su(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function cu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&su(e,t,n,r,i,a,o,s)}function lu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!hu(e,t)&&(gu(e,t)&&gu(t,e)&&_u(e,t)&&(uu(e.prev,e,t.prev)||uu(e,t.prev,t))||du(e,t)&&uu(e.prev,e,e.next)>0&&uu(t.prev,t,t.next)>0)}function uu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function du(e,t){return e.x===t.x&&e.y===t.y}function fu(e,t,n,r){let i=mu(uu(e,t,n)),a=mu(uu(e,t,r)),o=mu(uu(n,r,e)),s=mu(uu(n,r,t));return!!(i!==a&&o!==s||i===0&&pu(e,n,t)||a===0&&pu(e,r,t)||o===0&&pu(n,e,r)||s===0&&pu(n,t,r))}function pu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function mu(e){return e>0?1:e<0?-1:0}function hu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&fu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function gu(e,t){return uu(e.prev,e,e.next)<0?uu(e,t,e.next)>=0&&uu(e,e.prev,t)>=0:uu(e,t,e.prev)<0||uu(e,e.next,t)<0}function _u(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function vu(e,t){let n=xu(e.i,e.x,e.y),r=xu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function yu(e,t,n,r){let i=xu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function bu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function xu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Su(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Cu=class{static triangulate(e,t,n=2){return _l(e,t,n)}},wu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Tu(e),Eu(n,e);let a=e.length;t.forEach(Tu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Eu(n,t[e]);let o=Cu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Tu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Eu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ed=class e extends go{constructor(e=new gl([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new to(r,3)),this.setAttribute(`uv`,new to(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?td:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;wu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];wu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let te;if(p===0)te=wu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=wu.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];ae(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function oe(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return nd(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new pl[i.type]().fromJSON(i)),new e(r,t.options)}},td={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function nd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var rd=class e extends yc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},id=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=class e extends go{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},od=class e extends go{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ld(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ld(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function cd(e){let t={};for(let n=0;n<e.length;n++){let r=sd(e[n]);for(let e in r)t[e]=r[e]}return t}function ld(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ud(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function dd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:yn.workingColorSpace}var fd={clone:sd,merge:cd},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hd=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sd(e.uniforms),this.uniformsGroups=ud(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new cr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gd=class extends hd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},_d=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vd=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sd=class extends xd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lt,endingEnd:lt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wd=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Td=class extends xd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tf(n,t,g,y,r);i[p]=Ed(x,o,_,b,m)}return i}};function Ed(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ef(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ed(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ef(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yd(t,this.TimeBufferType),this.values=yd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yd(e.times,Array),values:yd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bd(e.settings)&&(n.settings={inTangents:yd(e.settings.inTangents,Array),outTangents:yd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ct:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ct}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bd(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bd(this.settings)&&(af(this.settings.inTangents,e),af(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&yt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function af(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nf.prototype.ValueTypeName=``,nf.prototype.TimeBufferType=Float32Array,nf.prototype.ValueBufferType=Float32Array,nf.prototype.DefaultInterpolation=st;var of=class extends nf{constructor(e,t,n){super(e,t,n)}};of.prototype.ValueTypeName=`bool`,of.prototype.ValueBufferType=Array,of.prototype.DefaultInterpolation=ot,of.prototype.InterpolantFactoryMethodLinear=void 0,of.prototype.InterpolantFactoryMethodSmooth=void 0;var sf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};sf.prototype.ValueTypeName=`color`;var cf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};cf.prototype.ValueTypeName=`number`;var lf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pn.slerpFlat(i,0,a,c-o,a,c,s);return i}},uf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}};uf.prototype.ValueTypeName=`quaternion`,uf.prototype.InterpolantFactoryMethodSmooth=void 0;var df=class extends nf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`string`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=ot,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`vector`;var pf=new U,mf=new pn,hf=new U,gf=class extends ui{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new cr,this.projectionMatrix=new cr,this.projectionMatrixInverse=new cr,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_f=new U,vf=new H,yf=new H,bf=class extends gf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=an*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return an*2*Math.atan(Math.tan(rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_f.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_f.x,_f.y).multiplyScalar(-e/_f.z),_f.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_f.x,_f.y).multiplyScalar(-e/_f.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xf=class extends gf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cf=-90,wf=1,Tf=class extends ui{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bf(Cf,wf,e,t);r.layers=this.layers,this.add(r);let i=new bf(Cf,wf,e,t);i.layers=this.layers,this.add(i);let a=new bf(Cf,wf,e,t);a.layers=this.layers,this.add(a);let o=new bf(Cf,wf,e,t);o.layers=this.layers,this.add(o);let s=new bf(Cf,wf,e,t);s.layers=this.layers,this.add(s);let c=new bf(Cf,wf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ef=class extends bf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ep=RegExp(`[\\[\\]\\.:\\/]`,`g`),tp=`[^\\[\\]\\.:\\/]`,np=`((?:WC+[\\/:])*)`.replace(`WC`,tp),rp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tp),ip=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tp),ap=RegExp(`^`+np+`([^\\[\\]:\\/]+)?`+rp+ip+`$`),op=[`material`,`materials`,`bones`,`map`],sp=[`__proto__`,`constructor`,`prototype`],cp=class{constructor(e,t,n){let r=n||lp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ep,``)}static parseTrackName(e){let t=ap.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);op.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sp.includes(r)||sp.includes(n.objectIndex)||sp.includes(i)||sp.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lp.Composite=cp,lp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lp.prototype.GetterByBindingType=[lp.prototype._getValue_direct,lp.prototype._getValue_array,lp.prototype._getValue_arrayElement,lp.prototype._getValue_toArray],lp.prototype.SetterByBindingTypeAndVersioning=[[lp.prototype._setValue_direct,lp.prototype._setValue_direct_setNeedsUpdate,lp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_array,lp.prototype._setValue_array_setNeedsUpdate,lp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_arrayElement,lp.prototype._setValue_arrayElement_setNeedsUpdate,lp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lp.prototype._setValue_fromArray,lp.prototype._setValue_fromArray_setNeedsUpdate,lp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function up(e,t,n,r){let i=dp(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case P:case re:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function dp(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function fp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function pp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var mp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},hp=class extends ar{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new dc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gc(5,5,5),i=new hd({name:`CubemapFromEquirect`,uniforms:sd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Tf(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tf(1,10,null),this._boxMesh=new ys(new gc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _p(e,t,n){return new hp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function vp(e,t,n){return new hd({name:e,uniforms:t,vertexShader:mp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function yp(e){return vp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bp(e){return vp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xp=256,Sp=256,Cp=512,wp=class{constructor(e){this._cubeMapGenerator=new gp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ln(6/i),16),xp),s=Math.min(2*a,Sp),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=_p(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Tp());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ln(n),Sp),Cp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_p(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Tp(){return vp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Ep={basic:{uniforms:cd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:mp.meshbasic_vert,fragmentShader:mp.meshbasic_frag},lambert:{uniforms:cd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:mp.meshlambert_vert,fragmentShader:mp.meshlambert_frag},phong:{uniforms:cd([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mp.meshphong_vert,fragmentShader:mp.meshphong_frag},standard:{uniforms:cd([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mp.meshphysical_vert,fragmentShader:mp.meshphysical_frag},toon:{uniforms:cd([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:mp.meshtoon_vert,fragmentShader:mp.meshtoon_frag},matcap:{uniforms:cd([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:mp.meshmatcap_vert,fragmentShader:mp.meshmatcap_frag},points:{uniforms:cd([q.points,q.fog]),vertexShader:mp.points_vert,fragmentShader:mp.points_frag},dashed:{uniforms:cd([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mp.linedashed_vert,fragmentShader:mp.linedashed_frag},depth:{uniforms:cd([q.common,q.displacementmap]),vertexShader:mp.depth_vert,fragmentShader:mp.depth_frag},normal:{uniforms:cd([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:mp.meshnormal_vert,fragmentShader:mp.meshnormal_frag},sprite:{uniforms:cd([q.sprite,q.fog]),vertexShader:mp.sprite_vert,fragmentShader:mp.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mp.background_vert,fragmentShader:mp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:mp.backgroundCube_vert,fragmentShader:mp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mp.cube_vert,fragmentShader:mp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mp.equirect_vert,fragmentShader:mp.equirect_frag},distance:{uniforms:cd([q.common,q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mp.distance_vert,fragmentShader:mp.distance_frag},shadow:{uniforms:cd([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:mp.shadow_vert,fragmentShader:mp.shadow_frag}};Ep.physical={uniforms:cd([Ep.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:mp.meshphysical_vert,fragmentShader:mp.meshphysical_frag};var em={r:0,b:0,g:0},tm=new cr,nm=new W;nm.set(-1,0,0,0,1,0,0,0,1);function rm(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new wp(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(em,dd(e)),n.buffers.color.setClear(em.r,em.g,em.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ys(new gc(1,1,1),new hd({name:`BackgroundCubeMaterial`,uniforms:sd(Ep.backgroundCube.uniforms),vertexShader:Ep.backgroundCube.vertexShader,fragmentShader:Ep.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nm),l.material.toneMapped=yn.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new id(2,2),new hd({name:`BackgroundMaterial`,uniforms:sd(Ep.background.uniforms),vertexShader:Ep.background.vertexShader,fragmentShader:Ep.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=yn.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function im(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function am(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function om(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function sm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var cm=256,lm=3,um=20,dm=256,fm=16,pm=3,mm=new U,hm=new G,gm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(hm));let h=new Tf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cm,ln(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?cm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=_p(e,!1,!1),n=Math.log2(e)-lm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_p(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(),this._integrationMaterial=vm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/fm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-pm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(dm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ym());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function _m(){return vp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dm}u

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
	`)}function vm(){return vp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function ym(){return vp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${um}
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
	`)}function bm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new hp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new gm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function xm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Tt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Cm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function wm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function Tm(e,t,n){let r=new WeakMap,i=new rr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new or(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function Em(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var eh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function th(e,t,n,r,i,a){let o=new ar(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new gd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ys(u,d),p=new xf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ar(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},yn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=eh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var nh=new nr,rh=new pc(1,1),ih=new mc(1),ah=new or,oh=new sr,sh=new dc,ch=[],lh=[],uh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function ph(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ch[i];if(a===void 0&&(a=new Float32Array(i),ch[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function mh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function hh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function gh(e,t){let n=lh[t];n===void 0&&(n=new Int32Array(t),lh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2fv(this.addr,t),hh(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(mh(n,t))return;e.uniform3fv(this.addr,t),hh(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4fv(this.addr,t),hh(n,t)}}function xh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;fh.set(r),e.uniformMatrix2fv(this.addr,!1,fh),hh(n,r)}}function Sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;dh.set(r),e.uniformMatrix3fv(this.addr,!1,dh),hh(n,r)}}function Ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(mh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),hh(n,t)}else{if(mh(n,r))return;uh.set(r),e.uniformMatrix4fv(this.addr,!1,uh),hh(n,r)}}function wh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Th(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2iv(this.addr,t),hh(n,t)}}function Eh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3iv(this.addr,t),hh(n,t)}}function eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4iv(this.addr,t),hh(n,t)}}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(mh(n,t))return;e.uniform2uiv(this.addr,t),hh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(mh(n,t))return;e.uniform3uiv(this.addr,t),hh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(mh(n,t))return;e.uniform4uiv(this.addr,t),hh(n,t)}}function ag(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function og(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh,n.setTexture2D(t||a,i)}function sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||oh,i)}function cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh,n.setTextureCube(t||a,i)}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ah,i)}function ug(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return rg;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}function dg(e,t){e.uniform1fv(this.addr,t)}function fg(e,t){let n=ph(t,this.size,2);e.uniform2fv(this.addr,n)}function pg(e,t){let n=ph(t,this.size,3);e.uniform3fv(this.addr,n)}function mg(e,t){let n=ph(t,this.size,4);e.uniform4fv(this.addr,n)}function hg(e,t){let n=ph(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gg(e,t){let n=ph(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _g(e,t){let n=ph(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vg(e,t){e.uniform1iv(this.addr,t)}function yg(e,t){e.uniform2iv(this.addr,t)}function bg(e,t){e.uniform3iv(this.addr,t)}function xg(e,t){e.uniform4iv(this.addr,t)}function Sg(e,t){e.uniform1uiv(this.addr,t)}function Cg(e,t){e.uniform2uiv(this.addr,t)}function wg(e,t){e.uniform3uiv(this.addr,t)}function Tg(e,t){e.uniform4uiv(this.addr,t)}function Eg(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ag(rh):nh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||oh,a[e])}function t_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i),o;mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ag(ih):sh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function n_(e,t,n){let r=this.cache,i=t.length,a=gh(n,i);mh(r,a)||(e.uniform1iv(this.addr,a),hh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ah,a[e])}function r_(e){switch(e){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return hg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return Cg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}var i_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ug(t.type)}},a_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}},o_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},s_=/(\w+)(\])?(\[|\.)?/g;function c_(e,t){e.seq.push(t),e.map[t.id]=t}function l_(e,t,n){let r=e.name,i=r.length;for(s_.lastIndex=0;;){let a=s_.exec(r),o=s_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){c_(n,l===void 0?new i_(s,e,t):new a_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new o_(s),c_(n,e)),n=e}}}var u_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);l_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function d_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var f_=37297,p_=0;function m_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var h_=new W;function g_(e){yn._getMatrix(h_,yn.workingColorSpace,e);let t=`mat3( ${h_.elements.map(e=>e.toFixed(4))} )`;switch(yn.getTransfer(e)){case pt:return[t,`LinearTransferOETF`];case mt:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function __(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+m_(e.getShaderSource(t),r)}return i}var v_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y_=new U;function b_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function x_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function S_(e){return e!==``}function C_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function w_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T_=/^[ \t]*#include +<([\w\d./]+)>/gm;function E_(e){return e.replace(T_,e1)}function e1(e,t){let n=mp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return E_(n)}var t1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n1(e){return e.replace(t1,r1)}function r1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function i1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var a1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},o1={302:`ENVMAP_MODE_REFRACTION`},s1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function c1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return a1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:o1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:s1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(S_).join(`
`),p=b_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(S_).join(`
`)).length>0&&(g+=`
`)):(h=[i1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(S_).join(`
`),g=[i1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:mp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v_[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,mp.colorspace_pars_fragment,function(e,t){let n=g_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(yn.getLuminanceCoefficients(y_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y_.x.toFixed(4)}, ${y_.y.toFixed(4)}, ${y_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(S_).join(`
`)),o=E_(o),o=C_(o,n),o=w_(o,n),s=E_(s),s=C_(s,n),s=w_(s,n),o=n1(o),s=n1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=d_(i,i.VERTEX_SHADER,v),x=d_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=__(i,b,`vertex`),n=__(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new u_(i,m),w=x_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,f_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var l1=0,u1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new d1(e),t.set(e,n)),n}},d1=class{constructor(e){this.id=l1++,this.code=e,this.usedTimes=0}};function f1(e,t,n,r,i,a){let o=new yr,s=new u1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Ep[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:yn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&yn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&yn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Ep[t];n=fd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new c1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function p1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function m1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function h1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function g1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||m1),r.length>1&&r.sort(t||h1),i.length>1&&i.sort(t||h1)}}}function _1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new g1,e.set(t,[i])):n>=r.length?(i=new g1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function v1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function y1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var b1=0;function x1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function S1(e){let t=new v1,n=y1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new cr,o=new cr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(x1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=b1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function C1(e){let t=new S1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function w1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new C1(e),t.set(n,[a])):r>=i.length?(a=new C1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,e0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],t0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],n0=new cr,r0=new U,i0=new U;function a0(e,t,n){let i=new ec,a=new H,s=new H,c=new rr,l=new _d,u=new vd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new hd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:T1,fragmentShader:E1}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new go;y.setAttribute(`position`,new K(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ys(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ar(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new pc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new hp(a.x),p.map.depthTexture=new mc(a.x,m)):(p.map=new ar(a.x,a.y),p.map.depthTexture=new pc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r0.setFromMatrixPosition(d.matrixWorld),e.position.copy(r0),i0.copy(e.position),i0.add(e0[t]),e.up.copy(t0[t]),e.lookAt(i0),e.updateMatrixWorld(),n.makeTranslation(-r0.x,-r0.y,-r0.z),n0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(n0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ar(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o0(e,t){let n=new function(){let t=!1,n=new rr,r=null,i=new rr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=en[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),ne=new rr().fromArray(te),re=new rr().fromArray(P);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s0(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):bt(`canvas`)}function O(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?pt:yn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function M(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function N(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ce(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let pe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},me={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},he={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ge(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&Tt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,pe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,pe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,pe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,me[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,me[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,he[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function _e(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ne),te(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ue(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&se(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ve(r.start,t.width,4),c=ve(n.start,t.width,4);r.start<=o+1&&s===c&&ve(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function be(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=_e(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=yn.getPrimaries(yn.workingColorSpace),n=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=nt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);ge(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=N(t,s);if(t.isDepthTexture)f=M(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&ye(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=up(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=up(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=rt(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=rt(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function xe(e,t,n){if(t.image.length!==6)return;let r=_e(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=yn.getPrimaries(yn.workingColorSpace),o=t.colorSpace===``?null:yn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=nt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=N(t,h),C;if(ge(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=M(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=rt(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,et(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ce(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=M(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);tt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,et(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,et(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function we(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?fe(t.depthTexture,0):de(t.depthTexture,0);let o=i.__webglTexture,s=et(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)tt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)we(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?we(t.__webglFramebuffer[0],e,0):we(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ce(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ce(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(p.maxSamples,e.samples)}function tt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(yn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?be(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=fe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Se(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Te(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re),te(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&tt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=et(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ce(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ge(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Se(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ge(o,r),Se(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ge(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Se(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Se(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Te(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(tt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ee.length=0,Ee.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ee.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ee))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function c0(e,t){return{convert:function(n,r=``){let i,a=yn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`,d0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hd({vertexShader:l0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ys(new id(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f0=class extends tn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new d0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new bf;ee.viewport=new rr;let j=new bf;j.viewport=new rr;let M=[ee,j],N=new Ef,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pi,C[e]=t),t.getHandSpace()};function ne(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ar(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new pc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ar(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=an*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new fp;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new bf,o.layers.enable(n),o.viewport=new rr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new hc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},p0=new cr,m0=new W;m0.set(-1,0,0,0,1,0,0,0,1);function h0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,dd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function g0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v0=null;function y0(){return v0===null&&(v0=new Ss(_0,16,16,k,g),v0.name=`DFG_LUT`,v0.minFilter=o,v0.magFilter=o,v0.wrapS=t,v0.wrapT=t,v0.generateMipmaps=!1,v0.needsUpdate=!0),v0}var b0=class{constructor(e={}){let{canvas:t=xt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=ft;let se=0,ce=0,le=null,ue=-1,de=null,fe=new rr,pe=new rr,me=null,he=new G(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new rr(0,0,_e,ve),Ce=new rr(0,0,_e,ve),we=!1,Te=new ec,Ee=new nc,et=!1,tt=!1,nt=new cr,rt=new U,it=new rr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,L,pt,mt,R,ht,gt,vt,yt,bt,St,wt,Tt,en,tn,nn,rn,an,on,V;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function sn(){lt=new xm(F),lt.init(),an=new c0(F,lt),ut=new om(F,lt,e,an),I=new o0(F,lt),ut.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ie=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new wm(F),L=new p1,pt=new s0(F,lt,I,L,ut,an,dt),mt=new bm(P),R=new pp(F),on=new im(F,R),ht=new Sm(F,R,dt,on),gt=new Em(F,ht,R,on,dt),tn=new Tm(F,ut,pt),wt=new sm(L),vt=new f1(P,mt,lt,ut,on,wt),yt=new h0(P,L),bt=new _1,St=new w1(lt),en=new rm(P,mt,I,gt,x,s),Tt=new a0(P,gt,ut),V=new g0(F,dt,ut,I),nn=new am(F,lt,dt),rn=new Cm(F,lt,dt),dt.programs=vt.programs,P.capabilities=ut,P.extensions=lt,P.properties=L,P.renderLists=bt,P.shadowMap=Tt,P.state=I,P.info=dt}S!==1009&&(te=new th(S,t.width,t.height,o,r,i));let cn=new f0(P,F);this.xr=cn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=C.has(t)}if(e){let e=le.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),te!==null&&te.dispose(),en.dispose(),bt.dispose(),St.dispose(),pt.dispose(),L.dispose(),mt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),V.dispose(),vt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,mn),cn.removeEventListener(`sessionend`,hn),W.stop()};function ln(e){e.preventDefault(),Ct(`WebGLRenderer: Context Lost.`),ne=!0}function un(){Ct(`WebGLRenderer: Context Restored.`),ne=!1;let e=dt.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;sn(),dt.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=R.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?R.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function H(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),et===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),j=St.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),re!==null&&re.updateLights(j.state.lightsArray),tt=this.localClippingEnabled,(et=wt.init(this.clippingPlanes,tt))===!0&&wt.setGlobalState(this.clippingPlanes,t),re!==null&&Tt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];H(o,n,t,e),r.add(o)}else H(i,n,t,e),r.add(i)}}),j=N.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){W.stop()}function hn(){W.start()}let W=new fp;W.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&W.setContext(self),this.setAnimationLoop=function(e){pn=e,cn.setAnimationLoop(e),e===null?W.stop():W.start()},cn.addEventListener(`sessionstart`,mn),cn.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=te!==null&&(le===null||n)&&te.begin(P,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,le),j=St.get(e,N.length),j.init(t),j.state.textureUnits=pt.getTextureUnits(),N.push(j),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,_t,t.reversedDepth),tt=this.localClippingEnabled,et=wt.init(this.clippingPlanes,tt),k=bt.get(e,M.length),k.init(),M.push(k),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,P.sortObjects)}gn(e,t,0,P.sortObjects),k.finish(),re!==null&&re.updateLights(j.state.lightsArray),P.sortObjects===!0&&k.sort(be,xe),(ot=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&en.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&wt.beginShadows();let i=j.state.shadowsArray;if(Tt.render(i,e,t),et===!0&&wt.endShadows(),(r&&te.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);ot&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(k,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),ot&&en.render(e),_n(k,e,t)}le!==null&&ce===0&&(pt.updateMultisampleRenderTarget(le),pt.updateRenderTargetMipmap(le)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),on.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],pt.setTextureUnits(j.state.textureUnits),et===!0&&wt.setGlobalState(P.clippingPlanes,j.state.camera)):j=null,M.pop(),k=M.length>0?M[M.length-1]:null,re!==null&&re.renderEnd()};function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=gt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,it.z,s,t)}}else a.visible&&k.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),et===!0&&wt.setGlobalState(P.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ar(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),u=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(he),(ge=P.getClearAlpha())<1&&P.setClearColor(0xffffff,.5),P.clear(),ot&&en.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),et===!0&&wt.setGlobalState(P.clippingPlanes,r),bn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}P.setRenderTarget(s,u,d),P.setClearColor(he,ge),p!==void 0&&(r.viewport=p),P.toneMapping=f}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=at);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=vt.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wn(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=u_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?P.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:yn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wn(r,t,i,s,h):Cn(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(T=w=C=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,pt),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,pt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=y0()),w){if(E.setValue(F,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}u_.upload(F,Tn(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(u_.upload(F,Tn(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];V.update(n,S),V.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ie),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yn._getDrawingBufferColorSpace(e),t.unpackColorSpace=yn._getUnpackColorSpace()}},J=(e,t,n)=>e<t?t:e>n?n:e,Y=(e,t,n)=>e+(t-e)*n,x0=(e,t,n)=>{let r=J((n-e)/(t-e),0,1);return r*r*(3-2*r)},S0=(e,t,n,r)=>{let i=(e-t)*Math.exp(-n*r);return Math.abs(i)<1e-7?t:t+i},C0=e=>(e=(e+Math.PI)%(Math.PI*2))<0?e+Math.PI:e-Math.PI;function w0(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296};return{next:n,range:(e,t)=>e+(t-e)*n(),chance:e=>n()<e,pick:e=>e[Math.floor(n()*e.length)]}}var T0=(e,t)=>{let n=Math.imul(e,374761393)+Math.imul(t,668265263);return(((n=Math.imul(n^n>>>13,0x4bf19f61))^n>>>16)>>>0)/4294967296};function E0(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return Y(Y(T0(n,r),T0(n+1,r),o),Y(T0(n,r+1),T0(n+1,r+1),o),s)}var ev=[1.05,-1.05,3.15,-3.15,5.25,-5.25],tv=[`Rudolph`,`Comet`,`Dasher`,`Vixen`,`Prancer`,`Cupid`,`Blixem`,`Dancer`],nv=[`gold`,`crimson`,`glacier`,`orange`,`pine`,`ivory`],rv=`ABCDEFGHJKMNPQRSTUVWXYZ23456789`,iv=RegExp(`^[${rv}]{6}$`),av=[{id:`turbo`,slot:`power`,name:`Turbo`,tip:`Three seconds of free boost`,ring:[.1,.5,1]},{id:`snowball`,slot:`power`,name:`Snowball`,tip:`Finds the car ahead`,ring:[.75,.88,1]},{id:`bauble`,slot:`power`,name:`Bauble`,tip:`Drop it. The next car to hit it is out`,ring:[1,.1,.2]},{id:`emp`,slot:`power`,name:`EMP`,tip:`Cuts out every car near you`,ring:[.55,.3,1]},{id:`globe`,slot:`power`,name:`Snow globe`,tip:`Nothing can hurt you for a while`,ring:[.2,1,.6]}],ov=e=>av.find(t=>t.id===e),sv=2.6,cv={faster:32,least:72,sight:190,life:5},lv=class{condition=100;zone=[0,0,0,0];tough=1;hit(e,t){if(t<2.2)return 0;let n=Math.min(34,(t-1.4)*1.35)/this.tough;return this.wear(e,n),n}off=!1;wear(e,t){this.off||(this.condition=J(this.condition-t,0,100),this.zone[e]=J(this.zone[e]+t/38,0,1))}repair(){this.condition=100,this.zone.fill(0)}get severity(){return J((85-this.condition)/85,0,1)}get power(){return 1-.35*this.severity}get pull(){return .03*this.severity*Math.sign(this.zone[2]-this.zone[3]||1)}},uv={1:{time:1.15,keep:.45,hurt:8},2:{time:1.9,keep:.28,hurt:16},3:{time:1.7,keep:.5,hurt:0}};function dv(e,t,n,r){if(r.air=r.roll=r.turn=0,e===1){let e=J(t/uv[1].time,0,1);r.turn=n*Math.PI*4*(1-(1-e)**2),r.air=.35*Math.sin(Math.min(1,e*3)*Math.PI)}else if(e===2){let e=J(t/(uv[2].time*.62),0,1);r.air=7.6*e*(1-e)+(e>=1?.22*Math.max(0,Math.sin(J((t-uv[2].time*.62)/.3,0,1)*Math.PI)):0),r.roll=-n*Math.PI*4*e,r.turn=n*Math.PI*2*x0(0,1,e)}return r}var fv=[`offroad`,`sports`,`muscle`,`rickshaw`,`scooter`],pv=e=>fv.includes(e),mv={offroad:{pull:1,boost:1,tough:1,knock:1,ram:1},sports:{pull:1.3,boost:1.25,tough:.65,knock:1.3,ram:.7},muscle:{pull:1.12,boost:1.35,tough:.85,knock:1.05,ram:.9},rickshaw:{pull:1.06,boost:1.2,tough:.8,knock:.85,ram:.85},scooter:{pull:1.35,boost:1.1,tough:.55,knock:1.4,ram:.6}},hv=[{kind:`offroad`,name:`Moose`,line:`Big and tough. Rams harder.`,hundred:6.4},{kind:`sports`,name:`Blitzen`,line:`Small and quick. Dents easily.`,hundred:4.9},{kind:`muscle`,name:`Thunder`,line:`All engine. The strongest boost.`,hundred:5.7},{kind:`rickshaw`,name:`Jingle`,line:`Three wheels. Shrugs off bumps.`,hundred:6},{kind:`scooter`,name:`Pixie`,line:`First off the line. Takes a knock badly.`,hundred:4.7}],gv=5722,_v=5634,vv=e=>{let t=Math.floor(e/100);return`${Math.floor(t/600)}:${String(Math.floor(t/10)%60).padStart(2,`0`)}.${t%10}`},yv=e=>typeof e==`string`?[...e.normalize(`NFKC`).replace(/[^\p{L}\p{M}\p{N} .'’_-]/gu,``).replace(/\s+/g,` `).trim()].slice(0,14).join(``).trim():``,bv=1.12,xv=[[0,-100,0],[0,50,90],[64,190,90],[44,320,60],[-86,392,48],[-128,520,60],[-30,612,50],[104,640,42],[146,760,52],[52,850,46],[-84,880,40],[-122,1004,54],[-20,1092,52],[92,1130,42],[108,1250,50],[10,1326,50],[-76,1404,44],[-52,1530,50],[58,1600,60],[126,1720,70],[64,1860,90],[-52,1940,80],[-132,2060,70],[-126,2200,60],[-30,2280,44],[96,2310,40],[140,2430,46],[50,2520,44],[-84,2550,40],[-132,2670,54],[-70,2790,90],[-12,2930,140],[44,3070,120],[120,3180,60],[96,3300,48],[-14,3364,48],[-92,3450,46],[-52,3586,50],[22,3648,30],[34,3706,27],[-20,3720,27],[-24,3656,0]],Sv=4720,Cv=3790,wv=e=>[[22,e-34,30],[34,e+24,27],[-20,e+38,27],[-24,e-26,0]],Tv=[[0,-100,0],[0,90,120],[70,260,140],[60,420,120],[-50,560,90],[-110,720,110],[-80,900,150],[30,1040,90],[110,1160,80],[90,1320,110],[-20,1440,80],[-60,1580,120],[-40,1800,200],[40,1960,110],[130,2080,80],[120,2240,90],[10,2360,70],[-90,2460,80],[-100,2640,130],[-30,2800,140],[60,2920,90],[70,3100,140],[0,3260,120],[-100,3360,80],[-120,3520,100],[-40,3680,110],[70,3780,80],[100,3940,110],[40,4100,140],[-50,4240,100],[-60,4420,160],[0,4580,90],...wv(Sv)],Ev=[[0,-100,0],[0,60,90],[-70,190,80],[-60,330,70],[60,410,60],[120,530,60],[60,660,70],[-70,710,45],[-140,820,50],[-90,940,50],[50,960,42],[140,1040,46],[120,1180,60],[10,1250,50],[-100,1310,46],[-130,1440,60],[-60,1570,90],[-20,1720,140],[40,1860,90],[130,1950,60],[110,2090,55],[-10,2130,44],[-120,2190,44],[-130,2320,56],[-30,2410,54],[90,2440,42],[140,2550,48],[60,2650,46],[-70,2690,42],[-130,2800,52],[-70,2920,80],[0,3060,130],[60,3200,90],[10,3330,60],[-90,3400,50],[-120,3520,56],[-40,3630,50],...wv(Cv)],ey=5.4,ty=6.5,ny=2104,ry=()=>({x:0,y:0,z:0,tx:0,tz:1,k:0,grade:0});function iy(e,t){let n=3696*bv,r=.08*(Math.sqrt(t*t+8e3)+t),i=Math.max(0,t-n);return r-24e-5*e*e-i*.21-i*i*.0012}var ay=(e,t)=>.034*(Math.sqrt(t*t+8e3)+t)-14e-5*e*e,oy=class{map=`peak`;n=gv+1;length=gv;x;y;z;tx;tz;k;summit={x:0,y:0,z:0};cells=new Map;line=null;z0=0;constructor(e=`peak`){this.shape(e)}shape(e){this.map=e,this.cells.clear(),this.line=null;let t=e===`peak`?xv:e===`coast`?Tv:Ev,n=e===`peak`?bv:(gv+.5)/this.lay(t,1).cum.at(-1),r=e===`peak`?3682:e===`coast`?Sv:Cv;this.summit.x=5*n,this.summit.z=r*n;let{px:i,pz:a,cum:o}=this.lay(t,n),s=Math.floor(o[o.length-1])+1;if(s!==this.n)throw Error(`The ${e} road is ${s-1} m`);let c=new Float32Array(s),l=new Float32Array(s);for(let e=0,t=0;e<s;e++){for(;t<o.length-2&&o[t+1]<e;)t++;let n=(e-o[t])/(o[t+1]-o[t]||1);c[e]=Y(i[t],i[t+1],n),l[e]=Y(a[t],a[t+1],n)}let u=(e,t)=>{let n=new Float32Array(s);for(let r=0;r<s;r++){let i=Math.min(t,r,s-1-r),a=0;for(let t=-i;t<=i;t++)a+=e[r+t];n[r]=a/(i*2+1)}return n};for(let e=0;e<3;e++)c=u(c,7),l=u(l,7);let d=new Float32Array(s);e===`coast`&&this.follow(c,l,s);for(let e=0;e<s;e++)d[e]=this.raw(c[e],l[e]);for(let e=0;e<3;e++)d=u(d,34);this.x=c,this.y=d,this.z=l,this.tx=new Float32Array(s),this.tz=new Float32Array(s);let f=new Float32Array(s);for(let e=0;e<s;e++){let t=Math.max(0,e-1),n=Math.min(s-1,e+1),r=c[n]-c[t],i=l[n]-l[t],a=Math.hypot(r,i);this.tx[e]=r/a,this.tz[e]=i/a}for(let e=1;e<s-1;e++)f[e]=Math.asin(J(this.tz[e-1]*this.tx[e+1]-this.tx[e-1]*this.tz[e+1],-1,1))/2;f=u(u(f,5),5),this.k=f,this.summit.y=d[s-30];for(let e=0;e<s;e+=2){let t=this.key(Math.floor(c[e]/24),Math.floor(l[e]/24)),n=this.cells.get(t);n?n.push(e):this.cells.set(t,[e])}}lay(e,t){let n=[],r=[],i=e.map(([e,n,r])=>[e*t,n*t,r*t]);i.forEach((e,t)=>{if(t===0||t===i.length-1){n.push(e[0]),r.push(e[1]);return}let a=i[t-1],o=i[t+1],s=a[0]-e[0],c=a[1]-e[1],l=o[0]-e[0],u=o[1]-e[1],d=Math.hypot(s,c),f=Math.hypot(l,u);s/=d,c/=d,l/=f,u/=f;let p=Math.PI-Math.acos(J(s*l+c*u,-1,1));if(p<.001){n.push(e[0]),r.push(e[1]);return}let m=Math.min(e[2]*Math.tan(p/2),d*.49,f*.49),h=m/Math.tan(p/2),g=s+l,_=c+u,v=Math.hypot(g,_),y=h/Math.cos(p/2),b=e[0]+g/v*y,x=e[1]+_/v*y,S=e[0]+s*m-b,C=e[1]+c*m-x,w=-s*u+c*l>0?1:-1,T=Math.max(3,Math.ceil(p*h));for(let e=0;e<=T;e++){let t=w*p*e/T,i=Math.cos(t),a=Math.sin(t);n.push(b+S*i-C*a),r.push(x+S*a+C*i)}});let a=[0];for(let e=1;e<n.length;e++)a.push(a[e-1]+Math.hypot(n[e]-n[e-1],r[e]-r[e-1]));return{px:n,pz:r,cum:a}}key(e,t){return(e+512)*4096+t+512}follow(e,t,n){this.z0=t[0];let r=Math.ceil((this.summit.z-this.z0)/4)+1,i=this.line=new Float32Array(r);for(let a=0,o=0;o<r;o++){let r=this.z0+o*4;for(;a<n-1&&t[a]<r;)a++;i[o]=e[a]}for(let e=0;e<2;e++)for(let e=3;e<r-3;e++)i[e]=(i[e-3]+i[e-1]+i[e]+i[e+1]+i[e+3])/5}inland(e,t){let n=this.line,r=J((t-this.z0)/4,0,n.length-1.01),i=Math.floor(r),a=n[i],o=n[i+1];return(e-Y(a,o,r-i))/Math.hypot(1,(o-a)/4)}shore(e){return 45+13*Math.sin(e/171)+9*Math.sin(e/73+2)}raw(e,t){if(this.map===`peak`)return iy(e,t);if(this.map===`maple`)return ay(e,t);let n=this.inland(e,t),r=9.5+3.6*Math.sin(t/290+.6)+2.4*Math.sin(t/131+1),i=this.shore(t),a;if(n>0)a=r+3*x0(9,26,n)+34*x0(24,125,n);else{let e=-n;a=e<i?Y(r,1.5,x0(9,i-8,e)):Y(1.5,-1.4,(e-i)/20),a=Math.max(-7,e>i+20?-1.4-(e-i-20)*.07:a)}return a+=30*x0(-100,-200,t)*x0(-40,10,n),Y(a,-7,x0(34,100,t-this.summit.z))}altitude(e){return Math.round(ny+e*3.1)}at(e,t,n){e=J(e,0,this.length-.001);let r=Math.floor(e),i=r+1,a=e-r,o=Y(this.tx[r],this.tx[i],a),s=Y(this.tz[r],this.tz[i],a),c=Math.hypot(o,s);return o/=c,s/=c,n.tx=o,n.tz=s,n.k=Y(this.k[r],this.k[i],a),n.grade=this.y[i]-this.y[r],n.x=Y(this.x[r],this.x[i],a)+s*t,n.z=Y(this.z[r],this.z[i],a)-o*t,n.y=Y(this.y[r],this.y[i],a),n}nearest(e,t){let n=Math.floor(e/24),r=Math.floor(t/24),i=-1,a=1/0;for(let o=0;o<=3&&!(i>=0&&a<((o-1)*24)**2);o++)for(let s=-o;s<=o;s++)for(let c=-o;c<=o;c++){if(Math.max(Math.abs(s),Math.abs(c))!==o)continue;let l=this.cells.get(this.key(n+s,r+c));if(l)for(let n of l){let r=this.x[n]-e,o=this.z[n]-t,s=r*r+o*o;s<a&&(a=s,i=n)}}return i<0?null:[i,Math.sqrt(a)]}height(e,t,n=this.nearest(e,t)){let r=n?n[1]:90,i=1-Math.abs(E0(e*.011+7,t*.011)*2-1),a=E0(e*.035,t*.035+9),o=this.map===`coast`?x0(10,60,this.inland(e,t))*x0(60,10,t-this.summit.z)*.7:this.map===`maple`?.8:1,s=this.raw(e,t)+(i*i*30+a*9-9)*x0(16,80,r)*o;n&&(s=Y(this.y[n[0]],s,x0(9,36,r)));let c=Math.hypot(e-this.summit.x,t-this.summit.z);return Y(this.summit.y,s,x0(30,62,c))}},sy={top:55.55,accel:5.5,accelTop:1.4,boostAccel:10,coast:1.8,brake:17,handbrake:7,curvature:.052,wheelIn:4.2,wheelOut:6.5,yawMax:.95,follow:.62,followFast:.94,followFrom:12.5,followTo:41.8,align:.75,lane:.05,grip:22,boostGrip:24,driftGrip:27,slide:.66,slideIn:4.2,slideOut:3.2,slideFrom:8,half:.95,bump:.5,bleed:3,most:.45,brush:1.5,rail:8,lean:1.4,press:.4,drag:14},cy={steer:0,faster:!1,slower:!1},ly=class{route;x=0;y=0;z=0;yaw=0;speed=0;s=0;d=0;yawRate=0;wheel=0;pitch=0;accel=0;braking=!1;scrape=0;auto=!1;hold=!0;bay=0;damage=new lv;tune=mv.offroad;out=0;outAge=0;outSide=1;outFrom=0;safe=0;globe=0;stand=0;pose={air:0,roll:0,turn:0};push=0;kick=0;impact=0;boosting=!1;slip=0;onRail=!1;shed=0;leant=0;steer=0;p=ry();q=ry();constructor(e){this.route=e}place(e,t){let n=this.route.at(e,t,this.p);this.s=e,this.d=t,this.x=n.x,this.y=n.y,this.z=n.z,this.yaw=Math.atan2(n.tx,n.tz),this.pitch=Math.atan(n.grade),this.speed=this.yawRate=this.steer=this.wheel=this.accel=this.scrape=0,this.hold=!0,this.auto=!1,this.braking=!1,this.push=this.kick=this.impact=this.slip=this.shed=this.leant=0,this.onRail=this.boosting=!1,this.out=0,this.safe=this.globe=0,this.damage.repair()}set kind(e){this.tune=mv[e],this.damage.tough=this.tune.tough}get ram(){return this.tune.ram}get air(){return this.pose.air}get roll(){return this.pose.roll}get turn(){return this.pose.turn+this.stand}get shell(){return this.out===3?2:+(this.globe>0)}get thrown(){return this.outSide}strike(e,t=1){if(!e||this.out||this.safe>0||this.auto||this.hold)return!1;let n=uv[e];return this.out=e,this.outAge=0,this.outSide=t,this.outFrom=this.speed,this.boosting=!1,this.slip=this.shed=0,n.hurt&&this.damage.wear(1,n.hurt/this.damage.tough),!0}get course(){return this.yaw-this.slip}get drifting(){return Math.abs(this.slip)>.14&&this.speed>5}lose(e){e*=this.tune.knock,this.shed=Math.max(this.shed,Math.min(this.shed+e,this.speed*sy.most))}update(e,t){this.safe=Math.max(0,this.safe-t),this.globe=Math.max(0,this.globe-t),this.damage.off=this.globe>0,this.out&&(this.outAge+=t,this.outAge>uv[this.out].time&&(this.out=0,this.safe=sv)),dv(this.out,this.outAge,this.outSide,this.pose),this.out&&(e=cy);let{route:n}=this,r=sy,i=this.tune,a=n.length-this.s,o=this.speed,s=r.top*(this.boosting?1:this.damage.power),c=!!e.handbrake&&!this.auto&&!this.hold,l=c&&this.speed>r.slideFrom&&Math.abs(this.steer)>.12,u=-r.coast;if(this.hold?u=-30:this.auto?u=J((Math.min(10,Math.sqrt(Math.max(0,a-6)*3))-this.speed)*3,-30,4):this.out?u=this.out===3?-7:(this.outFrom*uv[this.out].keep-this.speed)*3:e.slower&&!this.boosting?u=-r.brake:this.boosting?u=r.boostAccel*i.boost:e.faster?u=Y(r.accel,r.accelTop,J(this.speed/r.top,0,1))*i.pull:e.cruise&&(u=J((e.cruise/3.6-this.speed)*3,e.glide?-r.coast*1.6:-r.brake*.5,Y(r.accel,r.accelTop,J(this.speed/r.top,0,1)))),c&&(u=Math.min(u,4)-(l?r.handbrake*.55:r.handbrake*1.6)),this.speed>s&&u>-6&&(u=-6),this.speed=Math.max(0,u>0?Math.min(Math.max(s,this.speed),this.speed+u*t):this.speed+u*t),this.shed){let e=this.shed*(1-Math.exp(-r.bleed*t));this.shed=this.shed>.02?this.shed-e:0,this.speed=Math.max(0,this.speed-e)}this.accel=S0(this.accel,(this.speed-o)/t,8,t),this.braking=this.hold||e.slower||(this.auto||!!e.cruise)&&u<-3;let d=J(e.steer+(this.hold||this.speed<3?0:this.damage.pull),-1,1);if(this.auto){let e=n.at(this.s+5+this.speed*.6,this.bay,this.q);d=J(C0(Math.atan2(e.x-this.x,e.z-this.z)-this.yaw)*2.6,-1,1)}this.steer=S0(this.steer,d,Math.abs(d)>Math.abs(this.steer)?r.wheelIn:r.wheelOut,t);let f=n.at(this.s,0,this.p),p=Math.atan2(f.tx,f.tz),m=this.speed,h=this.slip;this.slip=S0(this.slip,l?this.steer*r.slide:0,l?r.slideIn:r.slideOut,t),Math.abs(this.slip)<1e-4&&(this.slip=0);let g=this.slip/r.slide*Math.min(1.35,r.driftGrip/Math.max(m,1)),_=Math.min(1,Math.abs(this.slip)/(r.slide*.8)),v=J((m-r.followFrom)/(r.followTo-r.followFrom),0,1),y=1-Math.min(1,Math.abs(this.steer)*1.3),b=Y(this.boosting?r.boostGrip:r.grip,r.driftGrip,_),x=Math.min(1,b/Math.max(.01,Math.abs(f.k)*m*m))**2,S=J(this.steer*r.curvature*m,-r.yawMax,r.yawMax),C=this.auto?0:f.k*m*x*Y(r.follow,r.followFast,v)+(C0(p-this.course)*r.align-this.d*r.lane*.4)*y*x*Math.min(1,m/6),w=Y(S,g,_)+C;this.speed=Math.max(0,this.speed-Math.abs(this.slip)*5*t),this.kick=S0(this.kick,0,4.5,t),this.push=S0(this.push,0,3.2,t),this.yawRate=S0(this.yawRate,w,11,t);let T=C0(h===0?this.yaw:this.yaw-h)+(this.yawRate+this.kick)*t,E=J(C0(T-p),-1.3,1.3);T=p+E,this.yaw=C0(T+this.slip),this.wheel=S0(this.wheel,J(this.yawRate/Math.max(m,3)*5+(m<2?this.steer*.3:0)-this.slip*.75,-.55,.55),14,t),this.x+=Math.sin(T)*m*t,this.z+=Math.cos(T)*m*t,this.push&&this.slide(this.push*t),this.locate();let D=ty-r.half-.12,O=0;if(Math.abs(this.d)>D){let e=Math.sign(this.d),i=C0(this.course-Math.atan2(this.p.tx,this.p.tz))*e;this.d=e*D,n.at(this.s,this.d,this.p),this.x=this.p.x,this.z=this.p.z;let a=Math.max(0,Math.sin(Math.max(0,i))*m)+Math.max(0,this.push*e);if(!this.onRail&&a>1&&(this.damage.hit(e>0?2:3,a),this.impact=Math.max(this.impact,a),this.lose(a*r.bump)),this.onRail=!0,this.push*e>0&&(this.push*=-.3),this.damage.wear(e>0?2:3,1.6*t*J(m/15,0,1)*(i>.004)),i>0&&(O=J(i*3,.15,1),this.yaw=C0(this.yaw-e*i*(1-Math.exp(-t*12))),i>.0015&&m>11)){this.leant=Math.min(r.lean,this.leant+t);let e=this.leant/r.lean;this.speed-=Math.min(r.drag,Y(r.brush,r.rail,e*e)+r.press*Math.max(0,Math.abs(f.k)*m*m-r.grip)*Math.min(1,e*3))*t}}else this.leant=Math.max(0,this.leant-t*.6),Math.abs(this.d)<D-.25&&(this.onRail=!1);this.scrape=S0(this.scrape,O,O>this.scrape?40:9,t),this.y=this.p.y,this.pitch=Math.atan(this.p.grade)*Math.cos(E+this.slip)}slide(e){let t=this.route.at(this.s,0,this.p),n=J(this.d+e,sy.half+.12-ty,ty-sy.half-.12)-this.d;this.d+=n,this.x+=t.tz*n,this.z-=t.tx*n}locate(){let e=this.p,t=this.s;for(let n=0;n<3;n++)this.route.at(t,0,e),t=J(t+((this.x-e.x)*e.tx+(this.z-e.z)*e.tz)/Math.max(.3,1-this.d*e.k),0,this.route.length);this.route.at(t,0,e),this.s=t,this.d=(this.x-e.x)*e.tz-(this.z-e.z)*e.tx}},X={uTime:{value:0},uHorizon:{value:new G},uZenith:{value:new G},uGlow:{value:new G},uAmbient:{value:new G},uMoon:{value:new G},uMoonDir:{value:new U(-.45,.55,-.7).normalize()},uDusk:{value:new U(-.8,0,.6).normalize()},uCar:{value:new U},uCarDir:{value:new U(0,0,1)},uHead:{value:1},uBrake:{value:0},uNos:{value:0},uFog:{value:1/165},uLines:{value:.5},uNight:{value:0},uSnow:{value:1},uDust:{value:new G(.8,.86,1)}},uy=`
uniform float uTime, uHead, uBrake, uNos, uFog, uLines, uNight, uSnow;
uniform vec3 uHorizon, uZenith, uGlow, uAmbient, uMoon, uMoonDir, uDusk, uCar, uCarDir, uDust;
`,dy=`
${uy}
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=p-i; f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }

vec3 skyColor(vec3 d){
  float h = max(d.y, 0.);
  vec3 c = mix(uHorizon, uZenith, 1.-exp(-h*3.6));
  float g = .5+.5*dot(normalize(d.xz+1e-4), uDusk.xz);
  return c + uGlow*(g*g*g)*exp(-h*7.);
}
/** Headlights and tail lamps, worked out per pixel instead of as scene lights. */
vec3 carLight(vec3 p, vec3 n){
  vec3 L = p-uCar; float f = dot(L.xz,uCarDir.xz), s = dot(L.xz, vec2(uCarDir.z,-uCarDir.x));
  float q = s/(abs(f)+2.2);
  float a = abs(q)-.13, beam = (exp(-a*a*42.)+.10*exp(-q*q*4.))*smoothstep(1.9,6.,f)/(1.+f*f*.0016);
  vec3 dir = normalize(uCar+vec3(0,.7,0)-p);
  float face = .35+.65*max(dot(n,dir),0.);
  vec3 c = vec3(1.,.83,.6)*beam*face*uHead*2.9;
  float r = length(vec2(s*.75, f+3.4));
  return c + vec3(.95,.03,.09)*exp(-r*r*.13)*(.07+uBrake*.2) + vec3(.04,.26,1.)*exp(-r*r*.10)*uNos*.9;
}
vec3 lightOn(vec3 n){
  float m = dot(n,uMoonDir);
  return uAmbient*(.62+.38*n.y) + uMoon*max(m*.8+.2,0.);
}
vec3 fogged(vec3 c, vec3 p){
  vec3 v = p-cameraPosition; float d = length(v)*uFog;
  vec3 dir = v/length(v); dir.y = abs(dir.y)*.5;
  return mix(skyColor(dir), c, exp(-d*d));
}
/** Filmic curve, sRGB, and a little dither so the dusk gradient never bands. */
vec4 finish(vec3 c){
  c = max(c,0.); c = c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);
  c = pow(c, vec3(1./2.2));
  return vec4(c + (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255., 1.);
}
/** Survey lines, as on a map: every 4 m, heavier every 20. */
vec3 contour(vec3 c, float y, float dist){
  float e = y*.25, w = fwidth(e)*1.1;
  float l = smoothstep(w,0.,abs(fract(e+.5)-.5));
  float e5 = e*.2, w5 = fwidth(e5)*1.9;
  l = max(l*.45, smoothstep(w5,0.,abs(fract(e5+.5)-.5)));
  return c + vec3(.62,.64,.86)*l*uLines*smoothstep(14.,60.,dist)*(1.-smoothstep(.12,.5,w));
}
`,Z={warm:new G(1,.62,.28),ivory:new G(1,.88,.7),crimson:new G(1,.03,.16),ice:new G(.3,.5,1),gold:new G(1,.42,.05),green:new G(.08,.8,.25)},fy=[[Z.warm,Z.ivory],[Z.crimson,Z.ivory],[Z.crimson,Z.gold,Z.green,Z.ice],[Z.ice,Z.ivory],[Z.warm,Z.crimson]],py=[[.5,.235,.12],[.68,.195,.33],[.85,.145,.54],[1,.09,.74]];function my(e,t){let n=[],r=[],i=[];t.forEach(([t,a,o],s)=>{let c=t=>{let n=(t+s*.5)/e*Math.PI*2,r=t%2?.74:1.08;return[Math.cos(n)*a*r,o+(t%2?.035:-.01),Math.sin(n)*a*r]};for(let a=0;a<e;a++){let e=c(a),o=c(a+1);for(let[a,s]of[[[0,t,0],0],[o,1],[e,1]]){n.push(...a);let t=s?a[0]:(e[0]+o[0])/2,c=s?a[2]:(e[2]+o[2])/2,l=Math.hypot(t,c)||1;r.push(t/l*.86,.5,c/l*.86),i.push(s)}}});let a=new go;return a.setAttribute(`position`,new K(new Float32Array(n),3)),a.setAttribute(`normal`,new K(new Float32Array(r),3)),a.setAttribute(`aRim`,new K(new Float32Array(i),1)),a}var hy=new hd({uniforms:X,side:2,vertexShader:`${uy}
  attribute vec4 aTree, aGlow; attribute float aRim; varying vec3 vP, vN, vG; varying float vR, vS;
  void main(){
    float a = aGlow.w*25., c = cos(a), s = sin(a); mat2 R = mat2(c,s,-s,c);
    vec3 p = position; p.xz = R*p.xz; p *= aTree.w; p.x += sin(uTime*.8+a*3.)*position.y*position.y*.05;
    vN = normal; vN.xz = R*vN.xz; vP = p+aTree.xyz; vG = aGlow.rgb*aGlow.rgb*4.; vR = aRim; vS = position.y;
    gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.);
  }`,fragmentShader:`${dy}
varying vec3 vP, vN, vG; varying float vR, vS;
  void main(){
    vec3 n = normalize(vN); float in_ = gl_FrontFacing ? 1. : .25;
    float e = vnoise(vec2(vP.x+vP.z,vP.y)*3.1), s = smoothstep(.12,-.12, vR-.62-(e-.5)*.9)*in_;
    vec3 a = mix(vec3(.020,.045,.050)*(.7+e*.6), vec3(.74,.81,.97), s);
    vec3 c = a*(lightOn(n)*(.55+.45*vS) + carLight(vP,n) + vG*(.45+.55*in_));
    gl_FragColor = finish(fogged(c,vP));
  }`}),gy=e=>{let t=0;for(let[n,r,i]of py)e<=n&&e>=i&&(t=Math.max(t,r*(n-e)/(n-i)));return t},_y=e=>Math.max(0,.262*(1-e)**.92);function vy(e,t,n,r,i,a,o,s,c,l=gy){for(let u=0;u<a;u++){let d=u/a,f=.13+.84*(1-Math.sqrt(1-d*.985)),p=u*2.39996*.23*(1+c*.1)+c*9,m=l(f);e.add(t+Math.cos(p)*(m*.95+.012)*i,n+f*i,r+Math.sin(p)*(m*.95+.012)*i,o[u%o.length],s,1)}}function yy(e,t,n){let r=w0(2027),i=[],a=[],o=ry(),s=e.summit,c=(e,t)=>a.some(n=>Math.abs(n.x-e)<5&&Math.abs(n.z-t)<5);for(let t=18,i=1;t<e.length-70;t+=r.range(17,31),i=r.chance(.75)?-i:i){e.at(t,i*r.range(10.4,13.5),o);let c=e.nearest(o.x,o.z);if(c[1]<9.6||n(o.x,o.z)||Math.hypot(o.x-s.x,o.z-s.z)<34)continue;let l=r.range(6,9.5),u=fy[Math.floor(r.next()*fy.length)],d=e.height(o.x,o.z,c)-.4;a.push({x:o.x,y:d,z:o.z,h:l,theme:u,s:t})}for(let t of[.2,.9,1.7,2.5,3.6,4.5,5.4]){let n=s.x+Math.cos(t)*41,i=s.z+Math.sin(t)*41,o=e.nearest(n,i);o[1]>9.6&&a.push({x:n,y:e.height(n,i,o)-.4,z:i,h:r.range(7,10),theme:fy[a.length%5],s:e.length})}for(let e of a){let n=e.theme.reduce((e,t)=>e.add(t),new G(0,0,0)).multiplyScalar(.95/e.theme.length);t.add({x:e.x,y:e.y+2,z:e.z,r:n.r,g:n.g,b:n.b,reach:15}),i.push([e.x,e.y,e.z,e.h])}let l=6.6;for(let t=-330;t<s.z+190;t+=l)for(let a=-300;a<300;a+=l){let o=a+r.range(-2.7,2.7),l=t+r.range(-2.7,2.7),u=r.next(),d=r.next(),f=e.nearest(o,l);!f||f[1]<10.5||f[1]>92||n(o,l)||Math.hypot(o-s.x,l-s.z)<31||E0(o*.017+3,l*.017)+(f[1]<26?.12:0)<.3+Math.min(.2,Math.max(0,e.raw(o,l))/1500)||u>1.05-f[1]/150||c(o,l)||i.push([o,e.height(o,l,f)-.5,l,4.2+d*d*9+(f[1]>40?2:0)])}return{trees:i,lit:a}}function by(e,t){let n=new di,r=[],i=my(10,py),a=my(5,[[.62,.225,.1],[1,.15,.45]]),o=[0,0,0],s=new Map;for(let t of e.trees){let e=`${Math.floor(t[0]/112)},${Math.floor(t[2]/112)}`,n=s.get(e);n?n.push(t):s.set(e,[t])}for(let e of s.values()){let s=new Float32Array(e.length*4),c=new Uint8Array(e.length*4),l=new U(1e9,1e9,1e9),u=new U(-1e9,-1e9,-1e9),d=new U;e.forEach((e,n)=>{s.set(e,n*4),t.sample(e[0],e[1]+2,e[2],o),c.set([...o.map(e=>Math.min(255,Math.round(Math.sqrt(e/4)*255))),Math.floor(E0(e[0]*9,e[2]*9)*255)],n*4),l.min(d.set(e[0]-3,e[1],e[2]-3)),u.max(d.set(e[0]+3,e[1]+e[3],e[2]+3))});let f=new Cs(s,4),p=new Cs(c,4,!0),m=l.clone().add(u).multiplyScalar(.5),h=m.distanceTo(u),g=t=>{let r=new Sf;for(let e of[`position`,`normal`,`aRim`])r.setAttribute(e,t.attributes[e]);r.setAttribute(`aTree`,f),r.setAttribute(`aGlow`,p),r.instanceCount=e.length,r.boundingSphere=new ao(m,h);let i=new ys(r,hy);return i.matrixAutoUpdate=!1,n.add(i),i};r.push({center:m,radius:h,near:g(i),far:g(a)})}return{group:n,cells:r}}var xy=class{p=[];n=[];c=[];e=[];get empty(){return!this.p.length}add(e,t,n=0,r){let i=e.index?e.toNonIndexed():e;r&&i.applyMatrix4(r);let a=i.attributes.position,o=i.attributes.normal,s=new G(t);for(let e=0;e<a.count;e++)this.p.push(a.getX(e),a.getY(e),a.getZ(e)),this.n.push(o.getX(e),o.getY(e),o.getZ(e)),this.c.push(s.r,s.g,s.b),this.e.push(n);return this}quad(e,t,n,r,i,a,o=0){for(let s of[e,t,n,e,n,r])this.p.push(s[0],s[1],s[2]),this.n.push(a[0],a[1],a[2]),this.c.push(i.r,i.g,i.b),this.e.push(o)}build(){let e=new go,t=(e,t)=>new K(new Float32Array(e),t);e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`aColor`,t(this.c,3)),e.setAttribute(`aEmit`,t(this.e,1));let n=new ys(e,Sy);return n.matrixAutoUpdate=!1,e.computeBoundingSphere(),n}},Sy=new hd({uniforms:X,side:2,vertexShader:`attribute vec3 aColor; attribute float aEmit; varying vec3 vP, vN, vC; varying float vE; void main(){ vP = position; vN = normal; vC = aColor; vE = aEmit; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${dy}
varying vec3 vP, vN, vC; varying float vE;
  void main(){ vec3 n = normalize(vN); if (dot(n,cameraPosition-vP) < 0.) n = -n; gl_FragColor = finish(fogged(vC*(lightOn(n)+carLight(vP,n)+vE), vP)); }`}),Cy=class{p=[];c=[];k=[];add(e,t,n,r,i=1,a=1){this.p.push(e,t,n),this.c.push(r.r,r.g,r.b),this.k.push(i,a,this.p.length*.618%1)}build(e){let t=new go;t.setAttribute(`position`,new K(new Float32Array(this.p),3)),t.setAttribute(`aColor`,new K(new Float32Array(this.c),3)),t.setAttribute(`aKind`,new K(new Float32Array(this.k),3));let n=new cc(t,e?Ty(e):Ey);return n.renderOrder=8,t.computeBoundingSphere(),n}},wy={value:800},Ty=e=>new hd({uniforms:{...X,uBrake:e,uScale:wy},transparent:!0,depthWrite:!1,blending:2,vertexShader:`${uy}
  uniform float uScale; attribute vec3 aColor, aKind; varying vec3 vC; varying float vS;
  void main(){
    vec4 v = viewMatrix*modelMatrix*vec4(position,1.); float d = -v.z, k = aKind.y;
    float tw = k == 1. ? .62+.38*sin(uTime*(1.1+aKind.z*1.8)+aKind.z*50.) : k == 2. ? .35+uBrake*.9 : k == 3. ? uHead : 1.;
    float px = aKind.x*uScale*.46/max(d,.5), show = max(px, 3.2);
    // Far bulbs stay a few pixels wide and dim instead of flickering.
    float f = d*uFog*.8; vC = aColor*tw*exp(-f*f)*min(1., px*px/(show*show)*1.6+.12)*smoothstep(.6,2.2,d);
    vS = show; gl_PointSize = min(show, 180.); gl_Position = projectionMatrix*v;
  }`,fragmentShader:`varying vec3 vC; varying float vS;
  void main(){ float r = length(gl_PointCoord-.5)*2.; if (r > 1.) discard; float e = 1.-r; float core = smoothstep(.30,.12,r); gl_FragColor = vec4(vC*(e*e*e*.55)+(vC*.6+.4*max(vC.r,max(vC.g,vC.b)))*core, 1.); }`}),Ey=Ty(X.uBrake),e2=class{canvas=document.createElement(`canvas`);ctx;p=[];uv=[];n=[];row=0;static ROWS=8;constructor(){this.canvas.width=512,this.canvas.height=1024,this.ctx=this.canvas.getContext(`2d`),this.ctx.fillStyle=`#060608`,this.ctx.fillRect(0,0,512,1024)}add(e,t,n,r){let i=this.row++*128,a=this.ctx;a.save(),a.translate(0,i),r(a),a.restore();let o=n.elements,s=[o[8],o[9],o[10]],c=1-i/1024,l=1-(i+128)/1024;for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let i=n*e/2,a=r*t/2;this.p.push(o[0]*i+o[4]*a+o[12],o[1]*i+o[5]*a+o[13],o[2]*i+o[6]*a+o[14]),this.n.push(...s),this.uv.push(n<0?0:1,r<0?l:c)}}build(){let e=new go;e.setAttribute(`position`,new K(new Float32Array(this.p),3)),e.setAttribute(`normal`,new K(new Float32Array(this.n),3)),e.setAttribute(`uv`,new K(new Float32Array(this.uv),2));let t=new fc(this.canvas);t.anisotropy=4;let n=new ys(e,new hd({uniforms:{...X,uMap:{value:t}},vertexShader:`varying vec3 vP, vN; varying vec2 vU; void main(){ vP = position; vN = normal; vU = uv; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${dy}
uniform sampler2D uMap; varying vec3 vP, vN; varying vec2 vU; void main(){ vec3 c = pow(texture2D(uMap,vU).rgb,vec3(2.2)); gl_FragColor = finish(fogged(c*(lightOn(vN)+carLight(vP,vN)+.95),vP)); }`}));return n.frustumCulled=!1,n.matrixAutoUpdate=!1,n}},t2={paint:`black`,roof:`tree`,horn:`beep`},n2=(e,t=t2.paint)=>({...t2,paint:t,roof:e===`offroad`||e===`sports`?t2.roof:`bare`}),r2=[{id:`black`,slot:`paint`,name:`Black`,colour:[.011,.011,.015]},{id:`crimson`,slot:`paint`,name:`Crimson`,colour:[.3,.006,.035]},{id:`pine`,slot:`paint`,name:`Pine`,colour:[.01,.075,.045]},{id:`glacier`,slot:`paint`,name:`Glacier`,colour:[.1,.26,.42]},{id:`ivory`,slot:`paint`,name:`Ivory`,colour:[.72,.68,.6]},{id:`orange`,slot:`paint`,name:`Orange`,colour:[.8,.15,.018]},{id:`gold`,slot:`paint`,name:`Gold`,rare:!0,colour:[.72,.36,.05]},{id:`aurora`,slot:`paint`,name:`Aurora`,rare:!0,colour:[.05,.2,.2],shift:!0},{id:`tree`,slot:`roof`,name:`Christmas tree`},{id:`snowman`,slot:`roof`,name:`Snowman`},{id:`sled`,slot:`roof`,name:`Sled`},{id:`duck`,slot:`roof`,name:`Rubber duck`},{id:`star`,slot:`roof`,name:`Summit star`,rare:!0},{id:`bare`,slot:`roof`,name:`Nothing`},{id:`beep`,slot:`horn`,name:`Beep`},{id:`bells`,slot:`horn`,name:`Sleigh bells`},{id:`carol`,slot:`horn`,name:`Deck the halls`},{id:`goat`,slot:`horn`,name:`Mountain goat`,rare:!0}],i2=e=>r2.find(t=>t.id===e)??r2[0],a2=r2.filter(e=>e.id!==t2.paint&&e.id!==t2.horn&&e.id!==`bare`),o2=a2.filter(e=>!e.rare),s2=a2.filter(e=>e.rare),c2=26;function l2(e,t,n,r=X.uNos){let i=[],a=[];for(let r of[1,-1])for(let o=0;o<c2;o++)i.push(r*e,t,n),a.push(o/25,r);let o=new go,s=(e,t)=>new K(new Float32Array(e),t);o.setAttribute(`position`,s(i,3)),o.setAttribute(`aAt`,s(a,2));let c=new cc(o,new hd({uniforms:{uTime:X.uTime,uNos:r,uScale:wy},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime, uNos, uScale; attribute vec2 aAt; varying vec3 vC;
    void main(){
      float t = aAt.x, n = sin(uTime*71.+aAt.y*2.)*.5+sin(uTime*113.+aAt.y)*.5, len = (2.1+.35*n)*uNos;
      vec3 p = position; p.z -= t*len; p.x += aAt.y*t*.16+sin(uTime*60.-t*9.+aAt.y)*.05*t; p.y += sin(uTime*52.-t*8.+aAt.y*3.)*.04*t+t*t*.12;
      vec4 v = modelViewMatrix*vec4(p,1.); float size = mix(.30,.62,smoothstep(0.,.3,t))*(1.-t*t*.75)*(.5+.5*uNos);
      // White hot at the pipe, then blue, then violet where it thins out.
      vC = mix(mix(vec3(.55,.85,1.),vec3(.05,.34,1.),smoothstep(0.,.22,t)),vec3(.16,.10,.9),smoothstep(.45,1.,t))*(1.-t)*uNos*(.62+.1*n);
      gl_PointSize = min(uScale*size/max(-v.z,.5),220.); gl_Position = projectionMatrix*v; }`,fragmentShader:`varying vec3 vC; void main(){ float r = length(gl_PointCoord-.5)*2.; if (r > 1.) discard; float e = 1.-r; gl_FragColor = vec4(vC*(e*e*.8+pow(e,6.)*.6),1.); }`}));return c.frustumCulled=!1,c.renderOrder=9,c.visible=!1,c}var u2=[[.011,.011,.015,1],[.012,.012,.015,.12],[.006,.008,.014,1.3],[1,1,1,1],[.6,.01,.04,.3],[.42,.43,.46,1.6],[.01,.01,.012,.05],[.1,.05,.025,.1],[.022,.085,.055,.02],[.5,.012,.055,.25],[.72,.68,.6,.1],[.8,.86,1,.05],[.5,.47,.42,.8],[.011,.011,.015,1],[.03,.026,.044,.05],[.85,.3,.04,.3],[.85,.46,.03,.9],[.2,.5,.8,.3],[1,1,1,.3],[.74,.73,.7,.9],[.86,.43,.012,.35],[.23,.195,.155,.15],[.5,.25,.15,.08],[.03,.055,.13,.04],[.52,.012,.045,.08],[.33,.24,.11,.04],[.36,.055,.012,.12]];function d2(){let e={value:0},t={value:0},n=new ys(new ad(1,28,18),new hd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:X.uTime,uMode:e,uSize:t},vertexShader:`uniform float uSize; varying vec3 vN, vV, vL; void main(){ vL = position; vec3 p = position*vec3(1.75,1.5,2.75)*uSize; vN = normalize(mat3(modelViewMatrix)*(position/vec3(1.75,1.5,2.75))); vec4 v = modelViewMatrix*vec4(p+vec3(0.,.75,0.),1.); vV = normalize(v.xyz); gl_Position = projectionMatrix*v; }`,fragmentShader:`uniform float uTime, uMode, uSize; varying vec3 vN, vV, vL; float h(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
    void main(){ float f = 1.-abs(dot(normalize(vN),vV)), e = f*f*f; vec2 q = vec2(atan(vL.x,vL.z)*5., vL.y*7.);
      if (uMode < 1.5) { q.y += uTime*1.6; vec2 c = floor(q); float r = h(c), d = length(fract(q)-.5-(vec2(r,h(c+7.))-.5)*.6); float shine = smoothstep(.93,1.,dot(normalize(vN),normalize(vec3(-.45,.7,.55)))); gl_FragColor = vec4(vec3(.45,1.,.85)*(e*.85+.05)+vec3(.9,1.,1.)*(step(.55,r)*smoothstep(.16,.05,d)*.5+shine*.7), 1.); }
      else { float t = floor(uTime*18.), b = abs(vL.y-.5*sin(q.x*1.3+t*2.1)*h(vec2(t,1.))-.35*sin(q.x*3.1-t*1.7)); gl_FragColor = vec4(vec3(.5,.35,1.)*(e*.6)+vec3(.8,.75,1.)*smoothstep(.05,0.,b), 1.); } gl_FragColor.rgb *= uSize; }`}));return n.frustumCulled=!1,n.renderOrder=8,n.visible=!1,{mesh:n,mode:e,size:t}}function f2(e,t,n=.45){let r=[],i=[],a=[],o=(e,o,s=0,c=0,l=0)=>{e.translate(s,t+c,l-n);let u=e.index?e.toNonIndexed():e,d=u.attributes.position,f=u.attributes.normal;for(let e=0;e<d.count;e++)r.push(d.getX(e),d.getY(e),d.getZ(e)),i.push(f.getX(e),f.getY(e),f.getZ(e)),a.push(o)},s=(e,t=1,n=1,r=1)=>{let i=new ad(e,18,12);return i.scale(t,n,r),i};if(e===`snowman`){o(s(.3,1,.9,1),11,0,.25),o(s(.21),11,0,.63),o(s(.15),11,0,.92);let e=new vc(.035,.2,7);e.rotateX(-Math.PI/2),o(e,15,0,.92,-.22);for(let e of[1,-1]){o(s(.02),1,e*.055,.97,-.135);let t=new _c(.012,.016,.36,5);t.rotateZ(e*1.05),o(t,7,e*.34,.72)}for(let e of[.58,.68])o(s(.022),1,0,e,-.205);let t=new od(.125,.04,6,16);t.rotateX(Math.PI/2),o(t,9,0,.8),o(new _c(.17,.17,.02,16),1,0,1.05),o(new _c(.105,.11,.17,16),1,0,1.13)}else if(e===`sled`){for(let e of[-.2,-.07,.07,.2])o(new gc(.11,.025,1.15),7,e,.24);for(let e of[-.36,.36])o(new gc(.56,.03,.06),7,0,.215,e);for(let e of[1,-1]){o(new gc(.03,.035,1.2),9,e*.25,.03);for(let t of[-.36,.36])o(new gc(.03,.19,.03),9,e*.25,.12,t);let t=new od(.13,.017,6,12,Math.PI*.9);t.rotateY(Math.PI/2),t.rotateX(-.2),o(t,9,e*.25,.15,.6)}o(new gc(.34,.2,.3),9,0,.35,-.25),o(new gc(.05,.206,.306),10,0,.35,-.25)}else if(e===`duck`){o(s(.36,.9,.68,1.12),16,0,.24),o(s(.21),16,0,.62,.2);let e=new vc(.13,.3,9);e.rotateX(-.9),o(e,16,0,.42,-.38),o(s(.1,1.15,.38,1.1),15,0,.59,.41);for(let e of[1,-1])o(s(.03),1,e*.1,.69,.37),o(s(.19,.35,.6,1.15),16,e*.31,.29,-.05)}else if(e===`tree`){o(new _c(.07,.09,.2,8),7,0,.1);for(let[e,t,n]of[[.42,.5,.4],[.33,.44,.68],[.22,.38,.94]])o(new vc(e,t,12),8,0,n);o(s(.075),16,0,1.16);for(let e=0;e<11;e++){let t=e/11,n=e*2.4,r=.36*(1-t)+.05;o(s(.035),[9,16,10][e%3],Math.cos(n)*r,.27+t*.75,Math.sin(n)*r)}for(let[e,t,n,r]of[[.32,.2,.2,9],[-.3,.24,.17,17]])o(new gc(n,n,n),r,e,n/2,t),o(new gc(n*1.03,n*1.03,n*.2),10,e,n/2,t)}else if(e===`tin`){o(new _c(.3,.3,.5,24),18,0,.27);for(let e of[.03,.52]){let t=new od(.3,.028,6,24);t.rotateX(Math.PI/2),o(t,10,0,e)}o(new od(.31,.014,5,20,Math.PI),5,0,.5);for(let[e,t]of[[.4,.2],[1.1,.3],[1.7,.16],[3.6,.27],[4.3,.18],[5.4,.24]])o(s(.045,1,t/.09,1),18,Math.cos(e)*.31,.52-t/2,Math.sin(e)*.31);o(s(.27,1,.22,1),18,0,.53)}else if(e===`horn`){let e=new _c(.07,.3,.42,20,1,!0),t=new od(.3,.03,6,22),n=new _c(.05,.05,.3,10);e.rotateX(-Math.PI/2),n.rotateX(Math.PI/2),o(e,16,0,.42,.28),o(t,16,0,.42,.49),o(n,16,0,.42,-.05),o(s(.2,1,1,1.15),9,0,.42,-.32),o(new _c(.035,.12,.32,10),5,0,.16,-.05)}else if(e===`turbo`){let e=[[new _c(.19,.19,.5,20),17],[s(.19,1,.75,1),17],[new _c(.193,.193,.12,20),10],[new _c(.06,.06,.16,10),12],[new gc(.24,.05,.07),9]];[0,.25,0,.44,.53].forEach((t,n)=>{let r=e[n][0];r.translate(0,t,0),r.rotateZ(-.45),o(r,e[n][1],0,.42)})}else if(e===`snowball`){o(s(.36),11,0,.38);for(let e=0;e<9;e++){let t=e*2.4,n=-.8+e/8*1.6,r=Math.sqrt(1-n*n*.9)*.3;o(s(.12),11,Math.cos(t)*r,.38+n*.3,Math.sin(t)*r)}}else if(e===`bauble`){o(s(.34),9,0,.38);let e=new od(.342,.022,6,28);e.rotateX(Math.PI/2),o(e,16,0,.38),o(new _c(.085,.1,.1,12),16,0,.74),o(new od(.06,.014,6,14),16,0,.83);for(let e=0;e<8;e++){let t=e/8*Math.PI*2,n=new vc(.05,.15,8);n.translate(0,.4,0),n.rotateX(Math.PI/2+(e%2?.55:-.55)),n.rotateY(t),o(n,16,0,.38)}}else if(e===`emp`){let e=new gl;[[.06,.95],[-.26,.42],[-.04,.42],[-.12,0],[.26,.58],[.04,.58],[.2,.95]].forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n));let t=new ed(e,{depth:.1,bevelEnabled:!0,bevelSize:.025,bevelThickness:.03,bevelSegments:1});t.translate(0,0,-.05),o(t,16)}else if(e===`globe`){o(new _c(.27,.33,.17,24),9,0,.09);let e=new od(.275,.025,6,24);e.rotateX(Math.PI/2),o(e,16,0,.18),o(s(.26,1,.3,1),11,0,.2),o(new vc(.15,.24,10),8,0,.36),o(new vc(.1,.2,10),8,0,.5),o(s(.03),16,0,.62);for(let e=0;e<3;e++){let t=new od(.34,.011,5,32);t.rotateY(e*Math.PI/3),o(t,11,0,.45)}}else{let e=new gl;for(let t=0;t<10;t++){let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.2:.46;t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(Math.cos(n)*r,Math.sin(n)*r)}let t=new ed(e,{depth:.06,bevelEnabled:!0,bevelSize:.05,bevelThickness:.06,bevelSegments:1});t.translate(0,0,-.03),o(t,16,0,.5),o(new _c(.16,.2,.06,14),1,0,.03)}let c=new go,l=(e,t)=>new K(new Float32Array(e),t);return c.setAttribute(`position`,l(r,3)),c.setAttribute(`normal`,l(i,3)),c.setAttribute(`aMat`,l(a,1)),c}function p2(e){let t=[],n=0;for(;n<e.byteLength;){let[r,i]=new Uint32Array(e,n,2);n+=8;let a=new Int16Array(e,n,r*3);n+=(r*3+r%2)*2;let o=new Uint8Array(e,n,r*4);n+=r*4;let s=new Int16Array(e,n,i);n+=(i+i%2)*2;let c=new Float32Array(r*3),l=new Int8Array(r*4),u=new Float32Array(r),d=new Uint16Array(i);for(let e=0;e<3;e++){let t=0,n=0;for(let i=0;i<r;i++)t=t+a[e*r+i]<<16>>16,c[i*3+e]=t/2048,n=n+o[e*r+i]&255,l[i*4+e]=(n-64)*2}for(let e=0;e<r;e++)u[e]=o[3*r+e];for(let e=0,t=0;e<i;e++)t+=s[e],d[e]=t;let f=new go;f.setAttribute(`position`,new K(c,3)),f.setAttribute(`normal`,new K(l,4,!0)),f.setAttribute(`aMat`,new K(u,1)),f.setIndex(new K(d,1)),t.push(f)}return t}var m2=new Map,h2={offroad:{file:`./offroad.bin?v=2`,axles:[[.79,1.23],[.79,-1.18]],hub:.388,radius:.388,plate:.66,head:[[.67,.93,1.92,1.35]],tail:[.78,.93,-1.93,1.2],pipe:[.46,.38,-2.05],cargo:.41,lean:1.7,stiff:80,damping:8,bob:1,tall:.3,shade:[.6,1.55],top:1.8,deck:[1.74,.45,1],tree:1.69,denty:1.05},sports:{file:`./sports.bin`,axles:[[.79,1.24],[.8,-1.2]],hub:.355,radius:.358,plate:.52,head:[[.63,.67,1.86,2]],tail:[.62,.68,-2.22,1.7],pipe:[.1,.33,-2.28],cargo:0,lean:1,stiff:130,damping:20,bob:.25,tall:0,shade:[.55,1.7],top:1.35,deck:[1.345,.45,1],tree:1.28,denty:.75},muscle:{file:`./muscle.bin`,axles:[[.79,1.4],[.785,-1.34]],hub:.35,radius:.35,plate:.33,head:[[.62,.6,2.2,1],[.47,.6,2.2,1]],tail:[.555,.663,-2.33,1.7],pipe:[.5,.235,-2.42],cargo:0,lean:2,stiff:62,damping:7,bob:.7,tall:.02,shade:[.62,1.75],top:1.34,deck:[1.33,.4,1],own:[.42,.008,.012],fat:1.22,denty:.78},rickshaw:{file:`./rickshaw.bin`,axles:[[0,1.27],[.64,-.98]],hub:.275,radius:.275,plate:-9,head:[[.5,.83,1.4,1.1]],tail:[.56,.86,-1.52,1],pipe:[.3,.4,-1.58],cargo:0,lean:2.2,stiff:75,damping:7,bob:1.3,tall:.28,shade:[.5,1.2],top:1.86,deck:[1.83,.15,.95],own:[.006,.2,.065],denty:1},scooter:{file:`./scooter.bin`,axles:[[0,.792],[0,-.72]],hub:.2856,radius:.2856,plate:-9,head:[[0,1.236,.62,.7]],tail:[0,.76,-1.19,.45],pipe:[.1,.24,-.95],cargo:0,lean:1,stiff:70,damping:13,bob:.4,tall:.12,shade:[.06,.8],top:2.05,deck:[.965,1.27,.5],own:[.2,.43,.03],bike:!0,denty:.8}};function g2(e){let t=document.createElement(`canvas`);t.width=t.height=1024;let n=t.getContext(`2d`),r=(e,t,r,i,a)=>{n.lineWidth=1.6;for(let o=0;o<9;o++){let s=.16+o*.085;n.strokeStyle=`rgba(241,238,231,${o%3?.2:.42})`,n.beginPath();let c=(e,t)=>E0(e*.0085+a,t*.013)*.75+E0(e*.025,t*.034+a)*.25;for(let a=t;a<t+i;a+=8)for(let t=e;t<e+r;t+=8){let e=c(t,a),r=c(t+8,a),i=c(t+8,a+8),o=c(t,a+8),l=[];e>s!=r>s&&l.push(t+8*(s-e)/(r-e),a),r>s!=i>s&&l.push(t+8,a+8*(s-r)/(i-r)),o>s!=i>s&&l.push(t+8*(s-o)/(i-o),a+8),e>s!=o>s&&l.push(t,a+8*(s-e)/(o-e)),l.length>=4&&(n.moveTo(l[0],l[1]),n.lineTo(l[2],l[3]))}n.stroke()}};if(e===`offroad`)r(0,40,1024,260,4),r(0,420,330,480,11);else if(e===`muscle`){n.fillStyle=`#f4f2ec`;for(let[e,t]of[[-1.76,.022],[-1.81,.24],[-2.078,.022]]){let r=1024*(.5-e/4.4),i=t/4.4*1024;n.fillRect(r,0,i,905),n.fillRect(1024-r-i,0,i,400)}}else e===`sports`&&(r(0,0,1024,400,4),r(0,420,1024,480,11));n.fillStyle=`#f1eee7`,n.fillRect(0,930,330,80),n.fillStyle=`#0a0a0d`,n.font=`600 62px "Vend Sans Variable", system-ui`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`FROST 27`,165,972);let i=new fc(t);return i.anisotropy=4,i}var _2=`
#ifndef WHEEL
#ifdef TRAFFIC
varying vec4 vDent;
#define DAMAGE vDent
#else
uniform vec4 uDamage;
#define DAMAGE uDamage
#endif
float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float hurt(vec3 p){ float z = 1.-smoothstep(1.5,1.9,abs(p.z))*.6; float a = max(DAMAGE.x*smoothstep(.9,1.8,p.z), DAMAGE.y*smoothstep(.9,1.8,-p.z)); a = max(a, max(DAMAGE.z*smoothstep(.5,.82,p.x), DAMAGE.w*smoothstep(.5,.82,-p.x))*z); return a*(1.-smoothstep(DENTY,DENTY+.3,p.y)); }
vec3 crumple(vec3 p){ float a = hurt(p); if (a <= 0.) return p; float n = n3(p*4.3+3.)*.7+n3(p*9.+7.)*.3, push = a*smoothstep(.3,.75,n); return p - vec3(p.x*smoothstep(.5,.85,abs(p.x)), 0., p.z*.6*smoothstep(1.1,1.9,abs(p.z)))*push*.16 - vec3(0.,.04,0.)*push; }
vec3 dented(vec3 p, vec3 n){ vec3 t = normalize(cross(n, abs(n.y) < .9 ? vec3(0,1,0) : vec3(1,0,0))), b = cross(n,t), o = crumple(p), m = cross(crumple(p+t*.03)-o, crumple(p+b*.03)-o); return normalize(m*sign(dot(m,n))); }
#endif
`,v2=`
const vec4 PAL[${u2.length}] = vec4[${u2.length}](${u2.map(e=>`vec4(${e.map(e=>e.toFixed(3))})`).join(`, `)});
`,y2=new nr,b2=`${dy}
${v2}
${_2}
uniform float uScan;
#ifdef TRAFFIC
#define STOP vStop
#else
#define STOP uBrake
#endif
uniform sampler2D uLivery; uniform float uPlate;
#ifdef TRAFFIC
varying vec3 vTint, vHere; varying float vStop;
#define uHere vHere
#else
uniform vec3 uHere; uniform vec4 uPaint, uWas; uniform float uWipe;
#endif
varying vec3 vW;
varying vec3 vP, vN, vL, vM; varying float vId;
#ifndef TRAFFIC
uniform float uAwake;
#endif
#ifdef REMOTE
uniform float uFade;
#endif
void main(){
  #ifdef REMOTE
  if (uFade < .99 && fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715)))) > uFade) discard;
  #endif
  int id = int(vId+.5); vec3 n = normalize(vN), m = normalize(vM), v = normalize(vP-cameraPosition);
  vec4 look = PAL[id]; vec3 a = look.rgb; vec3 emit = vec3(0.);
  #ifdef TRAFFIC
  if (id == 0) a = vTint*.8;
  #else
  // A new colour sweeps in from the nose.
  float along = (2.25-vL.z)/4.5; vec4 coat = along < uWipe ? uPaint : uWas;
  if (id == 0 || id == 13) { a = coat.rgb; if (coat.a > .5) { float k = 1.-abs(dot(n,v)); a = (.5+.5*cos(6.2832*(k*.9+vL.y*.25+vec3(.02,.36,.62))))*vec3(.16,.34,.42); } }
  if (id == 0 || (id == 13 && vL.y < 1.3)) {
    vec4 t = vec4(0.);
    if (abs(m.x) > .52) t = texture2D(uLivery, vec2(.5-sign(m.x)*vL.z/4.4, 1.-(1.4-vL.y)/1.4*.39));
    else if (m.y > .45) t = texture2D(uLivery, vec2(.5-vL.z/4.4, 1.-(.41+(vL.x*.5+.5)*.47)));
    // Ivory lines turn to ink on light paint.
    vec3 k = pow(t.rgb,vec3(2.2)); if (min(coat.r,coat.b) > .45) k = mix(vec3(.012), k, smoothstep(.15,.4,k.r-k.b)); a = mix(a, k, t.a);
  }
  #endif
  #ifdef WHEEL
  // Packed snow in uneven patches, so the eye can follow each turn. On a dry road, dust.
  if (id == 6) { float t = atan(vW.y,vW.z); float s = vnoise(vec2(t*1.6+20.,vW.x*9.))*.7+vnoise(vec2(t*4.5+50.,vW.x*22.))*.3; a = mix(vec3(.022,.022,.028), mix(vec3(.10,.09,.08), vec3(.50,.56,.70), uSnow), smoothstep(.52,.64,s)*.75); }
  #endif
  if (id == 3) emit = vec3(1.,.9,.74)*2.2;
  if (id == 4) emit = vec3(1.,.02,.07)*(1.1+STOP*2.6);
  // Number plate, projected on whatever is behind it.
  if (m.z < -.4 && abs(vL.x) < .26 && abs(vL.y-uPlate) < .063) { a = pow(texture2D(uLivery, vec2((.26-vL.x)/.52*.322, 1.-(.908+(uPlate+.063-vL.y)/.126*.078))).rgb,vec3(2.2)); look.a = .1; emit = a*.35; }
  #ifndef WHEEL
  float bad = hurt(vL);
  if (bad > .01 && id != 3 && id != 4) { float scr = n3(vec3(vL.x*9.,vL.y*95.,vL.z*7.))*.5+n3(vL*6.)*.35+n3(vL*34.)*.15, worn = smoothstep(.95-bad*.45,1.02-bad*.45,scr); a = mix(a, mix(vec3(.05,.045,.045),vec3(.34,.32,.31),n3(vL*vec3(12.,60.,12.))), worn); look.a *= 1.-worn*.85; }
  #endif
  vec3 light = lightOn(n)+uHere*(.45+.35*n.y);
  float s = max(dot(reflect(v,n),uMoonDir),0.);
  float fr = .045+.955*pow(1.-max(dot(-v,n),0.),5.);
  vec3 r = reflect(v,n);
  // Reflections: sky above, snow below, and passing lights as soft streaks.
  vec3 env = mix(vec3(.55,.62,.8)*(uAmbient*.8+uHere*.5), skyColor(r)*1.25+uHere*.5*smoothstep(.75,.15,abs(r.y-.25)), smoothstep(-.12,.10,r.y));
  float streak = pow(vnoise(vec2(atan(r.x,r.z)*5.+dot(vP.xz,vec2(.09)), r.y*4.)),4.);
  env += uHere*streak*2.4;
  vec3 c = a*light + env*fr*look.a + a*env*step(1.45,look.a)*.8 + uMoon*pow(s,90.)*look.a*1.6 + emit;
  #if !defined(WHEEL) && !defined(TRAFFIC)
  c += (coat.rgb/max(coat.r,max(coat.g,coat.b))+.25)*smoothstep(.07,0.,abs(along-uWipe))*1.5;
  // The blue repair scan, nose to tail.
  if (uScan >= 0.) { float z = (2.25-vL.z)/4.5, body = smoothstep(uScan-.02,uScan,z)*smoothstep(uScan+.55,uScan+.1,z), lines = step(.42,fract(vL.y*34.)); c = mix(c, mix(vec3(.02,.30,.8),vec3(.25,.7,1.2),lines), body*.8)+vec3(.4,1.3,2.)*smoothstep(.05,0.,abs(z-uScan)); }
  #endif
  #ifndef TRAFFIC
  c *= uAwake;
  #endif
  gl_FragColor = finish(fogged(c,vP));
}`,x2=`${uy}
${_2} attribute float aMat; varying vec3 vP, vN, vL, vM, vW; varying float vId;
#ifdef WHEEL
attribute float aIndex; uniform mat4 uWheels[4];
#else
uniform float uCut;
#endif
void main(){
  vW = position;
  #ifdef WHEEL
  mat4 M = modelMatrix*uWheels[int(aIndex+.5)]; vM = vec3(0.,1.,0.); vL = vec3(9.);
  #else
  mat4 M = modelMatrix; vM = normal.xyz; vL = position;
  #endif
  vec3 at = position, nn = normal.xyz;
  #ifndef WHEEL
  if (dot(uDamage,uDamage) > 0.) { nn = dented(at,normalize(nn)); at = crumple(at); }
  // A scarf in the wind.
  if (aMat > 23.5 && aMat < 24.5) { float k = max(-at.z-.42,0.); at.y += sin(uTime*13.+at.z*8.)*.16*k; at.x += sin(uTime*8.+at.z*5.)*.2*k; }
  #endif
  vId = aMat; vN = mat3(M)*nn; vec4 p = M*vec4(at,1.); vP = p.xyz; gl_Position = projectionMatrix*viewMatrix*p;
  #ifndef WHEEL
  // The baked tree and presents step aside for whatever else is on the roof.
  if (uCut > 0. && ((position.y > uCut && aMat > 7.5 && aMat < 10.5) || (position.y > uCut+.08 && aMat == 7.))) gl_Position = vec4(2.,2.,2.,1.);
  #endif
}`,S2=new U,C2=class e{kind;glow;remote;group=new di;body=new di;shell;paint=new rr(.011,.011,.015,0);at;was=new rr;wipe={value:9};cut={value:0};roofs=new Map;twinkle;flame;look={...t2,roof:``};pop=9;unit=new di;dents=new rr;scan={value:-1};spec;wheels=[0,1,2,3].map(()=>new cr);r=new cr;here=new U;glow3=[0,0,0];spin=0;pitch=0;squat=0;squatV=0;roll=0;rollV=0;way=0;tip=0;static async load(t,n,r=!1){let i=m2.get(t);i||(i=fetch(h2[t].file).then(async e=>{if(!e.ok)throw Error(`Could not load ${t}`);let[n,r]=p2(await e.arrayBuffer());return{body:n,wheel:r,skin:g2(t)}}),m2.set(t,i),i.catch(()=>m2.delete(t)));let{body:a,wheel:o,skin:s}=await i;return new e(t,a,o,s,n,r)}shade;ball=d2();fade={value:1};awake={value:1};lamps;grow=1;growV=0;get size(){return this.grow}vanish(){this.grow=.01,this.growV=0}pose(e,t,n,r=!1){this.growV+=((e-this.grow)*170-this.growV*17)*n,this.grow+=this.growV*n,(r||Math.abs(e-this.grow)<.001&&Math.abs(this.growV)<.01)&&(this.grow=e,this.growV=0),this.group.scale.setScalar(this.grow),this.awake.value=r?t?1:.4:S0(this.awake.value,t?1:.4,9,n),this.lamps.visible=this.awake.value>.7}stop;nos;constructor(e,t,n,r,i,a){this.kind=e,this.glow=i,this.remote=a,this.stop=a?{value:0}:X.uBrake,this.nos=a?{value:0}:X.uNos;let o=a?{REMOTE:1}:{},s=this.spec=h2[e],c={...X,uBrake:this.stop,uFade:this.fade,uAwake:this.awake,uLivery:{value:r},uHere:{value:this.here},uWheels:{value:this.wheels},uPlate:{value:s.plate},uDamage:{value:this.dents},uScan:this.scan,uPaint:{value:this.paint},uWas:{value:this.was},uWipe:this.wipe,uCut:this.cut};this.shell=t;let l=new ys(t,new hd({uniforms:c,defines:{...o,DENTY:s.denty.toFixed(2)},vertexShader:x2,fragmentShader:b2}));l.frustumCulled=!1;let u=new Sf;u.index=n.index;for(let e in n.attributes)u.setAttribute(e,n.attributes[e]);u.setAttribute(`aIndex`,new Cs(new Float32Array([0,1,2,3]),1)),this.at=s.axles.flatMap(([e,t],n)=>e?[[e,t,n,1],[-e,t,n,-1]]:[[0,t,n,1]]),u.instanceCount=this.at.length;let d=new ys(u,new hd({uniforms:c,defines:{...o,WHEEL:1},vertexShader:x2,fragmentShader:b2}));d.frustumCulled=!1;let f=new id(3.9,6.2);f.rotateX(-Math.PI/2),f.translate(0,.035,0);let p=new ys(f,new hd({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 vQ; void main(){ vQ = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vQ; void main(){ vec2 q = max(abs(vQ)-vec2(${s.shade[0].toFixed(2)},${s.shade[1].toFixed(2)}),0.); float a = exp(-dot(q,q)*3.4)*.80; vec2 t = vec2(abs(vQ.x),vQ.y)-(vQ.y > 0. ? vec2(${s.axles[0].map(e=>e.toFixed(2)).join()}) : vec2(${s.axles[1].map(e=>e.toFixed(2)).join()})); t /= vec2(.16,.30); a = max(a, exp(-dot(t,t))*.97); gl_FragColor = vec4(0.,0.,.012,a); }`}));this.shade=p,p.renderOrder=1,p.frustumCulled=!1;let m=new Cy,h=new Cy,g=[Z.warm,Z.crimson,Z.ivory,Z.gold],_=1.5+s.cargo;for(let e=0;e<34;e++){let t=e/34,n=-.02-t*1.4,r=.255*(1-t)+.03,i=e*2.4;m.add(.1+Math.cos(i)*r,_+Math.sin(i)*r,n,g[e%4],.34,1)}if(m.add(.1,_,-1.5,Z.ivory,1,0),e===`offroad`)for(let e=0;e<9;e++){let t=e/9*Math.PI*2;h.add(Math.cos(t)*.2,1+Math.sin(t)*.2,-2,g[e%4],.3,1)}for(let e of[1,-1]){for(let[t,n,r,i]of s.head)h.add(e*t,n,r,Z.ivory,i,3);let[t,n,r,i]=s.tail;h.add(e*t,n,r,Z.crimson,i,2)}let v=h.build(a?this.stop:void 0);v.frustumCulled=!1,this.lamps=v,this.twinkle=m.build(),this.twinkle.frustumCulled=!1,this.body.add(this.twinkle);let y=new hd({uniforms:{...c,uCut:{value:0},uPlate:{value:-99}},defines:{...o,DENTY:`.75`},vertexShader:x2,fragmentShader:b2,side:2});for(let e of[`snowman`,`sled`,`duck`,`star`,...s.tree?[]:[`tree`]]){let t=new ys(f2(e,0,0),y);t.position.set(0,s.deck[0],-s.deck[1]),t.scale.setScalar(s.deck[2]),t.frustumCulled=!1,t.visible=!1,this.roofs.set(e,t),this.body.add(t)}this.body.add(l,v,this.flame=l2(...s.pipe,this.nos)),this.unit.add(d,this.body),this.group.add(p,this.unit,this.ball.mesh),this.group.rotation.order=`YXZ`}dressUp(e,t){if(e.paint!==this.look.paint||!t){this.was.copy(this.paint);let n=i2(e.paint),r=e.paint===t2.paint&&this.spec.own||n.colour;this.paint.set(r[0],r[1],r[2],+!!n.shift),this.wipe.value=t?0:9}if(e.roof!==this.look.roof){let n=e.roof===`tree`&&!!this.spec.tree;this.twinkle.visible=n,this.cut.value=n?0:this.spec.tree??0;for(let[t,n]of this.roofs)n.visible=t===e.roof;this.pop=t?0:9}this.look={...e}}dispose(){this.group.traverse(e=>{let t=e;t.geometry&&t.geometry!==this.shell&&t.geometry.dispose()})}jolt(e,t){this.rollV+=e,this.squatV+=t}heal(){this.scan.value=0}update(e,t){let n=e.damage.zone;if(this.dents.set(n[0],n[1],n[2],n[3]).multiplyScalar(1),this.scan.value>=0&&(this.scan.value+=t*1.5)>1.6&&(this.scan.value=-1),this.wipe.value<9&&(this.wipe.value+=t*1.9)>1.2&&(this.wipe.value=9),this.pop<9){this.pop+=t;let e=this.pop>1.2?1:1-Math.exp(-this.pop*6)*Math.cos(this.pop*15),n=this.roofs.get(this.look.roof);if(e===1&&(this.pop=9),n){let t=Math.max(.01,e);n.scale.setScalar(t*this.spec.deck[2])}}let r=this.spec;this.group.position.set(e.x,e.y,e.z),this.remote||(X.uCar.value.set(e.x,e.y,e.z),X.uCarDir.value.set(Math.sin(e.yaw),0,Math.cos(e.yaw))),this.pitch=S0(this.pitch,e.pitch,9,t),this.group.rotation.set(-this.pitch,e.yaw,0);let i=e.air??0,a=e.roll??0,o=e.shell??0;if(this.shade.visible=i<.5,i||a||e.turn){let t=e.yaw+(e.turn??0),n=.75*Math.sin(a);this.group.rotation.set(-this.pitch,t,a),this.group.position.x+=n*Math.cos(t),this.group.position.z-=n*Math.sin(t),this.group.position.y+=i+.75*(1-Math.cos(a))}let s=this.ball;o&&(s.mode.value=o),s.size.value=S0(s.size.value,+!!o,9,t),s.size.value<.02&&(s.size.value=0),s.mesh.visible=s.size.value>0,this.way+=e.speed*t;let c=r.bob*Math.min(1,e.speed/8),l=t/2,u=e.accel*.0042*r.lean+c*.007*Math.sin(this.way*.9),d=J(e.yawRate*e.speed*.0072*r.lean,-.115,.115)+c*.008*Math.sin(this.way*.57+2)+e.scrape*.03*Math.sign(e.d);for(let e=0;e<2;e++)this.squatV+=((u-this.squat)*r.stiff-this.squatV*r.damping)*l,this.squat+=this.squatV*l,this.rollV+=((d-this.roll)*r.stiff-this.rollV*r.damping)*l,this.roll+=this.rollV*l;let f=J(this.roll,-.2,.2),p=(r.axles[1][0]+.1)*Math.sign(f),m=Math.abs(f)*.22;r.bike?(this.tip=S0(this.tip,-J(e.yawRate*e.speed*.045,-.62,.62),7,t),this.unit.rotation.z=this.tip+f*.3,this.unit.position.set(0,0,0)):(this.unit.rotation.z=f,this.unit.position.set(-p*(1-Math.cos(f)),p*Math.sin(f)-m,0)),this.body.rotation.x=-J(this.squat,-.09,.09)*.55,this.body.position.y=c*.006*Math.sin(this.way*1.7),this.spin=(this.spin+e.speed/r.radius*t)%(Math.PI*2);for(let t=0;t<this.at.length;t++){let[n,i,a,o]=this.at[t],s=o>0,c=this.wheels[t];c.makeRotationY((s?0:Math.PI)+(a?0:e.wheel*1.5)).multiply(this.r.makeRotationX(s?this.spin:-this.spin)),a&&r.fat&&c.scale(S2.set(r.fat,1,1)),c.setPosition(n,r.hub,i)}this.glow.sample(e.x,e.y+1,e.z,this.glow3);let h=1-Math.exp(-t*7);this.here.x+=(this.glow3[0]-this.here.x)*h,this.here.y+=(this.glow3[1]-this.here.y)*h,this.here.z+=(this.glow3[2]-this.here.z)*h;let g=S0(this.nos.value,+!!e.boosting,e.boosting?26:11,t);this.nos.value=g<.01?0:g,this.flame.visible=g>=.01,this.stop.value=S0(this.stop.value,+!!e.braking,14,t)}},w2=new WeakMap;function T2(e,t,n,r){let i=w2.get(e);i&&n>=i.t&&(i.v===t||n-i.t<.05||t!==0&&Math.abs(t-i.v)<Math.abs(i.v)*.01)||(w2.set(e,{v:t,t:n}),e.setTargetAtTime(t,n,r))}var E2=e=>{for(let t of[e.frequency,e.Q,e.gain,e.detune])try{t.automationRate=`k-rate`}catch{}return e},e4={offroad:{gears:[9,17,27,38,58],shift:.24,bangs:[1,.42,.86,.36,.96,.5,.7,.46],late:[0,.13,-.06,.1,.02,-.11,.12,-.05],thud:[66,75,1],bark:[215,130,.75],grit:[300,.8],boom:[90,5],growl:[260,8],rate:[.27,.78],tone:[280,420,900],level:.95},sports:{gears:[13,23,34,46,58],shift:.09,bangs:[1,.9,.96,.88,1,.92],late:[0,.015,-.01,.01,0,-.015],thud:[150,190,.8],bark:[430,260,.9],grit:[700,.6],boom:[170,3],growl:[950,7],rate:[.5,2.3],tone:[420,1300,1700],level:.5},muscle:{gears:[12,22,34,58],shift:.2,bangs:[1,.55,.95,.45,1,.62,.8,.5],late:[0,.1,-.05,.08,.03,-.09,.1,-.04],thud:[82,95,1],bark:[310,170,1],grit:[520,.95],boom:[105,6],growl:[430,9],rate:[.3,1.18],tone:[360,700,1500],level:.85},rickshaw:{gears:[8,15,25,58],shift:.22,bangs:[1,.05,.82,.04,.94,.05,.76,.04],late:[0,0,.05,0,-.04,0,.06,0],thud:[190,150,.8],bark:[620,330,1],grit:[1400,.75],boom:[230,4],growl:[880,8],rate:[.42,1.5],tone:[700,1300,1500],level:.55},scooter:{gears:[11,22,58],shift:.16,bangs:[1,.84,.95,.88],late:[0,.03,-.02,.02],thud:[230,230,.7],bark:[760,420,.85],grit:[1900,.5],boom:[280,3],growl:[1350,7],rate:[.72,2.7],tone:[800,1700,1800],level:.42}},t4=class{gears;pause;constructor(e=e4.offroad.gears,t=.17){this.gears=e,this.pause=t}gear=0;revs=0;shift=0;update(e,t,n){let r=this.gear;for(this.shift=Math.max(0,this.shift-n);this.gear<this.gears.length-1&&e>this.gears[this.gear]*.98;)this.gear++;for(;this.gear>0&&e<this.gears[this.gear-1]*.8;)this.gear--;this.gear>r&&(this.shift=this.pause);let i=J(Math.max(e/this.gears[this.gear],t*.5*(1-e/9)),0,1);this.revs+=(i-this.revs)*(1-Math.exp(-n*(this.shift?22:10)))}},n4=16,r4=20,i4=new Map;function a4(e,t){let n=i4.get(t);if(n?.sampleRate===e.sampleRate)return n;let r=e4[t],i=r.bangs.length,a=Math.PI*2,o=e.sampleRate,s=Math.round(o/r4),c=s*n4,l=e.createBuffer(1,c,o),u=l.getChannelData(0),d=Math.round(o*.045);for(let e=0;e<n4*i;e++){let t=Math.round((e+r.late[e%i]+(Math.random()-.5)*.04)*s/i),n=r.bangs[e%i]*(.92+Math.random()*.16);for(let e=0;e<d;e++){let i=e/o,s=1-e/d;u[(t+e+c)%c]+=n*s*(r.thud[2]*Math.sin(i*a*r.thud[0])*Math.exp(-i*r.thud[1])+r.bark[2]*Math.sin(i*a*r.bark[0])*Math.exp(-i*r.bark[1])+(Math.random()-.5)*r.grit[1]*Math.exp(-i*r.grit[0]))}}let f=0;for(let e of u)f=Math.max(f,Math.abs(e));for(let e=0;e<c;e++)u[e]/=f;return i4.set(t,l),l}var o4=class{c;box=new t4;src=null;v=e4.offroad;boom;growl;tone;push;out;constructor(e,t,n){this.c=e,this.push=e.createGain(),this.push.gain.value=1;let r=e.createWaveShaper(),i=new Float32Array(1025);for(let e=0;e<1025;e++)i[e]=Math.tanh((e/512-1)*2.2);r.curve=i,r.oversample=`2x`,this.boom=e.createBiquadFilter(),this.boom.type=`peaking`,this.boom.Q.value=.9,this.growl=e.createBiquadFilter(),this.growl.type=`peaking`,this.growl.Q.value=1.1,this.tone=e.createBiquadFilter(),this.tone.type=`lowpass`,this.tone.frequency.value=300,this.tone.Q.value=.7,this.out=e.createGain(),this.out.gain.value=0;for(let e of[this.boom,this.growl,this.tone])E2(e);this.push.connect(r).connect(this.boom).connect(this.growl).connect(this.tone).connect(this.out).connect(t),this.swap(n)}swap(e){let t=this.v=e4[e],n=this.src,r=this.src=this.c.createBufferSource();r.buffer=a4(this.c,e),r.loop=!0,r.playbackRate.value=t.rate[0],r.connect(this.push),r.start(),n?.stop(),n?.disconnect(),this.box.gears=t.gears,this.box.pause=t.shift,this.box.gear=0,this.boom.frequency.value=t.boom[0],this.boom.gain.value=t.boom[1],this.growl.frequency.value=t.growl[0],this.growl.gain.value=t.growl[1]}update(e,t,n,r,i,a=this.c.currentTime){let o=this.box,s=this.v;o.update(e,t,i);let c=o.shift?.1:t,l=(e,t,n=.05)=>T2(e,t,a,n);l(this.src.playbackRate,s.rate[0]+o.revs*s.rate[1]+(n?.08:0),.03),l(this.push.gain,.6+c*.9),l(this.tone.frequency,s.tone[0]+o.revs*s.tone[1]+c*s.tone[2]+(n?900:0)),l(this.out.gain,r?s.level*(.11+c*.13+o.revs*.05+(n?.04:0)):0,r?.05:.3)}},s4=60/76,c4=16,l4=32e3,u4=64*s4,d4=e=>440*2**((e-69)/12),f4=[[48,[59,62,64,67]],[52,[59,62,64,68]],[45,[60,64,67,71]],[43,[58,64,65,69]],[41,[57,60,64,67]],[41,[56,60,62,67]],[40,[55,59,62,66]],[43,[59,64,65,69]],[41,[57,60,64,67]],[42,[57,60,63,66]],[43,[55,60,64,67]],[45,[55,61,64,70]],[38,[57,60,64,65]],[41,[56,60,62,67]],[36,[55,59,62,64]],[43,[57,59,64,65]]],p4=[[0,0,79,1.5],[0,1.5,76,.5],[0,2,74,1],[0,3,76,1],[1,0,80,1.5],[1,1.5,76,.5],[1,2,83,2],[2,0,84,1],[2,1,83,.5],[2,1.5,81,1.5],[2,3,79,1],[3,0,76,3],[4,0,81,1.5],[4,1.5,79,.5],[4,2,77,1],[4,3,76,1],[5,0,80,2],[5,2,79,1],[5,3,74,1],[6,0,78,1],[6,1,79,1],[6,2,73,2],[7,0,74,1.5],[7,1.5,76,.5],[7,2,71,2],[8,.5,72,.5],[8,1,76,.5],[8,1.5,81,1],[8,2.5,79,1.5],[9,.5,72,.5],[9,1,75,.5],[9,1.5,81,1],[9,2.5,78,1.5],[10,0,79,2],[10,2,84,1],[10,3,88,1],[11,0,85,1.5],[11,1.5,81,2.5],[12,0,77,1],[12,1,81,1],[12,2,86,1.5],[12,3.5,84,.5],[13,0,83,1],[13,1,80,1],[13,2,79,2],[14,0,76,3],[15,1,74,.5],[15,1.5,76,.5],[15,2,77,1],[15,3,71,1]];function m4(e,t,n=!1){let r=e.createBuffer(1,t*e.sampleRate,e.sampleRate),i=r.getChannelData(0),a=0;for(let e=0;e<i.length;e++){let t=Math.random()*2-1;n?(a=(a+.02*t)/1.02,i[e]=a*3.4):i[e]=t}return r}var h4=.656,g4=2;async function _4(){let e=Math.round(u4*l4),t=new AudioBuffer({length:e,numberOfChannels:2,sampleRate:l4});for(let n=0;n<c4;n+=g4){let r=await v4(n),i=Math.round(n*4*s4*l4);for(let n=0;n<2;n++){let a=r.getChannelData(n),o=t.getChannelData(n);for(let t=0;t<a.length;t++)o[(i+t)%e]+=a[t]}}return t}function v4(e){let t=new OfflineAudioContext(2,Math.ceil(9.715789473684211*l4),l4),n=m4(t,1),r=t.createDynamicsCompressor();r.threshold.value=-16,r.ratio.value=3;let i=t.createGain();i.gain.value=1.65,r.connect(i).connect(t.destination);let a=t.createBiquadFilter();a.type=`lowpass`,a.frequency.value=5200,a.connect(r);let o=t.createConvolver(),s=t.createBuffer(2,l4*2.4,l4);for(let e=0;e<2;e++){let t=s.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}o.buffer=s;let c=t.createGain();c.gain.value=.16,c.connect(o).connect(r);let l=(e,n,r,i,o,s,l,u=!0)=>{let d=t.createOscillator(),f=t.createGain(),p=t.createStereoPanner();d.type=o,d.frequency.value=n,d.detune.value=Math.sin(e*2.1)*5,f.gain.setValueAtTime(1e-4,e),f.gain.linearRampToValueAtTime(i,e+s),f.gain.exponentialRampToValueAtTime(4e-4,e+r),p.pan.value=l,d.connect(f).connect(p),p.connect(a),u&&p.connect(c),d.start(e),d.stop(e+r+.02)},u=(e,i,a,o,s,c,l=0)=>{let u=t.createBufferSource(),d=t.createBiquadFilter(),f=t.createGain(),p=t.createStereoPanner();u.buffer=n,d.type=c,d.frequency.value=i,d.Q.value=a,f.gain.setValueAtTime(s,e),f.gain.exponentialRampToValueAtTime(3e-4,e+o),p.pan.value=l,u.connect(d).connect(f).connect(p).connect(r),u.start(e,e*.37%.8,o+.02)},d=e=>e%1>=.5?e+.09:e,f=(t,n)=>((t-e)*4+d(n))*s4+.01;for(let n=e;n<e+g4;n++){let[e,i]=f4[n];for(let[e,t,r]of[[0,2.6,1],[2.5,1.5,.62]])i.forEach((i,a)=>{let o=f(n,e)+a*.014;l(o,d4(i),t*s4*1.25,.075*r,`sine`,.012,(a-1.5)*.22),l(o,d4(i)*2,t*s4*.8,.017*r,`triangle`,.006,(1.5-a)*.25)});l(f(n,0),d4(e),s4*1.9,.27,`sine`,.02,0,!1),l(f(n,2),d4(e+(n%2?7:12)),s4*1.4,.17,`sine`,.02,0,!1),l(f(n,3.5),d4(f4[(n+1)%c4][0]-1),s4*.45,.12,`sine`,.02,0,!1);for(let e of[i[0],i[2]])l(f(n,0),d4(e-12),s4*4.4,.022,`triangle`,.9,e%2?.5:-.5);for(let e of[0,2.5]){let i=f(n,e),a=t.createOscillator(),o=t.createGain();a.frequency.setValueAtTime(115,i),a.frequency.exponentialRampToValueAtTime(46,i+.1),o.gain.setValueAtTime(e?.24:.38,i),o.gain.exponentialRampToValueAtTime(5e-4,i+.24),a.connect(o).connect(r),a.start(i),a.stop(i+.26)}for(let e of[1,3])u(f(n,e),1900,.8,.15,.15,`bandpass`),u(f(n,e),6200,.6,.08,.05,`highpass`);for(let e=0;e<8;e++)for(let[t,r]of[[7200,.35],[9400,-.35]])u(f(n,e/2),t,14,e%2?.16:.1,e%2?.23:.12,`bandpass`,r)}for(let[t,n,r,i]of p4){if(t<e||t>=e+g4)continue;let a=f(t,n),o=Math.max(1.1,i*s4*1.5);l(a,d4(r),o,.1,`sine`,.004,.12),l(a,d4(r)*2.76,.3,.018,`sine`,.002,-.2),l(a,d4(r)*2,o*.5,.022,`sine`,.003,.2)}return t.startRendering()}var y4=matchMedia(`(pointer: coarse)`).matches,b4=y4?.55:1,x4=1.5,S4=class{ctx=null;master;song=_4().catch(()=>null);engine;jet;jetting=!1;wind;tyres;rail;windTone;track=null;muted=!1;kind=`offroad`;revving=0;car(e,t=!1){e!==this.kind&&(this.kind=e,this.ctx&&this.engine?.swap(e)),t&&(this.revving=x4)}prepare(){}async unlock(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext(y4?{latencyHint:`balanced`}:{}),t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=e.createDynamicsCompressor();n.threshold.value=-8,n.knee.value=4,n.ratio.value=12,n.attack.value=.002,n.release.value=.12,n.connect(t(h4,e.destination)),this.master=t(+!this.muted,n),e.resume(),this.engine=new o4(e,this.master,this.kind);let r=(n,r,i,a)=>{let o=e.createBufferSource(),s=e.createBiquadFilter(),c=t(0,this.master);return o.buffer=n,o.loop=!0,E2(s),s.type=r,s.frequency.value=i,s.Q.value=a,o.connect(s).connect(c),o.start(),[c,s]},i=m4(e,4,!0),a=m4(e,2);[this.wind,this.windTone]=r(i,`lowpass`,420,.4),[this.tyres]=r(a,`bandpass`,720,.5),[this.rail]=r(a,`bandpass`,2300,1.6),[this.jet]=r(a,`bandpass`,1700,.45);let o=await this.song;if(!o)return;let s=e.createBufferSource(),c=t(0,this.master);s.buffer=o,s.loop=!0,s.loopEnd=u4,s.connect(c),s.start(),c.gain.linearRampToValueAtTime(.85,e.currentTime+2.5)}setMuted(e){this.muted=e,this.track,this.ctx&&this.master.gain.setTargetAtTime(+!e,this.ctx.currentTime,.06)}suspend(){this.track?.pause(),this.ctx?.suspend()}resume(){this.ctx&&this.track?.play().catch(()=>{}),this.ctx?.resume()}crash(e){let t=this.ctx;if(!t)return;let n=t.currentTime,r=(e,r)=>{let i=t.createGain();return i.gain.setValueAtTime(e,n),i.gain.exponentialRampToValueAtTime(.001,n+r),i.connect(this.master),i},i=t.createOscillator();i.frequency.setValueAtTime(150,n),i.frequency.exponentialRampToValueAtTime(36,n+.2),i.connect(r(.06+e*.74,.25+e*.3)),i.start(n),i.stop(n+.6),this.burst??=m4(t,1);for(let[i,a,o,s]of[[900,.7,.04+e*.6,.12+e*.3],[3400,3,e*.35,.1+e*.5]]){let e=t.createBufferSource(),c=t.createBiquadFilter();e.buffer=this.burst,c.type=`bandpass`,c.frequency.value=i,c.Q.value=a,e.playbackRate.value=.8+Math.random()*.4,e.connect(c).connect(r(Math.max(.01,o),s)),e.start(n),e.stop(n+.8)}}note(e,t,n,r,i=`triangle`,a=e){let o=this.ctx;if(!o)return;let s=o.createOscillator(),c=o.createGain(),l=o.currentTime+t;s.type=i,s.frequency.setValueAtTime(e,l),a!==e&&s.frequency.exponentialRampToValueAtTime(a,l+n),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(r,l+.008),c.gain.exponentialRampToValueAtTime(.001,l+n),s.connect(c).connect(this.master),s.start(l),s.stop(l+n+.05)}pick(e,t){let n=587.3*2**(([0,2,4,7,9][(e-1)%5]+12*Math.min(1,Math.floor((e-1)/5)))/12);this.note(n,0,.35,.2),this.note(n*2,.05,.3,.09,`sine`),t&&[1,1.26,1.5,2].forEach((e,t)=>this.note(880*e,.08+t*.07,.6,.16))}whoosh(e,t){let n=this.ctx;if(!n)return;this.burst??=m4(n,1);let r=n.createBufferSource(),i=n.createBiquadFilter(),a=n.createGain(),o=n.createStereoPanner(),s=n.currentTime;r.buffer=this.burst,i.type=`bandpass`,i.Q.value=1.1,i.frequency.setValueAtTime(1500,s),i.frequency.exponentialRampToValueAtTime(320,s+.4),o.pan.value=-e*.75,a.gain.setValueAtTime(.01,s),a.gain.linearRampToValueAtTime(t?.75:.45,s+.09),a.gain.exponentialRampToValueAtTime(.001,s+.45),r.connect(i).connect(a).connect(o).connect(this.master),r.start(s),r.stop(s+.5),t&&this.note(1174,.05,.4,.12)}click(e){this.note(e?880:587,0,.09,.09,`triangle`)}count(e){this.note(e?1046:523,0,e?.8:.22,.2,`square`),this.note(e?2093:1046,0,e?.8:.22,.07,`sine`)}boost(){this.note(150,0,.28,.4,`sine`,48),this.whoosh(0,!1)}takedown(){this.crash(1),this.note(70,0,.7,.4,`sine`,30),[392,523,784].forEach((e,t)=>this.note(e,.16+t*.07,.4,.13))}toss(){this.whoosh(0,!0),this.note(300,0,.16,.2,`sine`,620)}drop(){this.note(1318,0,.12,.12),this.note(880,.09,.3,.14)}zap(){this.note(1400,0,.55,.13,`sawtooth`,60),this.note(90,0,.6,.45,`sine`,32);for(let e=0;e<6;e++)this.note(1800-e*210,.03+e*.06,.04,.05,`square`)}glass(e){(e?[784,1175,1568,2349]:[2793,2349,1865]).forEach((t,n)=>this.note(t,n*.05,e?.7:.25,.1,`sine`))}alarm(){for(let e=0;e<3;e++)this.note(988,e*.13,.08,.1,`square`)}bells(){for(let e=0;e<26;e++)for(let t of[2093,2637,3520])this.note(t*(.99+Math.random()*.02),e*.145,.12,e%2?.02:.038,`sine`)}finish(){[523,659,784,1046].forEach((e,t)=>{this.note(e,t*.11,t===3?1.4:.35,.16),this.note(e/2,t*.11,.5,.09)})}horn(e){if(e===`bells`)for(let e=0;e<7;e++)for(let t of[2093,2793,3520])this.note(t,e*.12,.13,.04,`sine`);else if(e===`carol`){let e=0;for(let[t,n]of[[784,.24],[698,.08],[659,.16],[587,.16],[523,.16],[587,.16],[659,.16],[523,.3]])this.note(t,e,n+.05,.1,`square`),e+=n}else if(e===`goat`)for(let e=0;e<11;e++)this.note(e%2?410-e*6:470-e*6,e*.062,.08,.13,`sawtooth`);else this.note(415,0,.32,.1,`square`),this.note(523,0,.32,.1,`square`)}burst=null;repair(){let e=this.ctx;e&&[659.3,880,1318.5].forEach((t,n)=>{let r=e.createOscillator(),i=e.createGain(),a=e.currentTime+n*.09;r.type=`triangle`,r.frequency.value=t,i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(.22,a+.01),i.gain.exponentialRampToValueAtTime(.001,a+.7),r.connect(i).connect(this.master),r.start(a),r.stop(a+.75)})}update(e,t,n,r,i,a,o){if(!this.windTone)return;let s=this.ctx.currentTime,c=(e,t)=>T2(e,t,s,.09);a&&(this.revving=0);let l=this.revving=Math.max(0,this.revving-o);if(l){let e=l>x4*.55;this.engine.update(e?8.6:0,+!!e,!1,l>.25,o)}else this.engine.update(e,t,i,a,o);c(this.jet.gain,i?.2*b4:0),this.jetting&&!i&&a&&this.whoosh(0,!1),this.jetting=i,c(this.wind.gain,(.05+e*.011)*b4),c(this.windTone.frequency,260+e*32),c(this.tyres.gain,e*.0016+Math.min(1,r*2)*Math.min(1,e/14)*.2),c(this.rail.gain,n*.12)}},C4=Math.PI/180;function w4(e,t,n=0){let r=e*C4,i=t*C4,a=n*C4,o=-Math.cos(r)*Math.sin(i),s=Math.sin(r);return-Math.asin(J(o*Math.cos(a)-s*Math.sin(a),-1,1))/C4}var T4={dead:1.5,full:24,rest:10};function E4(e){let t=J((Math.abs(e)-T4.dead)/(T4.full-T4.dead),0,1);return t?-Math.sign(e)*t**1.25:0}var e3=class e{changed;steer=0;live=!1;rest=0;slow=0;now=0;on=!1;asking=null;woke=[];constructor(e){this.changed=e}static get possible(){return isSecureContext&&`DeviceOrientationEvent`in window}ask(){return this.live?Promise.resolve(!0):e.possible?this.asking??=this.start().catch(()=>!1).finally(()=>this.asking=null):Promise.resolve(!1)}async start(){let e=DeviceOrientationEvent;return e.requestPermission&&await e.requestPermission()!==`granted`?!1:(this.on||(this.on=!0,addEventListener(`deviceorientation`,e=>this.read(e))),await Promise.race([new Promise(e=>this.woke.push(e)),new Promise(e=>setTimeout(e,1200))]),this.live)}centre(){this.rest=J(this.slow,-T4.rest,T4.rest)}read(e){if(e.beta===null||e.gamma===null)return;let t=w4(e.beta,e.gamma,screen.orientation?.angle??window.orientation??0);if(!this.live){this.live=!0,this.now=this.slow=t,this.centre();for(let e of this.woke.splice(0))e()}this.now+=(t-this.now)*.5,this.slow+=(t-this.slow)*.03,this.steer=E4(this.now-this.rest),this.changed()}},t3=56,n3=.36,r3=class e{pedals;onKey;steer=0;faster=!1;slower=!1;handbrake=!1;nos=!1;cruise=0;glide=!1;tilt=new e3(()=>this.read());wantTilt=!0;live=!1;onTouch=()=>{};up=!1;down=!1;last=0;wait=0;taps=0;step=5;gas=0;static STEP=5;static TAP=10;static LOW=30;static HIGH=200;keys=new Set;halves=new Map;thumb=null;sx=0;sy=0;feet=new Map;constructor(t,n,r){this.pedals=n,this.onKey=r,addEventListener(`keydown`,t=>{t.target instanceof HTMLInputElement||t.metaKey||t.ctrlKey||t.altKey||(/^(Arrow|Space)/.test(t.code)&&!t.target.closest?.(`button,a,ol`)&&t.preventDefault(),t.repeat||this.onKey(t.code),this.keys.add(t.code),this.step=e.STEP,this.read())}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),this.read()}),addEventListener(`blur`,()=>this.clear()),t.addEventListener(`pointerdown`,n=>{if(n.pointerType!==`mouse`&&this.live){if(t.setPointerCapture(n.pointerId),this.tilting){let t=n.clientY<innerHeight/2?1:-1;this.halves.set(n.pointerId,t),this.step=e.TAP,this.cruise&&(this.taps+=t),this.onTouch(n.clientX,n.clientY,t)}else this.thumb||(this.thumb={id:n.pointerId,x:n.clientX,y:n.clientY},this.sx=this.sy=0);this.read()}}),t.addEventListener(`pointermove`,e=>{let t=this.thumb;if(t?.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y,i=Math.hypot(n,r);if(i>t3){let a=t3/i;t.x=e.clientX-n*a,t.y=e.clientY-r*a,n*=a,r*=a}this.sx=n/t3,this.sy=-r/t3,this.read()});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])t.addEventListener(e,e=>{let t=this.halves.delete(e.pointerId);this.thumb?.id===e.pointerId&&(this.drop(),t=!0),t&&this.read()});let i=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest(`[data-pedal]`)?.dataset.pedal,a=e=>{let t=i(e);t&&this.feet.get(e.pointerId)!==t&&(this.feet.set(e.pointerId,t),this.read())};n.addEventListener(`pointerdown`,e=>{e.preventDefault(),n.setPointerCapture(e.pointerId),a(e)}),n.addEventListener(`pointermove`,e=>{this.feet.has(e.pointerId)&&a(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])n.addEventListener(e,e=>{this.feet.delete(e.pointerId),this.read()});for(let e of[t,n])e.addEventListener(`contextmenu`,e=>e.preventDefault())}get tilting(){return this.wantTilt&&this.tilt.live}setCruise(e){this.cruise=e?this.round(e):0,this.taps=0,this.glide=!1,this.last=+this.up-this.down,this.wait=1/0,this.read()}round(t){let n=e.STEP;return J(Math.round(t/n)*n,e.LOW,e.HIGH)}tick(t,n){if(!this.cruise)return!1;let r=+this.up-this.down,i=this.cruise,a=this.taps;if(this.taps=0,this.gas)return this.cruise=this.round(n),this.glide=!1,!1;if(a)this.last=r,this.wait=.4;else if(r!==this.last){if(this.last=r,this.wait=.4,this.halves.size)return!1}else if(!r||(this.wait-=t)>0)return!1;else this.wait=this.step===e.TAP?.16:.11;return this.cruise=this.round(i+(a||r)*this.step),this.cruise<i&&(this.glide=!1),this.read(),this.cruise!==i}drop(){this.thumb=null,this.sx=this.sy=0}clear(){this.keys.clear(),this.halves.clear(),this.feet.clear(),this.taps=0,this.drop(),this.read()}read(){let e=(...e)=>e.some(e=>this.keys.has(e)),t=[...this.feet.values()],n=e=>t.includes(e),r=Math.sign([...this.halves.values()].reduce((e,t)=>e+t,0)),i=Math.abs(this.sx)<.1?0:(this.sx-Math.sign(this.sx)*.1)/.75;this.gas=Math.abs(this.sy)>n3?Math.sign(this.sy):0,this.steer=J(+!!e(`KeyA`,`ArrowLeft`)-!!e(`KeyD`,`ArrowRight`)-i+(this.tilting?this.tilt.steer:0),-1,1),this.up=e(`KeyW`,`ArrowUp`)||r>0,this.down=e(`KeyS`,`ArrowDown`)||r<0,this.faster=this.gas>0||!this.cruise&&(this.up||t.length>0),this.slower=this.gas<0||!this.cruise&&this.down,this.handbrake=e(`Space`)||n(`drift`),this.nos=(e(`ShiftLeft`,`ShiftRight`)||n(`boost`))&&!this.down&&this.gas>=0,n(`boost`)&&this.cruise&&(this.glide=!0);for(let e of this.pedals.children)e.classList.toggle(`down`,n(e.dataset.pedal))}},i3=class{travel=0;shot=null;size=new H;ahead=new U;hidden=[];uniforms={uShot:{value:null},uTo:{value:new H},uView:{value:new H(1,1)},uSize:{value:new H(1,1)},uTravel:{value:0},uUp:{value:3}};quad=new yi;constructor(){let e=new go;e.setAttribute(`position`,new K(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let t=new ys(e,new hd({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1,vertexShader:`varying vec2 vAt; void main(){ vAt = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
uniform sampler2D uShot; uniform vec2 uTo, uView, uSize; uniform float uTravel, uUp; varying vec2 vAt;
void main(){
  vec2 r = vAt - uTo, a = r*uView;
  // One over the distance to whatever is here: the road below, the banks and trees beside.
  float side = abs(a.x)/6.5 * (1.-smoothstep(.4, 1.3, a.y/(abs(a.x)+.02)));
  float s = uTravel*max(max(-a.y, 0.)/uUp, side); s = .17*(1.-exp(-s/.17));
  float px = length(r*uSize)*.5*s; if (px < 1.) discard;
  float n = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), lod = max(log2(px/8.), 0.);
  vec3 c = vec3(0.);
  for (int i = 0; i < 8; i++) { float t = (float(i)+n)/8.-.5; c += textureLod(uShot, (uTo + r*(1.+s*t))*.5+.5, lod).rgb; }
  gl_FragColor = vec4(c*.125, 1.);
}`}));t.frustumCulled=!1,this.quad.add(t)}aim(e,t,n,r){let i=this.uniforms,a=this.ahead.set(Math.sin(t)*Math.cos(n),Math.sin(n),Math.cos(t)*Math.cos(n)).multiplyScalar(100).add(e.position);e.updateMatrixWorld(),a.project(e),i.uTo.value.set(a.x,a.y);let o=Math.tan(e.fov*Math.PI/360);i.uView.value.set(o*e.aspect,o),i.uUp.value=Math.max(1.5,r)}draw(e,t,n,r,i=!1){if(this.travel<.02&&!i){e.render(t,n);return}let a=this.uniforms,s=e.getDrawingBufferSize(this.size),l=this.hidden;if(!this.shot||this.shot.image.width!==s.x||this.shot.image.height!==s.y){this.shot?.dispose();let e=this.shot=new uc(s.x,s.y);e.generateMipmaps=!0,e.minFilter=c,e.magFilter=o,a.uShot.value=e,a.uSize.value.copy(s)}a.uTravel.value=this.travel,l.length=0;for(let e of r)e.visible&&(e.visible=!1,l.push(e));e.render(t,n);for(let e of l)e.visible=!0;e.copyFramebufferToTexture(this.shot);let u=e.getContext(),d=e.properties.get(this.shot).__webglTexture;e.state.activeTexture(u.TEXTURE0),e.state.bindTexture(u.TEXTURE_2D,d),u.generateMipmap(u.TEXTURE_2D),e.state.unbindTexture(),e.autoClear=!1,e.render(this.quad,n);let f=l.slice();l.length=0;for(let e of t.children)e.visible&&!f.includes(e)&&(e.visible=!1,l.push(e));e.render(t,n);for(let e of l)e.visible=!0;e.autoClear=!0}},a3=class{apply;scale=1;time=0;frames=0;slow=0;good=0;drops=0;times=[];constructor(e){this.apply=e}push(e){if(e>250||(this.time+=e,this.frames++,this.times.push(e),e>21&&this.slow++,this.time<900))return;let t=this.time/this.frames,n=this.slow/this.frames;this.times.sort((e,t)=>e-t),this.time=this.frames=this.slow=0;let r=this.times[this.times.length>>1];this.times.length=0,this.scale<=.6&&r>30||(t>19.5&&n>.25&&this.scale>.55?(this.scale=Math.max(.55,this.scale*(t>28?.75:.87)),this.good=0,this.drops++,this.apply(this.scale)):n<.03&&this.scale<1&&this.drops<4&&++this.good>7&&(this.scale=Math.min(1,this.scale*1.1),this.good=0,this.apply(this.scale)))}},o3=2.65,s3=3.85,c3=7,l3=[[1.8,.8,.8],[2.1,.88,1.25]],u3=[1.98,.86,1],d3={lose:.1,hurt:9},f3={rear:8,rearBoost:3,side:2.4,sideBoost:.6},p3=3.2,m3=class{route;cars=[];rng=w0(31);p=ry();bump=0;crash=null;passes=[];takedowns=[];thuds=[];bait=-1;constructor(e,t=7){this.route=e;for(let e=0;e<t;e++)this.cars.push({s:-999,d:0,v:0,pace:9,dir:e%5<3?1:-1,kind:+(e%3==2),tint:e%6,braking:!1,slide:0,side:0,turn:0,turnRate:0,out:!1,rest:0,ahead:!0,roll:0,rollRate:0,quiet:0,dent:[0,0,0,0],x:0,y:-99,z:0,yaw:0,pitch:0,spin:0,down:!1,h:0,ground:0,rise:0,flip:0,flipRate:0})}reset(e,t=31){this.bait=-1,this.rng=w0(t),this.passes.length=this.takedowns.length=this.thuds.length=0;let n=e+85,r=e+150;this.bump=0,this.crash=null;for(let e of this.cars)this.place(e,e.dir>0?n:r),e.dir>0?n+=this.rng.range(80,125):r+=this.rng.range(130,200)}place(e,t){e.s=t,e.pace=e.dir>0?this.rng.range(8,10.5):this.rng.range(9.5,12),e.v=e.pace,e.d=-e.dir*o3,e.slide=e.side=e.turn=e.turnRate=e.roll=e.rollRate=e.rest=e.quiet=0,e.out=e.down=!1,e.rise=e.flip=e.flipRate=0,e.ahead=!0,e.dent.fill(0),e.tint=Math.floor(this.rng.next()*6),this.settle(e)}settle(e){let t=this.route.at(e.s,e.d,this.p);if(e.x=t.x,e.y=t.y,e.z=t.z,e.yaw=Math.atan2(t.tx*e.dir,t.tz*e.dir)+e.turn,e.pitch=Math.atan(t.grade)*e.dir*Math.cos(e.turn),e.ground=t.y,e.down){let n=J((Math.abs(e.d)-ty)/2.5,0,1);n>0&&(e.ground+=(this.route.height(t.x,t.z)-t.y)*n),e.y=e.ground+e.h}}update(e,t){let n=this.route.length;this.bump=S0(this.bump,0,5,t);for(let r of this.cars){let i=r.s-e.s;if(r.ahead&&i<0){r.ahead=!1;let t=Math.abs(r.d-e.d)-u3[1]-l3[r.kind][1];r.quiet<=0&&!r.down&&t<1.25&&e.speed-(r.out?r.slide:r.dir*r.v)>7&&this.passes.push({clear:t,side:Math.sign(r.d-e.d)})}if(i<-45&&!(this.bait>0&&!r.down&&(this.bait-r.s)*r.dir>0&&Math.abs(this.bait-r.s)<50)||r.dir<0&&r.s<12||r.s<0){this.respawn(r,e);continue}if(r.quiet-=t,r.rollRate+=(-r.roll*90-r.rollRate*7)*t,r.roll+=r.rollRate*t,r.down){this.fly(r,t);continue}if(r.out){this.tumble(r,t),this.touch(r,e),this.settle(r);continue}let a=r.pace,o=Math.abs(this.route.k[J(Math.floor(r.s+r.dir*8),0,this.route.n-1)]);o>.012&&(a=Math.min(a,Math.sqrt(3.2/o)));let s=r.dir>0&&r.s>n-175;s&&(a=Math.min(a,Math.max(0,(n-118-r.s)*.3)));for(let e of this.cars)if(e!==r&&e.dir===r.dir){let t=(e.s-r.s)*r.dir;t>0&&t<16&&Math.abs(e.d-r.d)<2.2&&(a=Math.min(a,e.v*J((t-6)/8,0,1)))}r.dir>0&&i<0&&i>-18&&Math.abs(e.d-r.d)<1.98&&(a=Math.min(a,e.speed*J((-i-6)/8,0,1)));let c=Math.max(1,e.speed-r.dir*r.v),l=i>-8&&i<Math.max(28,c*p3);r.dir<0&&l&&e.d>.3&&i>0&&(a=Math.min(a,5)),r.dir<0&&i>0&&i<30&&e.speed<6&&Math.abs(e.d-r.d)<2.1&&(a=Math.min(a,J((i-7)*.5,0,12))),r.braking=a<r.v-.6,r.v=Math.max(0,r.v+J((a-r.v)*1.5,-7,2.5)*t);let u=-r.dir*(s?4.6:l?s3+.8999999999999999*J((e.speed-15)/8,0,1):o3);r.side=S0(r.side,0,2.5,t),r.turnRate=S0(r.turnRate,0,4,t),r.turn=S0(r.turn+r.turnRate*t,0,2,t);let d=S0(r.d,u,l?2.2:.7,t)-r.d,f=Math.min(2.4,.4+r.v*.22)*t;r.d=J(r.d+J(d,-f,f)+r.side*t,-5.1,5.1),r.s+=r.dir*r.v*t,r.spin=(r.spin+r.v/.33*t)%(Math.PI*2),this.touch(r,e),this.settle(r)}}blast(e,t,n=14,r=!0){if(e.down||e.y<-50)return;let i=Math.sign(e.d)||1;this.wreck(e,t,e.dir*e.v+6,i,i*-1.5,n),r||this.takedowns.pop(),this.thuds.push({x:e.x,y:e.y+.6,z:e.z,force:.6})}ahead(e,t){let n=null;for(let r of this.cars)!r.down&&r.y>-50&&r.s>e+3&&r.s<e+t&&(!n||r.s<n.s)&&(n=r);return n}respawn(e,t){let n=this.route.length,r=e.dir>0?n-260:n-130,i=t.s+270+this.rng.next()*60,a=Math.max(e.dir>0?72:120,t.speed*p3);for(let n of this.cars)n!==e&&n.dir===e.dir&&n.s>t.s&&(i=Math.max(i,n.s+a));i>r||i>t.s+620?(e.s=-999,e.y=-99):this.place(e,i)}tumble(e,t){let[n,r]=l3[e.kind],i=Math.hypot(e.slide,e.side),a=Math.max(0,i-c3*t)/Math.max(i,1e-6);e.slide*=a,e.side*=a,e.s+=e.slide*t,e.d+=e.side*t,e.turn+=e.turnRate*t,e.turnRate=S0(e.turnRate,0,i>3?.7:4,t),e.v=0,e.braking=!0,e.spin+=e.slide*e.dir*Math.cos(e.turn)*t/.33;let o=ty-.12-Math.abs(Math.cos(e.turn))*r-Math.abs(Math.sin(e.turn))*n;if(Math.abs(e.d)>o){let t=Math.sign(e.d);e.d=t*o,e.side*t>0&&(e.side*t>2&&(e.rollRate+=t*1.2,e.dent[t*e.dir>0?2:3]=Math.min(1,e.dent[t*e.dir>0?2:3]+.4)),e.side*=-.35,e.turnRate*=-.5)}for(let t of this.cars)if(t!==e&&Math.abs(t.s-e.s)<3.8&&Math.abs(t.d-e.d)<1.7&&e.quiet<=0){let n=e.slide-(t.out?t.slide:t.dir*t.v);if(n*(Math.sign(t.s-e.s)||1)>1.5){let r=l3[e.kind][2],i=l3[t.kind][2],a=1.3*n/(1/r+1/i);e.slide-=a/r,this.throw(t,a/i,0,(t.d-e.d)*.6,Math.abs(n)),e.quiet=.3}}if(i<.4){e.rest+=t;let n=C0(e.turn);e.rest>2.5&&Math.abs(n)<.6&&Math.abs(e.d+e.dir*o3)<3.4&&(e.out=!1,e.turn=n,e.v=e.slide=e.side=0)}else e.rest=0}fly(e,t){e.rise-=14*t,e.h+=e.rise*t;let n=e.h<=.02,r=Math.hypot(e.slide,e.side);if(n){e.h=0,e.rise<-2.5?(this.thuds.push({x:e.x,y:e.y,z:e.z,force:J(-e.rise/14,.15,.6)}),e.rise*=-.34,e.flipRate*=.7,e.slide*=.82,e.side*=.65):e.rise=0;let n=Math.max(0,r-9*t)/Math.max(r,1e-6);e.slide*=n,e.side*=n,r*=n}n&&(r<5||Math.abs(e.flipRate)<2)?(e.flipRate=0,e.flip=S0(e.flip,Math.round(e.flip/Math.PI)*Math.PI,7,t)):e.flip+=e.flipRate*t,e.turn+=e.turnRate*t,n&&(e.turnRate=S0(e.turnRate,0,2.5,t)),e.s=J(e.s+e.slide*t,1,this.route.length-1),e.d=J(e.d+e.side*t,-26,26);let i=Math.sign(e.d),a=l3[e.kind][1];Math.abs(e.d)>6.5-a&&Math.abs(e.d)<6.5&&e.h<.5&&e.rise<=0&&(e.d=i*(ty-a),e.side*i>0&&(e.side*i>2&&this.thuds.push({x:e.x,y:e.y,z:e.z,force:.4}),e.side*=-.3)),this.settle(e)}wreck(e,t,n,r,i,a){e.down=e.out=!0,e.braking=!1,e.h=.03,e.slide=n,e.side=r*(6.5+Math.min(3,a*.12)),e.rise=6.4+Math.min(2.4,a*.1),e.flipRate=-r*e.dir*(6+Math.min(4,a*.2)),e.turnRate=J(i,-3,3),e.dent.fill(.8),e.quiet=9,this.takedowns.push({boosted:t.boosting,behind:e.s<t.s-3})}throw(e,t,n,r,i){let a=e.out?e.slide:e.dir*e.v,o=+(t*e.dir>0);e.dent[o]=J(e.dent[o]+i/22,0,1),e.rollRate+=J(n*.35+r*.5,-3,3),!e.out&&Math.abs(t)<3.2?(e.v=J((a+t)*e.dir,0,20),e.side+=n,e.turnRate+=J(r,-1,1)):(e.out=!0,e.rest=0,e.slide=a+t,e.side+=n,e.turnRate=J(e.turnRate+r,-7,7))}touch(e,t){let[n,r,i]=l3[e.kind],a=Math.abs(Math.cos(e.turn)),o=Math.abs(Math.sin(e.turn)),s=u3[0]+n*a+r*o,c=u3[1]+r*a+n*o*.85,l=e.s-t.s,u=e.d-t.d,d=s-Math.abs(l),f=c-Math.abs(u);if(d<=0||f<=0)return;let p=this.route.at(t.s,0,this.p),m=C0(t.course-Math.atan2(p.tx,p.tz)),h=t.speed*Math.cos(m),g=t.speed*Math.sin(m)+t.push,_=e.out?e.slide:e.dir*e.v,v=Math.sign(l)||1,y=Math.sign(u)||(t.d>0?-1:1),b=(h-_)*v,x=1/(1+1/i),S=b>.5&&d<Math.max(.35,b*.075)&&f>.16,C,w=Math.max(0,(g-e.side)*y),T=f3,E=t.globe>0,D=t.boosting||E,O=e.dir<0&&S&&v>0;if((e.quiet<=0||E)&&!t.out&&(E||(O?D:S?v>0&&b>(D?T.rearBoost:T.rear/t.ram):w>(D?T.sideBoost:T.side/t.ram)&&(e.dir>0||D||!e.out)))){let n=1.35*b*x;S&&v>0?(O&&!E?(t.lose(h*d3.lose),t.damage.wear(0,d3.hurt/t.damage.tough)):t.lose(n*(D?0:.2)),D||t.damage.hit(0,b*.2),this.wreck(e,t,h+3+Math.min(6,b*.15),Math.sign(e.d)||y,J(-u/c*n*.22,-3,3),b)):(t.push-=y*w*.35,this.wreck(e,t,Math.max(_,h*.85)+2,y,y*-1.5,w*3));let r=this.route.at(t.s+(S?u3[0]:J(l,-1.5,1.5)),t.d+(S?u*.5:y*u3[1]),this.p);this.bump=1,this.crash={force:J((S?b:w*4)/26,.55,1),x:r.x,y:r.y+.5,z:r.z,side:y,front:S,won:!0};return}if(S&&e.quiet>0){e.s=t.s+v*s,e.out?e.slide=v*Math.max(e.slide*v,h*v):e.dir===v&&(e.v=Math.max(e.v,h*v));return}if(S){let n=1.35*b*x,r=J(-u/c*v*n*.22,-6,6);C=b,v>0?t.lose(n*.55):t.speed+=n*.5,t.kick+=J(-y*v*Math.abs(u/c)*n*.055,-.9,.9),t.push-=y*Math.min(3.5,n*.1),this.throw(e,n/i*v,y*Math.min(7,1.2+n*.2),r,b),e.s=t.s+v*s}else{let n=Math.max(0,(g-e.side)*y),r=1.35*Math.max(n,1)*x;C=n+Math.abs(h-_)*.07,t.push-=y*r;let a=Math.min(1.5,Math.abs(h-_)*.03);e.quiet<=0?(t.lose(a),this.throw(e,0,y*(r/i+.8),J(-y*v*(.4+n*.25),-2,2),0),e.dent[-y*e.dir>0?2:3]=J(e.dent[-y*e.dir>0?2:3]+C/10,0,1)):e.side+=y*r*.3,t.slide(-y*f*.5),e.d=J(e.d+y*f*.5,-5.4,5.4)}if(e.quiet>0)return;e.quiet=.45,t.damage.hit(S?v>0?0:1:y>0?2:3,C);let k=J(C/26,.12,1);if(this.bump=Math.max(this.bump,k),!this.crash||this.crash.force<k){let e=this.route.at(t.s+(S?v*u3[0]:J(l,-1.5,1.5)),t.d+(S?u*.5:y*u3[1]),this.p);this.crash={force:k,x:e.x,y:e.y+.5,z:e.z,side:y,front:S&&v>0}}}},h3=[0xd9dee8,9376304,2574699,0xe2d3b4,3103306,3816776].map(e=>new G(e)),g3=[{f:1.13,r:-1.08,w:.31,lx:.58,ly:.64,lz:1.7,tz:-1.66,ty:.71},{f:1.32,r:-1.3,w:.34,lx:.62,ly:.74,lz:1.93,tz:-2.08,ty:.88}],_3=class{traffic;glow;group=new di;pose=[];more=[];tint=[];dent=[];geo=[];floor;lamps;g3=[0,0,0];constructor(e,t,n){this.traffic=t,this.glow=n;let r=t.cars.length,i=e=>{let t=new Cs(new Float32Array(r*e),e);return t.setUsage(gt),t};p2(e).forEach((e,t)=>{let n=new Sf,r=g3[t];n.index=e.index;for(let t in e.attributes)n.setAttribute(t,e.attributes[t]);n.setAttribute(`aPose`,this.pose[t]=i(4)),n.setAttribute(`aMore`,this.more[t]=i(4)),n.setAttribute(`aDent`,this.dent[t]=i(4)),n.setAttribute(`aTint`,this.tint[t]=i(3)),this.geo.push(n);let a=new ys(n,new hd({uniforms:{...X,uLivery:{value:y2},uPlate:{value:-9},uScan:{value:-1}},defines:{TRAFFIC:1,DENTY:t?`1.0`:`.8`},fragmentShader:b2,vertexShader:`${uy}
${_2} attribute float aMat; attribute vec4 aPose, aMore, aDent; attribute vec3 aTint; varying vec3 vP, vN, vL, vM, vTint, vHere; varying float vId, vStop;
        void main(){
          vec3 p = position, n = normal.xyz; float id = aMat; vM = n; vL = p; vDent = aDent;
          if (id > 31.) { id -= 32.; float z0 = p.z > 0. ? ${r.f.toFixed(2)} : ${r.r.toFixed(2)}; vec2 q = vec2(p.y-${r.w.toFixed(2)}, p.z-z0); float c = cos(aMore.x), s = sin(aMore.x); mat2 R = mat2(c,s,-s,c); q = R*q; n.yz = R*n.yz; p.y = q.x+${r.w.toFixed(2)}; p.z = q.y+z0; vM = vec3(0.,1.,0.); }
          else if (dot(aDent,aDent) > 0.) { n = dented(p,normalize(n)); p = crumple(p); }
          { float r = aMore.z, k = ${t?`.98`:`.72`}*min(1.,abs(r)*1.2); mat2 R = mat2(cos(r),sin(r),-sin(r),cos(r)); p.y -= k; p.xy = R*p.xy; p.y += k+abs(sin(r))*.08*step(.5,abs(r)); n.xy = R*n.xy; }
          float a = aMore.y; mat2 T = mat2(cos(a),sin(a),-sin(a),cos(a)); p.zy = T*p.zy; n.zy = T*n.zy;
          float y = aPose.w; mat2 Y = mat2(cos(y),-sin(y),sin(y),cos(y)); p.xz = Y*p.xz; n.xz = Y*n.xz;
          vP = p+aPose.xyz; vN = n; vId = id; vTint = aTint; vHere = vec3(.12); vStop = aMore.w; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.);
        }`}));a.frustumCulled=!1,this.group.add(a)});let a=new id(9,26);a.rotateX(-Math.PI/2),a.translate(0,.045,7);let o=new Sf;o.index=a.index,o.setAttribute(`position`,a.attributes.position),o.setAttribute(`aPose`,this.floor=i(4)),o.setAttribute(`aTilt`,this.tilt=i(1)),o.instanceCount=r;let s=new ys(o,new hd({uniforms:X,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,blending:5,blendSrc:201,blendDst:205,vertexShader:`${uy} attribute vec4 aPose; attribute float aTilt; varying vec2 vQ; varying float vF; void main(){ vQ = position.xz; vec3 p = position; p.y += p.z*aTilt; float y = aPose.w; p.xz = mat2(cos(y),-sin(y),sin(y),cos(y))*p.xz; p += aPose.xyz; float d = distance(p,cameraPosition)*uFog; vF = exp(-d*d); gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`uniform float uHead; varying vec2 vQ; varying float vF; void main(){ vec2 e = max(abs(vQ)-vec2(.5,1.4),0.); float s = exp(-dot(e,e)*3.6)*.8; float w = abs(abs(vQ.x)/(1.+max(vQ.y,0.)*.11)-.62); float b = exp(-w*w*2.2)*smoothstep(1.7,4.5,vQ.y)*smoothstep(20.,6.,vQ.y); gl_FragColor = vec4(vec3(1.,.82,.58)*b*.17*vF*uHead, s*vF); }`}));s.frustumCulled=!1,s.renderOrder=1;let c=new Cy;for(let e=0;e<r;e++){for(let e=0;e<2;e++)c.add(0,-99,0,Z.ivory,1.9,3);for(let e=0;e<2;e++)c.add(0,-99,0,Z.crimson,1.1,0)}this.lamps=c.build(),this.lamps.frustumCulled=!1,this.lamps.geometry.attributes.position.setUsage(gt),this.group.add(s,this.lamps)}tilt;update(){let e=[0,0],t=this.lamps.geometry.attributes.position,n=this.lamps.geometry.attributes.aColor,r=0;for(let i of this.traffic.cars){let a=g3[i.kind],o=Math.sin(i.yaw),s=Math.cos(i.yaw),c=Math.tan(i.pitch),l=Math.cos(i.pitch),u=Math.sin(i.pitch);this.floor.setXYZW(r,i.x,i.down?-99:i.y,i.z,i.yaw),this.tilt.setX(r,c);for(let e=0;e<4;e++){let c=(e%2?-1:1)*(e<2?a.lx:a.lx+.08),d=e<2?a.lz+.03:a.tz-.03,f=e<2?a.ly:a.ty,p=d*l-f*u,m=i.down||i.out&&Math.sin(X.uTime.value*9)<0,h=i.out?Z.gold:e<2?Z.ivory:Z.crimson;t.setXYZ(r*4+e,i.x+c*s+p*o,m?-99:i.y+d*u+f*l,i.z-c*o+p*s),n.setXYZ(r*4+e,h.r,h.g,h.b)}if(r++,i.y<-50)continue;let d=e[i.kind]++,f=h3[i.tint];this.pose[i.kind].setXYZW(d,i.x,i.y,i.z,i.yaw),this.more[i.kind].setXYZW(d,-i.spin,i.pitch,i.roll+i.flip,+!!i.braking),this.dent[i.kind].setXYZW(d,i.dent[0],i.dent[1],i.dent[2],i.dent[3]),this.tint[i.kind].setXYZ(d,f.r,f.g,f.b)}for(let t=0;t<2;t++)this.geo[t].instanceCount=e[t],this.pose[t].needsUpdate=this.more[t].needsUpdate=this.tint[t].needsUpdate=this.dent[t].needsUpdate=!0;this.floor.needsUpdate=this.tilt.needsUpdate=t.needsUpdate=n.needsUpdate=!0,this.glow,this.g3}},v3=150,y3=220,b3=class{group=new di;pos;info;head=0;last=0;started=!1;pp;pv;born;next=0;due=0;constructor(){let e=new go,t=[],n=(e,t)=>{let n=new K(new Float32Array(e*t),t);return n.setUsage(gt),n};for(let e=0;e<v3;e++)for(let n of[0,2]){let r=e*4+n,i=(e+1)%v3*4+n;t.push(r,i,r+1,r+1,i,i+1)}e.setAttribute(`position`,this.pos=n(600,3)),e.setAttribute(`aInfo`,this.info=n(600,3)),e.setIndex(t);let r=new ys(e,new hd({uniforms:{...X,uHeadS:this.now},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`${uy} uniform float uHeadS; attribute vec3 aInfo; varying vec3 vI; varying float vA; void main(){ vI = aInfo; float age = uHeadS-aInfo.y; vA = aInfo.z*smoothstep(${(v3*.6-2).toFixed(1)},20.,age)*step(-.5,age)*mix(.22,1.,uSnow); gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 vI; varying float vA; void main(){ if (vA < .01) discard; float e = smoothstep(1.,.72,abs(vI.x)); float t = fract(vI.y*4.5+abs(vI.x)*.55); float fw = fwidth(vI.y*4.5); float tread = mix(smoothstep(.2,.35,t)*smoothstep(.85,.7,t), .5, clamp(fw*1.6,0.,1.)); gl_FragColor = vec4(.012,.014,.034, vA*e*(.30+.34*tread)); }`}));r.frustumCulled=!1,r.renderOrder=1;let i=new go;i.setAttribute(`position`,this.pp=n(y3,3)),i.setAttribute(`aVel`,this.pv=n(y3,4)),i.setAttribute(`aBorn`,this.born=n(y3,1)),this.born.array.fill(-99);let a=new cc(i,new hd({uniforms:{...X,uScale:wy},transparent:!0,depthWrite:!1,vertexShader:`${dy.split(`/** Filmic`)[0].replace(`contour`,`unused`)} uniform float uScale; attribute vec4 aVel; attribute float aBorn; varying vec4 vC;
      void main(){ float w = fract(aVel.w), kind = floor(aVel.w); float t = uTime-aBorn, life = (kind == 2. ? 1.3 : .55)+w*.5, k = t/life; vec3 p = position+aVel.xyz*(1.-exp(-t*2.6))/2.6; p.y += kind == 2. ? t*.9 : kind == 1. ? -4.*t*t : .1*t-1.1*t*t*(1.-w*.6);
        vec4 v = viewMatrix*vec4(p,1.); gl_Position = k > 1. || t < 0. ? vec4(2.,2.,2.,1.) : projectionMatrix*v; gl_PointSize = min(uScale*(kind == 1. ? .13 : (.22+k*1.05)*(.6+w*.6)*(kind == 2. ? 1.3 : 1.))/max(-v.z,.5), 150.);
        vC = vec4(pow(uDust*(uAmbient*1.5+uMoon*.7+carLight(p,vec3(0.,1.,0.))*.7), vec3(.4545)), smoothstep(0.,.08,k)*(1.-k)*(kind == 2. ? .3 : mix(.22,.62,uSnow))); if (kind == 1.) vC = vec4(1.,.72-.4*k,.3-.3*k,1.-k); }`,fragmentShader:`varying vec4 vC; void main(){ float r = length(gl_PointCoord-.5)*2.; float a = smoothstep(1.,.1,r)*vC.a; if (a < .01) discard; gl_FragColor = vec4(vC.rgb,a); }`}));a.frustumCulled=!1,a.renderOrder=7,this.group.add(r),this.puffs=a}puffs;now={value:0};reset(){this.info.array.fill(0),this.info.needsUpdate=!0,this.started=!1}puff(e,t,n,r,i,a,o){let s=this.next=(this.next+1)%y3;this.pp.setXYZ(s,t,n,r),this.pv.setXYZW(s,i,a,o,e+Math.random()*.99),this.born.setX(s,X.uTime.value),this.pp.needsUpdate=this.pv.needsUpdate=this.born.needsUpdate=!0}burst(e,t,n,r,i,a){for(let o=0;o<16+a*50;o++){let s=()=>(Math.random()-.5)*(7+a*14);this.puff(+(o%5<2),e+s()*.06,t+Math.random()*.6,n+s()*.06,r+s(),1.5+Math.random()*(3+a*8),i+s())}}flurry(e,t,n){let r=()=>(Math.random()-.5)*1.6;this.puff(0,e,t,n,r(),.6,r())}smoke=0;steam(e,t){let n=Math.max(0,50-e.damage.condition)/50;for(this.smoke+=t*n*26;this.smoke>1;){this.smoke--;let t=Math.sin(e.yaw),n=Math.cos(e.yaw),r=(Math.random()-.5)*.8;this.puff(2,e.x+t*1.5+n*r,e.y+1.05,e.z+n*1.5-t*r,t*e.speed*.8,.8,n*e.speed*.8)}}update(e,t,n,r){let i=Math.sin(e.yaw),a=Math.cos(e.yaw),o=e.x+i*n,s=e.z+a*n,c=Math.tan(e.pitch),l=e.y+n*c+.03,u=(e,n=1)=>{for(let r=0;r<4;r++){let c=(r<2?t:-t)+(r%2?-.13:.13);this.pos.setXYZ(e*4+r,o+a*c,l,s-i*c),this.info.setXYZ(e*4+r,r%2?1:-1,this.now.value,n)}this.pos.needsUpdate=this.info.needsUpdate=!0};if(!this.started){this.started=!0,this.last=this.now.value=0,this.head=0;for(let e=0;e<v3;e++)u(e,0)}for(this.now.value+=e.speed*r,u(this.head),this.now.value-this.last>.6&&(this.last=this.now.value,this.head=(this.head+1)%v3,u(this.head)),u((this.head+1)%v3,0),this.due+=r*Math.max(0,e.speed-5)*(2.6+Math.abs(e.yawRate)*2.5+Math.abs(e.slip)*11)*(e.scrape>.2?1.5:1);this.due>1;){this.due--;let n=this.next=(this.next+1)%y3,r=n%2?1:-1,c=Math.random,u=e.speed,d=r*(t+(c()-.5)*.25);this.pp.setXYZ(n,o+a*d-i*.35,l+.08,s-i*d-a*.35);let f=r*(.5+c()*1.1)-e.yawRate*1.5,p=u*(.25+c()*.35);this.pv.setXYZW(n,i*p+a*f,.5+c()*(.8+u*.035),a*p-i*f,c()),this.born.setX(n,X.uTime.value),this.pp.needsUpdate=this.pv.needsUpdate=this.born.needsUpdate=!0}}},x3=[[330,-1.3],[650,1.2],[960,-1.2],[1290,1.3],[1610,-1.3],[1930,1.2],[2240,-1.2],[2490,0],[2830,1.2],[3160,-1.3],[3480,1.2],[3800,-1.2],[4120,1.3],[4440,-1.3],[4770,1.2],[5090,-1.2],[5430,0]],S3=class{used=x3.map(()=>!1);reset(){this.used.fill(!1)}collect(e,t,n){if(n){for(let n=0;n<x3.length;n++)if(!this.used[n]&&Math.abs(x3[n][0]-e)<2.6&&Math.abs(x3[n][1]-t)<2)return this.used[n]=!0,!0}return!1}},C3=class{route;repairs;group=new di;icon;ring;t={value:0};size=1;at=-1;p=ry();constructor(e,t){this.route=e,this.repairs=t;let n=new od(.2,.075,6,14,Math.PI*1.45);n.rotateZ(Math.PI*1.275),n.translate(0,.42,0);let r=new od(.14,.065,6,14);r.translate(0,-.44,0);let i=new gc(.15,.62,.1),a=new rd(.86,1),o=[],s=[],c=[];[n,r,i,a].forEach((e,t)=>{let n=e.index?e.toNonIndexed():e;t<3&&n.rotateZ(-.6);let r=n.attributes.position,i=n.attributes.normal;for(let e=0;e<r.count;e++){o.push(r.getX(e),r.getY(e),r.getZ(e)),s.push(i.getX(e),i.getY(e),i.getZ(e));let n=e%3;c.push(t<3?2:+(n===0),t<3?2:+(n===1),t<3?2:+(n===2))}});let l=new go,u=e=>new K(new Float32Array(e),3);l.setAttribute(`position`,u(o)),l.setAttribute(`normal`,u(s)),l.setAttribute(`aEdge`,u(c)),this.icon=new ys(l,new hd({transparent:!0,depthWrite:!1,blending:2,uniforms:{uT:this.t},vertexShader:`attribute vec3 aEdge; varying vec3 vE, vN, vV; void main(){ vE = aEdge; vN = mat3(modelViewMatrix)*normal; vec4 v = modelViewMatrix*vec4(position,1.); vV = v.xyz; gl_Position = projectionMatrix*v; }`,fragmentShader:`varying vec3 vE, vN, vV; void main(){ float f = 1.-abs(dot(normalize(vN),normalize(vV))); if (vE.x > 1.5) { gl_FragColor = vec4(mix(vec3(.16,.62,1.),vec3(.75,.95,1.),f*f),1.); return; } float e = min(vE.x,min(vE.y,vE.z)), w = fwidth(e); gl_FragColor = vec4(vec3(.12,.55,1.),smoothstep(w*1.6,0.,e)*.42+f*f*.22); }`}));let d=new id(3.6,3.6);d.rotateX(-Math.PI/2),this.ring=new ys(d,new hd({transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,uniforms:{uT:this.t},vertexShader:`varying vec2 vU; void main(){ vU = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vU; uniform float uT; void main(){ float r = length(vU), a = atan(vU.x,vU.y)/6.2832+.5; float ring = smoothstep(.045,.02,abs(r-.86))*step(.18,fract(a*24.+uT*.4)); float pulse = smoothstep(.12,0.,abs(r-fract(uT*.7)*.86))*(1.-r); gl_FragColor = vec4(.2,.7,1.,(ring+pulse*.6+smoothstep(.95,.1,r)*.3)*step(r,.92)); }`})),this.ring.renderOrder=3,this.icon.renderOrder=9,this.group.add(this.icon,this.ring)}update(e,t,n){this.t.value=t;let r=this.at>=0&&!this.repairs.used[this.at];if(this.at<0||x3[this.at][0]<e-14||x3[this.at][0]>e+420||!r&&this.size<.02){if(this.at=x3.findIndex((t,n)=>t[0]>e-14&&!this.repairs.used[n]),this.size=1,this.at>=0){let e=x3[this.at],t=this.route.at(e[0],e[1],this.p);this.ring.position.set(t.x,t.y+.05,t.z),this.ring.rotation.set(-Math.atan(t.grade),Math.atan2(t.tx,t.tz),0,`YXZ`),this.icon.position.set(t.x,t.y+1.1,t.z)}}else this.size=S0(this.size,+!!r,9,n);this.group.visible=this.at>=0&&x3[this.at][0]<e+210,this.group.visible&&(this.icon.rotation.y=t*1.8,this.icon.scale.setScalar(Math.max(.001,this.size)),this.icon.position.y=this.ring.position.y+1.08+Math.sin(t*2.2)*.1,this.ring.scale.setScalar(Math.max(.001,this.size)))}},w3=(e=new Date)=>e.getFullYear()*1e4+(e.getMonth()+1)*100+e.getDate();function T3(e){let t=w0(e*7919),n=[],r=(e,t)=>{let n=[];return r=>{let i=n.findIndex(e=>!r.includes(e));return i<0&&(n=e.map(e=>[t.next(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]),i=n.findIndex(e=>!r.includes(e))),n.splice(i,1)[0]}},i=r(o2,t),a=r(s2,t),o=r(av,w0(e*104729+7)),s=0;for(let e=130+t.range(0,40),r=0;e<_v-70;e+=t.range(130,180),r++){let c=x3.find(t=>Math.abs(t[0]-e)<12);if(c&&(e=c[0]+14),r&&r%2){let t=(s+e)/2,r=x3.find(e=>Math.abs(e[0]-t)<12);r&&(t=r[0]+(t<r[0]?-14:14));let i=[];for(let e of[-3.4,0,3.4]){let r=o(i);i.push(r),n.push({s:t,d:e,item:r,taken:-1})}}if(s=e,r%2){for(let t of[-2.2,2.2])n.push({s:e,d:t,item:ov(`bauble`),taken:-1});continue}if(r%8==6){n.push({s:e,d:(t.chance(.5)?1:-1)*4.2,item:a([]),taken:-1});continue}let l=[];for(let r of t.chance(.55)?[-3.4,0,3.4]:[-2.2,2.2]){let t=i(l);l.push(t),n.push({s:e,d:r,item:t,taken:-1})}}return n.sort((e,t)=>e.s-t.s)}var E3=5,e6=.5,t6=class{day;time=0;picks=0;combo=0;best=0;passes=0;takedowns=0;look={...t2};meter=e6;list;events=[];held=null;from=34;constructor(e){this.day=e,this.list=T3(e)}reset(e=this.day){this.day=e,this.list=T3(e),this.held=null,this.look={...t2},this.time=this.picks=this.combo=this.best=this.drifted=this.passes=this.takedowns=0,this.meter=e6,this.events.length=0,this.from=34}drifted=0;use(e,t,n,r,i){let a=this.held;return!a||t.out||t.auto||t.hold?!1:(this.held=null,e.fire(a,t,n,r,i),!0)}score(e){e?(this.takedowns++,this.meter=1):this.fill(.4),this.chain()}drop(e,t){this.list.push({s:e,d:t,item:o2[this.list.length*4%o2.length],taken:-1})}update(e,t,n,r=!1,i=!1){this.time+=n;for(let t of this.list)if(t.taken<0&&t.s>this.from-1.9&&t.s<e.s+1.9&&Math.abs(t.d-e.d)<1.45){if(t.taken=this.time,t.item.slot===`power`){this.held=t.item.id,this.events.push({kind:`power`,item:t.item});continue}this.picks++,this.look[t.item.slot]=t.item.id,this.chain(),this.fill(t.item.rare?1:.5),this.events.push({kind:`pickup`,item:t.item,combo:this.combo})}this.from=e.s,e.drifting&&(this.drifted+=n,this.fill(.2*n)),t.crash&&!t.crash.won&&t.crash.force>.2&&(this.combo>1&&this.events.push({kind:`lost`,combo:this.combo}),this.combo=0,this.meter*=.5);for(let e of t.passes){let t=e.clear<.5;this.passes++,this.chain(),this.fill((t?.5:.34)+Math.min(5,this.combo)*.03),this.events.push({kind:`pass`,near:t,combo:this.combo,side:e.side})}t.passes.length=0;for(let e=t.takedowns.length;e>0;e--)this.takedowns++,this.chain(),this.meter=1,this.events.push({kind:`takedown`,count:this.takedowns,combo:this.combo,behind:t.takedowns[e-1].behind});t.takedowns.length=0;let a=!e.out&&(i||r&&this.meter>(e.boosting?0:.05));a&&(i||(this.meter=Math.max(0,this.meter-n/E3)),e.boosting||this.events.push({kind:`boost`})),e.boosting=a}chain(){this.combo++,this.best=Math.max(this.best,this.combo)}fill(e){this.meter=J(this.meter+e,0,1)}finish(e){return e.boosting=!1,{ms:Math.round(this.time*1e3),picks:this.picks}}},n6=[`peak`,`coast`,`maple`],r6=e=>n6.includes(e),i6={peak:{name:`The Peak`,end:`the summit`},coast:{name:`The Coast`,end:`the lighthouse`},maple:{name:`Maple Pass`,end:`the shrine`}},a6=`next-peak/profile`,o6=9e4;function s6(){try{let e=JSON.parse(localStorage.getItem(a6)??`{}`),t=e=>{let t=e;return typeof t?.ms==`number`?{ms:t.ms,at:t.at??0}:null},n=t(e.best),r=n&&n.ms>=o6,i=r?{peak:n}:{};for(let n of n6){let r=t(e.bests?.[n]);r&&(i[n]=r)}return{name:typeof e.name==`string`?e.name:``,bests:i,runs:e.runs??0,old:t(e.old)??(n&&!r?n:void 0)}}catch{return{name:``,bests:{},runs:0}}}function c6(e){try{localStorage.setItem(a6,JSON.stringify(e))}catch{}}var l6={ball:1,mine:1,emp:3,ram:2},u6=class{balls=[];mines=[];shots=[];turbo=0;n=0;was=0;send=null;you=0;reset(){this.balls.length=this.mines.length=this.shots.length=0,this.turbo=this.n=this.was=0}fire(e,t,n,r,i){if(this.shots.push({kind:`fire`,id:e}),e===`turbo`)this.turbo=3;else if(e===`globe`)t.globe=7;else if(e===`bauble`){let e={from:this.you,n:++this.n,s:Math.max(1,t.s-4),d:t.d,age:0,gone:!1};this.mines.push(e),this.send?.({k:`mine`,n:e.n,s:e.s,d:e.d})}else if(e===`snowball`){let e=null;for(let n of r)n.solid&&n.s>t.s+2&&n.s<t.s+cv.sight&&(!e||n.s<e.s)&&(e=n);let a={from:this.you,n:++this.n,to:e?e.id:-1,car:e?null:n.ahead(t.s,cv.sight),s:t.s+2.4,d:t.d,v:Math.max(cv.least,t.speed+cv.faster),age:0,gone:!1};this.balls.push(a),e&&this.send?.({k:`ball`,n:a.n,to:e.id,at:Math.max(0,Math.round(i)),s:a.s,d:a.d,v:a.v})}else{for(let e of n.cars)Math.abs(e.s-t.s)<110&&n.blast(e,t,8);this.shots.push({kind:`pulse`,s:t.s,d:t.d}),this.send?.({k:`emp`,s:t.s})}}hear(e,t,n,r,i,a){if(t.k===`ball`){let n=J((i-t.at)/1e3,0,1);this.balls.push({from:e,n:t.n,to:t.to,car:null,s:t.s+t.v*n,d:t.d,v:t.v,age:n,gone:!1}),t.to===this.you&&a&&this.shots.push({kind:`warn`,by:e})}else if(t.k===`mine`)this.mines.push({from:e,n:t.n,s:t.s,d:t.d,age:0,gone:!1});else if(t.k===`emp`){let i=r.find(t=>t.id===e);this.shots.push({kind:`pulse`,s:i?i.s:t.s,d:i?i.d:0}),a&&Math.abs(t.s-n.s)<110&&this.take(e,`emp`,0,n,1)}else if(t.k===`ram`){let i=r.find(t=>t.id===e);a&&t.to===this.you&&i&&Math.abs(i.s-n.s)<14&&this.take(e,`ram`,0,n,Math.sign(n.d-i.d)||1)}else{for(let e of t.how===`mine`?this.mines:t.how===`ball`?this.balls:[])e.from===t.by&&e.n===t.n&&(e.gone=!0);let n=r.find(t=>t.id===e);t.k===`block`?n&&this.shots.push({kind:`blocked`,s:n.s,d:n.d}):(n&&t.how!==`emp`&&this.shots.push({kind:`poof`,s:n.s,d:n.d}),t.by===this.you&&this.shots.push({kind:`won`,to:e,how:t.how}))}}take(e,t,n,r,i){r.globe>0?(r.globe=0,r.safe=Math.max(r.safe,.8),this.send?.({k:`block`,by:e,how:t,n}),this.shots.push({kind:`saved`,by:e})):r.strike(l6[t],i)&&(this.turbo=0,this.send?.({k:`hit`,by:e,how:t,n}),this.shots.push({kind:`struck`,by:e,how:t}))}update(e,t,n,r,i){this.turbo=Math.max(0,this.turbo-i);let a=this.was&&Math.abs(e.s-this.was)<20?this.was:e.s;this.was=e.s;for(let a of this.balls){a.age+=i;let o=a.s;if(a.s+=a.v*i,a.age>cv.life&&(a.gone=!0),!a.gone){if(a.to===this.you)a.d=S0(a.d,e.d,7,i),r&&a.s>e.s-1.6&&(a.gone=!0,this.shots.push({kind:`poof`,s:e.s,d:e.d}),this.take(a.from,`ball`,a.n,e,Math.sign(e.d-a.d)||1));else if(a.to>=0){let e=n.find(e=>e.id===a.to);e&&(a.d=S0(a.d,e.d,7,i),a.s>e.s-1.6&&(a.gone=!0,this.shots.push({kind:`poof`,s:e.s,d:e.d})))}else(!a.car||a.car.down||a.car.s<o-3)&&(a.car=t.ahead(a.s,70)),a.car&&(a.d=S0(a.d,a.car.d,7,i),a.s>a.car.s-2&&(a.gone=!0,t.blast(a.car,e),this.shots.push({kind:`poof`,s:a.car.s,d:a.car.d})))}}t.bait=-1;for(let n of this.mines){n.age+=i;let o=n.from===this.you;if(n.s<e.s-60&&(!o||n.age>8)&&(n.gone=!0),o&&!n.gone){let r=t.cars.find(e=>!e.down&&Math.abs(e.s-n.s)<2.4&&Math.abs(e.d-n.d)<1.6);r?(n.gone=!0,t.blast(r,e),this.shots.push({kind:`poof`,s:n.s,d:n.d})):t.bait=Math.max(t.bait,n.s)}!n.gone&&r&&n.from!==this.you&&n.s>a-1.9&&n.s<e.s+1.9&&Math.abs(n.d-e.d)<1.5&&!e.out&&e.safe<=0&&(n.gone=!0,this.shots.push({kind:`poof`,s:n.s,d:n.d}),this.take(n.from,`mine`,n.n,e,Math.sign(e.d-n.d)||1))}for(let e of[this.balls,this.mines])for(let t=e.length-1;t>=0;t--)e[t].gone&&e.splice(t,1)}},d6=ry();function f6(e,t,n=0,r=.8,i=!1){let a=99;for(let n=0;n<130;n+=4){let i=Math.abs(e.k[Math.min(e.n-1,Math.floor(t.s)+n)]);i>.004&&(a=Math.min(a,Math.sqrt(r*sy.grip/i+24*n)))}e.at(t.s+5+t.speed*.42,n,d6);let o=J(C0(Math.atan2(d6.x-t.x,d6.z-t.z)-t.course)*4.5,-1,1),s=e.k[Math.min(e.n-1,Math.floor(t.s)+6)],c=i&&Math.abs(s)>.022&&Math.abs(o)>.15&&t.speed>13;return c&&(a*=1.2),{steer:o,faster:t.speed<a-.5,slower:t.speed>a+1,handbrake:c}}var p6=3.96,m6=1.74,h6={rear:6,rearBoost:f3.rearBoost,side:f3.side,sideBoost:1.3},g6=ry();function _6(e,t,n,r,i=!0){let a=t.s-e.s,o=t.d-e.d,s=p6-Math.abs(a),c=m6-Math.abs(o);if(!t.solid||e.out||e.safe>0||e.auto||e.hold||s<=0||c<=0)return null;let l=n.at(e.s,0,g6),u=C0(e.course-Math.atan2(l.tx,l.tz)),d=e.speed*Math.cos(u),f=e.speed*Math.sin(u)+e.push,p=Math.sign(a)||1,m=Math.sign(o)||1,h=(d-t.speed)*p,g=h>.5&&s<Math.max(.5,h*.1)&&c>.12,_=Math.max(0,(f-t.side)*m),v=e.boosting||e.globe>0;return i&&(g?p>0&&h>(v?h6.rearBoost:h6.rear/e.ram):s>1&&f*m>_*.5&&_>(v?h6.sideBoost:h6.side/e.ram))?(g?e.lose(h*(v?0:.2)):e.push-=m*_*.35,{ram:!0,force:J((g?h:_*3)/14,.5,1),nose:g,side:m}):g||c>s?(p>0?e.speed=Math.max(0,Math.min(e.speed,t.speed+.5)-Math.min(4,s*3)*r):e.speed+=Math.min(h>0?h*.5:0,3)*Math.min(1,r*20),{ram:!1,force:J(h/18,0,.4),nose:!0,side:m}):(e.slide(-m*c*(1-Math.exp(-r*14))),e.push=J(e.push-m*(.6+_)*Math.min(1,r*30),-4,4),{ram:!1,force:J(_/8+Math.abs(d-t.speed)*.01,0,.4),nose:!1,side:m})}var v6=ry(),y6=(e,t)=>Math.round(e*t)/t;function b6(e,t,n){t.at(e.s,0,v6);let r=Math.atan2(v6.tx,v6.tz);return[Math.round(n),y6(e.s,100),y6(e.d,100),y6(e.speed*Math.sin(C0(e.course-r))+e.push,100),y6(C0(e.yaw-r),1e3),y6(e.speed,100),y6(e.wheel,100),+!!e.boosting|(e.braking?2:0)|(e.globe>0?4:0)|e.out*8|(e.thrown>0?32:0)|(e.safe>0?64:0)]}var x6=.7,S6=class{s=0;d=0;turn=0;speed=0;wheel=0;accel=0;boosting=!1;braking=!1;heard=!1;side=0;globe=!1;safe=!1;out=0;pose={air:0,roll:0,turn:0};fresh=!1;outAge=0;outSide=1;m=null;gain=0;place(e,t){this.s=e,this.d=t,this.turn=this.speed=this.wheel=this.accel=this.gain=0,this.boosting=this.braking=this.heard=this.globe=this.safe=this.fresh=!1,this.side=0,this.out=0,dv(0,0,1,this.pose),this.m=null}push(e){let t=this.m;if(t&&e[0]<=t[0])return;let n=t?(e[0]-t[0])/1e3:0;this.gain=t&&n<1?J((e[5]-t[5])/n,-16,12):0,t||(this.s=e[1],this.d=e[2],this.speed=e[5],this.turn=e[4]),this.m=e,this.heard=!0,this.boosting=!!(e[7]&1),this.braking=!!(e[7]&2),this.globe=!!(e[7]&4),this.safe=!!(e[7]&64),this.side=e[3];let r=Math.floor(e[7]/8)%4;r&&!this.out&&(this.outAge=0,this.outSide=e[7]&32?1:-1),this.out=r}update(e,t){let n=this.m;if(!n)return;let r=Math.max(0,(e-n[0])/1e3),i=Math.min(x6,r),a=r<x6?Math.max(0,n[5]+this.gain*i):0;this.fresh=r<.9,this.out&&(this.outAge+=t),dv(this.out,this.outAge,this.outSide,this.pose);let o=n[1]+Math.max(0,n[5]*i+.5*this.gain*i*i)*Math.cos(n[4]),s=J(n[2]+n[3]*Math.min(i,.3),-5.6,5.6),c=a*t;this.s+=c;let l=o-this.s;this.s=Math.abs(l)>30?o:Math.max(this.s-c,S0(this.s,o,9,t)),this.d=S0(this.d+(r<.3?n[3]*t:0),s,9,t),this.turn=S0(this.turn,n[4],10,t),this.wheel=S0(this.wheel,n[6],12,t);let u=this.speed;this.speed=S0(this.speed,a,12,t),this.accel=S0(this.accel,t>0?(this.speed-u)/t:0,8,t)}},C6=[-4.7,-3.4,-2.2,-1,0,1,2.2,3.4,4.7],w6=24,T6=[{nerve:.98,top:53,greed:1},{nerve:.88,top:50,greed:.8},{nerve:.8,top:47.5,greed:1},{nerve:.72,top:45,greed:.6},{nerve:.62,top:41,greed:.8},{nerve:.76,top:46,greed:1}],E6=class{route;all=[];people=[];peace=new Map;rng=w0(1);none;mail=[];batch=[];post=0;onMove=()=>{};onAct=()=>{};onHome=()=>{};onLook=()=>{};constructor(e){this.route=e,this.none=new m3(e,0)}clear(){this.all.length=this.mail.length=0,this.peace.clear(),this.post=0}has(e){return this.all.some(t=>t.id===e)}drop(e){let t=this.all.findIndex(t=>t.id===e);t>=0&&this.all.splice(t,1),this.link()}add(e,t,n,r,i,a,o,s){this.all.length||(this.rng=w0(a*31+e));let c=new ly(this.route),l=new u6,u=new t6(i);if(u.reset(),u.look={...r},c.kind=n,c.place(o.s,o.d),c.bay=o.bay,l.you=e,s){c.hold=!1,c.speed=s.speed,o.s>5634&&(c.auto=!0);for(let e of u.list)e.s<o.s&&(e.taken=0)}let d={id:e,drive:c,arms:l,play:u,view:{id:e,name:t,s:o.s,d:o.d,speed:0,side:0,solid:!1,boosting:!1,globe:!1},others:[],temper:T6[(e+a%T6.length)%T6.length],lane:o.d,think:1.2+this.rng.next(),wait:3,chase:0,prey:null,fixed:x3.findIndex(e=>e[0]>o.s),post:0,still:0,home:c.auto,rammed:0,look:JSON.stringify(u.look),paint:r.paint};l.send=t=>{this.mail.push({from:e,a:t}),this.onAct(e,t)},this.all.push(d),this.link()}link(){for(let e of this.all)e.others=[...this.people,...this.all.filter(t=>t!==e).map(e=>e.view)]}hear(e,t){this.mail.push({from:e,a:t})}update(e,t,n,r){if(!this.all.length){this.mail.length=0;return}(n.length!==this.people.length||n.some((e,t)=>e!==this.people[t]))&&(this.people=n.slice(),this.link());let i=e>0,a=-1;for(let e of n)e.solid&&(a=Math.max(a,e.s));let o=this.mail;this.mail=[];for(let{from:t,a:n}of o)for(let r of this.all)r.id!==t&&r.arms.hear(t,n,r.drive,r.others,e,this.live(r));for(let[e,n]of this.peace)n>0&&this.peace.set(e,n-t);for(let n of this.all){let{drive:o,arms:s,play:c}=n;i&&!n.home&&(o.hold=!1);let l=this.live(n),u=!1,d=eb;l&&((n.think-=t)<=0&&(n.think=.14+this.rng.next()*.08,this.choose(n,r)),u=this.go(n,a,t),d=this.input);let f=t>1/45?2:1;for(let e=0;e<f;e++)o.update(d,t/f);if(o.impact=0,l){c.time=Math.max(c.time,e/1e3-t),c.update(o,this.none,t,u,s.turbo>0);for(let e of c.events)if(e.kind===`pickup`){c.look.paint=n.paint;let e=JSON.stringify(c.look);e!==n.look&&(n.look=e,this.onLook(n.id,{...c.look}))}for(c.events.length=0,this.bump(n,r,t);n.fixed>=0&&n.fixed<x3.length&&x3[n.fixed][0]<o.s;)n.fixed++,o.damage.repair();o.s>5634&&(n.home=!0,o.auto=!0,o.boosting=!1,this.onHome(n.id,Math.round(e)))}s.update(o,this.none,n.others,l,t);for(let e of s.shots)e.kind===`won`&&c.score(e.how===`ram`);s.shots.length=0;let p=n.view;p.s=o.s,p.d=o.d,p.speed=o.speed,p.boosting=o.boosting,p.globe=o.globe>0,p.solid=l&&!o.out&&o.safe<=0,n.still=o.speed<.05?n.still+t:0}if(i&&(this.post-=t)<=0){this.post=Math.max(this.post+1/12,0),this.batch.length=0;for(let t of this.all)if(t.still<.5){let n=b6(t.drive,this.route,e);t.view.side=n[3],this.batch.push([t.id,n])}this.batch.length&&this.onMove(this.batch)}}live(e){return!e.home&&!e.drive.hold&&!e.drive.auto}person(e){return this.people.includes(e)}calm(e){return!this.person(e)||(this.peace.get(e.id)??6)<=0}strike(e){this.person(e)&&this.peace.set(e.id,w6)}input=eb;go(e,t,n){let{drive:r,temper:i,play:a}=e,o=t<0?0:r.s-t,s=o>40?-.3*J((o-40)/260,0,1):o<-40?.14*J((-o-40)/200,0,1):0,c=Math.min(55,i.top*(1+s)),l=i.nerve*(1+s*.8);if(o<-60&&(a.meter=Math.min(1,a.meter+.06*n)),e.chase>0){e.chase-=n;let t=e.prey;!t||!t.solid||t.s<r.s-1||t.s>r.s+45||!this.calm(t)?e.chase=0:e.lane=t.d}let u=f6(this.route,r,e.lane,l);return this.input={...u,faster:u.faster&&r.speed<c},e.wait-=n,a.held&&e.wait<=0&&!r.out&&this.use(e),u.faster&&Math.abs(u.steer)<.35&&r.speed>12&&(e.chase>0||r.speed<c-2&&(r.boosting?a.meter>.05:a.meter>(o<-40?.25:.6)))}use(e){let{drive:t,arms:n,play:r}=e,i=r.held;e.wait=.4;let a=!1;if(i===`turbo`)a=t.speed>14;else if(i===`globe`)a=n.balls.some(t=>t.to===e.id)||this.rng.chance(.06);else if(i===`snowball`){let n=null;for(let r of e.others)r.solid&&r.s>t.s+8&&r.s<t.s+cv.sight&&(!n||r.s<n.s)&&(n=r);n&&this.calm(n)&&(a=!0,this.strike(n))}else if(i===`bauble`){let n=e.others.filter(e=>e.solid&&e.s<t.s-8&&e.s>t.s-90);n.length&&n.every(e=>this.calm(e))&&(a=!0,n.forEach(e=>this.strike(e)))}else if(i===`emp`){let n=e.others.filter(e=>e.solid&&Math.abs(e.s-t.s)<110);n.length&&n.every(e=>this.calm(e))&&(a=!0,n.forEach(e=>this.strike(e)))}a&&(r.held=null,n.fire(i,t,this.none,e.others,Math.round(r.time*1e3)),e.wait=2+this.rng.next()*3)}choose(e,t){let{drive:n,temper:r}=e,i=Math.max(8,n.speed);if(e.chase<=0&&e.play.meter>.35&&this.rng.chance(.03*r.greed)){let t=e.others.find(e=>e.solid&&e.s>n.s+5&&e.s<n.s+28&&this.calm(e));t&&(e.chase=3.5,e.prey=t)}if(e.chase>0)return;let a=e.lane,o=1e9;for(let s of C6){let c=Math.abs(s-n.d)*.22+Math.abs(s-e.lane)*.12+Math.abs(s)*.05;for(let t of e.play.list){if(t.s>n.s+i*2.4)break;if(!(t.taken>=0||t.s<n.s+i*.35||Math.abs(t.d-s)>.9)){c-=(t.item.slot===`power`?e.play.held?.2:1.3:.8)*r.greed;break}}for(let t of e.arms.mines)t.from!==e.id&&!t.gone&&t.s>n.s&&t.s<n.s+i*1.1&&Math.abs(t.d-s)<1.9&&(c+=4);if(t)for(let e of t.cars){if(e.down||e.y<-50)continue;let t=e.s-n.s,r=t/Math.max(4,i-(e.out?e.slide:e.dir*e.v));t>-4&&r<2.6&&Math.abs(e.d-s)<2.2&&(c+=5-r)}for(let t of e.others){if(!t.solid)continue;let e=t.s-n.s;Math.abs(t.d-s)<1.95&&(e>3&&e<7+Math.max(0,i-t.speed)*1.6||Math.abs(e)<=4.2)&&(c+=2.2)}c<o&&(o=c,a=s)}e.lane=a}bump(e,t,n){let r=e.drive;e.rammed-=n;for(let t of e.others)Math.abs(t.s-r.s)>5||_6(r,t,this.route,n,e.rammed<=0&&this.calm(t))?.ram&&(e.rammed=4,e.chase=0,this.strike(t),e.arms.send({k:`ram`,to:t.id}));if(t){for(let e of t.cars)if(!e.down&&e.y>-50&&Math.abs(e.s-r.s)<3.8&&Math.abs(e.d-r.d)<1.62){let n=Math.abs(r.speed-(e.out?e.slide:e.dir*e.v));t.blast(e,r,8,!1),r.lose(n*(r.boosting?.1:.4))}}}},eb={steer:0,faster:!1,slower:!1};function tb(e,t){let n=[];for(let t=1;t<8;t++)for(let r of[e+t*1.95,e-t*1.95])Math.abs(r)<5.43&&n.push(r);return n.slice(0,t)}function nb(e,t=.048){let n=document.createElement(`canvas`);n.width=512,n.height=96;let r=new fc(n),i=new ys(new id(2.9,.544),new hd({transparent:!0,depthWrite:!1,uniforms:{uMap:{value:r},uNear:e},vertexShader:`varying vec2 vU; void main(){ vU = uv; vec4 v = modelViewMatrix*vec4(0.,0.,0.,1.); float k = max(.3, -v.z*${t.toFixed(3)}); v.xy += position.xy*k; gl_Position = projectionMatrix*v; }`,fragmentShader:`uniform sampler2D uMap; uniform float uNear; varying vec2 vU; void main(){ vec4 t = texture2D(uMap,vU); gl_FragColor = vec4(t.rgb/max(t.a,.01), t.a*uNear); }`}));i.position.y=2.5,i.frustumCulled=!1,i.renderOrder=9;let a=``;return{mesh:i,write(e,t=`#e8f0ff`){if(a===e+t)return;a=e+t;let i=n.getContext(`2d`);i.clearRect(0,0,512,96),i.font=`600 58px "Vend Sans Variable", system-ui`,i.textAlign=`center`,i.textBaseline=`middle`,i.lineJoin=`round`,i.lineWidth=12,i.strokeStyle=`#0a0c18d0`,i.strokeText(e,256,50,490),i.fillStyle=t,i.fillText(e,256,50,490),r.needsUpdate=!0},dispose(){r.dispose(),i.geometry.dispose(),i.material.dispose()}}}var rb=[`#ff7d9c`,`#73c9ff`,`#ffd36b`,`#8ff0b6`,`#c7a6ff`,`#ffa066`],ib=class{route;glow;group=new di;all=new Map;p=ry();appear=1;onLoad=()=>{};constructor(e,t){this.route=e,this.glow=t,this.group.visible=!1}rivals=[];sync(e,t){for(let[n,r]of this.all)e.some(e=>e.id===n&&e.id!==t)||(this.group.remove(r.holder),r.car?.dispose(),r.tag.dispose(),this.all.delete(n));for(let n of e){if(n.id===t)continue;let e=this.all.get(n.id);if(!e){let t={value:1},r=nb(t,.075),i=new di;i.add(r.mesh),i.visible=!1,e={person:n,car:null,kind:n.car,holder:i,tag:r,near:t,look:``,move:{x:0,y:0,z:0,d:0,yaw:0,pitch:0,speed:0,accel:0,yawRate:0,wheel:0,scrape:0,boosting:!1,braking:!1,damage:{zone:[0,0,0,0]}}},this.all.set(n.id,e),this.group.add(i),this.fetch(e)}e.person=n,e.tag.write(n.name,rb[n.id]),e.kind!==n.car&&(e.kind=n.car,this.fetch(e)),this.dress(e)}}dress(e){let t=JSON.stringify(e.person.look);e.car&&t!==e.look&&(e.car.dressUp(e.person.look,e.look!==``),e.look=t)}async fetch(e){let t=e.kind,n;try{n=await C2.load(t,this.glow,!0)}catch{return}this.all.get(e.person.id)!==e||e.kind!==t?n.dispose():(e.car&&(e.holder.remove(e.car.group),e.car.dispose()),e.car=n,e.look=``,e.holder.add(n.group),this.dress(e),this.onLoad(n))}update(e,t,n,r){this.appear=Math.min(1,this.appear+r*2.2);for(let e=this.rivals.length-1;e>=0;e--)this.all.has(this.rivals[e].id)||this.rivals.splice(e,1);for(let[i,a]of this.all){let o=e.get(i);if(a.holder.visible=!1,!o||!a.car||!a.person.racing||a.person.out&&!o.heard)continue;o.update(t,r);let s=this.rivals.find(e=>e.id===i);s||this.rivals.push(s={id:i,name:``,s:0,d:0,speed:0,side:0,solid:!1,boosting:!1,globe:!1}),s.name=a.person.name,s.s=o.s,s.d=o.d,s.speed=o.speed,s.side=o.fresh?o.side:0,s.boosting=o.boosting,s.globe=o.globe,s.solid=o.heard&&o.fresh&&!o.out&&!o.safe&&a.person.on&&a.person.ms===null&&!a.person.out&&t>0;let c=o.s-n.s;if(c<-22||c>240)continue;a.holder.visible=!0;let l=this.route.at(o.s,o.d,this.p),u=a.move,d=Math.atan2(l.tx,l.tz)+o.turn;u.yawRate=r>0?J(C0(d-u.yaw)/r,-1.5,1.5):0,u.x=l.x,u.y=l.y,u.z=l.z,u.d=o.d,u.yaw=d,u.pitch=Math.atan(l.grade),u.speed=o.speed,u.accel=o.accel,u.wheel=o.wheel,u.boosting=o.boosting,u.braking=o.braking,u.air=o.pose.air,u.roll=o.pose.roll,u.turn=o.pose.turn,u.shell=o.out===3?2:+!!o.globe,a.car.update(u,r);let f=Math.abs(o.d-n.d),p=s.solid||o.out?1:Math.max(x0(3.6,5.2,c>0?c:99),x0(1.5,2.1,f)),m=c<0?Math.max(x0(1.4,2.3,f),x0(-13,-19,c)):1;a.car.fade.value=o.out&&c<0?x0(-5,-1.5,c):(.28+.72*Math.min(p,m))*this.appear,a.car.fade.value<.02&&(a.holder.visible=!1),a.near.value=J(Math.hypot(c,f*2)/7,.25,1)*(a.person.on?1:.45)*(c<-2?0:1)*this.appear,a.tag.mesh.position.set(u.x,u.y+(a.car.spec.top+.95)+J(c-8,0,60)*.02,u.z)}}grid(e,t){for(let[n,r]of e)r.place(t,ev[n])}},ab=`http://www.w3.org/2000/svg`,ob=(e,t,...n)=>{let r=document.createElementNS(ab,e);for(let e in t)r.setAttribute(e,`${t[e]}`);return r.append(...n),r},sb=e=>{let t=document.createElement(`div`);return t.className=e,t},cb=(e,t)=>[100+e*Math.sin(t),100-e*Math.cos(t)].map(e=>e.toFixed(1)).join(` `),lb=(e,t,n)=>`M${cb(e,t)}A${e} ${e} 0 ${+(n-t>Math.PI)} 1 ${cb(e,n)}`,ub=-Math.PI*.75,db=Math.PI*1.5,fb=200,pb=class{needle=sb(`needle`);mark=sb(`needle mark`);fill;last=-1;set=-1;constructor(e){let t=ob(`svg`,{viewBox:`0 0 200 200`},ob(`circle`,{class:`face`,cx:100,cy:100,r:99}),ob(`path`,{class:`rim`,d:lb(88,ub,ub+db)}),ob(`path`,{class:`red`,d:lb(88,ub+db*.8,ub+db)}),this.fill=ob(`path`,{class:`fill`,d:lb(88,ub,ub+db),pathLength:100,"stroke-dasharray":`0 200`}));for(let e=0;e<=fb;e+=10){let n=ub+e/fb*db,r=e%20==0;if(t.append(ob(`path`,{class:r?`big`:`small`,d:`M${cb(80,n)}L${cb(r?69:74,n)}`})),e%40==0){let[r,i]=cb(57,n).split(` `),a=ob(`text`,{x:r,y:i});a.textContent=`${e}`,t.append(a)}}e.prepend(t,this.mark,this.needle)}show(e,t){let n=Math.round(J(e,0,fb)*5)/5;n!==this.last&&(this.last=n,this.needle.style.transform=`rotate(${(ub+n/fb*db).toFixed(4)}rad)`,this.fill.setAttribute(`stroke-dasharray`,`${n/fb*100} 200`)),t!==this.set&&(this.set=t,this.mark.hidden=!t,this.mark.style.transform=`rotate(${ub+t/fb*db}rad)`)}},mb=.36,hb=class{route;world=sb(`world`);dots=new Map;marks=new Map;done;rim;p=ry();road=null;constructor(e,t){this.route=t,this.draw();let n=sb(`lens`);n.append(this.world,sb(`me`)),this.rim=ob(`svg`,{viewBox:`0 0 200 200`},ob(`circle`,{class:`all`,cx:100,cy:100,r:95}),this.done=ob(`circle`,{class:`done`,cx:100,cy:100,r:95,pathLength:100,"stroke-dasharray":`0 200`,transform:`rotate(-90 100 100)`})),e.append(n,this.rim)}draw(){let e=[],t=1e9,n=-1e9;for(let r=0;r<this.route.n;r+=5){let i=-this.route.x[r]*mb;t=Math.min(t,i),n=Math.max(n,i),e.push(`${i.toFixed(1)} ${(-this.route.z[r]*mb).toFixed(1)}`)}let r=-this.route.summit.z*mb-20,i=t-12,a=n-t+24,o=`M${e.join(`L`)}`,s=this.route.summit,c=ob(`svg`,{viewBox:`${i} ${r} ${a} ${80-r}`,width:a,height:80-r},ob(`path`,{class:`edge`,d:o}),ob(`path`,{class:`road`,d:o}),ob(`path`,{class:`star`,d:`M0-9L2.6-3 9-2.6 4 1.6 5.6 8 0 4.4-5.6 8-4 1.6-9-2.6-2.600-3z`,transform:`translate(${-s.x*mb} ${-s.z*mb})`}));c.setAttribute(`style`,`left:${i}px;top:${r}px`),this.road?.remove(),this.road=c,this.world.prepend(c)}show(e,t,n,r,i){this.world.style.transform=`rotate(${t.toFixed(4)}rad) translate(${(e.x*mb).toFixed(2)}px,${(e.z*mb).toFixed(2)}px)`;for(let[e,t]of this.dots)n.some(t=>t.id===e)||(t.remove(),this.dots.delete(e));for(let t of n){if(t.id===r)continue;let n=this.dots.get(t.id);n||(n=sb(`dot`),n.style.background=rb[t.id],this.world.append(n),this.dots.set(t.id,n));let a=i.get(t.id),o=!!a&&t.racing&&!t.out&&Math.abs(a.s-e.s)<700;n.hidden=!o,o&&(this.route.at(a.s,a.d,this.p),n.style.transform=`translate(${(-this.p.x*mb).toFixed(1)}px,${(-this.p.z*mb).toFixed(1)}px)`)}}ring(e,t,n){for(let[t,n]of this.marks)e.some(e=>e.id===t)||(n.remove(),this.marks.delete(t));for(let r of e){let e=J(n(r),0,1);r.id===t&&this.done.setAttribute(`stroke-dasharray`,`${(e*100).toFixed(1)} 200`);let i=this.marks.get(r.id);i||(i=ob(`circle`,{r:r.id===t?7:5.5,class:r.id===t?`you`:`them`,fill:r.id===t?`#f1eee7`:rb[r.id]}),r.id===t?this.rim.append(i):this.done.after(i),this.marks.set(r.id,i));let[a,o]=cb(95,e*Math.PI*2).split(` `);i.setAttribute(`cx`,a),i.setAttribute(`cy`,o),i.setAttribute(`opacity`,r.out?`0`:`1`)}}},gb=`next-peak/seat`,_b=()=>{let e=``;try{e=sessionStorage.getItem(gb)??``}catch{}if(!/^[0-9a-f]{32}$/.test(e)){e=[...crypto.getRandomValues(new Uint8Array(16))].map(e=>e.toString(16).padStart(2,`0`)).join(``);try{sessionStorage.setItem(gb,e)}catch{}}return e},vb=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(e=>rv[e%rv.length]).join(``),yb=e=>{let t=(new URLSearchParams(e.replace(/^#/,``)).get(`race`)??``).toUpperCase();return iv.test(t)?t:null},bb=class{status=`off`;code=``;state=null;you=-1;tracks=new Map;race=0;onChange=()=>{};onAct=()=>{};ws=null;me={name:``,car:`offroad`,map:`peak`};skew=0;trip=1/0;tries=0;timer=0;pings=0;finish=0;get active(){return this.status===`joining`||this.status===`on`||this.status===`lost`}get clock(){return performance.now()+this.skew}get mine(){return this.state?.people.find(e=>e.id===this.you)}get pilots(){return!!this.state&&this.state.pilot===this.you}get isHost(){return!!this.state&&this.state.host===this.you}join(e,t,n,r){this.leave(),this.code=e,this.me={name:t,car:n,map:r},this.tries=0,this.status=`joining`,this.open()}leave(){this.say({t:`bye`}),this.shut(),this.status=`off`,this.code=``,this.state=null,this.you=-1,this.race=this.finish=0,this.tracks.clear()}set(e){e.name!==void 0&&(this.me.name=e.name),e.car&&(this.me.car=e.car),this.say({t:`set`,...e})}enter(e){this.race=e,this.finish=0}fill(e){this.say({t:`fill`,on:e})}map(e){this.say({t:`map`,map:e})}start(){this.say({t:`start`})}look(e){this.say({t:`look`,look:e})}at(e){this.say({t:`at`,m:e})}act(e,t){this.say({t:`do`,a:e,as:t})}bots(e){for(let[t,n]of e)this.tracks.get(t)?.push(n);this.say({t:`bots`,b:e})}botHome(e,t){this.say({t:`end`,ms:t,as:e})}botLook(e,t){this.say({t:`look`,look:t,as:e})}end(e){this.finish=e,this.say({t:`end`,ms:e})}quit(){this.race=this.finish=0,this.say({t:`quit`})}say(e){this.ws?.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}shut(){clearTimeout(this.timer),clearTimeout(this.pings);let e=this.ws;this.ws=null,e&&(e.onopen=e.onmessage=e.onclose=null,e.close())}open(){this.shut();let e=new URL(`./api/race/${this.code}`,location.href.split(`#`)[0]);e.protocol=e.protocol===`https:`?`wss:`:`ws:`;let t=this.ws=new WebSocket(e);this.trip=1/0,t.onopen=()=>{this.say({t:`hi`,v:4,key:_b(),...this.me,race:this.race});let e=0,t=()=>{this.say({t:`ping`,c:performance.now()}),this.pings=window.setTimeout(t,++e<8?150:4e3)};t()},t.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch{return}this.hear(t)},t.onclose=()=>{this.shut(),this.active&&(this.tries>=(this.state?14:4)?(this.status=`gone`,this.onChange()):(this.status=this.state?`lost`:`joining`,this.timer=window.setTimeout(()=>this.open(),Math.min(5e3,400*1.6**this.tries++)),this.onChange()))}}hear(e){if(e.t===`at`){this.tracks.get(e.id)?.push(e.m);return}if(e.t===`bots`){for(let[t,n]of e.b)this.tracks.get(t)?.push(n);return}if(e.t===`do`){this.onAct(e.id,e.a);return}if(e.t===`pong`){let t=performance.now(),n=t-e.c,r=e.now+n/2-t;n<=this.trip||Math.abs(r-this.skew)>(n+this.trip)/2?(this.trip=n,this.skew=r):this.trip+=.5;return}if(e.t===`no`){this.status=e.why,this.shut(),this.onChange();return}this.trip===1/0&&(this.skew=e.now-performance.now()),this.status=`on`,this.tries=0,this.you=e.you,this.state=e.room;let t=this.mine;this.finish&&t&&t.ms===null&&t.racing&&!t.out&&this.race===e.room.race?.n&&this.say({t:`end`,ms:this.finish});for(let t of e.room.people)t.id!==e.you&&!this.tracks.has(t.id)&&this.tracks.set(t.id,new S6);for(let t of[...this.tracks.keys()])e.room.people.some(e=>e.id===t)||this.tracks.delete(t);this.onChange()}},xb=e=>e.ms===null?e.out?2e9:1e9:e.ms,Sb=(e,t)=>e.filter(e=>e.racing).sort((e,n)=>xb(e)-xb(n)||t(n)-t(e)),Cb=e=>[`1st`,`2nd`,`3rd`][e-1]??`${e}th`,wb=40,Tb=e=>e.slot===`paint`?`tin`:e.slot===`horn`?`horn`:e.id,Eb=[`tin`,`horn`,`tree`,`snowman`,`sled`,`duck`,`star`,`turbo`,`snowball`,`bauble`,`emp`,`globe`],e8=e=>{let t=new Cs(new Float32Array(wb*e),e);return t.setUsage(gt),t},t8=class{route;outside=new di;group=new di;p=ry();c=new G;rings;ring=e8(4);slope=e8(3);glow=e8(4);sets;wave;age={value:9};far={value:1};constructor(e){this.route=e;let t=new hd({uniforms:X,side:2,vertexShader:`${uy} attribute vec4 aAt, aTint, aColor; varying vec3 vP, vN, vC; varying vec2 vKind;
      void main(){ float k = aAt.w, a = uTime*1.5+aAt.x; mat2 R = mat2(cos(a),sin(a),-sin(a),cos(a)); vec3 p = position*1.5, n = normal; p.xz = R*p.xz; n.xz = R*n.xz;
        // Collected: swells, lifts and is gone.
        p *= k < 0. ? 1. : (1.+k*.25)*(1.-smoothstep(.35,1.,k)); vP = p+aAt.xyz; vP.y += .16+sin(uTime*2.4+aAt.z)*.06+max(k,0.)*3.2; vN = n; vC = aColor.a > .5 ? aTint.rgb : aColor.rgb;
        // Dropped by somebody and waiting: black, with an ember that comes and goes.
        if (aTint.w < -.5) vC = aColor.rgb*.05+vec3(1.3,.22,.01)*pow(.5+.5*sin(uTime*8.),3.); vKind = vec2(step(.5,aTint.w), step(1.5,aTint.w)*step(.5,aColor.a)); gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${dy}
varying vec3 vP, vN, vC; varying vec2 vKind; void main(){ vec3 n = normalize(vN), v = normalize(vP-cameraPosition); if (dot(n,v) > 0.) n = -n; float f = 1.-abs(dot(n,v)), s = pow(max(dot(reflect(v,n),normalize(vec3(-v.x*.4,.8,-v.z*.4))),0.),40.);
        vec3 a = mix(vC, (.5+.5*cos(6.2832*(f*.8+vP.y*.35+uTime*.12+vec3(.02,.36,.62))))*vec3(.35,.6,.7), vKind.y); gl_FragColor = finish(fogged(a*(lightOn(n)+carLight(vP,n)*.6+.55+vKind.x*.35)+vec3(1.,.82,.62)*(f*f*f*(.22+vKind.x*.3)+s*.5),vP)); }`});this.sets=Eb.map(e=>{let n=f2(e,0,0),r=new Sf,i=n.attributes.aMat,a=new Float32Array(i.count*4);for(let e=0;e<i.count;e++){let t=i.getX(e),n=u2[t];t===18?a[e*4+3]=1:a.set(n.slice(0,3),e*4)}let o=e8(4),s=e8(4);r.setAttribute(`position`,n.attributes.position),r.setAttribute(`normal`,n.attributes.normal),r.setAttribute(`aColor`,new K(a,4)),r.setAttribute(`aAt`,o),r.setAttribute(`aTint`,s),r.instanceCount=0;let c=new ys(r,t);return c.frustumCulled=!1,c.visible=!1,this.group.add(c),{g:r,m:c,at:o,tint:s,n:0}});let n=new id(2,2);n.rotateX(-Math.PI/2);let r=this.rings=new Sf;r.index=n.index,r.setAttribute(`position`,n.attributes.position),r.setAttribute(`aAt`,this.ring),r.setAttribute(`aSlope`,this.slope),r.setAttribute(`aTint`,this.glow),r.instanceCount=0;let i=new ys(r,new hd({uniforms:X,transparent:!0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,vertexShader:`${uy} attribute vec4 aAt, aTint; attribute vec3 aSlope; varying vec2 vQ; varying vec4 vC; varying float vF; void main(){ vQ = position.xz; vec2 q = vQ*1.45*(1.+max(aAt.w,0.)*1.6); vec3 p = aAt.xyz+vec3(q.x,.05+dot(q,aSlope.xy)*aSlope.z,q.y); vC = vec4(aTint.rgb*(1.-max(aAt.w,0.)),aTint.a); vec4 v = viewMatrix*vec4(p,1.); float d = v.z*uFog; vF = exp(-d*d); gl_Position = projectionMatrix*v; }`,fragmentShader:`${uy} varying vec2 vQ; varying vec4 vC; varying float vF; void main(){ float r = length(vQ), a = smoothstep(.07,.02,abs(r-.88))+smoothstep(.9,.0,r)*.38+vC.a*smoothstep(.1,0.,abs(r-fract(uTime*.8)*.88))*.7; gl_FragColor = vec4(vC.rgb*a*vF,1.); }`}));i.frustumCulled=!1,i.renderOrder=3,this.group.add(i),this.wave=new ys(n,new hd({uniforms:{uAge:this.age,uFar:this.far},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`uniform float uFar; varying vec2 vQ; void main(){ vQ = position.xz; gl_Position = projectionMatrix*modelViewMatrix*vec4(position*vec3(uFar,1.,uFar),1.); }`,fragmentShader:`uniform float uAge; varying vec2 vQ; void main(){ float r = length(vQ), k = 1.-pow(1.-min(uAge/.9,1.),2.), w = .05+k*.1; float a = smoothstep(w,0.,abs(r-k))*(1.-uAge/.9); gl_FragColor = vec4(vec3(.5,.35,1.)*a*1.6+vec3(1.)*a*a*.5,1.); }`})),this.wave.frustumCulled=!1,this.wave.renderOrder=8,this.wave.visible=!1,this.outside.add(this.group,this.wave)}pulse(e,t,n){let r=this.route.at(e,t,this.p);this.wave.position.set(r.x,r.y+.7,r.z),this.age.value=0,this.far.value=n}update(e,t,n,r,i){this.age.value+=i,this.wave.visible=this.age.value<.9;let a=0;for(let e of this.sets)e.n=0;for(let r of e){let e=r.taken<0?-1:(n-r.taken)*2.6;if(a>=wb||e>=1||r.s<t-1.5&&e<0||r.s>t+230)continue;let i=r.item,o=this.route.at(e<0?r.s:Math.max(r.s,t+.4),r.d,this.p),s=this.sets[Eb.indexOf(Tb(i))],c=s.n++,l=i.slot===`power`?void 0:i.colour,u=i.rare?i.shift?2:1:0;if(s.at.setXYZW(c,o.x,o.y,o.z,e),s.tint.setXYZW(c,l?l[0]:1,l?l[1]:1,l?l[2]:1,u),this.ring.setXYZW(a,o.x,o.y,o.z,e),this.slope.setXYZ(a,o.tx,o.tz,o.grade),i.slot===`power`)this.c.setRGB(...i.ring);else if(i.rare)this.c.setRGB(1,.6,.12);else if(l){let e=Math.max(...l);this.c.setRGB(l[0]/e,l[1]/e,l[2]/e)}else i.slot===`horn`?this.c.setRGB(.75,.35,.95):this.c.setRGB(.95,.8,.62);this.glow.setXYZW(a++,this.c.r*.75,this.c.g*.75,this.c.b*.75,i.rare||i.slot===`power`?1:0)}for(let e of[r.balls,r.mines])for(let n of e){if(a>=wb||n.s<t-14||n.s>t+230)continue;let i=e===r.balls,o=this.sets[Eb.indexOf(i?`snowball`:`bauble`)],s=o.n++,c=this.route.at(n.s,n.d,this.p);o.at.setXYZW(s,c.x,c.y+(i?.35:0),c.z,-1),o.tint.setXYZW(s,1,1,1,i?0:-1),i||(this.ring.setXYZW(a,c.x,c.y,c.z,-1),this.slope.setXYZ(a,c.tx,c.tz,c.grade),this.glow.setXYZW(a++,1,.3,.02,0))}for(let e of this.sets)e.m.visible=e.n>0,e.g.instanceCount=e.n,e.n&&(e.at.needsUpdate=e.tint.needsUpdate=!0);this.rings.instanceCount=a,this.group.visible=a>0||r.balls.length>0,a&&(this.ring.needsUpdate=this.slope.needsUpdate=this.glow.needsUpdate=!0)}},n8=class{p=[];n=[];c=[];k=[];add(e,t,n=0){let r=e.index?e.toNonIndexed():e,i=r.attributes.position,a=r.attributes.normal,o=new G(t);for(let e=0;e<i.count;e++)this.p.push(i.getX(e),i.getY(e),i.getZ(e)),this.n.push(a.getX(e),a.getY(e),a.getZ(e)),this.c.push(o.r,o.g,o.b),this.k.push(n);return this}build(e){let t=new Sf,n=(e,t)=>new K(new Float32Array(e),t);t.setAttribute(`position`,n(this.p,3)),t.setAttribute(`normal`,n(this.n,3)),t.setAttribute(`aColor`,n(this.c,3)),t.setAttribute(`aLeg`,n(this.k,1));let r=t=>{let n=new Cs(new Float32Array(e*t),t);return n.setUsage(gt),n},i=r(4),a=r(2);t.setAttribute(`aPose`,i),t.setAttribute(`aMore`,a);let o=new ys(t,a8);return o.frustumCulled=!1,{m:o,g:t,pose:i,more:a}}},r8={value:1},i8=1.75,a8=new hd({uniforms:{...X,uBig:r8},vertexShader:`${uy} uniform float uBig; attribute vec3 aColor; attribute float aLeg; attribute vec4 aPose; attribute vec2 aMore; varying vec3 vP, vN, vC;
  void main(){ vec3 p = position, n = normal; if (aLeg != 0.) { float a = sin(aMore.y+aLeg*1.6)*.55*sign(aLeg); p.y -= .95; float c = cos(a), s = sin(a); p.yz = mat2(c,s,-s,c)*p.yz; p.y += .95; }
    float t = aMore.x; mat2 T = mat2(cos(t),-sin(t),sin(t),cos(t)); p.yz = T*p.yz; n.yz = T*n.yz; float y = aPose.w; mat2 Y = mat2(cos(y),-sin(y),sin(y),cos(y)); p.xz = Y*p.xz; n.xz = Y*n.xz; vP = p*uBig+aPose.xyz; vN = n; vC = aColor; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${dy}
varying vec3 vP, vN, vC; void main(){ vec3 n = normalize(vN); gl_FragColor = finish(fogged(vC*(lightOn(n)*1.2+carLight(vP,n)+.14), vP)); }`}),o8=(e,t,n,r=n)=>{let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=Math.hypot(i[0],i[1],i[2]),o=new _c(r,n,a,6),s=[i[0]/a,i[1]/a,i[2]/a],c=Math.abs(s[1])>.99?[1,0,0]:[s[2],0,-s[0]],l=Math.hypot(c[0],c[1],c[2]);c[0]/=l,c[2]/=l;let u=[c[1]*s[2]-c[2]*s[1],c[2]*s[0]-c[0]*s[2],c[0]*s[1]-c[1]*s[0]];return o.applyMatrix4(new cr().set(c[0],s[0],u[0],(e[0]+t[0])/2,c[1],s[1],u[1],(e[1]+t[1])/2,c[2],s[2],u[2],(e[2]+t[2])/2,0,0,0,1)),o},s8=(e,t,n,r,i=1,a=1,o=1)=>{let s=new ad(r,9,7);return s.scale(i,a,o),s.translate(e,t,n),s};function c8(){let e=new n8,t=8014380,n=0xcbb093,r=0xd9c39c;e.add(s8(0,1.18,0,.36,.82,.86,1.65),t).add(s8(0,1.22,.42,.27,.95,1.1,.9),n).add(o8([0,1.3,.48],[0,1.78,.78],.17,.11),t).add(s8(0,1.88,.9,.16,.85,.9,1.35),t).add(s8(0,1.82,1.1,.085),n).add(s8(0,1.32,-.6,.1),n);for(let n of[1,-1]){e.add(o8([n*.1,1.98,.8],[n*.26,2.02,.72],.045,.015),t);let i=[[n*.07,2,.82],[n*.24,2.3,.7],[n*.3,2.62,.78]];e.add(o8(i[0],i[1],.03,.025),r).add(o8(i[1],i[2],.025,.012),r).add(o8(i[1],[n*.42,2.45,.86],.02,.01),r).add(o8([n*.15,2.15,.76],[n*.2,2.28,.96],.02,.01),r);for(let r of[.42,-.42]){let i=n*Math.sign(r)>0?1:-1;e.add(o8([n*.17,1.05,r],[n*.17,.1,r],.075,.04),t,i).add(o8([n*.17,.12,r],[n*.17,0,r],.05,.055),3810327,i)}}return e.build(6)}function l8(){let e=new n8,t=0xc9124b,n=0xe0a83a,r=0xf1eee7,i=new gc(1.3,.62,2,1,1,6),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getZ(e);a.getY(e)>0?a.setY(e,a.getY(e)+(t<-.6?.12:t>.7?.28:-.05)):a.setX(e,a.getX(e)*.8)}i.computeVertexNormals(),i.translate(0,.75,0),e.add(i,t).add(o8([-.68,1.2,-1],[.68,1.2,-1],.05),n).add(o8([-.68,1.2,-1],[-.66,1.03,-.4],.04),n).add(o8([.68,1.2,-1],[.66,1.03,-.4],.04),n);for(let t of[1,-1]){e.add(o8([t*.5,.12,-1.1],[t*.5,.12,1.1],.045),n).add(o8([t*.5,.12,1.1],[t*.5,.42,1.45],.045),n).add(o8([t*.5,.42,1.45],[t*.5,.7,1.3],.045),n);for(let r of[-.6,.6])e.add(o8([t*.5,.12,r],[t*.5,.5,r],.035),n);e.add(o8([t*.4,1,1],[t*.3,1.25,9.4],.018),u8)}e.add(s8(.3,1.3,-.6,.42,1,1.05,.8),7031340).add(s8(.34,1.72,-.6,.15),7031340),e.add(s8(0,1.32,.3,.4,.95,1.1,.85),t).add(s8(0,1.86,.34,.2),0xe2a583).add(s8(0,1.75,.45,.2,1,1.1,.7),r);let o=new vc(.19,.46,9);o.rotateX(-.35),o.translate(0,2.14,.24),e.add(o,t).add(s8(0,2.36,.15,.075),r);let s=new od(.18,.05,5,12);s.rotateX(Math.PI/2-.3),s.translate(0,1.98,.32),e.add(s,r);for(let n of[1,-1])e.add(o8([n*.32,1.5,.3],[n*.3,1.3,.85],.1,.08),t).add(s8(n*.3,1.28,.9,.09),r);return e.build(1)}var u8=2759188,d8=44,f8=class{route;group=new di;team=c8();sled=l8();lights;p=ry();kind=null;t=0;s=0;at=0;up=0;dropped=0;next=0;trail=[];onDrop=()=>{};onShow=()=>{};constructor(e){this.route=e;let t=new Cy;for(let e=0;e<6;e++)t.add(0,-99,0,Z.crimson,.75,0);for(let e=0;e<d8;e++)t.add(0,-99,0,e%3?Z.gold:Z.ivory,.55,1);this.lights=t.build(),this.lights.frustumCulled=!1,this.lights.geometry.attributes.position.setUsage(gt),this.group.add(this.team.m,this.sled.m,this.lights),this.group.visible=!1}plan(e,t){this.kind=e,this.at=t,this.t=0,this.up=0,this.dropped=0,this.group.visible=!1,this.trail.length=0}get active(){return this.group.visible}update(e,t){if(!this.kind||e.s<this.at)return;this.group.visible||(this.group.visible=!0,this.s=this.kind===`sleigh`?e.s-45:e.s+135,this.onShow(this.kind)),this.t+=t,r8.value=this.kind===`sleigh`?i8:1.35;let n=this.lights.geometry.attributes.position;for(let e=0;e<n.count;e++)n.setY(e,-99);this.kind===`sleigh`?this.fly(e,t,n):this.cross(e,t,n),n.needsUpdate=this.team.pose.needsUpdate=this.team.more.needsUpdate=this.sled.pose.needsUpdate=this.sled.more.needsUpdate=!0}fly(e,t,n){this.s+=(e.speed+(this.s<e.s+40?24:this.t<8.5?1.5:30))*t;let r=this.s-e.s;if(r>230||this.s>this.route.length-130){this.kind=null,this.group.visible=!1;return}let i=7+5*x0(20,-40,r)+22*x0(75,220,r),a=this.t*.62-.9,o=Math.sin(a)*11,s=this.route.at(this.s-16,o,this.p),c=Math.atan2(s.tx,s.tz)+Math.cos(a)*.85,l=J((r-60)/300,-.05,.35),u=Math.sin(c),d=Math.cos(c),f=(e,t)=>[s.x+u*e+d*t,s.y+i+Math.sin(l)*e+Math.sin(this.t*2.6+e*.25)*.22,s.z+d*e-u*t,c],p=f(0,0);this.sled.pose.setXYZW(0,p[0],p[1],p[2],p[3]),this.sled.more.setXY(0,l,0),this.sled.g.instanceCount=1,this.sled.m.visible=!0;for(let e=0;e<6;e++){let t=f((3.8+(e>>1)*2.4)*i8,(e%2?.55:-.55)*i8);this.team.pose.setXYZW(e,t[0],t[1],t[2],t[3]),this.team.more.setXY(e,l,this.t*9+e),n.setXYZ(e,t[0]+Math.sin(t[3])*1.2*i8,t[1]+1.83*i8,t[2]+Math.cos(t[3])*1.2*i8),e<4&&n.setY(e,-99)}this.team.g.instanceCount=6,this.next+=t,this.next>.045&&(this.next=0,this.trail.unshift([p[0]+(Math.random()-.5),p[1]+Math.random()*.7,p[2]+(Math.random()-.5)]),this.trail.length=Math.min(this.trail.length,d8)),this.trail.forEach((e,r)=>{e[1]-=t*.9,n.setXYZ(6+r,e[0],e[1],e[2])}),r>32&&this.dropped<5&&this.t>2.6+this.dropped*.55&&(this.onDrop(this.s+18,J(o*.4,-3.2,3.2)),this.dropped++)}cross(e,t,n){let r=this.s-e.s;if(r<62&&(this.up+=t),r<-60||this.up>7)this.kind=null,this.group.visible=!1;else{this.sled.m.visible=!1,this.team.g.instanceCount=5;for(let e=0;e<5;e++){let t=Math.max(0,this.up-e*.09),r=-8+e*2.1+this.t*1.5+t*1.5,i=this.s+e%2*2.3+t*t*2.5,a=this.route.at(i,r,this.p),o=t*t*3.8+t*3.4,s=Math.atan2(a.tz,-a.tx)-Math.min(1,t*1.1)*1.2;this.team.pose.setXYZW(e,a.x,a.y+o,a.z,s),this.team.more.setXY(e,Math.min(.5,t*.7),this.t*(t>0?11:5)+e*1.7),e===4&&n.setXYZ(e,a.x+Math.sin(s)*1.6,a.y+o+2.47,a.z+Math.cos(s)*1.6)}}}},p8=`G-66J0986M0T`,m8=location.hostname===`neellakhwani.com`;function h8(...e){(window.dataLayer??=[]).push(arguments)}var g8=`AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO GB CH`.split(` `);if(m8){let e={ad_storage:`denied`,ad_user_data:`denied`,ad_personalization:`denied`};h8(`consent`,`default`,{...e,analytics_storage:`denied`,region:g8}),h8(`consent`,`default`,{...e,analytics_storage:`granted`}),h8(`set`,`page_location`,location.origin+location.pathname+location.search),h8(`js`,new Date),h8(`config`,p8,{allow_google_signals:!1,allow_ad_personalization_signals:!1});let t=document.createElement(`script`);t.async=!0,t.src=`https://www.googletagmanager.com/gtag/js?id=${p8}`,document.head.append(t)}var _8=(e,t={})=>{m8&&h8(`event`,e,t)},v8=null,y8=e=>{v8=e,_8(`race_start`,e)},b8=e=>{v8&&_8(`race_finish`,{...v8,...e}),v8=null},x8=e=>{v8&&_8(`race_quit`,{...v8,...e}),v8=null},S8=new Set,C8=(e,t)=>{S8.has(e)||(S8.add(e),_8(`game_error`,{kind:e,detail:(t instanceof Error?`${t.name}: ${t.message}`:``).replace(/\S*(:\/\/|#)\S*/g,`…`).slice(0,95)}))};addEventListener(`error`,e=>{e.error&&C8(`script`,e.error)}),addEventListener(`unhandledrejection`,e=>C8(`script`,e.reason));var w8=16,T8=class{lamps=[];cells=new Map;clear(){this.lamps.length=0,this.cells.clear()}add(e){this.lamps.push(e);let t=Math.ceil(e.reach/w8),n=Math.floor(e.x/w8),r=Math.floor(e.z/w8);for(let i=-t;i<=t;i++)for(let a=-t;a<=t;a++){let t=(n+i+512)*4096+r+a+512,o=this.cells.get(t);o?o.push(e):this.cells.set(t,[e])}}sample(e,t,n,r){r[0]=r[1]=r[2]=0;let i=this.cells.get((Math.floor(e/w8)+512)*4096+Math.floor(n/w8)+512);if(i)for(let a of i){let i=((a.x-e)**2+(a.y-t)**2*.6+(a.z-n)**2)/(a.reach*a.reach);if(i<1){let e=(1-i)**2/(1+i*5);r[0]+=a.r*e,r[1]+=a.g*e,r[2]+=a.b*e}}return r}},E8=e=>Math.min(255,Math.round(Math.sqrt(Math.max(e,0)/4)*255));function ex(e){let t=w0(25),n=new Float32Array(e*4);for(let r=0;r<e*4;r++)n[r]=t.next();let r=new Sf;r.setAttribute(`position`,new K(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,1,0]),3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute(`aSeed`,new Cs(n,4)),r.instanceCount=e;let i={value:new U},a={value:new U},o={value:0},s=new ys(r,new hd({uniforms:{...X,uDrift:i,uVel:a,uLeaves:o},transparent:!0,depthWrite:!1,blending:1,vertexShader:`${uy}
    uniform vec3 uDrift, uVel; uniform float uLeaves; attribute vec4 aSeed; varying vec2 vQ; varying float vA; varying vec3 vT;
    void main(){
      vec3 box = vec3(44.,24.,44.);
      vec3 p = aSeed.xyz*box + uDrift*(.75+.5*aSeed.w); p.x += sin(uTime*.7+aSeed.w*40.)*.6; p.z += cos(uTime*.6+aSeed.w*70.)*.6;
      p = mod(p-cameraPosition, box)-box*.5; p.y += 3.;
      vec4 a = viewMatrix*vec4(p+cameraPosition,1.);
      // Stretch along the flake's path relative to the camera.
      vec3 rel = mat3(viewMatrix)*(vec3(0.,-1.7,0.)-uVel); vec4 b = a; b.xyz += rel*.013;
      vec2 dir = b.xy-a.xy; float l = length(dir); dir = l > 1e-4 ? dir/l : vec2(0.,1.);
      float r = .016+.022*aSeed.w; vT = vec3(.80,.85,.98); if (uLeaves > .5) { r = (.05+.05*aSeed.w)*(.35+.65*abs(sin(uTime*(2.+aSeed.x*3.)+aSeed.y*30.))); vT = aSeed.x < .5 ? vec3(.88,.42,.10) : aSeed.x < .8 ? vec3(.74,.16,.08) : vec3(.92,.70,.22); } vec2 side = vec2(-dir.y,dir.x);
      vec4 q = mix(a,b,position.y); q.xy += side*position.x*r + dir*(position.y*2.-1.)*r;
      vQ = position.xy*2.-vec2(0.,1.); vQ.x = position.x;
      float d = -a.z; vA = smoothstep(.8,3.,d)*(1.-smoothstep(16.,22.,d))*.8*r/(r+l*.12);
      gl_Position = projectionMatrix*q;
    }`,fragmentShader:`${uy}
    varying vec2 vQ; varying float vA; varying vec3 vT; void main(){ float a = (1.-smoothstep(.2,1.,dot(vQ,vQ)))*vA; if (a < .01) discard; gl_FragColor = vec4(vT,a); }`}));return s.frustumCulled=!1,s.renderOrder=9,{mesh:s,drift:i.value,velocity:a.value,leaves:o,setCount:t=>{r.instanceCount=Math.min(e,Math.round(t)),s.visible=t>0}}}var tx=24,nx=5;function rx(e,t,n,r,i){let a=[],o=[],s=[],c=[],l=w0(12);for(let e=0;e<=14;e++){let t=e/14*Math.PI*2,n=Math.sin(t),l=Math.cos(t),u=i(.13)*r*.72;a.push(n*u,.13*r,l*u,0,.985*r,0),o.push(n,.3,l,n,.3,l),s.push(0,0,0,0,0,0),e<14&&c.push(e*2,e*2+2,e*2+1)}for(let e=0;e<tx;e++){let t=.985-(e+.35)/tx*.86,n=i(Math.max(.12,t-.012))*r,u=Math.max(5,Math.round(n*6.2)),d=.07*r*(.55+n*.12);for(let i=0;i<u;i++){let f=(i+e%2*.5+l.range(-.2,.2))/u*Math.PI*2,p=n*l.range(.9,1.04),m=Math.PI*2*n/u*.82+.05,h=t*r+l.range(-.08,.08)+d*.75,g=Math.sin(f),_=Math.cos(f),v=a.length/3,y=l.next();for(let e=0;e<=nx;e++){let t=e/nx,n=p*(.12+.88*t),r=h-d*(t*t*1.25)+(t>.8?(t-.8)*.35:0),i=m*Math.sin(Math.PI*Math.min(.93,.18+t*.75))*.72*(e===nx?.12:1);for(let e of[-1,0,1])a.push(g*n+_*i*e,r-Math.abs(e)*i*.42,_*n-g*i*e),o.push(g*.55+_*e*.5,.75,_*.55-g*e*.5),s.push(t,e,y);if(e<nx)for(let t of[0,1]){let n=v+e*3+t;c.push(n,n+3,n+1,n+1,n+3,n+4)}}}}let u=new go,d=e=>new K(new Float32Array(e),3);return u.setAttribute(`position`,d(a)),u.setAttribute(`normal`,d(o)),u.setAttribute(`aFrond`,d(s)),u.setIndex(c),u.translate(e,t,n),u.computeBoundingSphere(),new ys(u,new hd({uniforms:X,side:2,vertexShader:`${uy} attribute vec3 aFrond; varying vec3 vP, vN, vF; void main(){ vP = position; vP.y += sin(uTime*1.1+aFrond.z*40.)*aFrond.x*aFrond.x*.025; vN = normal; vF = aFrond; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${dy}
varying vec3 vP, vN, vF; void main(){
      vec3 n = normalize(vN); float e = vF.x, w = abs(vF.y);
      // Needles sweep outward from the spine of each bough; the edge is cut into tips.
      float comb = e*15.-w*3.4+vF.z*7., tooth = abs(fract(comb)-.5)*2., fade = clamp(1.4-fwidth(comb)*1.6,0.,1.); if (e > .02 && w > .70+.28*mix(.5,tooth,fade)) discard;
      float needle = mix(.5,.5+.5*sin(comb*18.8+w*9.),clamp(1.3-fwidth(comb*3.),0.,1.)), up = gl_FrontFacing ? 1. : .4;
      float snow = smoothstep(.70,.90, e*.62+(1.-w)*.24+vnoise(vP.xz*2.6+vP.y)*.34-needle*.10)*(gl_FrontFacing ? 1. : 0.);
      vec3 a = mix(vec3(.014,.062,.040),vec3(.050,.190,.105),needle*.75+e*.35)*(.42+.85*e); a = mix(a, vec3(.60,.68,.84), snow*.72);
      vec3 warm = vec3(1.,.60,.30)*(.34+.26*vnoise(vP.xy*1.3+vP.z))*(.4+.6*e);
      gl_FragColor = finish(fogged(a*(lightOn(n)*1.25+warm)*up, vP)); }`}))}var ix=(e,t,n)=>new G(e,t,n),ax={peak:{horizon:[ix(.205,.12,.215),ix(.03,.04,.095)],zenith:[ix(.018,.028,.095),ix(.003,.005,.018)],glow:[ix(.62,.13,.13),ix(.07,.015,.045)],ambient:[ix(.085,.1,.205),ix(.034,.046,.11)],key:[ix(.075,.085,.155),ix(.105,.135,.235)],sun:new U(-.45,.55,-.7),dusk:new U(-.8,0,.6),fog:165,range:340,lines:[.3,.24],night:!0,snow:1,dust:ix(.8,.86,1),head:1,bank:1,fall:{share:1,leaves:!1}},coast:{horizon:[ix(.62,.68,.72),ix(.78,.42,.24)],zenith:[ix(.075,.23,.56),ix(.075,.105,.3)],glow:[ix(.42,.25,.1),ix(.85,.3,.06)],ambient:[ix(.36,.43,.54),ix(.27,.235,.34)],key:[ix(1.06,.86,.62),ix(1.05,.5,.23)],sun:new U(-.72,.34,.52),dusk:new U(-.8,0,.6),fog:420,range:620,lines:[0,0],night:!1,snow:0,dust:ix(.86,.74,.56),head:.16,bank:.12,fall:{share:0,leaves:!1}},maple:{horizon:[ix(.86,.62,.44),ix(.8,.46,.34)],zenith:[ix(.115,.165,.5),ix(.105,.105,.36)],glow:[ix(.32,.17,.06),ix(.5,.17,.08)],ambient:[ix(.33,.3,.42),ix(.29,.24,.38)],key:[ix(1.1,.8,.5),ix(1.05,.62,.36)],sun:new U(.55,.42,.62),dusk:new U(.66,0,.75),fog:190,range:370,lines:[0,0],night:!1,snow:0,dust:ix(.62,.52,.44),head:.22,bank:.2,fall:{share:.16,leaves:!0}}};for(let e of Object.values(ax))e.sun.normalize(),e.dusk.normalize();var ox=`
${uy}
attribute vec3 aGlow; attribute vec2 aRoad;
varying vec3 vP, vN, vG; varying vec2 vR;
void main(){ vP = position; vN = normal; vG = aGlow*aGlow*4.; vR = aRoad; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,sx=`
vec3 snow(vec3 p, vec3 n, vec3 glow, float dist){
  float rock = smoothstep(.80,.66,n.y + (vnoise(p.xz*.35)-.5)*.22);
  vec3 a = mix(vec3(.80,.86,1.), vec3(.075,.08,.13), rock);
  vec3 c = a*(lightOn(n) + carLight(p,n) + glow);
  if (dist < 32.) {
    vec2 q = floor(p.xz*26.); float s = h21(q);
    c += (1.-rock)*step(.988,s)*max(0.,.3+.7*sin(uTime*1.7+s*900.))*(1.-dist/32.)*(uMoon*2.6+glow*2.2+carLight(p,n)*1.6);
  }
  return contour(c, p.y, dist);
}`,cx=()=>new hd({uniforms:X,vertexShader:ox,fragmentShader:`${dy}
varying vec3 vP, vN, vG; varying vec2 vR;
${sx}
  void main(){ float d = distance(vP,cameraPosition); gl_FragColor = finish(fogged(snow(vP,normalize(vN),vG,d),vP)); }`}),lx=()=>new hd({uniforms:X,vertexShader:ox,fragmentShader:`${dy}
varying vec3 vP, vN, vG; varying vec2 vR;
${sx}
  void main(){
    float dist = distance(vP,cameraPosition); vec3 n = normalize(vN), v = (vP-cameraPosition)/dist;
    float d = vR.x, a = abs(d), s = vR.y;
    vec3 c;
    float edge = ${ey.toFixed(1)} - .35 + (vnoise(vP.xz*.8)-.5)*.9;
    float bank = smoothstep(edge-.25, edge+.25, a);
    if (bank < 1.) {
      // Two worn tracks per lane; powder gathers between them and at the crown.
      float lane = a-2.55, track = smoothstep(.62,.28,abs(abs(lane)-.82));
      float dust = vnoise(vP.xz*.42)*.5 + vnoise(vP.xz*1.9+4.)*.3; if (dist < 45.) dust += (vnoise(vP.xz*7.3)*.13 + vnoise(vP.xz*19.)*.07); else dust += .1;
      float cover = smoothstep(.50,.66, dust + (1.-track)*.28 - .10 + smoothstep(4.,5.4,a)*.3);
      vec3 tar = vec3(.050,.052,.070)*(.8+.4*vnoise(vP.xz*9.));
      vec3 light = lightOn(n)+carLight(vP,n)+vG;
      float dash = smoothstep(.075,.055,abs(d))*smoothstep(.02,0.,abs(fract(s/9.)-.5)-.19);
      tar = mix(tar, vec3(.72,.70,.66), dash*.85);
      vec3 r = reflect(v, normalize(n+vec3(vnoise(vP.xz*3.)-.5,0.,vnoise(vP.zx*3.+5.)-.5)*.10));
      float fr = .05+.95*pow(1.-max(dot(-v,n),0.),5.);
      vec3 wet = skyColor(r)*fr*.75 + vG*(.05+fr*.5);
      vec3 ice = vec3(.62,.68,.84)*light;
      c = mix(tar*light*1.6+wet, ice, cover*.66);
    }
    if (bank > 0.) c = mix(c, snow(vP,n,vG,dist), bank);
    gl_FragColor = finish(fogged(c,vP));
  }`}),ux=`
float fb(vec2 p){ return vnoise(p)*.55+vnoise(p*2.1+3.7)*.29+vnoise(p*4.3+8.1)*.16; }
float lineAt(float v,float c,float w){ float a=fwidth(v)*.75; return smoothstep(w*.5+a,w*.5-a,abs(v-c)); }
// Fallen leaves: a star in some cells of a grid, turned any way.
vec4 litter(vec2 p, float sc, float keep, float px){
  vec2 q = p*sc, id = floor(q), r = fract(q)-.5; float h0 = h21(id+3.1); if (h0 < keep) return vec4(0.);
  float an = h0*91.; r = mat2(cos(an),-sin(an),sin(an),cos(an))*(r-(vec2(h21(id+1.7),h21(id+5.9))-.5)*.6);
  float lf = length(r*vec2(1.,1.6))*(1.+.35*cos(atan(r.y,r.x)*5.)), t = h21(id+8.8);
  return vec4(t<.4 ? vec3(.80,.36,.03) : t<.72 ? vec3(.62,.11,.02) : t<.9 ? vec3(.80,.55,.08) : vec3(.36,.05,.02), smoothstep(.145+px*sc*.5,.115,lf)*smoothstep(.45,.10,px));
}
`,dx=`${ux}
vec3 land(vec3 p, vec3 n, vec3 glow, float dist){
  float a = fb(p.xz*.09), b = fb(p.xz*.55+11.), rock = smoothstep(.84,.70,n.y+(b-.5)*.25);
  float beach = smoothstep(3.6,2.1,p.y+(a-.5)*2.4), wet = smoothstep(.62,.12,p.y+(b-.5)*.3);
  vec3 g = mix(vec3(.150,.215,.045), vec3(.42,.385,.13), smoothstep(.34,.64,a*.6+b*.4)); g *= .72+.5*vnoise(p.xz*3.7);
  vec3 s = vec3(.80,.63,.42)*(.90+.16*vnoise(p.xz*1.3)); if (dist < 40.) s *= .93+.14*vnoise(p.xz*14.); s = mix(s, s*vec3(.52,.50,.50), wet);
  vec3 r = mix(vec3(.50,.42,.33), vec3(.66,.58,.47), vnoise(vec2(p.x*.4+p.z*.4,p.y*1.7)));
  return mix(mix(g,s,beach), r, rock*(1.-wet))*(lightOn(n)+carLight(p,n)+glow);
}`,fx=`${ux}
const vec3 SHADE = vec3(.46,.50,.70);
float canopy(vec2 p){ float m = fb(p*vec2(.062,.075)+70.)*.74+vnoise(p*.62+5.)*.13+vnoise(p*2.3)*.13; return smoothstep(.475,.525,m)*(1.-smoothstep(.70,.76,vnoise(p*1.1+33.)*.6+vnoise(p*3.7)*.4)*.8); }
vec3 grassTone(vec2 p){
  float a=fb(p*.11), b=fb(p*.6+11.), c=vnoise(p*5.)*.6+vnoise(p*14.)*.4;
  vec3 g = mix(vec3(.10,.17,.035), vec3(.33,.40,.06), smoothstep(.25,.7,a*.6+b*.4)); g = mix(g, vec3(.50,.47,.10), smoothstep(.55,.75,b)*.55); g = mix(g, vec3(.30,.13,.04), smoothstep(.56,.70,fb(p*.23+40.))*.8);
  return g*(.68+.62*c);
}
vec3 land(vec3 p, vec3 n, vec3 glow, float dist){
  vec3 g = grassTone(p.xz); if (dist < 60.) { vec4 l = litter(p.xz,2.4,.52,length(fwidth(p.xz))); g = mix(g,l.rgb,l.a); }
  return g*mix(vec3(1.),SHADE,canopy(p.xz))*(lightOn(n)+carLight(p,n)+glow);
}`,px={peak:`${sx}
#define land snow`,coast:dx,maple:fx},mx=e=>e===`peak`?cx():new hd({uniforms:X,vertexShader:ox,fragmentShader:`${dy}
varying vec3 vP, vN, vG; varying vec2 vR;
${px[e]}
void main(){ float d = distance(vP,cameraPosition); gl_FragColor = finish(fogged(land(vP,normalize(vN),vG,d),vP)); }`}),hx=e=>new hd({uniforms:X,vertexShader:ox,defines:e===`maple`?{WET:1}:{},fragmentShader:`${dy}
varying vec3 vP, vN, vG; varying vec2 vR;
${px[e]}
  void main(){
    float dist = distance(vP,cameraPosition), d = vR.x, a = abs(d), s = vR.y, hw = ${ey.toFixed(1)}; vec3 n = normalize(vN), v = (vP-cameraPosition)/dist; vec2 p = vP.xz; float px = length(fwidth(p));
    float grain = dist < 50. ? vnoise(p*7.)*.55+vnoise(p*26.)*.45 : .5, broad = fb(p*.13), mottle = fb(p*.55+4.);
    vec3 c = vec3(0.); float edge = a-hw-.35+(.5-vnoise(p*2.3))*.6+(.5-vnoise(p*8.))*.3, verge = smoothstep(0.,.16,edge);
    if (verge < 1.) {
      #ifdef WET
      vec3 tar = mix(vec3(.105,.105,.118), vec3(.205,.195,.188), smoothstep(.25,.75,broad));
      #else
      vec3 tar = mix(vec3(.185,.182,.190), vec3(.275,.262,.250), smoothstep(.25,.75,broad));
      #endif
      tar = mix(tar, tar*vec3(1.16,1.12,1.02), smoothstep(.5,.62,mottle)*.7)*(.82+.32*grain);
      // Where the tyres run.
      tar *= 1.-.13*smoothstep(.55,.2,abs(abs(a-2.55)-.82));
      float wear = smoothstep(.12,.42,vnoise(p*3.1)*.62+grain*.38); vec3 white = vec3(.86,.84,.78);
      tar = mix(tar, white, lineAt(a,hw-.42,.15)*wear*.95);
      float wet = 0.;
      #ifdef WET
      tar = mix(tar, vec3(.90,.47,.045), lineAt(a,.15,.12)*(.35+.65*wear));
      float dip = fb(p*.17+vec2(51.,7.))*.72+vnoise(p*1.35)*.17+vnoise(p*4.5)*.07; wet = smoothstep(.640,.652,dip); tar *= 1.-.34*smoothstep(.50,.64,dip);
      if (dist < 70.) { vec4 l = litter(p,1.7,mix(.90,.55,smoothstep(.45,1.,a/hw)),px); tar = mix(tar,l.rgb,l.a); wet *= 1.-l.a; l = litter(p+17.3,2.6,mix(.92,.60,smoothstep(.45,1.,a/hw)),px); tar = mix(tar,l.rgb,l.a); wet *= 1.-l.a; }
      tar *= mix(vec3(1.),SHADE,canopy(p));
      #else
      tar = mix(tar, white, lineAt(a,0.,.14)*wear*.9*smoothstep(.02,0.,abs(fract(s/9.)-.5)-.22));
      // Sand blown in from the beach.
      float sand = smoothstep(.56,.74,fb(p*vec2(.21,.13)+9.)*.8+vnoise(p*2.7)*.2+smoothstep(2.,5.4,a)*.14); tar = mix(tar, vec3(.70,.56,.38), sand*.55);
      #endif
      c = tar*(lightOn(n)+carLight(vP,n)+vG);
      vec3 r = reflect(v, normalize(n+vec3(vnoise(p*3.)-.5,0.,vnoise(p*3.+5.)-.5)*mix(.12,.03,wet))); float fr = pow(1.-max(dot(-v,n),0.),5.);
      c = mix(c, skyColor(r)*vec3(.9,.86,.84), wet*(.30+.6*fr)) + uMoon*pow(max(dot(r,uMoonDir),0.),60.)*(.10+wet*.9)*smoothstep(0.,.2,fr+.1);
    }
    if (verge > 0.) c = mix(c, land(vP,n,vG,dist), verge);
    gl_FragColor = finish(fogged(c,vP));
  }`}),gx=(e,t,n,r,i)=>{let a=new go;return a.setAttribute(`position`,new K(e,3)),a.setAttribute(`normal`,new K(t,3)),a.setAttribute(`aGlow`,new K(n,4,!0)),a.setAttribute(`aRoad`,new K(r,2)),a.setIndex(new K(i,1)),a.computeBoundingSphere(),a},_x=(e,t)=>{let n=new ys(e,t);return n.matrixAutoUpdate=!1,n};function vx(e,t){let n=new di,r=[0,0,0],i=-432,a=-384,o=Math.ceil((e.summit.z+290-a)/96),s=o*16+3,c=new Float32Array(147*s),l=new Float32Array(147*s),u=new Float32Array(147*s);for(let t=0;t<s;t++)for(let n=0;n<147;n++){let r=i+(n-1)*6,o=a+(t-1)*6,s=e.nearest(r,o),d=t*147+n;u[d]=s?s[1]:99,c[d]=e.height(r,o,s),l[d]=u[d]<17?-1.9*(1-Math.max(0,u[d]-10.5)/6.5):0}let d=mx(e.map),f=new Set;for(let e=0;e<o;e++)for(let o=0;o<9;o++){let s=!1;for(let t=0;t<=16&&!s;t+=4)for(let n=0;n<=16;n+=4)if(u[(e*16+t+1)*147+o*16+n+1]<99){s=!0;break}if(!s)continue;f.add(`${o},${e}`);let p=new Float32Array(867),m=new Float32Array(867),h=new Uint8Array(1156),g=new Float32Array(578),_=new Uint16Array(1536),v=0;for(let n=0;n<=16;n++)for(let s=0;s<=16;s++,v++){let u=(e*16+n+1)*147+o*16+s+1,d=i+(o*16+s)*6,f=a+(e*16+n)*6,g=c[u]+l[u];p.set([d,g,f],v*3);let _=c[u-1]-c[u+1],y=c[u-147]-c[u+147],b=Math.hypot(_,12,y);m.set([_/b,12/b,y/b],v*3),t.sample(d,g,f,r),h.set([E8(r[0]),E8(r[1]),E8(r[2]),0],v*4)}for(let e=0,t=0;e<16;e++)for(let n=0;n<16;n++){let r=e*17+n,i=r+16+1;_.set([r,i,r+1,r+1,i,i+1],t),t+=6}n.add(_x(gx(p,m,h,g,_),d))}{let t=[],r=[],o=[],s=(t,n)=>e.height(t,n);for(let e=-4;e<15;e++)for(let n=-5;n<14;n++){if(f.has(`${n},${e}`))continue;let c=t.length/3,l=new Float32Array(121);for(let t=0;t<11;t++)for(let r=0;r<11;r++)l[t*11+r]=s(i+(n*8+r-1)*12,a+(e*8+t-1)*12);for(let o=0;o<=8;o++)for(let s=0;s<=8;s++){let c=(o+1)*11+s+1,u=l[c-1]-l[c+1],d=l[c-8-3]-l[c+8+3],f=Math.hypot(u,24,d);t.push(i+(n*8+s)*12,l[c],a+(e*8+o)*12),r.push(u/f,24/f,d/f)}for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=c+e*9+t,r=n+8+1;o.push(n,r,n+1,n+1,r,r+1)}}let c=t.length/3,l=new go;l.setAttribute(`position`,new K(new Float32Array(t),3)),l.setAttribute(`normal`,new K(new Float32Array(r),3)),l.setAttribute(`aGlow`,new K(new Uint8Array(c*4),4,!0)),l.setAttribute(`aRoad`,new K(new Float32Array(c*2),2)),l.setIndex(o),l.computeBoundingSphere();let u=_x(l,d);u.name=`beyond`,n.add(u)}let p=ax[e.map].bank,m=e.map===`peak`?lx():hx(e.map),h=[-17,-12.5,-9.4,-7.9,-6.9,-5.9,-5.2,-2.6,0,2.6,5.2,5.9,6.9,7.9,9.4,12.5,17],g=h.length,_=ry(),v=(t,n,r)=>{let i=Math.abs(r)>1e-4&&n*r>0?Math.min(Math.abs(n),.9/Math.abs(r)):Math.abs(n),a=Math.sign(n)*i;e.at(t,a,_);let o=Math.abs(n),s=_.y;return o>9?s=Y(_.y+.35*p,e.height(_.x,_.z),Math.min(1,(o-9)/5)):o>5.5&&(s+=(o<7.5?(o-5.5)*.36:.72-(o-7.5)*.24)*(.7+.6*E0(_.x*.3,_.z*.3))*p),o>16&&(s-=.7),[_.x,s,_.z]},y=Math.floor(e.length/2)*2;for(let i=0;i<y;i+=96){let a=Math.min(96,y-i)/2+1,o=a*g,s=new Float32Array(o*3),c=new Float32Array(o*3),l=new Uint8Array(o*4),u=new Float32Array(o*2),d=new Uint16Array((a-1)*(g-1)*6);for(let n=0;n<a;n++){let a=i+n*2,o=e.at(a,0,_).k;for(let e=0;e<g;e++){let i=n*g+e,c=v(a,h[e],o);s.set(c,i*3),u.set([h[e],a],i*2),t.sample(c[0],c[1],c[2],r),l.set([E8(r[0]),E8(r[1]),E8(r[2]),0],i*4)}}let f=0;for(let e=0;e<a-1;e++)for(let t=0;t<g-1;t++){let n=e*g+t,r=n+g;d.set([n,r,n+1,n+1,r,r+1],f),f+=6}for(let t=0;t<a;t++)for(let n=0;n<g;n++){let r=(t*g+n)*3,a=(t*g+Math.max(0,n-1))*3,o=(t*g+Math.min(g-1,n+1))*3,l=i+t*2;e.at(l,0,_);let u=s[o]-s[a],d=s[o+1]-s[a+1],f=s[o+2]-s[a+2],p=_.tx,m=_.grade,h=_.tz,v=m*f-h*d,y=h*u-p*f,b=p*d-m*u,x=Math.hypot(v,y,b)*(y<0?-1:1)||1;v/=x,y/=x,b/=x,c.set([v,y,b],r)}n.add(_x(gx(s,c,l,u,d),m))}return n}var yx=()=>({p:[],n:[],a:[]});function bx(e,t,n){for(let r=0;r<t.length-1;r++)for(let i=0;i<n;i++){let a=(e,t)=>{let r=t/n*Math.PI*2;return[e[0]+Math.cos(r)*e[3],e[1],e[2]+Math.sin(r)*e[3],Math.cos(r),Math.sin(r)]},o=a(t[r],i),s=a(t[r+1],i),c=a(t[r+1],i+1),l=a(t[r],i+1);for(let t of[o,s,c,o,c,l])e.p.push(t[0],t[1],t[2]),e.n.push(t[3],.15,t[4]),e.a.push(0,0)}}function xx(e,t,n,r,i,a,o,s){let c=new rd(1,o).attributes.position;for(let o=0;o<c.count;o++){let l=[c.getX(o),c.getY(o),c.getZ(o)],u=i*(.82+.36*E0(l[0]*1.7+s*3.1,l[1]*1.7+l[2]*1.3+s));e.p.push(t+l[0]*u,n+l[1]*u*a,r+l[2]*u);let d=[l[0],l[1]*.9+.35,l[2]],f=Math.hypot(d[0],d[1],d[2]);e.n.push(d[0]/f,d[1]/f,d[2]/f),e.a.push(1,0)}}function Sx(e,t,n,r,i,a){let o=e=>{let o=e%i,s=o/i*Math.PI*2+a,c=r*(o%2?.74:1.08)*(.9+.2*E0(o*1.9,a*5));return[Math.cos(s)*c,t-(o%2?0:n*.16),Math.sin(s)*c,Math.cos(s),Math.sin(s)]};for(let r=0;r<i;r++){let i=o(r),a=o(r+1);for(let r of[[0,t+n,0,(i[3]+a[3])/2,(i[4]+a[4])/2],a,i])e.p.push(r[0],r[1],r[2]),e.n.push(r[3]*.85,.5,r[4]*.85),e.a.push(1,0)}}function Cx(e,t,n,r,i,a,o,s){let c=Math.cos(i),l=Math.sin(i),u=(e,i)=>{let s=e*a,u=n+o*e*a-e*e*a*(.78+o*.5),d=i*a*.15*Math.sin(Math.PI*Math.min(.97,.12+e*.88));return[t+c*s-l*d,u-Math.abs(d)*.55,r+l*s+c*d,e,i]};for(let t=0;t<s;t++)for(let n of[-1,1]){let r=u(t/s,0),i=u((t+1)/s,0),a=u((t+1)/s,n),o=u(t/s,n);for(let t of[r,i,a,r,a,o])e.p.push(t[0],t[1],t[2]),e.n.push(c*.35-l*t[4]*.5,.8,l*.35+c*t[4]*.5),e.a.push(2+Math.abs(t[4])*.9,t[3])}}var wx=e=>{let t=new go;return t.setAttribute(`position`,new K(new Float32Array(e.p),3)),t.setAttribute(`normal`,new K(new Float32Array(e.n),3)),t.setAttribute(`aPart`,new K(new Float32Array(e.a),2)),t},Tx={maple:()=>{let e=yx(),t=yx();return bx(e,[[0,-.08,0,.036],[.03,.26,.01,.024],[-.01,.62,0,.012]],5),bx(e,[[.03,.25,.01,.017],[.22,.56,.06,.007]],3),bx(e,[[.02,.28,.01,.017],[-.12,.56,-.2,.007]],3),bx(e,[[.02,.32,0,.015],[-.16,.6,.17,.006]],3),[[0,.8,0,.23],[.27,.6,.07,.24],[-.19,.64,.21,.23],[-.11,.55,-.27,.24],[.16,.71,-.17,.2]].forEach((t,n)=>xx(e,t[0],t[1],t[2],t[3],.62,1,n)),bx(t,[[0,-.08,0,.034],[0,.55,0,.018]],3),xx(t,.05,.69,.05,.36,.66,1,2),[wx(e),wx(t)]},palm:()=>{let e=yx(),t=yx(),n=[.12,.8,.02];bx(e,[[0,-.05,0,.026],[.008,.2,0,.018],[.04,.48,.007,.015],[...n,.013]],6),xx(e,n[0],n[1]+.008,n[2],.03,1,0,1),bx(t,[[0,-.05,0,.024],[.04,.48,0,.015],[...n,.013]],3);for(let t=0;t<13;t++)Cx(e,...n,t*2.4,.36+t%3*.05,t<4?1.05:t<9?.52:.05,5);for(let e=0;e<7;e++)Cx(t,...n,e*.9,.38,e%2?.75:.25,2);return[wx(e),wx(t)]},bush:()=>{let e=yx(),t=yx();return xx(e,0,.38,0,.62,.8,1,5),xx(e,.5,.26,.2,.42,.8,1,6),xx(t,.12,.34,.05,.68,.72,0,5),[wx(e),wx(t)]},cypress:()=>{let e=yx(),t=yx();return bx(e,[[0,-.05,0,.02],[0,.2,0,.02]],4),xx(e,0,.36,0,.115,2.5,1,3),xx(e,.008,.64,0,.09,3.7,1,4),xx(t,0,.5,0,.115,4.1,0,3),[wx(e),wx(t)]},cedar:()=>{let e=yx(),t=yx();return bx(e,[[0,-.05,0,.022],[0,.6,0,.012]],4),[[.13,.34,.21],[.29,.32,.18],[.45,.29,.145],[.6,.25,.11],[.74,.26,.07]].forEach(([t,n,r],i)=>Sx(e,t,n,r,12,i*1.3)),bx(t,[[0,-.05,0,.022],[0,.4,0,.012]],3),Sx(t,.13,.5,.2,6,0),Sx(t,.4,.6,.14,6,1.4),[wx(e),wx(t)]}},Ex=(...e)=>e.map(e=>new G(e)),e5={maple:Ex(0xd42a0c,0xb81a0e,0xe23c0e,0xee7408,0xe65a0a,0xe8a818),palm:Ex(6060578,7046184,4877088,8030768,5665834,6455338),bush:Ex(5599274,7110452,4678186,8226112,9194090,6257200),cypress:Ex(2968100,3428906,2638378,3889708,2968100,3428906),cedar:Ex(3099170,3955236,4875810,2769446,5664799,3559967)},t5={maple:new G(3812392),palm:new G(9073240),bush:new G(3812392),cypress:new G(4864556),cedar:new G(4862760)},n5=e=>new hd({uniforms:{...X,uTones:{value:e5[e]},uBark:{value:t5[e]}},side:2,vertexShader:`${uy}
  uniform vec3 uTones[6]; attribute vec4 aTree, aGlow; attribute vec2 aPart; varying vec3 vP, vN, vG, vL, vT; varying vec2 vA;
  void main(){
    float a = aGlow.w*25.13, c = cos(a), s = sin(a); mat2 R = mat2(c,s,-s,c); vec3 p = position; p.xz = R*p.xz; vL = position*aTree.w+aTree.xyz*.37;
    float sway = sin(uTime*.9+a*3.+aTree.x*.1)+.4*sin(uTime*2.3+position.x*5.+a); p.x += sway*position.y*position.y*.018*(aPart.x > 1.5 ? 1.8 : 1.);
    if (aPart.x > 1.5) p.y += sin(uTime*1.7+position.x*9.+a)*aPart.y*aPart.y*.012;
    p *= aTree.w; vP = p+aTree.xyz; vN = normal; vN.xz = R*vN.xz; vG = aGlow.rgb*aGlow.rgb*4.; vA = aPart; vT = uTones[int(floor(fract(aGlow.w*7.31)*5.99))];
    gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.);
  }`,fragmentShader:`${dy}
uniform vec3 uBark; varying vec3 vP, vN, vG, vL, vT; varying vec2 vA;
  float h31(vec3 p){ p = fract(p*.1031); p += dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  void main(){
    vec3 n = normalize(vN), v = normalize(vP-cameraPosition); float dist = distance(vP,cameraPosition), sun = pow(max(dot(v,uMoonDir),0.),3.); vec3 c;
    if (vA.x < .5) c = uBark*(.7+.5*vnoise(vec2(vL.x*9.+vL.z*9.,vL.y*3.)))*(lightOn(n)*.85+carLight(vP,n)+vG);
    else if (vA.x > 1.5) {
      float w = clamp((vA.x-2.)/.9,0.,1.), comb = vA.y*24.-w*5.; if (w > .12 && dist < 90. && abs(fract(comb)-.5) > .5-.32*w*smoothstep(90.,30.,dist)) discard;
      c = vT*(.55+.6*vA.y)*(lightOn(n)+carLight(vP,n)+vG)+vT*uMoon*sun*.7;
    } else {
      // Leaves in handfuls: each cell of space has its own shade, and the outline is cut along the same cells.
      float k = dist < 45. ? 3.4 : 1.7; vec3 q = vL*k+vec3(vnoise(vL.xy*k*2.),vnoise(vL.yz*k*2.),vnoise(vL.zx*k*2.))*.9; float h = h31(floor(q)), rim = abs(dot(n,v)); if (rim < .16+.34*h && dist < 160.) discard;
      vec3 t = vT*mix(vec3(.62,.55,.66), vec3(1.28,1.18,.92), h); t = mix(t, t*vec3(1.3,1.25,.7), step(.82,h)); float deep = .55+.45*smoothstep(-.5,.7,n.y);
      c = t*deep*(lightOn(n)*1.12+carLight(vP,n)+vG)+t*uMoon*(.10+.75*sun);
    }
    gl_FragColor = finish(fogged(c,vP));
  }`});function r5(e,t,n){let r=w0(t===`coast`?88:31),i=ry(),a=e.summit,o={},s=(t,n,r,i,a=.2)=>{(o[t]??=[]).push([n,e.height(n,r)-a,r,i])},c=(t,r,i)=>{let o=e.nearest(t,r);return!!o&&o[1]>=i&&!n(t,r)&&Math.hypot(t-a.x,r-a.z)>33};if(t===`coast`){for(let t=14;t<e.length-60;t+=r.range(9,24)){let n=r.chance(.6)?-1:1;E0(t*.013,n*7)<.4||(e.at(t,n*r.range(8.6,11),i),c(i.x,i.z,8.2)&&s(`palm`,i.x,i.z,r.range(6.5,10.5)))}for(let t=-330;t<a.z+80;t+=7.4)for(let n=-330;n<330;n+=7.4){let i=n+r.range(-3.4,3.4),a=t+r.range(-3.4,3.4),o=r.next(),l=r.next();if(!c(i,a,9.6)||e.nearest(i,a)[1]>90)continue;let u=e.height(i,a),d=e.inland(i,a);if(u<3.4){u>1.9&&o<.09&&s(`palm`,i,a,6+l*5);continue}let f=E0(i*.021+3,a*.021);d>14&&f>.55&&o<.42?s(`cypress`,i,a,5+l*7):o>(d>0?.62:.8)&&s(`bush`,i,a,.8+l*l*2.4,.1)}return o}for(let t of[1,-1])for(let n=8;n<e.length-50;n+=r.range(4.6,9.5))e.at(n,t*r.range(9.4,13),i),E0(n*.021,t*5+9)>.3&&c(i.x,i.z,8.9)&&s(`maple`,i.x,i.z,r.range(7.5,11.5));for(let t=-330;t<a.z+190;t+=8.6)for(let n=-330;n<330;n+=8.6){let i=n+r.range(-3.8,3.8),a=t+r.range(-3.8,3.8),o=r.next(),l=r.next();if(!c(i,a,14.5))continue;let u=e.nearest(i,a)[1];u>90||o>.93-u/260||(E0(i*.019+3,a*.019)>.5&&u>20?s(`cedar`,i,a,9+l*8):s(`maple`,i,a,7+l*5.5))}for(let t=10;t<e.length-50;t+=r.range(6,17))e.at(t,(r.chance(.5)?1:-1)*r.range(7.7,8.8),i),c(i.x,i.z,7.5)&&s(`bush`,i.x,i.z,r.range(.6,1.2),.1);return o}function i5(e,t){let n=new di,r=[],i=[0,0,0],a=[];for(let o of Object.keys(e)){let[s,c]=Tx[o](),l=n5(o),u=new Map;a.push(s,c,l);for(let t of e[o]){let e=`${Math.floor(t[0]/112)},${Math.floor(t[2]/112)}`,n=u.get(e);n?n.push(t):u.set(e,[t])}for(let e of u.values()){let a=new Float32Array(e.length*4),o=new Uint8Array(e.length*4),u=new U(1e9,1e9,1e9),d=new U(-1e9,-1e9,-1e9),f=new U;e.forEach((e,n)=>{a.set(e,n*4),t.sample(e[0],e[1]+2,e[2],i),o.set([E8(i[0]),E8(i[1]),E8(i[2]),Math.floor(((e[0]*12.9898+e[2]*78.233)%1+1)%1*255)],n*4);let r=e[3]*.6;u.min(f.set(e[0]-r,e[1],e[2]-r)),d.max(f.set(e[0]+r,e[1]+e[3]*1.1,e[2]+r))});let p=new Cs(a,4),m=new Cs(o,4,!0),h=u.clone().add(d).multiplyScalar(.5),g=h.distanceTo(d),_=t=>{let r=new Sf;for(let e of[`position`,`normal`,`aPart`])r.setAttribute(e,t.attributes[e]);r.setAttribute(`aTree`,p),r.setAttribute(`aGlow`,m),r.instanceCount=e.length,r.boundingSphere=new ao(h,g);let i=new ys(r,l);return i.matrixAutoUpdate=!1,n.add(i),i};r.push({center:h,radius:g,near:_(s),far:_(c)})}}return{group:n,cells:r,trash:a}}var a5=1052692,o5=0xf0ece2,s5=0xc4301c,c5=3948876,l5=4861988,u5=9276036,d5=(e,t,n,r,i,a,o=0)=>{let s=new gc(e,t,n);return o&&s.rotateY(o),s.translate(r,i,a),s},f5=(e,t,n,r,i,a,o=10)=>{let s=new _c(t,e,n,o);return s.translate(r,i,a),s},p5=(e,t,n,r,i=1)=>{let a=new ad(e,10,7);return a.scale(1,i,1),a.translate(t,n,r),a},m5=(e,t,n,r,i,a)=>{let o=new _c(.18,.7071,1,4,3);o.rotateY(Math.PI/4);let s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getY(e)+.5,n=1-.42*Math.sin(t*Math.PI)*.5;s.setX(e,s.getX(e)*n),s.setZ(e,s.getZ(e)*n),t<.02&&Math.abs(s.getX(e))>.3&&Math.abs(s.getZ(e))>.3&&s.setY(e,s.getY(e)+.14)}return o.scale(e,n,t),o.computeVertexNormals(),o.translate(r,i+n/2,a),o};function h5(e){let t=ry(),n=w0(e.map===`coast`?12:9),r=[],i=(n,i,a,o)=>{e.at(n,i,t);let s=e.nearest(t.x,t.z);s&&s[1]>13&&Math.hypot(t.x-e.summit.x,t.z-e.summit.z)>45&&!r.some(e=>Math.hypot(e[0]-t.x,e[1]-t.z)<11)&&r.push([t.x,t.z,Math.atan2(t.tx,t.tz)-Math.sign(i)*Math.PI/2,a,n,o])},a=e.length;if(e.map===`coast`)for(let[e,t]of[[.004,9],[.13,5],[.27,7],[.42,4],[.55,8],[.7,4],[.84,7]])for(let r=0;r<t;r++)i(a*e+r*13+n.range(-3,3),r%3==1?33+n.range(0,6):17+n.range(0,4),n.range(.85,1.2),Math.floor(n.next()*3));else for(let[e,t]of[[.004,6],[.16,3],[.3,3],[.44,4],[.6,3],[.75,3],[.88,3]])for(let r=0;r<t;r++)i(a*e+r*21+n.range(-4,4),(r%2?1:-1)*n.range(16.5,19),n.range(.85,1.1),Math.floor(n.next()*3));return r}var g5=(e,t,n,r,i=1)=>new cr().makeRotationY(r).scale(new U(i,i,i)).setPosition(e,t,n);function _5(e,t,n,r,i){let a=[0xf3ead9,0xf0d9b8,0xe9e6df][r],o=[3108776,4165510,0xc46a3c][r],s=(t,r,i=0)=>e.add(t,r,i,n);if(s(d5(7,8,6,0,-.6,0),a),r!==1){let e=new gl;e.moveTo(-3.9,0),e.lineTo(3.9,0),e.lineTo(0,1.7);let t=new ed(e,{depth:6.7,bevelEnabled:!1});t.translate(0,3.4,-3.35),s(t,0xb4552f)}else s(d5(7.3,.3,6.3,0,3.5,0),0xfaf5ea),s(d5(3.6,2.6,3.4,1.5,4.8,-1.1),a),s(d5(3.9,.25,3.7,1.5,6.15,-1.1),0xfaf5ea);for(let e of[-2.2,2.2]){s(d5(1.1,1.35,.1,e,1.9,3),3819088,.05);for(let t of[1,-1])s(d5(.42,1.4,.08,e+t*.8,1.9,3.04),o)}s(d5(1.15,2.2,.1,0,.9,3.02),o),s(d5(8.2,.7,4,0,-.45,3.4),0xd9c9ae);{let e=new gc(4.4,.06,2.4);e.rotateX(.24),e.translate(0,2.75,4.2),s(e,i.chance(.5)?0xe6843c:0xf4ecdc)}for(let e of[-2.1,2.1])s(f5(.05,.05,2.7,e,1.1,5.3,5),0xf4ecdc);let c=new U;for(let e=0;e<=8;e++)c.set(-2.1+e/8*4.2,2.36-Math.sin(e/8*Math.PI)*.2,5.4).applyMatrix4(n),t.add(c.x,c.y,c.z,e%2?Z.warm:Z.crimson,.8)}function v5(e,t,n,r){let i=(t,r,i=0)=>e.add(t,r,i,n);i(d5(8,6.4,6,0,0,0),r===1?0xd9cdb6:7031350),i(d5(8.15,.16,6.15,0,.35,0),l5),i(d5(8.15,.18,6.15,0,3.05,0),l5);for(let e=-4;e<=4;e+=2)i(d5(.18,6.4,.18,e,0,3.02),l5);i(d5(3.7,2.2,.08,-1,1.5,3.02),0xffd9a0,.55);for(let e=0;e<6;e++)i(d5(.05,2.2,.12,-2.8+e*.72,1.5,3.04),l5);i(d5(3.7,.05,.12,-1,1.5,3.04),l5),i(d5(1.5,2.1,.1,2.9,1.35,3.02),3754076),i(m5(11,9,2.9,0,3.1,0),c5),i(d5(4.4,.32,.4,0,6.05,0),2895928);{let e=new gc(8.6,.12,1.7);e.rotateX(.3),e.translate(0,2.85,3.8),i(e,c5)}for(let e of[-3.4,3.4]){i(p5(.24,e,2.25,4.1,1.3),0xe8512e,.85);let r=new U(e,2.25,4.1).applyMatrix4(n);t.add(r.x,r.y,r.z,Z.gold,1.6,0)}}function y5(e,t){let{route:n,glow:r,signs:i}=e,a=n.map===`coast`,o=w0(77),s=ry(),c=n.length,l=n.summit;for(let[i,s,c,l,u,d]of t){let{solid:t,bulbs:f}=e.at(u),p=g5(i,n.height(i,s)-.2,s,c,l);a?_5(t,f,p,d,o):(v5(t,f,p,d),r.add({x:i+Math.sin(c)*5,y:n.height(i,s)+1,z:s+Math.cos(c)*5,r:.5,g:.24,b:.08,reach:10}))}let u=(e,t,r,i=!1)=>(n.at(e,t,s),new cr().makeRotationY(Math.atan2(s.tx,s.tz)+Math.PI).setPosition(s.x,(i?n.height(s.x,s.z):s.y)+r,s.z));for(let t=5;t>0;t--){let r=_v-t*1e3,o=u(r,(n.k[r]>0?-1:1)*8.4,2.1),{solid:s}=e.at(r);s.add(d5(2.5,.8,.08,0,0,0),a?2056079:1923644,0,o);for(let e of[1,-1])s.add(d5(.08,2.6,.08,e*.95,-1.1,-.05),0xc9ccd0,0,o);i.add(2.4,.6,o.clone().multiply(new cr().makeTranslation(0,0,.05)),e=>{e.fillStyle=a?`#1f5f8f`:`#1d5a3c`,e.fillRect(0,0,512,128),e.fillStyle=`#fff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`600 84px "Vend Sans Variable", system-ui`,e.fillText(`${t} km`,256,68)})}let d=(e,t,r)=>(n.at(e,t,s),[s.x,s.y+r,s.z]),f=new G(a?o5:9146504),p=new G(a?0xe2dccd:7172459),m=[0,1,0];for(let t=0;t<c-.5;t+=4)for(let r of[1,-1]){let i=Math.min(c,t+4),o=r*ty,{solid:l}=e.at(t);n.at(t,0,s);let u=[-r*s.tz,0,r*s.tx],h=(e,n,a=0,s=0)=>l.quad(d(t,o+r*a,e),d(i,o+r*a,e),d(i,o+r*s,n),d(t,o+r*s,n),f,[u[0]*.95,.3,u[2]*.95]);a?(h(.34,.46),h(.68,.82),l.quad(d(t,o,.82),d(i,o,.82),d(i,o+r*.12,.82),d(t,o+r*.12,.82),f,m)):(h(.46,.58,0,-.08),h(.58,.64,-.08,0),h(.64,.7,0,-.08),h(.7,.82,-.08,0));let g=a?.16:.12;for(let[e,n]of[[-.02,u],[.12,u]])l.quad(d(t,o+r*e,-.3),d(t+g,o+r*e,-.3),d(t+g,o+r*e,.92),d(t,o+r*e,.92),p,n)}let h=[0xd8402c,0xf2ede0,3112810,0xf0b23c,3108776].map(e=>new G(e));for(let t=46;t<c-90;t+=12){let i=Math.floor(t/170)%3,o=a?i===1?1:-1:t%24<12?1:-1;if(a&&i===2)continue;let{solid:c,bulbs:l}=e.at(t),u=o*(ty+.35);n.at(t,0,s);let f=[-o*s.tz,0,o*s.tx];if(a){if(c.quad(d(t,u,0),d(t+.09,u,0),d(t+.09,u,3.1),d(t,u,3.1),p,f),Math.floor((t+12)/170)!==Math.floor(t/170))continue;for(let e=0;e<9;e++){let n=t+.3+e*1.3,r=e=>3.02-Math.sin(e/12*Math.PI)*.5,i=d(n,u,r(n-t)),a=d(n+1,u,r(n-t+1)),o=d(n+.5,u,r(n-t+.5)-.62);c.quad(i,a,o,o,h[e%5],f,.12)}}else{c.quad(d(t,u,0),d(t+.09,u,0),d(t+.09,u,2.9),d(t,u,2.9),new G(l5),f),c.quad(d(t,u,2.72),d(t,u-o*.6,2.72),d(t,u-o*.6,2.8),d(t,u,2.8),new G(l5),[s.tx,0,s.tz]);let e=d(t,u-o*.5,2.3);c.add(p5(.27,e[0],e[1],e[2],1.3),t%48<24?0xe8432a:0xffe2b0,.75),l.add(e[0],e[1],e[2],t%48<24?Z.crimson:Z.warm,1.7,0),r.add({x:e[0],y:e[1]-1,z:e[2],r:.3,g:.12,b:.045,reach:6})}}if(a){for(let t=90;t<c-200;t+=o.range(9,30)){let r=-o.range(24,52);n.at(t,r,s);let i=n.height(s.x,s.z);if(i<.7||i>2.6)continue;let{solid:a}=e.at(t),c=g5(s.x,i,s.z,o.range(0,6)),l=[0xe04a34,0xf4b942,3114672,0xf2ede0][Math.floor(o.next()*4)];a.add(f5(.04,.04,2.3,0,1.1,0,5),o5,0,c);let u=new vc(1.5,.55,10,1,!0);u.translate(0,2.25,0),a.add(u,l,.05,c),a.add(d5(.8,.05,1.8,.7,.06,.2,.2),o.chance(.5)?o5:4165510,0,c)}for(let t=60;t<c-60;t+=o.range(90,210)){if(n.at(t,-o.range(112,230),s),n.height(s.x,s.z)>-2.5)continue;let{solid:r}=e.at(t),i=g5(s.x,0,s.z,o.range(0,6),o.range(1.2,1.9)),a=f5(.55,1,1,0,.32,0,10);a.scale(1,1,3.1),r.add(a,o5,.05,i),r.add(d5(1.1,.5,1.9,0,.95,-.5),0x9a6a42,0,i),r.add(f5(.06,.04,8,0,4.6,.3,5),0xd8d2c4,0,i);for(let[e,t,n]of[[.15,-2.6,7.6],[.5,2.7,6.2]])r.quad(...[[0,1.5,e],[0,1.5,t],[0,n,e],[0,n,e]].map(e=>new U(...e).applyMatrix4(i).toArray()),new G(0xfaf4e6),[i.elements[0],.2,i.elements[2]],.12)}let{solid:t,bulbs:r}=e.at(c),i=g5(l.x,l.y,l.z,0),a=(e,n,r=0)=>t.add(e,n,r,i);a(f5(6.4,6,1.5,0,.2,0,24),0xcfc4b0);for(let e=0;e<5;e++){let t=e=>3.1-e*.085;a(f5(t(e*3),t(e*3+3),3,0,2.4+e*3,0,24),e%2?0xd23a26:0xf6f1e6)}a(f5(2.6,2.7,.35,0,16.1,0,20),a5);for(let e=0;e<16;e++){let t=e/16*6.283;a(f5(.04,.04,1,Math.cos(t)*2.5,16.7,Math.sin(t)*2.5,4),o5)}a(f5(1.35,1.35,2.2,0,17.3,0,12),0xffe6b0,1.1);{let e=new vc(1.9,1.5,16);e.translate(0,19.1,0),a(e,0xd23a26)}a(p5(.25,0,20,0),a5);for(let e=0;e<230;e++){let t=e/230,n=1.6+t*14,i=t*31,a=3.22-n*.085+.1;r.add(l.x+Math.cos(i)*a,l.y+n,l.z+Math.sin(i)*a,[Z.warm,Z.ivory,Z.crimson][e%3],1.7)}r.add(l.x,l.y+17.3,l.z,Z.ivory,15,1);{n.at(c-6,0,s);let e=Math.atan2(s.x-l.x,s.z-l.z);a(d5(1.4,2.4,.3,Math.sin(e)*3,2.1,Math.cos(e)*3,e),3108776)}for(let e=0;e<26;e++){let r=-1.2+e/26*4.6,i=o.range(46,72),a=l.x+Math.sin(r-1.5)*i,s=l.z+Math.cos(r-1.5)*i;if(n.nearest(a,s)[1]<14||n.height(a,s)>1.2)continue;let c=Math.max(-1,n.height(a,s)),u=new ad(o.range(1,3.4),6,5);u.scale(1,.7,1.2),u.rotateY(o.range(0,6)),u.translate(a,c,s),t.add(u,0x9c8a74)}return}for(let t=120;t<c-120;t+=o.range(120,200))for(let n of[8.1,-8.1]){let{solid:i,bulbs:a}=e.at(t),o=u(t,n,-.1,!0),s=(e,t,n=0)=>i.add(e,t,n,o);s(f5(.36,.3,.25,0,.1,0,6),u5),s(f5(.14,.12,.95,0,.7,0,6),u5),s(f5(.2,.32,.16,0,1.24,0,6),u5),s(d5(.32,.32,.32,0,1.48,0),0xffc676,1),s(m5(1,1,.42,0,1.64,0),7828591),s(p5(.09,0,2.1,0),u5),a.add(o.elements[12],o.elements[13]+1.48,o.elements[14],Z.gold,1.5,0),r.add({x:o.elements[12],y:o.elements[13]+1,z:o.elements[14],r:.5,g:.23,b:.07,reach:7})}for(let t of[520,1380,2260,3050,3980,4760]){let{solid:r}=e.at(t);b5(r,u(t,(n.k[t]>0?-1:1)*11.5,-.2,!0).multiply(new cr().makeScale(.55,.55,.55)))}for(let[r,i,a,,o,s]of t){if(s)continue;let{solid:t}=e.at(o),c=r+Math.sin(a)*5+Math.cos(a)*5,l=i+Math.cos(a)*5-Math.sin(a)*5;if(n.nearest(c,l)[1]<8.6)continue;let u=g5(c,n.height(c,l)-.1,l,a);t.add(d5(1.1,2,.8,0,1,0),0xd8dde0,.1,u),t.add(d5(.95,1,.06,0,1.35,.4),0xf6fbff,.8,u);for(let e=0;e<12;e++)t.add(d5(.12,.2,.04,-.36+e%6*.145,1.62-Math.floor(e/6)*.42,.45),[0xd8402c,3112810,0xf0b23c,3108776][e%4],.3,u);t.add(d5(1.12,.35,.82,0,.45,.01),0xc9382a,.1,u)}let{solid:g,bulbs:_}=e.at(c);n.at(c-6,0,s);let v=Math.atan2(s.x-l.x,s.z-l.z),y=g5(l.x,l.y,l.z,v),b=(e,t,n=0)=>g.add(e,t,n,y);b(d5(10,1.4,10,0,.2,0),0x9a968d);for(let e=0;e<3;e++)b(d5(3,.3,.8,0,.75-e*.3,5.3+e*.7),0xa8a49a);for(let e=0;e<3;e++){let t=6.4-e*1.1,n=.9+e*4.6;b(d5(t,3.2,t,0,n+1.6,0),0xf0e2c8,.05);for(let e=0;e<4;e++)for(let r=0;r<=4;r++){let i=d5(.26,3.2,.26,(r/4-.5)*t,n+1.6,t/2);i.rotateY(e*Math.PI/2),b(i,s5)}for(let e=0;e<4;e++){let r=d5(t*.42,1.9,.1,0,n+1.25,t/2+.03);r.rotateY(e*Math.PI/2),b(r,0xffc070,.7)}b(d5(t+1.1,.25,t+1.1,0,n+3.2,0),s5),b(m5(t+5.2,t+5.2,2.1,0,n+3.05,0),c5);let r=new U,i=(t+4.6)/2;for(let e=0;e<4;e++)for(let t=0;t<11;t++){let a=(t/10-.5)*2,o=e*Math.PI/2;r.set(a*i*Math.cos(o)+i*Math.sin(o),n+2.95+Math.abs(a)**6*.3,-a*i*Math.sin(o)+i*Math.cos(o)).applyMatrix4(y),_.add(r.x,r.y,r.z,t%2?Z.warm:Z.crimson,1.9)}}b(f5(.12,.06,5,0,17,0,6),0xc89a3c,.25);for(let e=0;e<5;e++)b(f5(.5-e*.06,.5-e*.06,.14,0,15.8+e*.55,0,10),0xc89a3c,.25);r.add({x:l.x,y:l.y+2,z:l.z,r:.7,g:.33,b:.12,reach:26})}function b5(e,t){let n=(n,r)=>e.add(n,r,.06,t);for(let e of[1,-1]){let t=f5(.46,.36,8.6,0,3.9,0,12);t.rotateZ(e*.035),t.translate(e*7.5,0,0),n(t,s5),n(f5(.62,.55,.7,e*7.65,.1,0,12),a5)}n(d5(17.4,.55,.42,0,5.05,0),s5);let r=e=>{let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,t.getY(e)+Math.abs(t.getX(e)/9.6)**2.6*.75);return e.computeVertexNormals(),e},i=(e,t,n,i)=>{let a=new gc(e,t,n,14,1,1);return a.translate(0,i,0),r(a)};n(i(18.4,.55,.62,8),s5),n(i(19.6,.42,.95,8.48),a5)}function x5(e,t){let n=(n,r,i=0)=>e.add(n,r,i,t);for(let e of[1,-1])n(d5(.95,8.4,.95,e*7.5,3.6,0),o5),n(d5(1.25,.35,1.25,e*7.5,7.75,0),0xe6dcc8),n(d5(1.25,.8,1.25,e*7.5,.3,0),0xe6dcc8);for(let e of[.38,-.38])n(d5(18,.4,.16,0,8.1,e),o5);for(let e=0;e<17;e++)n(d5(.14,.24,1.9,-8+e,8.4,0),0xb98a58);n(d5(9.2,.12,.2,0,7.5,0),3108776)}function S5(e){let t=new di,n=-336,r=-240,i=e.summit.z+420,a=Math.ceil((i-r)/8)+1,o=new hd({uniforms:X,vertexShader:`attribute float aDeep; varying vec3 vP; varying float vD; void main(){ vP = (modelMatrix*vec4(position,1.)).xyz; vD = aDeep; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${dy}
varying vec3 vP; varying float vD;
    void main(){
      float dist = distance(vP,cameraPosition); vec3 v = (vP-cameraPosition)/dist; vec2 p = vP.xz; float calm = smoothstep(500.,40.,dist), t = uTime;
      vec2 a = vec2(vnoise(p*.16+vec2(t*.32,t*.18)),vnoise(p*.16+vec2(40.-t*.22,t*.30)))-.5, b = vec2(vnoise(p*.75+vec2(-t*.7,t*.5)),vnoise(p*.75+vec2(t*.6,9.+t*.4)))-.5;
      vec3 n = normalize(vec3(a.x*.20+b.x*.16*calm, 1., a.y*.20+b.y*.16*calm)); float fr = .03+.97*pow(1.-max(dot(-v,n),0.),5.); vec3 r = reflect(v,n); r.y = abs(r.y);
      vec3 light = uAmbient+uMoon*.55, c = mix(vec3(.26,.62,.52), vec3(.030,.235,.290), smoothstep(.1,3.2,vD)); c = mix(c, vec3(.010,.085,.150), smoothstep(2.6,7.,vD)); c *= light;
      c = mix(c, skyColor(r), min(fr,.75)); float s = max(dot(r,uMoonDir),0.); c += uMoon*(pow(s,260.)*7.+pow(s,28.)*.34);
      // Three lines of surf, always walking in, and a hem of foam on the sand.
      float w = vD+(vnoise(p*.22)-.5)*.35, line = fract(w*1.15+t*.10), foam = smoothstep(.16,.02,line)*smoothstep(1.9,.5,w)*smoothstep(.02,.2,w); foam = max(foam, smoothstep(.16+.07*sin(t*.63+p.y*.05),.02,w)); foam *= .45+.65*vnoise(p*2.2+t*.2);
      c = mix(c, vec3(.92,.94,.95)*light, clamp(foam,0.,1.)*smoothstep(260.,60.,dist)); gl_FragColor = finish(fogged(c,vP));
    }`}),s=new Float32Array(85*a);for(let t=0;t<a;t++)for(let i=0;i<85;i++){let a=n+i*8,o=r+t*8;s[t*85+i]=-e.height(a,o)}let c=(e,t,n)=>{let r=new go;return r.setAttribute(`position`,new K(new Float32Array(e),3)),r.setAttribute(`aDeep`,new K(new Float32Array(t),1)),r.setIndex(n),r.computeBoundingSphere(),new ys(r,o)};for(let e=0;e<a-1;e+=24){let i=[],o=[],l=[],u=new Map,d=(e,t)=>{let a=t*85+e,c=u.get(a);return c===void 0&&(c=i.length/3,u.set(a,c),i.push(n+e*8,0,r+t*8),o.push(s[a])),c};for(let t=e;t<Math.min(a-1,e+24);t++)for(let e=0;e<84;e++){let n=t*85+e;if(Math.max(s[n],s[n+1],s[n+85],s[n+85+1])<-.4)continue;let r=d(e,t),i=d(e,t+1),a=d(e+1,t),o=d(e+1,t+1);l.push(r,i,a,a,i,o)}if(l.length){let e=c(i,o,l);e.matrixAutoUpdate=!1,t.add(e)}}let l=5200,u=(e,t,n,r,i,a,o)=>{for(let s=0;s<10;s++)for(let c=0;c<10;c++){let l=i.length/3,u=(e,t,n)=>e+(t-e)*n/10;i.push(u(e,t,c),0,u(n,r,s),u(e,t,c),0,u(n,r,s+1),u(e,t,c+1),0,u(n,r,s),u(e,t,c+1),0,u(n,r,s+1)),a.push(9,9,9,9),o.push(l,l+1,l+2,l+2,l+1,l+3)}},d=[],f=[],p=[],m=r+(a-1)*8;u(-5200,n,-5440,m+l,d,f,p),u(n,l,m,m+l,d,f,p);let h=c(d,f,p);return h.frustumCulled=!1,h.matrixAutoUpdate=!1,t.add(h),{group:t,mat:o}}var C5=[4.4,.9];function w5(e){let t=document.createElement(`canvas`);t.width=1024,t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#fff`,n.textAlign=`center`,n.textBaseline=`alphabetic`,[`3`,`2`,`1`,`GO`].forEach((e,t)=>{n.font=`600 ${t>2?158:250}px "Vend Sans Variable", system-ui`;let r=n.measureText(e);n.fillText(e,t*256+128+(r.actualBoundingBoxLeft-r.actualBoundingBoxRight)/2,128+(r.actualBoundingBoxAscent-r.actualBoundingBoxDescent)/2)});let r=new fc(t);r.anisotropy=4;let i=[],a=[],o=e.elements;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let n=e*C5[0],r=t*C5[1];i.push(o[0]*n+o[4]*r+o[12],o[1]*n+o[5]*r+o[13],o[2]*n+o[6]*r+o[14]),a.push(n,r)}let s=new go,c=(e,t)=>new K(new Float32Array(e),t);s.setAttribute(`position`,c(i,3)),s.setAttribute(`uv`,c(a,2));let l={value:0},u={value:0},d=new ys(s,new hd({uniforms:{...X,uMap:{value:r},uStage:l,uSince:u},vertexShader:`varying vec2 vU; varying vec3 vP; void main(){ vU = uv; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`${dy}
uniform sampler2D uMap; uniform float uStage, uSince; varying vec2 vU; varying vec3 vP;
    void main(){
      // Pod 0 is the outer one on both sides.
      float w = fwidth(vU.x), a = abs(vU.x), id = clamp(floor((3.92-a)/.92),0.,2.), go = step(3.5,uStage), lit = max(go,step(id+.5,uStage)), fresh = 1.+.8*exp(-uSince*7.)*max(go,1.-step(.5,abs(uStage-1.-id)));
      vec2 q = vec2(a-(3.46-id*.92), abs(vU.y)-.38);
      vec3 tint = go > .5 ? vec3(.01,.62,.14) : id < .5 ? vec3(.85,.004,.03) : id < 1.5 ? vec3(.95,.20,.006) : vec3(.95,.50,.015);
      float r = length(q)/.27, wr = w/.27, disc = smoothstep(1.+wr,1.-wr,r);
      vec2 b = abs(vec2(q.x,vU.y))-vec2(.29,.67); float pod = smoothstep(w,-w,length(max(b,0.))+min(max(b.x,b.y),0.)-.09);
      vec3 c = mix(vec3(.006),vec3(.034,.034,.042),pod);
      c = mix(c, tint*(.045+lit*fresh*(1.15-.3*r*r)), disc) + tint*lit*fresh*exp(-max(r-1.,0.)*2.6)*(1.-disc)*.42;
      vec2 t = vU/1.55+.5; float cell = uStage-1.;
      // Sampled outside any branch, with the slope taken before clamping, so no seam shows at the cell's edge.
      float ink = textureGrad(uMap,vec2((max(cell,0.)+clamp(t.x,.02,.98))/4.,clamp(t.y,.02,.98)),dFdx(t)*vec2(.25,1.),dFdy(t)*vec2(.25,1.)).a;
      c = mix(c, go > .5 ? vec3(.06,1.1,.30) : vec3(1.15), ink*step(.5,uStage));
      gl_FragColor = finish(fogged(c,vP));
    }`}));return d.matrixAutoUpdate=!1,{mesh:d,stage:l,since:u}}function T5(e=`peak`){let t=new di,n=new ys(new rd(1,3),new hd({uniforms:X,side:1,depthWrite:!1,defines:e===`peak`?{}:{DAY:1},vertexShader:`varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }`,fragmentShader:`${dy}
varying vec3 vD;
    void main(){
      vec3 d = normalize(vD); vec3 c = skyColor(d);
      if (d.y > .02) {
        vec2 q = d.xz/(d.y+.55)*62.; vec2 i = floor(q); float s = h21(i);
        vec2 o = fract(q)-.5-(vec2(h21(i+7.),h21(i+13.))-.5)*.6;
        float tw = .6+.4*sin(uTime*(1.+s*2.)+s*90.);
        c += vec3(.85,.9,1.)*smoothstep(.13,.0,length(o))*step(.86,s)*tw*smoothstep(.02,.3,d.y)*(.2+.8*uNight)*1.4*uSnow;
        float x = d.x*2.2+d.z*1.4, w = sin(x*2.+uTime*.05)*.10+sin(x*5.3-uTime*.08)*.035;
        float b = d.y-.30-w, ray = .55+.45*vnoise(vec2(x*16.+uTime*.12,1.));
        c += (vec3(.62,.05,.20)*exp(-abs(b-.12)*9.)+vec3(.16,.22,.62)*exp(-abs(b)*13.))*ray*step(0.,b+.05)*smoothstep(-.05,.03,b)*uNight*.42;
      }
      #ifdef DAY
      // Thin high cloud, lit from below on the sun's side.
      if (d.y > .015) { vec2 q = d.xz/(d.y+.16)*vec2(.9,1.5)+uTime*.0025; float k = vnoise(q)*.5+vnoise(q*2.3+7.)*.28+vnoise(q*5.1+3.)*.15+vnoise(q*11.)*.07; k = smoothstep(.50,.80,k)*smoothstep(.015,.16,d.y); c = mix(c, uHorizon*.72+uMoon*(.30+.35*max(dot(d,uMoonDir),0.))+uAmbient*.35, k*.62); }
      float sun = max(dot(d,uMoonDir),0.); c += uMoon*(smoothstep(.99925,.99955,sun)*9.+pow(sun,900.)*1.6+pow(sun,60.)*.30+pow(sun,9.)*.12); gl_FragColor = finish(c); return;
      #endif
      vec3 M = uMoonDir; float m = dot(d,M);
      c += vec3(1.,.96,.88)*(smoothstep(.99955,.99972,m)*1.6 + pow(max(m,0.),220.)*.22 + pow(max(m,0.),18.)*.06);
      gl_FragColor = finish(c);
    }`}));n.frustumCulled=!1,n.renderOrder=5;let r=[],i=[];[[620,150,3],[1e3,290,11]].forEach(([t,n,a],o)=>{let s=r.length/3;for(let i=0;i<=150;i++){let s=i/150*Math.PI*2,c=Math.cos(s),l=Math.sin(s),u=3.2+o*1.5,d=E0(c*u+a,l*u+a),f=E0(c*u*3.1+a,l*u*3.1),p=E0(c*u*9+a,l*u*9),m=e===`maple`&&o?390*Math.max(0,1-Math.hypot(c*t+250,(l-1)*t*.5)/520)**1.25:0,h=e===`coast`?-260*(1-x0(.05,.5,c)):0,g=e===`peak`?1:.62,_=h+Math.max(m,1)+n*g*(.18+(1-Math.abs(d*2-1))**1.6*.62+f*.24+p*.09);for(let e=0;e<=7;e++){let n=e/7,o=t*(1-.16*(1-n))+(E0(i*.7+a,e*1.3)-.5)*t*.05*(1-n);r.push(c*o,-170+(_+170)*n,l*o)}}for(let e=0;e<150;e++)for(let t=0;t<7;t++){let n=s+e*8+t,r=n+7+1;i.push(n,r,n+1,n+1,r,r+1)}});let a=new go;a.setAttribute(`position`,new K(new Float32Array(r),3)),a.setIndex(i),a.computeVertexNormals();let o=new ys(a,new hd({uniforms:X,side:2,defines:e===`peak`?{}:{DAY:1},vertexShader:`varying vec3 vP, vN; varying float vY; void main(){ vN = normal; vY = position.y; vP = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vP,1.); }`,fragmentShader:`${dy}
varying vec3 vP, vN; varying float vY;
    void main(){
      vec3 v = vP-cameraPosition; float dist = length(v); vec3 d = v/dist, n = normalize(vN); if (dot(n,d) > 0.) n = -n;
      #ifdef DAY
      vec3 c = mix(vec3(.16,.22,.26), vec3(1.05,1.04,1.1), smoothstep(190.,215.,vY+(vnoise(vP.xz*.03+vY*.02)-.5)*60.))*(uAmbient+uMoon*max(dot(n,uMoonDir)*.8+.2,0.)); float far = clamp(.60+dist*.00016-vY*.0009,0.,.93); vec3 at = d; at.y = abs(at.y)*.5; gl_FragColor = finish(mix(c, skyColor(at), far));
      #else
      vec3 c = vec3(.72,.78,.98)*(uAmbient*.75+uMoon*max(dot(n,uMoonDir)*.9+.1,0.));
      float e = vY/13., w = fwidth(e)*1.2; c += vec3(.62,.64,.86)*smoothstep(w,0.,abs(fract(e)-.5))*uLines*.34*(1.-smoothstep(.2,.7,w));
      float haze = clamp(.34+dist*.00036-vY*.0011,0.,1.); vec3 h = d; h.y = abs(h.y)*.5;
      gl_FragColor = finish(mix(c, skyColor(h), haze));
      #endif
    }`}));return o.frustumCulled=!1,o.renderOrder=4,t.add(o,n),{group:t,range:o}}var E5=0xc9d6f2,e7=7028008,t7=9410472,n7=526347,r7=0xf1eee7,i7=18,a7=class{route;glow;group=new di;look;sky;cells=[];chunks=[];range=340;high=!1;beyond;lights;constructor(e,t){this.route=e,this.glow=t;let n=e.map;t.clear(),this.look=ax[n],this.sky=T5(n),X.uMoonDir.value.copy(this.look.sun),X.uDusk.value.copy(this.look.dusk),X.uSnow.value=this.look.snow,X.uDust.value.copy(this.look.dust),X.uHead.value=this.look.head,n===`peak`?this.mountain():this.dry(n),this.group.updateMatrixWorld(!0)}dry(e){let{route:t,glow:n}=this,r=Math.ceil(t.length/192),i=Array.from({length:r+1},()=>({solid:new xy,bulbs:new Cy})),a=new e2,o=t.summit,s=ry(),c=h5(t);y5({route:t,glow:n,signs:a,at:e=>i[e>=t.length?r:Math.floor(e/192)]},c),t.at(68,0,s);let l=e=>new cr().makeRotationY(Math.atan2(s.tx,s.tz)+Math.PI).setPosition(s.x,s.y+e,s.z),u=l(6.5),{solid:d,bulbs:f}=i[0];e===`coast`?x5(d,l(0)):b5(d,l(0)),d.add(new gc(9.1,2,.3),n7,0,u);for(let e=0;e<40;e++){let t=new U(-7.2+14.4*e/39,1.25-Math.abs(Math.sin(e/39*Math.PI*5))*.3,.45).applyMatrix4(u);f.add(t.x,t.y,t.z,e%3?Z.warm:Z.crimson,1.2)}this.lights=w5(u.clone().multiply(new cr().makeTranslation(0,0,.25))),this.stretch(this.lights.mesh),t.at(t.length-6,0,s);let p=Math.hypot(s.x-o.x,s.z-o.z),m=s.x+(s.x-o.x)/p*9,h=s.z+(s.z-o.z)/p*9,g=i5(r5(t,e,(e,t)=>(e-m)**2+(t-h)**2<420||c.some(n=>(n[0]-e)**2+(n[1]-t)**2<75)),n);this.cells=g.cells,this.trash.push(...g.trash),this.group.add(g.group,this.sky.group);for(let e of i)e.solid.empty||this.stretch(e.solid.build()),e.bulbs.p.length&&this.stretch(e.bulbs.build());this.group.add(a.build());let _=vx(t,n);this.group.add(_);for(let e of _.children)e.name===`beyond`?this.beyond=e:this.track(e);if(e===`coast`){let e=S5(t);this.group.add(e.group),this.trash.push(e.mat);for(let t of e.group.children)t.frustumCulled&&this.track(t)}}trash=[];dispose(){this.group.traverse(e=>{let t=e;if(!t.geometry)return;t.geometry.dispose();let n=t.material;n.uniforms?.uMap?.value?.isTexture&&n.uniforms.uMap.value.dispose()});for(let e of this.trash)e.dispose();this.group.removeFromParent()}mountain(){let{route:e,glow:t}=this,n=w0(24),r=ry(),i=e.summit,a=[],o=(t,n,i=1)=>{e.at(t,n,r),e.nearest(r.x,r.z)[1]>12.5&&a.push([r.x,r.z,Math.atan2(r.tx,r.tz)-Math.sign(n)*Math.PI/2,i])};for(let[e,t]of[[14,17],[30,-18],[47,19],[62,-17],[80,18],[96,-20],[116,17],[134,-18]])o(e,t,n.range(.85,1.15));for(let t of[.15,.158,.27,.282,.37,.48,.49,.497,.61,.7,.708,.8,.89])o(e.length*t,n.chance(.5)?18:-18);for(let n of a)t.add({x:n[0]+Math.sin(n[2])*6,y:e.height(n[0],n[1])+1,z:n[1]+Math.cos(n[2])*6,r:1.1,g:.55,b:.2,reach:13});e.at(e.length-6,0,r);let s=Math.hypot(r.x-i.x,r.z-i.z),c=[r.x+(r.x-i.x)/s*9,r.z+(r.z-i.z)/s*9],l=yy(e,t,(e,t)=>(e-c[0])**2+(t-c[1])**2<420||a.some(n=>(n[0]-e)**2+(n[1]-t)**2<95));t.add({x:i.x,y:i.y+2,z:i.z,r:1.5,g:.72,b:.34,reach:36}),this.group.add(rx(i.x,i.y-.5,i.z,i7,_y)),this.track(this.group.children[this.group.children.length-1]);let u=e.length,d=[];for(let t=0;t<=u;t+=8){let n=0;for(let i of[16,-16])e.at(t,i,r),n+=Math.sign(i)*e.height(r.x,r.z);d.push(n)}let f=e=>d[Math.min(d.length-1,Math.floor(e/8))]>0?-1:1,p=(t,n,i)=>(e.at(t,n,r),[r.x,r.y+i,r.z]),m=new G(t7),h=new G(E5),g=new G(n7),_=new G(0xc9124b),v=new G(r7);for(let n=0;n<u;n+=192){let i=new xy,a=new Cy,o=Math.min(u,n+192);for(let s of[1,-1]){let c=s*ty;for(let l=n;l<o-.5;l+=4){let n=Math.min(o,l+4);e.at(l,0,r);let u=[-s*r.tz,0,s*r.tx];if(i.quad(p(l,c,.56),p(n,c,.56),p(n,c-s*.08,.69),p(l,c-s*.08,.69),m,[u[0]*.8,-.6,u[2]*.8]),i.quad(p(l,c-s*.08,.69),p(n,c-s*.08,.69),p(n,c,.82),p(l,c,.82),m,[u[0]*.7,.71,u[2]*.7]),i.quad(p(l,c-s*.05,.83),p(n,c-s*.05,.83),p(n,c+s*.12,.89),p(l,c+s*.12,.89),h,[0,1,0]),i.quad(p(l,c+s*.05,0),p(l+.12,c+s*.05,0),p(l+.12,c+s*.05,.9),p(l,c+s*.05,.9),g,u),s===f(l)){if(Math.round(l/4)%2==0){let e=Math.min(o,l+8);for(let[e,t,n]of[[.9,2.55,g],[2.3,2.42,_]])i.quad(p(l,c+s*.1,e),p(l+.07,c+s*.1,e),p(l+.07,c+s*.1,t),p(l,c+s*.1,t),n,u);for(let t=0;t<7;t++){let n=t/7,r=2.5-Math.sin(n*Math.PI)*.55,i=p(Y(l,e,n),c+s*.1,r);a.add(i[0],i[1],i[2],Z.warm,.85,t%3?0:1)}let n=p((l+e)/2,c,0);t.add({x:n[0],y:n[1]+1,z:n[2],r:.34,g:.2,b:.085,reach:8.5})}}else if(Math.round(l/4)%6==0)for(let[e,t,n]of[[.9,1.5,v],[1.5,1.9,_],[1.9,2.3,v]])i.quad(p(l,c+s*.4,e),p(l+.09,c+s*.4,e),p(l+.09,c+s*.4,t),p(l,c+s*.4,t),n,u,.1)}}for(let e of l.lit)e.s>=n&&(e.s<n+192||n+192>=u&&e.s>=u)&&vy(a,e.x,e.y,e.z,e.h,Math.round(e.h*9),e.theme,1.5,e.x%1);this.stretch(i.build(),a.build())}this.landmarks(a),this.group.add(vx(e,t));let y=by(l,t);this.cells=y.cells,this.group.add(y.group,this.sky.group);for(let e of this.group.children[this.group.children.length-3].children)e.name===`beyond`?this.beyond=e:this.track(e)}track(e){let t=e.geometry;t.boundingSphere||t.computeBoundingSphere(),this.chunks.push({o:e,c:t.boundingSphere.center,r:t.boundingSphere.radius})}stretch(...e){for(let t of e)this.group.add(t),this.track(t)}landmarks(e){let{route:t,glow:n}=this,r=t.summit,i=ry(),a=new cr,o=new e2,s=new xy,c=new Cy,l=new xy,u=new Cy;for(let[n,r,i,o]of e){let e=r<260?s:l,d=r<260?c:u,f=t.height(n,r)-.6,p=(e,t,s,c)=>(a.makeRotationY(i).scale(new U(o,o,o)).setPosition(n,f,r),e.translate(t,s,c),a),m=3.4,h=6.4,g=new gc(7,7.4,h);e.add(g,e7,.13,p(g,0,m/2-2,0));let _=new gl;_.moveTo(-3.5,0),_.lineTo(3.5,0),_.lineTo(0,2.9),g=new ed(_,{depth:h,bevelEnabled:!1}),e.add(g,e7,.13,p(g,0,m,-3.2));for(let t of[1,-1])g=new gc(5.3,.42,7.9),g.rotateZ(-t*Math.atan2(2.9,3.5)),e.add(g,E5,.03,p(g,t*2.05,4.82,0));for(let[t,n,r,i]of[[-1.9,1.75,1.15,1.2],[1.9,1.75,1.15,1.2],[0,4.4,.9,.9]])g=new gc(r,i,.08),e.add(g,0xffa347,1.5,p(g,t,n,h/2)),g=new gc(.07,i,.12),e.add(g,e7,0,p(g,t,n,h/2)),g=new gc(r,.07,.12),e.add(g,e7,0,p(g,t,n,h/2));g=new gc(1.05,2.1,.1),e.add(g,0xc9124b,.12,p(g,0,1.15,h/2)),g=new gc(.7,1.9,.7),e.add(g,2760996,0,p(g,2.1,5.6,-1.2));let v=new U;for(let e of[1,-1])for(let t=0;t<=9;t++)v.set(e*4.05*(1-t/9),2.9499999999999997+t/9*3.35,4).applyMatrix4(a),d.add(v.x,v.y,v.z,t%2?Z.crimson:Z.warm,1.1)}let d=(e,n,r)=>(t.at(e,n,i),new cr().makeRotationY(Math.atan2(i.tx,i.tz)+Math.PI).setPosition(i.x,i.y+r,i.z)),f=d(68,0,6.5);for(let e of[1,-1])s.add(new gc(.5,7.4,.5),n7,0,d(68,e*7.4,3.4));s.add(new gc(15.8,1.9,.45),n7,0,f),s.add(new gc(16.2,.25,.75),E5,0,d(68,0,7.57));{let e=new gl;for(let t=0;t<10;t++){let n=t/10*Math.PI*2+Math.PI/2,r=t%2?.5:1.15;t?e.lineTo(Math.cos(n)*r,Math.sin(n)*r):e.moveTo(Math.cos(n)*r,Math.sin(n)*r)}s.add(new ed(e,{depth:.14,bevelEnabled:!1}),0xffc46b,.95,d(68,0,8.6))}this.lights=w5(f.clone().multiply(new cr().makeTranslation(0,0,.25))),this.stretch(this.lights.mesh);for(let e=0;e<40;e++){let t=new U(-7.7+15.4*e/39,-1.06-Math.abs(Math.sin(e/39*Math.PI*5))*.35,.2).applyMatrix4(f);c.add(t.x,t.y,t.z,e%3?Z.warm:Z.crimson,1.2)}t.at(68,0,i),n.add({x:i.x,y:i.y+2,z:i.z,r:.75,g:.4,b:.22,reach:14});for(let e of[.07,.19,.31,.43,.55,.67,.79,.92]){let n=Math.round(t.length*e),r=t.k[n]>0?-1:1,a=d(n,r*8.3,2.1);t.at(n,0,i);let s=t.altitude(i.y);l.add(new gc(2.7,.74,.08),n7,0,a);for(let e of[1,-1])l.add(new gc(.08,2.4,.08),n7,0,d(n,r*8.3+e,1));l.add(new gc(2.8,.1,.24),E5,0,d(n,r*8.3,2.52)),o.add(2.6,.65,a.clone().multiply(new cr().makeTranslation(0,0,.05)),e=>{e.fillStyle=`#f1eee7`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`500 76px "Vend Sans Variable", system-ui`,e.fillText(`${s.toLocaleString(`en`)} m`,256,68)})}let p=i7;{let e=new _c(.5,.6,2,8);e.translate(r.x,r.y+.6,r.z),l.add(e,e7)}vy(u,r.x,r.y-.5,r.z,p,460,[Z.warm,Z.ivory,Z.crimson,Z.warm,Z.gold],2.2,.4,e=>_y(e)-.008),u.add(r.x,r.y+p+.5,r.z,Z.ivory,13,0),u.add(r.x,r.y+p+.5,r.z,Z.gold,5,1),t.at(t.length-6,0,i);let m=i.x-r.x,h=i.z-r.z,g=Math.hypot(m,h),_=r.x+(m*5-h*12)/g,v=r.z+(h*5+m*12)/g;{let e=new cr().makeRotationY(Math.atan2(m,h)+.25).setPosition(_,r.y-.3,v),t=(t,n,r,i,a,o=0)=>{t.translate(n,r,i),l.add(t,a,o,e)},n=e=>new ad(e,20,14);t(n(1.5),0,1.25,0,0xe4ebfa,.16),t(n(1.08),0,3.2,0,0xe4ebfa,.16),t(n(.76),0,4.72,0,0xe4ebfa,.16);let i=new vc(.13,.8,9);i.rotateX(Math.PI/2),t(i,0,4.72,1,0xe8742a,.3);for(let e of[1,-1]){t(n(.09),e*.26,4.95,.68,n7);let r=new _c(.05,.08,1.7,6);r.rotateZ(-e*.95),t(r,e*1.6,3.75,0,e7)}for(let e of[2.9,3.3,3.7])t(n(.09),0,e,1.08-Math.abs(e-3.2)*.22,n7);let a=new od(.72,.17,8,24);a.rotateX(Math.PI/2),t(a,0,4.12,0,0xc9124b,.25),t(new gc(.34,1.1,.12),.45,3.6,.95,0xc9124b,.25),t(new _c(.85,.85,.09,22),0,5.35,0,1513244,.05),t(new _c(.55,.58,.85,22),0,5.8,0,1513244,.05),t(new _c(.595,.595,.16,22),0,5.48,0,0xc9124b,.25)}n.add({x:_+m/g*3,y:r.y,z:v+h/g*3,r:.7,g:.66,b:.62,reach:10}),this.stretch(s.build(),c.build(),l.build(),u.build()),this.group.add(o.build())}setHour(e){e=x0(0,1,e);let t=this.look,n=(t,n)=>t.value.lerpColors(n[0],n[1],e);n(X.uHorizon,t.horizon),n(X.uZenith,t.zenith),n(X.uGlow,t.glow),n(X.uAmbient,t.ambient),n(X.uMoon,t.key),X.uNight.value=t.night?e:0,X.uLines.value=Y(t.lines[0],t.lines[1],e)}update(e){for(let t of this.chunks)t.o.visible=t.c.distanceTo(e)-t.r<this.range;this.beyond.visible=this.high;for(let t of this.cells){let n=t.center.distanceTo(e)-t.radius;t.near.visible=n<26,t.far.visible=n>=26&&n<this.range}this.sky.group.position.copy(e),this.sky.range.position.y=-Math.min(64,e.y*.15)}},Q=(e,t=document)=>t.querySelector(e),o7=Q(`#go`),s7=Q(`#hint`),c7=Q(`#fade`),l7=Q(`#view`),u7=matchMedia(`(pointer: coarse)`).matches,d7=matchMedia(`(prefers-reduced-motion: reduce)`),f7=()=>new Promise(e=>setTimeout(e,0)),$=`loading`,p7=()=>{},m7=e=>{$=e,p7(e),document.body.dataset.screen=e};(async function(){let e;try{e=new b0({canvas:l7,antialias:!0,alpha:!1,stencil:!1,powerPreference:`high-performance`})}catch{C8(`no_3d`),o7.textContent=`This device can’t show 3D graphics`;return}e.info.autoReset=!1;let t=new S4,n=`offroad`;try{let e=localStorage.getItem(`next-peak/car`);pv(e)&&(n=e)}catch{}t.car(n),await Promise.race([document.fonts.load(`500 20px "Vend Sans Variable"`),new Promise(e=>setTimeout(e,1500))]),await f7();let r=new yi;r.matrixWorldAutoUpdate=!0;let i=new bf(50,1,.3,1500),a=new T8,o=`peak`;try{let e=localStorage.getItem(`next-peak/map`);r6(e)&&(o=e)}catch{}let s=new oy(o),c=new a7(s,a);await f7();let l=await C2.load(n,a),u=new m3(s),d=new b3,f=new _3(await fetch(`./traffic.bin`).then(e=>{if(!e.ok)throw Error(`traffic`);return e.arrayBuffer()}),u,a),p={[n]:l},m=new ly(s),h=new S3,g=new C3(s,h),_=ex(u7?1500:2600);r.add(c.group,l.group,_.mesh,f.group,d.group,d.puffs,g.group);let v=s6(),y=new t6(w3()),b=new t8(s),x=new f8(s),S=new bb,C=new ib(s,a),w=null;C.onLoad=t=>{e.compile(t.group,i,r)};let T=new u6,E=tv.slice().sort(()=>Math.random()-.5),D=Array.from({length:6},(e,t)=>({id:t,name:t?E[t-1]:`You`,car:fv[t%fv.length],look:n2(fv[t%fv.length],nv[t]),ready:!0,bot:t>0,on:!0,racing:!0,ms:null,out:!1})),O=new E6(s),k=new Map(D.slice(1).map(e=>[e.id,new S6])),A=0,ee=()=>w?S.clock-w.at:A,j=()=>w?S.state?.people??[]:D,M=()=>w?S.you:0,N=()=>w?S.tracks:k;O.onMove=e=>{if(S.active)S.bots(e);else for(let[t,n]of e)k.get(t)?.push(n)},O.onAct=(e,t)=>{S.active&&S.act(t,e),(w||!S.active)&&T.hear(e,t,m,C.rivals,ee(),xa())},O.onHome=(e,t)=>{S.active?S.botHome(e,t):D[e].ms??=t},O.onLook=(e,t)=>{S.active?S.botLook(e,t):(D[e].look=t,C.sync(D,0))},r.add(C.group,b.outside,x.group),x.onDrop=(e,t)=>y.drop(e,t),x.onShow=()=>t.bells();let te=(e=!1)=>l.dressUp(y.look,e);y.look=n2(n),te(),m.kind=n;let P=1,ne=u7?1.75:2,re=()=>{let t=innerWidth,n=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,ne)*oe.scale),e.setSize(t,n,!1),i.aspect=t/n,P=x0(.55,1.5,t/n)},ie=1,ae=()=>{let{share:e,leaves:t}=c.look.fall;_.leaves.value=+!!t,_.setCount((oe.scale<.7?1e3:u7?1500:2600)*e)},oe=new a3(()=>{re(),ae(),ie=Math.min(ie,oe.scale)});addEventListener(`resize`,re),re(),ae();let se=new hb(Q(`#map`),s),ce=new pb(Q(`#dial`)),le=Q(`#alt`),ue=Q(`#kmh`),de=Q(`#hp`),fe=Q(`#health`),pe=Q(`#health em`),me=Q(`#time`),he=Q(`#gap`),ge=Q(`#nitro`),_e=ge.closest(`.nitro`),ve=-1,ye=``,be=``,xe=-1,Se=``,Ce=-1,we=-1,Te=()=>{let e=o===`peak`?s.altitude(m.y):Math.max(0,Math.round((_v-m.s)/100)),t=Math.round(m.speed*3.6);e!==Ce&&(Ce=e,le.textContent=o===`peak`?e.toLocaleString(`en`):(e/10).toFixed(1)),t!==we&&(ue.textContent=`${we=t}`),ce.show(m.speed*3.6,R.cruise),se.show(m,ea,j(),M(),N());let n=vv(y.time*1e3);n!==ye&&(me.textContent=ye=n),st();let r=Math.ceil(y.meter*100)/100,i=m.boosting?`on`:``;r!==xe&&(xe=r,ge.style.transform=`scaleX(${r})`,ht.style.setProperty(`--fill`,`${r}`)),i!==Se&&(Se=i,_e.className=`nitro ${i}`,ht.classList.toggle(`on`,!!i)),R.cruise!==vt&&(vt=R.cruise,gt.textContent=vt?`Cruise ${vt}`:``,u7||_t.setAttribute(`aria-pressed`,`${vt>0}`)),y.held!==et&&nt();let a=Math.ceil(m.damage.condition);a!==ve&&(de.textContent=`${a}`,pe.style.transform=`scaleX(${a/100})`,fe.classList.toggle(`low`,a<50),a<ve&&(fe.classList.remove(`hit`),fe.offsetWidth,fe.classList.add(`hit`)),ve=a)},Ee=Q(`#use`),et=null,tt={turbo:`<path d="M6 17l10-10 10 10M6 27l10-10 10 10"/>`,snowball:`<circle cx="16" cy="16" r="11"/><path d="M11 13h.1M18 10h.1M20 18h.1M13 21h.1"/>`,bauble:`<circle cx="16" cy="19" r="9"/><path d="M13 7h6v3h-6zM7 19h18M16 7V3"/>`,emp:`<path d="M18 3L7 18h8l-2 11 12-16h-8z"/>`,globe:`<path d="M9 24a10 10 0 1 1 14 0zM7 29h18l-2-5H9zM16 9l4 8h-8zM16 17v4"/>`},nt=()=>{let e=et=y.held;if(Ee.hidden=!e,!e)return;let t=ov(e);Ee.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true">${tt[e]}</svg><b>${t.name}</b><span>${t.tip}</span><kbd>E</kbd>`,Ee.setAttribute(`aria-label`,`Use ${t.name}`),Ee.style.setProperty(`--c`,`rgb(${t.ring.map(e=>Math.round(110+e*145)).join(` `)})`),Ee.classList.remove(`new`),Ee.offsetWidth,Ee.classList.add(`new`)},rt=()=>{$===`drive`&&y.use(T,m,u,C.rivals,ee())},it=0,at=e=>e.id===M()?m.s:N().get(e.id)?.s??0,ot=()=>Sb(j().map(e=>e.id===M()&&W?{...e,ms:W.ms,out:!1}:e),at),st=()=>{if(oa<it&&oa>it-1)return;it=oa+.25;let e=ot(),t=e.findIndex(e=>e.id===M()),n=e[t?t-1:1],r=n&&!n.out&&n.ms===null?Math.abs(Math.round(at(n)-m.s)):0,i=t<0?``:`${Cb(t+1)} of ${e.length}${r>4?`. ${t?`${n.name} is ${r} m ahead`:`${n.name} is ${r} m behind`}`:``}`;i!==be&&(he.textContent=be=i,he.className=`place`),se.ring(e,M(),e=>(at(e)-34)/(_v-34))},F=t=>{if(t!==o){o=t,c.dispose(),s.shape(t),c=new a7(s,a),r.add(c.group),se.draw(),ae(),Ce=-1,Q(`#alt-unit`).textContent=t===`peak`?`m`:`km to go`,document.body.dataset.map=t;try{S.active||localStorage.setItem(`next-peak/map`,t)}catch{}vn(),e.compile(r,i)}};Q(`#alt-unit`).textContent=o===`peak`?`m`:`km to go`,document.body.dataset.map=o;let ct=[Q(`#maps`),Q(`#lobby-maps`)],lt=o,ut=()=>{for(let e of ct)for(let t of e.children){let e=t.dataset.map===lt;t.setAttribute(`aria-checked`,`${e}`),t.tabIndex=e?0:-1}},I=e=>{e!==lt&&(S.active?S.isHost&&S.map(e):(lt=e,ut(),ft(e)))},dt=0,ft=e=>{let t=++dt;c7.classList.add(`on`),setTimeout(()=>{if(t!==dt)return;let n=$;if(F(e),n===`garage`){m.stand=pn;for(let e of fv){let t=p[e];t&&t!==l&&r.remove(t.group)}fr(!0)}ra=!1,an=1,c7.classList.remove(`on`)},420)},L=0,pt=(e,t=4200)=>{s7.textContent=e,s7.classList.add(`on`),clearTimeout(L),L=window.setTimeout(()=>s7.classList.remove(`on`),t)},mt=()=>{clearTimeout(L),s7.classList.remove(`on`)},R=new r3(l7,Q(`#pedals`),e=>{(e===`Escape`||e===`KeyP`)&&($===`drive`?dn():$===`paused`&&fn()),e===`KeyM`&&bn.click(),$===`drive`&&(e===`KeyH`&&t.horn(y.look.horn),e===`KeyC`&&yt(),e===`KeyE`&&rt()),$===`garage`?((e===`ArrowLeft`||e===`KeyA`)&&hr(-1),(e===`ArrowRight`||e===`KeyD`)&&hr(1),e===`Enter`&&!(document.activeElement instanceof HTMLButtonElement&&!document.activeElement.classList.contains(`ride`))&&er.click(),e===`Escape`&&tr.click()):(e!==`KeyR`||w||$!==`drive`&&$!==`paused`&&$!==`end`||yn(),e!==`Enter`&&e!==`KeyW`&&e!==`ArrowUp`||$!==`start`||o7.disabled||e===`Enter`&&document.activeElement instanceof HTMLButtonElement||_r(`start`))});Ee.onpointerdown=e=>{e.preventDefault(),rt()},Ee.onclick=e=>{e.detail||rt()};let ht=Q(`#boost`),gt=Q(`#cruise`),_t=Q(`#cruise-key`),vt=0,yt=()=>{u7?(z({cruise:!St.cruise}),t.click(St.cruise)):m.hold||m.auto||(R.setCruise(R.cruise?0:Math.max(1,m.speed*3.6)),t.click(R.cruise>0))},bt=!1,xt=!1,St={tilt:!0,cruise:!0};try{Object.assign(St,JSON.parse(localStorage.getItem(`next-peak/controls`)??`{}`))}catch{}let Ct=Q(`#tap`);R.onTouch=(e,t,n)=>{Ct.textContent=R.cruise?`${n>0?`+`:`−`}${r3.TAP}`:n>0?`Gas`:`Brake`,Ct.style.left=`${J(e,40,innerWidth-40)}px`,Ct.style.top=`${t}px`,Ct.className=``,Ct.offsetWidth,Ct.className=`go`};let wt=()=>{R.wantTilt=St.tilt;let e=St.tilt&&!xt&&(R.tilt.live||e3.possible);for(let[t,n]of[[`#by-tilt`,e],[`#by-stick`,!e],[`#cruise-on`,St.cruise],[`#cruise-off`,!St.cruise]])Q(t).setAttribute(`aria-pressed`,`${n}`);Q(`#by-tilt`).disabled=!e3.possible,Q(`#setup-note`).textContent=e3.possible?e?St.cruise?`Tap the top half to go faster, the bottom half to slow down.`:`Hold the top half for gas, the bottom half to brake.`:St.cruise?`Push up for gas, down to brake. Let go to hold your speed.`:`Push up for gas, down to brake, sideways to steer.`:`Tilt isn’t available in this browser.`,Q(`#ways`).textContent=e?`Tilt your phone to steer. Tap high to go faster, low to slow down.`:`Your whole screen is a joystick. Push up to go, down to brake, sideways to steer.`,_t.setAttribute(`aria-pressed`,`${St.cruise}`)},z=e=>{Object.assign(St,e);try{localStorage.setItem(`next-peak/controls`,JSON.stringify(St))}catch{}`cruise`in e&&!m.hold&&!m.auto&&R.setCruise(St.cruise?Math.max(1,m.speed*3.6):0),wt()},B=async()=>{if(!u7||!St.tilt||R.tilt.live||!e3.possible)return;bt=!0;let e=await R.tilt.ask();bt=!1,xt=!e,wt(),$===`drive`&&nn&&Et()};Q(`#by-tilt`).onclick=async()=>{xt=!1,z({tilt:!0}),await R.tilt.ask()?R.tilt.centre():(xt=!0,wt(),Q(`#setup-note`).textContent=`The phone didn’t share its motion. Allow it in the browser’s settings, or use the joystick.`)},Q(`#by-stick`).onclick=()=>z({tilt:!1}),Q(`#cruise-on`).onclick=()=>z({cruise:!0}),Q(`#cruise-off`).onclick=()=>z({cruise:!1}),wt();let Tt=(e=!0)=>{if($===`drive`)return;t.unlock(),ta=1,nn=!0,document.body.classList.add(`waiting`),rn=0;let n=$===`garage`;V=n&&!w&&!d7.matches,an=V||e&&!n&&!d7.matches?0:1,on=V?1.7:en,n&&!V&&(ra=!1),(w||!n)&&fr(!1),w||gn(),Si.copy(gi),Ci.copy(_i),wi=aa,ea=m.course,m7(`drive`),document.activeElement?.blur(),l7.focus(),w||B(),Et()},Et=()=>{let e=u7?St.cruise?R.tilting?`Hold your phone level and wait for green`:`Wait for green`:R.tilting?`Hold the top of the screen and wait for green`:`Push up and wait for green`:`Hold W and wait for green`;pt(e,6e5)},en=3,tn=.8,nn=!1,rn=0,an=1,on=3,V=!1,sn=e=>{let{lights:n}=c;n.stage.value!==e&&(n.stage.value=e,n.since.value=0,e&&t.count(e>3))},cn=e=>{if(w){let t=ee()/1e3,n=Math.min(4,4+Math.floor(t/tn));an=t>=0?1:Math.min(1,an+e/3),n>0&&sn(n),n>3&&(nn=!1,ln());return}if(bt)return;if(an<1){an=Math.min(1,an+e/on);return}rn+=e;let t=Math.min(4,1+Math.floor((rn-.25)/tn));t>0&&sn(t),t>3&&(nn=!1,ln())},ln=()=>{if(ie=oe.scale,y8({controls:u7?R.tilting?`tilt`:`joystick`:`keyboard`,map:i6[o].name,ride:hv.find(e=>e.kind===l.kind).name,mode:w?`friends`:`solo`,players:w?j().filter(e=>!e.bot&&e.racing).length:1,first_race:!v.runs}),document.body.classList.remove(`waiting`),m.hold=!1,mt(),u7&&(R.tilt.centre(),St.cruise&&R.setCruise(90)),v.runs>1)return;let e=[`Drive through an add-on to put it on your car`,...u7?[...R.tilting?[`Tilt your phone to steer`,St.cruise?`Tap high to go faster, low to slow down`:`Hold high for gas, low to brake`]:[`Slide your thumb sideways to steer`,`Push up to go faster, down to brake`],`Hold Drift in a bend to slide`,`Hold Boost for a burst of speed`,`Ram a car from behind to take it down`,`Each takedown fills your boost`,`Tap the powerup you’re holding to use it`]:[`Steer with A and D, brake with S`,`Hold Space in a bend to drift`,`Hold Shift for a burst of boost`,`Ram a car from behind to take it down`,`Boost to win head-on`,`Press E to use a powerup`]],t=++un;e.forEach((e,n)=>setTimeout(()=>{$===`drive`&&t===un&&!m.auto&&pt(e,3600)},1200+n*6500))},un=0,dn=()=>{Q(`#paused-title`).textContent=w?`Race menu`:`Paused`,Q(`#paused-note`).textContent=w?`The race is still on. Your car is standing still.`:``,Q(`#restart`).textContent=w?`Leave this race`:`Start again`,En.hidden=Q(`#quit`).hidden=!!w,m7(`paused`),R.clear(),mt(),t.suspend(),Q(`#resume`).focus()},fn=()=>{m7(`drive`),u7&&R.tilt.centre(),t.resume(),document.activeElement?.blur()},H=-.98,pn=-.5,mn=new Map,hn=!1,W=null,gn=()=>{O.clear(),A=0,C.appear=0;let e=tb(m.d,5),t=Math.floor(Math.random()*9e7);for(let n of D){if(n.ms=null,!n.id){n.car=l.kind,n.look=n2(n.car);continue}n.look=n2(n.car,nv[n.id]);let r=e[n.id-1];k.get(n.id).place(34,r),O.add(n.id,n.name,n.car,n.look,y.day,t,{s:34,d:r,bay:ev[n.id]})}C.sync(D,0)},_n=()=>x8({progress:Math.round(m.s/_v*100),picture:Math.round(ie*100)}),vn=()=>{if(_n(),y.reset(w?.seed??w3()),T.reset(),T.you=M(),T.send=e=>{w&&S.act(e),O.hear(M(),e)},S.active||(O.clear(),A=0),mn.clear(),document.body.classList.remove(`dead`),m.kind=l.kind,y.look=n2(l.kind),te(),w)x.plan(null,0);else{let e=Math.random(),t=!v.runs||e<.38?`sleigh`:e<.72&&o!==`coast`?`deer`:null;x.plan(t,t===`sleigh`?420+Math.random()*3200:600+Math.random()*3800)}W=null,m.bay=ev[M()],m.place(34,w?m.bay:H),u.reset(34,y.day),d.reset(),h.reset(),m.damage.repair(),hn=!1,un++,Ei=0,R.setCruise(0),nn=!1,sn(0),ia=0,ra=!1,na=0},yn=()=>{B(),c7.classList.add(`on`),mt(),setTimeout(()=>{vn(),t.resume(),m7(`start`),Tt(!1),c7.classList.remove(`on`)},520)},bn=Q(`#sound`);bn.onclick=()=>{t.setMuted(!t.muted),bn.textContent=t.muted?`Sound off`:`Sound on`,bn.setAttribute(`aria-pressed`,`${!t.muted}`)},Q(`#horn`).onclick=()=>t.horn(y.look.horn),o7.onclick=()=>_r(`start`),Q(`#pause`).onclick=dn,_t.onclick=yt,Q(`#resume`).onclick=fn,Q(`#restart`).onclick=()=>{w?(S.quit(),oi()):yn()};for(let e of[bn,Q(`#horn`),_t])e.addEventListener(`click`,()=>{$===`drive`&&(e.blur(),l7.focus())});let xn=(e,t={},...n)=>{let r=document.createElement(e);for(let e in t){let n=t[e];e in r?r[e]=n:r.setAttribute(e,`${n}`)}return r.append(...n),r},Sn=Q(`#pop`),Cn=(e,t=``,n=!1)=>{Sn.replaceChildren(e,...t?[xn(`small`,{},t)]:[]),Sn.className=``,Sn.offsetWidth,Sn.className=`go${n?` gold`:``}`},wn=Q(`#lead`),Tn=()=>{wn.textContent=v.bests[o]?`Your best on ${i6[o].name} is ${vv(v.bests[o].ms)}.`:`Race the peak, the coast and the maple pass.`};Tn(),addEventListener(`hashchange`,()=>{let e=yb(location.hash);e&&e!==S.code&&!w&&!nn&&$!==`drive`&&ai(e)});let En=Q(`#swap`),er=Q(`#take`),tr=Q(`#ungarage`),nr=Q(`#rides`),rr=Q(`#ride`),ir=e=>hv.find(t=>t.kind===e).name,ar=0,or=`start`,sr=l.kind,cr=new Map(fv.map(e=>[e,{at:0,m:{x:0,y:0,z:0,d:0,yaw:0,pitch:0,speed:0,accel:0,yawRate:0,wheel:0,scrape:0,boosting:!1,braking:!1,damage:{zone:[0,0,0,0]}}}])),lr=(fv.length-1)/2,ur=(e,t)=>(fv.indexOf(e)-fv.indexOf(t)+fv.length+lr)%fv.length-lr,dr=async t=>{let n=p[t]??=await C2.load(t,a);return n.group.userData.ready||(n.group.userData.ready=!0,n.dressUp(n2(t),!1),e.compile(n.group,i,r)),n},fr=e=>{for(let t of fv){let n=p[t];n&&t!==l.kind&&(e?(n.dressUp(n2(t),!1),n.group.parent||(n.vanish(),cr.get(t).at=ur(t,l.kind),r.add(n.group))):r.remove(n.group))}},pr=e=>{let t=$===`garage`;l.pose(t?1.12:1,!0,e,d7.matches),cr.get(l.kind).at=t?S0(cr.get(l.kind).at,0,8,e):0;for(let n of fv){let i=p[n];if(!i||i===l||!i.group.parent)continue;let a=cr.get(n),o=ur(n,l.kind);if(Math.abs(o-a.at)>lr&&(a.at=o+Math.sign(o)*.6,i.vanish()),a.at=S0(a.at,o,8,e),i.pose(t?.8:0,!1,e,d7.matches),!t&&i.size<.06){r.remove(i.group);continue}let c=s.at(34-Math.min(1.6,Math.abs(a.at))*2.3,H+a.at*2.55,eo),u=a.m;u.x=c.x,u.y=c.y,u.z=c.z,u.yaw=Math.atan2(c.tx,c.tz)-a.at*.16,u.pitch=Math.atan(c.grade),i.update(u,e)}},mr=()=>{for(let e of nr.children){let t=e.dataset.kind===sr;e.setAttribute(`aria-checked`,`${t}`),e.tabIndex=t?0:-1}let e=hv.find(e=>e.kind===sr),t=mv[sr];Q(`b`,rr).textContent=e.name,Q(`p`,rr).textContent=e.line,[t.pull,t.boost,t.tough,t.ram].forEach((e,t)=>{rr.querySelectorAll(`em`)[t].style.transform=`scaleX(${e/1.4})`}),Q(`.time b`,rr).textContent=`${e.hundred} s`,er.textContent=or===`lobby`?`Join the lobby`:`Drive ${e.name}`};for(let e of ct)e.replaceChildren(...n6.map(e=>xn(`button`,{type:`button`,role:`radio`,"data-map":e,onclick:()=>I(e)},i6[e].name)));ut(),nr.replaceChildren(...hv.map(e=>xn(`button`,{type:`button`,className:`ride`,role:`radio`,"data-kind":e.kind,onclick:()=>void gr(e.kind)},e.name))),Q(`ul`,rr).replaceChildren(...[`Acceleration`,`Boost`,`Strength`,`Ramming`].map(e=>xn(`li`,{},xn(`span`,{},e),xn(`i`,{},xn(`em`)))),xn(`li`,{className:`time`},xn(`span`,{},`0 to 100`),xn(`b`)));let hr=e=>void gr(fv[(fv.indexOf(sr)+e+fv.length)%fv.length]);Q(`#ride-back`).onclick=()=>hr(-1),Q(`#ride-on`).onclick=()=>hr(1);{let e=0,t=-1,n=Q(`#garage`);n.addEventListener(`pointerdown`,n=>{e=n.clientX,t=n.pointerId}),n.addEventListener(`pointerup`,n=>{n.pointerId===t&&Math.abs(n.clientX-e)>45&&hr(n.clientX<e?1:-1),t=-1})}let gr=async e=>{if(sr=e,mr(),e===l.kind){t.car(e,!0);return}let n;try{n=await dr(e)}catch{sr=l.kind,mr();return}if(sr!==e||$!==`garage`)return;let i=cr.get(e);n.group.parent||(n.vanish(),i.at=0),l=n,r.add(n.group),m.kind=e,y.look=n2(e),m.stand=pn*.4,te(),t.car(e,!0);try{localStorage.setItem(`next-peak/car`,e)}catch{}S.set({car:e})},_r=(e,n=!0)=>{t.unlock(),or=e,_8(`ride_chooser`,{mode:e===`lobby`?`friends`:`solo`}),ct[0].hidden=e!==`start`,e===`start`&&C.sync(D,0),sr=l.kind,mr(),fr(!0);for(let e of fv)dr(e).then(()=>{$===`garage`&&fr(!0)},()=>{});Si.copy(gi),Ci.copy(_i),wi=aa,V=!1,an=n&&!d7.matches?0:1,on=2.2,an&&(ra=!1),m.stand=pn,m7(`garage`),ar=performance.now(),setTimeout(()=>{$===`garage`&&er.focus({preventScroll:!0})},400)},vr=e=>{c7.classList.add(`on`),mt(),setTimeout(()=>{e(),ra=!1,c7.classList.remove(`on`)},480)},yr=()=>vr(()=>{vn(),t.resume(),_r(`start`,!1)});er.onclick=()=>{performance.now()-ar<350||sr===l.kind&&(or===`start`?Tt():vr(()=>{fr(!1),w||(m7(`lobby`),ci())}))},tr.onclick=()=>{or===`lobby`&&(S.leave(),C.sync([],-1),history.replaceState(null,``,location.pathname+location.search)),vr(()=>{fr(!1),vn(),m7(`start`),Tn()})};let br=()=>vr(()=>{vn(),t.resume(),m7(`start`),Tn()});En.onclick=Q(`#change`).onclick=yr,Q(`#quit`).onclick=Q(`#menu`).onclick=br,Q(`#again`).onclick=()=>yn();let xr=Q(`#to-lobby`),Sr=Q(`#seats`),Cr=Q(`#nick`),wr=Q(`#lobby-car`),Tr=Q(`#set`),Er=Q(`#invite`),ei=Q(`#invite-note`),ti=Q(`#lobby-note`),ni=Q(`#places`);xr.hidden=!1;let ri=()=>`${location.href.split(/[?#]/)[0]}#race=${S.code}`,ii=u7&&navigator.share?`Invite friends`:`Copy invite link`,ai=e=>{history.replaceState(null,``,`#race=${e}`),ei.textContent=``,Cr.value=v.name,Er.textContent=ii,S.join(e,v.name,l.kind,o),_r(`lobby`)},oi=()=>{w=null,be=` `,he.textContent=``,c7.classList.add(`on`),mt(),R.clear(),setTimeout(()=>{w||(vn(),t.resume(),m7(`lobby`),ci(),ra=!1,c7.classList.remove(`on`))},480)},si=()=>{S.leave(),C.sync([],-1),w=null,O.clear(),history.replaceState(null,``,location.pathname+location.search),vn(),m7(`start`),Tn()},ci=()=>{let e=S.state,t=S.mine,n=S.status===`on`,r=e?.people.filter(e=>e.on&&!e.bot)??[],i=r.filter(t=>!t.ready&&t.id!==e.host),a=S.isHost,o=e?.phase===`race`,s={joining:`Joining the lobby`,lost:`Connection lost. Trying again`,full:`This lobby is full. Six can race at once.`,old:`There’s a newer version of the game. Reload the page to join.`,idle:`This lobby closed because nobody was using it.`,moved:`You joined this lobby from another window.`,gone:`The race server can’t be reached.`}[S.status];ti.textContent=s??(o?`A race is on. You’re in the next one.`:r.length<2&&!e?.fill?`Send the link to up to five friends.`:r.length<2?`Start now, or send the link: a friend takes a bot’s seat.`:a?i.length?`Waiting for ${i.map(e=>e.name).join(`, `)}`:`Everyone’s ready.`:t?.ready?`Waiting for ${e.people.find(t=>t.id===e.host)?.name??`the host`} to start`:`Press ready when you are.`),Sr.replaceChildren(...Array.from({length:6},(t,n)=>{let r=e?.people[n];if(!r)return xn(`li`,{className:`empty`},xn(`i`),xn(`span`,{},`Free seat`));let i=xn(`li`,{},xn(`i`),xn(`span`,{},r.name+(r.id===S.you?` (you)`:``)),xn(`small`,{},`${ir(r.car)}. `+(r.bot?`Bot`:r.on?o&&r.racing&&r.ms===null&&!r.out?`Racing`:r.id===e.host?`Host`:r.ready?`Ready`:`Not ready`:`Reconnecting`)));return i.style.setProperty(`--c`,rb[r.id]),i}));let c=!S.active;Tr.textContent=c?`Try again`:a?`Start the race`:t?.ready?`Not ready`:`Ready`,Tr.disabled=c?S.status===`old`:!n||o||a&&(r.length<2&&!e?.fill||i.length>0),Er.disabled=c,pi.disabled=!n||!a||o,pi.setAttribute(`aria-checked`,`${!!e?.fill}`);for(let e of ct[1].children)e.disabled=!n||!a||o},li=()=>{let e=ot(),t=e.findIndex(e=>e.id===M()),n=e[t],r=n?.ms!==null&&!!n;Q(`#verdict`).textContent=n?r?t?`${Cb(t+1)} of ${e.length}`:`You won`:`Out of time`:``,Q(`#result`).textContent=r?vv(n.ms):`So close`,ni.replaceChildren(...e.map((e,t)=>{let n=xn(`li`,{className:e.id===M()?`me`:``},xn(`span`,{},`${t+1}`),xn(`i`),xn(`span`,{},e.name+(w&&e.id===S.you?` (you)`:``)),xn(`b`,{},e.ms===null?e.out?`Out`:`Driving`:vv(e.ms)));return n.style.setProperty(`--c`,rb[e.id]),n}))},ui=e=>{dt++,F(S.state.map),w=e,S.enter(e.n),be=` `,it=0,vn(),C.appear=1,c7.classList.remove(`on`),Tt()},di=0,fi=()=>{let e=S.state,t=e?.race;if(!t)O.clear(),di=0;else if(t.n!==di&&(di=t.n,O.clear(),C.grid(S.tracks,34)),!S.pilots)O.clear();else{for(let t of O.all.slice())e.people.some(e=>e.id===t.id&&e.bot&&e.racing)||O.drop(t.id);if(e.phase===`race`){for(let n of e.people)if(n.bot&&n.racing&&n.ms===null&&!O.has(n.id)){let e=S.tracks.get(n.id);O.add(n.id,n.name,n.car,n.look,t.seed,t.seed,{s:e.heard?e.s:34,d:e.heard?e.d:ev[n.id],bay:ev[n.id]},e.heard?e:void 0)}}}},pi=Q(`#fill`);pi.onclick=()=>S.fill(!S.state?.fill);let mi=new Set;S.onChange=()=>{let e=S.state,t=S.mine;if(e&&e.map!==lt&&(lt=e.map,ut(),$===`garage`||$===`lobby`)&&ft(lt),C.sync(e?.people??[],S.you),fi(),w&&!S.active){let e=S.status;oi(),e!==`gone`&&mt()}else{if(w&&e&&S.status===`on`){if(e.race?.n!==w.n||!t){oi();return}t.out&&!W&&$!==`end`&&(m.hold=!0,R.clear(),mt(),m7(`end`));for(let t of e.people)t.ms!==null&&!mi.has(t.id)&&(mi.add(t.id),t.id!==S.you&&$===`drive`&&!ia&&pt(`${t.name} is home`,3e3))}else if(e?.phase===`race`&&e.race&&t?.racing&&!t.out&&t.ms===null&&S.race!==e.race.n&&($===`lobby`||$===`garage`)){mi=new Set,ui(e.race);return}$===`garage`&&or===`lobby`&&!S.active&&vr(()=>{fr(!1),m7(`lobby`),ci()}),$===`lobby`&&ci(),w&&($===`end`||W)&&li()}},xr.onclick=()=>{_8(`lobby_open`,{role:`host`}),ai(vb())},Q(`#leave`).onclick=si,Q(`#to-room`).onclick=oi,wr.onclick=()=>vr(()=>_r(`lobby`,!1)),S.onAct=(e,t)=>{O.hear(e,t),w&&T.hear(e,t,m,C.rivals,ee(),xa())},Tr.onclick=()=>{t.unlock(),B(),S.active?S.isHost?S.start():S.set({ready:!S.mine?.ready}):S.join(S.code,v.name,l.kind,o),ci()},Cr.onchange=()=>{v.name=Cr.value=yv(Cr.value),c6(v),S.set({name:v.name})},Cr.onkeydown=e=>{e.key===`Enter`&&Cr.blur()},Er.onclick=async()=>{let e=ri();ei.textContent=/^(localhost|127\.|\[::1)/.test(location.hostname)?`You opened the game at a localhost address, so this link only works on this computer.`:``;try{u7&&navigator.share?await navigator.share({title:`Frost and Furious`,text:`Race me to ${i6[o].end}`,url:e}):(await navigator.clipboard.writeText(e),Er.textContent=`Link copied`,setTimeout(()=>Er.textContent=ii,2400)),_8(`invite_share`)}catch(t){t.name!==`AbortError`&&(ei.textContent=`Copy this link: ${e}`)}};let hi=()=>{let e=W=y.finish(m);if(t.finish(),v.runs++,b8({time_s:Math.round(e.ms/100)/10,position:ot().findIndex(e=>e.id===M())+1,takedowns:y.takedowns,picture:Math.round(ie*100)}),Q(`#haul`).textContent=``,w){S.end(e.ms),c6(v),li();return}D[0].ms=e.ms;for(let t of D)t.ms===null&&(t.ms=Math.round(e.ms+Math.max(5,_v-at(t))/40*1e3));let n=v.bests[o],r=!n||e.ms<n.ms,i=[n&&r?`Your best yet, by ${((n.ms-e.ms)/1e3).toFixed(1)} s`:n?`Your best is ${vv(n.ms)}`:``,`${e.picks} add-${e.picks===1?`on`:`ons`}`,`${y.passes} close ${y.passes===1?`pass`:`passes`}`,y.takedowns?`${y.takedowns} ${y.takedowns===1?`takedown`:`takedowns`}`:``].filter(Boolean);r&&(v.bests[o]={ms:e.ms,at:Date.now()}),c6(v),li(),Q(`#haul`).textContent=`${n?`${i.shift()}. `:``}${i.join(`, `)}.`};document.addEventListener(`visibilitychange`,()=>{document.hidden?$===`drive`&&!w?dn():t.suspend():$!==`paused`&&t.resume()}),l7.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),C8(`graphics_lost`),location.reload()});let gi=new U,_i=new U,G=new U,vi=new U,bi=new U,xi=ry(),Si=new U,Ci=new U,wi=50,Ti=0,Ei=0,ea=0,ta=1,na=0,ra=!1,ia=0,aa=50,oa=0,sa=e=>{let t=m.speed/20,n=l.spec.tall,r=Y(8.4,6.7,P)+t*.9+n,i=Y(3.5,2.35,P)+n*1.5,a=m.course+m.slip*.35;ra||(ea=a),ea+=C0(a+m.yawRate*.12-ea)*(1-Math.exp(-e*4.6)),bi.set(m.x-Math.sin(ea)*r,0,m.z-Math.cos(ea)*r),s.at(m.s-r*.95,0,xi);let o=J((bi.x-xi.x)*xi.tz-(bi.z-xi.z)*xi.tx,-5.4,5.4),c=s.at(m.s-r*.95,o,xi).y;bi.set(xi.x,Math.max(c+i,m.y+i*.72),xi.z);let u=Y(7,5,P);vi.set(m.x+Math.sin(ea)*u,m.y+Y(1.7,1.45,P)+n*.9+Math.sin(m.pitch)*u,m.z+Math.cos(ea)*u),aa=S0(aa,Y(66,52,P)+t*7+(m.boosting?9:0),3,e)},ca=()=>{let e=s.at(34+Y(9.4,8.6,P),-.6799999999999999,xi);bi.set(e.x,e.y+Y(2,1.7,P),e.z),s.at(34,H,xi),vi.set(xi.x,xi.y+Y(-.75,0,P),xi.z),aa=Y(60,46,P)},la=e=>{na+=e*(d7.matches?0:.07);let t=Y(.3,1.25,P)+Math.sin(na)*.1,n=Y(430,380,P),r=s.at(Y(300,330,P)+Math.sin(na*.6)*40,0,xi);vi.set(r.x,r.y,r.z),bi.set(vi.x-Math.sin(t)*n*.22,r.y+n,vi.z-Math.cos(t)*n*.22),aa=S0(aa,44,2,e)},ua=t=>{let n=$===`end`||ia?0:J((gi.y-m.y-14)/230,0,1);if(X.uFog.value=1/Y(c.look.fog,1100,n),c.range=Y(c.look.range,900,n),c.high=n>0,$===`loading`||$===`start`||$===`lobby`)la(t);else if(ia){na+=t*(d7.matches?0:.09);let e=s.summit,n=m.x-e.x,r=m.z-e.z,i=Math.hypot(n,r);n/=i,r/=i;let a=Y(.6,3.6,P)+Math.sin(na)*1.1,o=Y(13,10.5,P);bi.set(m.x+n*o-r*a,m.y+Y(4.2,3,P),m.z+r*o+n*a),vi.set(e.x+r*Y(0,5,P),e.y+Y(5.5,5,P),e.z-n*Y(0,5,P)),aa=S0(aa,Y(62,48,P),2,t)}else $===`garage`?ca():sa(t);if($===`drive`&&V&&an<1){let e=x0(0,1,an),t=Math.atan2(Si.x-m.x,Si.z-m.z),n=C0(Math.atan2(bi.x-m.x,bi.z-m.z)-t);+n<0&&(n+=Math.PI*2);let r=t+n*e,i=Y(Math.hypot(Si.x-m.x,Si.z-m.z),Math.hypot(bi.x-m.x,bi.z-m.z),e)-Math.sin(e*Math.PI)*1.5,a=m.x+Math.sin(r)*i,o=m.z+Math.cos(r)*i;bi.set(a,Math.max(Y(Si.y,bi.y,e)+Math.sin(e*Math.PI)*1.2,s.height(a,o)+1.1),o),vi.lerpVectors(Ci,vi.clone(),e),aa=Y(wi,Y(66,52,P),e),gi.copy(bi),_i.copy(vi),ra=!0}else if(($===`drive`||$===`garage`)&&an<1){let e=$===`garage`?aa:Y(66,52,P),t=an*an*an*(an*(an*6-15)+10),n=Math.max(1,Si.y-m.y),r=Math.max(1,bi.y-m.y),i=m.y+r*(n/r)**(1-t),a=J((i-bi.y)/Math.max(1,Si.y-bi.y),0,1);bi.set(Y(bi.x,Si.x,a),i,Y(bi.z,Si.z,a)),vi.lerp(Ci,a),gi.copy(bi),_i.copy(vi),aa=Y(wi,e,t),ra=!0}let r=ra?1-Math.exp(-t*($===`drive`&&!ia?Y(2.2,16,ta=Math.min(1,ta+t*.5)):1.5)):1;if(ra=!0,gi.lerp(bi,r),_i.lerp(vi,r),$===`drive`&&!ia&&!d7.matches){let e=Ti*.16;_i.y+=Math.sin(oa*47)*e,_i.x+=Math.sin(oa*39+1)*e}i.position.copy(gi),i.lookAt(_i),i.fov=aa,ha(t),i.updateProjectionMatrix(),wy.value=e.domElement.height/Math.tan(aa*Math.PI/360)/2*Y(1,9,n);let a=$===`drive`&&!ia&&an>=1&&!d7.matches&&oe.scale>.6?Math.max(0,m.speed-19)*.029*(m.boosting?1.5:1):0;da.travel=S0(da.travel,a,5,t),da.travel>.02&&da.aim(i,m.course,m.pitch,gi.y-s.at(m.s-6,0,xi).y)},da=new i3,fa=(t=!1)=>da.draw(e,r,i,[l.group,d.puffs,C.group,b.outside,g.group,_.mesh],t),pa=0,ma=0,ha=e=>{let t=$===`end`?Y(1,.95,P):0,n=ra&&oa>.1?1-Math.exp(-e*2.2):1;pa+=(t*Y(0,-.17,P)-pa)*n,ma+=(t*Y(.17,.13,P)-ma)*n,Math.abs(pa)+Math.abs(ma)>.001?i.setViewOffset(innerWidth,innerHeight,pa*innerWidth,ma*innerHeight,innerWidth,innerHeight):i.view?.enabled&&i.clearViewOffset()},ga=e=>{if($===`paused`)return;if(Ei>0&&(Ei-=e,e*=Y(1,.3,J(Ei/.25,0,1))),oa+=e,X.uTime.value=oa,$===`garage`&&an<1&&(an=Math.min(1,an+e/on)),m.stand=$===`garage`?S0(m.stand,pn+Math.sin(oa*.9)*.1,5,e):S0(m.stand,0,4,e),$===`drive`&&nn&&cn(e),c.lights.since.value+=e,c.lights.mesh.visible=m.s<74,$===`drive`){let n=R.cruise;R.tick(e,m.speed*3.6)&&t.click(R.cruise>n)}let n=e>1/45?2:1;for(let t=0;t<n;t++)m.update($===`drive`?R:ro,e/n);$===`drive`&&!m.auto&&m.s>s.length-88&&(m.auto=!0,R.setCruise(0),mt(),hi()),$===`drive`&&m.auto&&!ia&&s.length-m.s<34&&(ia=oa,setTimeout(()=>{ia&&$===`drive`&&m7(`end`)},1700)),c.setHour((m.s-34)/(s.length*.82)),($===`drive`&&!m.hold||$===`end`)&&u.update(m,e),$===`drive`&&(!m.auto&&!m.hold&&(w&&(y.time=Math.max(y.time,ee()/1e3-e)),y.update(m,u,e,R.nos,T.turbo>0)),x.update(m,e),y.events.length&&no());let r=w?$!==`lobby`:$===`drive`||$===`end`;if(!w&&r&&!nn&&!m.hold&&(A=W?A+e*1e3:y.time*1e3),C.group.visible=r,(r||O.all.length)&&C.update(ya(),ba(),m,e),r&&(xa()&&Sa(e),w&&to(e)),O.all.length&&(r||S.active)){if(va.length=0,r){let e=s.at(m.s,0,eo);_a.id=M(),_a.s=m.s,_a.d=m.d,_a.speed=m.speed,_a.side=m.speed*Math.sin(C0(m.course-Math.atan2(e.tx,e.tz)))+m.push,_a.solid=xa()&&!m.out&&m.safe<=0,_a.boosting=m.boosting,_a.globe=m.globe>0,va.push(_a)}if(S.active)for(let e of C.rivals)O.has(e.id)||va.push(e);O.update(ba(),e,va,r?u:null)}if($===`drive`||$===`end`){T.update(m,u,C.rivals,xa(),e),T.shots.length&&Ta();for(let e of T.balls)if(Math.abs(e.s-m.s)<120){let t=s.at(e.s,e.d,eo);d.flurry(t.x,t.y+.9,t.z)}}document.body.classList.toggle(`dead`,m.shell===2),b.update(y.list,m.s,y.time,T,e),f.update(),pr(e);let i=$===`garage`?cr.get(l.kind).at:0;if(Math.abs(i)>.002){let t=s.at(34-Math.min(1.6,Math.abs(i))*2.3,H+i*2.55,eo),n=m.x,r=m.z;m.x=t.x,m.z=t.z,l.update(m,e),m.x=n,m.z=r}else l.update(m,e);{let[t,n]=l.spec.axles[1];d.update(m,t,n,e)}let a=u.crash;u.crash=null,a&&(Ti=Math.max(Ti,a.force),t.crash(a.force),l.jolt(a.side*a.force*1.6,a.front?-a.force*1.6:0),d.burst(a.x,a.y,a.z,Math.sin(m.yaw)*m.speed*1.05,Math.cos(m.yaw)*m.speed*1.05,a.force),navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(30+a.force*90)),u.thuds.length=Math.min(u.thuds.length,3);for(let e of u.thuds)d.burst(e.x,e.y,e.z,0,0,e.force),Math.abs(e.x-m.x)+Math.abs(e.z-m.z)<70&&t.crash(e.force*.5);if(u.thuds.length=0,m.impact>1){let e=J((m.impact-.6)/16,.03,.7),n=Math.sign(m.d);Ti=Math.max(Ti,e),t.crash(e*.7),l.jolt(-n*e,0),d.burst(m.x+Math.cos(m.yaw)*n*.95,m.y+.5,m.z-Math.sin(m.yaw)*n*.95,Math.sin(m.yaw)*m.speed*.7,Math.cos(m.yaw)*m.speed*.7,e*.5)}if(m.impact=0,Ti=S0(Ti,0,4.5,e),d.steam(m,e),$===`drive`){let e=m.damage.condition<99.5;h.collect(m.s,m.d,e)?(m.damage.repair(),l.heal(),t.repair(),pt(`Good as new`,1600)):!hn&&m.damage.condition<80&&(hn=!0,pt(`Drive through a blue wrench to repair the car`,3600))}g.update(m.s,oa,e),ua(e),c.update(gi),_.drift.x+=e*.7,_.drift.y-=e*1.7,_.velocity.copy(gi).sub(G).divideScalar(Math.max(e,.001)),_.velocity.lengthSq()>1600&&_.velocity.setScalar(0),G.copy(gi),t.update(m.speed,m.auto||R.slower?0:m.boosting||R.faster?1:u7&&R.cruise?m.speed*3.6>R.cruise+6?0:1:R.cruise?J(.4+m.accel*.15,0,1):0,m.scrape,Math.abs(m.slip),m.boosting,$===`drive`,e),$===`drive`&&Te()},_a={id:0,name:`You`,s:0,d:0,speed:0,side:0,solid:!1,boosting:!1,globe:!1},va=[],ya=()=>S.active?S.tracks:k,ba=()=>S.active&&S.state?.race?S.clock-S.state.race.at:A,xa=()=>$===`drive`&&!m.auto&&!m.hold&&!W,Sa=e=>{for(let n of C.rivals){let r=_6(m,n,s,e);if(!r||(mn.get(n.id)??-9)>oa-.5)continue;let i=s.at(m.s+(r.nose?n.s>m.s?2:-2:0),m.d+(r.nose?0:r.side*.86),eo);r.force>.12&&(mn.set(n.id,oa),Ti=Math.max(Ti,r.force),t.crash(r.force*.8),l.jolt(r.side*r.force,0),d.burst(i.x,i.y+.5,i.z,Math.sin(m.yaw)*m.speed,Math.cos(m.yaw)*m.speed,r.force)),r.ram&&T.send({k:`ram`,to:n.id})}},Ca=e=>j().find(t=>t.id===e)?.name??`Someone`,wa=e=>{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(e)},Ta=()=>{for(let e of T.shots)if(e.kind===`fire`)e.id===`turbo`?t.boost():e.id===`snowball`?t.toss():e.id===`bauble`?t.drop():e.id===`globe`&&t.glass(!0);else if(e.kind===`poof`||e.kind===`blocked`){let n=s.at(e.s,e.d,eo);d.burst(n.x,n.y+.8,n.z,0,0,.4),Math.abs(e.s-m.s)<120&&t.crash(.3)}else e.kind===`pulse`?(b.pulse(e.s,e.d,110),Math.abs(e.s-m.s)<200&&(t.zap(),Ti=Math.max(Ti,.35))):e.kind===`warn`?(t.alarm(),pt(`${Ca(e.by)} threw a snowball at you`,1800),wa([30,40,30])):e.kind===`saved`?(t.glass(!1),Cn(`Blocked`,`${Ca(e.by)} got your snow globe`)):e.kind===`struck`?(K=0,y.combo=0,Ti=1,t.crash(e.how===`ram`?1:.6),Cn({ball:`Snowballed`,mine:`Hit a bauble`,emp:`EMP`,ram:`Taken down`}[e.how],`By ${Ca(e.by)}`),wa([80,40,80])):e.kind===`won`&&(y.score(e.how===`ram`),e.how===`ram`?t.takedown():t.pick(y.combo,!0),Cn(e.how===`ram`?`Takedown`:`Direct hit`,Ca(e.to),!0),wa([60,40,120]));T.shots.length=0},K=0,Ea=0,eo=ry(),to=e=>{nn||$!==`drive`&&$!==`end`||(Ea=m.speed<.05?Ea+e:0,(K-=e)>0||Ea>.5||(K=Math.max(K+1/12,0),S.at(b6(m,s,ee()))))},no=()=>{let e=y.events.filter(e=>e.kind===`takedown`).length,n=!1;for(let r of y.events)if(r.kind===`pickup`){let e=r.item;t.pick(r.combo,!!e.rare),te(!0),w&&S.look(y.look),e.slot===`horn`&&t.horn(e.id),Cn(e.name,e.slot===`horn`?u7?`Tap Horn to use it`:`Press H to use it`:r.combo>2?`Combo ${r.combo}`:``,e.rare)}else if(r.kind===`power`)t.pick(1,!1),Cn(r.item.name,r.item.tip);else if(r.kind===`pass`)t.whoosh(r.side,r.near),Cn(r.near?`So close`:`Close pass`,r.combo>1?`Combo ${r.combo}`:``),navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(18);else if(r.kind===`takedown`){if(n)continue;n=!0,Cn(e>1?`Takedown ×${e}`:`Takedown`,`Boost full`,!0),t.takedown(),d7.matches||w||r.behind||(Ei=.75),navigator.userActivation?.hasBeenActive&&navigator.vibrate?.([60,40,120])}else r.kind===`boost`?t.boost():r.combo>2&&Cn(`Combo lost`);y.events.length=0};p7=e=>{document.body.classList.toggle(`racing`,!!w),R.live=e===`drive`,e===`paused`&&wt()};let ro={steer:0,faster:!1,slower:!1};vn(),ga(.016),e.compile(r,i),fa(!0),fa();let io=performance.now(),ao=t=>{let n=t-io;io=t,document.hidden||(e.info.reset(),ga(J(n/1e3,.001,.05)),fa(),$!==`paused`&&oe.push(n)),requestAnimationFrame(ao)};requestAnimationFrame(ao),m7(`start`),o7.disabled=!1,o7.textContent=`Solo race`,xr.disabled=!1,Tn();{let e=yb(location.hash);e&&(_8(`lobby_open`,{role:`guest`}),ai(e))}_8(`game_ready`,{load_s:Math.round(performance.now()/100)/10}),addEventListener(`pagehide`,()=>_n()),performance.mark(`ready`),t.prepare(),fv.forEach((e,t)=>setTimeout(()=>void dr(e).catch(()=>{}),600+t*250))})().catch(e=>{console.error(e),C8(`load`,e),o7.disabled=!1,o7.textContent=`Couldn’t load. Try again`,o7.onclick=()=>location.reload()});
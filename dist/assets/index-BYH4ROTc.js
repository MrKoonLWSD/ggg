(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,O=1030,k=1031,te=1033,A=33776,ne=33777,j=33778,re=33779,M=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,N=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,P=2302,Ie=2303,Le=2400,Re=2401,F=2402,ze=3200,Be=`srgb`,I=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,L(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function st(e,t,n){return Math.max(t,Math.min(n,e))}function ct(e,t){return(e%t+t)%t}function lt(e,t,n){return(1-n)*e+n*t}function ut(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ft(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pt(e,t){if(t.constructor===Float32Array)return e;let n=dt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ht.copy(this).projectOnVector(e),this.sub(ht)}reflect(e){return this.sub(ht.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ht=new B,gt=new mt,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_t.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_t.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_t.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_t=new V,vt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yt=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bt(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=St(e.r),e.g=St(e.g),e.b=St(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ct(e.r),e.g=Ct(e.g),e.b=Ct(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:He,toXYZ:vt,fromXYZ:yt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var xt=bt();function St(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ct(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wt,Tt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wt===void 0&&(wt=Je(`canvas`)),wt.width=e.width,wt.height=e.height;let t=wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=St(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(St(t[e]/255)*255):t[e]=St(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Et=0,Dt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Et++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ot(r[t].image)):e.push(Ot(r[t]))}else e=Ot(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ot(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Tt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var kt=0,At=new B,jt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kt++}),this.uuid=ot(),this.name=``,this.source=new Dt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(At).x}get height(){return this.source.getSize(At).y}get depth(){return this.source.getSize(At).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null,jt.DEFAULT_MAPPING=300,jt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Dt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Pt=class extends Nt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ft=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},It=class extends jt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Lt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Rt.setFromMatrixColumn(e,0).length(),i=1/Rt.setFromMatrixColumn(e,1).length(),a=1/Rt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bt,e,Vt)}lookAt(e,t,n){let r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),Ht.crossVectors(n,Wt),Ht.lengthSq()===0&&(Math.abs(n.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),Ht.crossVectors(n,Wt)),Ht.normalize(),Ut.crossVectors(Wt,Ht),r[0]=Ht.x,r[4]=Ut.x,r[8]=Wt.x,r[1]=Ht.y,r[5]=Ut.y,r[9]=Wt.y,r[2]=Ht.z,r[6]=Ut.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],te=r[10],A=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*O+c*ne,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*ee+s*A+c*M,i[1]=l*x+u*T+d*O+f*ne,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*ee+d*A+f*M,i[2]=p*x+m*T+h*O+g*ne,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*ee+h*A+g*M,i[3]=_*x+v*T+y*O+b*ne,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*ee+y*A+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Rt.set(r[0],r[1],r[2]).length(),o=Rt.set(r[4],r[5],r[6]).length(),s=Rt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),zt.copy(this);let c=1/a,l=1/o,u=1/s;return zt.elements[0]*=c,zt.elements[1]*=c,zt.elements[2]*=c,zt.elements[4]*=l,zt.elements[5]*=l,zt.elements[6]*=l,zt.elements[8]*=u,zt.elements[9]*=u,zt.elements[10]*=u,t.setFromRotationMatrix(zt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rt=new B,zt=new Lt,Bt=new B(0,0,0),Vt=new B(1,1,1),Ht=new B,Ut=new B,Wt=new B,Gt=new Lt,Kt=new mt,qt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-st(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(st(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kt.setFromEuler(this),this.setFromQuaternion(Kt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER=`XYZ`;var Jt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Yt=0,Xt=new B,Zt=new mt,Qt=new Lt,$t=new B,en=new B,tn=new B,nn=new mt,rn=new B(1,0,0),an=new B(0,1,0),on=new B(0,0,1),sn={type:`added`},cn={type:`removed`},ln={type:`childadded`,child:null},un={type:`childremoved`,child:null},dn=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new qt,r=new mt,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Lt},normalMatrix:{value:new V}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.multiply(Zt),this}rotateOnWorldAxis(e,t){return Zt.setFromAxisAngle(e,t),this.quaternion.premultiply(Zt),this}rotateX(e){return this.rotateOnAxis(rn,e)}rotateY(e){return this.rotateOnAxis(an,e)}rotateZ(e){return this.rotateOnAxis(on,e)}translateOnAxis(e,t){return Xt.copy(e).applyQuaternion(this.quaternion),this.position.add(Xt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rn,e)}translateY(e){return this.translateOnAxis(an,e)}translateZ(e){return this.translateOnAxis(on,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$t.copy(e):$t.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),en.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(en,$t,this.up):Qt.lookAt($t,en,this.up),this.quaternion.setFromRotationMatrix(Qt),r&&(Qt.extractRotation(r.matrixWorld),Zt.setFromRotationMatrix(Qt),this.quaternion.premultiply(Zt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cn),un.child=e,this.dispatchEvent(un),un.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sn),ln.child=e,this.dispatchEvent(ln),ln.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,e,tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(en,nn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};dn.DEFAULT_UP=new B(0,1,0),dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H=class extends dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fn={type:`move`},pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},hn={h:0,s:0,l:0},gn={h:0,s:0,l:0};function _n(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=ct(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_n(i,r,e+1/3),this.g=_n(i,r,e),this.b=_n(i,r,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=mn[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=St(e.r),this.g=St(e.g),this.b=St(e.b),this}copyLinearToSRGB(e){return this.r=Ct(e.r),this.g=Ct(e.g),this.b=Ct(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return xt.workingToColorSpace(vn.copy(this),e),Math.round(st(vn.r*255,0,255))*65536+Math.round(st(vn.g*255,0,255))*256+Math.round(st(vn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(vn.copy(this),t);let n=vn.r,r=vn.g,i=vn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=Be){xt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,r=vn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(gn);let n=lt(hn.h,gn.h,t),r=lt(hn.s,gn.s,t),i=lt(hn.l,gn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new U;U.NAMES=mn;var yn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bn=class extends dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new B,Sn=new B,Cn=new B,wn=new B,Tn=new B,En=new B,Dn=new B,On=new B,kn=new B,An=new B,jn=new Mt,Mn=new Mt,Nn=new Mt,Pn=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xn.subVectors(e,t),r.cross(xn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xn.subVectors(r,t),Sn.subVectors(n,t),Cn.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(Sn),s=xn.dot(Cn),c=Sn.dot(Sn),l=Sn.dot(Cn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wn)!==null&&wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wn.x),s.addScaledVector(a,wn.y),s.addScaledVector(o,wn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return jn.setScalar(0),Mn.setScalar(0),Nn.setScalar(0),jn.fromBufferAttribute(e,t),Mn.fromBufferAttribute(e,n),Nn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(jn,i.x),a.addScaledVector(Mn,i.y),a.addScaledVector(Nn,i.z),a}static isFrontFacing(e,t,n,r){return xn.subVectors(n,t),Sn.subVectors(e,t),xn.cross(Sn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),xn.cross(Sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Tn.subVectors(r,n),En.subVectors(i,n),On.subVectors(e,n);let s=Tn.dot(On),c=En.dot(On);if(s<=0&&c<=0)return t.copy(n);kn.subVectors(e,r);let l=Tn.dot(kn),u=En.dot(kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Tn,a);An.subVectors(e,i);let f=Tn.dot(An),p=En.dot(An);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(En,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Dn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Dn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Tn,a).addScaledVector(En,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ln):Ln.fromBufferAttribute(r,t),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Rn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Rn.copy(e.boundingBox)),Rn.applyMatrix4(e.matrixWorld),this.union(Rn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gn),Kn.subVectors(this.max,Gn),zn.subVectors(e.a,Gn),Bn.subVectors(e.b,Gn),Vn.subVectors(e.c,Gn),Hn.subVectors(Bn,zn),Un.subVectors(Vn,Bn),Wn.subVectors(zn,Vn);let t=[0,-Hn.z,Hn.y,0,-Un.z,Un.y,0,-Wn.z,Wn.y,Hn.z,0,-Hn.x,Un.z,0,-Un.x,Wn.z,0,-Wn.x,-Hn.y,Hn.x,0,-Un.y,Un.x,0,-Wn.y,Wn.x,0];return!Yn(t,zn,Bn,Vn,Kn)||(t=[1,0,0,0,1,0,0,0,1],!Yn(t,zn,Bn,Vn,Kn))?!1:(qn.crossVectors(Hn,Un),t=[qn.x,qn.y,qn.z],Yn(t,zn,Bn,Vn,Kn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new B,new B,new B,new B,new B,new B,new B,new B],Ln=new B,Rn=new Fn,zn=new B,Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new B;function Yn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Jn.fromArray(e,a);let o=i.x*Math.abs(Jn.x)+i.y*Math.abs(Jn.y)+i.z*Math.abs(Jn.z),s=t.dot(Jn),c=n.dot(Jn),l=r.dot(Jn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Xn=new B,Zn=new z,Qn=0,$n=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:dt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zn.fromBufferAttribute(this,t),Zn.applyMatrix3(e),this.setXY(t,Zn.x,Zn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix3(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyMatrix4(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.applyNormalMatrix(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xn.fromBufferAttribute(this,t),Xn.transformDirection(e),this.setXYZ(t,Xn.x,Xn.y,Xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pt(e,this.array):Math.round(e*t)}},er=class extends $n{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tr=class extends $n{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nr=class extends $n{constructor(e,t,n){super(new Float32Array(e),t,n)}},rr=new Fn,ir=new B,ar=new B,or=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ir,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(ar)),this.expandByPoint(ir.copy(e.center).sub(ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=0,cr=new Lt,lr=new dn,ur=new B,dr=new Fn,fr=new Fn,pr=new B,mr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?tr:er)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cr.makeRotationFromQuaternion(e),this.applyMatrix4(cr),this}rotateX(e){return cr.makeRotationX(e),this.applyMatrix4(cr),this}rotateY(e){return cr.makeRotationY(e),this.applyMatrix4(cr),this}rotateZ(e){return cr.makeRotationZ(e),this.applyMatrix4(cr),this}translate(e,t,n){return cr.makeTranslation(e,t,n),this.applyMatrix4(cr),this}scale(e,t,n){return cr.makeScale(e,t,n),this.applyMatrix4(cr),this}lookAt(e){return lr.lookAt(e),lr.updateMatrix(),this.applyMatrix4(lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,dr.min),this.boundingBox.expandByPoint(pr),pr.addVectors(this.boundingBox.max,dr.max),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(dr.min),this.boundingBox.expandByPoint(dr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new or);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(dr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fr.setFromBufferAttribute(n),this.morphTargetsRelative?(pr.addVectors(dr.min,fr.min),dr.expandByPoint(pr),pr.addVectors(dr.max,fr.max),dr.expandByPoint(pr)):(dr.expandByPoint(fr.min),dr.expandByPoint(fr.max))}dr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pr.fromBufferAttribute(a,t),o&&(ur.fromBufferAttribute(e,t),pr.add(ur)),r=Math.max(r,n.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new $n(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new $n(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pr.fromBufferAttribute(e,t),pr.normalize(),e.setXYZ(t,pr.x,pr.y,pr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new $n(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=new B,gr=new B,_r=new V,vr=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=hr.subVectors(n,t).cross(gr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(hr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_r.getNormalMatrix(e),r=this.coplanarPoint(hr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yr=0,br=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new vr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},xr=new B,Sr=new B,Cr=new B,wr=new B,Tr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xr.copy(this.origin).addScaledVector(this.direction,t),xr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Sr.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),wr.copy(this.origin).sub(Sr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Cr),o=wr.dot(this.direction),s=-wr.dot(Cr),c=wr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Sr).addScaledVector(Cr,d),f}intersectSphere(e,t){if(e.radius<0)return null;xr.subVectors(e.center,this.origin);let n=xr.dot(this.direction),r=xr.dot(xr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,xr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,te,A,ne;if(y>=b&&y>=x?(w=s,D=u,k=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,te=_,A=v):(S=l,C=c,T=f,E=d,ee=h,O=m,te=v,A=_)):b>=x?(w=c,D=d,k=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,te=v,A=g):(S=s,C=l,T=u,E=f,ee=p,O=h,te=g,A=v)):(w=l,D=f,k=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,te=g,A=_):(S=c,C=s,T=d,E=u,ee=m,O=p,te=_,A=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=ee-j*k,se=O-re*k,ce=te-j*ne,le=A-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=M*(ue*D+N*k+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends br{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dr=new Lt,Or=new Tr,kr=new or,Ar=new B,jr=new B,Mr=new B,Nr=new B,Pr=new B,Fr=new B,Ir=new B,Lr=new B,W=class extends dn{constructor(e=new mr,t=new Er){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Fr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Pr.fromBufferAttribute(s,e),a?Fr.addScaledVector(Pr,r):Fr.addScaledVector(Pr.sub(t),r))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),Or.copy(e.ray).recast(e.near),kr.containsPoint(Or.origin)===!1&&(Or.intersectSphere(kr,Ar)===null||Or.origin.distanceToSquared(Ar)>(e.far-e.near)**2)||(Dr.copy(i).invert(),Or.copy(e.ray).applyMatrix4(Dr),(n.boundingBox===null||Or.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=zr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=zr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=zr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=zr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Rr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Lr.copy(s),Lr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Lr);return l<n.near||l>n.far?null:{distance:l,point:Lr.clone(),object:e}}function zr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,jr),e.getVertexPosition(c,Mr),e.getVertexPosition(l,Nr);let u=Rr(e,t,n,r,jr,Mr,Nr,Ir);if(u){let e=new B;Pn.getBarycoord(Ir,jr,Mr,Nr,e),i&&(u.uv=Pn.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Pn.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Pn.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Pn.getNormal(jr,Mr,Nr,t.normal),u.face=t,u.barycoord=e}return u}var Br=class extends jt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vr=new or,Hr=new z(.5,.5),Ur=new B,Wr=class{constructor(e=new vr,t=new vr,n=new vr,r=new vr,i=new vr,a=new vr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476+Hr.distanceTo(e.center),Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ur.x=r.normal.x>0?e.max.x:e.min.x,Ur.y=r.normal.y>0?e.max.y:e.min.y,Ur.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gr=new Lt,Kr=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Gr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Wr),n[e].setFromProjectionMatrix(Gr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Wr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},qr=class extends br{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jr=new B,Yr=new B,Xr=new Lt,Zr=new Tr,Qr=new or,$r=new B,ei=new B,ti=class extends dn{constructor(e=new mr,t=new qr){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Jr.fromBufferAttribute(t,e-1),Yr.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Jr.distanceTo(Yr);e.setAttribute(`lineDistance`,new nr(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),Qr.radius+=i,e.ray.intersectsSphere(Qr)===!1)return;Xr.copy(r).invert(),Zr.copy(e.ray).applyMatrix4(Xr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ni(this,e,Zr,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ni(this,e,Zr,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ni(this,e,Zr,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ni(this,e,Zr,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ni(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Jr.fromBufferAttribute(s,i),Yr.fromBufferAttribute(s,a),n.distanceSqToSegment(Jr,Yr,$r,ei)>r)return;$r.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo($r);if(!(c<t.near||c>t.far))return{distance:c,point:ei.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ri=new B,ii=new B,ai=class extends ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ri.fromBufferAttribute(t,e),ii.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ri.distanceTo(ii);e.setAttribute(`lineDistance`,new nr(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},oi=class extends br{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},si=new Lt,ci=new Tr,li=new or,ui=new B,di=class extends dn{constructor(e=new mr,t=new oi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),li.copy(n.boundingSphere),li.applyMatrix4(r),li.radius+=i,e.ray.intersectsSphere(li)===!1)return;si.copy(r).invert(),ci.copy(e.ray).applyMatrix4(si);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ui.fromBufferAttribute(l,n),fi(ui,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ui.fromBufferAttribute(l,a),fi(ui,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fi(e,t,n,r,i,a,o){let s=ci.distanceSqToPoint(e);if(s<n){let n=new B;ci.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pi=class extends jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hi=class extends jt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gi=class extends hi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_i=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class e extends mr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yi=class e extends mr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new nr(a,3)),this.setAttribute(`normal`,new nr(o,3)),this.setAttribute(`uv`,new nr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bi=class e extends mr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new nr(u,3)),this.setAttribute(`normal`,new nr(d,3)),this.setAttribute(`uv`,new nr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xi=class e extends bi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Si=class e extends mr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new nr(i,3)),this.setAttribute(`normal`,new nr(i.slice(),3)),this.setAttribute(`uv`,new nr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ci=new B,wi=new B,Ti=new B,Ei=new Pn,Di=class extends mr{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(it*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u=new Map,d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Ei;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Ei.getNormal(Ti),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Ei[c[e]],o=Ei[c[t]],f=`${n}_${i}`,p=`${i}_${n}`,m=u.get(p);m?(Ti.dot(m.normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u.set(p,null)):u.has(f)||u.set(f,{index0:s[e],index1:s[t],normal:Ti.clone()})}}for(let e of u.values())if(e){let{index0:t,index1:n}=e;Ci.fromBufferAttribute(a,t),wi.fromBufferAttribute(a,n),d.push(Ci.x,Ci.y,Ci.z),d.push(wi.x,wi.y,wi.z)}this.setAttribute(`position`,new nr(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Oi=class e extends Si{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ki=class e extends mr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ai=class e extends mr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new nr(s,3)),this.setAttribute(`normal`,new nr(c,3)),this.setAttribute(`uv`,new nr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ji=class e extends mr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nr(p,3)),this.setAttribute(`normal`,new nr(m,3)),this.setAttribute(`uv`,new nr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mi=class e extends mr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nr(c,3)),this.setAttribute(`normal`,new nr(l,3)),this.setAttribute(`uv`,new nr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ni(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Fi(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Fi(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Pi(e){let t={};for(let n=0;n<e.length;n++){let r=Ni(e[n]);for(let e in r)t[e]=r[e]}return t}function Fi(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ii(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Li(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xt.workingColorSpace}var Ri={clone:Ni,merge:Pi},zi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends br{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zi,this.fragmentShader=Bi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Ii(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Mt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hi=class extends Vi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ui=class extends br{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:``},this.type=`MeshToonMaterial`,this.color=new U(0xffffff),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wi=class extends br{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gi=class extends br{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ki(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function qi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Yi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Xi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Zi=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qi=class extends Ji{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ta(n,t,g,y,r);i[p]=$i(x,o,_,b,m)}return i}};function $i(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ea(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ta(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=$i(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ea(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var na=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ki(t,this.TimeBufferType),this.values=Ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ki(e.times,Array),values:Ki(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),qi(e.settings)&&(n.settings={inTangents:Ki(e.settings.inTangents,Array),outTangents:Ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;qi(this.settings)&&(ra(this.settings.inTangents,e),ra(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;qi(this.settings)&&(ia(this.settings.inTangents,e),ia(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,qi(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ra(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ia(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}na.prototype.ValueTypeName=``,na.prototype.TimeBufferType=Float32Array,na.prototype.ValueBufferType=Float32Array,na.prototype.DefaultInterpolation=Fe;var aa=class extends na{constructor(e,t,n){super(e,t,n)}};aa.prototype.ValueTypeName=`bool`,aa.prototype.ValueBufferType=Array,aa.prototype.DefaultInterpolation=Pe,aa.prototype.InterpolantFactoryMethodLinear=void 0,aa.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends na{constructor(e,t,n,r){super(e,t,n,r)}};oa.prototype.ValueTypeName=`color`;var sa=class extends na{constructor(e,t,n,r){super(e,t,n,r)}};sa.prototype.ValueTypeName=`number`;var ca=class extends Ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mt.slerpFlat(i,0,a,c-o,a,c,s);return i}},la=class extends na{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ca(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName=`quaternion`,la.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends na{constructor(e,t,n){super(e,t,n)}};ua.prototype.ValueTypeName=`string`,ua.prototype.ValueBufferType=Array,ua.prototype.DefaultInterpolation=Pe,ua.prototype.InterpolantFactoryMethodLinear=void 0,ua.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends na{constructor(e,t,n,r){super(e,t,n,r)}};da.prototype.ValueTypeName=`vector`;var fa=class extends dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},pa=class extends fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ma=new Lt,ha=new B,ga=new B,_a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ha.setFromMatrixPosition(e.matrixWorld),t.position.copy(ha),ga.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ga),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ma,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},va=new B,ya=new mt,ba=new B,xa=class extends dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(va,ya,ba),ba.x===1&&ba.y===1&&ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ba.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(va,ya,ba),ba.x===1&&ba.y===1&&ba.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ya,ba.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sa=new B,Ca=new z,wa=new z,Ta=class extends xa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z),Sa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sa.x,Sa.y).multiplyScalar(-e/Sa.z)}getViewSize(e,t){return this.getViewBounds(e,Ca,wa),t.subVectors(wa,Ca)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ea=class extends _a{constructor(){super(new Ta(90,1,.5,500)),this.isPointLightShadow=!0}},Da=class extends fa{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ea}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oa=class extends xa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ka=class extends _a{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Aa=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new ka}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ja=-90,Ma=1,Na=class extends dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ta(ja,Ma,e,t);r.layers=this.layers,this.add(r);let i=new Ta(ja,Ma,e,t);i.layers=this.layers,this.add(i);let a=new Ta(ja,Ma,e,t);a.layers=this.layers,this.add(a);let o=new Ta(ja,Ma,e,t);o.layers=this.layers,this.add(o);let s=new Ta(ja,Ma,e,t);s.layers=this.layers,this.add(s);let c=new Ta(ja,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Pa=class extends Ta{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Fa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ia.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ia(){this._document.hidden===!1&&this.reset()}var La=`\\[\\]\\.:\\/`,Ra=RegExp(`[\\[\\]\\.:\\/]`,`g`),za=`[^\\[\\]\\.:\\/]`,Ba=`[^`+La.replace(`\\.`,``)+`]`,Va=`((?:WC+[\\/:])*)`.replace(`WC`,za),Ha=`(WCOD+)?`.replace(`WCOD`,Ba),Ua=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,za),Wa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,za),Ga=RegExp(`^`+Va+Ha+Ua+Wa+`$`),Ka=[`material`,`materials`,`bones`,`map`],qa=class{constructor(e,t,n){let r=n||Ja.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ja=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Ra,``)}static parseTrackName(e){let t=Ga.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ka.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ja.Composite=qa,Ja.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ja.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ja.prototype.GetterByBindingType=[Ja.prototype._getValue_direct,Ja.prototype._getValue_array,Ja.prototype._getValue_arrayElement,Ja.prototype._getValue_toArray],Ja.prototype.SetterByBindingTypeAndVersioning=[[Ja.prototype._setValue_direct,Ja.prototype._setValue_direct_setNeedsUpdate,Ja.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_array,Ja.prototype._setValue_array_setNeedsUpdate,Ja.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_arrayElement,Ja.prototype._setValue_arrayElement_setNeedsUpdate,Ja.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ja.prototype._setValue_fromArray,Ja.prototype._setValue_fromArray_setNeedsUpdate,Ja.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ya(e,t,n,r){let i=Xa(r);switch(n){case S:return e*t;case D:case ee:return e*t/i.components*i.byteLength;case O:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case A:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case M:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Xa(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Za(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Qa(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var $a={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
}`},G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},eo={basic:{uniforms:Pi([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:$a.meshbasic_vert,fragmentShader:$a.meshbasic_frag},lambert:{uniforms:Pi([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:$a.meshlambert_vert,fragmentShader:$a.meshlambert_frag},phong:{uniforms:Pi([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$a.meshphong_vert,fragmentShader:$a.meshphong_frag},standard:{uniforms:Pi([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$a.meshphysical_vert,fragmentShader:$a.meshphysical_frag},toon:{uniforms:Pi([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:$a.meshtoon_vert,fragmentShader:$a.meshtoon_frag},matcap:{uniforms:Pi([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:$a.meshmatcap_vert,fragmentShader:$a.meshmatcap_frag},points:{uniforms:Pi([G.points,G.fog]),vertexShader:$a.points_vert,fragmentShader:$a.points_frag},dashed:{uniforms:Pi([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$a.linedashed_vert,fragmentShader:$a.linedashed_frag},depth:{uniforms:Pi([G.common,G.displacementmap]),vertexShader:$a.depth_vert,fragmentShader:$a.depth_frag},normal:{uniforms:Pi([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:$a.meshnormal_vert,fragmentShader:$a.meshnormal_frag},sprite:{uniforms:Pi([G.sprite,G.fog]),vertexShader:$a.sprite_vert,fragmentShader:$a.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$a.background_vert,fragmentShader:$a.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:$a.backgroundCube_vert,fragmentShader:$a.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$a.cube_vert,fragmentShader:$a.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$a.equirect_vert,fragmentShader:$a.equirect_frag},distance:{uniforms:Pi([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$a.distance_vert,fragmentShader:$a.distance_frag},shadow:{uniforms:Pi([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:$a.shadow_vert,fragmentShader:$a.shadow_frag}};eo.physical={uniforms:Pi([eo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:$a.meshphysical_vert,fragmentShader:$a.meshphysical_frag};var to={r:0,b:0,g:0},no=new Lt,ro=new V;ro.set(-1,0,0,0,1,0,0,0,1);function io(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new W(new vi(1,1,1),new Vi({name:`BackgroundCubeMaterial`,uniforms:Ni(eo.backgroundCube.uniforms),vertexShader:eo.backgroundCube.vertexShader,fragmentShader:eo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(no.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ro),l.material.toneMapped=xt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new ki(2,2),new Vi({name:`BackgroundMaterial`,uniforms:Ni(eo.background.uniforms),vertexShader:eo.background.vertexShader,fragmentShader:eo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(to,Li(e)),n.buffers.color.setClear(to.r,to.g,to.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ao(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function oo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function so(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function co(e){let t=this,n=null,r=0,i=!1,a=!1,o=new vr,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lo=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vi(5,5,5),i=new Vi({name:`CubemapFromEquirect`,uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Na(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uo=256,fo=3,po=20,mo=256,ho=16,go=3,_o=new B,vo=new U,yo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Na(1,10,null),this._boxMesh=new W(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_o}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vo));let h=new Na(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=To(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(uo,ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?uo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bo(e,!1,!1),n=Math.log2(e)-fo;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=To()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=So(),this._integrationMaterial=Co());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ho);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-go)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bo(e,t,n){return new lo(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function xo(e,t,n){return new Vi({name:e,uniforms:t,vertexShader:$a.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function So(){return xo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mo}u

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
	`)}function Co(){return xo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ho}},`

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
	`)}function wo(){return xo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${po}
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
	`)}function To(){return xo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Eo(){return xo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Do(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new yo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new yo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Oo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ko(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?tr:er)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Ao(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function jo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Mo(e,t,n){let r=new WeakMap,i=new Mt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Ft(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function No(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Po={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fo(e,t,n,r,i,a){let o=new Pt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mr;u.setAttribute(`position`,new nr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nr([0,2,0,0,2,0],2));let d=new Hi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new W(u,d),p=new Oa(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Po[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Io=new jt,Lo=new hi(1,1),Ro=new gi(1),zo=new Ft,Bo=new It,Vo=new pi,Ho=[],Uo=[],Wo=new Float32Array(16),Go=new Float32Array(9),Ko=new Float32Array(4);function qo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ho[i];if(a===void 0&&(a=new Float32Array(i),Ho[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Jo(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Yo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xo(e,t){let n=Uo[t];n===void 0&&(n=new Int32Array(t),Uo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jo(n,t))return;e.uniform2fv(this.addr,t),Yo(n,t)}}function $o(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jo(n,t))return;e.uniform3fv(this.addr,t),Yo(n,t)}}function es(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jo(n,t))return;e.uniform4fv(this.addr,t),Yo(n,t)}}function ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jo(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yo(n,t)}else{if(Jo(n,r))return;Ko.set(r),e.uniformMatrix2fv(this.addr,!1,Ko),Yo(n,r)}}function ns(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jo(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yo(n,t)}else{if(Jo(n,r))return;Go.set(r),e.uniformMatrix3fv(this.addr,!1,Go),Yo(n,r)}}function rs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jo(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yo(n,t)}else{if(Jo(n,r))return;Wo.set(r),e.uniformMatrix4fv(this.addr,!1,Wo),Yo(n,r)}}function is(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function as(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jo(n,t))return;e.uniform2iv(this.addr,t),Yo(n,t)}}function os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jo(n,t))return;e.uniform3iv(this.addr,t),Yo(n,t)}}function ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jo(n,t))return;e.uniform4iv(this.addr,t),Yo(n,t)}}function cs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ls(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jo(n,t))return;e.uniform2uiv(this.addr,t),Yo(n,t)}}function us(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jo(n,t))return;e.uniform3uiv(this.addr,t),Yo(n,t)}}function ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jo(n,t))return;e.uniform4uiv(this.addr,t),Yo(n,t)}}function fs(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fs(Lo):Io,n.setTexture2D(t||a,i)}function ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bo,i)}function hs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fs(Ro):Vo,n.setTextureCube(t||a,i)}function gs(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zo,i)}function _s(e){switch(e){case 5126:return Zo;case 35664:return Qo;case 35665:return $o;case 35666:return es;case 35674:return ts;case 35675:return ns;case 35676:return rs;case 5124:case 35670:return is;case 35667:case 35671:return as;case 35668:case 35672:return os;case 35669:case 35673:return ss;case 5125:return cs;case 36294:return ls;case 36295:return us;case 36296:return ds;case 35678:case 36198:case 36298:case 36306:case 35682:return ps;case 35679:case 36299:case 36307:return ms;case 35680:case 36300:case 36308:case 36293:return hs;case 36289:case 36303:case 36311:case 36292:return gs}}function vs(e,t){e.uniform1fv(this.addr,t)}function ys(e,t){let n=qo(t,this.size,2);e.uniform2fv(this.addr,n)}function bs(e,t){let n=qo(t,this.size,3);e.uniform3fv(this.addr,n)}function xs(e,t){let n=qo(t,this.size,4);e.uniform4fv(this.addr,n)}function Ss(e,t){let n=qo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cs(e,t){let n=qo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ws(e,t){let n=qo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ts(e,t){e.uniform1iv(this.addr,t)}function Es(e,t){e.uniform2iv(this.addr,t)}function Ds(e,t){e.uniform3iv(this.addr,t)}function Os(e,t){e.uniform4iv(this.addr,t)}function ks(e,t){e.uniform1uiv(this.addr,t)}function As(e,t){e.uniform2uiv(this.addr,t)}function js(e,t){e.uniform3uiv(this.addr,t)}function Ms(e,t){e.uniform4uiv(this.addr,t)}function Ns(e,t,n){let r=this.cache,i=t.length,a=Xo(n,i);Jo(r,a)||(e.uniform1iv(this.addr,a),Yo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fs(Lo):Io;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ps(e,t,n){let r=this.cache,i=t.length,a=Xo(n,i);Jo(r,a)||(e.uniform1iv(this.addr,a),Yo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bo,a[e])}function Fs(e,t,n){let r=this.cache,i=t.length,a=Xo(n,i);Jo(r,a)||(e.uniform1iv(this.addr,a),Yo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fs(Ro):Vo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Is(e,t,n){let r=this.cache,i=t.length,a=Xo(n,i);Jo(r,a)||(e.uniform1iv(this.addr,a),Yo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zo,a[e])}function Ls(e){switch(e){case 5126:return vs;case 35664:return ys;case 35665:return bs;case 35666:return xs;case 35674:return Ss;case 35675:return Cs;case 35676:return ws;case 5124:case 35670:return Ts;case 35667:case 35671:return Es;case 35668:case 35672:return Ds;case 35669:case 35673:return Os;case 5125:return ks;case 36294:return As;case 36295:return js;case 36296:return Ms;case 35678:case 36198:case 36298:case 36306:case 35682:return Ns;case 35679:case 36299:case 36307:return Ps;case 35680:case 36300:case 36308:case 36293:return Fs;case 36289:case 36303:case 36311:case 36292:return Is}}var Rs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_s(t.type)}},zs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ls(t.type)}},Bs=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vs=/(\w+)(\])?(\[|\.)?/g;function Hs(e,t){e.seq.push(t),e.map[t.id]=t}function Us(e,t,n){let r=e.name,i=r.length;for(Vs.lastIndex=0;;){let a=Vs.exec(r),o=Vs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hs(n,l===void 0?new Rs(s,e,t):new zs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bs(s),Hs(n,e)),n=e}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Us(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gs(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ks=37297,qs=0;function Js(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ys=new V;function Xs(e){xt._getMatrix(Ys,xt.workingColorSpace,e);let t=`mat3( ${Ys.elements.map(e=>e.toFixed(4))} )`;switch(xt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zs(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Js(e.getShaderSource(t),r)}return i}function Qs(e,t){let n=Xs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $s={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ec(e,t){let n=$s[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var tc=new B;function nc(){return xt.getLuminanceCoefficients(tc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${tc.x.toFixed(4)}, ${tc.y.toFixed(4)}, ${tc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function rc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(oc).join(`
`)}function ic(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ac(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function oc(e){return e!==``}function sc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lc=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(e){return e.replace(lc,dc)}function dc(e,t){let n=$a[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uc(n)}var fc=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pc(e){return e.replace(fc,mc)}function mc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var gc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _c(e){return gc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vc={302:`ENVMAP_MODE_REFRACTION`};function yc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bc[e.combine]||`ENVMAP_BLENDING_NONE`}function Sc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_c(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yc(n),d=xc(n),f=rc(n),p=ic(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(oc).join(`
`),g.length>0&&(g+=`
`)):(h=[hc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(oc).join(`
`),g=[hc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:$a.tonemapping_pars_fragment,n.toneMapping===0?``:ec(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,$a.colorspace_pars_fragment,Qs(`linearToOutputTexel`,n.outputColorSpace),nc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(oc).join(`
`)),o=uc(o),o=sc(o,n),o=cc(o,n),s=uc(s),s=sc(s,n),s=cc(s,n),o=pc(o),s=pc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gs(i,i.VERTEX_SHADER,v),x=Gs(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zs(i,b,`vertex`),n=Zs(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ws(i,m),w=ac(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ks)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qs++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cc=0,wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tc(e),t.set(e,n)),n}},Tc=class{constructor(e){this.id=Cc++,this.code=e,this.usedTimes=0}};function Ec(e){return e===1030||e===37490||e===36285}function Dc(e,t,n,r,i,a){let o=new Jt,s=new wc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,ee,O;if(x){let e=eo[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,O=t.id}let k=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Ec(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&xt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&xt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=eo[t];n=Ri.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Sc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Oc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function kc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ac(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||kc),r.length>1&&r.sort(t||Ac),i.length>1&&i.sort(t||Ac)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Mc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new jc,e.set(t,[i])):n>=r.length?(i=new jc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Pc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fc=0;function Ic(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Lc(e){let t=new Nc,n=Pc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Lt,o=new Lt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ic);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Rc(e){let t=new Lc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Rc(e),t.set(n,[a])):r>=i.length?(a=new Rc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vc=`uniform sampler2D shadow_pass;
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
}`,Hc=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Uc=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wc=new Lt,Gc=new B,Kc=new B;function qc(e,t,n){let i=new Wr,a=new z,s=new z,c=new Mt,l=new Wi,u=new Gi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Bc,fragmentShader:Vc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new mr;y.setAttribute(`position`,new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Pt(a.x,a.y,{format:O,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new lo(a.x),p.map.depthTexture=new gi(a.x,m)):(p.map=new Pt(a.x,a.y),p.map.depthTexture=new hi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Gc),Kc.copy(e.position),Kc.add(Hc[t]),e.up.copy(Uc[t]),e.lookAt(Kc),e.updateMatrixWorld(),n.makeTranslation(-Gc.x,-Gc.y,-Gc.z),Wc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Wc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Pt(a.x,a.y,{format:O,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Jc(e,t){function n(){let t=!1,n=new Mt,r=null,i=new Mt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Mt().fromArray(ae),ce=new Mt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function xe(t){t!==O&&(ne&&e.lineWidth(t),O=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(k!==n||te!==r)&&(k=n,te=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+A-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+A-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function I(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,ee=null,O=null,k=null,te=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:I}}function Yc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function ee(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(e){l.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function A(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:xt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ue(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&oe(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&Ae(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,ie),re(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=xt.getPrimaries(xt.workingColorSpace),n=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=ee(t.image,!1,p.maxTextureSize);e=je(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=A(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=j(t,e);if(t.isDepthTexture)u=ne(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ya(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ya(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Me(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Me(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);O(t)&&t.mipmapsAutoUpdate===!0&&k(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=xt.getPrimaries(xt.workingColorSpace),o=t.colorSpace===``?null:xt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=ee(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=je(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=A(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=j(t,h);_e(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=ne(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Me(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}O(t)&&t.mipmapsAutoUpdate===!0&&k(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=A(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Oe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=A(i.internalFormat,a,o,i.normalized,i.colorSpace);ke(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Oe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Oe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=Oe(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)ke(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ae),re(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&ke(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=A(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Oe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);O(t)?k(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),O(r)&&k(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);O(t)?k(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(O(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(ke(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(De.length=0,De.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&De.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Xc(e,t){function n(n,r=``){let i,a=xt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qc=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _i(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vi({vertexShader:Zc,fragmentShader:Qc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},el=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new $c,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new z,O=null,k=null,te=new Ta;te.viewport=new Mt;let A=new Ta;A.viewport=new Mt;let ne=[te,A],j=new Pa,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new pn,C[e]=t),t.getHandSpace()};function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(ee.width,ee.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Pt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new hi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Pt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=A.near=te.near=t,j.far=A.far=te.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new Ta,o.layers.enable(n),o.viewport=new Mt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _i,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let N=new Za;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},tl=new Lt,nl=new V;nl.set(-1,0,0,0,1,0,0,0,1);function rl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Li(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function il(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var al=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ol=null;function sl(){return ol===null&&(ol=new Br(al,16,16,O,g),ol.name=`DFG_LUT`,ol.minFilter=o,ol.magFilter=o,ol.wrapS=t,ol.wrapT=t,ol.generateMipmaps=!1,ol.needsUpdate=!0),ol}var cl=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([te,k,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,A=null,ne=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=Be;let le=0,ue=0,N=null,de=-1,fe=null,pe=new Mt,me=new Mt,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Mt(0,0,ve,ye),we=new Mt(0,0,ve,ye),Te=!1,Ee=new Wr,De=new Kr,Oe=!1,ke=!1,Ae=new Lt,je=new B,Me=new Mt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot,st,ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,dt,!1),t.addEventListener(`webglcontextrestored`,ft,!1),t.addEventListener(`webglcontextcreationerror`,pt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}lt()}catch(e){throw t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),R(`WebGLRenderer: `+e.message),e}function lt(){Le=new Oo(P),Le.init(),ot=new Xc(P,Le),Re=new so(P,Le,e,ot),F=new Jc(P,Le),Re.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new jo(P),I=new Oc,Ve=new Yc(P,Le,F,I,Re,ot,ze),He=new Do(M),Ue=new Qa(P),st=new ao(P,Ue),We=new ko(P,Ue,ze,st),Ke=new No(P,We,Ue,st,ze),rt=new Mo(P,Re,Ve),$e=new co(I),qe=new Dc(M,He,Le,Re,st,$e),Je=new rl(M,I),Xe=new Mc,Qe=new zc(Le),nt=new io(M,He,F,Ke,x,s),tt=new qc(M,Ke,Re),ct=new il(P,ze,Re,F),it=new oo(P,Le,ze),at=new Ao(P,Le,ze),ze.programs=qe.programs,M.capabilities=Re,M.extensions=Le,M.properties=I,M.renderLists=Xe,M.shadowMap=tt,M.state=F,M.info=ze}S!==1009&&(re=new Fo(S,t.width,t.height,o,r,i));let ut=new el(M,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ut.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dt,!1),t.removeEventListener(`webglcontextrestored`,ft,!1),t.removeEventListener(`webglcontextcreationerror`,pt,!1),nt.dispose(),Xe.dispose(),Qe.dispose(),Ve.dispose(),I.dispose(),He.dispose(),Ke.dispose(),We.dispose(),st.dispose(),ct.dispose(),qe.dispose(),ut.dispose(),ut.removeEventListener(`sessionstart`,vt),ut.removeEventListener(`sessionend`,yt),bt.stop()};function dt(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),ie=!0}function ft(){Ze(`WebGLRenderer: Context Restored.`),ie=!1;let e=ze.autoReset,t=tt.enabled,n=tt.autoUpdate,r=tt.needsUpdate,i=tt.type;lt(),ze.autoReset=e,tt.enabled=t,tt.autoUpdate=n,tt.needsUpdate=r,tt.type=i}function pt(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function z(e){let t=e.target;t.removeEventListener(`dispose`,z),mt(t)}function mt(e){ht(e),I.remove(e)}function ht(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ue.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Oe===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ot(e,t,r),e.side=0,e.needsUpdate=!0,Ot(e,t,r),e.side=2):Ot(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),A=Qe.get(n),A.init(t),j.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights(),ae!==null&&ae.updateLights(A.state.lightsArray),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),Oe===!0&&$e.setGlobalState(this.clippingPlanes,t),ae!==null&&tt.render(A.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),A=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let V=null;function _t(e){V&&V(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new Za;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){V=e,ut.setAnimationLoop(e),e===null?bt.stop():bt.start()},ut.addEventListener(`sessionstart`,vt),ut.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ut.enabled===!0&&ut.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(t),t=ut.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),A=Qe.get(e,j.length),A.init(t),A.state.textureUnits=Ve.getTextureUnits(),j.push(A),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Ge,t.reversedDepth),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),O=Xe.get(e,ne.length),O.init(),ne.push(O),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,M.sortObjects)}St(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(A.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Pe&&nt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&$e.beginShadows();let i=A.state.shadowsArray;if(tt.render(i,e,t),Oe===!0&&$e.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wt(n,r,e,i[t]);Pe&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(O,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&nt.render(e),Ct(O,e,t)}N!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),st.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(A=j[j.length-1],Ve.setTextureUnits(A.state.textureUnits),Oe===!0&&$e.setGlobalState(M.clippingPlanes,A.state.camera)):A=null,ne.pop(),O=ne.length>0?ne[ne.length-1]:null,ae!==null&&ae.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),Oe===!0&&$e.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new Pt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&nt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),Oe===!0&&$e.setGlobalState(M.clippingPlanes,r),Tt(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Dt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ot(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,z),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=qe.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),jt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Dt(A.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function kt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ot(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ws.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=A.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;$e.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Dt(A.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?kt(r,t,i,s,h):Ot(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),ee=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&rt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=sl()),w){if(E.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Ft(ee,T),a&&r.fog===!0&&Je.refreshFogUniforms(ee,a),Je.refreshMaterialUniforms(ee,r,be,ye,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of A.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}Ws.upload(P,At(v),ee,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ws.upload(P,At(v),ee,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,S),ct.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Rt(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=Rt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=Rt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:I.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await et(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}},ll={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},ul=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},dl=new Oa(-1,1,1,-1,0,1),fl=new class extends mr{constructor(){super(),this.setAttribute(`position`,new nr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new nr([0,2,0,0,2,0],2))}},pl=class{constructor(e){this._mesh=new W(fl,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,dl)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ml=class extends ul{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vi?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ri.clone(e.uniforms),this.material=new Vi({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},hl=class extends ul{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gl=class extends ul{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_l=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new z);this._width=n.width,this._height=n.height,t=new Pt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ml(ll),this.copyPass.material.blending=0,this.timer=new Fa}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}hl!==void 0&&(r instanceof hl?n=!0:r instanceof gl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new z);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},vl=class extends ul{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new U}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},yl={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},bl=class e extends ul{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new z(256,256):new z(e.x,e.y),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Pt(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Pt(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Pt(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=yl;this.highPassUniforms=Ri.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vi({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ri.clone(ll.uniforms),this.blendMaterial=new Vi({uniforms:this.copyUniforms,vertexShader:ll.vertexShader,fragmentShader:ll.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new Er,this._fsQuad=new pl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new z(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Vi({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new z(.5,.5)},direction:{value:new z(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Vi({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};bl.BlurDirectionX=new z(1,0),bl.BlurDirectionY=new z(0,1);var xl={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Sl=class extends ul{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ri.clone(xl.uniforms),this.material=new Hi({name:xl.name,uniforms:this.uniforms,vertexShader:xl.vertexShader,fragmentShader:xl.fragmentShader}),this._fsQuad=new pl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},K=4.2;function Cl(e,t,n,r){let i=Array.from({length:t},()=>Array(e).fill(`.`)),a=(n,r,a,o,s=`#`)=>{for(let c=r;c<=o;c++)for(let r=n;r<=a;r++)r>=0&&r<e&&c>=0&&c<t&&(i[c][r]=s)};a(0,0,e-1,0),a(0,t-1,e-1,t-1),a(0,0,0,t-1),a(e-1,0,e-1,t-1);for(let[e,t,r,i]of n)a(e,t,r,i);for(let[n,a]of Object.entries(r))for(let[r,o]of a){if(r<0||r>=e||o<0||o>=t)throw Error(`marker ${n} out of bounds ${r},${o}`);if(i[o][r]===`#`)throw Error(`marker ${n} placed on wall at ${r},${o}`);if(i[o][r]!==`.`)throw Error(`marker ${n} overlaps ${i[o][r]} at ${r},${o}`);i[o][r]=n}return i.map(e=>e.join(``))}function wl(e,t,n,r){return{x:(e-(n-1)/2)*K,z:(t-(r-1)/2)*K}}var Tl={docks:{key:`docks`,label:`OSANAGI DOCKS`,sky:{top:263708,mid:1252190,horizon:8007574,bottom:461088,sunColor:0xff7fc4,sunGlow:0xff3f98,sunDir:[-.35,.28,-.89],sunSize:.075,cloudColor:3816852,cloudAmount:.62,stars:.9},fog:{color:1512268,near:46,far:150},ambient:{sky:8228095,ground:2364474,intensity:1.25},sun:{color:0xb4c8ff,intensity:2.3,dir:[-.35,.8,.45]},floor:{base:`#192550`,base2:`#121a40`,line:`#31488f`,accent:`#ff4f9a`,kind:`docks`},walls:{base:1977182,base2:1515850,dark:857138,trim:4547778,cap:2833794,hMin:5.5,hMax:9},neon:[3535615,0xff4f9a,0xffe066,9133311],crates:[0xff4f7b,3134438,0xffc247,8019199,4054167],windows:[3535615,0xff5ba8,0xffe27a,9206783],weather:{type:`rain`,count:280,color:9422847,speed:34,opacity:.38,wind:-3.5},music:{bpm:102,root:41.2,mode:[0,3,5,7,10],style:`neon`},enemyColor:0xff3d7f,enemyDark:1841722,skyline:921920,signs:[{text:`OSANAGI`,color:`#35f2ff`,bg:`#07102b`},{text:`PIER 9`,color:`#ff4f9a`,bg:`#180a2e`},{text:`KAIJU`,color:`#ffe066`,bg:`#1a1022`},{text:`夜露`,color:`#ff7ac8`,bg:`#120b2d`,vertical:!0},{text:`冷凍倉庫`,color:`#7af7ff`,bg:`#07162b`,vertical:!0},{text:`NOODLE 24H`,color:`#ffd166`,bg:`#22101f`}],cutscene:{accent:0xff4f9a,vehicle:`Kingfisher`}},rail:{key:`rail`,label:`KAGERŌ RAIL YARD`,sky:{top:1707576,mid:7152742,horizon:0xff8a4c,bottom:2757942,sunColor:0xffe6a0,sunGlow:0xff6a3d,sunDir:[.48,.17,-.86],sunSize:.12,cloudColor:0xd65b7c,cloudAmount:.68,stars:.2},fog:{color:9650284,near:42,far:148},ambient:{sky:0xffb08a,ground:3940176,intensity:1.25},sun:{color:0xffc78c,intensity:2.7,dir:[.45,.72,.35]},floor:{base:`#3b2849`,base2:`#2d1e3b`,line:`#75446a`,accent:`#ffb347`,kind:`rail`},walls:{base:3877466,base2:3023176,dark:1840181,trim:0xa34e70,cap:5585526,hMin:5,hMax:9},neon:[0xffb347,0xff5c7a,6222566,0xffe27a],crates:[0xff8a4c,5227481,0xf25f7a,0xffd166,0x9b6bff],windows:[0xffb347,0xff6a7a,6222566,0xffe27a],weather:{type:`embers`,count:110,color:0xffb066,speed:2.2,opacity:.7,wind:-1.2},music:{bpm:116,root:43.65,mode:[0,2,3,7,10],style:`chase`},enemyColor:0xff7a3d,enemyDark:2758448,skyline:3479103,signs:[{text:`KAGERŌ`,color:`#ffb347`,bg:`#240f22`},{text:`LINE 07`,color:`#5ef2e6`,bg:`#141a2b`},{text:`夜行列車`,color:`#ff6a7a`,bg:`#1d0c22`,vertical:!0},{text:`CARGO`,color:`#ffe27a`,bg:`#251425`},{text:`終点`,color:`#ffb347`,bg:`#160d22`,vertical:!0}],cutscene:{accent:0xffb347,vehicle:`Nightjar`}},spire:{key:`spire`,label:`ZAIBATSU SPIRE`,sky:{top:264218,mid:993098,horizon:2253943,bottom:330519,sunColor:0xfff0cc,sunGlow:8057087,sunDir:[.38,.52,-.82],sunSize:.072,cloudColor:3040898,cloudAmount:.42,stars:.92},fog:{color:994374,near:44,far:150},ambient:{sky:8969471,ground:2956083,intensity:1.22},sun:{color:0xc4e6ff,intensity:2.2,dir:[.35,.8,.45]},floor:{base:`#14293f`,base2:`#0e2034`,line:`#2c607c`,accent:`#f6c453`,kind:`spire`},walls:{base:1783889,base2:1321793,dark:662316,trim:0xf0b44a,cap:2642283,hMin:6,hMax:11},neon:[0xffcf5c,0xff4d6d,4059903,0xff8f3f],crates:[0xf0b44a,3134438,0xff4d6d,5888396,0x9a7bff],windows:[0xffcf5c,4059903,0xff5b6e,0x9fe8ff],weather:{type:`petals`,count:80,color:0x9fe8ff,speed:1.6,opacity:.55,wind:1.2},music:{bpm:110,root:46.25,mode:[0,3,5,7,10],style:`stealth`},enemyColor:0xff4d6d,enemyDark:1319731,skyline:662579,signs:[{text:`ZAIBATSU`,color:`#ffcf5c`,bg:`#0a1626`},{text:`SKY GARDEN`,color:`#3df2ff`,bg:`#0b1a2c`},{text:`天`,color:`#ffcf5c`,bg:`#140f22`,vertical:!0},{text:`LEVEL 88`,color:`#ff5b6e`,bg:`#10131f`},{text:`未来`,color:`#3df2ff`,bg:`#0a1424`,vertical:!0}],cutscene:{accent:4059903,vehicle:`Kestrel VTOL`}},bazaar:{key:`bazaar`,label:`NEON BAZAAR`,sky:{top:459546,mid:2624336,horizon:0x992264,bottom:984352,sunColor:0xff6ad5,sunGlow:8011263,sunDir:[-.18,.34,-.92],sunSize:.075,cloudColor:5906560,cloudAmount:.7,stars:.55},fog:{color:2821964,near:35,far:130},ambient:{sky:0xc27bff,ground:1838646,intensity:1.28},sun:{color:0xcaa2ff,intensity:2,dir:[-.3,.8,.4]},floor:{base:`#26153f`,base2:`#1c0e32`,line:`#5d318c`,accent:`#3df2ff`,kind:`bazaar`},walls:{base:2955084,base2:2297917,dark:1247274,trim:7614590,cap:4333926,hMin:5.5,hMax:9.5},neon:[0xff3d9a,4059903,0xffd447,0xff7a3d,9174890],crates:[0xff3d7a,2410969,0xffbe3d,8346879,5888396],windows:[0xff3d9a,4059903,0xffd447,9174890],weather:{type:`rain`,count:520,color:0xc59bff,speed:42,opacity:.5,wind:-2.2},music:{bpm:122,root:38.89,mode:[0,1,5,7,10],style:`bazaar`},enemyColor:0xff3d9a,enemyDark:2167087,skyline:1706552,signs:[{text:`NEON BAZAAR`,color:`#ff3d9a`,bg:`#160a26`},{text:`ラーメン`,color:`#ffd447`,bg:`#260d18`,vertical:!0},{text:`24H`,color:`#3df2ff`,bg:`#0b1226`},{text:`薬`,color:`#8bff6a`,bg:`#0c1c19`,vertical:!0},{text:`GEKKO`,color:`#ff7a3d`,bg:`#1d0d19`},{text:`電気街`,color:`#3df2ff`,bg:`#120b2c`,vertical:!0}],cutscene:{accent:4059903,vehicle:`Gekko Hydrofoil`}},heaven:{key:`heaven`,label:`HEAVEN'S GATE`,sky:{top:2298440,mid:9186403,horizon:0xff9a5c,bottom:3807790,sunColor:0xfff3bc,sunGlow:0xff7a3d,sunDir:[-.02,.15,-.98],sunSize:.14,cloudColor:0xff7d8c,cloudAmount:.6,stars:.18},fog:{color:0xa34e70,near:48,far:165},ambient:{sky:0xffc39a,ground:4858694,intensity:1.3},sun:{color:0xffd49a,intensity:2.8,dir:[.18,.78,.42]},floor:{base:`#e6d2cc`,base2:`#d8c0be`,line:`#bf8f96`,accent:`#d92f48`,kind:`heaven`},walls:{base:4005961,base2:2954809,dark:1707045,trim:0xffc65c,cap:6040664,hMin:6,hMax:10},neon:[0xffd166,0xff5c6c,8058879,0xff9e4a],crates:[0xffc65c,0xff5c6c,0xf2d6a2,8058879,0xb07bff],windows:[0xffd166,0xff5c6c,8058879,0xffb27a],weather:{type:`petals`,count:170,color:0xffb7c8,speed:2.4,opacity:.8,wind:-1.8},music:{bpm:128,root:36.71,mode:[0,2,3,7,8],style:`finale`},enemyColor:0xff465c,enemyDark:2889263,skyline:4004422,signs:[{text:`HEAVEN'S GATE`,color:`#ffd166`,bg:`#1c0c22`},{text:`昇天`,color:`#ff5c6c`,bg:`#1a0b1f`,vertical:!0},{text:`ORBITAL LIFT 01`,color:`#7af7ff`,bg:`#15122a`},{text:`天の門`,color:`#ffd166`,bg:`#190c20`,vertical:!0},{text:`EXTRACTION`,color:`#ff9e4a`,bg:`#1d1017`}],cutscene:{accent:0xffd166,vehicle:`Aurora`}}},El=[[6,1,7,6],[11,2,13,5],[15,7,17,10],[2,9,4,11],[8,11,10,13],[18,12,21,15],[3,16,4,18],[12,16,15,18],[19,4,21,5]],Dl={P:[[2,19]],X:[[20,2]],a:[[5,8],[10,7],[12,9],[9,15],[16,12],[6,15],[21,10],[16,17],[9,2]],h:[[14,13]],d:[[11,10],[18,8]],1:[[6,8]],"+":[[10,19],[16,3],[1,12]],A:[[5,12]],m:[[16,2],[22,10],[5,6]],M:[[22,16]],B:[[8,9],[14,11],[11,17],[17,15]],C:[[6,14],[12,8],[19,9],[1,14],[21,17],[8,4]],p:[[12,10]],n:[[17,1]]},Ol=[[5,2,6,9],[10,3,11,8],[16,2,18,4],[21,5,22,10],[1,9,3,10],[8,11,11,13],[14,12,17,14],[19,15,21,16],[3,14,5,17],[11,17,13,19],[22,16,23,18],[1,3,2,4]],kl={P:[[2,19]],X:[[13,2]],a:[[8,5],[13,6],[15,9],[20,8],[7,15],[12,15],[20,12],[4,11],[16,18],[23,12],[9,20]],h:[[16,8],[13,20]],d:[[12,10],[19,6],[8,19]],1:[[4,12]],2:[[8,14]],"+":[[1,12],[15,16],[6,19],[22,4]],A:[[9,16]],m:[[14,6],[18,9],[8,16],[17,20],[22,13]],M:[[23,20]],B:[[7,10],[13,9],[15,15],[6,13],[20,14],[10,15]],C:[[7,7],[14,3],[19,8],[7,18],[16,16],[20,18],[2,6],[12,11]],p:[[13,11],[9,9]],n:[[12,1],[14,1]]},Al=[[1,2,3,5],[6,1,8,3],[15,1,17,3],[21,2,23,5],[4,7,6,10],[18,7,20,10],[10,8,14,9],[1,13,3,15],[21,13,23,15],[8,14,9,17],[15,14,16,17],[11,14,13,14],[5,18,7,19],[17,18,19,19]],jl={P:[[12,19]],X:[[12,2]],a:[[8,5],[16,5],[2,10],[22,10],[7,12],[17,12],[10,12],[14,12],[4,16],[10,16],[14,16],[20,16]],h:[[12,6],[6,16],[18,16]],d:[[5,4],[19,4],[12,10],[13,15],[3,12],[21,12]],1:[[10,19]],2:[[14,19]],3:[[12,11]],"+":[[11,17],[4,6],[20,6],[4,17],[20,17],[12,20]],A:[[3,17],[21,17]],m:[[7,4],[17,4],[2,8],[22,8],[10,11],[14,11],[12,13]],M:[[12,3]],B:[[9,6],[15,6],[5,11],[19,11],[10,15],[14,15],[8,10],[16,10]],C:[[4,4],[20,4],[7,9],[17,9],[6,13],[18,13],[11,16],[13,16]],p:[[4,12],[8,8],[16,8],[20,12],[12,5],[12,16]],n:[[11,1],[13,1]]},Ml=[[4,1,5,5],[8,2,10,3],[13,1,14,5],[18,2,20,4],[22,5,23,7],[1,8,3,10],[6,7,8,10],[11,8,12,10],[15,8,17,11],[20,9,22,10],[4,12,6,13],[9,12,10,15],[13,13,15,14],[18,12,19,13],[22,14,23,15],[1,15,2,18],[5,16,7,19],[10,18,12,19],[15,16,17,18],[20,16,21,17]],Nl={P:[[2,2]],X:[[21,19]],a:[[7,5],[12,4],[16,5],[21,8],[5,11],[14,6],[18,6],[3,13],[8,14],[19,14],[19,11],[2,20],[8,20],[14,16],[19,18]],h:[[16,12],[11,16],[20,20]],d:[[9,6],[19,7],[4,9],[13,11],[18,15],[7,14],[11,20]],1:[[7,6]],2:[[14,18]],3:[[15,15]],"+":[[9,4],[1,13],[6,15],[12,16],[16,20],[22,11]],A:[[3,6],[21,12],[4,20]],m:[[12,6],[18,8],[4,11],[11,13],[12,17],[3,16],[10,16],[14,19],[20,13]],M:[[23,19]],B:[[9,8],[14,7],[13,8],[19,10],[5,14],[11,14],[16,14],[8,17],[13,17],[17,19]],C:[[6,4],[11,5],[17,4],[2,12],[8,12],[14,10],[20,12],[4,16],[10,17],[16,19],[19,15]],p:[[5,8],[14,8],[18,9],[8,15],[15,12],[20,18]],n:[[3,2],[12,1],[17,2],[21,15]]},Pl=[[1,10,8,11],[16,10,23,11],[3,13,5,15],[19,13,21,15],[8,15,10,16],[14,15,16,17],[1,18,2,20],[22,18,23,20],[6,18,7,20],[17,18,18,20]],Fl={P:[[12,20]],X:[[12,2]],a:[[11,18],[14,18],[6,13],[18,13],[4,17],[20,17],[9,14],[16,14],[8,13],[17,12]],h:[[10,12],[15,12],[4,16],[20,19]],d:[[9,17],[17,16],[7,14],[18,16],[13,13]],1:[[10,19]],2:[[14,19]],3:[[11,13]],"+":[[9,19],[15,19],[3,12],[21,12],[6,17],[18,17],[12,16]],A:[[4,12],[20,12],[12,18]],m:[[11,17],[13,17],[7,13],[23,13],[5,18],[19,18],[12,14]],M:[[12,12]],B:[[6,4],[18,4],[4,6],[20,6],[10,8],[14,8],[7,17],[17,17]],C:[[9,4],[15,4],[7,7],[17,7],[5,8],[19,8],[11,15],[14,14],[12,9]],p:[[5,4],[19,4],[2,7],[22,7],[12,6],[5,19],[19,19],[2,13],[22,13]],n:[[4,1],[20,1],[11,1],[13,1]]},Il=25,Ll=22,Rl=(e,t)=>Cl(Il,Ll,e,t),zl=[{id:`m1`,num:1,title:`COLD OPEN`,jp:`冷たい幕開け`,location:`OSANAGI DOCKS · PIER 9`,clock:`00:42`,theme:Tl.docks,width:Il,height:Ll,grid:Rl(El,Dl),startWeapons:[`pistol`],objective:`Reach the extraction pad at Pier 9`,extractPrompt:`Call Kingfisher`,briefing:`Osanagi Docks, 00:42. You're Rook — a deniable asset for the Nightjar outfit. The black box from Zaibatsu's ghost lab is in your jacket, the job is done, and all you have to do is walk to the chopper. What could possibly go wrong?`,intro:[{s:`MIRA`,t:`Rook, I've got you on the pier. Kingfisher is inbound. Try not to start a war before it lands.`},{s:`ROOK`,t:`No promises.`}],triggers:[{at:[4,15],r:3.2,lines:[{s:`MIRA`,t:`Kurogane patrols all over the yard. Keep moving north-east. I will flag their heat signatures.`}]},{at:[7,9],r:2.8,lines:[{s:`ROOK`,t:`Kitsune-9 has friends. Picking up a rifle.`}]},{at:[12,12],r:3.2,lines:[{s:`MIRA`,t:`Black box is still reading clean. Whatever's on it, Zaibatsu wants it back bad.`}]},{at:[16,6],r:3.4,lines:[{s:`MIRA`,t:`LZ ahead. Kingfisher, you are clear to— wait. What is that?`}]}],extraction:{type:`chopper`,zoneText:`EXTRACTION // PIER 9`,duration:13.6,lines:[{t:.3,dur:2.4,s:`MIRA`,text:`Kingfisher on final approach. Pop smoke, Rook.`},{t:2.5,dur:2,s:`ROOK`,text:`I see the rotors. Bring her down.`},{t:4.6,dur:1.8,s:`MIRA`,text:`MISSILE! KINGFISHER, BREAK—!`},{t:6.7,dur:2,s:`ROOK`,text:`...They knew our LZ.`},{t:8.8,dur:3.2,s:`MIRA`,text:`They knew our LZ. Get off the pier. I'm rerouting you to Kagerō Rail Yard — there's a maglev that can get you out of the city.`},{t:12,dur:1.5,s:`ROOK`,text:`Copy. I'm moving.`}]},results:{stamp:`EXTRACTION FAILED`,headline:`KINGFISHER DOWN`,code:`LZ-01 / PIER 9 · COMPROMISED`,text:`A gunship missile out of nowhere. Your ride home is a burning hole on Pier 9 — and someone sold your coordinates. Mira has another way out: an armored maglev waiting at Kagerō Rail Yard.`,nextLabel:`REROUTE → KAGERŌ RAIL YARD`}},{id:`m2`,num:2,title:`DEAD LINE`,jp:`死線`,location:`KAGERŌ RAIL YARD · PLATFORM 7`,clock:`02:17`,theme:Tl.rail,width:Il,height:Ll,grid:Rl(Ol,kl),startWeapons:[`pistol`,`rifle`],objective:`Reach Platform 7 and board the maglev`,extractPrompt:`Board the maglev`,briefing:`Kagerō Rail Yard. Mira has talked an armored maglev into making an unscheduled stop. All you have to do is cross a yard full of Zaibatsu contractors, board the train, and watch the city shrink behind you. Simple.`,intro:[{s:`MIRA`,t:`Train's holding at Platform 7, north side. You've got six minutes before Kurogane locks this yard down.`},{s:`ROOK`,t:`Then I'll take the express.`}],triggers:[{at:[4,13],r:3,lines:[{s:`ROOK`,t:`Shotgun. Now we are talking.`}]},{at:[9,14],r:3,lines:[{s:`MIRA`,t:`Kurogane breachers ahead. Big armor, short temper. Aim for the visor.`}]},{at:[12,7],r:3.2,lines:[{s:`MIRA`,t:`Platform 7 is just north of you. Nightjar is already rolling in.`}]},{at:[14,4],r:2.8,lines:[{s:`ROOK`,t:`I hear it. Don't let it leave without me.`}]}],extraction:{type:`train`,zoneText:`EXTRACTION // PLATFORM 7`,duration:13,lines:[{t:.5,dur:2.3,s:`MIRA`,text:`There she is. Armored maglev, 'Nightjar'. Get aboard!`},{t:3,dur:1.5,s:`ROOK`,text:`Moving.`},{t:4.8,dur:2.6,s:`VANTA`,text:`Nothing personal, Rook. The bounty on that box is worth more than your ride.`},{t:7.6,dur:3.2,s:`MIRA`,text:`Rail's blown! I'm sorry — I'm pulling you a new exit. Zaibatsu Spire, rooftop pad. Corporate VTOL, no questions.`},{t:11,dur:1.8,s:`ROOK`,text:`This is getting embarrassing.`}]},results:{stamp:`EXTRACTION FAILED`,headline:`DERAILED`,code:`LZ-02 / PLATFORM 7 · COMPROMISED`,text:`A masked contractor called Vanta turned Platform 7 into a war zone and put the maglev on its side. The black box is still in your jacket. Zaibatsu Spire has a rooftop pad and a VTOL with your name on it — if you can climb that high.`,nextLabel:`REROUTE → ZAIBATSU SPIRE`}},{id:`m3`,num:3,title:`GLASSHOUSE`,jp:`硝子の塔`,location:`ZAIBATSU SPIRE · SKY GARDEN`,clock:`03:05`,theme:Tl.spire,width:Il,height:Ll,grid:Rl(Al,jl),startWeapons:[`pistol`,`rifle`,`shotgun`],objective:`Reach the rooftop pad and board the VTOL`,extractPrompt:`Board the VTOL`,briefing:`The Zaibatsu Spire: eighty-eight floors of glass, money and very well-paid security. The rooftop is a sky garden, the VTOL is waiting, and the altitude is the least of your problems.`,intro:[{s:`MIRA`,t:`Rooftop pad is dead ahead. Zaibatsu's private VTOL is already spinning up.`},{s:`ROOK`,t:`Tell them to keep the engine warm.`}],triggers:[{at:[12,17],r:3,lines:[{s:`MIRA`,t:`Wasp drones in the garden. They sting. Shoot first.`}]},{at:[12,12],r:3.2,lines:[{s:`ROOK`,t:`Rail rifle. This should punch through anything.`}]},{at:[12,7],r:3.2,lines:[{s:`MIRA`,t:`Two breachers holding the central walkway. Use the pillars.`}]},{at:[12,5],r:2.6,lines:[{s:`MIRA`,t:`Pad is just past the arch. I have eyes on the VTOL.`}]}],extraction:{type:`vtol`,zoneText:`EXTRACTION // ROOFTOP PAD`,duration:12.6,lines:[{t:.4,dur:2.4,s:`MIRA`,text:`VTOL in sight. Pilot says he's got one seat with your name on it.`},{t:3,dur:1.4,s:`ROOK`,text:`Coming up.`},{t:5.5,dur:1.6,s:`ROOK`,text:`Sniper! Did you get that?!`},{t:7.2,dur:3.3,s:`MIRA`,text:`No... and that shot came from inside our own network. Rook, there's a fixer in the Neon Bazaar. He owes me a favor.`},{t:10.7,dur:1.6,s:`ROOK`,text:`Favors. Great.`}]},results:{stamp:`EXTRACTION FAILED`,headline:`DOWNWASH`,code:`LZ-03 / ROOFTOP PAD · COMPROMISED`,text:`One sniper round through the cockpit, and your VTOL is a very expensive bonfire on the roof. That shot was too clean for a Kurogane grunt. Mira swears she has a fixer in the Neon Bazaar with a boat and a way out.`,nextLabel:`REROUTE → NEON BAZAAR`}},{id:`m4`,num:4,title:`UNDERTOW`,jp:`底流`,location:`NEON BAZAAR · LOCK 13`,clock:`04:48`,theme:Tl.bazaar,width:Il,height:Ll,grid:Rl(Ml,Nl),startWeapons:[`pistol`,`rifle`,`shotgun`,`rail`],objective:`Reach Lock 13 in the canal district`,extractPrompt:`Signal Gekko's boat`,briefing:`The Neon Bazaar never sleeps. Rain, noodles, counterfeit cyberware and — somewhere under the lanterns — a fixer named Gekko with a hydrofoil and a way out of the city. Keep the black box dry.`,intro:[{s:`MIRA`,t:`Gekko's boat is waiting at Lock 13, south-east end of the market. He's a crook, but he's a crook who owes me.`},{s:`ROOK`,t:`You keep strange friends, Mira.`}],triggers:[{at:[5,6],r:3,lines:[{s:`MIRA`,t:`Market district is crawling with Kurogane. Watch the lanterns — they mark the choke points.`}]},{at:[12,7],r:3.2,lines:[{s:`MIRA`,t:`You are halfway. Gekko says the lock gates are opening on his signal.`}]},{at:[14,12],r:3,lines:[{s:`ROOK`,t:`Why do I feel like I am walking into a trap?`}]},{at:[18,16],r:3,lines:[{s:`MIRA`,t:`Because you are paranoid. Now hurry — the rain is getting into my equipment.`}]}],extraction:{type:`boat`,zoneText:`EXTRACTION // LOCK 13`,duration:15.6,lines:[{t:.4,dur:2.6,s:`GEKKO`,text:`There he is! The famous Rook. Get aboard, get aboard — before I change my mind about the price.`},{t:3.3,dur:1.7,s:`ROOK`,text:`Pleasure's all mine.`},{t:5.2,dur:2,s:`GEKKO`,text:`Ah. That would be the other buyer.`},{t:7.8,dur:2.3,s:`MIRA`,text:`Hello, Rook. You've been very persistent.`},{t:10.2,dur:3,s:`MIRA`,text:`Mira's not home right now. I've been three steps ahead since the docks. You're carrying my property.`},{t:13.2,dur:2.2,s:`ROOK`,text:`Then come take it. I'll be at Heaven's Gate.`}]},results:{stamp:`EXTRACTION FAILED`,headline:`SUNK COST`,code:`LZ-04 / LOCK 13 · COMPROMISED`,text:`The hydrofoil goes up, Lock 13 floods the wrong way, and the voice on your comms isn't Mira anymore. Someone has been selling your extraction points all night. They want the black box at Heaven's Gate by dawn. Fine. You've got a delivery to make — and this time you're choosing the exit.`,nextLabel:`REROUTE → HEAVEN'S GATE`}},{id:`m5`,num:5,title:`HEAVEN'S GATE`,jp:`天の門`,location:`HEAVEN'S GATE · ORBITAL LIFT`,clock:`05:52`,theme:Tl.heaven,width:Il,height:Ll,grid:Rl(Pl,Fl),startWeapons:[`pistol`,`rifle`,`shotgun`,`rail`],objective:`Reach the extraction pad at the top of Heaven's Gate`,extractPrompt:`Signal the dropship`,briefing:`Dawn. The orbital lift at Heaven's Gate. The voice that used to be Mira promised you a real extraction this time. You've heard that before. Bring plenty of ammunition.`,intro:[{s:`MIRA`,t:`Welcome to Heaven's Gate, Rook. Your dropship is on final approach. Do try to survive the landing.`},{s:`ROOK`,t:`I've had worse customer service.`}],triggers:[{at:[12,17],r:3,lines:[{s:`ROOK`,t:`Breachers on the stairwell. They brought the whole payroll.`}]},{at:[12,12],r:3,lines:[{s:`MIRA`,t:`You are almost at the gate. The dropship is descending.`}]},{at:[12,8],r:3,lines:[{s:`ROOK`,t:`No more running. Let us finish this.`}]}],extraction:{type:`boss`,zoneText:`EXTRACTION // HEAVEN’S GATE`,duration:11.4,lines:[{t:.5,dur:2.2,s:`MIRA`,text:`Dropship on approach. See? I can still keep a promise.`},{t:3.2,dur:2.2,s:`WARDEN`,text:`I am WARDEN. I'm told you're hard to kill.`},{t:5.5,dur:1.8,s:`ROOK`,text:`You could've just left the ramp down.`},{t:7.3,dur:2,s:`MIRA`,text:`Kill him, WARDEN. And do bring the box back in one piece.`},{t:9.3,dur:1.8,s:`ROOK`,text:`Nothing personal.`}]},boss:{name:`WARDEN`,title:`ZAIBATSU HEAVY ASSET // "THE GATEKEEPER"`,spawn:[12,4],supplies:[{threshold:.82,type:`ammo`,at:[7,5]},{threshold:.82,type:`ammo`,at:[17,5]},{threshold:.58,type:`med`,at:[12,8]},{threshold:.58,type:`ammo`,at:[9,3]},{threshold:.32,type:`armor`,at:[5,7]},{threshold:.32,type:`ammo`,at:[19,7]},{threshold:.32,type:`med`,at:[15,8]}],barks:[{h:.8,s:`WARDEN`,text:`You're only delaying the invoice.`},{h:.56,s:`WARDEN`,text:`Reinforcements. Crush him.`},{h:.3,s:`WARDEN`,text:`ENOUGH!`}]},extractionEnd:{duration:10.4,lines:[{t:.8,dur:2.3,s:`MIRA`,text:`No — no, no, no! Rook, listen, the contract — the money — we can renegotiate!`},{t:3.3,dur:2,s:`ROOK`,text:`Keep the money, Mira. I'm keeping the box.`},{t:5.6,dur:2.1,s:`ROOK`,text:`Extraction's changed. I'm taking myself out.`},{t:7.8,dur:1.8,s:`MIRA`,text:`...Rook? ROOK!`}]},results:{stamp:`EXTRACTION COMPLETE`,headline:`OUT.`,code:`LZ-05 / HEAVEN’S GATE · SELF-EXTRACTED`,text:`The Aurora climbs through the sunrise with a stolen dossier, a dead mercenary's dropship and no handler on the line. The black box holds every name Mira ever sold — starting with yours. Somewhere below, a tower burns. You don't look back.`,ending:!0}}],Bl={pos:[9.5,10.5,37],look:[-.5,3.6,-24]},Vl=null;function Hl(){if(Vl)return Vl;let e=[64,140,212,255],t=new Uint8Array(e.length*4);return e.forEach((e,n)=>{t[n*4]=e,t[n*4+1]=e,t[n*4+2]=e,t[n*4+3]=255}),Vl=new Br(t,e.length,1,w),Vl.minFilter=r,Vl.magFilter=r,Vl.generateMipmaps=!1,Vl.needsUpdate=!0,Vl}function q(e,t={}){return new Ui({color:e,gradientMap:Hl(),emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??0})}function J(e,t={}){return new Er({color:e,transparent:!!t.transparent,opacity:t.opacity??1,side:t.side??0,blending:t.additive?2:1,depthWrite:t.depthWrite??!0,fog:t.fog??!0,toneMapped:t.toneMapped??!0})}var Ul=new Er({color:591123,side:1,fog:!1});function Y(e,t,n,r,i={}){let a=new H,o=new W(new vi(e,t,n),r);o.castShadow=i.shadow??!0,a.add(o);let s=i.outline??.045;if(s>0){let r=new vi(e+s*2,t+s*2,n+s*2);a.add(new W(r,Ul))}return i.pos&&a.position.set(...i.pos),i.rot&&a.rotation.set(...i.rot),a}function X(e,t,n,r,i={}){let a=new H,o=i.seg??10,s=new W(new bi(e,t,n,o),r);s.castShadow=i.shadow??!0,a.add(s);let c=i.outline??.045;if(c>0){let r=new bi(e+c,t+c,n+c*2,o);a.add(new W(r,Ul))}return i.pos&&a.position.set(...i.pos),i.rot&&a.rotation.set(...i.rot),a}function Wl(e,t,n={}){let r=new H,i=n.seg??12,a=new W(new ji(e,i,Math.max(6,Math.round(i*.7))),t);a.castShadow=n.shadow??!0,r.add(a);let o=n.outline??.04;if(o>0){let t=new ji(e+o,i,Math.max(6,Math.round(i*.7)));r.add(new W(t,Ul))}return n.scale&&r.scale.set(...n.scale),n.pos&&r.position.set(...n.pos),n.rot&&r.rotation.set(...n.rot),r}function Gl(e,t,n,r={}){let i=new H,a=r.seg??8,o=new W(new xi(e,t,a),n);o.castShadow=r.shadow??!0,i.add(o);let s=r.outline??.04;if(s>0){let n=new xi(e+s,t+s*2,a);i.add(new W(n,Ul))}return r.pos&&i.position.set(...r.pos),r.rot&&i.rotation.set(...r.rot),i}function Kl(e,t,n,r={}){let i=new H,a=new W(new Mi(e,t,6,r.seg??18,r.arc??Math.PI*2),n);if(a.castShadow=r.shadow??!1,i.add(a),r.outline){let n=new Mi(e,t+r.outline,6,r.seg??18,r.arc??Math.PI*2);i.add(new W(n,Ul))}return r.pos&&i.position.set(...r.pos),r.rot&&i.rotation.set(...r.rot),i}var ql=(e,t,n)=>e+(t-e)*n,Z=(e,t,n)=>Math.max(t,Math.min(n,e)),Jl=(e,t,n)=>{let r=Z((n-e)/(t-e),0,1);return r*r*(3-2*r)},Yl=e=>1-(1-e)**3,Xl=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (340.0 / max(1.0, -mv.z));
    gl_Position = projectionMatrix * mv;
  }
`,Zl=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.34, d);
    gl_FragColor = vec4(vColor, vAlpha * edge);
  }
`,Ql=class{constructor(e,t=520){this.capacity=t,this.cursor=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.baseSize=new Float32Array(t),this.gravity=new Float32Array(t),this.drag=new Float32Array(t);for(let e=0;e<t;e++)this.pos[e*3+1]=-999,this.alpha[e]=0;let n=new mr;n.setAttribute(`position`,new $n(this.pos,3)),n.setAttribute(`aColor`,new $n(this.col,3)),n.setAttribute(`aSize`,new $n(this.size,1)),n.setAttribute(`aAlpha`,new $n(this.alpha,1));let r=new Vi({vertexShader:Xl,fragmentShader:Zl,transparent:!0,depthWrite:!1,blending:2});this.points=new di(n,r),this.points.frustumCulled=!1,this.points.renderOrder=6,e.add(this.points),this._c=new U}emit(e){let t=e.count??8,n=this._c.set(e.color??0xffffff),r=e.color2===void 0?null:new U(e.color2),i=e.pos,a=e.dir??null,o=e.spread??1,s=e.speedMin??.4,c=e.speedMax??e.speed??3;for(let l=0;l<t;l++){let t=this.cursor;this.cursor=(this.cursor+1)%this.capacity;let l=t*3;this.pos[l]=i.x+(e.jitter??.08)*(Math.random()-.5),this.pos[l+1]=i.y+(e.jitter??.08)*(Math.random()-.5)+(e.yOffset??0),this.pos[l+2]=i.z+(e.jitter??.08)*(Math.random()-.5);let u=(Math.random()-.5)*2,d=(Math.random()-.5)*2,f=(Math.random()-.5)*2,p=Math.hypot(u,d,f)||1;if(u/=p,d/=p,f/=p,a){u=a.x+u*o,d=a.y+d*o,f=a.z+f*o;let e=Math.hypot(u,d,f)||1;u/=e,d/=e,f/=e}let m=s+Math.random()*Math.max(.01,c-s);this.vel[l]=u*m,this.vel[l+1]=d*m+(e.up??0),this.vel[l+2]=f*m;let h=r||n,g=h.r,_=h.g,v=h.b;if(e.color2!==void 0){let t=Math.random(),n=this._c.set(e.color2);g+=(n.r-g)*t,_+=(n.g-_)*t,v+=(n.b-v)*t}if(e.vary){let t=1-e.vary*Math.random();g*=t,_*=t,v*=t}this.col[l]=g,this.col[l+1]=_,this.col[l+2]=v;let y=(e.life??.6)*(.6+Math.random()*.8);this.life[t]=y,this.maxLife[t]=y,this.baseSize[t]=(e.size??.16)*(.6+Math.random()*.9),this.size[t]=this.baseSize[t],this.alpha[t]=1,this.gravity[t]=e.gravity??0,this.drag[t]=e.drag??1.6}}update(e){let{pos:t,vel:n,life:r,maxLife:i,alpha:a,size:o,baseSize:s,gravity:c,drag:l,capacity:u}=this;for(let d=0;d<u;d++){if(r[d]<=0){a[d]!==0&&(a[d]=0);continue}r[d]-=e;let u=d*3;if(r[d]<=0){a[d]=0,t[u+1]=-999;continue}let f=Math.max(0,1-l[d]*e);n[u]*=f,n[u+1]=n[u+1]*f-c[d]*e,n[u+2]*=f,t[u]+=n[u]*e,t[u+1]+=n[u+1]*e,t[u+2]+=n[u+2]*e;let p=r[d]/i[d];a[d]=Math.min(1,p*1.6),o[d]=s[d]*(.4+.6*p)}let d=this.points.geometry;d.attributes.position.needsUpdate=!0,d.attributes.aColor.needsUpdate=!0,d.attributes.aSize.needsUpdate=!0,d.attributes.aAlpha.needsUpdate=!0}dispose(){this.points.geometry.dispose(),this.points.material.dispose(),this.points.parent?.remove(this.points)}},$l=class{constructor(e){this.scene=e,this.list=[],this.geo=new vi(1,1,1),this.geo.translate(0,0,.5)}spawn(e,t,n=0xffe27a,r=.035,i=.07){let a=new Er({color:n,transparent:!0,opacity:.95,blending:2,depthWrite:!1,fog:!1}),o=new W(this.geo,a);o.position.copy(e),o.lookAt(t),o.scale.set(r,r,Math.max(.1,e.distanceTo(t))),o.renderOrder=5,this.scene.add(o),this.list.push({mesh:o,mat:a,life:i,maxLife:i})}update(e){for(let t=this.list.length-1;t>=0;t--){let n=this.list[t];n.life-=e,n.life<=0?(this.scene.remove(n.mesh),n.mat.dispose(),this.list.splice(t,1)):n.mat.opacity=.95*(n.life/n.maxLife)}}clear(){for(let e of this.list)this.scene.remove(e.mesh),e.mat.dispose();this.list.length=0}},eu=class{constructor(e){this.scene=e,this.items=[],this.sphereGeo=new Oi(1,1),this.ringGeo=new Ai(.82,1,28),this.ringGeo.rotateX(-Math.PI/2)}explosion(e,t=1,n=0xffe27a,r=0xff5b3d){let i=new H;i.position.copy(e);let a=new Er({color:0xfff6cf,transparent:!0,opacity:1,fog:!1}),o=new W(this.sphereGeo,a);o.scale.setScalar(t*1.15),i.add(o);let s=new Er({color:r,transparent:!0,opacity:.95,fog:!1}),c=new W(this.sphereGeo,s);c.scale.setScalar(t*1.6),i.add(c);let l=new Er({color:n,transparent:!0,opacity:.9,side:2,depthWrite:!1,blending:2,fog:!1}),u=new W(this.ringGeo,l);u.position.y=-e.y+.12,u.scale.setScalar(t*1.5),i.add(u);let d=new Er({color:656918,side:1,transparent:!0,opacity:.85,fog:!1}),f=new W(this.sphereGeo,d);f.scale.setScalar(t*1.72),i.add(f);let p=new Da(n,40*t,12*t,2);p.position.y+=.5,i.add(p),this.scene.add(i),this.items.push({group:i,core:o,fire:c,shell:f,ring:u,coreMat:a,fireMat:s,shellMat:d,ringMat:l,light:p,t:0,life:.55,scale:t,kind:`explosion`})}ring(e,t=2,n=8058879,r=.5){let i=new Er({color:n,transparent:!0,opacity:.9,side:2,depthWrite:!1,blending:2,fog:!1}),a=new W(this.ringGeo,i);a.position.set(e.x,.06,e.z),a.scale.setScalar(.2),this.scene.add(a),this.items.push({mesh:a,mat:i,t:0,life:r,scale:t,kind:`ring`})}update(e){for(let t=this.items.length-1;t>=0;t--){let n=this.items[t];n.t+=e;let r=n.t/n.life;if(r>=1)this.scene.remove(n.group||n.mesh),n.kind===`explosion`?(n.coreMat.dispose(),n.fireMat.dispose(),n.shellMat.dispose(),n.ringMat.dispose()):n.mat.dispose(),this.items.splice(t,1);else if(n.kind===`explosion`){let e=1-(1-r)**3;n.core.scale.setScalar(n.scale*(.6+e*1.4)*(1-r*r)),n.fire.scale.setScalar(n.scale*(.8+e*2.6)),n.shell.scale.setScalar(n.scale*(.8+e*2.9)),n.ring.scale.setScalar(n.scale*(1.5+e*5.5)),n.coreMat.opacity=Math.max(0,1-r*2.4),n.fireMat.opacity=Math.max(0,.95*(1-r*1.25)),n.shellMat.opacity=Math.max(0,.85*(1-r)),n.ringMat.opacity=Math.max(0,.9*(1-r)),n.light.intensity=40*n.scale*Math.max(0,1-r*1.6)}else{let e=1-(1-r)**2;n.mesh.scale.setScalar(n.scale*(.2+e)),n.mat.opacity=.9*(1-r)}}}clear(){for(let e of this.items)this.scene.remove(e.group||e.mesh);this.items.length=0}};function tu(e,t={}){let n=!!t.vertical,r=[...e],i=n?96:110,a=document.createElement(`canvas`),o=a.getContext(`2d`),s=`900 ${i}px "Noto Sans JP", "Rajdhani", sans-serif`;o.font=s;let c,l;if(n)c=i+76,l=r.length*i*1.06+76;else{let e=0;for(let t of r)e+=o.measureText(t).width;c=Math.ceil(e+76+r.length*6),l=i+76}a.width=Math.ceil(c),a.height=Math.ceil(l);let u=o.createLinearGradient(0,0,a.width,a.height);u.addColorStop(0,t.bg||`#120b2d`),u.addColorStop(1,t.bg2||`#080617`),o.fillStyle=u,o.fillRect(0,0,a.width,a.height),o.strokeStyle=t.color||`#35f2ff`,o.lineWidth=8,o.globalAlpha=.9,o.strokeRect(6,6,a.width-12,a.height-12),o.globalAlpha=1,o.fillStyle=t.color||`#35f2ff`,o.globalAlpha=.22;for(let e=16;e<a.height-10;e+=14)o.fillRect(12,e,a.width-24,2);o.globalAlpha=1,o.font=s,o.textAlign=`center`,o.textBaseline=`middle`,o.shadowColor=t.color||`#35f2ff`,o.shadowBlur=26,o.fillStyle=`#ffffff`,o.fillText(e,-9999,-9999),o.fillStyle=t.color||`#35f2ff`,n?r.forEach((e,n)=>{let r=38+i*.54+n*i*1.06;o.fillText(e,a.width/2,r),o.shadowBlur=0,o.fillStyle=`#ffffff`,o.globalAlpha=.28,o.fillText(e,a.width/2,r),o.globalAlpha=1,o.fillStyle=t.color||`#35f2ff`,o.shadowBlur=22}):(o.fillText(e,a.width/2,a.height/2+i*.04),o.shadowBlur=0,o.fillStyle=`#ffffff`,o.globalAlpha=.25,o.fillText(e,a.width/2,a.height/2+i*.04),o.globalAlpha=1);let d=new mi(a);return d.colorSpace=Be,d.anisotropy=4,d.userData={aspect:a.width/a.height},d}function nu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new mr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=ru(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=ru(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function ru(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new $n(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function iu(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function au(t,n,r,i=4){let a=document.createElement(`canvas`);a.width=a.height=512;let o=a.getContext(`2d`),s=t.floor,c=iu(t.key.length*7919+31),l=[s.base,s.base2,s.base,s.base2];for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=t*256,r=e*256,i=e*2+t;if(o.save(),o.beginPath(),o.rect(n,r,256,256),o.clip(),o.fillStyle=l[i],o.fillRect(n,r,256,256),s.kind===`docks`){o.fillStyle=`rgba(255,255,255,0.035)`;for(let e=0;e<4;e++)o.fillRect(n+10,r+14+e*62,236,30);o.strokeStyle=s.line,o.globalAlpha=.5,o.lineWidth=2;for(let e=0;e<4;e++){let t=r+30+e*62;o.beginPath(),o.moveTo(n,t),o.lineTo(n+256,t),o.stroke()}o.globalAlpha=.7,o.fillStyle=s.line;for(let e=0;e<4;e++)for(let t=0;t<4;t++)o.beginPath(),o.arc(n+22+t*70,r+16+e*62,3.2,0,7),o.fill();if(o.globalAlpha=1,o.fillStyle=`rgba(10,14,46,0.55)`,o.beginPath(),o.ellipse(n+90+c()*110,r+80+c()*110,42,20,c()*1.2,0,7),o.fill(),o.strokeStyle=`rgba(140,190,255,0.35)`,o.lineWidth=2,o.stroke(),i%2==0){o.save(),o.translate(n+200,r+12),o.fillStyle=s.accent,o.globalAlpha=.75;for(let e=0;e<5;e++)o.beginPath(),o.moveTo(e*11,0),o.lineTo(e*11+6,0),o.lineTo(e*11-4,11),o.lineTo(e*11-10,11),o.fill();o.restore()}}else if(s.kind===`rail`){for(let e=0;e<240;e++){let e=n+c()*256,t=r+c()*256,i=1.5+c()*3.5;o.fillStyle=c()<.5?`rgba(255,200,170,0.10)`:`rgba(0,0,0,0.18)`,o.fillRect(e,t,i,i)}o.fillStyle=`rgba(20,10,28,0.55)`;for(let e=0;e<8;e++)o.fillRect(n+12,r+10+e*32,232,13);o.fillStyle=`rgba(255,190,130,0.25)`;for(let e of[78,178])o.fillRect(n+e,r,10,256),o.fillStyle=`rgba(10,8,18,0.55)`,o.fillRect(n+e-3,r,3,256),o.fillRect(n+e+10,r,3,256),o.fillStyle=`rgba(255,190,130,0.25)`;if(i===3){o.fillStyle=s.accent,o.globalAlpha=.65;for(let e=0;e<7;e++)o.beginPath(),o.moveTo(n+20+e*32,r+230),o.lineTo(n+38+e*32,r+230),o.lineTo(n+46+e*32,r+248),o.lineTo(n+28+e*32,r+248),o.fill();o.globalAlpha=1}}else if(s.kind===`spire`){o.strokeStyle=s.line,o.globalAlpha=.5,o.lineWidth=2;for(let e=0;e<8;e++)o.beginPath(),o.moveTo(n,r+32*e),o.lineTo(n+256,r+32*e),o.stroke(),o.beginPath(),o.moveTo(n+32*e,r),o.lineTo(n+32*e,r+256),o.stroke();o.globalAlpha=.25,o.fillStyle=`rgba(150,230,255,0.8)`,o.beginPath(),o.moveTo(n+40,r+200),o.lineTo(n+150,r+20),o.lineTo(n+190,r+20),o.lineTo(n+80,r+200),o.fill(),o.globalAlpha=1,o.strokeStyle=s.accent,o.lineWidth=4,o.globalAlpha=.72,o.strokeRect(n+32,r+32,192,192),o.globalAlpha=.5,o.lineWidth=2,o.strokeRect(n+48,r+48,160,160),o.globalAlpha=1}else if(s.kind===`bazaar`){for(let e=0;e<5;e++)for(let t=0;t<4;t++){let i=58+c()*10,a=46+c()*8,s=n+t*64+e%2*22+c()*6,l=r+8+e*50+c()*4;o.fillStyle=c()<.5?`rgba(90,50,140,0.28)`:`rgba(20,10,42,0.42)`,o.fillRect(s,l,i,a),o.strokeStyle=`rgba(10,5,25,0.6)`,o.lineWidth=2,o.strokeRect(s,l,i,a)}o.globalCompositeOperation=`lighter`;for(let e=0;e<3;e++){let t=n+40+c()*180,i=14+c()*26,a=o.createLinearGradient(t,r,t+i,r+256),s=e===0?`61,242,255`:e===1?`255,61,154`:`255,212,71`;a.addColorStop(0,`rgba(${s},0)`),a.addColorStop(.5,`rgba(${s},0.16)`),a.addColorStop(1,`rgba(${s},0)`),o.fillStyle=a,o.fillRect(t,r,i,256)}o.globalCompositeOperation=`source-over`}else{o.fillStyle=`rgba(255,255,255,0.22)`,o.fillRect(n+8,r+8,240,240),o.strokeStyle=s.line,o.lineWidth=3,o.globalAlpha=.6,o.strokeRect(n+8,r+8,240,240),o.globalAlpha=1,o.strokeStyle=s.accent,o.lineWidth=5,o.globalAlpha=.75,o.beginPath(),o.moveTo(n+46,r+128),o.lineTo(n+128,r+46),o.lineTo(n+256-46,r+128),o.lineTo(n+128,r+256-46),o.closePath(),o.stroke(),o.globalAlpha=.5,o.fillStyle=`rgba(217,47,72,0.35)`,o.beginPath(),o.arc(n+128,r+128,16,0,7),o.fill(),o.globalAlpha=1;for(let e=0;e<12;e++)o.fillStyle=c()<.5?`rgba(255,150,170,0.5)`:`rgba(255,210,170,0.55)`,o.beginPath(),o.ellipse(n+16+c()*224,r+16+c()*224,4,2,c()*3,0,7),o.fill()}o.restore()}o.strokeStyle=s.line,o.globalAlpha=.55,o.lineWidth=4;for(let e=0;e<=2;e++)o.beginPath(),o.moveTo(e*256,0),o.lineTo(e*256,512),o.stroke(),o.beginPath(),o.moveTo(0,e*256),o.lineTo(512,e*256),o.stroke();o.globalAlpha=1;let u=new mi(a);return u.colorSpace=Be,u.wrapS=u.wrapT=e,u.repeat.set(n/2,r/2),u.anisotropy=i,u}var ou=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,su=`
  precision highp float;
  varying vec3 vDir;
  uniform vec3 uTop, uMid, uHorizon, uBottom, uSunColor, uSunGlow, uCloudColor, uSunDir;
  uniform float uSunSize, uCloudAmount, uStars, uTime;
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float hash13(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + vec2(13.1, 7.7); a *= 0.5; }
    return s;
  }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(-0.02, 0.20, h));
    col = mix(col, uTop, smoothstep(0.14, 0.62, h));
    col = mix(col, uBottom, smoothstep(0.0, -0.25, h));
    // stars (hard cel dots)
    vec3 sp = floor(d * 300.0);
    float sh = hash13(sp);
    float star = step(0.9970, sh) * smoothstep(0.02, 0.28, h) * (1.0 - smoothstep(0.55, 0.85, h));
    col += vec3(0.85, 0.92, 1.0) * star * uStars * (0.55 + 0.45 * sin(uTime * 1.8 + sh * 120.0));
    // anime cloud banks: flat values with crisp highlights
    vec2 cuv = d.xz / (abs(d.y) + 0.24) * 0.85;
    cuv.x += uTime * 0.006;
    float n = fbm(cuv * 1.3 + vec2(3.2, 1.7));
    float band = smoothstep(0.0, 0.10, h) * (1.0 - smoothstep(0.42, 0.8, h));
    float thr = 0.70 - uCloudAmount * 0.24;
    float cloud = smoothstep(thr, thr + 0.055, n + (1.0 - abs(h - 0.2)) * 0.1) * band;
    float cloudHi = smoothstep(thr + 0.05, thr + 0.12, n) * band;
    col = mix(col, uCloudColor, cloud * 0.8);
    col = mix(col, uCloudColor * 1.3 + vec3(0.04, 0.03, 0.05), cloudHi * 0.35);
    // sun / moon disc + halo
    vec3 sd = normalize(uSunDir);
    float ang = acos(clamp(dot(d, sd), -1.0, 1.0));
    float halo = exp(-max(0.0, ang - uSunSize) * 6.5) * 0.55;
    col += uSunGlow * halo * (0.55 + 0.45 * (1.0 - cloud));
    float disc = 1.0 - smoothstep(uSunSize * 0.98, uSunSize * 1.02, ang);
    float ring = smoothstep(uSunSize * 1.25, uSunSize * 1.29, ang) * (1.0 - smoothstep(uSunSize * 1.32, uSunSize * 1.36, ang));
    col = mix(col, uSunColor, (disc + ring * 0.5) * (1.0 - cloud * 0.65));
    gl_FragColor = vec4(col, 1.0);
  }
`;function cu(e){let t=e.sky,n=new Vi({side:1,depthWrite:!1,fog:!1,vertexShader:ou,fragmentShader:su,uniforms:{uTop:{value:new U(t.top)},uMid:{value:new U(t.mid)},uHorizon:{value:new U(t.horizon)},uBottom:{value:new U(t.bottom)},uSunColor:{value:new U(t.sunColor)},uSunGlow:{value:new U(t.sunGlow)},uCloudColor:{value:new U(t.cloudColor)},uSunDir:{value:new B(...t.sunDir).normalize()},uSunSize:{value:t.sunSize},uCloudAmount:{value:t.cloudAmount},uStars:{value:t.stars},uTime:{value:0}}}),r=new W(new ji(380,32,20),n);return r.renderOrder=-10,r.frustumCulled=!1,{mesh:r,mat:n,update:e=>{n.uniforms.uTime.value=e}}}function lu(e,t,n){e[t]||(e[t]=[]),e[t].push(n)}function uu(e,t){let n=new H,r={},i=(e,t,n,i,a,o,s,c=0)=>{let l=new vi(t,n,i);c&&l.rotateY(c),l.translate(a,o,s),lu(r,e,l)},a=(e,t)=>{let n=new U(e);return n.multiplyScalar(t),n.getHex()};for(let n=0;n<34;n++){let r=n/34*Math.PI*2+t()*.12,o=64+t()*38,s=Math.cos(r)*o,c=Math.sin(r)*o,l=9+t()*12,u=9+t()*12,d=16+t()*34+(e.key===`bazaar`?-6:0),f=a(e.skyline,.72+t()*.5);i(f,l,d,u,s,d/2-.5,c,-r),t()<.45&&i(f,l*.45,d*.25,u*.45,s,d+d*.12-.5,c,-r),t()<.35&&i(a(e.skyline,.55),.7,8+t()*8,.7,s,d+5,c);let p=-Math.cos(r),m=-Math.sin(r),h=Math.max(1,Math.floor(l/4)),g=Math.floor(d/5.5);for(let n=0;n<g;n++)for(let o=0;o<h;o++){if(t()>.34)continue;let d=e.windows[Math.floor(t()*e.windows.length)],f=(o-(h-1)/2)*(l/h)*.85,g=-Math.sin(r),_=Math.cos(r),v=s+p*(l/2+.15)*.94+g*f,y=c+m*(u/2+.15)*.94+_*f;i(a(d,.62),1.6,1.25,.25,v,3+n*5.2,y,-r+Math.PI/2)}}if(e.key===`spire`){let e=793904,t=0xf0b44a,r=4059903;i(1321793,18,110,18,0,55,-96),i(e,12,30,12,0,125,-96),i(e,7,22,7,0,150,-96),i(t,3,20,3,0,170,-96);for(let e of[34,62,92,112])i(t,20,1.8,20,0,e,-96);for(let e=0;e<5;e++)i(r,15,.6,.7,0,22+e*15,-86.8);i(e,16,70,16,-34,35,-84),i(e,14,88,14,32,44,-90),i(r,2,50,.6,-34,40,-75.8),i(t,2,60,.6,32,50,-82.8),i(e,22,38,18,-58,19,-52),i(e,20,52,18,60,26,-44);let a=Wl(3.2,J(0xffdf8a),{outline:0,shadow:!1,pos:[0,182,-96]});n.add(a);let o=Kl(10,.4,J(t),{outline:0,pos:[0,150,-96],rot:[Math.PI/2,0,0]});n.add(o)}else if(e.key===`heaven`){let e=3808328,t=0xffd166,r=0xff8a7a,a=2363439;i(a,30,12,30,0,6,-108),i(e,11,190,11,0,100,-108),i(a,5,180,5,-12,95,-108),i(a,5,180,5,12,95,-108),i(t,1.4,170,1.4,-15,95,-108),i(t,1.4,170,1.4,15,95,-108);for(let e=0;e<6;e++)i(t,22,2.2,22,0,26+e*28,-108),i(r,16,.9,16,0,38+e*28,-108);i(t,34,3,34,0,18,-108),i(e,20,46,20,-46,23,-92),i(e,18,60,18,44,30,-98);for(let e=0;e<3;e++)i(t,26-e*3,1.6,24-e*3,-46,47+e*2.5,-92),i(t,24-e*3,1.6,22-e*3,44,61+e*2.5,-98);n.add(Kl(17,1,J(t),{outline:0,pos:[0,150,-108],rot:[Math.PI/2,0,0],seg:28})),n.add(Kl(26,.6,J(r),{outline:0,pos:[0,120,-108],rot:[Math.PI/2,0,0],seg:28}))}else if(e.key===`docks`){let e=2761568,t=1446463,r=0xff4f9a,a=3535615;for(let[o,s,c,l]of[[-38,-88,1,1],[40,-96,1.2,-1]]){let u=new H;for(let n of[-14,14])i(e,2.4,44,2.4,o+n*c,22,s),i(t,2.4,44,2.4,o+n*c*.55,22,s+8);i(e,36*c,3.2,3.2,o,44,s),i(e,24*c,2.6,2.6,o,40,s+8),i(e,54*c,2.4,3.4,o+l*8,51,s),i(e,6,16,6,o+l*20,43,s),i(r,1,8,1,o+l*42,42,s),i(a,20,1,1,o+l*2,47,s+1.2),n.add(u)}i(1841746,26,16,34,-66,8,22),i(1841746,30,20,30,64,10,6),i(t,34,22,26,18,11,-68),i(a,30,.8,.8,18,16,-54.8),i(r,26,.8,.8,-66,12,4.9),i(1249348,70,8,20,-70,4,78),i(1906770,14,16,16,-92,14,78),i(r,1.2,10,1.2,-92,26,78)}else if(e.key===`rail`){let e=4923719,t=2823220,n=0xffb347;i(e,16,10,16,-44,38,-84),i(e,18,2.4,18,-44,44,-84),i(e,14,2.4,14,-44,33.5,-84);for(let[e,n]of[[-6,-6],[6,-6],[-6,6],[6,6]])i(t,1.5,34,1.5,-44+e,17,-84+n);for(let t of[26,52])i(e,3,30,3,t,15,-82),i(e,28,2.2,2.2,t,28,-82),i(n,3.2,7,1.4,t-12,24,-80.6),i(6222566,3.2,7,1.4,t+12,24,-80.6);i(2889276,46,18,26,-2,9,-92),i(2035501,50,3,28,-2,19.5,-92),i(n,38,1,.8,-2,14,-78.6),i(t,120,2,5,0,12,-66),i(t,120,6,2,0,7,-66);for(let e=0;e<5;e++)i(e%2?6040402:4004928,17,5.5,4.6,-42+e*20,15.6,-66);for(let e=0;e<12;e++)i(n,2.6,2,.4,-48+e*8.4,16.2,-63.7)}else if(e.key===`bazaar`){let e=1837884,t=3413084,r=0xff3d9a,a=4059903,o=0xffd447;for(let[n,s,c,l]of[[-46,-86,20,46],[40,-92,22,56],[-66,-40,18,34],[68,-30,20,40],[10,-98,26,38]]){i(e,c,l,c,n,l/2,s),i(t,c+2,2.2,c+2,n,l+1,s),i(t,c*.45,10,c*.45,n,l+6,s);for(let e=0;e<4;e++)i([r,a,o][e%3],1.2,8+e%2*5,1.2,n-c/2+3+e*(c-6)/3,l-8-e%2*6,s+c/2+.2)}let s=-102;for(let n=0;n<5;n++)i(n%2?t:e,30-n*5,7,24-n*4,-20,4+n*8,s),i(r,34-n*5,1.4,28-n*4,-20,8+n*8,s);i(t,2.4,12,2.4,-20,50,s),n.add(Wl(2,J(a),{outline:0,pos:[-20,58,s]})),n.add(Kl(24,.8,J(a),{outline:0,pos:[40,68,-92],rot:[Math.PI/2,0,0],seg:28}));for(let e=0;e<5;e++)n.add(Wl(1.1,J([r,o,a][e%3]),{outline:0,pos:[-36+e*17,22+e%2*5,-74]}))}for(let[e,t]of Object.entries(r)){let r=nu(t,!1);for(let e of t)e.dispose();let i=new W(r,new Er({color:Number(e),fog:!0}));i.frustumCulled=!1,n.add(i)}return n}function du(e,t,n){let r=e.weather,i=r.count,a=iu(1337+e.key.length*17),o=t*K,s=n*K,c=new Float32Array(i*3),l=new Float32Array(i);for(let e=0;e<i;e++)c[e*3]=(a()-.5)*o,c[e*3+1]=a()*22,c[e*3+2]=(a()-.5)*s,l[e]=a()*Math.PI*2;let u=new mr;u.setAttribute(`position`,new $n(c,3));let d=r.type===`rain`,f=new di(u,new oi({color:r.color,size:d?.12:r.type===`petals`?.34:.16,transparent:!0,opacity:r.opacity,depthWrite:!1,blending:d||r.type===`embers`?2:1,sizeAttenuation:!0,fog:!1}));f.frustumCulled=!1,f.renderOrder=4;let p=0;function m(e){p+=e;for(let t=0;t<i;t++){let n=t*3,i=l[t];d?(c[n+1]-=r.speed*e,c[n]+=r.wind*e,c[n+1]<0&&(c[n+1]=20+a()*5,c[n]=(a()-.5)*o,c[n+2]=(a()-.5)*s)):(c[n]+=(r.wind+Math.sin(p*.8+i)*1.2)*e,c[n+1]-=r.speed*e*(.55+.45*Math.sin(p*1.3+i)),c[n+2]+=Math.cos(p*.6+i)*.7*e,c[n+1]<.05&&(c[n+1]=18+a()*6,c[n]=(a()-.5)*o,c[n+2]=(a()-.5)*s)),c[n]>o/2?c[n]-=o:c[n]<-o/2&&(c[n]+=o),c[n+2]>s/2?c[n+2]-=s:c[n+2]<-s/2&&(c[n+2]+=s)}u.attributes.position.needsUpdate=!0}return{points:f,update:m}}function fu(e,t=3.3,n=3.2){let r=tu(e.text,{color:e.color,bg:e.bg,vertical:e.vertical}),i=r.userData.aspect,a,o;e.vertical?(o=Math.min(n,t*1.25),a=o*i):(a=Math.min(t,n*i),o=a/i);let s=new H,c=q(1051680),l=Y(a+.16,o+.16,.12,c,{outline:.04});l.position.z=-.08,s.add(l);let u=new Er({map:r}),d=new W(new ki(a,o),u);d.position.z=0,s.add(d);let f=J(new U(e.color).getHex()),p=.055,m=Y(a+.2,p,p,f,{outline:0,shadow:!1,pos:[0,o/2+.1,.01]}),h=Y(a+.2,p,p,f,{outline:0,shadow:!1,pos:[0,-o/2-.1,.01]});return s.add(m,h),s.userData={tex:r,w:a,h:o},s}function pu(e,t,n){e[t]||(e[t]=[]),e[t].push(n)}function mu(e,t,n){let{theme:r,grid:i,W:a,H:o}=t,s=r.walls,c={},l={baseA:q(s.base),baseB:q(s.base2),cap:q(s.cap),trim:q(s.trim),dark:q(s.dark)},u=r.windows.map(e=>new Er({color:new U(e).multiplyScalar(.82)})),d=r.neon.map(e=>new Er({color:e})),f=[[1,0],[-1,0],[0,1],[0,-1]],p=(e,t)=>e<0||t<0||e>=a||t>=o||i[t][e]===`#`;for(let e=0;e<o;e++)for(let t=0;t<a;t++){if(i[e][t]!==`#`)continue;let{x:r,z:l}=wl(t,e,a,o),m=t===0||e===0||t===a-1||e===o-1,h=Math.round((s.hMin+n()*(s.hMax-s.hMin)+(m?1.8:0))*4)/4,g=n()<.42?`baseB`:`baseA`,_=new vi(K,h,K);_.translate(r,h/2,l),pu(c,g,_);let v=new vi(K+.18,.3,K+.18);v.translate(r,h+.15,l),pu(c,`cap`,v);let y=new vi(K+.34,.1,K+.34);y.translate(r,h+.35,l),pu(c,`dark`,y);for(let[i,a]of f){if(p(t+i,e+a))continue;let o=r+i*(K/2+.045),s=l+a*(K/2+.045),f=i===0?new vi(K,.95,.1):new vi(.1,.95,K);f.translate(o,.48,s),pu(c,`dark`,f);let m=i===0?new vi(K,.2,.09):new vi(.09,.2,K);if(m.translate(o,h-.85,s),pu(c,`trim`,m),n()<.17){let e=Math.floor(n()*d.length),t=(n()<.5?-1:1)*(K/2-.45),o=i===0?new vi(.16,h*.5,.12):new vi(.12,h*.5,.16);o.translate(r+i*(K/2+.08)+(a===0?0:t),h*.55,l+a*(K/2+.08)+(i===0?0:t)),pu(c,`neon`+e,o)}let g=n()<.38?n()<.3?2:1:0;for(let e=0;e<g;e++){let t=Math.floor(n()*u.length),o=e===0?2.75+n()*.35:4.4+n()*.3;if(o>h-1.4)continue;let s=(n()-.5)*1.5,d=1.5,f=.85,p=i===0?new vi(d,f,.1):new vi(.1,f,d);p.translate(r+i*(K/2+.07)+(a===0?0:s),o,l+a*(K/2+.07)+(i===0?0:s)),pu(c,`win`+t,p),i===0?new vi(.09,.97,.14):new vi(.14,.97,.09);let m=i===0?new vi(1.68,.09,.14):new vi(.14,.09,1.68),g=i===0?new vi(1.68,.09,.14):new vi(.14,.09,1.68);m.translate(r+i*(K/2+.08)+(a===0?0:s),o+f/2+.06,l+a*(K/2+.08)+(i===0?0:s)),g.translate(r+i*(K/2+.08)+(a===0?0:s),o-f/2-.06,l+a*(K/2+.08)+(i===0?0:s)),pu(c,`dark`,m),pu(c,`dark`,g)}}}let m=new qr({color:460050,transparent:!0,opacity:.8});for(let[t,n]of Object.entries(c)){let r=nu(n,!1);for(let e of n)e.dispose();let i;i=t.startsWith(`win`)?u[Number(t.slice(3))]:t.startsWith(`neon`)?d[Number(t.slice(4))]:l[t];let a=new W(r,i),o=t===`baseA`||t===`baseB`||t===`cap`||t===`trim`||t===`dark`;if(a.castShadow=o,a.receiveShadow=o,e.add(a),t===`baseA`||t===`baseB`){let t=new ai(new Di(r,30),m);t.renderOrder=1,e.add(t)}}}function hu(e,t,n){let{theme:r,grid:i,W:a,H:o}=t,s=[],c=[[1,0],[-1,0],[0,1],[0,-1]];for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)if(i[e][t]===`#`)for(let[n,r]of c){if(i[e+r][t+n]===`#`)continue;let a=i[e+n][t+r],o=i[e-n][t-r];a!==`#`&&o!==`#`&&s.push({c:t,r:e,dx:n,dz:r})}let l=new Set,u=0,d=0;for(;u<5&&d<120&&s.length;){d++;let i=s[Math.floor(n()*s.length)],c=`${i.c},${i.r},${i.dx},${i.dz}`;if(l.has(c))continue;l.add(c);let{x:f,z:p}=wl(i.c,i.r,a,o),m=r.signs[(u+1)%r.signs.length],h=fu(m,m.vertical?1.8:3.1,m.vertical?3.3:2.1),g=t.extractionPos,_=t.playerStart,v=f+i.dx*(K/2+.12),y=p+i.dz*(K/2+.12);Math.hypot(v-g.x,y-g.z)<5||Math.hypot(v-_.x,y-_.z)<5||(h.position.set(v,3.2+n()*.9,y),h.rotation.y=Math.atan2(i.dx,i.dz),e.add(h),u++)}}function gu(e,t){let n=new H,r=e.walls,i=q(r.dark),a=q(r.trim),o=q(0xf2ecff),s=e.neon[Math.floor(t()*e.neon.length)];if(e.key===`docks`)n.add(Y(1.25,.45,1.25,i,{pos:[0,.225,0],outline:.05})),n.add(X(.36,.46,4.4,a,{pos:[0,2.65,0],seg:10,outline:.055})),n.add(Y(1.05,.26,1.05,i,{pos:[0,4.95,0],outline:.05})),n.add(Y(.82,.16,.82,J(s),{pos:[0,2.7,0],outline:0,shadow:!1})),n.add(Y(.6,.22,.6,J(s),{pos:[0,5.2,0],outline:0,shadow:!1}));else if(e.key===`rail`)n.add(Y(1.1,.5,1.1,i,{pos:[0,.25,0],outline:.05})),n.add(X(.2,.3,5.6,a,{pos:[0,3.3,0],seg:8,outline:.05})),n.add(Y(1.5,.22,.3,i,{pos:[0,5,0],outline:.045})),n.add(Y(.85,.6,.45,i,{pos:[0,5.55,0],outline:.05})),[0xff4f5e,0xffd166,6222566].forEach((e,t)=>n.add(Wl(.12,J(e),{outline:0,shadow:!1,pos:[-.25+t*.25,5.6,.25]}))),n.add(Y(.75,.12,.75,J(s),{pos:[0,1.2,0],outline:0,shadow:!1}));else if(e.key===`spire`)n.add(X(.85,1,.6,q(r.cap),{pos:[0,.3,0],seg:8,outline:.055})),n.add(X(.34,.4,5.2,o,{pos:[0,3.2,0],seg:10,outline:.055})),n.add(X(.44,.44,.22,a,{pos:[0,1.15,0],seg:10,outline:.045})),n.add(X(.44,.44,.22,a,{pos:[0,5.65,0],seg:10,outline:.045})),n.add(Wl(.36,J(s),{outline:.035,pos:[0,6.05,0]})),n.add(Y(.1,3.4,.11,J(s),{pos:[.36,3.2,0],outline:0,shadow:!1}));else if(e.key===`bazaar`){n.add(Y(1,.45,1,i,{pos:[0,.225,0],outline:.05})),n.add(X(.15,.22,5.3,a,{pos:[0,2.9,0],seg:8,outline:.05})),n.add(Y(2.2,.16,.16,i,{pos:[0,5.1,0],outline:.045}));let e=[0xff3d9a,0xffd447,4059903];for(let t=0;t<3;t++){let r=-.8+t*.8;n.add(X(.015,.015,.5,i,{pos:[r,4.8,0],seg:5,outline:0})),n.add(Wl(.27,J(e[t]),{outline:.035,pos:[r,4.38,0],scale:[1,1.25,1]}))}n.add(Y(.3,2.4,.18,J(0xff3d9a),{pos:[0,3,.2],outline:.03}))}else{n.add(Y(1.3,.55,1.3,q(r.cap),{pos:[0,.275,0],outline:.055})),n.add(X(.36,.44,5.2,q(8006717),{pos:[0,3.1,0],seg:10,outline:.055}));for(let e of[1.1,4.8])n.add(X(.48,.48,.24,a,{pos:[0,e,0],seg:10,outline:.045}));n.add(Y(.95,.24,.95,a,{pos:[0,5.75,0],outline:.05})),n.add(Wl(.3,J(0xffd166),{outline:.035,pos:[0,6.2,0]})),n.add(Y(.1,3.2,.12,J(0xffd166),{pos:[0,3.05,.42],outline:0,shadow:!1}))}return n}function _u(e,t,n){let r=new H,i=e.walls,a=q(i.dark),o=q(i.trim),s=J(new U(t.color).getHex());r.add(Y(1.45,.5,1.25,a,{pos:[0,.25,0],outline:.055})),r.add(Y(1.05,.2,.9,o,{pos:[0,.6,0],outline:.04})),r.add(Y(.34,3,.34,o,{pos:[0,2.1,0],outline:.05})),r.add(Y(.5,.18,.4,s,{pos:[0,1,.05],outline:0,shadow:!1})),r.add(Kl(.62,.05,s,{outline:0,pos:[0,.08,0],rot:[Math.PI/2,0,0]}));let c=fu(t,2.6,2.3);return c.position.set(0,3.55,.2),r.add(c),r.add(Y(1.68,.04,.05,J(0xffffff),{pos:[0,2.25,.3],outline:0,shadow:!1})),r}function vu(e,t){let n=new H,r=e.crates[Math.floor(t()*e.crates.length)],i=e.walls,a=q(i.dark),o=q(i.trim),s=q(r),c=q(0xf0ecff),l=J(e.neon[Math.floor(t()*e.neon.length)]),u=t()<.5?0:Math.PI/2,d=new H;if(e.key===`spire`){let e=1.75;d.add(Y(1.85,e,1.75,a,{pos:[0,e/2,0],outline:.05})),d.add(Y(1.62,1.4,1.86,c,{pos:[0,e/2,0],outline:.035})),d.add(Y(1.1,.7,1.92,l,{pos:[0,e*.62,0],outline:0,shadow:!1})),d.add(Y(1.94,.18,1.84,o,{pos:[0,1.81,0],outline:.04})),d.add(Y(.42,.14,.42,o,{pos:[.55,1.95,.5],outline:.035}))}else if(e.key===`heaven`){let e=1.55;d.add(Y(1.9,e,1.8,o,{pos:[0,e/2,0],outline:.055})),d.add(Y(2,.24,1.9,q(i.cap),{pos:[0,e*.22,0],outline:.04})),d.add(Y(2,.24,1.9,q(i.cap),{pos:[0,e*.8,0],outline:.04})),d.add(Y(2.04,.12,1.94,J(0xff7a6a),{pos:[0,e*.5,0],outline:0,shadow:!1})),d.add(Y(1.94,.16,1.84,o,{pos:[0,1.6300000000000001,0],outline:.04})),d.add(Wl(.3,o,{pos:[0,1.9100000000000001,0],outline:.04,scale:[1.4,.7,1.4]}))}else if(e.key===`bazaar`){let e=1.4;d.add(Y(1.85,e,1.75,a,{pos:[0,e/2,0],outline:.05})),d.add(Y(1.6,.95,1.9,s,{pos:[0,.62,0],outline:.035}));for(let e=0;e<4;e++)d.add(Y(.5,.1,2.15,e%2?c:s,{pos:[-.75+e*.5,1.6+e%2*.08,.1],rot:[.12,0,0],outline:.03}));d.add(Y(2.1,.12,.12,o,{pos:[0,1.48,-.9],outline:.035})),d.add(Wl(.2,J(0xffd447),{pos:[.75,1.32,-.95],outline:.03}))}else{let e=1.55;d.add(Y(1.95,e,1.85,s,{pos:[0,e/2,0],outline:.055})),d.add(Y(2.08,.2,1.98,a,{pos:[0,1.6300000000000001,0],outline:.045})),d.add(Y(2.04,.16,1.94,a,{pos:[0,.1,0],outline:.04}));for(let t of[-1,1])d.add(Y(.16,e,.14,a,{pos:[t*.86,e/2,.93],outline:.03}));for(let e=0;e<2;e++)d.add(Y(.14,.6,.16,o,{pos:[-.48+e*.96,1.77,0],outline:.03}));d.add(Y(1.2,.1,1.9,l,{pos:[0,e*.58,.02],outline:0,shadow:!1})),d.add(Y(.75,.36,.06,c,{pos:[.25,e*.32,.94],outline:.025}))}return d.rotation.y=u,n.add(d),n}function yu(e,t){let n=new H,r=q(0xd83a4a),i=q(2302780),a=J(0xffd45c),o=q(0xf2ede4);n.add(X(.46,.48,1.2,r,{pos:[0,.66,0],seg:10,outline:.055}));for(let e of[.24,1.08])n.add(X(.5,.5,.13,i,{pos:[0,e,0],seg:10,outline:.045}));n.add(X(.5,.5,.14,a,{pos:[0,.66,0],seg:10,outline:0,shadow:!1})),n.add(X(.4,.4,.07,i,{pos:[0,1.31,0],seg:10,outline:.035}));let s=Y(.26,.26,.05,o,{outline:.02,pos:[0,.66,.48],rot:[0,0,Math.PI/4]});return n.add(s),n.rotation.y=t()*Math.PI*2,n}function bu(e=1){let t=new H,n=q(0xd23a4e),r=q(9379896),i=q(0xffc65c),a=q(1772836);for(let e of[-1,1])t.add(X(.72,.86,.75,a,{pos:[e*3.7,.375,0],seg:10,outline:.055})),t.add(X(.36,.46,6.3,n,{pos:[e*3.7,3.65,0],rot:[0,0,-e*.028],seg:10,outline:.055})),t.add(X(.56,.56,.3,i,{pos:[e*3.7,1.02,0],seg:10,outline:.04}));t.add(Y(9.4,.44,.5,r,{pos:[0,5.15,0],outline:.055})),t.add(Y(10.2,.34,.72,n,{pos:[0,6.42,0],outline:.055})),t.add(Y(11.6,.46,.9,n,{pos:[0,6.82,0],outline:.06}));for(let e of[-1,1])t.add(Y(1.7,.5,.94,n,{pos:[e*6.1,6.98,0],rot:[0,0,e*.24],outline:.055})),t.add(Y(1.5,.16,1,i,{pos:[e*6.1,7.27,0],rot:[0,0,e*.24],outline:.04}));t.add(Y(10.4,.14,.96,i,{pos:[0,7.1,0],outline:.035})),t.add(Y(1.1,1.25,.26,a,{pos:[0,5.82,.05],outline:.045})),t.add(Y(.84,.98,.3,i,{pos:[0,5.82,.08],outline:.035})),t.add(Y(.52,.08,.32,J(0xff7a52),{pos:[0,5.82,.1],rot:[0,0,.78],outline:0,shadow:!1}));let o=new Da(0xffb45c,24*e,16*e,2);return o.position.set(0,5.2,1.2),t.add(o),t.scale.setScalar(e),t}function xu(e,t,n){let r=new H;r.position.set(t.x,0,t.z);let i=e.cutscene.accent,a=`#`+i.toString(16).padStart(6,`0`),o=q(1249830),s=q(e.walls.trim),c=J(i);r.add(X(2.55,2.7,.14,o,{pos:[0,.07,0],seg:24,outline:.055})),r.add(Kl(2.22,.085,c,{outline:0,pos:[0,.17,0],rot:[Math.PI/2,0,0],seg:32})),r.add(Kl(1.32,.06,s,{outline:0,pos:[0,.17,0],rot:[Math.PI/2,0,0],seg:24}));for(let e of[-1,1])for(let t of[-1,1])r.add(Y(.2,.9,.2,o,{pos:[e*1.9,.45,t*1.9],outline:.04})),r.add(Y(.26,.22,.26,c,{pos:[e*1.9,1,t*1.9],outline:0,shadow:!1}));let l=new Er({color:i,transparent:!0,opacity:.9,blending:2,depthWrite:!1,fog:!1}),u=new W(new Mi(1.7,.045,6,32),l);u.position.y=3.3,u.rotation.x=Math.PI/2,r.add(u);let d=new W(new Mi(1.28,.035,6,28),l.clone());d.position.y=3.9,d.rotation.x=Math.PI/2,r.add(d);let f=new Er({color:i,transparent:!0,opacity:.12,blending:2,depthWrite:!1,side:2,fog:!1}),p=new W(new bi(.46,.56,10,14,1,!0),f);p.position.y=5.1,r.add(p);let m=new Er({color:0xffffff,transparent:!0,opacity:.14,blending:2,depthWrite:!1,side:2,fog:!1}),h=new W(new bi(.15,.19,10,10,1,!0),m);h.position.y=5.1,r.add(h);let g=fu({text:n||`EXTRACTION`,color:a,bg:`#0c0b1e`},5.4,1.5);g.position.set(0,6.1,0),r.add(g);let _=new Da(i,14,15,2);return _.position.set(0,3.6,0),r.add(_),{group:r,update:e=>{u.rotation.z=e*.7,d.rotation.z=-e*1.1,u.position.y=3.3+Math.sin(e*1.4)*.12,d.position.y=3.9+Math.cos(e*1.1)*.1,g.position.y=6.1+Math.sin(e*1.2)*.14;let t=.75+.25*Math.sin(e*2.4);f.opacity=.08+.055*t,h.opacity=.09+.06*t,_.intensity=11+5*t}}}function Su(e,t,n){let{openCells:r,W:i,H:a,theme:o}=t;if(!r.length)return;let s=o.neon.slice(0,5),c={},l=new qr({color:1182242,transparent:!0,opacity:.9}),u=[],d=0,f=0,p=[],m=(e,n)=>e>=0&&n>=0&&e<i&&n<a&&t.grid[n][e]!==`#`;for(;d<14&&f<200;){f++;let i=r[Math.floor(n()*r.length)],a=n()<.5,o=2+Math.floor(n()*2),h=i.c+(a?o:0),g=i.r+(a?0:o);if(!m(h,g))continue;let _=!0;for(let e=1;e<=o;e++)if(!m(i.c+(a?e:0),i.r+(a?0:e))){_=!1;break}if(!_)continue;let v=t.cellCenter(i.c,i.r),y=t.cellCenter(h,g),b=v.x+(y.x-v.x)*.12,x=v.z+(y.z-v.z)*.12,S=v.x+(y.x-v.x)*.88,C=v.z+(y.z-v.z)*.88,w=5.15+n()*.75,T=.45+n()*.55,E=[];for(let e=0;e<=14;e++){let t=e/14;E.push(new B(b+(S-b)*t,w-Math.sin(Math.PI*t)*T,x+(C-x)*t))}let D=new mr().setFromPoints(E);e.add(new ti(D,l));let ee=Math.max(4,Math.round(o*K/1.35));for(let e=0;e<ee;e++){let t=(e+.5)/ee,r=b+(S-b)*t,i=x+(C-x)*t,a=w-Math.sin(Math.PI*t)*T-.36,o=Math.floor(n()*s.length),l=.25+n()*.08,d=new Oi(l,1);d.scale(1,1.28,1),d.translate(r,a,i),(c[o]||=[]).push(d);for(let e of[.32,-.32]){let t=new bi(l*.42,l*.42,.1,8);t.translate(r,a+e,i),u.push(t)}}d%4==0&&p.push({x:(b+S)/2,y:w-T-1.6,z:(x+C)/2,color:s[d%s.length]}),d++}for(let[t,n]of Object.entries(c)){let r=nu(n,!1);for(let e of n)e.dispose();let i=new W(r,new Er({color:s[Number(t)]}));e.add(i)}if(u.length){let t=nu(u,!1);for(let e of u)e.dispose();e.add(new W(t,J(1511718)))}for(let t of p){let n=new Da(t.color,20,15,2);n.position.set(t.x,t.y,t.z),e.add(n)}}function Cu(e,t,n){let{theme:r,W:i,H:a}=t;if(r.key!==`spire`)return()=>{};let o=[],s=[[-13,10.5,6,.28],[15,12.2,-6,-.34],[1,14,16,.05]];for(let t=0;t<s.length;t++){let[n,i,a,c]=s[t],l=fu(r.signs[t%r.signs.length],5.6,3);l.position.set(n,i,a),l.rotation.y=c,l.scale.setScalar(1),e.add(l),o.push({grp:l,y:i,phase:t*1.7,ry:c})}return e=>{for(let t of o)t.grp.position.y=t.y+Math.sin(e*.8+t.phase)*.25,t.grp.rotation.y=t.ry+Math.sin(e*.35+t.phase)*.08}}function wu(e,t,n,r){let i=n.W*K,a=n.H*K;[[-.3,.26],[.3,-.2],[-.26,-.28],[.28,.28]].forEach(([n,r],o)=>{let s=new Da(t.neon[o%t.neon.length],20,26,2);s.position.set(n*i,4.8,r*a),e.add(s)})}var Tu=e=>e===`#`,Eu=e=>e===`#`||e===`p`||e===`n`||e===`C`||e===`B`,Du=class{constructor(e,t,n={}){this.scene=e,this.level=t,this.theme=t.theme,this.W=t.width,this.H=t.height,this.grid=t.grid.map(e=>e.split(``)),this.rnd=iu(t.num*7919+101),this.root=new H,this.root.name=`world`,e.add(this.root),this.obstacles=[],this.enemySpawns=[],this.pickupSpawns=[],this.openCells=[],this.decorUpdaters=[],this.time=0,this.playerStart={x:0,z:0},this.extractionPos={x:0,z:0},this.extractionCell={c:0,r:0},this._parseCells(),this.sky=cu(this.theme),this.root.add(this.sky.mesh),e.background=new U(this.theme.sky.bottom),e.fog=new yn(this.theme.fog.color,this.theme.fog.near,this.theme.fog.far),this.hemi=new pa(this.theme.ambient.sky,this.theme.ambient.ground,this.theme.ambient.intensity),e.add(this.hemi),this.sun=new Aa(this.theme.sun.color,this.theme.sun.intensity),this.sun.position.set(this.theme.sun.dir[0]*70,this.theme.sun.dir[1]*70,this.theme.sun.dir[2]*70),this.sun.target.position.set(0,0,0),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.left=-56,this.sun.shadow.camera.right=56,this.sun.shadow.camera.top=56,this.sun.shadow.camera.bottom=-56,this.sun.shadow.camera.near=10,this.sun.shadow.camera.far=190,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.04,e.add(this.sun),e.add(this.sun.target),this._buildFloor(),this._buildWalls(),this._buildProps(),this._buildDecor(),this._buildExtraction(),n.titleOnly||hu(this.root,this,this.rnd),wu(this.root,this.theme,this,this.rnd);let r=uu(this.theme,iu(t.num*131+7));this.root.add(r),this.weather=du(this.theme,this.W,this.H),this.root.add(this.weather.points),n.titleOnly||this._buildWeatherQuirks()}_parseCells(){let{grid:e,W:t,H:n}=this,r={1:`rifle`,2:`shotgun`,3:`rail`},i={a:`grunt`,h:`breacher`,d:`drone`};for(let a=0;a<n;a++)for(let o=0;o<t;o++){let s=e[a][o];if(Tu(s))continue;let{x:c,z:l}=wl(o,a,t,n);this.openCells.push({c:o,r:a,x:c,z:l}),s===`P`?this.playerStart={x:c,z:l,c:o,r:a}:s===`X`?(this.extractionPos={x:c,z:l,c:o,r:a},this.extractionCell={c:o,r:a}):i[s]?this.enemySpawns.push({type:i[s],x:c,z:l,c:o,r:a}):r[s]?this.pickupSpawns.push({type:`weapon`,weapon:r[s],x:c,z:l,c:o,r:a}):s===`+`?this.pickupSpawns.push({type:`med`,x:c,z:l,c:o,r:a}):s===`A`?this.pickupSpawns.push({type:`armor`,x:c,z:l,c:o,r:a}):s===`m`?this.pickupSpawns.push({type:`ammo`,x:c,z:l,c:o,r:a}):s===`M`?this.pickupSpawns.push({type:`ammoBig`,x:c,z:l,c:o,r:a}):s===`C`?this._addObstacle({kind:`crate`,shape:`aabb`,x:c,z:l,hx:.98,hz:.98,h:1.8,alive:!0}):s===`B`?this._addObstacle({kind:`barrel`,shape:`circle`,x:c,z:l,r:.56,h:1.4,alive:!0,hp:30,maxHp:30,destructible:!0}):s===`p`?this._addObstacle({kind:`pillar`,shape:`circle`,x:c,z:l,r:.62,h:6.2,alive:!0,solid:!0}):s===`n`&&this._addObstacle({kind:`terminal`,shape:`circle`,x:c,z:l,r:.72,h:4.8,alive:!0,solid:!0})}}_addObstacle(e){return e.id=this.obstacles.length,this.obstacles.push(e),e}cellCenter(e,t){return wl(e,t,this.W,this.H)}_buildFloor(){let{theme:e,W:t,H:n}=this,r=this.scene.userData.maxAniso??4;this.floorTex=au(e,t,n,r);let i=new Ui({map:this.floorTex,gradientMap:Hl(),color:0xffffff}),a=new W(new ki(t*K,n*K),i);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.root.add(a)}_buildWalls(){mu(this.root,this,this.rnd)}_buildProps(){let{theme:e}=this,t={n:0};for(let n of this.obstacles){let r;if(n.kind===`crate`)r=vu(e,this.rnd);else if(n.kind===`barrel`)r=yu(e,this.rnd);else if(n.kind===`pillar`)r=gu(e,this.rnd);else if(n.kind===`terminal`){let n=e.signs[t.n%e.signs.length];t.n++,r=_u(e,n,this.rnd)}r&&(r.position.set(n.x,0,n.z),this.root.add(r),n.mesh=r)}}_buildDecor(){let{theme:e,level:t}=this;if(e.key===`heaven`){let e=this.cellCenter(12,10),t=bu(1);t.position.set(e.x,0,e.z),this.root.add(t);let n=this.cellCenter(12,11.55),r=bu(.86);r.position.set(n.x,0,n.z),this.root.add(r);let i=this.cellCenter(2,2),a=this.cellCenter(22,2),o=bu(.5);o.position.set(i.x,0,-K*(this.H-1)/2+K*.62),this.root.add(o);let s=bu(.5);s.position.set(a.x,0,-K*(this.H-1)/2+K*.62),this.root.add(s)}else e.key===`bazaar`&&Su(this.root,this,this.rnd);let n=Cu(this.root,this,this.rnd);this.decorUpdaters.push(n)}_buildExtraction(){let e=xu(this.theme,this.extractionPos,`EXTRACTION`);this.root.add(e.group),this.extractionPad=e}_buildWeatherQuirks(){}cellOf(e,t){let n=this.W*K/2,r=this.H*K/2;return{c:Math.floor((e+n)/K),r:Math.floor((t+r)/K)}}isWallCell(e,t){return e<0||t<0||e>=this.W||t>=this.H||this.grid[t][e]===`#`}isPathBlocked(e,t){return e<0||t<0||e>=this.W||t>=this.H||Eu(this.grid[t][e])}collidesCircle(e,t,n,r=!1){let{W:i,H:a,grid:o}=this,s=i*K/2,c=a*K/2,l=Math.floor((e-n+s)/K),u=Math.floor((e+n+s)/K),d=Math.floor((t-n+c)/K),f=Math.floor((t+n+c)/K);for(let r=d;r<=f;r++)for(let s=l;s<=u;s++)if(s<0||r<0||s>=i||r>=a||o[r][s]===`#`){let o=(s-(i-1)/2)*K,c=(r-(a-1)/2)*K,l=Math.max(o-K/2,Math.min(e,o+K/2)),u=Math.max(c-K/2,Math.min(t,c+K/2)),d=e-l,f=t-u;if(d*d+f*f<n*n)return!0}if(r)return!1;for(let r of this.obstacles)if(r.alive){if(r.shape===`circle`){let i=e-r.x,a=t-r.z,o=n+r.r;if(i*i+a*a<o*o)return!0}else{let i=Math.max(r.x-r.hx,Math.min(e,r.x+r.hx)),a=Math.max(r.z-r.hz,Math.min(t,r.z+r.hz)),o=e-i,s=t-a;if(o*o+s*s<n*n)return!0}}return!1}moveCircle(e,t,n,r){let i=Math.hypot(t,n);if(i<1e-7)return!1;let a=Math.max(1,Math.min(6,Math.ceil(i/.28))),o=t/a,s=n/a,c=!1;for(let t=0;t<a;t++)this.collidesCircle(e.x+o,e.z,r)||(e.x+=o,c=!0),this.collidesCircle(e.x,e.z+s,r)||(e.z+=s,c=!0);return c}nearestFreeCell(e,t,n=!0){let r=(e,t)=>{if(e<0||t<0||e>=this.W||t>=this.H)return!0;let r=this.grid[t][e];return!!(r===`#`||n&&Eu(r))};if(!r(e,t))return{c:e,r:t};for(let n=1;n<=5;n++)for(let i=-n;i<=n;i++)for(let a=-n;a<=n;a++)if(Math.max(Math.abs(a),Math.abs(i))===n&&!r(e+a,t+i))return{c:e+a,r:t+i};return{c:12,r:10}}raycastWalls2D(e,t,n,r,i){let a=Math.hypot(n,r);if(a<1e-6)return i;let o=n/a,s=r/a,{W:c,H:l}=this,u=c*K/2,d=l*K/2,f=e+u,p=t+d,m=Math.floor(f/K),h=Math.floor(p/K);if(m<0||h<0||m>=c||h>=l)return 0;let g=o>=0?1:-1,_=s>=0?1:-1,v=1/0,y=1/0;Math.abs(o)>1e-8&&(v=(o>0?(m+1)*K-f:f-m*K)/Math.abs(o)),Math.abs(s)>1e-8&&(y=(s>0?(h+1)*K-p:p-h*K)/Math.abs(s));let b=Math.abs(o)>1e-8?K/Math.abs(o):1/0,x=Math.abs(s)>1e-8?K/Math.abs(s):1/0,S=0,C=i*a;for(let e=0;e<400;e++){if(v<y?(S=v,m+=g,v+=b):(S=y,h+=_,y+=x),m<0||h<0||m>=c||h>=l||this.grid[h][m]===`#`)return Math.min(i,S/a);if(S>C)break}return i}raycast(e,t,n,r={}){let i=e.x,a=e.z,o=t.x,s=t.z,c=this.raycastWalls2D(i,a,o,s,n),l=c,u=c<n-1e-4?`wall`:`none`,d=null;for(let e of this.obstacles)if(e.alive&&!(r.ignoreBarrels&&e.kind===`barrel`)){if(e.shape===`circle`){let t=o*o+s*s;if(t<1e-8)continue;let n=i-e.x,r=a-e.z,c=2*(n*o+r*s),f=n*n+r*r-e.r*e.r;if(f<0)continue;let p=c*c-4*t*f;if(p<0)continue;let m=(-c-Math.sqrt(p))/(2*t);m>.05&&m<l&&(l=m,u=e.kind,d=e)}else{let t=.05,n=l,r=!0;for(let[c,l,u,d]of[[i,o,e.x,e.hx],[a,s,e.z,e.hz]]){let e=u-d,i=u+d;if(Math.abs(l)<1e-8){if(c<e||c>i){r=!1;break}}else{let a=(e-c)/l,o=(i-c)/l;if(a>o){let e=a;a=o,o=e}if(t=Math.max(t,a),n=Math.min(n,o),t>n){r=!1;break}}}r&&t>.05&&t<l&&(l=t,u=e.kind,d=e)}}return{dist:l,kind:u,obstacle:d}}findPath(e,t,n,r){let{W:i,H:a}=this,o=this.nearestFreeCell(n,r,!0);if(this.isPathBlocked(e,t)){let n=this.nearestFreeCell(e,t,!0);e=n.c,t=n.r}if(n=o.c,r=o.r,e===n&&t===r)return[];let s=(e,t)=>t*i+e,c=new Float32Array(i*a).fill(1/0),l=new Float32Array(i*a).fill(1/0),u=new Int32Array(i*a).fill(-1),d=new Uint8Array(i*a),f=[],p=s(e,t),m=s(n,r);c[p]=0,l[p]=Math.abs(n-e)+Math.abs(r-t),f.push(p);let h=[[1,0],[-1,0],[0,1],[0,-1]],g=!1,_=0;for(;f.length&&_++<4e3;){let e=0;for(let t=1;t<f.length;t++)l[f[t]]<l[f[e]]&&(e=t);let t=f[e];if(f[e]=f[f.length-1],f.pop(),t===m){g=!0;break}if(d[t])continue;d[t]=1;let a=t%i,o=t/i|0;for(let[e,i]of h){let p=a+e,m=o+i;if(this.isPathBlocked(p,m))continue;let h=s(p,m);if(d[h])continue;let g=c[t]+1+(Math.abs(p-n)+Math.abs(m-r),0);g<c[h]&&(u[h]=t,c[h]=g,l[h]=g+Math.abs(n-p)+Math.abs(r-m),f.push(h))}}if(!g)return[];let v=[],y=m;for(;y!==p&&y!==-1;){let e=y%i,t=y/i|0;v.push({x:(e-(i-1)/2)*K,z:(t-(a-1)/2)*K,c:e,r:t}),y=u[y]}return v.reverse(),v}hasLineOfSight(e,t,n,r){let i=n-e,a=r-t,o=Math.hypot(i,a);if(o<.2)return!0;let s=i/o,c=a/o;return this.raycastWalls2D(e,t,s,c,o)<o-.35?!1:this.raycast({x:e,y:1.6,z:t},{x:s,y:0,z:c},o-.3,{}).kind===`none`}update(e,t){this.time=t,this.sky.update(t),this.weather.update(e),this.extractionPad.update(t);for(let e of this.decorUpdaters)e(t)}dispose(){let{scene:e,root:t}=this;e.remove(t),this.hemi&&e.remove(this.hemi),this.sun&&(e.remove(this.sun),e.remove(this.sun.target)),e.fog=null;let n=new Set;t.traverse(e=>{e.geometry&&e.geometry.dispose();let t=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of t)e&&e!==Ul&&!n.has(e)&&(n.add(e),e.map&&e.map.dispose(),e.dispose())}),this.floorTex&&this.floorTex.dispose(),this.decorUpdaters=[]}},Ou=[{name:`head`,o:[0,2.1,0],r:.33,mult:2},{name:`body`,o:[0,1.42,0],r:.54,mult:1},{name:`legs`,o:[0,.58,0],r:.4,mult:.78}],ku=[{name:`eye`,o:[0,.02,-.32],r:.34,mult:1.85},{name:`body`,o:[0,0,.04],r:.58,mult:1}],Au=[{name:`head`,o:[0,3.2,0],r:.44,mult:1.5},{name:`core`,o:[0,2.46,-.56],r:.4,mult:1.8},{name:`body`,o:[0,2.3,0],r:.92,mult:1},{name:`legs`,o:[0,.82,0],r:.74,mult:.75}];function ju(e,t,n,r,i){let a=new H;return a.position.set(e*(i?.27:.2),1.08,0),a.add(Y(.22,.52,.27,t,{pos:[0,-.26,0],outline:.042})),a.add(Y(.26,.46,.22,n,{pos:[0,-.72,-.035],outline:.042})),a.add(Y(.16,.2,.08,r,{pos:[0,-.72,-.16],outline:.028})),a.add(Y(.28,.16,.42,t,{pos:[0,-1,-.06],outline:.042})),i&&a.add(Y(.32,.18,.2,r,{pos:[0,-.5,-.13],outline:.03})),a}function Mu(e,t,n={}){let r=!!n.bulky,i=new H,a=new H;i.add(a);let o=r?1.24:1;a.scale.setScalar(o);let s=q(t),c=q(r?2829639:0xefeaf7),l=q(e),u=q(3817312),d=J(r?0xff4d4d:0xa9f8ff),f=J(e),p=[s,c,l,u],m=ju(-1,s,c,l,r),h=ju(1,s,c,l,r);a.add(m,h),a.add(Y(r?.6:.48,.24,.34,s,{pos:[0,1.14,0],outline:.045})),a.add(Y(r?.64:.5,.14,.38,l,{pos:[0,1.22,-.02],outline:.03}));let g=Y(r?.86:.64,r?.64:.54,r?.5:.38,s,{pos:[0,1.55,0],outline:.05});a.add(g),a.add(Y(r?.7:.5,r?.42:.34,.1,c,{pos:[0,1.6,r?-.27:-.21],outline:.036})),a.add(Y(r?.14:.1,r?.24:.18,.06,f,{pos:[0,1.6,r?-.33:-.27],outline:0,shadow:!1})),a.add(Y(r?.5:.3,.09,.1,l,{pos:[0,1.8,r?-.28:-.21],outline:.028})),a.add(Y(r?.9:.7,.12,.42,u,{pos:[0,1.3,0],outline:.03})),a.add(Y(r?.56:.38,r?.5:.38,.18,u,{pos:[0,1.6,r?.3:.24],outline:.04}));for(let e of[-1,1])a.add(X(.06,.08,.16,l,{pos:[e*(r?.18:.13),1.42,r?.4:.33],seg:6,outline:.025}));for(let e of[-1,1]){let t=r?.5:.34;a.add(Y(t,r?.32:.22,r?.56:.42,l,{pos:[e*(r?.62:.48),1.78,0],rot:[0,0,-e*.2],outline:.045})),a.add(Y(t*.7,.1,r?.6:.46,c,{pos:[e*(r?.63:.49),1.93,0],rot:[0,0,-e*.2],outline:.03})),a.add(Gl(r?.11:.085,r?.42:.32,c,{pos:[e*(r?.78:.6),r?2.1:1.98,.02],rot:[0,0,-e*.5],seg:5,outline:.03}))}let _=new H;_.position.set(-(r?.56:.46),r?1.72:1.68,0),_.add(Y(r?.26:.19,.48,r?.3:.23,s,{pos:[0,-.26,0],outline:.042})),_.add(Y(r?.3:.21,.38,r?.32:.25,l,{pos:[0,-.67,0],outline:.042})),_.add(Y(r?.28:.2,.16,r?.3:.24,s,{pos:[0,-.94,0],outline:.04})),_.rotation.set(1.22,0,-.36),a.add(_);let v=new H;v.position.set(r?.56:.46,r?1.72:1.68,0),v.add(Y(r?.26:.19,.48,r?.3:.23,s,{pos:[0,-.26,0],outline:.042})),v.add(Y(r?.3:.21,.38,r?.32:.25,l,{pos:[0,-.67,0],outline:.042})),v.add(Y(r?.28:.2,.16,r?.3:.24,s,{pos:[0,-.94,0],outline:.04})),v.rotation.set(1.08,0,.2),a.add(v),a.add(X(.1,.12,.14,s,{pos:[0,1.88,0],seg:8,outline:.03}));let y=2.08;a.add(Y(r?.42:.36,r?.42:.4,r?.42:.36,c,{pos:[0,y,.02],outline:.048})),a.add(Y(r?.44:.37,r?.16:.13,.1,s,{pos:[0,2.1,r?-.23:-.19],outline:.03})),a.add(Y(r?.3:.28,r?.07:.05,.05,d,{pos:[0,2.1,r?-.29:-.25],outline:0,shadow:!1})),a.add(Y(r?.5:.4,.16,.44,s,{pos:[0,2.3200000000000003,.03],outline:.04})),a.add(Y(r?.2:.12,r?.16:.2,.3,l,{pos:[0,y+(r?.37:.4),.1],rot:[.25,0,0],outline:.03}));for(let e of[-1,1])a.add(Gl(r?.085:.065,r?.4:.34,l,{pos:[e*(r?.25:.2),y+(r?.42:.4),.02],rot:[0,0,-e*.55],seg:5,outline:.028}));let b=new H;b.position.set(r?.3:.23,r?1.42:1.4,r?-.42:-.34);let x=Y(r?.16:.12,r?.2:.17,r?.78:.64,s,{outline:.036});if(b.add(x),b.add(Y(.09,.07,r?.44:.3,l,{pos:[0,.1,r?-.1:-.08],outline:.025})),b.add(X(.032,.036,r?.44:.34,u,{pos:[0,.025,r?-.56:-.46],rot:[Math.PI/2,0,0],seg:7,outline:.026})),r){b.add(X(.05,.05,.14,l,{pos:[0,.025,-.78],rot:[Math.PI/2,0,0],seg:7,outline:.026}));let e=new H;e.position.set(-.42,1.36,-.48),e.rotation.set(.06,.2,.04),e.add(Y(.1,1.05,.7,c,{outline:.045})),e.add(Y(.13,.22,.74,l,{pos:[0,.22,0],outline:.03})),e.add(Y(.13,.08,.3,f,{pos:[0,-.05,0],outline:0,shadow:!1})),a.add(e)}else b.add(Y(.08,.22,.12,l,{pos:[0,-.16,.02],rot:[.22,0,0],outline:.028}));b.add(Y(.07,.14,.08,u,{pos:[0,-.11,.22],rot:[-.25,0,0],outline:.025})),a.add(b);let S=new dn;return S.position.set(0,.025,r?-.86:-.66),b.add(S),{root:i,rig:a,scale:o,accentHex:e,flashMats:p,parts:{legL:m,legR:h,armL:_,armR:v,gun:b,muzzle:S},spheres:Ou,isDrone:!1}}function Nu(e,t){let n=new H,r=new H;n.add(r);let i=q(t),a=q(e),o=q(0xefeaf7),s=q(3817310),c=J(e),l=J(0xfff2a8),u=[i,a,o,s];r.add(Wl(.4,i,{scale:[1,.72,1.15],pos:[0,0,.02],outline:.048})),r.add(Y(.46,.2,.5,a,{pos:[0,.16,.06],outline:.04})),r.add(Y(.24,.12,.3,o,{pos:[0,.3,.06],outline:.03}));for(let e of[-1,1])r.add(Y(.62,.11,.34,o,{pos:[e*.58,.08,.06],rot:[0,0,e*.22],outline:.04})),r.add(Y(.16,.26,.42,a,{pos:[e*.88,.1,.06],rot:[0,0,e*.22],outline:.035})),r.add(X(.11,.13,.28,s,{pos:[e*.58,-.1,.1],seg:7,outline:.035})),r.add(X(.085,.085,.06,c,{pos:[e*.58,-.26,.1],seg:7,outline:0,shadow:!1})),r.add(Y(.08,.36,.26,o,{pos:[e*.74,.34,.24],rot:[.35,0,-e*.25],outline:.03}));r.add(Kl(.2,.055,a,{pos:[0,.02,-.38],outline:.03,seg:14})),r.add(Wl(.13,l,{pos:[0,.02,-.4],outline:0,shadow:!1})),r.add(X(.035,.03,.28,s,{pos:[.3,.4,.18],rot:[.2,0,-.25],seg:6,outline:.02})),r.add(Wl(.05,c,{pos:[.34,.54,.15],outline:0,shadow:!1}));let d=new dn;return d.position.set(0,0,-.52),r.add(d),{root:n,rig:r,scale:1,accentHex:e,flashMats:u,parts:{muzzle:d,glow:c,eyeMat:l},spheres:ku,isDrone:!0}}function Pu(){let e=new H,t=new H;e.add(t);let n=q(2431803),r=q(0xece5f4),i=q(0xc72f4a),a=q(0xffc65c),o=q(4274784),s=J(0xffb347),c=J(0xff5a4a),l=[n,r,i,a,o],u=[];for(let e of[-1,1]){let o=new H;o.position.set(e*.44,1.46,0),o.add(Y(.46,.74,.54,n,{pos:[0,-.38,0],outline:.06})),o.add(Y(.52,.66,.58,r,{pos:[0,-1,-.03],outline:.06})),o.add(Y(.34,.28,.16,i,{pos:[0,-.74,-.32],outline:.045})),o.add(Y(.3,.14,.14,a,{pos:[0,-.98,-.34],outline:.04})),o.add(Y(.6,.26,.86,n,{pos:[0,-1.36,-.1],outline:.06})),o.add(Y(.3,.12,.56,i,{pos:[0,-1.2,-.3],outline:.04})),t.add(o),u.push(o)}t.add(Y(1.12,.44,.66,n,{pos:[0,1.52,0],outline:.065})),t.add(Y(.9,.3,.78,i,{pos:[0,1.72,-.02],outline:.05}));for(let e of[-1,0,1])t.add(Y(.26,.56,.2,r,{pos:[e*.42,1.3,-.34],rot:[-.12,0,e*.12],outline:.045}));t.add(Y(1.5,1.02,.96,n,{pos:[0,2.42,0],outline:.07})),t.add(Y(1.22,.74,.24,r,{pos:[0,2.5,-.5],outline:.055})),t.add(Y(.94,.2,.28,i,{pos:[0,2.86,-.5],outline:.045}));for(let e of[-1,1])t.add(Y(.3,.6,.28,i,{pos:[e*.43,2.4,-.52],rot:[0,0,-e*.2],outline:.045}));let d=new H;d.position.set(0,2.44,-.66),d.add(Kl(.33,.075,a,{pos:[0,0,0],outline:.04,seg:18})),d.add(Wl(.26,s,{outline:.045,seg:10})),t.add(d),t.add(Y(.84,.24,.74,o,{pos:[0,1.98,0],outline:.05})),t.add(Y(1,.16,.8,a,{pos:[0,1.88,0],outline:.045})),t.add(Y(1,.8,.34,o,{pos:[0,2.46,.58],outline:.055}));for(let e of[-1,1])t.add(X(.16,.2,.7,n,{pos:[e*.42,2.86,.62],seg:8,outline:.045})),t.add(X(.13,.13,.1,s,{pos:[e*.42,3.25,.62],seg:8,outline:0,shadow:!1}));let f=[];for(let e of[-1,1]){t.add(Y(.84,.58,.94,r,{pos:[e*1.06,2.94,.02],rot:[0,0,-e*.14],outline:.065})),t.add(Y(.72,.22,.86,i,{pos:[e*1.08,3.28,.02],rot:[0,0,-e*.14],outline:.05})),t.add(Y(.3,.16,.96,a,{pos:[e*1.28,2.76,0],rot:[0,0,-e*.14],outline:.04})),t.add(Gl(.16,.72,a,{pos:[e*1.42,3.52,.05],rot:[0,0,-e*.62],seg:5,outline:.045}));let o=new H;o.position.set(e*1.02,3.14,-.42),o.add(X(.19,.22,1.1,n,{pos:[0,0,-.15],rot:[Math.PI/2,0,0],seg:10,outline:.05})),o.add(X(.23,.23,.16,i,{pos:[0,0,-.42],rot:[Math.PI/2,0,0],seg:10,outline:.045})),o.add(X(.15,.15,.16,a,{pos:[0,0,-.78],rot:[Math.PI/2,0,0],seg:8,outline:.04}));let s=new dn;s.position.set(0,0,-.9),o.add(s),t.add(o),f.push(s)}let p=[];for(let e of[-1,1]){let o=new H;o.position.set(e*1.02,2.66,0),o.add(Y(.4,.7,.46,n,{pos:[0,-.38,0],outline:.06})),o.add(Y(.52,.68,.56,r,{pos:[0,-1,-.04],outline:.06})),o.add(Y(.54,.22,.58,i,{pos:[0,-.78,-.04],outline:.045})),o.add(Y(.56,.42,.6,n,{pos:[0,-1.44,-.06],outline:.06}));for(let e=0;e<3;e++)o.add(Y(.14,.16,.14,a,{pos:[-.18+e*.18,-1.46,-.36],outline:.035}));o.rotation.set(.36,0,e*.15),t.add(o),p.push(o)}t.add(X(.2,.24,.18,o,{pos:[0,2.98,0],seg:8,outline:.045})),t.add(Y(.52,.5,.52,r,{pos:[0,3.26,0],outline:.06})),t.add(Y(.54,.2,.2,n,{pos:[0,3.26,-.24],outline:.045})),t.add(Y(.4,.085,.08,c,{pos:[0,3.26,-.35],outline:0,shadow:!1})),t.add(Y(.62,.2,.62,i,{pos:[0,3.56,.02],outline:.05})),t.add(Y(.14,.3,.46,a,{pos:[0,3.72,-.1],outline:.04}));for(let e of[-1,1])t.add(Gl(.11,.95,a,{pos:[e*.34,3.98,.02],rot:[0,0,-e*.42],seg:5,outline:.04})),t.add(Gl(.07,.5,i,{pos:[e*.56,3.82,.02],rot:[0,0,-e*.85],seg:5,outline:.035}));return{root:e,rig:t,scale:1,accentHex:0xffc65c,flashMats:l,parts:{legs:u,arms:p,cannons:f,core:d,coreMat:s,eyeMat:c,muzzle:f[0]},spheres:Au,isDrone:!1}}var Fu={grunt:{name:`Kurogane Grunt`,hp:70,speed:3,radius:.46,sight:24,attackRange:25,keepDist:9,burst:3,burstGap:.115,fireGap:1.9,damage:8,hitChance:.42,score:100,dropAmmo:.32,dropMed:.16},breacher:{name:`Kurogane Breacher`,hp:210,speed:2.05,radius:.68,sight:23,attackRange:17,keepDist:6,burst:4,burstGap:.13,fireGap:2.4,damage:9,hitChance:.38,score:250,dropAmmo:.8,dropMed:.4},drone:{name:`Wasp Drone`,hp:46,speed:4.2,radius:.5,sight:26,attackRange:25,keepDist:10.5,burst:2,burstGap:.2,fireGap:1.65,damage:6,hitChance:.38,score:75,flying:!0,hoverY:2.55,dropAmmo:.2,dropMed:.08},boss:{name:`WARDEN`,hp:1500,speed:1.85,radius:1.15,sight:100,attackRange:90,keepDist:10,burst:5,burstGap:.095,fireGap:2.3,damage:9,hitChance:.34,score:1500,dropAmmo:0,dropMed:0}},Iu=new B,Lu=class{constructor(e,t,n,r,i={}){if(this.game=e,this.world=e.world,this.def=Fu[t],this.type=t,this.isBoss=t===`boss`,this.x=n,this.z=r,this.radius=this.def.radius,this.flying=!!this.def.flying,this.time=0,this.phase=Math.random()*Math.PI*2,this.world.collidesCircle(this.x,this.z,this.radius)){let e=this.world.cellOf(this.x,this.z),t=this.world.nearestFreeCell(e.c,e.r,!0),n=this.world.cellCenter(t.c,t.r);this.x=n.x,this.z=n.z}let a=this.world.theme,o;o=this.isBoss?Pu():t===`drone`?Nu(a.neon[+(a.neon.length>1)],a.enemyDark):t===`breacher`?Mu(a.key===`heaven`?0xffc65c:0xff8a3d,2366004,{bulky:!0}):Mu(a.enemyColor,a.enemyDark),this.root=o.root,this.rig=o.rig,this.parts=o.parts,this.flashMats=o.flashMats,this.scale=o.scale,this.spheres=o.spheres,this.accentHex=o.accentHex,this.isDrone=o.isDrone,this.baseYaw=i.yaw??Math.atan2(-(e.world.playerStart.x-n),-(e.world.playerStart.z-r)),i.yaw===void 0&&(this.baseYaw+=(Math.random()-.5)*.8),this.root.rotation.y=this.baseYaw,this.root.position.set(this.x,this.def.hoverY??0,this.z),this.world.root.add(this.root),this.maxHp=Math.round(this.def.hp*e.diff.enemyHp*(i.hpMult??1)),this.isBoss&&i.hp&&(this.maxHp=i.hp),this.hp=this.maxHp,this.alive=!0,this.dead=!1,this.alerted=!!i.alerted,this.stagger=0,this.flash=0,this.deathT=0,this.idleT=Math.random()*4,this.path=[],this.pathTimer=Math.random()*.3,this.fireTimer=.7+Math.random()*.8,this.burstLeft=0,this.burstTimer=0,this.walkPhase=Math.random()*6,this.moveAmt=0,this.recoil=0,this.stuckT=0,this.strafeDir=Math.random()<.5?1:-1,this.strafeTimer=1.2+Math.random()*1.8,this.shotIndex=0,this.fallSide=i.fallSide??1,this.isBoss&&(this.bossPhase=1,this.rocketTimer=4.8,this.rocketBurst=0,this.rocketGap=0,this.stompTimer=3.8,this.root.scale.setScalar(1)),this.spawnT=0}getHitSpheres(){let e=Math.cos(this.root.rotation.y),t=Math.sin(this.root.rotation.y),n=this.scale,r=this.root.position.y,i=[];for(let a of this.spheres){let o=a.o[0]*n,s=a.o[1]*n,c=a.o[2]*n;i.push({name:a.name,r:a.r*n,mult:a.mult,x:this.x+o*e+c*t,y:r+s,z:this.z-o*t+c*e})}return i}getMuzzleWorld(e=0){this.root.updateMatrixWorld(!0);let t=this.parts.muzzle;return this.isBoss&&(t=this.parts.cannons[Math.abs(e)%this.parts.cannons.length]),t.getWorldPosition(Iu).clone()}alert(){this.alerted||this.dead||(this.alerted=!0,this.pathTimer=0,this.fireTimer=.55+Math.random()*.55)}faceTowards(e,t,n,r){let i=Math.atan2(-e,-t)-this.root.rotation.y;i=Math.atan2(Math.sin(i),Math.cos(i)),this.root.rotation.y+=i*Math.min(1,n*r)}applyFlash(){let e=this.flash>0?Math.min(1,this.flash/.11):0;for(let t of this.flashMats)t.emissive.setRGB(1,1,1),t.emissiveIntensity=e*2.6}takeDamage(e,t={}){return!this.dead&&(this.hp-=e,this.flash=.11,this.alerted||this.alert(),this.hp<=0?(this.hp=0,this.die(t),!0):(!this.isBoss&&this.type!==`breacher`&&(this.stagger=Math.max(this.stagger,.15)),!1))}die(e={}){this.dead||(this.dead=!0,this.alive=!1,this.deathT=0,this.game.onEnemyKilled(this,e))}update(e){if(this.time+=e,this.spawnT<1&&(this.spawnT=Math.min(1,this.spawnT+e*3)),this.dead){this.updateDeath(e);return}if(this.flash>0&&(this.flash=Math.max(0,this.flash-e)),this.applyFlash(),this.isBoss){this.updateBoss(e);return}if(this.stagger>0){this.stagger-=e,this.updateVisual(e,!1);return}let t=this.game,n=t.player,r=this.world,i=n.pos.x-this.x,a=n.pos.z-this.z,o=Math.hypot(i,a)||.001;if(!this.alerted){let i=!n.dead&&o<this.def.sight&&r.hasLineOfSight(this.x,this.z,n.pos.x,n.pos.z);if(!n.dead&&(i||o<5.2&&t.state===`playing`)&&this.alert(),!this.alerted){this.idleT+=e,this.root.rotation.y=this.baseYaw+Math.sin(this.idleT*.55+this.phase)*.55,this.updateVisual(e,!1);return}}if(n.dead){this.updateVisual(e,!1);return}this.faceTowards(i,a,e,7);let s=r.hasLineOfSight(this.x,this.z,n.pos.x,n.pos.z),c=this.def.keepDist;if(this.pathTimer-=e,this.pathTimer<=0){let e=r.cellOf(this.x,this.z),t=r.cellOf(n.pos.x,n.pos.z);this.path=r.findPath(e.c,e.r,t.c,t.r),this.pathTimer=.5+Math.random()*.3}let l=!1,u=this.def.speed*t.diff.enemySpeed,d=0,f=0;if(!s||o>c+1.8){for(;this.path.length&&Math.hypot(this.path[0].x-this.x,this.path[0].z-this.z)<.78;)this.path.shift();this.path.length?(d=this.path[0].x-this.x,f=this.path[0].z-this.z):(d=i,f=a);let e=Math.hypot(d,f)||1;if(d/=e,f/=e,this.isDrone&&s){d+=-a/o*this.strafeDir*.42,f+=i/o*this.strafeDir*.42;let e=Math.hypot(d,f)||1;d/=e,f/=e,u*=.85}else s&&(u*=.8);l=!0}else this.isDrone?(this.strafeTimer-=e,this.strafeTimer<=0&&(this.strafeDir*=-1,this.strafeTimer=1.2+Math.random()*1.8),o<c-3.2?(d=-i/o,f=-a/o,u*=.7):(d=-a/o*this.strafeDir,f=i/o*this.strafeDir,u*=.65),l=!0):o<c-3&&(d=-i/o*.6,f=-a/o*.6,u*=.45,l=!0);if(l)for(let e of t.enemies){if(e===this||e.dead||!e.alerted)continue;let t=this.x-e.x,n=this.z-e.z,r=Math.hypot(t,n);r>.01&&r<1.4&&(d+=t/r*(1.4-r)*1.2,f+=n/r*(1.4-r)*1.2)}let p=!1;if(l){let t=this.x,n=this.z;r.moveCircle(this,d*u*e,f*u*e,this.radius),p=Math.hypot(this.x-t,this.z-n)>.004,p?this.stuckT=0:(this.stuckT+=e,this.stuckT>.35&&(this.pathTimer=0,this.path.length>1&&this.path.shift(),this.stuckT=0))}if(this.root.position.x=this.x,this.root.position.z=this.z,this.updateVisual(e,p),s&&o<this.def.attackRange){if(this.burstLeft>0)for(this.burstTimer-=e;this.burstLeft>0&&this.burstTimer<=0;)this.burstTimer+=this.def.burstGap,this.burstLeft--,t.enemyShoot(this,i,a,o,s),this.recoil=1;else this.fireTimer-=e,this.fireTimer<=0&&(this.burstLeft=this.def.burst,this.burstTimer=0,this.fireTimer=this.def.fireGap*(.85+Math.random()*.3))}else this.fireTimer=Math.max(this.fireTimer,.4)}updateVisual(e,t){this.recoil=Math.max(0,this.recoil-e*6.5);let n=+!!t;if(this.moveAmt+=(n-this.moveAmt)*Math.min(1,e*8),this.isBoss){this._visualBoss(e,t);return}if(this.isDrone){this.rig.position.y=Math.sin(this.time*2.5+this.phase)*.14,this.rig.rotation.z=-this.strafeDir*.2*this.moveAmt+Math.sin(this.time*1.7+this.phase)*.045,this.rig.rotation.x=.1*this.moveAmt+this.recoil*.09,this.rig.position.z=this.recoil*.16;return}this.walkPhase+=e*(t?this.def.speed*2.9:1.3);let r=Math.sin(this.walkPhase),i=this.parts;i.legL.rotation.x=r*.72*this.moveAmt,i.legR.rotation.x=-r*.72*this.moveAmt,i.armL.rotation.x=1.22+r*.05*this.moveAmt,i.armR.rotation.x=1.08-this.recoil*.12,this.rig.position.y=Math.abs(Math.cos(this.walkPhase))*.055*this.moveAmt+Math.sin(this.time*2.1+this.phase)*.018,this.rig.position.z=this.recoil*.085,this.rig.rotation.x=.045*this.moveAmt}_visualBoss(e,t){let n=this.parts;this.walkPhase+=e*(t?2.8:.9);let r=Math.sin(this.walkPhase);n.legs[0].rotation.x=r*.46*this.moveAmt,n.legs[1].rotation.x=-r*.46*this.moveAmt,this.rig.position.y=Math.abs(Math.cos(this.walkPhase))*.07*this.moveAmt+Math.sin(this.time*1.6+this.phase)*.035,this.rig.position.z=this.recoil*.11,this.rig.rotation.x=.045*this.moveAmt,this.rig.rotation.z=r*.03*this.moveAmt,this.bossPhase>=3?this.rig.position.x=Math.sin(this.time*46)*.014:this.rig.position.x=0;let i=1+.1*Math.sin(this.time*(this.bossPhase>=3?10:5.5));n.core.scale.setScalar(i),n.coreMat.color.setHex(this.bossPhase===3?0xff3529:this.bossPhase===2?0xff8a3a:0xffb347),n.eyeMat.color.setHex(this.bossPhase>=2?0xff2a2a:0xff5a4a)}updateBoss(e){let t=this.game,n=t.player,r=this.world,i=this.hp/this.maxHp,a=i<.32?3:i<.62?2:1;a!==this.bossPhase&&(this.bossPhase=a,this.rocketTimer=Math.min(this.rocketTimer,2),t.onBossPhase(this,a));let o=n.pos.x-this.x,s=n.pos.z-this.z,c=Math.hypot(o,s)||.001;this.faceTowards(o,s,e,2.6);let l=r.hasLineOfSight(this.x,this.z,n.pos.x,n.pos.z);if(this.pathTimer-=e,this.pathTimer<=0){let e=r.cellOf(this.x,this.z),t=r.cellOf(n.pos.x,n.pos.z);this.path=r.findPath(e.c,e.r,t.c,t.r),this.pathTimer=.9+Math.random()*.3}let u=!1,d=this.def.speed*t.diff.enemySpeed*(this.bossPhase===3?1.25:1),f=0,p=0;if(!l||c>11){for(;this.path.length&&Math.hypot(this.path[0].x-this.x,this.path[0].z-this.z)<1;)this.path.shift();this.path.length?(f=this.path[0].x-this.x,p=this.path[0].z-this.z):(f=o,p=s);let e=Math.hypot(f,p)||1;f/=e,p/=e,u=!0}let m=!1;if(u){let t=this.x,n=this.z;r.moveCircle(this,f*d*e,p*d*e,this.radius),m=Math.hypot(this.x-t,this.z-n)>.005,m||(this.pathTimer=0,this.path.length>1&&this.path.shift())}if(this.root.position.x=this.x,this.root.position.z=this.z,this.updateVisual(e,m),!n.dead){if(this.rocketBurst>0)for(this.rocketGap-=e;this.rocketBurst>0&&this.rocketGap<=0;){this.rocketGap+=.3;let e=this.rocketBurst-1;this.rocketBurst--;let r=e*2.2+this.time,i=e===0?0:2.6;t.spawnRocket(n.pos.x+Math.cos(r)*i,n.pos.z+Math.sin(r)*i)}if(this.bossPhase>=2&&(this.rocketTimer-=e,this.rocketTimer<=0&&(this.rocketBurst=this.bossPhase===3?4:3,this.rocketGap=0,this.rocketTimer=this.bossPhase===3?4.3:5.8)),this.stompTimer-=e,this.bossPhase>=2&&this.stompTimer<=0&&c<6.2&&(this.stompTimer=4.2,t.bossStomp(this)),l&&c<90){if(this.burstLeft>0)for(this.burstTimer-=e;this.burstLeft>0&&this.burstTimer<=0;)this.burstTimer+=this.def.burstGap*(this.bossPhase===3?.78:1),this.burstLeft--,t.enemyShoot(this,o,s,c,l),this.recoil=1;else this.fireTimer-=e,this.fireTimer<=0&&(this.burstLeft=this.bossPhase===3?7:5,this.burstTimer=0,this.fireTimer=this.bossPhase===3?1.4:this.bossPhase===2?1.8:2.3)}else this.fireTimer=Math.max(this.fireTimer,.3)}}updateDeath(e){this.deathT+=e;let t=this.deathT;if(this.isDrone)this.root.position.y-=e*(1.2+t*7),this.rig.rotation.x+=e*3.2,this.rig.rotation.z+=e*6.5,this.rig.rotation.y+=e*4.2,t>1.5&&(this.root.visible=!1);else{let e=1-(1-Math.min(1,t/(this.isBoss?.9:.55)))**2;this.rig.rotation.x=-e*1.45*this.fallSide,this.rig.rotation.z=e*.14,this.root.position.y=-e*.16,t>(this.isBoss?3:2.2)&&(this.root.visible=!1)}}},Ru={pistol:{id:`pistol`,slot:1,name:`KITSUNE-9`,jp:`九尾`,cls:`SIDEARM`,mag:12,infinite:!0,startReserve:0,maxReserve:0,ammoPerPickup:0,damage:27,headMult:2.25,rpm:350,auto:!1,reload:1,pellets:1,spread:.011,adsSpread:.004,range:75,recoil:.028,kick:.7,adsFov:62,color:3535615,glow:8058879,fireSound:`pistol`,hip:[.27,-.25,-.5],ads:[0,-.155,-.38],adsYaw:0},rifle:{id:`rifle`,slot:2,name:`ARASHI-30`,jp:`嵐`,cls:`ASSAULT RIFLE`,mag:30,infinite:!1,startReserve:70,maxReserve:240,ammoPerPickup:40,damage:21,headMult:1.75,rpm:630,auto:!0,reload:1.55,pellets:1,spread:.021,adsSpread:.008,range:95,recoil:.015,kick:.75,adsFov:56,color:0xff5a4d,glow:0xffb347,fireSound:`rifle`,hip:[.28,-.28,-.48],ads:[0,-.205,-.36],adsYaw:0},shotgun:{id:`shotgun`,slot:3,name:`ONI-12`,jp:`鬼`,cls:`RIOT SHOTGUN`,mag:6,infinite:!1,startReserve:18,maxReserve:54,ammoPerPickup:8,damage:13,headMult:1.35,rpm:82,auto:!1,reload:1.85,pellets:8,spread:.064,adsSpread:.045,range:26,recoil:.07,kick:1.8,adsFov:68,pump:!0,color:0xffb347,glow:0xffd166,fireSound:`shotgun`,hip:[.28,-.27,-.47],ads:[0,-.185,-.35],adsYaw:0},rail:{id:`rail`,slot:4,name:`TENGU-5`,jp:`天狗`,cls:`RAIL RIFLE`,mag:5,infinite:!1,startReserve:8,maxReserve:20,ammoPerPickup:3,damage:130,headMult:2,rpm:54,auto:!1,reload:2.1,pellets:1,spread:.005,adsSpread:6e-4,range:130,recoil:.095,kick:2.4,adsFov:34,pierce:3,scope:!0,color:0xb388ff,glow:0xd9b8ff,fireSound:`rail`,hip:[.28,-.29,-.45],ads:[0,-.195,-.34],adsYaw:0}},zu=[`pistol`,`rifle`,`shotgun`,`rail`],Bu={pistol:8058879,rifle:0xffb347,shotgun:0xffd166,rail:0xd9b8ff};function Vu(){let e=new H,t=q(2369085);q(3817315);let n=q(0xeeeae2),r=q(Ru.pistol.color),i=J(Ru.pistol.glow);e.add(Y(.085,.09,.36,n,{pos:[0,.075,-.1],outline:.035})),e.add(Y(.09,.028,.25,t,{pos:[0,.055,-.13],outline:.025})),e.add(Y(.078,.064,.2,t,{pos:[0,.012,-.02],outline:.03})),e.add(Y(.012,.02,.2,i,{pos:[.047,.08,-.11],outline:0})),e.add(Y(.012,.02,.2,i,{pos:[-.047,.08,-.11],outline:0})),e.add(X(.022,.022,.14,t,{pos:[0,.075,-.32],rot:[Math.PI/2,0,0],seg:8,outline:.025})),e.add(Y(.062,.05,.06,r,{pos:[0,.075,-.36],outline:.025}));let a=new H;a.position.set(0,-.12,.075),a.rotation.x=-.28,a.add(Y(.072,.2,.095,t,{outline:.035})),a.add(Y(.078,.035,.105,r,{pos:[0,-.095,0],outline:.02})),e.add(a),e.add(Kl(.036,.01,t,{pos:[0,-.035,-.01],rot:[0,Math.PI/2,0],arc:Math.PI,outline:.012})),e.add(Gl(.022,.065,r,{pos:[.03,.155,.035],rot:[0,0,-.2],seg:4,outline:.018})),e.add(Gl(.022,.065,r,{pos:[-.03,.155,.035],rot:[0,0,.2],seg:4,outline:.018})),e.add(Y(.016,.03,.03,t,{pos:[0,.135,-.26],outline:.012}));let o=new dn;return o.position.set(0,.075,-.4),e.add(o),{group:e,muzzle:o}}function Hu(){let e=new H,t=q(2105914),n=q(3948904),r=q(0xede8e0),i=q(0xff5a4d),a=q(0xffa63d),o=J(0xffc45c);e.add(Y(.095,.12,.38,t,{pos:[0,.03,-.04],outline:.035})),e.add(Y(.1,.05,.22,r,{pos:[0,.095,-.05],outline:.025})),e.add(Y(.086,.092,.34,r,{pos:[0,.038,-.4],outline:.035})),e.add(Y(.094,.034,.065,i,{pos:[0,.038,-.56],outline:.02})),e.add(Y(.094,.034,.035,i,{pos:[0,.038,-.33],outline:.02}));let s=new H;s.position.set(0,0,.28),s.add(Y(.075,.12,.28,r,{outline:.035})),s.add(Y(.085,.145,.055,t,{pos:[0,-.012,.15],outline:.03})),s.add(Y(.08,.03,.16,i,{pos:[0,.04,.02],outline:.02})),e.add(s),e.add(X(.02,.02,.34,t,{pos:[0,.045,-.72],rot:[Math.PI/2,0,0],seg:8,outline:.025})),e.add(X(.034,.03,.1,a,{pos:[0,.045,-.87],rot:[Math.PI/2,0,0],seg:8,outline:.025})),e.add(X(.014,.014,.22,n,{pos:[0,.085,-.68],rot:[Math.PI/2,0,0],seg:6,outline:.015}));let c=Y(.012,.085,.36,r,{pos:[0,.015,-.82],outline:.02});c.rotation.x=.02,e.add(c);let l=new H;l.position.set(0,-.115,.09),l.rotation.x=-.26,l.add(Y(.064,.17,.08,t,{outline:.03})),e.add(l);let u=new H;u.position.set(0,-.15,-.1),u.rotation.x=.24,u.add(Y(.068,.24,.105,i,{outline:.03})),u.add(Y(.075,.04,.115,t,{pos:[0,-.105,0],outline:.02})),e.add(u),e.add(Y(.07,.03,.13,n,{pos:[0,.14,-.03],outline:.025}));let d=Y(.016,.095,.05,t,{pos:[-.038,.195,-.035],outline:.02});e.add(d);let f=Y(.016,.095,.05,t,{pos:[.038,.195,-.035],outline:.02});e.add(f),e.add(Y(.095,.016,.05,i,{pos:[0,.245,-.035],outline:.02}));let p=Y(.055,.06,.008,J(0xffc45c,{transparent:!0,depthWrite:!1}),{pos:[0,.195,-.06],outline:0,shadow:!1});e.add(p),e.add(Y(.105,.035,.12,n,{pos:[0,.02,-.1],outline:.02})),e.add(Y(.012,.022,.12,o,{pos:[.054,.055,-.43],outline:0}));let m=new dn;return m.position.set(0,.045,-.93),e.add(m),{group:e,muzzle:m,holo:p}}function Uu(){let e=new H,t=q(2171704),n=q(4541038),r=q(0xff9a3d),i=q(0xffd45c),a=J(0xffd166);e.add(Y(.1,.125,.4,t,{pos:[0,.025,-.02],outline:.04})),e.add(Y(.106,.055,.2,r,{pos:[0,.075,-.12],outline:.025})),e.add(X(.036,.036,.62,n,{pos:[0,.065,-.51],rot:[Math.PI/2,0,0],seg:10,outline:.03})),e.add(X(.048,.048,.11,r,{pos:[0,.065,-.8],rot:[Math.PI/2,0,0],seg:10,outline:.03})),e.add(Y(.09,.03,.22,t,{pos:[0,.112,-.46],outline:.02})),e.add(X(.027,.027,.5,t,{pos:[0,.002,-.47],rot:[Math.PI/2,0,0],seg:8,outline:.025}));let o=new H;o.position.set(0,-.005,-.43),o.add(Y(.11,.08,.2,r,{outline:.035}));for(let e=0;e<4;e++)o.add(Y(.118,.086,.018,t,{pos:[0,0,-.07+e*.045],outline:0}));e.add(o);let s=new H;s.position.set(0,-.01,.3),s.rotation.x=.08,s.add(Y(.085,.135,.3,r,{outline:.035})),s.add(Y(.095,.16,.05,t,{pos:[0,-.01,.16],outline:.03})),s.add(Y(.092,.04,.16,i,{pos:[0,.02,0],outline:.02})),e.add(s);let c=new H;c.position.set(0,-.115,.1),c.rotation.x=-.32,c.add(Y(.07,.17,.085,t,{outline:.03})),e.add(c);for(let t=0;t<4;t++)e.add(X(.016,.016,.07,i,{pos:[.06,.005+t%2*.045,-.06-Math.floor(t/2)*.07],rot:[Math.PI/2,0,0],seg:6,outline:.012}));e.add(Gl(.03,.15,i,{pos:[-.052,.055,-.79],rot:[-.5,0,-.5],seg:5,outline:.02})),e.add(Gl(.03,.15,i,{pos:[.052,.055,-.79],rot:[-.5,0,.5],seg:5,outline:.02})),e.add(Y(.02,.03,.03,a,{pos:[0,.13,-.1],outline:0}));let l=new dn;return l.position.set(0,.065,-.89),e.add(l),{group:e,muzzle:l,pump:o}}function Wu(){let e=new H,t=q(2040120),n=q(3948904),r=q(0xebe6fa),i=q(0x9d6bff),a=q(3535615),o=J(0xe2c6ff);e.add(Y(.08,.1,.56,t,{pos:[0,.03,-.06],outline:.035})),e.add(Y(.088,.052,.26,r,{pos:[0,.075,0],outline:.025})),e.add(Y(.086,.03,.12,i,{pos:[0,.04,-.27],outline:.02}));let s=new H;s.position.set(0,0,.3),s.add(Y(.07,.11,.3,r,{outline:.035})),s.add(Y(.085,.15,.05,t,{pos:[0,-.02,.16],outline:.03})),s.add(Y(.06,.065,.12,t,{pos:[0,-.055,.06],outline:.02})),s.add(Y(.09,.035,.1,i,{pos:[0,.035,.03],outline:.02})),e.add(s);for(let t of[-.028,.028])e.add(Y(.022,.028,.72,n,{pos:[t,.045,-.64],outline:.022})),e.add(Y(.024,.02,.1,i,{pos:[t,.082,-.92],outline:.02}));for(let t=0;t<4;t++){let n=-.4-t*.14;e.add(Y(.118,.11,.045,i,{pos:[0,.045,n],outline:.025})),e.add(Y(.124,.04,.022,o,{pos:[0,.045,n],outline:0,shadow:!1}))}e.add(Y(.06,.035,.18,n,{pos:[0,.13,-.08],outline:.02})),e.add(X(.046,.04,.28,t,{pos:[0,.19,-.1],rot:[Math.PI/2,0,0],seg:12,outline:.028})),e.add(X(.05,.05,.045,i,{pos:[0,.19,-.24],rot:[Math.PI/2,0,0],seg:12,outline:.02})),e.add(X(.044,.048,.04,t,{pos:[0,.19,.04],rot:[Math.PI/2,0,0],seg:12,outline:.02})),e.add(X(.036,.036,.008,J(0x9be8ff),{pos:[0,.19,.063],rot:[Math.PI/2,0,0],seg:12,outline:0,shadow:!1})),e.add(Y(.02,.11,.025,n,{pos:[-.07,-.015,-.74],rot:[0,0,.35],outline:.018})),e.add(Y(.02,.11,.025,n,{pos:[.07,-.015,-.74],rot:[0,0,-.35],outline:.018}));let c=new H;c.position.set(0,-.12,.1),c.rotation.x=-.25,c.add(Y(.062,.17,.08,t,{outline:.03})),e.add(c);let l=new H;l.position.set(0,-.115,-.06),l.rotation.x=.12,l.add(Y(.06,.17,.1,t,{outline:.03})),l.add(Y(.068,.03,.108,i,{pos:[0,-.075,0],outline:.018})),e.add(l),e.add(Y(.01,.022,.2,a,{pos:[.045,.035,-.2],outline:0}));let u=new dn;return u.position.set(0,.045,-1),e.add(u),{group:e,muzzle:u}}function Gu(){let e=new H;e.name=`viewmodels`;let t={},n={pistol:Vu,rifle:Hu,shotgun:Uu,rail:Wu};for(let r of zu){let i=n[r]();i.group.visible=!1,i.group.position.set(...Ru[r].hip),e.add(i.group),t[r]=i}return{root:e,models:t}}function Ku(e){let t=(e===`rifle`?Hu():e===`shotgun`?Uu():e===`rail`?Wu():Vu()).group;return t.scale.setScalar(1.55),t}var qu={ammo:{label:`AMMO`,color:0xffd45c,beam:0xffc247},ammoBig:{label:`AMMO CACHE`,color:0xffb347,beam:0xff9f3d},med:{label:`MEDKIT`,color:8257458,beam:5436826},armor:{label:`PLATE`,color:7334143,beam:3528447}};function Ju(e,t){let n=document.createElement(`canvas`);n.width=320,n.height=92;let r=n.getContext(`2d`);r.clearRect(0,0,n.width,n.height),r.beginPath(),r.moveTo(26,12),r.lineTo(312,12),r.lineTo(294,80),r.lineTo(8,80),r.closePath(),r.fillStyle=`rgba(8,7,22,0.86)`,r.fill(),r.strokeStyle=t,r.lineWidth=5,r.stroke(),r.fillStyle=t,r.font=`700 46px "Bebas Neue", "Rajdhani", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,160,48);let i=new mi(n);i.colorSpace=Be;let a=new Er({map:i,transparent:!0,depthWrite:!1,fog:!1}),o=new W(new ki(1.55,.445),a);return o.renderOrder=7,o}function Yu(e,t){let n=new H;if(e===`weapon`){let e=Ku(t);return e.rotation.y=Math.PI/2,e.rotation.z=.14,n.add(e),n.scale.setScalar(1.15),n}if(e===`ammo`||e===`ammoBig`){let t=e===`ammoBig`,r=t?1.25:1,i=q(2303551),a=q(t?0xff9f3d:4872778),o=J(0xffd45c),s=q(0xf1ece2),c=Y(.9*r,.46*r,.58*r,a,{outline:.04});n.add(c),n.add(Y(.94*r,.1*r,.62*r,i,{pos:[0,.25*r,0],outline:.035})),n.add(Y(.22*r,.48*r,.6*r,o,{pos:[0,0,0],outline:0,shadow:!1})),n.add(Y(.94*r,.12*r,.63*r,i,{pos:[0,-.1*r,0],outline:.03}));for(let e of[-.3,.3])n.add(Y(.12*r,.16*r,.1*r,s,{pos:[e*r,.04*r,.3*r],outline:.025}));if(t){for(let e=0;e<3;e++)n.add(X(.055,.055,.3,o,{pos:[-.3+e*.3,.42,-.12+e*.1],rot:[0,0,Math.PI/2],seg:6,outline:.02}));n.add(Y(1.02,.07,.66,J(0xffd45c),{pos:[0,-.22,0],outline:0,shadow:!1}))}return n}if(e===`med`){let e=q(0xf2efe9),t=q(8257458),r=q(1975096),i=J(0xff4f7a);return n.add(Y(.72,.46,.5,e,{outline:.045})),n.add(Y(.78,.1,.56,r,{pos:[0,.25,0],outline:.035})),n.add(Y(.3,.1,.05,i,{pos:[0,0,.26],outline:0})),n.add(Y(.1,.3,.05,i,{pos:[0,0,.26],outline:0})),n.add(Y(.74,.06,.52,t,{pos:[0,-.14,0],outline:0,shadow:!1})),n.add(Y(.2,.1,.08,r,{pos:[0,.3,0],outline:.03})),n}if(e===`armor`){let e=q(3524840),t=q(0xf1ecff),r=q(1843768),i=J(9434367);return n.add(Y(.86,.72,.18,e,{outline:.05})),n.add(Y(.96,.24,.24,t,{pos:[0,.28,0],outline:.04})),n.add(Y(.56,.16,.22,r,{pos:[0,-.32,0],outline:.035})),n.add(Y(.12,.52,.22,i,{pos:[0,0,0],outline:0,shadow:!1})),n.add(Y(.58,.1,.22,r,{pos:[0,.06,0],outline:.03})),n}return n}var Xu=class{constructor(e,t){this.game=e,this.world=e.world,this.type=t.type,this.weaponId=t.weapon||null,this.x=t.x,this.z=t.z,this.taken=!1,this.bobPhase=Math.random()*Math.PI*2;let n,r,i,a;if(this.type===`weapon`){let e=Ru[this.weaponId];n=Bu[this.weaponId],r=n,i=e.name,a=`#`+n.toString(16).padStart(6,`0`)}else{let e=qu[this.type];n=e.color,r=e.beam,i=e.label,a=`#`+n.toString(16).padStart(6,`0`)}this.color=n,this.root=new H,this.root.position.set(this.x,0,this.z),this.model=Yu(this.type,this.weaponId);let o=this.type===`weapon`;this.baseY=o?1.15:.75,this.model.position.y=this.baseY,this.root.add(this.model);let s=new Er({color:r,transparent:!0,opacity:.24,blending:2,depthWrite:!1,side:2,fog:!1}),c=new W(new bi(.05,.34,3.4,10,1,!0),s);c.position.y=1.7,this.root.add(c),this.beamMat=s;let l=new Er({color:n,transparent:!0,opacity:.85,blending:2,depthWrite:!1,fog:!1}),u=new W(new Ai(.62,.74,22),l);u.rotation.x=-Math.PI/2,u.position.y=.06,this.root.add(u),this.ring=u;let d=new Er({color:n,transparent:!0,opacity:.65,blending:2,depthWrite:!1,fog:!1}),f=new W(new Mi(.42,.025,5,20),d);f.rotation.x=Math.PI/2,f.position.y=o?.95:.55,this.root.add(f),this.ring2=f,this.label=Ju(i,a),this.label.position.y=o?2.25:1.62,this.root.add(this.label),this.world.root.add(this.root)}update(e,t,n){if(this.taken)return;this.bobPhase+=e;let r=Math.sin(t*2.2+this.bobPhase)*.12;this.model.position.y=this.baseY+r,this.model.rotation.y+=e*(this.type===`weapon`?.9:.55),(this.type===`med`||this.type===`armor`)&&(this.model.rotation.y=Math.sin(t*1.3+this.bobPhase)*.35),this.ring.rotation.z=t*.6;let i=1+.08*Math.sin(t*3+this.bobPhase);this.ring.scale.setScalar(i),this.beamMat.opacity=.18+.08*Math.sin(t*2.6+this.bobPhase),n&&this.label.quaternion.copy(n.quaternion)}collect(){this.taken||(this.taken=!0,this.root.visible=!1)}},Zu=class{constructor(){this.ctx=null,this.master=null,this.sfxBus=null,this.musicBus=null,this.noiseBuf=null,this.muted=!1,this.music=null,this.volume=.85}init(){if(this.ctx){this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{});return}let e=window.AudioContext||window.webkitAudioContext;if(e)try{this.ctx=new e;let t=this.ctx;this.master=t.createGain(),this.master.gain.value=this.muted?0:this.volume;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.knee.value=18,n.ratio.value=6,n.attack.value=.004,n.release.value=.22,this.master.connect(n),n.connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.gain.value=.9,this.sfxBus.connect(this.master),this.musicBus=t.createGain(),this.musicBus.gain.value=.46,this.musicBus.connect(this.master);let r=Math.floor(t.sampleRate*2),i=t.createBuffer(1,r,t.sampleRate),a=i.getChannelData(0);for(let e=0;e<r;e++)a[e]=Math.random()*2-1;this.noiseBuf=i}catch{this.ctx=null}}setMuted(e){this.muted=!!e,this.master&&this.master.gain.setTargetAtTime(this.muted?0:this.volume,this.ctx.currentTime,.03)}_tone(e){if(this.ctx)try{let t=this.ctx,n=t.currentTime+(e.delay||0),r=t.createOscillator(),i=t.createGain();r.type=e.type||`sine`,r.frequency.setValueAtTime(Math.max(20,e.freq),n),e.freqEnd&&r.frequency.exponentialRampToValueAtTime(Math.max(20,e.freqEnd),n+e.dur),e.detune&&(r.detune.value=e.detune);let a=e.gain??.2,o=e.attack??.004;i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,a),n+o),i.gain.exponentialRampToValueAtTime(1e-4,n+e.dur);let s=r;if(e.lp){let n=t.createBiquadFilter();n.type=`lowpass`,n.frequency.value=e.lp,n.Q.value=e.q??.8,s.connect(n),s=n}s.connect(i),i.connect(e.bus||this.sfxBus),r.start(n),r.stop(n+e.dur+.05)}catch{}}_noise(e){if(this.ctx&&this.noiseBuf)try{let t=this.ctx,n=t.currentTime+(e.delay||0),r=t.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0,r.playbackRate.value=e.rate??1;let i=t.createBiquadFilter();i.type=e.type||`bandpass`,i.frequency.setValueAtTime(e.freq??1200,n),e.freqEnd&&i.frequency.exponentialRampToValueAtTime(Math.max(30,e.freqEnd),n+e.dur),i.Q.value=e.q??.8;let a=t.createGain(),o=e.gain??.3,s=e.attack??.003;a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,o),n+s),a.gain.exponentialRampToValueAtTime(1e-4,n+e.dur),r.connect(i),i.connect(a),a.connect(e.bus||this.sfxBus),r.start(n,Math.random()*1.5),r.stop(n+e.dur+.05)}catch{}}play(e,t={}){if(!this.ctx)return;let n=t.rate??1,r=t.vol??1;switch(e){case`pistol`:this._noise({dur:.11,freq:1500*n,type:`highpass`,gain:.42*r}),this._tone({type:`square`,freq:190*n,freqEnd:70,dur:.09,gain:.28*r,lp:1200}),this._noise({dur:.16,freq:500,freqEnd:180,type:`lowpass`,gain:.25*r,delay:.01});break;case`rifle`:this._noise({dur:.085,freq:1700*n,type:`bandpass`,q:.7,gain:.36*r}),this._tone({type:`sawtooth`,freq:150*n,freqEnd:48,dur:.07,gain:.24*r,lp:900}),this._noise({dur:.14,freq:420,freqEnd:160,type:`lowpass`,gain:.2*r,delay:.01});break;case`shotgun`:this._noise({dur:.34,freq:1300*n,freqEnd:240,type:`lowpass`,gain:.85*r}),this._noise({dur:.1,freq:3200,type:`highpass`,gain:.35*r}),this._tone({type:`sine`,freq:110*n,freqEnd:34,dur:.26,gain:.6*r});break;case`rail`:this._tone({type:`sawtooth`,freq:2400*n,freqEnd:140,dur:.3,gain:.3*r,lp:3500}),this._noise({dur:.24,freq:3e3,freqEnd:600,type:`bandpass`,q:1.4,gain:.32*r}),this._tone({type:`sine`,freq:72,freqEnd:28,dur:.42,gain:.55*r}),this._tone({type:`triangle`,freq:1500,freqEnd:300,dur:.16,gain:.14*r,delay:.02});break;case`empty`:this._tone({type:`square`,freq:900,freqEnd:500,dur:.035,gain:.08*r});break;case`reloadStart`:this._tone({type:`square`,freq:380,freqEnd:220,dur:.05,gain:.1*r}),this._noise({dur:.05,freq:2400,type:`bandpass`,gain:.1*r,delay:.03});break;case`reloadEnd`:this._tone({type:`square`,freq:520,freqEnd:780,dur:.05,gain:.11*r}),this._noise({dur:.06,freq:3e3,type:`bandpass`,gain:.14*r,delay:.04}),this._tone({type:`square`,freq:880,freqEnd:1200,dur:.05,gain:.08*r,delay:.09});break;case`pump`:this._noise({dur:.06,freq:1800,type:`bandpass`,q:2,gain:.18*r}),this._noise({dur:.07,freq:1300,type:`bandpass`,q:2,gain:.2*r,delay:.13});break;case`switch`:this._noise({dur:.07,freq:2200,type:`bandpass`,q:1.5,gain:.12*r}),this._tone({type:`square`,freq:300,freqEnd:460,dur:.05,gain:.06*r,delay:.04});break;case`hit`:this._tone({type:`triangle`,freq:1050,freqEnd:820,dur:.05,gain:.16*r}),this._noise({dur:.035,freq:2400,type:`bandpass`,gain:.1*r});break;case`headshot`:this._tone({type:`triangle`,freq:1650,freqEnd:1250,dur:.09,gain:.2*r}),this._tone({type:`sine`,freq:2300,freqEnd:1900,dur:.1,gain:.1*r,delay:.02}),this._noise({dur:.04,freq:3200,type:`bandpass`,gain:.12*r});break;case`kill`:this._tone({type:`triangle`,freq:780,freqEnd:1100,dur:.07,gain:.2*r}),this._tone({type:`triangle`,freq:1180,freqEnd:1560,dur:.12,gain:.18*r,delay:.06});break;case`enemyShoot`:this._noise({dur:.07,freq:2100*n,freqEnd:900,type:`bandpass`,q:1.6,gain:.16*r}),this._tone({type:`square`,freq:330*n,freqEnd:140,dur:.06,gain:.07*r});break;case`bossShoot`:this._noise({dur:.16,freq:900*n,freqEnd:240,type:`lowpass`,gain:.34*r}),this._tone({type:`sawtooth`,freq:140*n,freqEnd:42,dur:.18,gain:.28*r,lp:700});break;case`hurt`:this._noise({dur:.18,freq:520,freqEnd:160,type:`lowpass`,gain:.42*r}),this._tone({type:`sine`,freq:140,freqEnd:60,dur:.16,gain:.34*r});break;case`armorHit`:this._noise({dur:.1,freq:2800,freqEnd:1400,type:`bandpass`,q:2,gain:.2*r}),this._tone({type:`square`,freq:700,freqEnd:380,dur:.07,gain:.1*r});break;case`explosion`:this._noise({dur:.9,freq:900,freqEnd:60,type:`lowpass`,gain:.9*r}),this._tone({type:`sine`,freq:95,freqEnd:24,dur:.8,gain:.75*r}),this._noise({dur:.25,freq:2200,freqEnd:500,type:`bandpass`,gain:.3*r});break;case`farBoom`:this._noise({dur:1.6,freq:420,freqEnd:45,type:`lowpass`,gain:.85*r}),this._tone({type:`sine`,freq:70,freqEnd:22,dur:1.3,gain:.65*r});break;case`rocket`:this._noise({dur:.8,freq:300,freqEnd:2600,type:`bandpass`,q:2.5,gain:.22*r,attack:.2}),this._tone({type:`sawtooth`,freq:110,freqEnd:420,dur:.75,gain:.1*r,attack:.15});break;case`stomp`:this._tone({type:`sine`,freq:120,freqEnd:28,dur:.55,gain:.7*r}),this._noise({dur:.4,freq:700,freqEnd:80,type:`lowpass`,gain:.55*r});break;case`pickup`:this._tone({type:`triangle`,freq:660,dur:.09,gain:.16*r}),this._tone({type:`triangle`,freq:990,dur:.11,gain:.16*r,delay:.07}),this._tone({type:`triangle`,freq:1320,dur:.16,gain:.14*r,delay:.14});break;case`weaponPickup`:this._tone({type:`square`,freq:440,freqEnd:660,dur:.1,gain:.1*r}),this._tone({type:`triangle`,freq:880,dur:.12,gain:.16*r,delay:.08}),this._tone({type:`triangle`,freq:1320,dur:.2,gain:.15*r,delay:.15});break;case`heal`:this._tone({type:`sine`,freq:520,freqEnd:880,dur:.2,gain:.14*r}),this._tone({type:`sine`,freq:780,freqEnd:1180,dur:.24,gain:.12*r,delay:.1});break;case`step`:this._noise({dur:.05,freq:260+Math.random()*120,type:`lowpass`,gain:.085*r});break;case`jump`:this._tone({type:`sine`,freq:180,freqEnd:300,dur:.1,gain:.08*r});break;case`land`:this._noise({dur:.09,freq:200,type:`lowpass`,gain:.2*r});break;case`ui`:this._tone({type:`square`,freq:920,freqEnd:1100,dur:.035,gain:.05*r});break;case`select`:this._tone({type:`triangle`,freq:660,freqEnd:990,dur:.09,gain:.11*r});break;case`confirm`:this._tone({type:`triangle`,freq:520,dur:.08,gain:.12*r}),this._tone({type:`triangle`,freq:780,dur:.1,gain:.12*r,delay:.07}),this._tone({type:`triangle`,freq:1040,dur:.18,gain:.12*r,delay:.14});break;case`deny`:this._tone({type:`square`,freq:200,freqEnd:140,dur:.14,gain:.1*r});break;case`radio`:this._noise({dur:.09,freq:2400,type:`bandpass`,q:3,gain:.08*r}),this._tone({type:`sine`,freq:1250,dur:.05,gain:.05*r,delay:.03});break;case`alarm`:for(let e=0;e<3;e++)this._tone({type:`square`,freq:740,dur:.18,gain:.09*r,delay:e*.32,lp:1800}),this._tone({type:`square`,freq:560,dur:.18,gain:.09*r,delay:e*.32+.16,lp:1800});break;case`missile`:this._noise({dur:2,freq:500,freqEnd:2800,type:`bandpass`,q:3,gain:.3*r,attack:1.6}),this._tone({type:`sawtooth`,freq:220,freqEnd:900,dur:1.9,gain:.07*r,attack:1.4});break;case`sniper`:this._noise({dur:.18,freq:3200,freqEnd:600,type:`highpass`,gain:.5*r}),this._tone({type:`sine`,freq:220,freqEnd:50,dur:.22,gain:.35*r});break;case`rocketImpact`:this._tone({type:`sawtooth`,freq:200,freqEnd:900,dur:.7,gain:.18*r,attack:.5}),this._noise({dur:.8,freq:400,freqEnd:3e3,type:`bandpass`,q:3,gain:.35*r,attack:.55});break;case`rotor`:this._noise({dur:1.2,freq:180,type:`lowpass`,gain:.3*r,attack:.2});for(let e=0;e<8;e++)this._noise({dur:.05,freq:240,type:`lowpass`,gain:.2*r,delay:e*.14});break;case`hologram`:this._tone({type:`sawtooth`,freq:310,freqEnd:180,dur:.9,gain:.08*r,lp:1400,attack:.1}),this._tone({type:`square`,freq:1240,freqEnd:620,dur:.5,gain:.05*r,delay:.15}),this._noise({dur:.5,freq:2800,freqEnd:900,type:`bandpass`,q:4,gain:.1*r});break;case`bossRoar`:this._tone({type:`sawtooth`,freq:82,freqEnd:46,dur:1.4,gain:.5*r,lp:500,attack:.08}),this._tone({type:`square`,freq:61,freqEnd:38,dur:1.3,gain:.28*r,lp:380,attack:.08}),this._noise({dur:1.2,freq:320,freqEnd:120,type:`lowpass`,gain:.4*r,attack:.06});break;case`death`:this._tone({type:`sawtooth`,freq:300,freqEnd:50,dur:1.2,gain:.2*r,lp:900}),this._noise({dur:.9,freq:600,freqEnd:80,type:`lowpass`,gain:.35*r});break;case`fireCrackle`:for(let e=0;e<7;e++)this._noise({dur:.05+Math.random()*.07,freq:1400+Math.random()*2200,type:`bandpass`,q:1.2,gain:(.1+Math.random()*.14)*r,delay:e*.09+Math.random()*.05});this._noise({dur:1,freq:420,type:`lowpass`,gain:.18*r,attack:.25});break;case`trainBrake`:this._tone({type:`sawtooth`,freq:1650,freqEnd:520,dur:1.1,gain:.12*r,lp:2600,attack:.03}),this._noise({dur:1.3,freq:2600,freqEnd:900,type:`bandpass`,q:4,gain:.26*r,attack:.04}),this._tone({type:`sine`,freq:90,freqEnd:40,dur:.6,gain:.4*r,delay:.55});break;case`boatEngine`:this._tone({type:`sawtooth`,freq:62,freqEnd:88,dur:1.4,gain:.24*r,lp:340,attack:.25}),this._tone({type:`square`,freq:31,dur:1.4,gain:.16*r,lp:180,attack:.2}),this._noise({dur:1.4,freq:320,type:`lowpass`,gain:.24*r,attack:.3})}}startMusic(e,t=`normal`){if(!this.ctx)return;this.stopMusic();let n={bpm:e.bpm,root:e.root,mode:e.mode,style:e.style},r=t===`boss`?Math.min(168,e.bpm+26):t===`ending`?84:e.bpm,i={bpm:r,root:n.root,mode:n.mode,style:t===`boss`?`boss`:t===`ending`?`ending`:n.style,mood:t,step:0,nextTime:this.ctx.currentTime+.08,timer:null,stopped:!1},a=60/r/4;i.beat=a;let o=()=>{if(!i.stopped&&this.ctx)try{for(;i.nextTime<this.ctx.currentTime+.14;)this._scheduleStep(i),i.step++,i.nextTime+=a}catch{}};i.timer=setInterval(o,40),this.music=i,o()}stopMusic(){this.music&&=(this.music.stopped=!0,clearInterval(this.music.timer),null)}_noteFreq(e,t){return e.root*2**(t/12)}_mnote(e,t,n,r,i,a,o={}){if(!this.ctx)return;let s=this.ctx,c=e.nextTime,l=s.createOscillator(),u=s.createGain(),d=s.createBiquadFilter();l.type=i,l.frequency.value=this._noteFreq(e,n),o.detune&&(l.detune.value=o.detune),d.type=o.filter||`lowpass`,d.frequency.setValueAtTime(o.cut??900,c),o.cutEnd&&d.frequency.exponentialRampToValueAtTime(o.cutEnd,c+r),d.Q.value=o.q??.9,u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(3e-4,a),c+(o.attack??.008)),u.gain.exponentialRampToValueAtTime(1e-4,c+r),l.connect(d),d.connect(u),u.connect(this.musicBus),l.start(c),l.stop(c+r+.03)}_mdrum(e,t,n,r={}){if(!this.ctx||!this.noiseBuf)return;let i=this.ctx,a=e.nextTime;if(t===`kick`){let e=i.createOscillator(),t=i.createGain();e.type=`sine`,e.frequency.setValueAtTime(r.f0??150,a),e.frequency.exponentialRampToValueAtTime(42,a+.11),t.gain.setValueAtTime(n,a),t.gain.exponentialRampToValueAtTime(1e-4,a+(r.dur??.16)),e.connect(t),t.connect(this.musicBus),e.start(a),e.stop(a+.2)}else{let e=i.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0,e.playbackRate.value=r.rate??1;let o=i.createBiquadFilter();o.type=t===`snare`?`bandpass`:`highpass`,o.frequency.value=t===`snare`?r.freq??1800:r.freq??7e3,t===`snare`&&(o.Q.value=.7);let s=i.createGain(),c=r.dur??(t===`snare`?.14:.035);if(s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(n,a+.002),s.gain.exponentialRampToValueAtTime(1e-4,a+c),e.connect(o),o.connect(s),s.connect(this.musicBus),e.start(a,Math.random()),e.stop(a+c+.02),t===`snare`){let e=i.createOscillator(),t=i.createGain();e.type=`triangle`,e.frequency.setValueAtTime(190,a),e.frequency.exponentialRampToValueAtTime(110,a+.08),t.gain.setValueAtTime(n*.6,a),t.gain.exponentialRampToValueAtTime(1e-4,a+.09),e.connect(t),t.connect(this.musicBus),e.start(a),e.stop(a+.12)}}}_scheduleStep(e){let t=e.step%16,n=Math.floor(e.step/16),r=e.mode,i=e.style,a={neon:[0,0,-2,-4],chase:[0,0,3,-2],stealth:[0,0,5,3],bazaar:[0,0,1,-2],finale:[0,0,-2,-4],boss:[0,0,1,-2],ending:[0,4,5,2]},o=(a[i]||a.neon)[n%4],s=e=>r[(e%r.length+r.length)%r.length],c=o-12,l={neon:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0],chase:[1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0],stealth:[0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0],bazaar:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],finale:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],boss:[1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0],ending:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}[i],u={neon:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],chase:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],stealth:[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0],bazaar:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],finale:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0],boss:[0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,1],ending:[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0]}[i],d={neon:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],chase:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,0],stealth:[1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0],bazaar:[1,0,0,1,0,1,0,0,1,0,1,0,0,1,0,1],finale:[1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1],boss:[1,1,0,1,1,0,1,1,0,1,1,0,1,1,0,1],ending:[1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0]}[i],f={neon:[1,0,0,1,0,0,1,0,1,0,0,1,0,0,1,0],chase:[1,1,0,1,1,0,1,1,1,0,1,1,0,1,1,0],stealth:[1,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0],bazaar:[1,0,1,0,0,1,1,0,0,1,0,1,1,0,0,1],finale:[1,0,1,1,0,1,0,1,1,0,1,0,1,1,0,1],boss:[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],ending:[1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,1]}[i];l[t]&&this._mdrum(e,`kick`,i===`ending`?.34:.5,{f0:i===`boss`?170:148}),u[t]&&this._mdrum(e,`snare`,i===`ending`?.12:.26,{freq:i===`boss`?2100:1700});let p=t%4==2?.11:t%2==0?.06:.035;if(i!==`ending`&&(t%2==0||i===`chase`||i===`boss`)&&this._mdrum(e,`hat`,p*(e.mood===`boss`?1.2:1),{dur:.03}),d[t]){let n=t===6||t===14?12:0;this._mnote(e,t,c+n,e.beat*(i===`stealth`?3.5:1.75),`sawtooth`,i===`ending`?.12:.2,{filter:`lowpass`,cut:i===`boss`?760:520,cutEnd:180,q:2.4})}if(f[t]){let r=[0,2,1,3,2,4,1,2],a=r[(e.step+n*3)%r.length],c=i===`stealth`?24:12,l=i===`ending`?.06:e.mood===`boss`?.055:.048;this._mnote(e,t,o+s(a)+c,e.beat*1.3,i===`boss`?`sawtooth`:`triangle`,l,{filter:`lowpass`,cut:i===`stealth`?4200:2600,cutEnd:900,q:1.2,detune:i===`boss`?-6:0})}if(t===0)for(let n of[0,2,4])this._mnote(e,t,o+s(n)+12,e.beat*15,`triangle`,i===`ending`?.06:.038,{filter:`lowpass`,cut:1600,q:.6,attack:.25});(i===`boss`||i===`finale`)&&t===12&&n%2==1&&this._mnote(e,t,o+s(0)+12,e.beat*2.5,`sawtooth`,.06,{filter:`lowpass`,cut:2200,cutEnd:500,q:1.4})}};function Q(e,t,n,r,i=[0,0,0],a=[0,0,0],o=.05,s=!0){return Y(e,t,n,r,{pos:i,rot:a,outline:o,shadow:s})}function Qu(e,t,n,r,i=[0,0,0],a=[0,0,0],o=10,s=.05,c=!0){return X(e,t,n,r,{pos:i,rot:a,seg:o,outline:s,shadow:c})}function $u(e,t,n=[0,0,0],r=[1,1,1],i=.04){return Wl(e,t,{pos:n,scale:r,outline:i})}function ed(e,t=.9,n=!0){return new Er({color:e,transparent:!0,opacity:t,depthWrite:!1,fog:!1,blending:n?2:1,side:2})}function td(e,t,n,r=.16){let i=ed(n,r),a=new W(new xi(e,t,18,1,!0),i);return a.position.y=-t/2,a}function nd(e=3535615){let t=new H,n=q(1712960),r=q(2898529),i=q(0xb9c6e2),a=q(e),o=J(8058879);J(0xffd58a);let s=J(0xff3355),c=J(5111706);t.add(Q(2.9,2.3,5.6,r,[0,0,.2],[0,0,0],.09)),t.add(Q(2.5,1.5,2.2,r,[0,-.35,-2.9],[-.12,0,0],.09)),t.add(Q(2.2,1,1.9,n,[0,.55,-2.55],[-.22,0,0],.07)),t.add(Q(2.28,.72,1.1,o,[0,.6,-3.05],[-.3,0,0],0)),t.add(Q(2.96,.3,4.6,i,[0,.55,.4],[0,0,0],.04)),t.add(Q(2.4,.42,1.6,a,[0,-.82,1.2],[0,0,0],.045));for(let e of[-1,1])t.add(Q(.95,.95,2.6,n,[e*1.82,.55,.5],[0,0,0],.06)),t.add(Qu(.42,.5,.5,i,[e*1.82,.55,-.95],[Math.PI/2,0,0],8,.04)),t.add(Qu(.34,.34,.06,J(0x9ff6ff),[e*1.82,.55,-1.22],[Math.PI/2,0,0],8,0,!1));t.add(Q(.95,.85,4.4,r,[0,.55,5.2],[.05,0,0],.07)),t.add(Q(.95,.6,1.3,n,[0,.85,7.25],[0,0,0],.06));let l=Q(.22,2.3,1.35,r,[0,1.85,7.25],[-.28,0,0],.06);t.add(l),t.add(Q(.26,.55,1.4,a,[0,2.9,7.55],[-.28,0,0],.045));let u=new H;u.position.set(.42,1.75,7.5);for(let e=0;e<2;e++)u.add(Q(.06,2.5,.22,i,[0,0,0],[e*Math.PI/2,0,0],.02));t.add(u),t.add(Qu(.26,.34,.55,n,[0,1.45,.2],[0,0,0],8,.05));let d=new H;d.position.set(0,1.8,.2);for(let e=0;e<4;e++){let t=Q(11.6,.07,.44,n,[0,0,0],[0,e*Math.PI/4,0],.02);d.add(t),d.add(Q(.5,.13,.34,a,[5.6,0,0],[0,e*Math.PI/4,0],.02)),d.children[d.children.length-1].position.set(Math.cos(e*Math.PI/4)*5.5,0,-Math.sin(e*Math.PI/4)*5.5)}t.add(d);let f=new W(new yi(5.9,36),ed(0xbcd8ff,.07,!0));f.rotation.x=-Math.PI/2,f.position.set(0,1.86,.2),t.add(f);for(let e of[-1,1])t.add(Qu(.08,.08,4.6,n,[e*1.55,-1.85,.2],[Math.PI/2,0,0],6,.03)),t.add(Qu(.06,.06,.9,n,[e*1.4,-1.5,-1.3],[0,0,e*.32],6,.03)),t.add(Qu(.06,.06,.9,n,[e*1.4,-1.5,1.5],[0,0,e*.32],6,.03));let p=new W(new ki(1.15,1.05),new Er({color:0xffe0a0,fog:!1}));p.position.set(1.47,.15,1.15),p.rotation.y=Math.PI/2,t.add(p),t.add($u(.13,s,[-1.55,.35,0],[1,1,1],0)),t.add($u(.13,c,[1.55,.35,0],[1,1,1],0)),t.add($u(.16,J(0xffffff),[0,3,7.55],[1,1,1],0)),t.add($u(.2,J(0xfff1b8),[0,-1.3,-3.5],[1,1,1],.03));let m=td(2.8,11,0xd8f4ff,.15);m.position.set(0,-1.35,-3.2),m.rotation.x=-.22,t.add(m);let h=new Da(0xfff0c8,70,26,2);h.position.set(.8,-1,2.2),t.add(h);let g=new Da(e,26,18,2);return g.position.set(0,0,0),t.add(g),{group:t,rotor:d,tailRotor:u,beam:m,spot:h,door:p,nav:g}}function rd(e,t,n){let r=new H,i=q(1841208),a=q(e===0?3813230:3090524),o=q(0xf0e6dc),s=q(t),c=J(0xffd27a),l=J(9431295);r.add(Q(9.6,2.35,2.75,a,[0,1.3,0],[0,0,0],.08)),r.add(Q(9.2,.55,2.5,i,[0,.12,0],[0,0,0],.06)),r.add(Q(9.3,.35,2.85,o,[0,2.2,0],[0,0,0],.05)),r.add(Q(8.8,.18,2.8,s,[0,.72,0],[0,0,0],.03));for(let e=0;e<7;e++){let t=Q(.95,.62,.08,c,[-3.9+e*1.3,1.62,1.385],[0,0,0],0,!1);r.add(t)}for(let t=0;t<5;t++){let n=-3.3+t*1.5;(e!==0||t!==4)&&r.add(Q(.95,.62,.08,c,[n,1.62,-1.385],[0,0,0],0,!1))}let u=null;if(e!==1){let t=e===0?2:0;r.add(Q(1.6,2,.12,i,[t,1.25,1.42],[0,0,0],.04)),u=Q(1.42,1.86,.08,l,[t,1.25,1.47],[0,0,0],.03,!1),r.add(u),r.add(Q(1.5,.14,.14,s,[t,2.28,1.46],[0,0,0],.03));let n=new Da(9431295,12,7,2);n.position.set(t,1.3,2.2),r.add(n)}r.add(Q(1.6,.42,1.7,i,[-2.4,2.55,0],[0,0,0],.05)),r.add(Q(.5,.9,.5,a,[2.6,2.8,0],[0,0,0],.04)),r.add(Q(.7,1.9,1.7,i,[4.95,1.3,0],[0,0,0],.04)),r.add(Q(.7,1.9,1.7,i,[-4.95,1.3,0],[0,0,0],.04));for(let e of[-3.1,3.1])r.add(Qu(.42,.42,2.5,i,[e,-.25,0],[Math.PI/2,0,0],10,.04));return{car:r,door:u}}function id(e=0xffb347){let t=new H,n=[];for(let r=0;r<4;r++){let i=rd(r,r===0?e:0xd9a441,null);i.car.position.x=-r*10.25,t.add(i.car),n.push(i)}let r=n[0].car,i=q(1841208),a=q(3813230),o=q(0xf0e6dc),s=q(e),c=J(0xffe3a0);r.add(Q(1.7,2.05,2.6,a,[-5.35,1.25,0],[0,0,.08],.08)),r.add(Q(1,1.4,2.3,a,[-6.15,1,0],[0,0,.16],.08)),r.add(Q(.5,1.9,2.8,o,[-5.7,1.95,0],[0,0,-.35],.05)),r.add(Q(1.1,.8,2.15,c,[-5.9,1.62,0],[0,0,-.35],.03,!1));for(let e of[-.85,.85])r.add($u(.22,J(0xfff3c4),[-6.45,.72,e],[1,1,1],.03));let l=new Da(0xffe2a0,60,28,2);l.position.set(-7,1.2,0),r.add(l);let u=ed(0xffe2a0,.12);for(let e of[-.85,.85]){let t=new W(new xi(2.2,9,14,1,!0),u);t.rotation.z=Math.PI/2,t.position.set(-10.6,.72,e),r.add(t)}r.add(Q(.12,2,.12,i,[-1.3,3.6,0],[0,0,-.5],.03)),r.add(Q(.12,2,.12,i,[.2,3.6,0],[0,0,.5],.03)),r.add(Q(2.2,.12,.5,s,[.45,4.55,0],[0,0,.08],.04));for(let t of n)t.car.add(Q(8.4,.09,.06,J(e),[0,.48,1.42],[0,0,0],0,!1)),t.car.add(Q(8.4,.09,.06,J(e),[0,2.05,1.42],[0,0,0],0,!1));return{group:t,cars:n}}function ad(e=190,t=0xffb347){let n=new H,r=q(2366012),i=q(4864614),a=J(t);return n.add(Q(e,.85,1.5,r,[0,2.15,0],[0,0,0],.06)),n.add(Q(e,.18,2.3,i,[0,2.6,0],[0,0,0],.04)),n.add(Q(e,.12,.16,a,[0,1.78,.82],[0,0,0],0,!1)),n.add(Q(e,.12,.16,J(9434367),[0,1.78,-.82],[0,0,0],0,!1)),n}function od(e=4059903){let t=new H,n=q(1784405),r=q(0xedf2fa),i=q(0xf0b44a),a=q(859182),o=J(8254463);J(e);let s=J(0xffd88a);t.add(Q(2.5,2,5.4,n,[0,0,.2],[0,0,0],.08)),t.add(Q(2.2,1.3,2.4,n,[0,-.25,-2.9],[.14,0,0],.08)),t.add(Q(2.55,.42,4.2,r,[0,.6,.5],[0,0,0],.04)),t.add(Q(2.35,.28,2.4,i,[0,-.78,.4],[0,0,0],.04)),t.add(Q(2.05,.95,1.5,o,[0,.42,-2.75],[.32,0,0],.035,!1)),t.add(Q(2.1,.12,.18,a,[0,.12,-3.42],[0,0,0],.03));let c=[];for(let o of[-1,1]){t.add(Q(2.4,.34,1.5,r,[o*2.2,.35,.1],[0,0,o*.08],.06));let s=new H;s.position.set(o*3.15,.42,.1),s.add(Kl(1.05,.26,n,{rot:[Math.PI/2,0,0],seg:20,outline:.05})),s.add(Q(.3,.3,1.5,a,[o*-.55,0,0],[0,0,0],.04));let l=new H;for(let e=0;e<3;e++)l.add(Q(.22,.05,1.85,a,[0,-.12,0],[0,e*Math.PI/3,0],.02));l.add(Qu(.2,.24,.3,i,[0,.06,0],[0,0,0],8,.04)),s.add(l),c.push(l);let u=new W(new yi(.92,24),ed(0xbff6ff,.22));u.rotation.x=Math.PI/2,u.position.y=-.16,s.add(u);let d=new W(new yi(.8,20),ed(e,.4));d.rotation.x=Math.PI/2,d.position.y=-.32,s.add(d),t.add(s),s.add($u(.1,J(o<0?0xff4466:5635993),[o*1.25,.1,0],[1,1,1],0))}for(let e of[-1,1])t.add(Q(.24,1.7,1.9,n,[e*1.15,.9,2.9],[.25,0,0],.05)),t.add(Q(.3,.5,1.3,i,[e*1.2,1.7,3.15],[.25,0,0],.035));t.add(Q(2.5,.2,.7,r,[0,1.35,3],[0,0,0],.04));for(let e of[-1,1])t.add(Q(.08,.95,1,s,[e*1.27,.05,.9],[0,0,0],0,!1));let l=Q(1.6,.12,1.5,a,[0,-.85,2.55],[-.55,0,0],.04);t.add(l);for(let e of[-1,1])t.add(Qu(.08,.08,3.8,a,[e*1.35,-1.55,.3],[Math.PI/2,0,0],6,.035)),t.add(Qu(.06,.06,.7,a,[e*1.2,-1.25,-1],[0,0,e*.3],6,.03)),t.add(Qu(.06,.06,.7,a,[e*1.2,-1.25,1.5],[0,0,e*.3],6,.03));t.add($u(.14,J(0xff3b5c),[0,.1,-3.55],[1,1,1],0)),t.add($u(.14,J(0xffffff),[0,1.48,3],[1,1,1],0));let u=new Da(e,40,20,2);u.position.set(0,-.4,0),t.add(u);let d=td(2.2,8,e,.14);return d.position.set(0,-1,.2),t.add(d),{group:t,rotors:c,pl:u,under:d}}function sd(e=4059903){let t=new H,n=q(1911370),r=q(1120048),i=q(2072474),a=q(0xff8a3d),o=J(0xff3d9a),s=J(e),c=J(0xffd447);J(0xffd9a0),t.add(Q(2.3,.7,6.6,n,[0,.45,0],[0,0,0],.07)),t.add(Q(1.7,.5,1.7,n,[0,.5,-3.85],[.22,0,0],.06)),t.add(Q(.9,.35,1,n,[0,.62,-4.55],[.3,0,0],.05)),t.add(Q(2.34,.16,6.3,i,[0,.76,.1],[0,0,0],.035)),t.add(Q(.14,.2,6.5,o,[1.17,.34,0],[0,0,0],0,!1)),t.add(Q(.14,.2,6.5,o,[-1.17,.34,0],[0,0,0],0,!1));for(let e of[-1.6,1.6])for(let n of[-1,1])t.add(Q(.12,.9,.34,r,[n*.95,-.25,e],[0,0,n*.42],.03));t.add(Q(3.4,.12,.7,r,[0,-.72,-1.6],[0,0,0],.04)),t.add(Q(3.4,.12,.9,r,[0,-.72,1.6],[0,0,0],.04)),t.add(Q(1.7,.95,2.7,n,[0,1.32,.55],[0,0,0],.06)),t.add(Q(1.5,.62,1.5,J(6285567),[0,1.36,-.85],[.28,0,0],.035,!1)),t.add(Q(1.8,.12,2.9,i,[0,1.84,.55],[0,0,0],.04)),t.add(Q(.1,.13,2.6,s,[.87,1.2,.55],[0,0,0],0,!1)),t.add(Q(.1,.13,2.6,s,[-.87,1.2,.55],[0,0,0],0,!1)),t.add(Qu(.06,.06,3.2,r,[0,2.3,2.5],[0,0,0],6,.03)),t.add(Q(2.6,.1,.12,r,[0,3.1,2.5],[0,0,0],.03));for(let e=0;e<3;e++){let n=-.9+e*.9;t.add(Qu(.015,.015,.34,r,[n,2.9,2.5],[0,0,0],4,0)),t.add($u(.25,[o,c,s][e],[n,2.55,2.5],[1,1.3,1],.03))}t.add(Q(1.5,.55,1.2,a,[0,1.05,2.35],[0,0,0],.05));for(let e of[-2.2,2.2])t.add($u(.11,J(0xff4466),[1,.86,e],[1,1,1],0)),t.add($u(.11,J(5635993),[-1,.86,e],[1,1,1],0));let l=new Da(9434367,22,12,2);l.position.set(0,1.8,0),t.add(l);let u=new Da(0xff5bb0,20,12,2);return u.position.set(0,2.2,2.6),t.add(u),{group:t,cabinLight:l,rearLight:u}}function cd(e=8058879){let t=new H,n=[];for(let r=0;r<3;r++){let r=new W(new Ai(.9,1.05,30),ed(e,.55));r.rotation.x=-Math.PI/2,r.position.y=.03,t.add(r),n.push(r)}return{group:t,rings:n}}function ld(e=0xffd166){let t=new H,n=q(2892608),r=q(1511974),i=q(0xe9dfd2),a=q(0xd9434a),o=q(e),s=J(9434111),c=J(0xffb347),l=J(0xffe0a0);t.add(Q(4.2,3.4,8.6,n,[0,0,.4],[0,0,0],.1)),t.add(Q(3.6,2.2,2.6,n,[0,-.45,-5.1],[.12,0,0],.1)),t.add(Q(4.3,.5,7,i,[0,1.15,.7],[0,0,0],.06)),t.add(Q(4.26,.34,5.2,a,[0,-.55,1.2],[0,0,0],.05)),t.add(Q(4.36,.2,8,o,[0,1.62,.4],[0,0,0],.05)),t.add(Q(3.3,1.1,1.8,s,[0,.55,-4.75],[.34,0,0],.04,!1)),t.add(Q(3.4,.2,.3,r,[0,0,-5.62],[0,0,0],.04));let u=[];for(let e of[-1,1]){t.add(Q(3.2,.6,2.4,n,[e*3.2,.6,.9],[0,0,e*.06],.08)),t.add(Q(2.6,.25,2.6,i,[e*3.2,.95,.9],[0,0,e*.06],.04));let a=new H;a.position.set(e*4.1,.5,.9),a.add(Kl(1.05,.3,r,{rot:[Math.PI/2,0,0],seg:20,outline:.06}));let o=new H;for(let e=0;e<4;e++)o.add(Q(.26,.06,1.9,r,[0,-.12,0],[0,e*Math.PI/4,0],.02));a.add(o),u.push(o);let s=new W(new yi(.92,24),ed(0xffd9a0,.25));s.rotation.x=Math.PI/2,s.position.y=-.18,a.add(s);let l=new W(new yi(.8,20),ed(0xffa63d,.5));l.rotation.x=Math.PI/2,l.position.y=-.36,a.add(l),t.add(a);let d=new H;d.position.set(e*2.7,.2,3.7),d.add(Qu(.62,.72,2,r,[0,0,0],[Math.PI/2,0,0],10,.06)),d.add(Qu(.5,.5,.1,c,[0,0,1.02],[Math.PI/2,0,0],10,0,!1)),t.add(d)}t.add(Q(3.6,.55,2.2,n,[0,.7,4.9],[0,0,0],.07));for(let e of[-1,1]){let n=Q(.3,2.6,2.1,a,[e*1.75,1.75,4.8],[-.3,0,e*.24],.06);t.add(n),t.add(Q(.34,.6,1.2,o,[e*1.95,3,5.2],[-.3,0,e*.24],.04))}let d=new H;d.position.set(0,-1.55,4.3),d.rotation.x=.95,d.add(Q(2.8,.2,2.6,r,[0,0,-1.2],[0,0,0],.05)),d.add(Q(2.3,.06,2,l,[0,.13,-1.2],[0,0,0],0,!1)),t.add(d);let f=new W(new ki(2.6,2.2),new Er({color:0xffd591,fog:!1}));f.position.set(0,-.5,4.52),t.add(f);for(let e of[-1,1])t.add(Qu(.1,.1,5.4,r,[e*2,-2.25,.4],[Math.PI/2,0,0],6,.04)),t.add(Qu(.08,.08,.9,r,[e*1.8,-1.85,-1.5],[0,0,e*.25],6,.035)),t.add(Qu(.08,.08,.9,r,[e*1.8,-1.85,2],[0,0,e*.25],6,.035));t.add($u(.16,J(0xff3b5c),[0,-.6,-5.9],[1,1,1],0)),t.add($u(.16,J(0xffffff),[0,3.1,5.25],[1,1,1],0)),t.add($u(.16,J(0xffffff),[2.95,3.1,.9],[1,1,1],0)),t.add($u(.16,J(0xffffff),[-2.95,3.1,.9],[1,1,1],0));let p=new Da(e,50,28,2);p.position.set(0,0,0),t.add(p);let m=new Da(0xffcf8a,40,16,2);m.position.set(0,-.6,5.3),t.add(m);let h=td(3.2,12,e,.13);return h.position.set(0,-2.1,0),t.add(h),{group:t,rotors:u,ramp:d,pl:p,holdL:m,spot:h,hold:f}}function ud(e={}){let t=q(e.coat??2763332),n=q(e.pants??1710638),r=q(e.skin??0xe8b89a),i=q(e.accent??0xffb347),a=q(1315359),o=new H,s=new H;o.add(s);for(let e of[-1,1])s.add(Q(.26,.86,.28,n,[e*.18,.43,0],[0,0,0],.045)),s.add(Q(.3,.2,.44,a,[e*.18,.1,-.04],[0,0,0],.04));s.add(Q(.72,.86,.42,t,[0,1.3,0],[0,0,0],.055)),s.add(Q(.78,.3,.46,i,[0,1.05,0],[0,0,0],.04)),s.add(Q(.2,.7,.08,i,[0,1.4,-.23],[0,0,0],.03)),e.coatTails!==!1&&s.add(Q(.7,.95,.12,t,[0,.62,.24],[.2,0,0],.045));let c=new H;c.position.set(-.46,1.68,0),c.add(Q(.22,.8,.26,t,[0,-.4,0],[0,0,0],.045)),c.add(Q(.22,.22,.26,i,[0,-.44,0],[0,0,0],.035)),c.add($u(.13,r,[0,-.86,0],[1,1,1],.03)),c.rotation.set(e.armLx??.1,0,-.12),s.add(c);let l=new H;return l.position.set(.46,1.68,0),l.add(Q(.22,.8,.26,t,[0,-.4,0],[0,0,0],.045)),l.add(Q(.22,.22,.26,i,[0,-.44,0],[0,0,0],.035)),l.add($u(.13,r,[0,-.86,0],[1,1,1],.03)),l.rotation.set(e.armRx??.1,0,.12),s.add(l),s.add(Qu(.11,.13,.16,r,[0,1.82,0],[0,0,0],7,.03)),s.add($u(.28,r,[0,2.08,0],[1,1.08,1],.045)),e.hat?(s.add(Qu(.62,.64,.08,i,[0,2.28,0],[0,0,0],12,.04)),s.add(Qu(.3,.34,.34,i,[0,2.44,0],[0,0,0],10,.045)),s.add(Q(.64,.07,.64,a,[0,2.32,0],[0,0,0],.03)),s.add(Q(.3,.1,.3,a,[0,2.06,-.2],[0,0,0],.025))):(s.add(Q(.54,.2,.56,a,[0,2.28,.02],[.1,0,0],.04)),s.add(Q(.32,.7,.2,a,[0,1.98,.26],[.15,0,0],.04)),s.add(Q(.5,.24,.14,a,[0,2.08,-.24],[0,0,0],.035)),s.add(Q(.36,.07,.04,J(e.visor??0xff3b3b),[0,2.14,-.32],[0,0,0],0,!1))),{group:o,rig:s,armL:c,armR:l}}function dd(e=4059903){let t=new H,n=new Er({color:e,transparent:!0,opacity:.72,blending:2,depthWrite:!1,fog:!1,side:2}),r=new Er({color:0xff4f9a,transparent:!0,opacity:.62,blending:2,depthWrite:!1,fog:!1,side:2}),i=new H,a=(e,t)=>(i.add(e),o(e,t),e);function o(e,t){e.traverse(e=>{if(e.isMesh){if(e.material===Ul){e.visible=!1;return}e.material=t,e.castShadow=!1}})}for(let e of[-1,1])a(Q(.2,1.05,.22,n,[e*.16,.54,0],[0,0,0],.03,!1),n);a(Q(.62,.7,.34,n,[0,1.55,0],[0,0,0],.035,!1),r);let s=Gl(.62,1.1,n,{pos:[0,.95,0],seg:8,outline:.03,shadow:!1});i.add(s),o(s,r),a(Q(.16,.72,.18,n,[-.44,1.6,-.1],[-.7,0,-.1],.03,!1),r),a(Q(.16,.72,.18,n,[.44,1.45,-.35],[-1.1,0,.2],.03,!1),r),a(Q(.42,.28,.04,n,[.52,1.42,-.72],[-1.1,.2,0],.02,!1),n),a($u(.25,n,[0,2.2,0],[1,1.12,1],.035),r),a(Q(.52,.9,.2,n,[0,2,.22],[.12,0,0],.035,!1),r);for(let e of[-1,1])a(Q(.14,.8,.18,n,[e*.3,2.02,.06],[0,0,e*.08],.03,!1),r);a(Q(.3,.06,.05,n,[0,2.24,-.23],[0,0,0],0,!1),n),t.add(i);let c=tu(`MIRA`,{color:`#ff4f9a`,bg:`#0a0618`}),l=new W(new ki(4.6,4.6/c.userData.aspect),new Er({map:c,transparent:!0,opacity:.95,fog:!1,side:2}));l.position.set(0,3.75,0),l.rotation.y=Math.PI,t.add(l);let u=new W(new Mi(3.1,.06,6,36),n);u.rotation.x=Math.PI/2,u.position.y=.4,t.add(u);let d=new W(new Mi(2.3,.04,6,32),r);d.rotation.x=Math.PI/2,d.position.y=.24,t.add(d);let f=[];for(let e=0;e<4;e++){let e=new W(new Ai(.8,.84,30),n.clone());e.rotation.x=-Math.PI/2,t.add(e),f.push(e)}let p=new Da(e,55,24,2);return p.position.set(0,2.4,0),t.add(p),{group:t,fig:i,panel:l,frame:u,frame2:d,scans:f,pl:p,matA:n,matB:r}}function fd(e=0xfff0c0){let t=new H;return t.add(Qu(.09,.12,.9,q(2763326),[0,0,0],[Math.PI/2,0,0],6,.03)),t.add($u(.16,J(e),[0,0,-.5],[1,1,1.3],0)),t.add($u(.2,J(0xff7a3d),[0,0,.55],[1,1,1.8],0)),t}new B;function pd(e){let t=new Set;e.traverse(e=>{e.geometry&&e.geometry.dispose();let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of n)e&&e!==Ul&&!t.has(e)&&(t.add(e),e.map&&e.map.dispose(),e.dispose())})}var md=class{constructor(e,t,n){this.game=e,this.kind=t,this.spec=n,this.t=0,this.duration=n.duration,this.lines=n.lines||[],this.lineIdx=0,this.root=new H,this.root.name=`cutscene-`+t,e.scene.add(this.root),this.camKeys=[],this.events=[],this.eventIdx=0,this.shakeAmt=0,this.shakeT=0,this.pos=new B,this.look=new B,this.fov=68,this._smokeAcc=0,this.build(),this.events.sort((e,t)=>e.t-t.t)}at(e,t){this.events.push({t:e,fn:t})}setCam(e,t,n,r=68){this.camKeys.push({t:e,pos:new B(...t),look:new B(...n),fov:r})}kick(e,t=2.6){this.shakeAmt=Math.max(this.shakeAmt,e),this.shakeDecay=t}sfx(e,t){this.game.audio.play(e,t)}boom(e,t=2,n=0xffe27a,r=0xff5b3d){this.game.fx.explosion(new B(e.x,e.y,e.z),t,n,r)}ring(e,t=4,n=8058879,r=.6){this.game.fx.ring({x:e.x,z:e.z},t,n,r)}fireAt(e,t=1,n=!0){let r=this.game.particles;r.emit({pos:{x:e.x+(Math.random()-.5)*.8*t,y:e.y,z:e.z+(Math.random()-.5)*.8*t},count:7,color:0xffd166,color2:0xff4a2a,speedMin:.8,speedMax:3.4*t,up:2*t,life:.65,size:.85*t,gravity:-1.4,jitter:.5*t,drag:1.3,vary:.25}),n&&r.emit({pos:{x:e.x,y:e.y+.9*t,z:e.z},count:4,color:6971266,color2:1840688,speedMin:.3,speedMax:1.2*t,up:2.4*t,life:2.2,size:1.9*t,gravity:-1.5,jitter:.8*t,drag:.6,vary:.35})}sparks(e,t=0xffd166,n=14,r=6){this.game.particles.emit({pos:e,count:n,color:t,color2:0xffffff,speedMin:r*.3,speedMax:r,life:.5,size:.32,gravity:9,jitter:.2,drag:.8,vary:.2})}splash(e,t=1,n=0x9fe8ff){this.game.particles.emit({pos:e,count:22,color:n,color2:0xffffff,speedMin:2,speedMax:8*t,up:7*t,life:.9,size:.55*t,gravity:12,jitter:.6,drag:.4,vary:.2})}update(e,t){for(this.t+=e;this.lineIdx<this.lines.length&&this.t>=this.lines[this.lineIdx].t;){let e=this.lines[this.lineIdx++];this.game.showSubtitle({s:e.s,text:e.text,dur:e.dur})}for(;this.eventIdx<this.events.length&&this.t>=this.events[this.eventIdx].t;){let e=this.events[this.eventIdx++];try{e.fn()}catch(e){console.error(`cutscene event`,e)}}return this.updateScene(e),this.updateCamera(t,e),this.t>=this.duration}_camBase(e,t){let n=this.camKeys;if(!n.length)return 68;if(this.t<=n[0].t)return e.copy(n[0].pos),t.copy(n[0].look),n[0].fov;for(let r=0;r<n.length-1;r++){let i=n[r],a=n[r+1];if(this.t<=a.t){let n=(this.t-i.t)/Math.max(1e-4,a.t-i.t);return n=n*n*(3-2*n),e.lerpVectors(i.pos,a.pos,n),t.lerpVectors(i.look,a.look,n),ql(i.fov,a.fov,n)}}let r=n[n.length-1];return e.copy(r.pos),t.copy(r.look),r.fov}updateCamera(e,t){this.updateCam(t);let n=this.t;if(this.pos.x+=Math.sin(n*.7)*.04,this.pos.y+=Math.sin(n*1.1+1.3)*.03,this.shakeAmt>.001){this.shakeT+=t;let e=this.shakeAmt;this.pos.x+=Math.sin(this.shakeT*61)*.16*e,this.pos.y+=Math.sin(this.shakeT*73+1.2)*.13*e,this.pos.z+=Math.cos(this.shakeT*57)*.14*e,this.look.x+=Math.sin(this.shakeT*67+.5)*.3*e,this.look.y+=Math.cos(this.shakeT*71)*.24*e,this.shakeAmt=Math.max(0,this.shakeAmt-t*(this.shakeDecay||2.6))}e.position.copy(this.pos),e.lookAt(this.look),this.shakeAmt>.001&&e.rotateZ(Math.sin(this.shakeT*49)*.02*this.shakeAmt),Math.abs(e.fov-this.fov)>.01&&(e.fov=this.fov,e.updateProjectionMatrix()),e.updateMatrixWorld()}updateCam(){this.fov=this._camBase(this.pos,this.look)}dispose(){this.game.scene.remove(this.root),pd(this.root)}},hd=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.accent=this.game.level.theme.cutscene.accent,this.heli=nd(3535615),this.root.add(this.heli.group),this.hitT=5.1,this.crashT=6.35,this.hover=new B(e,8.5,t-1.3),this.start=new B(e-15,27,t-30),this.crashed=!1,this.wreckPos=new B(e+2.3,0,t+2.4),this.heli.group.position.copy(this.start),this.missile=fd(0xfff0c0),this.missile.visible=!1,this.root.add(this.missile),this.missileStart=new B(e+42,15,t-55),this.missileT=-1,this.trailAcc=0,this.fireAcc=0,this.spinV=new B(7.5,1.5,6.5),this.crashPos=new B(e+2.3,1.9,t+2.4),this.setCam(0,[e-11.2,2.2,t+.2],[e-12,12,t-20],64),this.setCam(2.2,[e-11,2.3,t+.4],[this.hover.x,this.hover.y-.4,this.hover.z],60),this.setCam(4.4,[e-10.8,2.3,t+.6],[this.hover.x,this.hover.y-.6,this.hover.z],58),this.setCam(5.25,[e-11.4,2.5,t+1],[e+2.5,6.2,t+1.8],60),this.setCam(6.4,[e-11.6,2.4,t+1.2],[this.wreckPos.x,1.8,this.wreckPos.z],60),this.setCam(9.2,[e-11.2,2.2,t+1.6],[this.wreckPos.x,1.6,this.wreckPos.z],58),this.setCam(this.duration,[e-11,2.2,t+1.8],[this.wreckPos.x,1.8,this.wreckPos.z],60),this.at(2.6,()=>this.sfx(`rotor`,{vol:.7})),this.at(3.7,()=>this.sfx(`missile`,{vol:.9})),this.at(4.05,()=>{this.missile.visible=!0,this.missileT=0,this.sfx(`alarm`,{vol:.35})}),this.at(this.hitT,()=>{let e=this.heli.group.position.clone();this.boom(e,2.6,0xfff0a0,0xff5b3d),this.boom(e.clone().add(new B(1.6,.8,.4)),1.6,0xffd166,0xff3b2a),this.sparks(e,0xffd166,26,11),this.sfx(`explosion`,{vol:1}),this.kick(1,2.2),this.missile.visible=!1,new B().subVectors(this.crashPos,e),this.spinStart=e.clone(),this.spinT=0,this.spinDur=this.crashT-this.hitT,this.spinAxis=new B(Math.cos(.3),Math.sin(.4),Math.sin(.3)).normalize(),this.hit=!0}),this.at(this.crashT,()=>{this.crashed=!0;let e=this.crashPos.clone();this.boom(e,3,0xffe27a,0xff4a2a),this.boom(e.clone().add(new B(-1.6,0,-1)),1.8,0xffd166,0xff3b2a),this.ring(e,8,0xff7a3d,.7),this.sparks(e.clone().add(new B(0,.6,0)),0xffc45c,34,13),this.sfx(`explosion`,{vol:1}),this.sfx(`farBoom`,{vol:.7}),this.kick(1.15,1.9),this.heli.beam.visible=!1,this.heli.spot.intensity=20}),this.at(8.2,()=>{this.sfx(`fireCrackle`,{vol:.5})})}updateScene(e){let t=this.t;this.ex,this.ez;let n=this.heli;if(!this.hit){let r=Z(t/3.9,0,1),i=Yl(r);n.group.position.lerpVectors(this.start,this.hover,i),r>=1&&(n.group.position.x=this.hover.x+Math.sin(t*1.2)*.35,n.group.position.y=this.hover.y+Math.sin(t*2.1)*.22),n.group.rotation.z=Math.sin(t*1.4)*.045-(1-i)*.12,n.group.rotation.x=.16*(1-i)+Math.sin(t*1.7)*.025,n.group.rotation.y=(1-i)*-.25,n.rotor.rotation.y+=e*26,n.tailRotor.rotation.x+=e*34,n.beam.rotation.z=Math.sin(t*.9)*.18,n.beam.material.opacity=.12+.06*Math.sin(t*5)}else if(this.crashed)n.group.position.copy(this.crashPos),n.group.rotation.set(.5,.7,-.95),n.rotor.rotation.y+=e*.5,this.fireAcc+=e,this.fireAcc>.07&&(this.fireAcc=0,this.fireAt(new B(this.wreckPos.x+(Math.random()-.5)*2.2,2,this.wreckPos.z+(Math.random()-.5)*2.2),1.35));else{this.spinT+=e;let t=Z(this.spinT/this.spinDur,0,1),r=t*t;n.group.position.x=ql(this.spinStart.x,this.crashPos.x,Yl(t))+Math.sin(this.spinT*8)*.25,n.group.position.z=ql(this.spinStart.z,this.crashPos.z,Yl(t)),n.group.position.y=ql(this.spinStart.y,this.crashPos.y,r),n.group.rotateOnAxis(this.spinAxis,e*(5.5*(1-t*.5))),n.rotor.rotation.y+=e*(20*(1-t)+2),n.tailRotor.rotation.x+=e*8*(1-t),n.spot.intensity=50,this._smokeAcc+=e,this._smokeAcc>.035&&(this._smokeAcc=0,this.fireAt(n.group.position,1.25))}if(this.missileT>=0&&this.missileT<1){this.missileT+=e/.62;let t=n.group.position,r=Z(this.missileT,0,1),i=r*r;this.missile.position.lerpVectors(this.missileStart,t,i),this.missile.lookAt(t),this.missile.rotateZ(this.t*12),this.trailAcc+=e,this.trailAcc>.018&&(this.trailAcc=0,this.game.particles.emit({pos:{x:this.missile.position.x,y:this.missile.position.y,z:this.missile.position.z},count:2,color:0xffc45c,color2:0xff5533,speedMin:.2,speedMax:1.2,life:.55,size:.62,jitter:.15,drag:1.8}))}this.crashed&&this.game.world.extractionPad}},gd=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.theme=this.game.level.theme,this.accent=this.theme.cutscene.accent,this.trackZ=t-4.5;let n=ad(200,this.accent);n.position.set(e,0,this.trackZ),this.root.add(n);let r=new H;new Ui,this.bridge=r;let i=new Er({color:2760509}),a=new W(new vi(2,.16,3.4),i);a.position.set(e,2.85,t-2.4),a.rotation.x=.04,this.root.add(a);let o=new W(new vi(1.9,.05,.16),new Er({color:0xffd27a,fog:!1}));o.position.set(e,2.97,t-3.9),this.root.add(o),this.deckMat=i,this.train=id(this.accent),this.train.group.position.set(e+86,3.42,this.trackZ),this.root.add(this.train.group),this.stopX=e-1.6,this.trainStopped=!1,this.trainX=e+86;let s=e+8.2,c=t-7.6;this.towerX=s,this.towerZ=c,this.towerTop=8.35,this.root.add(this._tower(s,c,8.3)),this.vanta=ud({coat:2828104,pants:1644071,accent:0xffb347,visor:0xff3b3b,armRx:-.3}),this.vanta.group.position.set(s,8.4,c),this.vanta.group.rotation.y=Math.PI+.55,this.vanta.group.scale.setScalar(1.35),this.root.add(this.vanta.group);let l=new H;l.position.set(.46,1.3,-.4),l.rotation.x=-1.2;let u=new W(new bi(.13,.13,1.9,8),new Er({color:2236474}));u.rotation.x=Math.PI/2,l.add(u);let d=new W(new bi(.16,.16,.2,8),new Er({color:0xffb347}));d.rotation.x=Math.PI/2,d.position.z=-.9,l.add(d),this.vanta.rig.add(l),this.launcher=l,this.vantaMuzzle=new B,this.laser=new ti(new mr().setFromPoints([new B,new B(1,1,1)]),new qr({color:0xff3344,transparent:!0,opacity:.85,fog:!1})),this.laser.visible=!1,this.root.add(this.laser),this.missile=fd(0xffd0a0),this.missile.visible=!1,this.root.add(this.missile),this.missileT=-1,this.trailAcc=0,this.boomT=0,this.boomT=-1,this.carStates=this.train.cars.map((e,t)=>({baseX:-t*10.25,vx:0,vy:0,vz:0,rx:0,rz:0,rvx:0,rvz:0,y:0,z:0,x:0,settled:!1})),this.fireAcc=0,this.setCam(0,[e-3.4,2.8,t+8.8],[e+30,6.4,t-6],64),this.setCam(1.3,[e-2.8,2.7,t+8.4],[e+12,5.6,t-4.5],62),this.setCam(2.9,[e-2,2.5,t+7.6],[e+1.5,5.5,t-4.2],60),this.setCam(4.6,[e-1.2,2.5,t+7],[e+2.6,5.4,t-4.3],58),this.setCam(5.15,[e-1.2,2.5,t+7],[this.towerX,10.2,this.towerZ],54),this.setCam(5.7,[e-2.6,2.8,t+8.6],[e+3,5.8,t-4.4],64),this.setCam(6.6,[e-3.2,3,t+9.4],[e+4.5,4.2,t-4.3],66),this.setCam(this.duration,[e-3.8,2.9,t+9.2],[e+6,3.6,t-4],64),this.at(.1,()=>this.sfx(`rotor`,{vol:.55})),this.at(2.1,()=>this.sfx(`trainBrake`,{vol:.7})),this.at(3.05,()=>{let e=this.train.cars[0].door;this.doorOpen=0,this.doorMesh=e,this.sfx(`pickup`,{vol:.4,rate:.6})}),this.at(4.75,()=>{this.laser.visible=!0,this.sfx(`deny`,{vol:.25})}),this.at(5.15,()=>{this.launcher.getWorldPosition(this.vantaMuzzle),this.missile.visible=!0,this.missileT=0,this.laser.visible=!1,this.missileFrom=this.vantaMuzzle.clone(),this.missileTo=new B(this.stopX-3.2,5.2,this.trackZ+1.2),this.sfx(`rocket`,{vol:.9})}),this.at(5.62,()=>this._impact()),this.at(6.05,()=>{let e=this.worldCarPos(2);this.boom(e,2.6,0xffe27a,0xff5b3d),this.sfx(`explosion`,{vol:.8}),this.kick(.7,2.6)}),this.at(6.7,()=>{let e=this.worldCarPos(1);this.boom(e,2.9,0xffd166,0xff4a2a),this.sfx(`explosion`,{vol:.9}),this.kick(.8,2.4)})}_tower(e,t,n){let r=new H,i=new Ui({color:2366013}),a=new Er({color:4864614});for(let[a,o]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]]){let s=new W(new vi(.24,n,.24),i);s.position.set(e+a*.8,n/2,t+o*.8),r.add(s)}let o=new W(new vi(3.4,.26,3.4),i);o.position.set(e,n,t),r.add(o);let s=new Er({color:0xffb347});for(let i of[-1.65,1.65]){let a=new W(new vi(.1,1,3.4),s);a.position.set(e+i,n+.55,t),r.add(a)}let c=new W(new vi(3.4,1,.1),i);c.position.set(e,n+.55,t-1.65),r.add(c);for(let n=0;n<3;n++){let i=new W(new vi(2.8,.16,.16),a);i.position.set(e,2.4+n*2.3,t-1),i.rotation.z=n%2?.5:-.5,r.add(i);let o=i.clone();o.position.z=t+1,r.add(o)}let l=new W(new vi(.16,3.6,.16),i);l.position.set(e+1.3,n+2,t-1.3),r.add(l);let u=new W(new ji(.2,8,6),s);return u.position.set(e+1.3,n+3.9,t-1.3),r.add(u),r.userData.beacon=u,this.beacon=u,r}worldCarPos(e){let t=this.carStates[e];return new B(this.trainX+t.baseX+t.x,3.42+t.y+1.3,this.trackZ+t.z)}_impact(){this.missile.visible=!1,this.boomT=0;let e=new B(this.stopX-1.2,5.6,this.trackZ+1.3);this.boom(e,3.8,0xfff0a0,0xff5b3d),this.boom(e.clone().add(new B(2.2,-1,.5)),2.4,0xffd166,0xff3b2a),this.sparks(e,0xffd166,30,13),this.sfx(`explosion`,{vol:1}),this.sfx(`farBoom`,{vol:.6}),this.kick(1.15,2);let t=this.carStates;t[0].rvz=1.5,t[0].vx=-4,t[0].vz=5.5,t[0].vy=2.4,t[0].rvx=-.5,t[1].rvz=-2.4,t[1].vx=-1,t[1].vz=6.5,t[1].vy=5.2,t[1].rvx=.8,t[2].rvz=1.8,t[2].vx=2,t[2].vz=4.2,t[2].vy=3,t[2].rvx=-.4,t[3].rvz=-1.2,t[3].vx=3.5,t[3].vz=3,t[3].vy=1,t[3].rvx=.2}updateScene(e){let t=this.t,n=this.ex;if(this.ez,this.boomT<0){let e=Z((t-.15)/2.75,0,1),r=Yl(e);this.trainX=ql(n+86,this.stopX,r),this.train.group.position.x=this.trainX,this.train.group.position.y=3.42+Math.sin(t*22)*.015*(1-e)}else{this.boomT+=e;let t=this.boomT;for(let n=0;n<4;n++){let r=this.carStates[n],i=this.train.cars[n].car;if(t<3.2){r.vy-=15*e,r.vx*=1-1.1*e,r.vz*=1-1.4*e,r.x+=r.vx*e,r.y+=r.vy*e,r.z+=r.vz*e,r.rvz*=1-.6*e,r.rvx*=1-.6*e,r.rz+=r.rvz*e,r.rx+=r.rvx*e;let t=n===1?-3.3:-2.8;r.y<t&&(r.y=t,r.vy<-2.5?(r.vy=-r.vy*.22,r.vx*=.6,r.vz*=.6,r.rvz*=.5,r.rvx*=.5):r.vy=0),i.position.set(r.baseX+r.x,r.y,r.z),i.rotation.set(r.rx,0,r.rz)}}if(this.fireAcc+=e,this.fireAcc>.085){this.fireAcc=0;let e=[0,1,2,2,1,0][Math.floor(Math.random()*6)],t=this.worldCarPos(e);this.fireAt(new B(t.x+(Math.random()-.5)*5,Math.max(.8,t.y-.6),t.z+(Math.random()-.5)*2.2),1.25+Math.random()*.5)}}if(this.doorMesh&&(this.doorOpen=Math.min(1,(this.doorOpen||0)+e*1.6),this.doorMesh.position.x=2+this.doorOpen*1.42),this.laser.visible){let e=this.vantaMuzzle.lengthSq()?this.vantaMuzzle.clone():new B(this.towerX,10,this.towerZ);this.launcher.getWorldPosition(e);let n=new B(this.trainX+2,5.4,this.trackZ+1.45),r=new B(Math.sin(t*23)*.25,Math.cos(t*19)*.2,0);this.laser.geometry.setFromPoints([e,n.clone().add(r)])}if(this.missileT>=0&&this.missileT<1){this.missileT+=e/.46;let t=Z(this.missileT,0,1);if(this.missile.position.lerpVectors(this.missileFrom,this.missileTo,t*t),this.missile.lookAt(this.missileTo),this.trailAcc+=e,this.trailAcc>.016){this.trailAcc=0;let e=this.missile.position;this.game.particles.emit({pos:{x:e.x,y:e.y,z:e.z},count:3,color:0xffc45c,color2:0xff5533,speedMin:.2,speedMax:1.4,life:.5,size:.6,jitter:.16,drag:1.8})}}this.beacon&&this.beacon.scale.setScalar(.8+.3*Math.sin(t*6)),t>5.15&&(this.vanta.armR.rotation.x=ql(this.vanta.armR.rotation.x,.25,Math.min(1,e*8)))}},_d=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.vtol=od(4059903),this.root.add(this.vtol.group),this.start=new B(e-3,33,t-26),this.hover=new B(e,4.5,t+.2),this.vtol.group.position.copy(this.start),this.vtol.group.rotation.y=Math.PI,this.vtol.group.rotation.y=Math.PI*2,this.vtol.group.rotation.y=Math.PI,this.sniperFrom=new B(e+66,22,t-46),this.designator=new W(new ji(.11,8,6),new Er({color:0xff3344,fog:!1})),this.designator.visible=!1,this.root.add(this.designator);let n=new mr().setFromPoints([new B,new B(0,0,-1)]);this.designatorLine=new ti(n,new qr({color:0xff3344,transparent:!0,opacity:.4,fog:!1})),this.designatorLine.visible=!1,this.root.add(this.designatorLine),this.hit=!1,this.crashed=!1,this.hitT=5.55,this.crashT=6.45,this.crashPos=new B(e+4.6,1.4,t+2.4),this.fallStart=new B,this.fallT=0,this.fireAcc=0,this.setCam(0,[e-4.8,2.2,t+8],[e-4,20,t-10],66),this.setCam(1.8,[e-4.6,2.2,t+7.8],[e-.5,9.5,t-6],62),this.setCam(3.4,[e-4.4,2.2,t+7.4],[this.hover.x,this.hover.y+.4,this.hover.z],58),this.setCam(5.2,[e-4,2.2,t+6.6],[this.hover.x,this.hover.y+.4,this.hover.z],54),this.setCam(5.7,[e-4,2.3,t+6.6],[e+.6,5.2,t-.4],58),this.setCam(6.6,[e-3.4,2.4,t+8.2],[this.crashPos.x,2.2,this.crashPos.z],64),this.setCam(8.4,[e-3.8,2.5,t+8.8],[this.crashPos.x,2,this.crashPos.z],62),this.setCam(this.duration,[e-4,2.6,t+8.6],[this.crashPos.x-1,2.4,this.crashPos.z-.6],60),this.at(.4,()=>this.sfx(`rotor`,{vol:.65})),this.at(1.2,()=>this.sfx(`rotor`,{vol:.65})),this.at(4.95,()=>{this.designator.visible=!0,this.designatorLine.visible=!0,this.sfx(`deny`,{vol:.2,rate:1.6})}),this.at(this.hitT-.06,()=>{let e=this.vtol.group.position.clone().clone().add(new B(0,.5,.6));this.game.tracers.spawn(this.sniperFrom,e,0xff5b7a,.16,.3),this.game.tracers.spawn(this.sniperFrom.clone().add(new B(0,-.5,0)),e,0xffffff,.06,.24),this.sfx(`sniper`,{vol:1}),this.sparks(e,0x9ff4ff,26,12),this.sparks(e,0xffd166,16,9),this.kick(.55,5)}),this.at(this.hitT,()=>{let e=this.vtol.group.position.clone().add(new B(0,.5,.3));this.boom(e,1.9,0xfff0a0,0xff5b3d),this.sparks(e,0xffd166,22,10),this.sfx(`explosion`,{vol:.9}),this.kick(.9,2.3),this.hit=!0,this.fallStart.copy(this.vtol.group.position),this.designator.visible=!1,this.designatorLine.visible=!1}),this.at(this.crashT,()=>{this.crashed=!0;let e=this.crashPos.clone();this.boom(e,4,0xfff0a0,0xff4a2a),this.boom(e.clone().add(new B(-1.4,.4,.8)),2.2,0xffd166,0xff3b2a),this.ring(e,8,8058879,.7),this.sparks(e.clone().add(new B(0,.5,0)),0xffc45c,34,13),this.sfx(`explosion`,{vol:1}),this.sfx(`farBoom`,{vol:.7}),this.kick(1.15,1.9),this.vtol.under.visible=!1})}updateScene(e){let t=this.t;this.ex,this.ez;let n=this.vtol;for(let t of n.rotors)t.rotation.y+=e*30;if(n.pl.intensity=36+8*Math.sin(t*9),!this.hit){let e=Z(t/3.3,0,1),r=Yl(e);n.group.position.lerpVectors(this.start,this.hover,r),e>=1&&(n.group.position.y=this.hover.y+Math.sin(t*1.9)*.16,n.group.position.x=this.hover.x+Math.sin(t*1.1)*.25),n.group.rotation.z=Math.sin(t*1.5)*.035*r,n.group.rotation.x=.1*(1-r),n.group.rotation.y=Math.PI+(1-r)*.3+Math.sin(t*.8)*.05*r,n.under.material.opacity=.12+.05*Math.sin(t*6)}else if(this.crashed)n.group.position.copy(this.crashPos),n.group.rotation.set(.62,Math.PI+1.1,1.75),this.fireAcc+=e,this.fireAcc>.07&&(this.fireAcc=0,this.fireAt(new B(this.crashPos.x+(Math.random()-.5)*2.6,1.8,this.crashPos.z+(Math.random()-.5)*2.2),1.3));else{this.fallT+=e;let t=Z(this.fallT/(this.crashT-this.hitT),0,1),r=t*t;n.group.position.x=ql(this.fallStart.x,this.crashPos.x,Yl(t)),n.group.position.z=ql(this.fallStart.z,this.crashPos.z,Yl(t)),n.group.position.y=ql(this.fallStart.y,this.crashPos.y,r),n.group.rotation.z=Yl(t)*1.75,n.group.rotation.x=Yl(t)*.62,n.group.rotation.y=Math.PI+t*1.1,this._smokeAcc=(this._smokeAcc||0)+e,this._smokeAcc>.04&&(this._smokeAcc=0,this.fireAt(n.group.position.clone().add(new B(0,.6,0)),1.2))}if(this.designator.visible){let e=new B(n.group.position.x+Math.sin(t*9)*.5,n.group.position.y+.45+Math.cos(t*7)*.16,n.group.position.z+2.9);this.designator.position.copy(e),this.designatorLine.geometry.setFromPoints([this.sniperFrom,e])}}},vd=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.theme=this.game.level.theme,this.accent=this.theme.cutscene.accent;let n=new H,r=new Er({color:789294}),i=new W(new ki(17.5,15.5),r);i.rotation.x=-Math.PI/2,i.position.set(e-9.2,.22,t+2.4),n.add(i),this.root.add(n),this.reflects=[];let a=this.theme.neon;for(let r=0;r<12;r++){let i=a[r%a.length],o=new W(new ki(.5+Math.random()*.9,3.5+Math.random()*5),new Er({color:i,transparent:!0,opacity:.16+Math.random()*.12,blending:2,depthWrite:!1,fog:!1}));o.rotation.x=-Math.PI/2;let s=e-16+Math.random()*15,c=t-4+Math.random()*12;o.position.set(s,.25+r*.002,c),n.add(o),this.reflects.push({m:o,baseX:s,ph:Math.random()*6})}let o=new Er({color:1839154});for(let[r,i,a,s]of[[-8.6,5.3,17,1.2],[-8.6,-5.2,17,1.2]]){let c=new W(new vi(a,.5,s),o);c.position.set(e+r,.3,t+i),n.add(c)}this.lanterns=[];for(let r=0;r<4;r++){let i=e-15+r*4.2,s=t-5.2,c=new W(new vi(.16,2.6,.16),o);c.position.set(i,1.6,s),n.add(c);let l=new W(new ji(.3,10,8),new Er({color:a[(r+1)%a.length],fog:!1}));l.position.set(i,3,s),n.add(l);let u=new Da(a[(r+1)%a.length],16,12,2);u.position.set(i,2.8,s+.5),n.add(u),this.lanterns.push(l)}this.boat=sd(this.accent),this.restPos=new B(e-6.6,.28,t+.7),this.startPos=new B(e-13.5,.28,t+3.2),this.boat.group.position.copy(this.startPos),this.boat.group.rotation.y=.62,this.root.add(this.boat.group),this.wake=cd(9434367),this.wake.group.position.copy(this.startPos),this.root.add(this.wake.group),this.gekko=ud({coat:2068362,pants:1449006,accent:0xffd447,skin:0xd9a074,hat:!0,armRx:-2.4,armLx:-.4}),this.gekko.group.position.set(.15,1.62,2.15),this.gekko.group.scale.setScalar(.95),this.gekko.group.rotation.y=-.35,this.boat.group.add(this.gekko.group),this.missile=fd(0xfff0c0),this.missile.visible=!1,this.root.add(this.missile),this.missileT=-1,this.missileFrom=new B(e+34,10,t-16),this.missileTo=new B(this.restPos.x,1.25,this.restPos.z+.4),this.trailAcc=0,this.spotMat=new Er({color:0xff4455,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,fog:!1}),this.searchBeam=new W(new xi(2.4,26,16,1,!0),this.spotMat),this.searchBeam.position.set(e+10,13,t-11),this.searchBeam.lookAt(this.restPos.x,1.2,this.restPos.z),this.searchBeam.rotateX(-Math.PI/2),this.root.add(this.searchBeam),this.searchBeam.geometry.translate(0,-13,0),this.holo=dd(4059903),this.holoPos=new B(e-5,.35,t+1.3),this.holo.group.position.copy(this.holoPos),this.holo.group.visible=!1,this.holo.group.rotation.y=.32,this.holo.group.scale.setScalar(.01),this.root.add(this.holo.group),this.holoOn=!1,this.boomT=-1,this.sunk=!1,this.fireAcc=0,this.setCam(0,[e-10.8,2.5,t-8.8],[e-12.5,1.5,t+3],60),this.setCam(2.4,[e-10.5,2.4,t-8.4],[this.restPos.x,1.6,this.restPos.z],58),this.setCam(4.6,[e-10.3,2.4,t-8],[this.restPos.x,1.7,this.restPos.z],56),this.setCam(5.5,[e-10,2.4,t-8],[this.restPos.x+.5,2.3,this.restPos.z],58),this.setCam(6.25,[e-9.9,2.6,t-8.4],[this.restPos.x,3.2,this.restPos.z+.6],62),this.setCam(7.7,[e-9.6,2.8,t-8.8],[this.holoPos.x,3.4,this.holoPos.z],62),this.setCam(10.2,[e-9.8,2.9,t-9.2],[this.holoPos.x,3.2,this.holoPos.z],58),this.setCam(13,[e-10.2,2.8,t-8.8],[this.holoPos.x+.2,3.3,this.holoPos.z],58),this.setCam(this.duration,[e-10.8,2.7,t-8.6],[this.holoPos.x+.3,3.2,this.holoPos.z],60),this.at(.2,()=>this.sfx(`boatEngine`,{vol:.6})),this.at(.9,()=>this.sfx(`ui`,{vol:.5})),this.at(4.85,()=>{this.sfx(`alarm`,{vol:.22}),this.spotOn=0,this.spotOnAt=4.85}),this.at(5.25,()=>{this.missile.visible=!0,this.missileT=0,this.sfx(`rocket`,{vol:.9})}),this.at(5.82,()=>this._impact()),this.at(6.35,()=>{let e=new B(this.restPos.x+.6,1.2,this.restPos.z+1);this.boom(e,2.2,0xffe27a,0xff5b3d),this.sfx(`explosion`,{vol:.7}),this.kick(.6,2.6)}),this.at(7.35,()=>{this.holo.group.visible=!0,this.holoOn=!0,this.sfx(`hologram`,{vol:.9}),this.kick(.35,3)})}_impact(){this.missile.visible=!1,this.boomT=0;let e=new B(this.restPos.x,1.3,this.restPos.z+.3);this.boom(e,4,0xfff0a0,0xff5b3d),this.boom(e.clone().add(new B(1,.5,.8)),2.3,0xffd166,0xff3b2a),this.splash(new B(this.restPos.x,.4,this.restPos.z),1.2,0x9fe8ff),this.sparks(e,0xffd166,32,13),this.sfx(`explosion`,{vol:1}),this.sfx(`farBoom`,{vol:.7}),this.kick(1.15,1.9),this.gekko.group.visible=!1,this.sunk=!0,this.sinkT=0,this.sinkStartY=this.boat.group.position.y}updateScene(e){let t=this.t;if(this.ex,this.ez,this.sunk){this.sinkT+=e;let t=Z(this.sinkT/5,0,1);if(this.boat.group.position.y=this.sinkStartY-t*1.5+Math.sin(this.sinkT*3)*.1*(1-t),this.boat.group.rotation.z+=e*.42*(1-t*.6),this.boat.group.rotation.x-=e*.2*(1-t),this.boat.group.position.x+=e*.35*(1-t),this.fireAcc+=e,this.fireAcc>.075){this.fireAcc=0;let e=this.boat.group.position;this.fireAt(new B(e.x+(Math.random()-.5)*3.4,Math.max(.7,e.y+.8),e.z+(Math.random()-.5)*2.2),1.3)}}else{let e=Z(t/1.9,0,1),n=Yl(e);this.boat.group.position.x=ql(this.startPos.x,this.restPos.x,n),this.boat.group.position.z=ql(this.startPos.z,this.restPos.z,n),this.boat.group.position.y=.28+Math.sin(t*2.1)*.07,this.boat.group.rotation.z=Math.sin(t*1.8)*.035,this.boat.group.rotation.x=Math.sin(t*1.4+1)*.025-(1-n)*.06,this.wake.group.position.copy(this.boat.group.position),this.wake.group.rotation.y=this.boat.group.rotation.y;for(let n=0;n<3;n++){let r=(t*.55+n/3)%1,i=1.2+r*5.2;this.wake.rings[n].scale.set(i,i,1),this.wake.rings[n].material.opacity=.5*(1-r)*(1-e*.75)}this.gekko.armR.rotation.x=-2.4+Math.sin(t*7)*.25}for(let e of this.reflects)e.m.material.opacity=.13+.08*Math.sin(t*1.8+e.ph),e.m.position.x=e.baseX+Math.sin(t*.9+e.ph)*.35;if(this.spotOnAt&&t>this.spotOnAt){let e=Z((t-this.spotOnAt)/.35,0,1);this.spotMat.opacity=(t<6.2?.1:0)*e}if(this.missileT>=0&&this.missileT<1){this.missileT+=e/.56;let t=Z(this.missileT,0,1),n=this.missileFrom.clone();if(this.missile.position.lerpVectors(n,this.missileTo,t*t),this.missile.position.y-=Math.sin(t*Math.PI)*2.2,this.missile.lookAt(this.missileTo),this.trailAcc+=e,this.trailAcc>.016){this.trailAcc=0;let e=this.missile.position;this.game.particles.emit({pos:{x:e.x,y:e.y,z:e.z},count:3,color:0xffc45c,color2:0xff5533,speedMin:.2,speedMax:1.4,life:.5,size:.6,jitter:.16,drag:1.8})}}if(this.holoOn){let e=t-7.35,n=Yl(Z(e/.7,0,1)),r=e>2.8&&e<3||e>5.9&&e<6.05||e>8.6&&e<8.75||e>11.5&&e<12,i=r?(Math.random()-.5)*.9:Math.sin(t*2.3)*.06,a=Math.sin(t*1.7)*.12+(r?(Math.random()-.5)*.25:0);this.holo.group.position.set(this.holoPos.x+i,this.holoPos.y+.35*n+a,this.holoPos.z),this.holo.group.scale.set(n*(r?1.04:1),n*(r?.94:1),n),this.holo.fig.position.y=Math.sin(t*1.5)*.09,this.holo.fig.rotation.y=Math.sin(t*.7)*.22,this.holo.panel.position.y=3.75+Math.sin(t*1.2)*.08;let o=r?.4+Math.random()*.6:.78+.12*Math.sin(t*14);this.holo.matA.opacity=.72*o*n,this.holo.matB.opacity=.62*o*n,this.holo.panel.material.opacity=(.8+.2*o)*n;for(let e=0;e<this.holo.scans.length;e++){let r=(t*.5+e/4)%1,i=.6+r*2.7;this.holo.scans[e].scale.set(i,i,1),this.holo.scans[e].position.y=.1+r*3.6,this.holo.scans[e].material.opacity=.55*(1-r)*n}this.holo.frame.rotation.z=t*.5,this.holo.frame2.rotation.z=-t*.8,this.holo.pl.intensity=(38+18*Math.sin(t*9))*n*(r?.6:1),Math.random()<.5&&this.game.particles.emit({pos:{x:this.holoPos.x+(Math.random()-.5)*4,y:.4,z:this.holoPos.z+(Math.random()-.5)*3},count:1,color:8058879,color2:0xff4f9a,speedMin:.2,speedMax:.8,up:1.6,life:1.8,size:.18,gravity:-.4,drag:.6})}for(let e=0;e<this.lanterns.length;e++)this.lanterns[e].scale.setScalar(.9+.15*Math.sin(t*2+e*1.7))}},yd=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.accent=0xffd166,this.ship=ld(this.accent),this.shipStart=new B(e+20,40,t+42),this.shipHover=new B(e+3.6,11.6,t+10.4),this.ship.group.position.copy(this.shipStart),this.ship.group.rotation.y=Math.PI,this.root.add(this.ship.group),this.warden=Pu(),this.warden.root.visible=!1,this.warden.root.scale.setScalar(1.04),this.root.add(this.warden.root),this.landPos=new B(e,0,t+8.6),this.wardenStart=new B(e+4.5,10,t+10),this.landed=!1,this.fallT=0,this.fireAcc=0,this.crater=new W(new yi(3.6,28),new Er({color:1707028,transparent:!0,opacity:0,fog:!1})),this.crater.rotation.x=-Math.PI/2,this.crater.position.set(this.landPos.x,.045,this.landPos.z),this.root.add(this.crater),this.setCam(0,[e-2.8,2.2,t-1.7],[e+12,26,t+32],66),this.setCam(1.6,[e-2.8,2.2,t-1.7],[this.shipHover.x,17,this.shipHover.z+5],62),this.setCam(3.1,[e-2.8,2.2,t-1.8],[this.shipHover.x,10.8,this.shipHover.z],58),this.setCam(3.9,[e-2.6,2.1,t-1.8],[this.shipHover.x-2,8.6,this.shipHover.z-1],56),this.setCam(4.75,[e-2.3,1.9,t-1.5],[this.landPos.x,2.6,this.landPos.z],58),this.setCam(6.2,[e-3,2.3,t-2.8],[this.landPos.x,3.1,this.landPos.z],56),this.setCam(8.8,[e-3.6,2.4,t-3.8],[this.landPos.x,3.1,this.landPos.z],54),this.setCam(this.duration,[e-3.9,2.3,t-4.2],[this.landPos.x,3.2,this.landPos.z],56),this.at(.3,()=>this.sfx(`rotor`,{vol:.75})),this.at(1.4,()=>this.sfx(`rotor`,{vol:.75})),this.at(3.35,()=>{this.warden.root.visible=!0,this.warden.root.position.copy(this.wardenStart),this.warden.root.rotation.y=.25,this.sfx(`rocket`,{vol:.45,rate:.5})}),this.at(4.45,()=>{this.landed=!0,this.warden.root.position.set(this.landPos.x,0,this.landPos.z),this.warden.root.rotation.y=0,this.ring(this.landPos,11,0xffd166,.8),this.ring(this.landPos,7,0xff7a3d,.55),this.boom(new B(this.landPos.x,.5,this.landPos.z),2,0xffd166,0xff7a3d);for(let e=0;e<3;e++)this.game.particles.emit({pos:{x:this.landPos.x+(Math.random()-.5)*2,y:.3,z:this.landPos.z+(Math.random()-.5)*2},count:22,color:0xd6b49a,color2:6965850,speedMin:2.5,speedMax:9,up:2.2,life:1.5,size:1.2,gravity:1.2,jitter:1.2,drag:1.8,vary:.35});this.kick(1.3,1.9),this.sfx(`stomp`,{vol:1}),this.sfx(`bossRoar`,{vol:.9}),this.craterT=0}),this.at(5.1,()=>{this.sfx(`bossShoot`,{vol:.25})})}updateScene(e){let t=this.t;this.ex,this.ez;let n=this.ship;for(let t of n.rotors)t.rotation.y+=e*24;if(n.pl.intensity=44+10*Math.sin(t*8),t<3.3){let e=Z(t/3.1,0,1),r=Yl(e);n.group.position.lerpVectors(this.shipStart,this.shipHover,r),e>=1&&(n.group.position.y=this.shipHover.y+Math.sin(t*1.7)*.18),n.group.rotation.z=Math.sin(t*1.3)*.035*r,n.group.rotation.x=.22*(1-r),n.ramp.rotation.x=ql(.95,.35,r)}else{let e=Z((t-7.6)/3.2,0,1),r=e*e;n.group.position.x=this.shipHover.x+r*16+Math.sin(Math.max(0,t-3.3)*1.4)*.25*(1-e),n.group.position.y=this.shipHover.y+Math.sin(Math.max(0,t-3.3)*1.7)*.18*(1-e)+r*22,n.group.position.z=this.shipHover.z+r*26,n.group.rotation.x=-.28*e,n.group.rotation.z=-.3*e,n.ramp.rotation.x=.95-Math.min(1,Math.max(0,(t-3.3)/.6))*.6;let i=1-Z((t-3.4)/.7,0,1);n.hold.material.color.setRGB(+i+.15,.83*i+.1,.57*i+.08),n.holdL.intensity=40*i}let r=this.warden;if(r.root.visible&&!this.landed){this.fallT+=e;let t=Z(this.fallT/1.05,0,1),n=t*t;r.root.position.x=ql(this.wardenStart.x,this.landPos.x,Yl(t)),r.root.position.z=ql(this.wardenStart.z,this.landPos.z,Yl(t)),r.root.position.y=ql(this.wardenStart.y,0,n),r.root.rotation.y=ql(.25,0,Yl(t)),r.rig.rotation.x=-.35*(1-t),r.rig.rotation.z=Math.sin(t*20)*.06*(1-t),r.arms&&(r.parts.arms[0].rotation.x=.36-t*.9),r.parts.arms[1].rotation.x=.36-t*.9}else if(this.landed){let n=t-4.45;r.rig.position.y=Math.sin(n*1.7)*.035-.1*Math.max(0,1-n*3.5),r.rig.rotation.x=.04+Math.sin(n*1.2)*.012,r.rig.rotation.z=Math.sin(n*.9)*.014,r.parts.arms[0].rotation.x=.36+Math.sin(n*1.4)*.05,r.parts.arms[1].rotation.x=.36-Math.sin(n*1.4+.6)*.05;let i=1+.12*Math.sin(n*6);r.parts.core.scale.setScalar(i),r.parts.coreMat.color.setHex(n>1.8?0xff7a3a:0xffb347),r.root.rotation.y=Math.sin(n*.35)*.06,this.craterT=(this.craterT||0)+e,this.crater.material.opacity=.55*Z(1-this.craterT/2.5,0,1),this.fireAcc+=e,this.fireAcc>.12&&n<3.4&&(this.fireAcc=0,this.fireAt(new B(this.landPos.x+(Math.random()-.5)*4,.4,this.landPos.z+(Math.random()-.5)*4),.8,!1))}}},bd=class extends md{build(){let{ex:e,ez:t}=this.game.pad();this.ex=e,this.ez=t,this.accent=0xffd166,this.ship=ld(this.accent),this.root.add(this.ship.group),this.shipFrom=new B(e+24,32,t+40),this.shipHover=new B(e+1.2,8.4,t+6),this.ship.group.position.copy(this.shipFrom),this.ship.group.rotation.y=Math.PI+.4,this.ship.ramp.rotation.x=.95,this.hoverT=2.6,this.flyT=4,this.fireAcc=0,this.explosions=[{t:4.45,x:e-12,z:t+14,s:3.2},{t:5.5,x:e+15,z:t-6,s:2.8},{t:6.6,x:e-2,z:e+30,s:3.6},{t:7.8,x:e-12,z:t-26,s:3}];for(let e of this.explosions)this.at(e.t,()=>{let t=new B(e.x,2.5,e.z),n=t.distanceTo(this.ship.group.position),r=e.s*Z(n/34,.45,1.15);this.boom(t,r,0xffe27a,0xff5b3d),this.sparks(t,0xffc45c,16,r*3.5),this.sfx(`farBoom`,{vol:.85}),this.kick(Z(1-n/70,.25,.8),2)});this.setCam(0,[e-4.6,2.5,t-6],[e+14,24,t+26],66),this.setCam(1.6,[e-4.6,2.5,t-6],[this.shipHover.x,10,this.shipHover.z+2],62),this.setCam(3,[e-4.2,2.5,t-5.6],[this.shipHover.x,8.8,this.shipHover.z],60)}shipPosAt(e){let t=this.shipHover.clone();if(e<=this.hoverT){let t=Yl(Z(e/(this.hoverT-.2),0,1));return new B().lerpVectors(this.shipFrom,this.shipHover,t)}let n=Z((e-this.flyT)/(this.duration-this.flyT),0,1),r=n*n*(1.4-.4*n);return t.y+=r*44,t.z-=r*118,t.x-=r*3+Math.sin(n*Math.PI)*4,e<this.flyT&&(t.y+=Math.sin(e*1.8)*.16*(1-Z((e-this.flyT+.5)/.5,0,1))),t}updateScene(e){let t=this.t;this.ex,this.ez;let n=this.ship;for(let t of n.rotors)t.rotation.y+=e*26;n.pl.intensity=46+10*Math.sin(t*8);let r=this.shipPosAt(t);n.group.position.copy(r);let i=Z(t/2.6,0,1),a=Z((t-this.flyT+.8)/2.2,0,1),o=a*a*(3-2*a);n.group.rotation.y=ql(Math.PI+.4,.06,Math.max(Z((t-1.2)/2,0,1)*.75,o)),n.group.rotation.x=-.22*o+.16*(1-i),n.group.rotation.z=Math.sin(t*1.4)*.03*(1-o)-Math.sin(o*Math.PI)*.22;let s=Z((t-1.9)/.5,0,1)*(1-Z((t-3.6)/.5,0,1));if(n.ramp.rotation.x=ql(.95,.28,s),n.hold.material.color.setRGB(1,.83,.57),this.fireAcc+=e,t>3.8&&this.fireAcc>.09){this.fireAcc=0;let e=n.group.position;this.game.particles.emit({pos:{x:e.x+Math.sin(t*13)*1.4+(Math.random()-.5)*2,y:e.y-2,z:e.z+3.6},count:2,color:0xffc45c,color2:0xff5b3d,speedMin:.4,speedMax:2,life:.5,size:1.1,jitter:.4,drag:1.6,vary:.3})}}updateCam(e){if(this.t<=this.flyT){this.fov=this._camBase(this.pos,this.look);return}let t=this.t,n=Z((t-this.flyT)/(this.duration-this.flyT),0,1);n*n*(1.4-.4*n);let r=this.ship.group.position,i=xd(Z((t-this.flyT)/1.7,0,1)),a=new B(this.ex-4.2,2.5,this.ez-5.6),o=new B(this.shipHover.x,8.8,this.shipHover.z),s=new B(r.x+6.5,r.y+3.4,r.z+15.5),c=new B(r.x-1.5,r.y+1.2,r.z-26);this.pos.lerpVectors(a,s,i),this.look.lerpVectors(o,c,i),this.look.y+=Math.sin(t*1.1)*.15,this.fov=ql(60,68,i),this._lastShip=r.clone()}};function xd(e){return e=Z(e,0,1),e*e*(3-2*e)}function Sd(e,t,n){switch(t){case`chopper`:return new hd(e,t,n);case`train`:return new gd(e,t,n);case`vtol`:return new _d(e,t,n);case`boat`:return new vd(e,t,n);case`boss`:return new yd(e,t,n);case`final`:return new bd(e,t,n);default:return null}}var Cd=new B,wd=new B,Td=new B,Ed=new B;new B;var Dd=new B;function Od(e,t,n,r){let i=e.x-n.x,a=e.y-n.y,o=e.z-n.z,s=i*t.x+a*t.y+o*t.z,c=i*i+a*a+o*o-r*r,l=s*s-c;if(l<0)return-1;let u=Math.sqrt(l),d=-s-u;if(d<.02){if(c<0)return .02;if(d=-s+u,d<.02)return-1}return d}function kd(e,t,n,r){let i=e.yaw+e.recoilYaw,a=Z(e.pitch+e.recoilPitch,-1.5,1.5),o=Math.cos(a),s=Math.sin(a),c=Math.cos(i),l=Math.sin(i);return t.set(-l*o,s,-c*o),n.set(c,0,-l),r.crossVectors(n,t).normalize(),{yaw:i,pitch:a}}function Ad(e,t){return t.x=e.pos.x,t.y=e.y+1.66-.56*e.crouchAmt-e.landDip*.6+e.jumpBob,t.z=e.pos.z,t}function jd(e,t,n={}){let r=e.inv[t],i=Ru[t];return!r.owned&&(r.owned=!0,r.mag=i.mag,r.reserve=i.startReserve,n.silent||(e.ui.toast(`ACQUIRED · ${i.name}`,`weapon`,i.glow),e.audio.play(`weaponPickup`),e.stats.pickups++),(n.select||!e.player.weapon)&&Md(e,t,!0),!0)}function Md(e,t,n=!1){let r=e.player,i=e.inv[t];if(!i||!i.owned||r.weapon===t&&!n)return!1;r.weapon=t,r.reloadT=0,r.reloadActive=!1,r.pumpT=0,r.switchT=n?0:.36,r.switchDur=.36,r.switchFromDown=!0,r.adsT=0,r.kickPos=0,r.kickVel=0,r.kickRot=0,n||e.audio.play(`switch`);for(let n of zu)e.viewmodels.models[n]&&(e.viewmodels.models[n].group.visible=n===t);return e.ui&&e.ui.setActiveSlot&&e.ui.setActiveSlot(t),!0}function Nd(e,t){let n=e.player,r=zu.filter(t=>e.inv[t].owned);r.length<2||Md(e,r[(r.indexOf(n.weapon)+t+r.length)%r.length])}function Pd(e){let t=e.player,n=Ru[t.weapon],r=e.inv[t.weapon];return!r||t.reloadT>0||t.switchT>.15||t.dead||r.mag>=n.mag||!n.infinite&&r.reserve<=0?!1:(t.reloadT=n.reload,t.reloadDur=n.reload,t.reloadActive=!0,e.audio.play(`reloadStart`),!0)}function Fd(e){let t=e.player,n=Ru[t.weapon],r=e.inv[t.weapon],i=n.mag-r.mag;if(!(i<=0)){if(n.infinite)r.mag=n.mag;else{let e=Math.min(i,r.reserve);r.mag+=e,r.reserve-=e}e.audio.play(`reloadEnd`),t.reloadT=0,t.reloadActive=!1}}function Id(e){let t=e.player,n=Ru[t.weapon],r=ql(n.spread,n.adsSpread,t.adsT);return r+=t.bloom,t.speed2d>1.2&&(r+=.011*(t.sprinting?1.7:1)),t.onGround||(r+=.02),r*=1-.3*t.crouchAmt}function Ld(e){let t=e.player;if(!t||t.dead||e.state!==`playing`)return!1;let n=Ru[t.weapon],r=e.inv[t.weapon];if(t.fireCD>0||t.reloadT>0||t.switchT>0||t.pendingFinal>0)return!1;if(r.mag<=0)return Pd(e)||t.fireCD<=0&&(e.audio.play(`empty`),t.fireCD=.22),!1;r.mag--,t.fireCD=60/n.rpm,t.lastShotT=e.time,e.stats.shots++,t.flashT=.055,t.flashSeed=Math.random();let i=Ad(t,new B);kd(t,Cd,wd,Td);let a=Id(e);t.bloom=Math.min(.022,t.bloom+.0038);let o=Dd.copy(i).addScaledVector(Cd,.85).addScaledVector(wd,.17).addScaledVector(Td,-.13).clone(),s=Bu[t.weapon],c=!1,l=!1,u=!1,d=new Set,f=n.pellets>1?3:1;for(let r=0;r<n.pellets;r++){let p=Math.random()*Math.PI*2,m=Math.sqrt(Math.random())*a;Ed.copy(Cd).addScaledVector(wd,Math.cos(p)*m).addScaledVector(Td,Math.sin(p)*m).normalize();let h=Math.hypot(Ed.x,Ed.z)||1e-4,g=Ed.x/h,_=Ed.z/h,v=n.range*Math.max(h,.3),y=e.world.raycast({x:i.x,z:i.z},{x:g,z:_},v),b=y.dist,x=y.kind,S=y.obstacle,C=null,w=null;for(let t of e.enemies){if(t.dead||d.has(t))continue;let e=t.getHitSpheres();for(let n of e){let e=Od(i,Ed,n,n.r);if(e>0){let r=e*h;r<b&&(b=r,x=`enemy`,C=t,w=n,S=null)}}}let T=new B().copy(i).addScaledVector(Ed,b/h);if(r<f&&e.tracers.spawn(t.weapon===`rail`||r===0?o.clone():o.clone().addScaledVector(wd,(r-1)*.08),T,s,t.weapon===`rail`?.075:.028,t.weapon===`rail`?.16:.07),x===`enemy`&&C){let r=n.damage*w.mult;t.weapon===`shotgun`&&(r*=Z(1.12-b/n.range*.7,.35,1));let i=w.mult>=1.4,a=C.takeDamage(r,{weapon:t.weapon,head:i,point:T.clone()});if(c=!0,i&&(l=!0),a&&(u=!0),e.particles.emit({pos:T,count:5,color:C.accentHex||0xffffff,color2:0xffffff,speedMin:1,speedMax:4.5,life:.3,size:.24,jitter:.08,gravity:4}),n.pierce)d.add(C);else break}else x===`barrel`&&S?(S.hp-=n.damage*(t.weapon===`shotgun`?.45:1),e.particles.emit({pos:T,count:6,color:0xffd27a,color2:0xffffff,speedMin:1,speedMax:5.5,life:.3,size:.2,jitter:.05,gravity:6}),S.hp<=0?Kd(e,S):Math.random()<.4&&e.audio.play(`hit`,{vol:.5,rate:.7})):x!==`none`&&e.particles.emit({pos:T,count:4,color:0xfff0c0,color2:0x9fd8ff,speedMin:1,speedMax:4.5,life:.28,size:.19,jitter:.05,gravity:5})}c&&(e.stats.hits++,t.hitT=.24,e.ui.hitMarker(u?`kill`:l?`head`:`hit`),e.audio.play(u?`kill`:l?`headshot`:`hit`));let p=.62+.38*(1-t.adsT);return t.recoilPitch+=n.recoil*(.7+Math.random()*.3)*p,t.recoilYaw+=(Math.random()-.5)*n.recoil*.65*p,t.kickVel+=n.kick*12,t.kickRot=Math.min(.35,t.kickRot+n.kick*.045),e.shake=Math.min(.5,e.shake+n.kick*.035),t.weapon===`shotgun`&&(t.pumpT=.46,Rd(e,`pump`,.2)),t.weapon===`rail`&&(e.tracerGlow=.4),e.audio.play(n.fireSound,{vol:.9,rate:.97+Math.random()*.06}),e.vmLight&&(e.vmLight.intensity=2.3),!0}function Rd(e,t,n,r){e.timers.push({t:n,fn:()=>e.audio.play(t,r)})}function zd(e,t){let n=e.player,r=e.input;if(!n)return;n.fireCD=Math.max(0,n.fireCD-t),n.switchT=Math.max(0,n.switchT-t),n.pumpT=Math.max(0,n.pumpT-t),n.flashT=Math.max(0,n.flashT-t),n.hitT=Math.max(0,n.hitT-t),n.bloom=Math.max(0,n.bloom-t*.032),n.kickRot=Math.max(0,n.kickRot-t*1.9),n.reloadT>0&&(n.reloadT-=t,n.reloadT<=0&&Fd(e));let i=Math.min(1,t*7.5);n.recoilPitch=ql(n.recoilPitch,0,i),n.recoilYaw=ql(n.recoilYaw,0,i);let a=Ru[n.weapon],o=e.inv[n.weapon],s=r.ads&&n.switchT<=0&&n.reloadT<=0&&n.pendingFinal<=0;n.adsT=Z(n.adsT+(s?1:-1)*t*7.5,0,1),n.pendingFinal<=0?(r.firePressed&&(r.firePressed=!1,n.pendingFinal<=0&&Ld(e)),r.fire&&a.auto&&n.pendingFinal<=0&&Ld(e)):r.firePressed=!1,o.mag<=0&&n.reloadT<=0&&n.fireCD<=0&&(a.infinite||o.reserve>0)&&n.lastShotT>0&&e.time-n.lastShotT>.35&&e.time-n.lastShotT<.7&&!n.autoReloaded&&(n.autoReloaded=!0,Pd(e)),o.mag>0&&(n.autoReloaded=!1)}function Bd(e,t){let n=e.player,r=e.viewmodels;if(!n)return;let i=e.time,a=Ru[n.weapon],o=r.models[n.weapon];if(!o)return;for(let e of zu){let t=r.models[e];t&&(t.group.visible=e===n.weapon&&r.root.visible&&!(e===`rail`&&n.adsT>.72))}let s=o.group,c=Yl(Z(n.adsT,0,1));if(o.holo){let e=1-Jl(.25,.6,c);o.holo.visible=e>.02,o.holo.traverse(t=>{t.isMesh&&(t.material.opacity=e)})}let l=a.hip,u=a.ads,d=ql(l[0],u[0],c),f=ql(l[1],u[1],c),p=ql(l[2],u[2],c),m=(1-c*.82)*n.bobAmt;d+=Math.sin(n.bobPhase)*.016*m,f+=Math.abs(Math.cos(n.bobPhase))*.014*m-.006*m,f+=Math.sin(i*1.5)*.0035*(1-c*.7),d+=Math.sin(i*.8)*.0025*(1-c*.7);let h=n.sprintAmt||0;d-=.055*h*(1-c),f-=.045*h*(1-c),p+=.03*h,n.kickVel+=(-n.kickPos*150-n.kickVel*17)*t,n.kickPos+=n.kickVel*t,p+=n.kickPos*.048;let g=n.kickPos*.04+n.kickRot*.6,_=.025*(1-c)+n.kickRot*.12,v=0;if(n.reloadT>0){let e=Z(1-n.reloadT/n.reloadDur,0,1),t=Math.sin(Z(e,0,1)*Math.PI);f-=t*.16,d+=t*.02,p-=t*.02,g+=t*.42,_+=t*.3,v+=t*.28}if(n.switchT>0){let e=Z(n.switchT/n.switchDur,0,1),t=e*e;f-=t*.3,g-=t*.55,v+=t*.2}if(v+=h*.2-n.kickPos*.012,g+=Math.sin(i*1.3)*.004*(1-c),s.position.set(d,f,p),s.rotation.set(g,ql(.03,0,c)+_+h*.24,v),o.pump){let e=n.pumpT>0?Math.sin((1-n.pumpT/.46)*Math.PI):0;o.pump.position.z=-.43+e*.17}let y=e.muzzleFlash;if(y&&(y.visible=n.flashT>0,y.visible)){let e=n.flashT/.055,t=(a.kick>1.5?1.8:a.kick>1?1.35:1)*(.7+(n.flashSeed||.5)*.7);y.position.set(d+0,f+.1,p-.78),y.scale.setScalar(t*(.7+.5*e)),y.rotation.z=(n.flashSeed||0)*6.28+i*30}e.vmLight&&(e.vmLight.intensity=ql(e.vmLight.intensity,.5,Math.min(1,t*14)))}function Vd(e,t,n){let r=e.player;for(let i of e.pickups){if(i.taken||(i.update(t,n,e.camera),!r||r.dead))continue;let a=r.pos.x-i.x,o=r.pos.z-i.z,s=a*a+o*o,c=i.type===`weapon`?1.7:1.4;s<c*c&&Hd(e,i)}}function Hd(e,t){if(t.taken)return!1;let n=e.player;if(t.type===`weapon`){let n=t.weaponId,r=e.inv[n],i=Ru[n];if(!r.owned)return jd(e,n,{select:!0}),t.collect(),!0;let a=i.ammoPerPickup*2;return r.reserve>=i.maxReserve?(Ud(e,`RESERVE FULL`),!1):(r.reserve=Math.min(i.maxReserve,r.reserve+a),t.collect(),e.audio.play(`pickup`),e.stats.pickups++,e.ui.toast(`+${a} ${i.name} AMMO`,`ammo`,i.glow),!0)}if(t.type===`ammo`||t.type===`ammoBig`){let n=t.type===`ammoBig`,r={rifle:n?75:30,shotgun:n?18:8,rail:n?7:3},i=0,a=[];for(let t of[`rifle`,`shotgun`,`rail`]){let n=e.inv[t];if(!n.owned)continue;let o=Ru[t],s=Math.min(o.maxReserve-n.reserve,r[t]);s>0&&(n.reserve+=s,i+=s,a.push(`${o.name.split(`-`)[0]} +${s}`))}return i<=0?(Ud(e,`AMMO FULL`),!1):(t.collect(),e.audio.play(`pickup`),e.stats.pickups++,e.ui.toast(n?`AMMO CACHE · ${a.join(`  `)}`:`AMMO · ${a.join(`  `)}`,`ammo`,0xffd45c),!0)}if(t.type===`med`){if(n.hp>=n.maxHp-.5)return Ud(e,`HEALTH FULL`),!1;let r=Math.min(40,n.maxHp-n.hp);return n.hp+=r,t.collect(),e.audio.play(`heal`),e.stats.pickups++,e.ui.toast(`+${Math.round(r)} HEALTH`,`heal`,8257458),!0}if(t.type===`armor`){if(n.armor>=n.maxArmor-.5)return Ud(e,`PLATES FULL`),!1;let r=Math.min(50,n.maxArmor-n.armor);return n.armor+=r,t.collect(),e.audio.play(`heal`,{rate:.8}),e.stats.pickups++,e.ui.toast(`+${Math.round(r)} ARMOR`,`armor`,7334143),!0}return!1}function Ud(e,t){e.time-(e._lastDenyT||-10)<1.4||(e._lastDenyT=e.time,e.ui.toast(t,`deny`,0x9aa0b8),e.audio.play(`deny`,{vol:.4}))}function Wd(e,t,n=`enemy`){let r=e.player;if(!r||r.dead||e.godMode||r.invuln>0)return;let i=t;if(r.armor>0){let e=Math.min(r.armor,i*.6);r.armor-=e,i-=e}r.hp-=i,r.hurtT=.5,r.invuln=.08,e.shake=Math.min(1.4,e.shake+.35),e.ui.damageFlash(Math.min(1,t/28)),e.audio.play(r.armor>0&&t>12?`armorHit`:`hurt`,{vol:.9}),r.hp<=0&&(r.hp=0,Gd(e,n))}function Gd(e,t){let n=e.player;n.dead||(n.dead=!0,e.audio.play(`death`),e.onPlayerDeath(t))}function Kd(e,t){if(!t.alive)return;t.alive=!1,t.mesh&&(t.mesh.visible=!1),e.stats.barrels++;let n=new B(t.x,.85,t.z);e.fx.explosion(n,2.3,0xffe27a,0xff4f2a),e.fx.ring({x:t.x,z:t.z},7.5,0xffa63d,.55);let r=Math.hypot(e.player.pos.x-t.x,e.player.pos.z-t.z);e.audio.play(`explosion`,{vol:Z(1.05-r/55,.35,1)}),e.particles.emit({pos:{x:t.x,y:.9,z:t.z},count:26,color:0xffd166,color2:0xff4a2a,speedMin:2,speedMax:11,up:3.5,life:.8,size:.85,gravity:5,jitter:.5,drag:1.3,vary:.25}),e.particles.emit({pos:{x:t.x,y:1.6,z:t.z},count:16,color:9075356,color2:2760760,speedMin:1,speedMax:4.5,up:4.2,life:2,size:2,gravity:-1.6,jitter:.8,drag:.6,vary:.35}),e.shake=Math.min(1.2,e.shake+Z(.8-r/30,.1,.8));for(let n of e.world.obstacles)if(n.alive&&n.kind===`barrel`&&n!==t){let r=Math.hypot(n.x-t.x,n.z-t.z);r<5&&e.pendingBarrels.push({ob:n,t:.12+r*.035})}let i=e.enemies.slice();for(let e of i){if(e.dead)continue;let n=Math.hypot(e.x-t.x,e.z-t.z);if(n<6.4){let t=175*(1-n/8.2);e.takeDamage(t,{weapon:`barrel`,head:!1})}}!e.player.dead&&r<5.2&&Wd(e,48*e.diff.enemyDmg*(1-r/6.4),`barrel`)}var qd={recruit:{id:`recruit`,name:`RECRUIT`,tag:`STORY FIRST`,enemyHp:.78,enemySpeed:.86,enemyDmg:.6,scoreMult:.75,desc:`Lighter resistance and softer bullets. For operatives who just want to see the exits.`},agent:{id:`agent`,name:`AGENT`,tag:`INTENDED`,enemyHp:1,enemySpeed:1,enemyDmg:1,scoreMult:1,desc:`The night as it was written. Every extraction goes wrong. Every bullet counts.`},nightmare:{id:`nightmare`,name:`NIGHTMARE`,tag:`NO BRAKES`,enemyHp:1.32,enemySpeed:1.1,enemyDmg:1.45,scoreMult:1.5,desc:`Faster, meaner, hungrier. Bring ammunition. Bring several.`}},Jd={unlocked:`ggo_unlocked_v1`,cleared:`ggo_cleared_v1`,diff:`ggo_diff_v1`,muted:`ggo_muted_v1`},Yd={MIRA:`#5de8ff`,ROOK:`#ffd166`,VANTA:`#ff8a4c`,GEKKO:`#7dffb2`,WARDEN:`#ff5c6c`,COMMS:`#b9c6e6`},Xd={uniforms:{tDiffuse:{value:null},uTime:{value:0},uDamage:{value:0},uLow:{value:0},uSpeed:{value:0},uScope:{value:0},uAspect:{value:16/9},uFlash:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uDamage, uLow, uSpeed, uScope, uAspect, uFlash;
    varying vec2 vUv;
    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }
    void main() {
      vec2 c = vUv - 0.5;
      vec2 uv = vUv;
      vec2 ca = c * vec2(uAspect * 0.8, 1.0);
      float r2 = length(ca);
      vec4 col = texture2D(tDiffuse, uv);
      // chromatic split when hurt
      if (uDamage > 0.001) {
        vec2 off = c * uDamage * 0.016;
        col.r = mix(col.r, texture2D(tDiffuse, uv + off).r, 0.8);
        col.b = mix(col.b, texture2D(tDiffuse, uv - off).b, 0.8);
      }
      // saturation pop for the cel look
      float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
      col.rgb = mix(vec3(lum), col.rgb, 1.1);
      col.rgb = clamp((col.rgb - 0.5) * 1.04 + 0.5, 0.0, 1.6);
      // radial anime speed lines at screen edges while sprinting
      if (uSpeed > 0.01) {
        vec2 sc = c * vec2(uAspect, 1.0);
        float ang = atan(sc.y, sc.x);
        float rad = length(sc);
        float wobble = sin(rad * 26.0 - uTime * 7.0) * 0.55;
        float seg = floor(ang * 24.0 / 3.14159 + wobble + 0.5);
        float n = hash(vec2(seg, floor(uTime * 22.0) * 0.37 + seg * 0.13));
        float streak = smoothstep(0.84, 0.99, n) * smoothstep(0.33, 0.74, rad);
        float fadeEdge = smoothstep(0.5, 0.98, rad);
        col.rgb += vec3(0.78, 0.92, 1.0) * streak * fadeEdge * uSpeed * 0.5;
      }
      // damage + low health red rim
      float edge = smoothstep(0.3, 0.86, r2);
      float pulse = 0.72 + 0.28 * sin(uTime * 6.0);
      col.rgb = mix(col.rgb, vec3(0.94, 0.07, 0.15), edge * uDamage * 0.62);
      col.rgb = mix(col.rgb, vec3(0.78, 0.02, 0.1), edge * uLow * 0.42 * pulse);
      // muzzle flash lift
      col.rgb += vec3(1.0, 0.9, 0.7) * uFlash * (0.2 + 0.55 * edge);
      // vignette
      col.rgb *= 1.0 - 0.32 * smoothstep(0.42, 1.05, r2);
      // film grain
      col.rgb += (hash(uv * vec2(1733.0, 977.0) + fract(uTime) * 61.0) - 0.5) * 0.026;
      // rail scope mask
      if (uScope > 0.001) {
        vec2 q = (vUv - 0.5) * vec2(uAspect, 1.0);
        float d = length(q);
        float mask = smoothstep(0.33, 0.345, d);
        float ring = smoothstep(0.358, 0.35, d) * smoothstep(0.338, 0.345, d);
        col.rgb = mix(col.rgb, col.rgb * 0.16 + vec3(0.02, 0.03, 0.08), mask * uScope);
        col.rgb = mix(col.rgb, vec3(0.72, 0.52, 1.0), ring * 0.85 * uScope);
        col.rgb *= 1.0 - 0.22 * smoothstep(0.18, 0.33, d) * uScope;
      }
      gl_FragColor = vec4(col.rgb, 1.0);
    }
  `},Zd=new B;new B;function Qd(e){if(!e)return;e.parent?.remove(e);let t=new Set;e.traverse(e=>{e.geometry&&e.geometry.dispose();let n=Array.isArray(e.material)?e.material:e.material?[e.material]:[];for(let e of n)e&&e!==Ul&&!t.has(e)&&(t.add(e),e.map&&e.map.dispose(),e.dispose())})}function $d(e,t,n){return{pos:new B(e,0,t),y:0,vy:0,onGround:!0,vel:{x:0,z:0},speed2d:0,yaw:n,pitch:0,recoilYaw:0,recoilPitch:0,hp:100,maxHp:100,armor:0,maxArmor:100,dead:!1,weapon:null,fireCD:0,lastShotT:-10,bloom:0,adsT:0,reloadT:0,reloadDur:0,reloadActive:!1,autoReloaded:!1,pumpT:0,switchT:0,switchDur:.36,switchFromDown:!0,pendingFinal:0,kickPos:0,kickVel:0,kickRot:0,flashT:0,flashSeed:0,hitT:0,crouching:!1,crouchAmt:0,sprinting:!1,sprintAmt:0,bobPhase:0,bobAmt:0,landDip:0,jumpBob:0,stepAcc:0,invuln:0,hurtT:0}}var ef=class{constructor(e,t){this.canvas=e,this.ui=t||null,this.ui&&(this.ui.game=this),this.renderer=new cl({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=0,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.maxAniso=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.scene=new bn,this.scene.userData.maxAniso=this.maxAniso,this.camera=new Ta(78,16/9,.05,420),this.camera.rotation.order=`YXZ`,this.scene.add(this.camera),this.particles=new Ql(this.scene,640),this.tracers=new $l(this.scene),this.fx=new eu(this.scene),this.audio=new Zu,this.viewmodels=Gu(),this.viewmodels.root.visible=!1,this.camera.add(this.viewmodels.root),this.vmLight=new Da(0xd6e4ff,.5,7,2),this.vmLight.position.set(.12,.18,.15),this.camera.add(this.vmLight),this.muzzleFlash=this._buildMuzzleFlash(),this.camera.add(this.muzzleFlash),this.composer=new _l(this.renderer),this.renderPass=new vl(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new bl(new z(1280,720),.42,.55,.82),this.composer.addPass(this.bloomPass),this.composer.addPass(new Sl),this.postPass=new ml(Xd),this.composer.addPass(this.postPass),this.state=`boot`,this.time=0,this.levelIndex=0,this.level=null,this.world=null,this.enemies=[],this.pickups=[],this.rockets=[],this.pendingBarrels=[],this.timers=[],this.boss=null,this.bossFight=!1,this.bossSpawned=!1,this.bossCheckpoint=!1,this.bossDropped=new Set,this.bossBarksShown=new Set,this.cutscene=null,this.cutsceneKind=null,this.cutsceneDone=null,this.triggers=[],this.shake=0,this.tracerGlow=0,this.time2=0,this.deathT=0,this.victoryT=0,this.hadLock=!1,this.lastWheel=0,this.titleIdx=0,this.titleFirst=!0,this.dialogue=[],this.dialogueCur=null,this.dialogueGap=0,this.inv={},this.player=$d(0,0,0),this.stats=this.freshStats(),this.godMode=!1,this.diffId=`agent`,this.diff=qd.agent,this.unlocked=1,this.cleared=new Set,this.bypassLock=!1,this.lookEnabled=!0,this._load(),this.input={keys:{},fire:!1,firePressed:!1,ads:!1,jumpPressed:!1,interactPressed:!1},this._bindEvents(),this.resize()}_buildMuzzleFlash(){let e=new H,t=new Er({color:0xfff3b8,transparent:!0,opacity:.88,blending:2,depthWrite:!1,depthTest:!1,fog:!1,side:2}),n=new Er({color:0xffa53d,transparent:!0,opacity:.85,blending:2,depthWrite:!1,depthTest:!1,fog:!1,side:2});for(let r of[0,Math.PI/4,-Math.PI/4]){let i=new W(new ki(.25,.25),r===0?t:n);i.rotation.z=r,e.add(i)}let r=new W(new xi(.055,.3,6),t);r.rotation.x=-Math.PI/2,r.position.z=-.14,e.add(r);for(let t of e.children)t.renderOrder=9;return e.visible=!1,e}freshStats(){return{time:0,kills:0,headshots:0,shots:0,hits:0,score:0,pickups:0,barrels:0}}_load(){try{let e=parseInt(localStorage.getItem(Jd.unlocked)||`1`,10);this.unlocked=Z(Number.isFinite(e)?e:1,1,zl.length);let t=JSON.parse(localStorage.getItem(Jd.cleared)||`[]`);Array.isArray(t)&&(this.cleared=new Set(t));let n=localStorage.getItem(Jd.diff);n&&qd[n]&&(this.diffId=n);let r=localStorage.getItem(Jd.muted)===`1`;this.audio.setMuted(r)}catch{}this.diff=qd[this.diffId]||qd.agent}_save(){try{localStorage.setItem(Jd.unlocked,String(this.unlocked)),localStorage.setItem(Jd.cleared,JSON.stringify([...this.cleared])),localStorage.setItem(Jd.diff,this.diffId),localStorage.setItem(Jd.muted,this.audio.muted?`1`:`0`)}catch{}}setDifficulty(e){qd[e]&&(this.diffId=e,this.diff=qd[e],this._save())}toggleMute(){this.audio.setMuted(!this.audio.muted),this._save(),this.ui&&this.ui.syncMute()}_bindEvents(){window.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`keydown`,e=>this._onKeyDown(e)),window.addEventListener(`keyup`,e=>{this.input.keys[e.code]=!1}),window.addEventListener(`blur`,()=>{this.input.keys={},this.input.fire=!1,this.input.ads=!1}),document.addEventListener(`mousemove`,e=>this._onMouseMove(e)),document.addEventListener(`mousedown`,e=>this._onMouseDown(e)),document.addEventListener(`mouseup`,e=>this._onMouseUp(e)),document.addEventListener(`contextmenu`,e=>{e.target===this.canvas&&e.preventDefault()}),document.addEventListener(`wheel`,e=>{if(this.state!==`playing`||!this._canLook())return;let t=performance.now();t-this.lastWheel<130||(this.lastWheel=t,Nd(this,e.deltaY>0?1:-1))},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement===this.canvas?(this.hadLock=!0,this.ui&&this.ui.setLockHint(!1)):(this.hadLock&&this.state===`playing`&&!this.bypassLock&&this.pause(),this.hadLock=!1)})}_canLook(){return this.bypassLock||document.pointerLockElement===this.canvas}requestLock(){if(this.bypassLock)this.ui&&this.ui.setLockHint(!1);else try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}setBypassLock(e){this.bypassLock=!!e,this.bypassLock&&(this.hadLock=!1,this.ui&&this.ui.setLockHint(!1))}_onMouseMove(e){if(this.state!==`playing`||!this.lookEnabled||!this._canLook())return;let t=this.player;if(!t)return;let n=Ru[t.weapon]||Ru.pistol,r=Yl(Z(t.adsT,0,1)),i=.00215;n.scope?i*=ql(1,.42,r):i*=ql(1,.72,r),t.yaw-=(e.movementX||0)*i,t.pitch-=(e.movementY||0)*i,t.pitch=Z(t.pitch,-1.45,1.45),t.yaw>Math.PI*2&&(t.yaw-=Math.PI*2),t.yaw<-Math.PI*2&&(t.yaw+=Math.PI*2)}_onMouseDown(e){if(this.state===`playing`){let t=e.target===this.canvas||this.ui&&this.ui.isHudTarget(e.target);if(!this._canLook()){t&&this.requestLock();return}e.button===0&&(this.input.fire=!0,this.input.firePressed=!0),e.button===2&&(this.input.ads=!0)}else(this.state===`title`||this.state===`select`||this.state===`briefing`)&&this.audio.init()}_onMouseUp(e){e.button===0&&(this.input.fire=!1),e.button===2&&(this.input.ads=!1)}_onKeyDown(e){let t=e.code;if([`Space`,`Enter`,`ArrowUp`,`ArrowDown`,`Tab`].includes(t)&&e.target&&e.target.tagName===`BUTTON`||(t===`Space`||t.startsWith(`Arrow`))&&e.preventDefault(),t===`Escape`){if(this.state===`playing`){this.pause();return}if(this.state===`paused`){this.resume();return}if(this.state===`select`||this.state===`briefing`){this.showTitle();return}}if(this.state===`cutscene`){t!==`Space`&&t!==`Enter`||e.repeat||(e.preventDefault(),this.finishCutscene());return}if(this.state===`paused`){t===`KeyM`&&this.toggleMute();return}if(this.state!==`playing`)return;let n=this.player;if(this.input.keys[t]=!0,!e.repeat){switch(t){case`Space`:this.input.jumpPressed=!0;break;case`KeyE`:this.input.interactPressed=!0;break;case`KeyR`:Pd(this);break;case`KeyQ`:Nd(this,1);break;case`Digit1`:case`Digit2`:case`Digit3`:case`Digit4`:{let e=zu[Number(t.slice(-1))-1];this.inv[e]&&this.inv[e].owned&&Md(this,e);break}case`KeyM`:this.toggleMute()}n.dead&&(this.input.keys={})}}resize(){let e=window.innerWidth,t=window.innerHeight;this.width=e,this.height=t,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.composer.setSize(e,t),this.bloomPass.setSize(e,t),this.postPass&&(this.postPass.uniforms.uAspect.value=e/t)}render(){this.composer.render()}_clearScene(){if(this.cutscene){try{this.cutscene.dispose()}catch{}this.cutscene=null}for(let e of this.rockets)e.mesh&&(this.scene.remove(e.mesh),Qd(e.mesh)),e.ring&&(this.scene.remove(e.ring),e.ring.geometry.dispose(),e.ring.material.dispose());this.rockets=[],this.pendingBarrels=[];for(let e of this.enemies)Qd(e.root);if(this.enemies=[],this.pickups=[],this.boss=null,this.timers=[],this.world){try{this.world.dispose()}catch{}this.world=null}this.fx.clear(),this.tracers.clear(),this.shake=0,this.dialogue=[],this.dialogueCur=null,this.dialogueGap=0,this.ui&&(this.ui.setBossBar(null),this.ui.prompt(null),this.ui.setLockHint(!1))}init(){return this.showTitle(!0),this}showTitle(e=!1){this.audio.stopMusic(),this._clearScene(),this.ui&&(this.ui.hideHud(),this.ui.letterbox(!1),this.ui.setSubtitle(null)),this.titleFirst?(this.titleIdx=0,this.titleFirst=!1):e||(this.titleIdx=(this.titleIdx+1)%zl.length),this.level=zl[this.titleIdx],this.levelIndex=this.titleIdx,this.world=new Du(this.scene,this.level,{titleOnly:!1}),this.state=`title`,this.viewmodels.root.visible=!1,this.muzzleFlash.visible=!1,this.camera.fov=56,this.camera.updateProjectionMatrix(),this._titleCamera(0),this.ui&&this.ui.showTitle(),document.pointerLockElement===this.canvas&&document.exitPointerLock()}_titleCamera(e){let[t,n,r]=Bl.pos,i=Math.sin(e*.11)*2.4;this.camera.position.set(t+i,n+Math.sin(e*.19)*.5,r+Math.cos(e*.11)*1),this.camera.lookAt(Bl.look[0]+i*.25,Bl.look[1]+Math.sin(e*.13)*.3,Bl.look[2])}openSelect(){(this.state===`title`||this.state===`select`)&&(this.audio.init(),this.audio.play(`confirm`),this.state=`select`,this.ui&&this.ui.showSelect())}backToTitle(){this.audio.play(`ui`),this.showTitle()}openBriefing(e){e<0||e>=zl.length||(e>=this.unlocked?this.audio.play(`deny`):(this.audio.init(),this.audio.play(`select`),this.levelIndex=e,this.state=`briefing`,this.ui&&this.ui.showBriefing(e)))}startLevel(e,t={}){this.audio.init(),this._clearScene(),this.ui&&(this.ui.hideScreens(),this.ui.letterbox(!1)),this.levelIndex=Z(e,0,zl.length-1);let n=this.level=zl[this.levelIndex],r=this.world=new Du(this.scene,n);for(let e of r.enemySpawns)this.enemies.push(new Lu(this,e.type,e.x,e.z));for(let e of r.pickupSpawns)this.pickups.push(new Xu(this,{type:e.type,weapon:e.weapon,x:e.x,z:e.z}));this.triggers=n.triggers.map(e=>({...e,fired:!1})),this.stats=this.freshStats(),this.bossFight=!1,this.bossSpawned=!1,this.bossCheckpoint=!1,this.bossDropped=new Set,this.bossBarksShown=new Set,this.victoryT=0,this.deathT=0,this.cutsceneDone=null,this.cutsceneKind=null;let i=r.playerStart,a=r.extractionPos,o=Math.atan2(-(a.x-i.x),-(a.z-i.z)),s=this.player=$d(i.x,i.z,o);this.inv={};for(let e of zu)this.inv[e]={owned:!1,mag:0,reserve:0};for(let e of n.startWeapons)jd(this,e,{silent:!0});s.weapon=null,Md(this,n.startWeapons[n.startWeapons.length-1],!0),this.input.fire=!1,this.input.ads=!1,this.input.firePressed=!1,this.input.jumpPressed=!1,this.input.interactPressed=!1,this.input.keys={},this.camera.fov=78,this.camera.updateProjectionMatrix(),this.viewmodels.root.visible=!0,this.muzzleFlash.visible=!1,this.postPass.uniforms.uScope.value=0,this.state=`playing`,this.ui&&this.ui.startHud(n),this.audio.startMusic(n.theme.music,`normal`),t.checkpoint===`boss`&&n.boss?this._setupBossCheckpoint():n.intro.forEach((e,t)=>this.showSubtitle({s:e.s,text:e.t,dur:Math.max(2.6,Math.min(5.2,e.t.length*.052)),delay:1.9+t*.5})),this.requestLock()}restartLevel(){this.audio.play(`confirm`),this.startLevel(this.levelIndex)}_setupBossCheckpoint(){this.level;for(let e of this.enemies)Qd(e.root);this.enemies=[];let e=this.player,t=this.world.cellCenter(12,7);e.pos.set(t.x,0,t.z),e.hp=e.maxHp,e.armor=50,e.yaw=Math.atan2(-(this.world.cellCenter(12,4).x-t.x),-(this.world.cellCenter(12,4).z-t.z)),e.pitch=.02;for(let e of zu){this.inv[e].owned||jd(this,e,{silent:!0});let t=Ru[e];this.inv[e].mag=t.mag,t.infinite||(this.inv[e].reserve=Math.max(this.inv[e].reserve,t.startReserve))}Md(this,`rifle`,!0),this.beginBossFight(!0)}pause(){this.state===`playing`&&(this.state=`paused`,this.input.keys={},this.input.fire=!1,this.input.ads=!1,this.audio.play(`ui`),this.ui&&this.ui.showPause(),document.pointerLockElement===this.canvas&&document.exitPointerLock())}resume(){this.state===`paused`&&(this.state=`playing`,this.audio.play(`confirm`),this.ui&&this.ui.hideScreens(),this.requestLock())}quitToTitle(){this.audio.stopMusic(),this.showTitle()}onPlayerDeath(e){if(this.state!==`playing`)return;this.state=`dead`,this.deathT=0,this.input.fire=!1,this.input.ads=!1,this.input.keys={},this.audio.stopMusic(),this.audio.play(`death`),this.ui&&(this.ui.prompt(null),this.ui.setBossBar(this.boss&&!this.boss.dead?{ratio:this.boss.hp/this.boss.maxHp,phase:this.boss.bossPhase}:null)),document.pointerLockElement===this.canvas&&document.exitPointerLock();let t=this.bossCheckpoint&&this.boss&&!this.boss.dead;this.ui&&this.ui.showDead(t)}retryBossCheckpoint(){this.audio.play(`confirm`),this.startLevel(this.levelIndex,{checkpoint:`boss`})}pad(){return{ex:this.world.extractionPos.x,ez:this.world.extractionPos.z}}enemyShoot(e,t,n,r,i){let a=this.player;if(!a||a.dead)return;let o=e.def,s=e.isBoss?e.shotIndex++%2:0,c=e.getMuzzleWorld(s).clone(),l=Ad(a,Zd).clone().clone();l.y-=.5+(Math.random()-.5)*.25;let u=o.hitChance*Z(1.18-r/62,.42,1.05);a.crouching&&(u*=.8),a.sprinting&&(u*=.72),a.speed2d>4&&(u*=.86),u*=this.diff.enemyHit??1;let d=Math.random()<u,f=l.clone();if(!d){let e=t/(r||1),i=n/(r||1),a=-i,o=e,s=(Math.random()<.5?-1:1)*(.75+Math.random()*1.9),c=.4+Math.random()*4.5;f.x+=a*s+e*c,f.z+=o*s+i*c,f.y+=(Math.random()-.5)*2.2+.2}let p=f.x-c.x,m=f.z-c.z,h=Math.hypot(p,m)||1,g=this.world.raycastWalls2D(c.x,c.z,p/h,m/h,h),_=Math.min(h,g+.05);f.x=c.x+p/h*_,f.z=c.z+m/h*_;let v=e.isBoss?0xffd166:e.accentHex||0xff6070;this.tracers.spawn(c,f,v,e.isBoss?.06:.032,e.isBoss?.09:.06),this.particles.emit({pos:c,count:e.isBoss?5:3,color:v,color2:0xffffff,speedMin:.6,speedMax:3.5,life:.16,size:.35,jitter:.05,drag:2});let y=Z(1.05-r/42,.22,.85);if(e.isBoss?this.audio.play(`bossShoot`,{vol:y*.95,rate:.9+Math.random()*.08}):this.audio.play(`enemyShoot`,{vol:y*.8,rate:.92+Math.random()*.16}),d){let t=o.damage*this.diff.enemyDmg*(.85+Math.random()*.3);e.isBoss&&e.bossPhase>=3&&(t*=1.15),Wd(this,t,`enemy`)}}onEnemyKilled(e,t={}){let n=e.def;this.stats.kills++;let r=n.score;if(t.head&&(this.stats.headshots++,r+=25),r=Math.round(r*(this.diff.scoreMult||1)),this.stats.score+=r,t.weapon!==`debug`&&this.ui){let i=e.isBoss?`WARDEN DESTROYED`:t.head?`HEADSHOT · ${n.name}`:n.name;this.ui.killFeed(i,`+${r}`,t.head)}if(this.ui&&this.ui.bumpKill&&this.ui.bumpKill(),e.isBoss)this.onBossDeath(e);else{Math.random()<n.dropAmmo&&this._spawnDrop(e.x,e.z,Math.random()<.18?`ammoBig`:`ammo`),Math.random()<n.dropMed&&this._spawnDrop(e.x+.4,e.z+.3,`med`);for(let t of this.enemies)t===e||t.dead||t.alerted||Math.hypot(t.x-e.x,t.z-e.z)<13&&t.alert()}}_spawnDrop(e,t,n){if(!this.world)return;let r=e,i=t;if(this.world.collidesCircle(r,i,.25,!0)){let e=this.world.cellOf(r,i),t=this.world.nearestFreeCell(e.c,e.r,!1),n=this.world.cellCenter(t.c,t.r);r=n.x,i=n.z}let a=new Xu(this,{type:n,x:r,z:i});this.pickups.push(a),this.fx.ring({x:r,z:i},1.6,a.color,.45)}onBossPhase(e,t){this.ui&&(this.ui.toast(`WARDEN // PHASE ${t}`,`boss`,0xffd166),this.ui.bossPhasePulse&&this.ui.bossPhasePulse(t)),this.audio.play(`bossRoar`,{vol:.6}),this.shake=Math.min(1.2,this.shake+.5)}onBossDeath(e){if(this.state===`playing`){this.state=`victory`,this.victoryT=2.6,this.player.invuln=999,this.eventT=0,this.input.fire=!1,this.input.ads=!1,this.input.keys={},this.fx.explosion(new B(e.x,2.2,e.z),3.2,0xffe27a,0xff5b3d),this.fx.ring({x:e.x,z:e.z},12,0xffd166,.7),this.particles.emit({pos:{x:e.x,y:2.2,z:e.z},count:40,color:0xffd166,color2:0xff4a2a,speedMin:2,speedMax:12,up:4,life:.9,size:.9,gravity:4,jitter:.8,drag:1.2}),this.audio.play(`explosion`,{vol:1}),this.audio.play(`farBoom`,{vol:.7}),this.audio.stopMusic(),this.shake=1.1;for(let t of this.enemies)!t.dead&&t!==e&&t.takeDamage(99999,{weapon:`debug`});this.timers.push({t:.55,fn:()=>{this.fx.explosion(new B(e.x+1.2,3,e.z-.6),2.2,0xffe27a,0xff5b3d),this.audio.play(`explosion`,{vol:.85}),this.shake=.9}}),this.timers.push({t:1.2,fn:()=>{this.fx.explosion(new B(e.x-1,1.6,e.z+.8),2.4,0xffd166,0xff4a2a),this.audio.play(`explosion`,{vol:.8}),this.shake=.7}}),this.ui&&(this.ui.setBossBar(null),this.ui.prompt(null),this.ui.setObjective(`EXITS: CHANGED`),this.ui.toast(`WARDEN DESTROYED`,`boss`,0xffd166))}}spawnRocket(e,t){if(!this.world||!this.boss)return;this.player;let n=e,r=t;if(this.world.collidesCircle(n,r,.4,!0)||Math.hypot(n-this.boss.x,r-this.boss.z)>34){let e=this.world.cellOf(n,r),t=this.world.nearestFreeCell(e.c,e.r,!1),i=this.world.cellCenter(t.c,t.r);n=i.x,r=i.z}let i=Math.hypot(n-this.boss.x,r-this.boss.z);if(i<3.5){let e=3.5/(i||1);n=this.boss.x+(n-this.boss.x||1)*e,r=this.boss.z+(r-this.boss.z)*e}let a=this.boss,o=new B(a.x,5.4,a.z),s=fd(0xffd0a0);s.scale.setScalar(1.7),this.scene.add(s);let c=new Er({color:0xff4d3d,transparent:!0,opacity:.55,blending:2,depthWrite:!1,side:2,fog:!1}),l=new W(new Ai(4.3,4.75,40),c);l.rotation.x=-Math.PI/2,l.position.set(n,.09,r),this.scene.add(l),this.rockets.push({tx:n,tz:r,from:o,t:0,dur:1.45,mesh:s,ring:l,ringMat:c}),this.audio.play(`rocket`,{vol:.6,rate:1.15}),this.ui&&this.ui.toast(`INCOMING`,`warn`,0xff5c5c)}_updateRockets(e){for(let t=this.rockets.length-1;t>=0;t--){let n=this.rockets[t];n.t+=e;let r=Z(n.t/n.dur,0,1),i=ql(n.from.x,n.tx,r),a=ql(n.from.z,n.tz,r),o=ql(n.from.y,.55,r)+Math.sin(Math.PI*r)*11;n.mesh.position.set(i,o,a),Zd.set(n.tx,.5,n.tz),n.mesh.lookAt(Zd),n.mesh.rotateZ(n.t*14),this.particles.emit({pos:{x:i,y:o,z:a},count:1,color:0xffc45c,color2:0xff5533,speedMin:.4,speedMax:1.4,life:.45,size:.95,jitter:.2,drag:1.5});let s=.5+.5*Math.sin(this.time*22);n.ringMat.opacity=.35+.4*s*(.4+r*.6),n.ring.scale.setScalar(.92+.1*s+.08*r),r>=1&&(this.scene.remove(n.mesh),Qd(n.mesh),this.scene.remove(n.ring),n.ring.geometry.dispose(),n.ringMat.dispose(),this.rockets.splice(t,1),this._explodeRocket(n))}}_explodeRocket(e){let t=new B(e.tx,.6,e.tz);this.fx.explosion(t,2.7,0xffe27a,0xff4a2a),this.fx.ring({x:e.tx,z:e.tz},11,0xff8a3d,.6),this.particles.emit({pos:{x:e.tx,y:.8,z:e.tz},count:32,color:0xffd166,color2:0xff4a2a,speedMin:2,speedMax:12,up:4,life:.85,size:.9,gravity:5,jitter:.6,drag:1.3,vary:.25}),this.particles.emit({pos:{x:e.tx,y:1.6,z:e.tz},count:18,color:8022672,color2:2102830,speedMin:1,speedMax:5,up:4.5,life:2.1,size:2.2,gravity:-1.5,jitter:.9,drag:.6,vary:.35});let n=this.player,r=Math.hypot(n.pos.x-e.tx,n.pos.z-e.tz);this.audio.play(`explosion`,{vol:Z(1.05-r/52,.4,1)}),this.shake=Math.min(1.4,this.shake+.9);for(let t of this.world.obstacles)if(t.alive&&t.kind===`barrel`&&t!==null){let n=Math.hypot(t.x-e.tx,t.z-e.tz);n<4.6&&this.pendingBarrels.push({ob:t,t:.1+n*.04})}if(!n.dead&&r<5.6){let e=40*this.diff.enemyDmg*Z(1-r/6.6,0,1)+6*this.diff.enemyDmg;Wd(this,e,`rocket`)}}bossStomp(e){let t={x:e.x,z:e.z};this.fx.ring(t,13,0xffc65c,.65),this.fx.ring(t,7.5,0xff5c4a,.45);for(let t=0;t<3;t++)this.particles.emit({pos:{x:e.x+(Math.random()-.5)*3,y:.25,z:e.z+(Math.random()-.5)*3},count:18,color:0xe8c8a8,color2:8018024,speedMin:2.5,speedMax:8.5,up:1.8,life:1.25,size:1.1,gravity:1.4,jitter:.9,drag:1.9,vary:.35});this.audio.play(`stomp`,{vol:.95});let n=this.player,r=n.pos.x-e.x,i=n.pos.z-e.z,a=Math.hypot(r,i)||.001;if(this.shake=Math.min(1.4,this.shake+.85),a<7.4&&!n.dead){let e=26*this.diff.enemyDmg*Z(1.15-a/9.5,.35,1);Wd(this,e,`stomp`);let t=2.3/a;this.world.moveCircle(n.pos,r*t,i*t,.42)}}spawnBoss(){if(!this.level.boss)return null;if(this.boss&&!this.boss.dead)return this.boss;let e=this.world.cellCenter(this.level.boss.spawn[0],this.level.boss.spawn[1]),t=new Lu(this,`boss`,e.x,e.z,{alerted:!0,yaw:0});return this.enemies.push(t),this.boss=t,this.bossSpawned=!0,t}beginBossFight(e=!1){this.cutscene=null,this.cutsceneDone=null,this.ui&&(this.ui.letterbox(!1),this.ui.hideScreens(),this.ui.showHud()),this.viewmodels.root.visible=!0,this.state=`playing`,this.bossFight=!0,this.bossCheckpoint=!0,this.bossDropped=new Set,this.bossBarksShown=new Set,this.input.fire=!1,this.input.ads=!1,this.audio.startMusic(this.level.theme.music,`boss`),this.audio.play(`alarm`,{vol:.35}),this.ui&&this.ui.hideTitleCard&&this.ui.hideTitleCard(!0),this.spawnBoss(),this.player&&(this.player.invuln=.6,this.player.dead=!1),this.ui&&(this.ui.setObjective(`DESTROY WARDEN`),this.ui.setBossBar({name:this.level.boss.name,title:this.level.boss.title,ratio:1,phase:1}),this.ui.toast(this.level.boss.name+` DEPLOYED`,`boss`,0xff5c6c),this.ui.fadePulse&&this.ui.fadePulse()),e||this.showSubtitle({s:`MIRA`,text:`Kill him, WARDEN. Bring the box back in one piece.`,dur:3.2,delay:1.4}),this.requestLock()}startCutscene(e,t,n){this.state=`cutscene`,this.cutsceneKind=e,this.cutsceneDone=n,this.cutscene=Sd(this,e,t),this.input.fire=!1,this.input.ads=!1,this.input.keys={},this.viewmodels.root.visible=!1,this.muzzleFlash.visible=!1,this.dialogue=[],this.dialogueCur=null,this.audio.stopMusic(),this.ui&&(this.ui.prompt(null),this.ui.setLockHint(!1),this.ui.setSubtitle(null),this.ui.letterbox(!0,!0),this.ui.showSkipHint(!0)),this.cutscene||(console.error(`Unknown cutscene`,e),this.finishCutscene())}finishCutscene(){if(this.state!==`cutscene`)return;let e=this.cutsceneKind;if(this.cutscene){try{this.cutscene.dispose()}catch{}this.cutscene=null}this.cutsceneKind=null,this.dialogue=[],this.dialogueCur=null,this.ui&&(this.ui.setSubtitle(null),this.ui.showSkipHint(!1),this.ui.letterbox(!1,!0)),this.camera.fov=78,this.camera.updateProjectionMatrix();let t=this.cutsceneDone;this.cutsceneDone=null,this.state=`playing`,t&&t(e)}beginExtraction(){if(this.state!==`playing`||this.bossFight)return;let e=this.level.extraction;this.stats.time=Math.round(this.stats.time*10)/10,this.startCutscene(e.type,e,()=>this._onExtractionDone())}_onExtractionDone(){this.level.extraction.type===`boss`?this.beginBossFight(!1):this.finishLevel(!1)}finishLevel(e){this.state=e?`ending`:`results`,this.viewmodels.root.visible=!1,this.muzzleFlash.visible=!1,this.audio.stopMusic(),this.ui&&(this.ui.hideHud(),this.ui.letterbox(!1),this.ui.setSubtitle(null),this.ui.setBossBar(null)),document.pointerLockElement===this.canvas&&document.exitPointerLock();let t=this.level;this.cleared.add(t.id),this.unlocked=Math.max(this.unlocked,Math.min(zl.length,this.levelIndex+2)),this._save(),e?(this.audio.startMusic(t.theme.music,`ending`),this.ui&&this.ui.showEnding(t,this.stats)):this.ui&&this.ui.showResults(t,this.stats),this.requestLock&&this.bypassLock&&(this.hadLock=!1)}nextMission(){this.levelIndex+1<zl.length?this.openBriefing(this.levelIndex+1):this.showTitle()}showSubtitle(e){if(!e)return;let t=e.text??e.t??``;if(!t)return;let n=e.dur??Z(t.length*.052,2.2,5.2);this.dialogue.push({s:e.s||`COMMS`,text:t,dur:n,delay:e.delay??0})}_updateDialogue(e){if(this.ui){if(this.dialogueCur)this.dialogueCur.remain-=e,this.dialogueCur.remain<=0&&(this.dialogueCur=null,this.dialogueGap=.3,this.ui.setSubtitle(null));else if(this.dialogue.length){if(this.dialogueGap>0)this.dialogueGap-=e;else if(this.dialogue[0].delay-=e,this.dialogue[0].delay<=0){let e=this.dialogue.shift();this.dialogueCur={s:e.s,text:e.text,remain:e.dur},this.ui.setSubtitle({s:e.s,text:e.text,color:Yd[e.s]||`#dbe4ff`}),this.audio.play(`radio`,{vol:.5})}}}else this.dialogueCur&&(this.dialogueCur.remain-=e,this.dialogueCur.remain<=0&&(this.dialogueCur=null))}_clearDialogue(){this.dialogue=[],this.dialogueCur=null,this.dialogueGap=0,this.ui&&this.ui.setSubtitle(null)}_updateTimers(e){for(let t=this.timers.length-1;t>=0;t--){let n=this.timers[t];if(n.t-=e,n.t<=0){this.timers.splice(t,1);try{n.fn()}catch(e){console.error(e)}}}}_updatePlayer(e){let t=this.player,n=this.input,r=n.keys,i=(r.KeyW||r.ArrowUp?1:0)-(r.KeyS||r.ArrowDown?1:0),a=(r.KeyD||r.ArrowRight?1:0)-(r.KeyA||r.ArrowLeft?1:0);t.crouching=!!(r.ControlLeft||r.ControlRight||r.KeyC),t.sprinting=!!(r.ShiftLeft||r.ShiftRight)&&i>0&&!n.ads&&!t.crouching&&t.onGround,t.sprintAmt=ql(t.sprintAmt,+!!t.sprinting,Math.min(1,e*8));let o=1-.42*t.adsT,s=t.sprinting?9.2:6.2;t.crouching&&(s=3.2),s*=o;let c=Math.sin(t.yaw),l=Math.cos(t.yaw),u=-c*i+l*a,d=-l*i-c*a,f=Math.hypot(u,d);f>0&&(u/=f,d/=f);let p=t.onGround?13:4.5,m=Math.min(1,e*p);if(t.vel.x=ql(t.vel.x,u*s,m),t.vel.z=ql(t.vel.z,d*s,m),f>0&&this.world.moveCircle(t.pos,t.vel.x*e,t.vel.z*e,.42),t.speed2d=Math.hypot(t.vel.x,t.vel.z),n.jumpPressed&&(n.jumpPressed=!1,t.onGround&&(t.vy=7.4,t.onGround=!1,this.audio.play(`jump`,{vol:.7}))),!t.onGround&&(t.vy-=21*e,t.y+=t.vy*e,t.y<=0)){t.y=0,t.onGround=!0;let e=Math.max(0,-t.vy);t.vy=0,t.landDip=Math.min(.13,e*.012),this.audio.play(`land`,{vol:Z(e/12,.3,.9)})}t.landDip=ql(t.landDip,0,Math.min(1,e*9)),t.crouchAmt=ql(t.crouchAmt,+!!t.crouching,Math.min(1,e*11)),t.invuln=Math.max(0,t.invuln-e),t.hurtT=Math.max(0,t.hurtT-e);let h=t.speed2d>.8&&t.onGround;if(h){t.bobPhase+=e*(t.sprinting?12.5:9.6)*Z(t.speed2d/6.2,.4,1.25),t.stepAcc+=t.speed2d*e;let n=t.crouching?1.8:t.sprinting?2.75:2.25;t.stepAcc>n&&(t.stepAcc=0,this.audio.play(`step`,{vol:t.crouching?.3:t.sprinting?.75:.5,rate:.88+Math.random()*.24}))}t.bobAmt=ql(t.bobAmt,h?Z(t.speed2d/6.2,0,1.35):0,Math.min(1,e*7))}_updateCameraPlaying(e){let t=this.player,n=this.camera,r=Ru[t.weapon]||Ru.pistol,i=t.y+1.66-.56*t.crouchAmt-t.landDip*.6,a=Math.abs(Math.sin(t.bobPhase))*.034*t.bobAmt*(1-t.adsT*.72),o=this.shake,s=this.time;if(n.position.set(t.pos.x+Math.sin(s*61)*.035*o,i+a+Math.sin(s*73)*.03*o,t.pos.z+Math.cos(s*53)*.035*o),t.dead){let e=Z(this.deathT/.9,0,1);n.position.y=ql(i,.5,Yl(e)),n.rotation.set(ql(t.pitch,-.25,e),t.yaw,ql(0,.85,Yl(e)))}else{let e=Math.sin(s*50)*.012*o+Math.sin(t.bobPhase*.5)*.006*t.bobAmt*(1-t.adsT);n.rotation.set(t.pitch+t.recoilPitch+Math.cos(s*67)*.01*o,t.yaw+t.recoilYaw,e)}let c=78;t.adsT>.001&&(c=ql(78,r.adsFov,Yl(Z(t.adsT,0,1)))),t.sprinting&&(c+=2.5*t.sprintAmt),n.fov=Math.abs(n.fov-c)<.03?c:ql(n.fov,c,Math.min(1,e*13)),n.updateProjectionMatrix()}_updateTriggers(){if(this.bossFight||!this.level||!this.level.triggers)return;let e=this.player;for(let t of this.triggers){if(t.fired)continue;let n=this.world.cellCenter(t.at[0],t.at[1]);if(Math.hypot(e.pos.x-n.x,e.pos.z-n.z)<t.r*4.2){t.fired=!0;for(let e of t.lines)this.showSubtitle({s:e.s,text:e.t,dur:Z(e.t.length*.052,2.4,4.6)})}}}_updateBossSupplies(){if(!this.boss||this.boss.dead||!this.level.boss)return;let e=this.boss.hp/this.boss.maxHp,t=this.level.boss.supplies||[];for(let n=0;n<t.length;n++){let r=t[n];if(this.bossDropped.has(n)||e>r.threshold)continue;this.bossDropped.add(n);let i=this.world.cellCenter(r.at[0],r.at[1]),a=i.x,o=i.z;if(this.world.collidesCircle(a,o,.3,!0)){let e=this.world.nearestFreeCell(r.at[0],r.at[1],!1),t=this.world.cellCenter(e.c,e.r);a=t.x,o=t.z}let s=new Xu(this,{type:r.type,x:a,z:o});this.pickups.push(s),this.fx.ring({x:a,z:o},3.2,s.color,.6),this.particles.emit({pos:{x:a,y:.3,z:o},count:14,color:s.color,color2:0xffffff,speedMin:1.5,speedMax:5,up:3.5,life:.6,size:.4,gravity:3,jitter:.5,drag:1.4}),this.audio.play(`pickup`,{vol:.5,rate:.7}),this.ui&&this.ui.toast(`SUPPLY DROP · ${r.type===`ammo`?`AMMO`:r.type===`med`?`MEDKIT`:`ARMOR`}`,`ammo`,s.color)}let n=this.level.boss.barks||[];for(let t=0;t<n.length;t++){let r=n[t];this.bossBarksShown.has(t)||e>r.h||(this.bossBarksShown.add(t),this.showSubtitle({s:r.s,text:r.text,dur:2.8}))}}_updatePlaying(e){let t=this.player;this.stats.time+=e,t.dead?this.input.firePressed=!1:(this._updatePlayer(e),zd(this,e),this._updateTriggers(),this._updateBossSupplies()),Bd(this,e),Vd(this,e,this.time);for(let t=this.enemies.length-1;t>=0;t--){let n=this.enemies[t];n.update(e),n.dead&&n.deathT>(n.isBoss?3.4:2.6)&&(Qd(n.root),this.enemies.splice(t,1))}this._updateRockets(e);for(let t=this.pendingBarrels.length-1;t>=0;t--){let n=this.pendingBarrels[t];n.t-=e,n.t<=0&&(this.pendingBarrels.splice(t,1),n.ob.alive&&Kd(this,n.ob))}if(!t.dead&&!this.bossFight){let e=this.world.extractionPos,n=Math.hypot(t.pos.x-e.x,t.pos.z-e.z)<3.1;if(this.ui&&this.ui.prompt(n?this.level.extractPrompt:null),n&&this.input.interactPressed){this.input.interactPressed=!1,this.beginExtraction();return}}else this.ui&&this.ui.prompt(null);this.input.interactPressed=!1,this.shake=Math.max(0,this.shake-e*2.5),this.tracerGlow=Math.max(0,this.tracerGlow-e*1.4),this._updateDialogue(e),this._updateCameraPlaying(e)}_updateWorldAmbient(e){this.world&&this.world.update(e,this.time),this.particles.update(e),this.tracers.update(e),this.fx.update(e)}_updatePostFx(){let e=this.postPass.uniforms,t=this.player;if(e.uTime.value=this.time,this.state===`playing`||this.state===`victory`||this.state===`dead`||this.state===`paused`){let n=Ru[t.weapon]||Ru.pistol,r=Z(t.hurtT/.5,0,1),i=t.hp<35?Z(1-t.hp/35,0,1):0,a=t.sprinting?t.sprintAmt*Z((t.speed2d-5)/3.2,0,1):0;e.uDamage.value=r,e.uLow.value=i,e.uSpeed.value=a;let o=n.scope?Z((t.adsT-.55)/.35,0,1):0;e.uScope.value=this.state===`playing`&&!t.dead?o:0,e.uFlash.value=this.state===`playing`&&t.flashT>0?Z(t.flashT/.055,0,1)*(n.kick>1.2?.2:.05):0}else e.uDamage.value=0,e.uLow.value=0,e.uSpeed.value=0,e.uScope.value=0,e.uFlash.value=0}frame(e){this.time+=e;let t=this.state,n=this.ui;if(t===`title`||t===`select`||t===`briefing`)this._updateWorldAmbient(e),this._titleCamera(this.time),n&&n.updateTitle&&n.updateTitle(e),this._updatePostFx();else if(t===`cutscene`)this._updateDialogue(e),this.cutscene&&this.cutscene.update(e,this.camera)&&this.finishCutscene(),this._updateWorldAmbient(e),this._updateTimers(e),this._updatePostFx();else if(t===`playing`||t===`victory`){if(this._updateTimers(e),t===`playing`){if(this._updatePlaying(e),this.state!==`playing`){this._updatePostFx();return}}else{this.victoryT-=e,this.shake=Math.max(0,this.shake-e*2.5);for(let t=this.enemies.length-1;t>=0;t--)this.enemies[t].update(e);if(this._updateDialogue(e),this._updateCameraPlaying(e),this.ui&&this.ui.prompt(null),this.victoryT<=0){let e={duration:this.level.extractionEnd.duration,lines:this.level.extractionEnd.lines};this.startCutscene(`final`,e,()=>this.finishLevel(!0)),this._updatePostFx();return}}this._updateWorldAmbient(e),n&&n.updateHud&&n.updateHud(e),this._updatePostFx()}else if(t===`dead`){this.deathT+=e,this._updateTimers(e);for(let t of this.enemies)t.update(e*.3);this._updateCameraPlaying(e),this.shake=Math.max(0,this.shake-e*2.5),this._updateWorldAmbient(e*.4),n&&n.updateHud&&n.updateHud(e),this._updatePostFx()}else if(t===`paused`)n&&n.updateHud&&n.updateHud(0),this._updatePostFx();else if((t===`results`||t===`ending`)&&(this._updateWorldAmbient(e),this.fx&&this.fx.update(e),this._updatePostFx(),this.world)){let e=this.world.extractionPos.x,t=this.world.extractionPos.z,n=this.time*.12;this.camera.position.set(e+Math.cos(n)*15,7.5+Math.sin(n*.7)*1.2,t+Math.sin(n)*15+4),this.camera.lookAt(e,2.4,t),this.camera.fov=58,this.camera.updateProjectionMatrix()}}debugState(){let e=this.player;return{state:this.state,level:this.levelIndex,levelId:this.level&&this.level.id,hp:e?e.hp:0,armor:e?e.armor:0,dead:!!(e&&e.dead),weapon:e?e.weapon:null,pos:e?{x:+e.pos.x.toFixed(2),z:+e.pos.z.toFixed(2),yaw:+e.yaw.toFixed(3)}:null,enemiesAlive:this.enemies.filter(e=>!e.dead).length,enemiesTotal:this.enemies.length,boss:this.boss?{hp:this.boss.hp,maxHp:this.boss.maxHp,phase:this.boss.bossPhase,dead:this.boss.dead}:null,bossFight:this.bossFight,cutscene:this.cutsceneKind,pickups:this.pickups.filter(e=>!e.taken).length,stats:{...this.stats},unlocked:this.unlocked,diff:this.diffId,bypassLock:this.bypassLock}}debugTeleport(e,t){this.player&&(this.player.pos.set(e,0,t),this.player.vel.x=0,this.player.vel.z=0)}debugTeleportCell(e,t){if(!this.world)return;let n=this.world.cellCenter(e,t);this.debugTeleport(n.x,n.z)}debugGoToExtraction(){if(!this.world)return;let e=this.world.nearestFreeCell(this.world.extractionCell.c,this.world.extractionCell.r,!1),t=this.world.cellCenter(e.c,e.r);this.debugTeleport(t.x,t.z);let n=this.world.extractionPos;this.player.yaw=Math.atan2(-(n.x-t.x),-(n.z-t.z))}debugAim(e,t){this.player&&(this.player.yaw=e,this.player.pitch=t)}debugLookAt(e,t,n){let r=this.player,i=e-r.pos.x,a=n-r.pos.z,o=(t??1.6)-(r.y+1.66-.56*r.crouchAmt);r.yaw=Math.atan2(-i,-a),r.pitch=Math.atan2(o,Math.hypot(i,a))}debugFire(){return this.input.firePressed=!0,Ld(this)}debugReload(){return Pd(this)}debugKillAll(){for(let e of this.enemies.slice())e.dead||e.takeDamage(999999,{weapon:`debug`,head:!1})}debugDamageBoss(e){this.boss&&!this.boss.dead&&this.boss.takeDamage(e,{weapon:`debug`,head:!1})}debugSpawnBoss(){this.state!==`title`&&this.world&&this.beginBossFight(!0)}debugTriggerExtraction(){return this.state===`playing`&&(this.beginExtraction(),!0)}debugFinishCutscene(){this.finishCutscene()}debugSkipToBossPhase(e){if(!this.boss)return;let t={2:.5,3:.2}[e]??.5;this.boss.hp=Math.max(1,Math.round(this.boss.maxHp*t))}debugGiveAll(){for(let e of zu){jd(this,e,{silent:!0});let t=Ru[e];this.inv[e].mag=t.mag,t.infinite||(this.inv[e].reserve=t.maxReserve)}}debugSetUnlocked(e){this.unlocked=Z(e,1,zl.length),this._save()}debugForceFinish(){this.state===`playing`&&this.levelIndex<zl.length-1&&this.finishLevel(!1)}};function tf(e){return{game:e,startLevel:(t,n)=>(e.startLevel(t,n),e.debugState()),title:()=>(e.showTitle(),e.debugState()),select:()=>(e.openSelect(),e.state),briefing:t=>(e.openBriefing(t),e.state),state:()=>e.debugState(),teleport:(t,n)=>e.debugTeleport(t,n),teleportCell:(t,n)=>e.debugTeleportCell(t,n),goToExtraction:()=>e.debugGoToExtraction(),aim:(t,n)=>e.debugAim(t,n),lookAt:(t,n,r)=>e.debugLookAt(t,n,r),fire:()=>e.debugFire(),reload:()=>e.debugReload(),killAll:()=>e.debugKillAll(),damageBoss:t=>e.debugDamageBoss(t),spawnBoss:()=>e.debugSpawnBoss(),bossPhase:t=>e.debugSkipToBossPhase(t),triggerExtraction:()=>e.debugTriggerExtraction(),finishCutscene:()=>e.debugFinishCutscene(),giveAll:()=>e.debugGiveAll(),god:(t=!0)=>{e.godMode=!!t},bypassLock:(t=!0)=>(e.setBypassLock(!!t),e.bypassLock),manual:(e=!0)=>(window.__GGO_MANUAL__=!!e,!!window.__GGO_MANUAL__),unlock:t=>e.debugSetUnlocked(t),setDiff:t=>(e.setDifficulty(t),e.diffId),nextMission:()=>(e.nextMission(),e.state),pause:()=>(e.pause(),e.state),resume:()=>(e.resume(),e.state),quit:()=>(e.quitToTitle(),e.state),forceFinish:()=>(e.debugForceFinish(),e.state),key:(t,n=!0)=>{e.input.keys[t]=n},press:t=>{e._onKeyDown({code:t,repeat:!1,preventDefault(){}})},look:(t,n)=>{e.player.yaw-=t*.00215,e.player.pitch=Z(e.player.pitch-n*.00215,-1.45,1.45)},setInput:t=>{Object.assign(e.input,t)},step:(t=1/60,n=1)=>{for(let r=0;r<n;r++)e.frame(t);return e.render(),e.debugState()},hurt:(t=20)=>(Wd(e,t,`debug`),e.debugState()),heal:()=>(e.player.hp=e.player.maxHp,e.player.armor=e.player.maxArmor,e.debugState()),enemies:()=>e.enemies.map(e=>({type:e.type,x:+e.x.toFixed(2),z:+e.z.toFixed(2),hp:Math.round(e.hp),dead:e.dead,alerted:e.alerted,phase:e.bossPhase})),pad:()=>e.pad()}}var $=e=>document.getElementById(e),nf=e=>`#`+(e>>>0).toString(16).padStart(6,`0`).slice(-6),rf=[`REACH THE EXTRACTION PAD`,`REACH PLATFORM 7`,`REACH THE ROOFTOP PAD`,`REACH LOCK 13`,`REACH HEAVEN'S GATE`],af={hit:`#f6f9ff`,head:`#ffd166`,kill:`#ff3d6e`};function of(e,t,n){let r=document.createElement(e);return t&&(r.className=t),n!=null&&(r.innerHTML=n),r}var sf=4.2,cf=198,lf=[`title`,`select`,`briefing`,`pause`,`dead`,`results`,`ending`];function uf(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/60);return`${String(n).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`}function df(e){return e=((e+180)%360+360)%360-180}function ff(e){let t=0;for(let n of e.grid)for(let e of n)(e===`a`||e===`h`||e===`d`)&&t++;return Math.max(1,Math.min(5,Math.round(t/6)))}var pf=class{constructor(){this.game=null,this.screen=null,this.compassTicks=[],this.hitT=0,this.hitScale=1,this.dmgT=0,this.dmgK=0,this.bossPulseT=0,this.bossBar=null,this.tcTimer=0,this._wallLast=0,this.hintTimer=0,this.floaters=[],this.tcT=0,this.tcDur=4.4,this.fadeT=0,this.fadeDur=.75,this.fadeMode=`level`,this._cache={},this._built=!1}init(){this._built||(this._built=!0,this.hud=$(`hud`),this.overlay=$(`overlay`),this.fadeEl=$(`fade`),this.letterboxEl=$(`letterbox`),this.crosshair=$(`crosshair`),this.hitmarker=$(`hitmarker`),this.reloadBar=$(`reload-bar`),this.promptEl=$(`prompt`),this.promptText=$(`prompt-text`),this.vitals=$(`vitals`),this.weaponHud=$(`weapon-hud`),this.bossBarEl=$(`boss-bar`),this.scopeOverlay=$(`scope-overlay`),this.subtitleEl=$(`subtitle`),this.skipHint=$(`skip-hint`),this.titleCard=$(`title-card`),this.controlsHint=$(`controls-hint`),this.compassStrip=$(`compass-strip`),this.compassObj=$(`compass-obj`),this.toastsEl=$(`toasts`),this.feedEl=$(`feed`),this.lockHint=of(`div`,`hidden`,`CLICK TO ENGAGE MOUSE LOOK`),this.lockHint.id=`lock-hint`,this.overlay.appendChild(this.lockHint),this.dmgEl=of(`div`,``),this.dmgEl.id=`dmg-flash`,this.overlay.appendChild(this.dmgEl),this._buildCompass(),this._buildSlots(),this._bind(),this._titleCache={},this.syncMute())}_buildCompass(){let e=this.compassStrip;e.style.width=`${720*sf}px`;let t=[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],n=``;for(let e=0;e<2;e++)for(let r=0;r<360;r+=15){let i=((r+e*360)*sf).toFixed(2),a=r/45,o=Number.isInteger(a),s=o?`c-tick major card${r===0?` n`:``}`:`c-tick`,c=o?t[a]:``;n+=`<div class="${s}" style="left:${i}px">${c?`<span>${c}</span>`:``}</div>`}e.innerHTML=n}_buildSlots(){let e=$(`slots`);e.innerHTML=``,this.slotEls={};for(let t=0;t<zu.length;t++){let n=zu[t],r=Ru[n],i=of(`div`,`slot`,`
        <span class="slot-key">${t+1}</span>
        <span class="slot-name">${r.name.split(`-`)[0]}</span>
        <span class="slot-ammo">—</span>`);i.dataset.id=n,e.appendChild(i),this.slotEls[n]={root:i,ammo:i.querySelector(`.slot-ammo`)}}}_bind(){let e=()=>this.game,t=(t,n)=>{let r=$(t);r&&r.addEventListener(`click`,t=>{t.stopPropagation();let r=e();try{r.audio.init()}catch{}n(r,t)})};t(`btn-start`,e=>{e.audio.play(`confirm`),e.openSelect()}),t(`btn-howto`,e=>{e.audio.play(`ui`),$(`howto-panel`).classList.toggle(`hidden`)});for(let e of[`btn-sound`,`btn-pause-sound`])t(e,e=>e.toggleMute());t(`btn-select-back`,e=>{e.backToTitle()}),t(`btn-brief-back`,e=>{e.audio.play(`ui`),e.state=`select`,e.openSelect()}),t(`btn-deploy`,e=>{e.startLevel(e.levelIndex)}),t(`btn-resume`,e=>e.resume()),t(`btn-pause-restart`,e=>{this.hideScreens(),e.startLevel(e.levelIndex)}),t(`btn-pause-quit`,e=>e.quitToTitle()),t(`btn-retry`,e=>e.restartLevel()),t(`btn-retry-boss`,e=>e.retryBossCheckpoint()),t(`btn-dead-quit`,e=>e.quitToTitle()),t(`btn-next-results`,e=>{e.audio.play(`confirm`),e.nextMission()}),t(`btn-results-title`,e=>e.quitToTitle()),t(`btn-ending-title`,e=>e.quitToTitle()),t(`btn-ending-select`,e=>{e.quitToTitle(),e.openSelect()})}_showScreen(e){for(let t of lf){let n=$(`screen-${t}`);n&&n.classList.toggle(`hidden`,t!==e)}this.screen=e}hideScreens(){for(let e of lf){let t=$(`screen-${e}`);t&&t.classList.add(`hidden`)}this.screen=null}showTitle(){this._showScreen(`title`),this.hideHud(),this._titleCache={},$(`howto-panel`).classList.add(`hidden`);let e=this.game,t=$(`btn-start`);t&&(t.textContent=e&&e.unlocked>1?`CONTINUE · M0${Math.min(zl.length,e.unlocked)}`:`START OPERATION`),this.syncMute()}_renderSelect(){let e=this.game,t=$(`mission-list`);t.innerHTML=``;let n=0;zl.forEach((r,i)=>{let a=i<e.unlocked,o=e.cleared.has(r.id);o&&n++;let s=ff(r),c=nf(r.theme.cutscene.accent),l=nf(r.theme.neon[1]??r.theme.neon[0]),u=of(`button`,`mission-card${a?``:` locked`}${o?` cleared`:``}`);u.type=`button`,u.dataset.index=String(i),u.dataset.num=String(r.num).padStart(2,`0`),u.style.setProperty(`--c1`,c),u.style.setProperty(`--c2`,l),u.innerHTML=`
        <div class="mc-top">
          <span class="mc-num">M0${r.num}</span>
          <span class="mc-status">${mf(a,o)}</span>
        </div>
        <div class="mc-jp">${r.jp}</div>
        <div class="mc-title">${r.title}</div>
        <div class="mc-loc">${r.location}</div>
        <div class="mc-meta">
          <span>THREAT</span>
          <span class="mc-threat">${`◆`.repeat(s)}${`◇`.repeat(5-s)}</span>
        </div>
        <div class="mc-cta">${a?o?`REPLAY ▸`:`BRIEFING ▸`:`LOCKED`}</div>`,u.addEventListener(`click`,e=>{e.stopPropagation();let t=this.game;t.audio.init(),a?t.openBriefing(i):t.audio.play(`deny`)}),t.appendChild(u)}),$(`select-progress`).textContent=`${n} / ${zl.length} CLEARED`,this.syncMute()}showSelect(){this._showScreen(`select`),this._renderSelect()}_renderDiffList(){let e=this.game,t=$(`diff-list`);t.innerHTML=``;for(let n of Object.keys(qd)){let r=qd[n],i=of(`button`,`diff-btn${e.diffId===n?` active`:``}`,`
        <div class="diff-head"><span class="diff-name">${r.name}</span><span class="diff-tag">${r.tag}</span></div>
        <div class="diff-desc">${r.desc}</div>
        <div class="diff-mult">ENEMY HP ×${r.enemyHp.toFixed(2)} · SPEED ×${r.enemySpeed.toFixed(2)} · DAMAGE ×${r.enemyDmg.toFixed(2)} · SCORE ×${r.scoreMult.toFixed(2)}</div>`);i.type=`button`,i.dataset.diff=n,i.addEventListener(`click`,t=>{t.stopPropagation(),e.audio.init(),e.audio.play(`select`),e.setDifficulty(n),this._renderDiffList()}),t.appendChild(i)}}showBriefing(e){let t=this.game,n=zl[e];if(!n)return;this._showScreen(`briefing`),$(`brief-eyebrow`).textContent=`MISSION 0${n.num} // BRIEFING`,$(`brief-title`).textContent=n.title,$(`brief-jp`).textContent=n.jp,$(`brief-location`).textContent=n.location,$(`brief-clock`).textContent=n.clock,$(`brief-text`).textContent=n.briefing,$(`brief-objective-text`).textContent=n.objective,$(`brief-vehicle`).textContent=n.theme.cutscene.vehicle.toUpperCase();let r=$(`brief-loadout`);r.innerHTML=``,n.startWeapons.forEach((e,t)=>{let n=Ru[e],i=of(`div`,`loadout-card`,`
        <span class="lc-key">${t+1}</span>
        <span class="lc-body">
          <span class="lc-name">${n.name}</span>
          <span class="lc-sub">${n.cls} · ${n.infinite?`∞ RESERVE`:`${n.mag} / ${n.startReserve}`}</span>
        </span>`);i.style.setProperty(`--wc`,nf(n.glow)),r.appendChild(i)}),this._renderDiffList(),$(`btn-deploy`).textContent=t.diffId===`nightmare`?`DEPLOY · NIGHTMARE ▸`:`DEPLOY ▸`,this._titleCache={},this.syncMute()}showPause(){this._showScreen(`pause`),this.syncMute()}hideTitleCard(e=!1){this.tcT=0,this.titleCard&&(this.titleCard.classList.add(`hidden`),this.titleCard.style.opacity=`0`,e&&(this.titleCard.style.transform=`translateX(-50%) scale(1)`))}showDead(e=!1){this._showScreen(`dead`),this.tcT=0,this.titleCard&&(this.titleCard.classList.add(`hidden`),this.titleCard.style.opacity=`0`),$(`btn-retry-boss`).classList.toggle(`hidden`,!e),$(`dead-eyebrow`).textContent=e?`WARDEN // LETHAL FORCE`:`EXTRACTION STATUS: TERMINATED`}_statsHtml(e,t){let n=e.shots>0?Math.round(e.hits/e.shots*100):0,r=Math.round(e.score*(t&&t.scoreMult,1));return[[`TIME`,uf(e.time),!1],[`KILLS`,e.kills,!1],[`HEADSHOTS`,e.headshots,e.headshots>0],[`ACCURACY`,`${n}%`,n>=50],[`SCORE`,r,!0]].map(([e,t,n])=>`<div class="stat-cell"><span>${e}</span><b class="${n?`hi`:``}">${t}</b></div>`).join(``)}showResults(e,t){this._showScreen(`results`),this.hideHud();let n=e.results;$(`results-stamp`).textContent=n.stamp||`EXTRACTION FAILED`,$(`results-code`).textContent=n.code||``,$(`results-headline`).textContent=n.headline||``,$(`results-text`).textContent=n.text||``,$(`results-stats`).innerHTML=this._statsHtml(t,this.game.diff),$(`btn-next-results`).textContent=n.nextLabel||`REROUTE ▸`}showEnding(e,t){this._showScreen(`ending`),this.hideHud();let n=e.results;$(`ending-code`).textContent=n.code||``,$(`ending-headline`).textContent=n.headline||`OUT.`,$(`ending-stamp`).textContent=n.stamp||`EXTRACTION COMPLETE`,$(`ending-text`).textContent=n.text||``,$(`ending-stats`).innerHTML=this._statsHtml(t,this.game.diff)}syncMute(){let e=`SOUND: ${this.game&&this.game.audio&&this.game.audio.muted?`OFF`:`ON`}`;for(let t of[`btn-sound`,`btn-pause-sound`]){let n=$(t);n&&(n.textContent=e)}}showHud(){this.hud.classList.remove(`hidden`)}hideHud(){this.hud.classList.add(`hidden`),this.hud.classList.remove(`in-cutscene`),this.tcT=0,this.titleCard&&this.titleCard.classList.add(`hidden`);let e=$(`boss-bar`);e&&e.classList.add(`hidden`),this.bossBar=null,this.lockHint&&this.lockHint.classList.add(`hidden`)}startHud(e){this.showHud(),this.hud.classList.remove(`in-cutscene`),this._cache={},$(`meta-name`).textContent=`M0${e.num} // ${e.title}`,$(`meta-time`).textContent=`00:00`,$(`meta-kills`).textContent=`0`,$(`meta-score`).textContent=`0`,$(`mission-meta`).querySelectorAll(`.bump`).forEach(e=>e.classList.remove(`bump`)),this.setObjective(rf[e.num-1]||`REACH THE EXTRACTION PAD`),this.setBossBar(null),this.prompt(null),this.setSubtitle(null),this.hitT=0,this.hitmarker&&(this.hitmarker.style.opacity=`0`),this.dmgT=0,this.dmgK=0,this.dmgEl&&(this.dmgEl.style.opacity=`0`),this.scopeOverlay.classList.remove(`on`),this.bossBarEl.classList.remove(`phase-pulse`),this.compassObj.style.opacity=`0`;for(let e of this.floaters)e.el.parentNode&&e.el.parentNode.removeChild(e.el);this.floaters=[],$(`tc-num`).textContent=`MISSION 0${e.num}`,$(`tc-title`).textContent=e.title,$(`tc-jp`).textContent=e.jp,$(`tc-loc`).textContent=e.location,this.titleCard.classList.remove(`hidden`),this.titleCard.style.opacity=`0`,this.titleCard.style.transform=`translateX(-50%) scale(1.08)`,this.tcT=this.tcDur,this.controlsHint.style.opacity=`1`,this.hintTimer&&clearTimeout(this.hintTimer),this.hintTimer=setTimeout(()=>{this.controlsHint.style.opacity=`0`,this.hintTimer=0},16e3),this.fadePulse(!0),this.hideScreens()}isHudTarget(e){return!!(e&&e.closest&&e.closest(`#hud, #overlay`))}setObjective(e){let t=$(`objective-text`);t&&e!=null&&(t.textContent=e)}setSubtitle(e){e?($(`sub-speaker`).textContent=e.s||`COMMS`,$(`sub-speaker`).style.color=e.color||`#5de8ff`,$(`sub-text`).textContent=e.text||``,this.subtitleEl.classList.remove(`hidden`),this.subtitleEl.style.animation=`none`,this.subtitleEl.offsetWidth,this.subtitleEl.style.animation=``):this.subtitleEl.classList.add(`hidden`)}prompt(e){e==null?this.promptEl.classList.add(`hidden`):(this._cache.prompt!==e&&(this._cache.prompt=e,this.promptText.textContent=String(e).toUpperCase()),this.promptEl.classList.remove(`hidden`))}setBossBar(e){if(!e){this.bossBar=null,this.bossBarEl.classList.add(`hidden`);return}this.bossBar={...e,ratio:e.ratio??1,phase:e.phase??1},this.bossBarEl.classList.remove(`hidden`),$(`boss-name`).textContent=e.name||`WARDEN`,$(`boss-title`).textContent=e.title||``,$(`boss-phase`).textContent=`PHASE ${this.bossBar.phase}`;let t=$(`boss-fill`);t&&(t.style.width=`${Math.max(0,Math.min(100,this.bossBar.ratio*100))}%`)}bossPhasePulse(e){$(`boss-phase`).textContent=`PHASE ${e}`,this.bossBarEl.classList.remove(`phase-pulse`),this.bossBarEl.offsetWidth,this.bossBarEl.classList.add(`phase-pulse`)}bumpKill(){}setActiveSlot(e){if(this.slotEls)for(let t of zu){let n=this.slotEls[t];n&&n.root.classList.toggle(`active`,t===e)}}hitMarker(e=`hit`){this.hitT=.26,this.hitKind=e,this.hitmarker.style.color=af[e]||af.hit,this.hitmarker.style.opacity=`1`,this._cache.hitT=this.hitT}toast(e,t=`ammo`,n=4059903){let r=of(`div`,`toast ${t}`,``);for(r.textContent=e,r.style.setProperty(`--c`,nf(n)),this.toastsEl.appendChild(r);this.toastsEl.querySelectorAll(`.toast`).length>4;){let e=this.toastsEl.querySelector(`.toast`),t=this.floaters.findIndex(t=>t.el===e);t>=0&&this.floaters.splice(t,1),e&&e.parentNode&&e.parentNode.removeChild(e)}this.floaters.push({el:r,t:0,dur:2.9,slideIn:34,slideOut:18,inFrac:.07,outFrac:.84})}killFeed(e,t,n=!1){let r=of(`div`,`feed-item${n?` head`:``}`,``),i=document.createElement(`span`);i.textContent=e;let a=document.createElement(`b`);for(a.textContent=t||``,r.appendChild(i),r.appendChild(a),this.feedEl.appendChild(r);this.feedEl.querySelectorAll(`.feed-item`).length>6;){let e=this.feedEl.querySelector(`.feed-item`),t=this.floaters.findIndex(t=>t.el===e);t>=0&&this.floaters.splice(t,1),e&&e.parentNode&&e.parentNode.removeChild(e)}this.floaters.push({el:r,t:0,dur:3.1,slideIn:26,slideOut:12,inFrac:.06,outFrac:.82})}_updateFloaters(e){for(let t=this.floaters.length-1;t>=0;t--){let n=this.floaters[t];n.t+=e;let r=n.t/n.dur;if(r>=1){n.el.parentNode&&n.el.parentNode.removeChild(n.el),this.floaters.splice(t,1);continue}let i=1,a=0;if(r<n.inFrac){let e=r/n.inFrac;i=e,a=(1-e)*n.slideIn}else if(r>n.outFrac){let e=(r-n.outFrac)/(1-n.outFrac);i=1-e,a=e*n.slideOut}n.el.style.opacity=i.toFixed(3),n.el.style.transform=`translateX(${a.toFixed(1)}px)`}}damageFlash(e=1){this.dmgK=Math.max(this.dmgK,Math.min(1,e)),this.dmgT=.45}letterbox(e,t=!1){t?(this.letterboxEl.classList.add(`instant`),this.letterboxEl.classList.toggle(`on`,!!e),this.letterboxEl.offsetWidth,requestAnimationFrame(()=>this.letterboxEl.classList.remove(`instant`))):this.letterboxEl.classList.toggle(`on`,!!e),this.hud&&this.hud.classList.toggle(`in-cutscene`,!!e);let n=document.getElementById(`overlay`);n&&n.classList.toggle(`in-cutscene`,!!e)}showSkipHint(e){this.skipHint.classList.toggle(`hidden`,!e)}setLockHint(e){this.lockHint&&(e?this.game&&this.game.state===`playing`&&!this.game.bypassLock&&this.lockHint.classList.remove(`hidden`):this.lockHint.classList.add(`hidden`))}fadePulse(e=!1){let t=this.fadeEl;t&&(this.fadeMode=e?`level`:`white`,this.fadeDur=e?.8:.65,this.fadeT=this.fadeDur,t.style.background=e?`#05040d`:`#ffffff`,t.style.opacity=`1`)}_updateFade(e){if(this.fadeT<=0)return;this.fadeT=Math.max(0,this.fadeT-e);let t=this.fadeT/this.fadeDur,n=this.fadeEl;t<=0?(n.style.opacity=`0`,n.style.background=``):n.style.opacity=(t*t).toFixed(3)}_updateTitleCard(e){if(this.tcT<=0)return;this.tcT=Math.max(0,this.tcT-e);let t=this.titleCard,n=this.tcDur-this.tcT;if(this.tcT<=0){t.style.opacity=`0`,t.classList.add(`hidden`);return}let r=1,i=1,a=.4,o=.6;if(n<a){let e=1-(1-n/a)**3;r=e,i=1.08-.08*e}else if(n>this.tcDur-o){let e=Math.max(0,(n-(this.tcDur-o))/o);r=1-e,i=1-.02*e}t.style.opacity=r.toFixed(3),t.style.transform=`translateX(-50%) scale(${i.toFixed(4)})`}updateTitle(e){}updateHud(e){let t=this.game,n=t&&t.player;if(!n||!t.world)return;let r=this._cache,i=t.state;this._updateFloaters(e);let a=e;if(typeof window<`u`&&!window.__GGO_MANUAL__){let t=performance.now();this._wallLast&&(a=Math.max(e,Math.min(.3,(t-this._wallLast)/1e3))),this._wallLast=t}else this._wallLast=0;this._updateFade(a),this._updateTitleCard(a);let o=Math.max(0,Math.round(n.hp));r.hp!==o&&(r.hp=o,$(`hp-num`).textContent=o,$(`hp-bar`).style.width=`${Math.max(0,Math.min(100,n.hp/n.maxHp*100))}%`,this.vitals.classList.toggle(`low`,n.hp<35));let s=Math.round(n.armor);r.armor!==s&&(r.armor=s,$(`armor-num`).textContent=s,$(`armor-bar`).style.width=`${Math.max(0,Math.min(100,n.armor/n.maxArmor*100))}%`);let c=n.weapon,l=Ru[c],u=t.inv[c];if(l&&u){r.weapon!==c&&(r.weapon=c,$(`weapon-name`).textContent=l.name,$(`weapon-jp`).textContent=l.jp,$(`weapon-cls`).textContent=`${l.cls} · ${l.infinite?`∞ RESERVE`:`${l.mag} MAG`}`,this.setActiveSlot(c));let e=l.infinite?`∞`:String(u.reserve);if(r.mag!==u.mag||r.res!==e){r.mag=u.mag,r.res=e,$(`ammo-mag`).textContent=u.mag,$(`ammo-res`).textContent=e;let t=u.mag<=Math.max(1,Math.ceil(l.mag*.25));this.weaponHud.classList.toggle(`low-ammo`,t&&u.mag>0),this.weaponHud.classList.toggle(`no-ammo`,u.mag<=0)}for(let e of zu){let n=this.slotEls[e],i=Ru[e],a=t.inv[e];if(!n||!a)continue;let o=a.owned,s=`${e}:${o}:${a.mag}:${a.reserve}`;r[`slot_${e}`]!==s&&(r[`slot_${e}`]=s,n.root.classList.toggle(`owned`,o),n.root.classList.toggle(`active`,o&&e===c),n.ammo.textContent=o?`${a.mag}/${i.infinite?`∞`:a.reserve}`:`—`)}}let d=n.reloadT>0;if(r.reloading!==d&&(r.reloading=d,this.reloadBar.classList.toggle(`hidden`,!d)),d){let e=Math.max(0,Math.min(1,1-n.reloadT/n.reloadDur));$(`reload-fill`).style.width=`${(e*100).toFixed(1)}%`}let f=uf(t.stats.time);if(r.time!==f&&(r.time=f,$(`meta-time`).textContent=f),r.kills!==t.stats.kills){r.kills=t.stats.kills;let e=$(`meta-kills`);e.textContent=t.stats.kills,e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}if(r.score!==t.stats.score){r.score=t.stats.score;let e=$(`meta-score`);e.textContent=t.stats.score,e.classList.remove(`bump`),e.offsetWidth,e.classList.add(`bump`)}if(this.bossBar){let e=t.boss,n=this.bossBar.ratio,i=this.bossBar.phase;e&&(n=e.dead?0:Math.max(0,e.hp/e.maxHp),i=e.bossPhase||1,r.bossPhase!==i&&(r.bossPhase=i,$(`boss-phase`).textContent=`PHASE ${i}`));let a=(Math.max(0,Math.min(1,n))*100).toFixed(1);r.bossPct!==a&&(r.bossPct=a,$(`boss-fill`).style.width=`${a}%`)}else r.bossPhase=0,r.bossPct=null;if(l){let e=5+Id(t)*420,a=n.dead||n.adsT>.55||n.sprinting&&n.sprintAmt>.4?0:1;(r.chGap!==e||r.chOp!==a)&&(r.chGap=e,r.chOp=a,this.crosshair.style.setProperty(`--gap`,`${e.toFixed(1)}px`),this.crosshair.style.setProperty(`--op`,a));let o=!!(l.scope&&n.adsT>.72&&i===`playing`&&!n.dead);r.scoped!==o&&(r.scoped=o,this.scopeOverlay.classList.toggle(`on`,o),this.crosshair.classList.toggle(`no-gap`,o))}if(this.hitT>0){this.hitT=Math.max(0,this.hitT-e);let t=this.hitT/.26,n=1.5-.55*t;this.hitmarker.style.opacity=String(Math.min(1,t*1.6)),this.hitmarker.style.transform=`scale(${n.toFixed(3)})`,this.hitT<=0&&(this.hitmarker.style.opacity=`0`)}if(this.dmgT>0){this.dmgT=Math.max(0,this.dmgT-e);let t=this.dmgT/.45;this.dmgEl.style.opacity=(t*this.dmgK*.85).toFixed(3),this.dmgT<=0&&(this.dmgEl.style.opacity=`0`,this.dmgK=0)}let p=(-n.yaw*180/Math.PI%360+360)%360;this.compassStrip.style.transform=`translate3d(${(cf-p*sf).toFixed(1)}px,0,0)`;let m=t.world.extractionPos.x,h=t.world.extractionPos.z;t.bossFight&&t.boss&&!t.boss.dead&&(m=t.boss.x,h=t.boss.z);let g=m-n.pos.x,_=h-n.pos.z,v=Math.hypot(g,_),y=df((Math.atan2(g,-_)*180/Math.PI+360)%360-p),b=Math.max(12,Math.min(384,cf+y*sf)),x=Math.abs(y)>46;(r.objX!==b||r.objOff!==x)&&(r.objX=b,r.objOff=x,this.compassObj.style.transform=`translate3d(${b.toFixed(1)}px,0,0)`,this.compassObj.style.opacity=x?`0.5`:`1`);let S=`${Math.max(1,Math.round(v))}M`;r.distM!==S&&(r.distM=S,$(`obj-dist`).textContent=S);let C=i===`playing`&&!t.bypassLock&&!n.dead&&document.pointerLockElement!==t.canvas;r.needLock!==C&&(r.needLock=C,this.lockHint.classList.toggle(`hidden`,!C))}};function mf(e,t){return e?t?`CLEARED`:`AVAILABLE`:`LOCKED`}var hf=document.getElementById(`game`),gf=null,_f=performance.now(),vf=0,yf=0;function bf(){let e=new pf;try{gf=new ef(hf,e)}catch(e){console.error(`Failed to start GOTTA GET OUT`,e),xf(e);return}e.init(),window.__GGO__=tf(gf),window.__GGO_GAME__=gf,window.__GGO_UI__=e,window.addEventListener(`error`,e=>{yf++,window.__GGO_ERRORS__&&window.__GGO_ERRORS__.push(String(e.message||e.error||e))}),window.__GGO_ERRORS__=[],window.__GGO_ERROR_COUNT__=()=>yf,gf.init(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{try{window.dispatchEvent(new Event(`resize`))}catch{}}).catch(()=>{}),_f=performance.now();let t=e=>{if(vf=requestAnimationFrame(t),window.__GGO_MANUAL__){_f=e;return}let n=(e-_f)/1e3;_f=e,n>0||(n=.016),n>.05&&(n=.05);try{gf.frame(n),gf.render()}catch(e){yf++,window.__GGO_ERRORS__&&window.__GGO_ERRORS__.push(String(e&&e.stack||e)),yf<4&&console.error(e),yf>30&&vf&&(cancelAnimationFrame(vf),vf=0)}};vf=requestAnimationFrame(t)}function xf(e){let t=document.createElement(`div`);t.style.cssText=`position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;padding:40px;text-align:center;background:#070611;color:#eef1ff;font-family:Rajdhani,sans-serif`,t.innerHTML=`<div style="font-family:'Bebas Neue',sans-serif;font-size:64px;letter-spacing:4px;color:#ffd166">COULDN'T GET OUT</div>
    <div style="max-width:560px;font-size:18px;line-height:1.5">This game needs WebGL. Try a recent desktop browser with hardware acceleration enabled.</div>
    <code style="font-size:12px;color:#98a2c9;max-width:90vw;overflow:auto">${String(e&&e.message||e)}</code>`,document.body.appendChild(t)}document.readyState===`loading`?window.addEventListener(`DOMContentLoaded`,bf,{once:!0}):bf();
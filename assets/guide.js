/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zl=0,Ic=1,Jl=2;var Nc=1,$l=2,En=3,Wn=0,Ot=1,Ft=2,qn=0,Ti=1,vc=2,Ac=3,bc=4,Kl=5,hi=100,eu=101,tu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,ra=204,aa=205,cu=206,lu=207,uu=208,hu=209,du=210,fu=211,pu=212,Mu=213,gu=214,za=0,Ua=1,wa=2,Ei=3,La=4,Ca=5,ja=6,Ra=7,Pa=0,mu=1,yu=2,Zn=0,xu=1,Su=2,_u=3,Iu=4,Nu=5,vu=6,Au=7;var Dc=300,ji=301,Ri=302,Oa=303,Fa=304,gr=306,oa=1e3,li=1001,ca=1002,ln=1003,bu=1004;var mr=1005;var mn=1006,ka=1007;var Mi=1008;var xn=1009,Tc=1010,Ec=1011,vs=1012,Ba=1013,gi=1014,zn=1015,As=1016,Va=1017,Ga=1018,bs=1020,zc=35902,Uc=35899,wc=1021,Lc=1022,un=1023,fs=1026,Ds=1027,Cc=1028,Ha=1029,jc=1030,Wa=1031;var Ya=1033,yr=33776,xr=33777,Sr=33778,_r=33779,Qa=35840,Xa=35841,qa=35842,Za=35843,Ja=36196,$a=37492,Ka=37496,eo=37808,to=37809,no=37810,io=37811,so=37812,ro=37813,ao=37814,oo=37815,co=37816,lo=37817,uo=37818,ho=37819,fo=37820,po=37821,Mo=36492,go=36494,mo=36495,yo=36283,xo=36284,So=36285,_o=36286;var Xs=2300,la=2301,ia=2302,pc=2400,Mc=2401,gc=2402;var Du=3200,Tu=3201;var Rc=0,Eu=1,Jn="",nn="srgb",zi="srgb-linear",qs="linear",Je="srgb";var Di=7680;var mc=519,zu=512,Uu=513,wu=514,Pc=515,Lu=516,Cu=517,ju=518,Ru=519,ua=35044;var Oc="300 es",gn=2e3,Zs=2001;var Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Go=Math.PI/180,ha=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dt[i&255]+Dt[i>>8&255]+Dt[i>>16&255]+Dt[i>>24&255]+"-"+Dt[e&255]+Dt[e>>8&255]+"-"+Dt[e>>16&15|64]+Dt[e>>24&255]+"-"+Dt[t&63|128]+Dt[t>>8&255]+"-"+Dt[t>>16&255]+Dt[t>>24&255]+Dt[n&255]+Dt[n>>8&255]+Dt[n>>16&255]+Dt[n>>24&255]).toLowerCase()}function Be(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function Ho(i,e,t){return(1-t)*i+t*e}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==d||l!==p||u!==g){let M=1-o,f=c*d+l*p+u*g+h*y,A=f>=0?1:-1,N=1-f*f;if(N>Number.EPSILON){let b=Math.sqrt(N),T=Math.atan2(b,f*A);M=Math.sin(M*T)/b,o=Math.sin(o*T)/b}let S=o*A;if(c=c*M+d*S,l=l*M+p*S,u=u*M+g*S,h=h*M+y*S,M===1-o){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-o*p,e[t+2]=l*g+u*p+o*d-c*h,e[t+3]=u*g-o*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new j,Dl=new Qn,Le=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],g=n[8],y=s[0],M=s[3],f=s[6],A=s[1],N=s[4],S=s[7],b=s[2],T=s[5],z=s[8];return r[0]=a*y+o*A+c*b,r[3]=a*M+o*N+c*T,r[6]=a*f+o*S+c*z,r[1]=l*y+u*A+h*b,r[4]=l*M+u*N+h*T,r[7]=l*f+u*S+h*z,r[2]=d*y+p*A+g*b,r[5]=d*M+p*N+g*T,r[8]=d*f+p*S+g*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,p=l*r-a*c,g=t*h+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new Le;function Fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=ps("canvas");return i.style.display="block",i}var Tl={};function Ms(i){i in Tl||(Tl[i]=!0,console.warn(i))}function Ou(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var El=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ed(){let i={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Je&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Je&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Jn?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zi]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:El,fromXYZ:zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:El,fromXYZ:zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Ye=ed();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=ps("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ps("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},td=0,gs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nd=0,Xo=new j,jt=class i extends Yn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=mn,a=Mi,o=un,c=xn,l=i.DEFAULT_ANISOTROPY,u=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ui(),this.name="",this.source=new gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xo).x}get height(){return this.source.getSize(Xo).y}get depth(){return this.source.getSize(Xo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oa:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oa:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Dc;jt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],y=c[2],M=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-M)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+M)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(l+1)/2,S=(p+1)/2,b=(f+1)/2,T=(u+d)/4,z=(h+y)/4,R=(g+M)/4;return N>S&&N>b?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=T/n,r=z/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=z/r,s=R/r),this.set(n,s,r,t),this}let A=Math.sqrt((M-g)*(M-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(M-g)/A,this.y=(h-y)/A,this.z=(d-u)/A,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new gs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(e.matrixWorld),this.union(Rr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Pr.subVectors(this.max,Bs),Zi.subVectors(e.a,Bs),Ji.subVectors(e.b,Bs),$i.subVectors(e.c,Bs),ii.subVectors(Ji,Zi),si.subVectors($i,Ji),Ni.subVectors(Zi,$i);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ni.z,Ni.y,ii.z,0,-ii.x,si.z,0,-si.x,Ni.z,0,-Ni.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ni.y,Ni.x,0];return!qo(t,Zi,Ji,$i,Pr)||(t=[1,0,0,0,1,0,0,0,1],!qo(t,Zi,Ji,$i,Pr))?!1:(Or.crossVectors(ii,si),t=[Or.x,Or.y,Or.z],qo(t,Zi,Ji,$i,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new j,new j,new j,new j,new j,new j,new j,new j],fn=new j,Rr=new di,Zi=new j,Ji=new j,$i=new j,ii=new j,si=new j,Ni=new j,Bs=new j,Pr=new j,Or=new j,vi=new j;function qo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=e.dot(vi),l=t.dot(vi),u=n.dot(vi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var id=new di,Vs=new j,Zo=new j,ms=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Zo)),this.expandByPoint(Vs.copy(e.center).sub(Zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},On=new j,Jo=new j,Fr=new j,ri=new j,$o=new j,kr=new j,Ko=new j,$s=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Jo.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Jo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fr),o=ri.dot(this.direction),c=-ri.dot(Fr),l=ri.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*c-o,d=a*o-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Jo).addScaledVector(Fr,d),p}intersectSphere(e,t){On.subVectors(e.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,n,s,r){$o.subVectors(t,e),kr.subVectors(n,e),Ko.crossVectors($o,kr);let a=this.direction.dot(Ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let c=o*this.direction.dot(kr.crossVectors(ri,kr));if(c<0)return null;let l=o*this.direction.dot($o.cross(ri));if(l<0||c+l>a)return null;let u=-o*ri.dot(Ko);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,c,l,u,h,d,p,g,y,M){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,y,M)}set(e,t,n,s,r,a,o,c,l,u,h,d,p,g,y,M){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,y=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-o*c,t[2]=y-d*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,y=l*h;t[0]=d+y*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=y+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,y=l*h;t[0]=d-y*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=y-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,y=o*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,p=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=a*c,p=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=a*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sd,e,rd)}lookAt(e,t,n){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),ai.crossVectors(n,en),ai.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ai.crossVectors(n,en)),ai.normalize(),Br.crossVectors(en,ai),s[0]=ai.x,s[4]=Br.x,s[8]=en.x,s[1]=ai.y,s[5]=Br.y,s[9]=en.y,s[2]=ai.z,s[6]=Br.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],g=n[2],y=n[6],M=n[10],f=n[14],A=n[3],N=n[7],S=n[11],b=n[15],T=s[0],z=s[4],R=s[8],I=s[12],_=s[1],U=s[5],F=s[9],V=s[13],W=s[2],X=s[6],H=s[10],ne=s[14],k=s[3],ae=s[7],ue=s[11],Ne=s[15];return r[0]=a*T+o*_+c*W+l*k,r[4]=a*z+o*U+c*X+l*ae,r[8]=a*R+o*F+c*H+l*ue,r[12]=a*I+o*V+c*ne+l*Ne,r[1]=u*T+h*_+d*W+p*k,r[5]=u*z+h*U+d*X+p*ae,r[9]=u*R+h*F+d*H+p*ue,r[13]=u*I+h*V+d*ne+p*Ne,r[2]=g*T+y*_+M*W+f*k,r[6]=g*z+y*U+M*X+f*ae,r[10]=g*R+y*F+M*H+f*ue,r[14]=g*I+y*V+M*ne+f*Ne,r[3]=A*T+N*_+S*W+b*k,r[7]=A*z+N*U+S*X+b*ae,r[11]=A*R+N*F+S*H+b*ue,r[15]=A*I+N*V+S*ne+b*Ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],M=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*o*d+n*l*d+s*o*p-n*c*p)+y*(+t*c*p-t*l*d+r*a*d-s*a*p+s*l*u-r*c*u)+M*(+t*l*h-t*o*p-r*a*h+n*a*p+r*o*u-n*l*u)+f*(-s*o*u-t*c*h+t*o*d+s*a*h-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],M=e[14],f=e[15],A=h*M*l-y*d*l+y*c*p-o*M*p-h*c*f+o*d*f,N=g*d*l-u*M*l-g*c*p+a*M*p+u*c*f-a*d*f,S=u*y*l-g*h*l+g*o*p-a*y*p-u*o*f+a*h*f,b=g*h*c-u*y*c-g*o*d+a*y*d+u*o*M-a*h*M,T=t*A+n*N+s*S+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/T;return e[0]=A*z,e[1]=(y*d*r-h*M*r-y*s*p+n*M*p+h*s*f-n*d*f)*z,e[2]=(o*M*r-y*c*r+y*s*l-n*M*l-o*s*f+n*c*f)*z,e[3]=(h*c*r-o*d*r-h*s*l+n*d*l+o*s*p-n*c*p)*z,e[4]=N*z,e[5]=(u*M*r-g*d*r+g*s*p-t*M*p-u*s*f+t*d*f)*z,e[6]=(g*c*r-a*M*r-g*s*l+t*M*l+a*s*f-t*c*f)*z,e[7]=(a*d*r-u*c*r+u*s*l-t*d*l-a*s*p+t*c*p)*z,e[8]=S*z,e[9]=(g*h*r-u*y*r-g*n*p+t*y*p+u*n*f-t*h*f)*z,e[10]=(a*y*r-g*o*r+g*n*l-t*y*l-a*n*f+t*o*f)*z,e[11]=(u*o*r-a*h*r-u*n*l+t*h*l+a*n*p-t*o*p)*z,e[12]=b*z,e[13]=(u*y*s-g*h*s+g*n*d-t*y*d-u*n*M+t*h*M)*z,e[14]=(g*o*s-a*y*s-g*n*c+t*y*c+a*n*M-t*o*M)*z,e[15]=(a*h*s-u*o*s+u*n*c-t*h*c-a*n*d+t*o*d)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,p=r*u,g=r*h,y=a*u,M=a*h,f=o*h,A=c*l,N=c*u,S=c*h,b=n.x,T=n.y,z=n.z;return s[0]=(1-(y+f))*b,s[1]=(p+S)*b,s[2]=(g-N)*b,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(d+f))*T,s[6]=(M+A)*T,s[7]=0,s[8]=(g+N)*z,s[9]=(M-A)*z,s[10]=(1-(d+y))*z,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let l=1/r,u=1/a,h=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===gn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gn,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===gn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new j,pn=new ut,sd=new j(0,0,0),rd=new j(1,1,1),ai=new j,Br=new j,en=new j,Ul=new ut,wl=new Qn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ad=0,Ll=new j,es=new Qn,Fn=new ut,Vr=new j,Gs=new j,od=new j,cd=new Qn,Cl=new j(1,0,0),jl=new j(0,1,0),Rl=new j(0,0,1),Pl={type:"added"},ld={type:"removed"},ts={type:"childadded",child:null},ec={type:"childremoved",child:null},vt=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new yn,n=new Qn,s=new j(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Le}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Cl,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Rl,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cl,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Gs,Vr,this.up):Fn.lookAt(Vr,Gs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Fn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pl),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pl),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,od),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vt.DEFAULT_UP=new j(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new j,kn=new j,tc=new j,Bn=new j,ns=new j,is=new j,Ol=new j,nc=new j,ic=new j,sc=new j,rc=new ht,ac=new ht,oc=new ht,Vn=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),kn.subVectors(n,t),tc.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(kn),c=Mn.dot(tc),l=kn.dot(kn),u=kn.dot(tc),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-o*u)*d,g=(a*u-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),kn.subVectors(e,t),Mn.cross(kn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),Mn.cross(kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),nc.subVectors(e,n);let c=ns.dot(nc),l=is.dot(nc);if(c<=0&&l<=0)return t.copy(n);ic.subVectors(e,s);let u=ns.dot(ic),h=is.dot(ic);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(ns,a);sc.subVectors(e,r);let p=ns.dot(sc),g=is.dot(sc);if(g>=0&&p<=g)return t.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(is,o);let M=u*g-p*h;if(M<=0&&h-u>=0&&p-g>=0)return Ol.subVectors(r,s),o=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Ol,o);let f=1/(M+y+d);return a=y*f,o=d*f,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},Gr={h:0,s:0,l:0};function cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Kh(e,1),t=Be(t,0,1),n=Be(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cc(a,r,e+1/3),this.g=cc(a,r,e),this.b=cc(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return Ye.workingToColorSpace(Tt.copy(this),e),Math.round(Be(Tt.r*255,0,255))*65536+Math.round(Be(Tt.g*255,0,255))*256+Math.round(Be(Tt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(Tt.copy(this),t);let n=Tt.r,s=Tt.g,r=Tt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=nn){Ye.workingToColorSpace(Tt.copy(this),e);let t=Tt.r,n=Tt.g,s=Tt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(Gr);let n=Ho(oi.h,Gr.h,t),s=Ho(oi.s,Gr.s,t),r=Ho(oi.l,Gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tt=new je;je.NAMES=Fu;var ud=0,Xn=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Ti,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=aa,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ei,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ei&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ui=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pt=new j,Hr=new Oe,hd=0,Qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ua&&(e.usage=this.usage),e}};var Ks=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dd=0,cn=new ut,lc=new vt,ss=new j,tn=new di,Hs=new di,It=new j,Rt=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?er:Ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(tn.min,Hs.min),tn.expandByPoint(It),It.addVectors(tn.max,Hs.max),tn.expandByPoint(It)):(tn.expandByPoint(Hs.min),tn.expandByPoint(Hs.max))}tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)It.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(e,l),It.add(ss)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new j,c[R]=new j;let l=new j,u=new j,h=new j,d=new Oe,p=new Oe,g=new Oe,y=new j,M=new j;function f(R,I,_){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,_),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(U),M.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),o[R].add(y),o[I].add(y),o[_].add(y),c[R].add(M),c[I].add(M),c[_].add(M))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let R=0,I=A.length;R<I;++R){let _=A[R],U=_.start,F=_.count;for(let V=U,W=U+F;V<W;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let N=new j,S=new j,b=new j,T=new j;function z(R){b.fromBufferAttribute(s,R),T.copy(b);let I=o[R];N.copy(I),N.sub(b.multiplyScalar(b.dot(I))).normalize(),S.crossVectors(T,I);let U=S.dot(c[R])<0?-1:1;a.setXYZW(R,N.x,N.y,N.z,U)}for(let R=0,I=A.length;R<I;++R){let _=A[R],U=_.start,F=_.count;for(let V=U,W=U+F;V<W;V+=3)z(e.getX(V+0)),z(e.getX(V+1)),z(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,u=new j,h=new j;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),M=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,M),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,M),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(M,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let y=0,M=c.length;y<M;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new Qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fl=new ut,Ai=new $s,Wr=new ms,kl=new j,Yr=new j,Qr=new j,Xr=new j,uc=new j,qr=new j,Bl=new j,Zr=new j,Nt=class extends vt{constructor(e=new Rt,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],h=r[c];u!==0&&(uc.fromBufferAttribute(h,e),a?qr.addScaledVector(uc,u):qr.addScaledVector(uc.sub(t),u))}t.add(qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Ai.copy(e.ray).recast(e.near),!(Wr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Wr,kl)===null||Ai.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(Fl.copy(r).invert(),Ai.copy(e.ray).applyMatrix4(Fl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let M=d[g],f=a[M.materialIndex],A=Math.max(M.start,p.start),N=Math.min(o.count,Math.min(M.start+M.count,p.start+p.count));for(let S=A,b=N;S<b;S+=3){let T=o.getX(S),z=o.getX(S+1),R=o.getX(S+2);s=Jr(this,f,e,n,l,u,h,T,z,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let M=g,f=y;M<f;M+=3){let A=o.getX(M),N=o.getX(M+1),S=o.getX(M+2);s=Jr(this,a,e,n,l,u,h,A,N,S),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let M=d[g],f=a[M.materialIndex],A=Math.max(M.start,p.start),N=Math.min(c.count,Math.min(M.start+M.count,p.start+p.count));for(let S=A,b=N;S<b;S+=3){let T=S,z=S+1,R=S+2;s=Jr(this,f,e,n,l,u,h,T,z,R),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let M=g,f=y;M<f;M+=3){let A=M,N=M+1,S=M+2;s=Jr(this,a,e,n,l,u,h,A,N,S),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function fd(i,e,t,n,s,r,a,o){let c;if(e.side===Ot?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Wn,o),c===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Zr);return l<t.near||l>t.far?null:{distance:l,point:Zr.clone(),object:i}}function Jr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Yr),i.getVertexPosition(c,Qr),i.getVertexPosition(l,Xr);let u=fd(i,e,t,n,Yr,Qr,Xr,Bl);if(u){let h=new j;Vn.getBarycoord(Bl,Yr,Qr,Xr,h),s&&(u.uv=Vn.getInterpolatedAttribute(s,o,c,l,h,new Oe)),r&&(u.uv1=Vn.getInterpolatedAttribute(r,o,c,l,h,new Oe)),a&&(u.normal=Vn.getInterpolatedAttribute(a,o,c,l,h,new j),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new j,materialIndex:0};Vn.getNormal(Yr,Qr,Xr,d.normal),u.face=d,u.barycoord=h}return u}var xs=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(h,2));function g(y,M,f,A,N,S,b,T,z,R,I){let _=S/z,U=b/R,F=S/2,V=b/2,W=T/2,X=z+1,H=R+1,ne=0,k=0,ae=new j;for(let ue=0;ue<H;ue++){let Ne=ue*U-V;for(let Fe=0;Fe<X;Fe++){let tt=Fe*_-F;ae[y]=tt*A,ae[M]=Ne*N,ae[f]=W,l.push(ae.x,ae.y,ae.z),ae[y]=0,ae[M]=0,ae[f]=T>0?1:-1,u.push(ae.x,ae.y,ae.z),h.push(Fe/z),h.push(1-ue/R),ne+=1}}for(let ue=0;ue<R;ue++)for(let Ne=0;Ne<z;Ne++){let Fe=d+Ne+X*ue,tt=d+Ne+X*(ue+1),rt=d+(Ne+1)+X*(ue+1),qe=d+(Ne+1)+X*ue;c.push(Fe,tt,qe),c.push(tt,rt,qe),k+=6}o.addGroup(p,k,I),p+=k,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Et(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var ku={clone:Pi,merge:Et},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},tr=class extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ci=new j,Vl=new Oe,Gl=new Oe,Yt=class extends tr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,Vl,Gl),t.subVectors(Gl,Vl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,as=1,Ma=class extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yt(rs,as,e,t);s.layers=this.layers,this.add(s);let r=new Yt(rs,as,e,t);r.layers=this.layers,this.add(r);let a=new Yt(rs,as,e,t);a.layers=this.layers,this.add(a);let o=new Yt(rs,as,e,t);o.layers=this.layers,this.add(o);let c=new Yt(rs,as,e,t);c.layers=this.layers,this.add(c);let l=new Yt(rs,as,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},nr=class extends jt{constructor(e=[],t=ji,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new nr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:qn});r.uniforms.tEquirect.value=t;let a=new Nt(s,r),o=t.minFilter;return t.minFilter===Mi&&(t.minFilter=mn),new Ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Gn=class extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},md={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let M=t.getJointPose(y,n),f=this._getHandJoint(l,y);M!==null&&(f.matrix.fromArray(M.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=M.radius),f.visible=M!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(md)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ir=class extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ma=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ct=new j,sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_s=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},os,Ws=new j,cs=new j,ls=new j,us=new Oe,Ys=new Oe,Bu=new ut,$r=new j,Qs=new j,Kr=new j,Hl=new Oe,hc=new Oe,Wl=new Oe,rr=class extends vt{constructor(e=new _s){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ma(t,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new sr(n,3,0,!1)),os.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=os,this.material=e,this.center=new Oe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Bu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ea($r.set(-.5,-.5,0),ls,a,cs,s,r),ea(Qs.set(.5,-.5,0),ls,a,cs,s,r),ea(Kr.set(.5,.5,0),ls,a,cs,s,r),Hl.set(0,0),hc.set(1,0),Wl.set(1,1);let o=e.ray.intersectTriangle($r,Qs,Kr,!1,Ws);if(o===null&&(ea(Qs.set(-.5,.5,0),ls,a,cs,s,r),hc.set(0,1),o=e.ray.intersectTriangle($r,Kr,Qs,!1,Ws),o===null))return;let c=e.ray.origin.distanceTo(Ws);c<e.near||c>e.far||t.push({distance:c,point:Ws.clone(),uv:Vn.getInterpolation(Ws,$r,Qs,Kr,Hl,hc,Wl,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ea(i,e,t,n,s,r){us.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ys.x=r*us.x-s*us.y,Ys.y=s*us.x+r*us.y):Ys.copy(us),i.copy(e),i.x+=Ys.x,i.y+=Ys.y,i.applyMatrix4(Bu)}var dc=new j,yd=new j,xd=new Le,bn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=dc.subVectors(n,t).cross(yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xd.getNormalMatrix(e),s=this.coplanarPoint(dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new ms,Sd=new Oe(.5,.5),ta=new j,Is=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,a=new bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],y=r[9],M=r[10],f=r[11],A=r[12],N=r[13],S=r[14],b=r[15];if(s[0].setComponents(l-a,p-u,f-g,b-A).normalize(),s[1].setComponents(l+a,p+u,f+g,b+A).normalize(),s[2].setComponents(l+o,p+h,f+y,b+N).normalize(),s[3].setComponents(l-o,p-h,f-y,b-N).normalize(),n)s[4].setComponents(c,d,M,S).normalize(),s[5].setComponents(l-c,p-d,f-M,b-S).normalize();else if(s[4].setComponents(l-c,p-d,f-M,b-S).normalize(),t===gn)s[5].setComponents(l+c,p+d,f+M,b+S).normalize();else if(t===Zs)s[5].setComponents(c,d,M,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=Sd.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wi=class extends jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ar=class extends jt{constructor(e,t,n=gi,s,r,a,o=ln,c=ln,l,u=fs,h=1){if(u!==fs&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},or=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var cr=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,p=[],g=[],y=[],M=[];for(let f=0;f<u;f++){let A=f*d-a;for(let N=0;N<l;N++){let S=N*h-r;g.push(S,-A,0),y.push(0,0,1),M.push(N/o),M.push(1-f/c)}}for(let f=0;f<c;f++)for(let A=0;A<o;A++){let N=A+l*f,S=A+l*(f+1),b=A+1+l*(f+1),T=A+1+l*f;p.push(N,S,T),p.push(S,b,T)}this.setIndex(p),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var lr=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ya=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function na(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sa=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,o=2*t-n;break;case gc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Mc:a=e,c=2*n-t;break;case gc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),y=g*g,M=y*g,f=-d*M+2*d*y-d*g,A=(1+d)*M+(-1.5-2*d)*y+(-.5+d)*g+1,N=(-1-p)*M+(1.5+p)*y+.5*g,S=p*M-p*y;for(let b=0;b!==o;++b)r[b]=f*a[u+b]+A*a[l+b]+N*a[c+b]+S*a[h+b];return r}},_a=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Ia=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=na(t,this.TimeBufferType),this.values=na(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:na(e.times,Array),values:na(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case la:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&_d(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,p=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=la;var fi=class extends sn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Xs;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Na.prototype.ValueTypeName="color";var va=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};va.prototype.ValueTypeName="number";var Aa=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Qn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ur=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends sn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Xs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Da=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vu=new Da,Ns=class{constructor(e){this.manager=e!==void 0?e:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs=new WeakMap,Ta=class extends Ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=hs.get(a);h===void 0&&(h=[],hs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ps("img");function c(){u(),t&&t(this);let h=hs.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),sa.remove(`image:${e}`);let d=hs.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var hr=class extends Ns{constructor(e){super(e)}load(e,t,n,s){let r=new jt,a=new Ta(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},dr=class extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fr=class extends dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fc=new ut,Yl=new j,Ql=new j,yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yl),Ql.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ql),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ci=class extends tr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xc=class extends yc{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ea=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Bc="\\[\\]\\.:\\/",Id=new RegExp("["+Bc+"]","g"),Vc="[^"+Bc+"]",Nd="[^"+Bc.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",Vc),Ad=/(WCOD+)?/.source.replace("WCOD",Nd),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),Dd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),Td=new RegExp("^"+vd+Ad+bd+Dd+"$"),Ed=["material","materials","bones","map"],Sc=class{constructor(e,t,n){let s=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Td.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ed.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Sc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tm=new Float32Array(1);var Xl=new ut,Mr=class{constructor(e,t,n=0,s=1/0){this.ray=new $s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xl),this}intersectObject(e,t=!0,n=[]){return _c(e,this,n,t),n.sort(ql),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_c(e[s],this,n,t);return n.sort(ql),n}};function ql(i,e){return i.distance-e.distance}function _c(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)_c(r[a],e,t,!0)}}function Gc(i,e,t,n){let s=zd(n);switch(t){case wc:return i*e;case Cc:return i*e/s.components*s.byteLength;case Ha:return i*e/s.components*s.byteLength;case jc:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case Lc:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Ya:return i*e*4/s.components*s.byteLength;case yr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Za:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Mo:case go:case mo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case So:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case xn:case Tc:return{byteLength:1,components:1};case vs:case Ec:case As:return{byteLength:2,components:1};case Va:case Ga:return{byteLength:2,components:4};case gi:case Ba:case zn:return{byteLength:4,components:1};case zc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wd(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,nf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,bf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,wf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Lf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,yp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,Vp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Zp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,eM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tM=`#define PHONG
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
}`,nM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,iM=`#define STANDARD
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
}`,sM=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,rM=`#define TOON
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
}`,aM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,oM=`uniform float size;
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
}`,cM=`uniform vec3 diffuse;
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
}`,lM=`#include <common>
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
}`,uM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hM=`uniform float rotation;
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
}`,dM=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:Ld,alphahash_pars_fragment:Cd,alphamap_fragment:jd,alphamap_pars_fragment:Rd,alphatest_fragment:Pd,alphatest_pars_fragment:Od,aomap_fragment:Fd,aomap_pars_fragment:kd,batching_pars_vertex:Bd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Hd,bsdfs:Wd,iridescence_fragment:Yd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Zd,clipping_planes_vertex:Jd,color_fragment:$d,color_pars_fragment:Kd,color_pars_vertex:ef,color_vertex:tf,common:nf,cube_uv_reflection_fragment:sf,defaultnormal_vertex:rf,displacementmap_pars_vertex:af,displacementmap_vertex:of,emissivemap_fragment:cf,emissivemap_pars_fragment:lf,colorspace_fragment:uf,colorspace_pars_fragment:hf,envmap_fragment:df,envmap_common_pars_fragment:ff,envmap_pars_fragment:pf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:bf,envmap_vertex:gf,fog_vertex:mf,fog_pars_vertex:yf,fog_fragment:xf,fog_pars_fragment:Sf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:If,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:vf,lights_pars_begin:Af,lights_toon_fragment:Df,lights_toon_pars_fragment:Tf,lights_phong_fragment:Ef,lights_phong_pars_fragment:zf,lights_physical_fragment:Uf,lights_physical_pars_fragment:wf,lights_fragment_begin:Lf,lights_fragment_maps:Cf,lights_fragment_end:jf,logdepthbuf_fragment:Rf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:Of,logdepthbuf_vertex:Ff,map_fragment:kf,map_pars_fragment:Bf,map_particle_fragment:Vf,map_particle_pars_fragment:Gf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Wf,morphinstance_vertex:Yf,morphcolor_vertex:Qf,morphnormal_vertex:Xf,morphtarget_pars_vertex:qf,morphtarget_vertex:Zf,normal_fragment_begin:Jf,normal_fragment_maps:$f,normal_pars_fragment:Kf,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:cp,premultiplied_alpha_fragment:lp,project_vertex:up,dithering_fragment:hp,dithering_pars_fragment:dp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:Mp,shadowmap_pars_vertex:gp,shadowmap_vertex:mp,shadowmask_pars_fragment:yp,skinbase_vertex:xp,skinning_pars_vertex:Sp,skinning_vertex:_p,skinnormal_vertex:Ip,specularmap_fragment:Np,specularmap_pars_fragment:vp,tonemapping_fragment:Ap,tonemapping_pars_fragment:bp,transmission_fragment:Dp,transmission_pars_fragment:Tp,uv_pars_fragment:Ep,uv_pars_vertex:zp,uv_vertex:Up,worldpos_vertex:wp,background_vert:Lp,background_frag:Cp,backgroundCube_vert:jp,backgroundCube_frag:Rp,cube_vert:Pp,cube_frag:Op,depth_vert:Fp,depth_frag:kp,distanceRGBA_vert:Bp,distanceRGBA_frag:Vp,equirect_vert:Gp,equirect_frag:Hp,linedashed_vert:Wp,linedashed_frag:Yp,meshbasic_vert:Qp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Zp,meshmatcap_vert:Jp,meshmatcap_frag:$p,meshnormal_vert:Kp,meshnormal_frag:eM,meshphong_vert:tM,meshphong_frag:nM,meshphysical_vert:iM,meshphysical_frag:sM,meshtoon_vert:rM,meshtoon_frag:aM,points_vert:oM,points_frag:cM,shadow_vert:lM,shadow_frag:uM,sprite_vert:hM,sprite_frag:dM},re={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Un={basic:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new je(0)}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:Et([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:Et([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:Et([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new je(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:Et([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:Et([re.points,re.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:Et([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:Et([re.common,re.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:Et([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:Et([re.sprite,re.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distanceRGBA:{uniforms:Et([re.common,re.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distanceRGBA_vert,fragmentShader:Pe.distanceRGBA_frag},shadow:{uniforms:Et([re.lights,re.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};Un.physical={uniforms:Et([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var Io={r:0,b:0,g:0},Oi=new yn,fM=new ut;function pM(i,e,t,n,s,r,a){let o=new je(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(N){let S=N.isScene===!0?N.background:null;return S&&S.isTexture&&(S=(N.backgroundBlurriness>0?t:e).get(S)),S}function y(N){let S=!1,b=g(N);b===null?f(o,c):b&&b.isColor&&(f(b,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(N,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===gr)?(u===void 0&&(u=new Nt(new xs(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Pi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,z,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Oi.copy(S.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Oi)),u.material.toneMapped=Ye.getTransfer(b.colorSpace)!==Je,(h!==b||d!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=i.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Nt(new cr(2,2),new Pt({name:"BackgroundMaterial",uniforms:Pi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(b.colorSpace)!==Je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,p=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null))}function f(N,S){N.getRGB(Io,kc(i)),n.buffers.color.setClear(Io.r,Io.g,Io.b,S,a)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(N,S=1){o.set(N),c=S,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,f(o,c)},render:y,addToRenderList:M,dispose:A}}function MM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,U,F,V,W){let X=!1,H=h(V,F,U);r!==H&&(r=H,l(r.object)),X=p(_,V,F,W),X&&g(_,V,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(_,U,F,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function h(_,U,F){let V=F.wireframe===!0,W=n[_.id];W===void 0&&(W={},n[_.id]=W);let X=W[U.id];X===void 0&&(X={},W[U.id]=X);let H=X[V];return H===void 0&&(H=d(c()),X[V]=H),H}function d(_){let U=[],F=[],V=[];for(let W=0;W<t;W++)U[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:V,object:_,attributes:{},index:null}}function p(_,U,F,V){let W=r.attributes,X=U.attributes,H=0,ne=F.getAttributes();for(let k in ne)if(ne[k].location>=0){let ue=W[k],Ne=X[k];if(Ne===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(Ne=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(Ne=_.instanceColor)),ue===void 0||ue.attribute!==Ne||Ne&&ue.data!==Ne.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function g(_,U,F,V){let W={},X=U.attributes,H=0,ne=F.getAttributes();for(let k in ne)if(ne[k].location>=0){let ue=X[k];ue===void 0&&(k==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),k==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor));let Ne={};Ne.attribute=ue,ue&&ue.data&&(Ne.data=ue.data),W[k]=Ne,H++}r.attributes=W,r.attributesNum=H,r.index=V}function y(){let _=r.newAttributes;for(let U=0,F=_.length;U<F;U++)_[U]=0}function M(_){f(_,0)}function f(_,U){let F=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;F[_]=1,V[_]===0&&(i.enableVertexAttribArray(_),V[_]=1),W[_]!==U&&(i.vertexAttribDivisor(_,U),W[_]=U)}function A(){let _=r.newAttributes,U=r.enabledAttributes;for(let F=0,V=U.length;F<V;F++)U[F]!==_[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function N(_,U,F,V,W,X,H){H===!0?i.vertexAttribIPointer(_,U,F,W,X):i.vertexAttribPointer(_,U,F,V,W,X)}function S(_,U,F,V){y();let W=V.attributes,X=F.getAttributes(),H=U.defaultAttributeValues;for(let ne in X){let k=X[ne];if(k.location>=0){let ae=W[ne];if(ae===void 0&&(ne==="instanceMatrix"&&_.instanceMatrix&&(ae=_.instanceMatrix),ne==="instanceColor"&&_.instanceColor&&(ae=_.instanceColor)),ae!==void 0){let ue=ae.normalized,Ne=ae.itemSize,Fe=e.get(ae);if(Fe===void 0)continue;let tt=Fe.buffer,rt=Fe.type,qe=Fe.bytesPerElement,Y=rt===i.INT||rt===i.UNSIGNED_INT||ae.gpuType===Ba;if(ae.isInterleavedBufferAttribute){let Z=ae.data,fe=Z.stride,ze=ae.offset;if(Z.isInstancedInterleavedBuffer){for(let Ie=0;Ie<k.locationSize;Ie++)f(k.location+Ie,Z.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ie=0;Ie<k.locationSize;Ie++)M(k.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ie=0;Ie<k.locationSize;Ie++)N(k.location+Ie,Ne/k.locationSize,rt,ue,fe*qe,(ze+Ne/k.locationSize*Ie)*qe,Y)}else{if(ae.isInstancedBufferAttribute){for(let Z=0;Z<k.locationSize;Z++)f(k.location+Z,ae.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Z=0;Z<k.locationSize;Z++)M(k.location+Z);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Z=0;Z<k.locationSize;Z++)N(k.location+Z,Ne/k.locationSize,rt,ue,Ne*qe,Ne/k.locationSize*Z*qe,Y)}}else if(H!==void 0){let ue=H[ne];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(k.location,ue);break;case 3:i.vertexAttrib3fv(k.location,ue);break;case 4:i.vertexAttrib4fv(k.location,ue);break;default:i.vertexAttrib1fv(k.location,ue)}}}}A()}function b(){R();for(let _ in n){let U=n[_];for(let F in U){let V=U[F];for(let W in V)u(V[W].object),delete V[W];delete U[F]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let U=n[_.id];for(let F in U){let V=U[F];for(let W in V)u(V[W].object),delete V[W];delete U[F]}delete n[_.id]}function z(_){for(let U in n){let F=n[U];if(F[_.id]===void 0)continue;let V=F[_.id];for(let W in V)u(V[W].object),delete V[W];delete F[_.id]}}function R(){I(),a=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:z,initAttributes:y,enableAttribute:M,disableUnusedAttributes:A}}function gM(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let z=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(z){return!(z!==un&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(z){let R=z===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==xn&&n.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==zn&&!R)}function c(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:M,maxAttributes:f,maxVertexUniforms:A,maxVaryings:N,maxFragmentUniforms:S,vertexTextures:b,maxSamples:T}}function yM(i){let e=this,t=null,n=0,s=!1,r=!1,a=new bn,o=new Le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,M=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!M)r?u(null):l();else{let A=r?0:n,N=A*4,S=f.clippingState||null;c.value=S,S=u(g,d,N,p);for(let b=0;b!==N;++b)S[b]=t[b];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,g){let y=h!==null?h.length:0,M=null;if(y!==0){if(M=c.value,g!==!0||M===null){let f=p+y*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(M===null||M.length<f)&&(M=new Float32Array(f));for(let N=0,S=p;N!==y;++N,S+=4)a.copy(h[N]).applyMatrix4(A,o),a.normal.toArray(M,S),M[S+3]=a.constant}c.value=M,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,M}}function xM(i){let e=new WeakMap;function t(a,o){return o===Oa?a.mapping=ji:o===Fa&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Oa||o===Fa)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ga(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Es=4,Gu=[.125,.215,.35,.446,.526,.582],Bi=20,Hc=new Ci,Hu=new je,Wc=null,Yc=0,Qc=0,Xc=!1,ki=(1+Math.sqrt(5))/2,Ts=1/ki,Wu=[new j(-ki,Ts,0),new j(ki,Ts,0),new j(-Ts,0,ki),new j(Ts,0,ki),new j(0,ki,-Ts),new j(0,ki,Ts),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],SM=new j,Ao=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=SM}=r;Wc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wc,Yc,Qc),this._renderer.xr.enabled=Xc,e.scissorTest=!1,No(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ji||e.mapping===Ri?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:As,format:un,colorSpace:zi,depthBuffer:!1},s=Yu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_M(r)),this._blurMaterial=IM(r,e,t)}return s}_compileMaterial(e){let t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,Hc)}_sceneToCubeUV(e,t,n,s,r){let c=new Yt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Hu),h.toneMapping=Zn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new Ui({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),M=new Nt(new xs,y),f=!1,A=e.background;A?A.isColor&&(y.color.copy(A),e.background=null,f=!0):(y.color.copy(Hu),f=!0);for(let N=0;N<6;N++){let S=N%3;S===0?(c.up.set(0,l[N],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[N],r.y,r.z)):S===1?(c.up.set(0,0,l[N]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[N],r.z)):(c.up.set(0,l[N],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[N]));let b=this._cubeSize;No(s,S*b,N>2?b:0,b,b),h.setRenderTarget(s),f&&h.render(M,c),h.render(e,c)}M.geometry.dispose(),M.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ji||e.mapping===Ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;No(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Hc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wu[(s-r-1)%Wu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Nt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),y=r/g,M=isFinite(r)?1+Math.floor(u*y):Bi;M>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Bi}`);let f=[],A=0;for(let z=0;z<Bi;++z){let R=z/y,I=Math.exp(-R*R/2);f.push(I),z===0?A+=I:z<M&&(A+=2*I)}for(let z=0;z<f.length;z++)f[z]=f[z]/A;d.envMap.value=e.texture,d.samples.value=M,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:N}=this;d.dTheta.value=g,d.mipInt.value=N-n;let S=this._sizeLods[s],b=3*S*(s>N-Es?s-N+Es:0),T=4*(this._cubeSize-S);No(t,b,T,3*S,2*S),c.setRenderTarget(t),c.render(h,Hc)}};function _M(i){let e=[],t=[],n=[],s=i,r=i-Es+1+Gu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Es?c=Gu[a-i+Es-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,M=2,f=1,A=new Float32Array(y*g*p),N=new Float32Array(M*g*p),S=new Float32Array(f*g*p);for(let T=0;T<p;T++){let z=T%3*2/3-1,R=T>2?0:-1,I=[z,R,0,z+2/3,R,0,z+2/3,R+1,0,z,R,0,z+2/3,R+1,0,z,R+1,0];A.set(I,y*g*T),N.set(d,M*g*T);let _=[T,T,T,T,T,T];S.set(_,f*g*T)}let b=new Rt;b.setAttribute("position",new Qt(A,y)),b.setAttribute("uv",new Qt(N,M)),b.setAttribute("faceIndex",new Qt(S,f)),e.push(b),s>Es&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yu(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function IM(i,e,t){let n=new Float32Array(Bi),s=new j(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Qu(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Xu(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function sl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function NM(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Oa||c===Fa,u=c===ji||c===Ri;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ao(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ao(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function vM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function AM(i,e,t,n){let s={},r=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let A=p.array;y=p.version;for(let N=0,S=A.length;N<S;N+=3){let b=A[N+0],T=A[N+1],z=A[N+2];d.push(b,T,T,z,z,b)}}else if(g!==void 0){let A=g.array;y=g.version;for(let N=0,S=A.length/3-1;N<S;N+=3){let b=N+0,T=N+1,z=N+2;d.push(b,T,T,z,z,b)}}else return;let M=new(Fc(d)?er:Ks)(d,1);M.version=y;let f=r.get(h);f&&e.remove(f),r.set(h,M)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function bM(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let M=0;for(let f=0;f<g;f++)M+=p[f];t.update(M,n,1)}function h(d,p,g,y){if(g===0)return;let M=e.get("WEBGL_multi_draw");if(M===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],y[f]);else{M.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,y,0,g);let f=0;for(let A=0;A<g;A++)f+=p[A]*y[A];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function DM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function TM(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let I=function(){z.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],N=0;p===!0&&(N=1),g===!0&&(N=2),y===!0&&(N=3);let S=o.attributes.position.count*N,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*b*4*h),z=new Js(T,S,b,h);z.type=zn,z.needsUpdate=!0;let R=N*4;for(let _=0;_<h;_++){let U=M[_],F=f[_],V=A[_],W=S*b*4*_;for(let X=0;X<U.count;X++){let H=X*R;p===!0&&(s.fromBufferAttribute(U,X),T[W+H+0]=s.x,T[W+H+1]=s.y,T[W+H+2]=s.z,T[W+H+3]=0),g===!0&&(s.fromBufferAttribute(F,X),T[W+H+4]=s.x,T[W+H+5]=s.y,T[W+H+6]=s.z,T[W+H+7]=0),y===!0&&(s.fromBufferAttribute(V,X),T[W+H+8]=s.x,T[W+H+9]=s.y,T[W+H+10]=s.z,T[W+H+11]=V.itemSize===4?s.w:1)}}d={count:h,texture:z,size:new Oe(S,b)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function EM(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var fh=new jt,qu=new ar(1,1),ph=new Js,Mh=new pa,gh=new nr,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),eh=new Float32Array(4);function Us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Do(i,e){let t=Ju[e];t===void 0&&(t=new Int32Array(e),Ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),xt(t,e)}}function wM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),xt(t,e)}}function LM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),xt(t,e)}}function CM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),xt(t,n)}}function jM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;Ku.set(n),i.uniformMatrix3fv(this.addr,!1,Ku),xt(t,n)}}function RM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xt(t,e)}else{if(yt(t,n))return;$u.set(n),i.uniformMatrix4fv(this.addr,!1,$u),xt(t,n)}}function PM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),xt(t,e)}}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),xt(t,e)}}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),xt(t,e)}}function BM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),xt(t,e)}}function GM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),xt(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),xt(t,e)}}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qu.compareFunction=Pc,r=qu):r=fh,t.setTexture2D(e||r,s)}function YM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function QM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gh,s)}function XM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ph,s)}function qM(i){switch(i){case 5126:return zM;case 35664:return UM;case 35665:return wM;case 35666:return LM;case 35674:return CM;case 35675:return jM;case 35676:return RM;case 5124:case 35670:return PM;case 35667:case 35671:return OM;case 35668:case 35672:return FM;case 35669:case 35673:return kM;case 5125:return BM;case 36294:return VM;case 36295:return GM;case 36296:return HM;case 35678:case 36198:case 36298:case 36306:case 35682:return WM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return XM}}function ZM(i,e){i.uniform1fv(this.addr,e)}function JM(i,e){let t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function $M(i,e){let t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function KM(i,e){let t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function eg(i,e){let t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tg(i,e){let t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ng(i,e){let t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ig(i,e){i.uniform1iv(this.addr,e)}function sg(i,e){i.uniform2iv(this.addr,e)}function rg(i,e){i.uniform3iv(this.addr,e)}function ag(i,e){i.uniform4iv(this.addr,e)}function og(i,e){i.uniform1uiv(this.addr,e)}function cg(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function ug(i,e){i.uniform4uiv(this.addr,e)}function hg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fh,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function fg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||gh,r[a])}function pg(i,e,t){let n=this.cache,s=e.length,r=Do(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ph,r[a])}function Mg(i){switch(i){case 5126:return ZM;case 35664:return JM;case 35665:return $M;case 35666:return KM;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return cg;case 36295:return lg;case 36296:return ug;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var Zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qM(t.type)}},Jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mg(t.type)}},$c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function gg(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),a=qc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){th(t,l===void 0?new Zc(o,i,e):new Jc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new $c(o),th(t,h)),t=h}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);gg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mg=37297,yg=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ih=new Le;function Sg(i){Ye._getMatrix(ih,Ye.workingColorSpace,i);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(e),o)}else return r}function _g(i,e){let t=Sg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ig(i,e){let t;switch(e){case xu:t="Linear";break;case Su:t="Reinhard";break;case _u:t="Cineon";break;case Iu:t="ACESFilmic";break;case vu:t="AgX";break;case Au:t="Neutral";break;case Nu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vo=new j;function Ng(){Ye.getLuminanceCoefficients(vo);let i=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function Ag(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ir(i){return i!==""}function rh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kc(i){return i.replace(Dg,Eg)}var Tg=new Map;function Eg(i,e){let t=Pe[e];if(t===void 0){let n=Tg.get(e);if(n!==void 0)t=Pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Kc(t)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(zg,Ug)}function Ug(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ch(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===$l?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function Lg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ji:case Ri:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Cg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ri:e="ENVMAP_MODE_REFRACTION";break}return e}function jg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pa:e="ENVMAP_BLENDING_MULTIPLY";break;case mu:e="ENVMAP_BLENDING_MIX";break;case yu:e="ENVMAP_BLENDING_ADD";break}return e}function Rg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wg(t),l=Lg(t),u=Cg(t),h=jg(t),d=Rg(t),p=vg(t),g=Ag(r),y=s.createProgram(),M,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ir).join(`
`),f.length>0&&(f+=`
`)):(M=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),f=[ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?Pe.tonemapping_pars_fragment:"",t.toneMapping!==Zn?Ig("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),Ng(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),a=Kc(a),a=rh(a,t),a=ah(a,t),o=Kc(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,M=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let N=A+M+a,S=A+f+o,b=nh(s,s.VERTEX_SHADER,N),T=nh(s,s.FRAGMENT_SHADER,S);s.attachShader(y,b),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function z(U){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(b)||"",W=s.getShaderInfoLog(T)||"",X=F.trim(),H=V.trim(),ne=W.trim(),k=!0,ae=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,b,T);else{let ue=sh(s,b,"vertex"),Ne=sh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+ue+`
`+Ne)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||ne==="")&&(ae=!1);ae&&(U.diagnostics={runnable:k,programLog:X,vertexShader:{log:H,prefix:M},fragmentShader:{log:ne,prefix:f}})}s.deleteShader(b),s.deleteShader(T),R=new zs(s,y),I=bg(s,y)}let R;this.getUniforms=function(){return R===void 0&&z(this),R};let I;this.getAttributes=function(){return I===void 0&&z(this),I};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,mg)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yg++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=b,this.fragmentShader=T,this}var Og=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=Og++,this.code=e,this.usedTimes=0}};function Fg(i,e,t,n,s,r,a){let o=new ys,c=new el,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(I){return l.add(I),I===0?"uv":`uv${I}`}function M(I,_,U,F,V){let W=F.fog,X=V.geometry,H=I.isMeshStandardMaterial?F.environment:null,ne=(I.isMeshStandardMaterial?t:e).get(I.envMap||H),k=ne&&ne.mapping===gr?ne.image.height:null,ae=g[I.type];I.precision!==null&&(p=s.getMaxPrecision(I.precision),p!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",p,"instead."));let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ne=ue!==void 0?ue.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let tt,rt,qe,Y;if(ae){let Ze=Un[ae];tt=Ze.vertexShader,rt=Ze.fragmentShader}else tt=I.vertexShader,rt=I.fragmentShader,c.update(I),qe=c.getVertexShaderID(I),Y=c.getFragmentShaderID(I);let Z=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ze=V.isInstancedMesh===!0,Ie=V.isBatchedMesh===!0,Ge=!!I.map,bt=!!I.matcap,D=!!ne,at=!!I.aoMap,we=!!I.lightMap,Te=!!I.bumpMap,ge=!!I.normalMap,ot=!!I.displacementMap,me=!!I.emissiveMap,Re=!!I.metalnessMap,_t=!!I.roughnessMap,ft=I.anisotropy>0,v=I.clearcoat>0,m=I.dispersion>0,C=I.iridescence>0,G=I.sheen>0,q=I.transmission>0,B=ft&&!!I.anisotropyMap,_e=v&&!!I.clearcoatMap,ie=v&&!!I.clearcoatNormalMap,ye=v&&!!I.clearcoatRoughnessMap,xe=C&&!!I.iridescenceMap,K=C&&!!I.iridescenceThicknessMap,le=G&&!!I.sheenColorMap,De=G&&!!I.sheenRoughnessMap,Se=!!I.specularMap,oe=!!I.specularColorMap,Ce=!!I.specularIntensityMap,E=q&&!!I.transmissionMap,ee=q&&!!I.thicknessMap,se=!!I.gradientMap,de=!!I.alphaMap,J=I.alphaTest>0,Q=!!I.alphaHash,Me=!!I.extensions,Ue=Zn;I.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let nt={shaderID:ae,shaderType:I.type,shaderName:I.name,vertexShader:tt,fragmentShader:rt,defines:I.defines,customVertexShaderID:qe,customFragmentShaderID:Y,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:p,batching:Ie,batchingColor:Ie&&V._colorsTexture!==null,instancing:ze,instancingColor:ze&&V.instanceColor!==null,instancingMorph:ze&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:zi,alphaToCoverage:!!I.alphaToCoverage,map:Ge,matcap:bt,envMap:D,envMapMode:D&&ne.mapping,envMapCubeUVHeight:k,aoMap:at,lightMap:we,bumpMap:Te,normalMap:ge,displacementMap:d&&ot,emissiveMap:me,normalMapObjectSpace:ge&&I.normalMapType===Eu,normalMapTangentSpace:ge&&I.normalMapType===Rc,metalnessMap:Re,roughnessMap:_t,anisotropy:ft,anisotropyMap:B,clearcoat:v,clearcoatMap:_e,clearcoatNormalMap:ie,clearcoatRoughnessMap:ye,dispersion:m,iridescence:C,iridescenceMap:xe,iridescenceThicknessMap:K,sheen:G,sheenColorMap:le,sheenRoughnessMap:De,specularMap:Se,specularColorMap:oe,specularIntensityMap:Ce,transmission:q,transmissionMap:E,thicknessMap:ee,gradientMap:se,opaque:I.transparent===!1&&I.blending===Ti&&I.alphaToCoverage===!1,alphaMap:de,alphaTest:J,alphaHash:Q,combine:I.combine,mapUv:Ge&&y(I.map.channel),aoMapUv:at&&y(I.aoMap.channel),lightMapUv:we&&y(I.lightMap.channel),bumpMapUv:Te&&y(I.bumpMap.channel),normalMapUv:ge&&y(I.normalMap.channel),displacementMapUv:ot&&y(I.displacementMap.channel),emissiveMapUv:me&&y(I.emissiveMap.channel),metalnessMapUv:Re&&y(I.metalnessMap.channel),roughnessMapUv:_t&&y(I.roughnessMap.channel),anisotropyMapUv:B&&y(I.anisotropyMap.channel),clearcoatMapUv:_e&&y(I.clearcoatMap.channel),clearcoatNormalMapUv:ie&&y(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&y(I.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&y(I.iridescenceMap.channel),iridescenceThicknessMapUv:K&&y(I.iridescenceThicknessMap.channel),sheenColorMapUv:le&&y(I.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(I.sheenRoughnessMap.channel),specularMapUv:Se&&y(I.specularMap.channel),specularColorMapUv:oe&&y(I.specularColorMap.channel),specularIntensityMapUv:Ce&&y(I.specularIntensityMap.channel),transmissionMapUv:E&&y(I.transmissionMap.channel),thicknessMapUv:ee&&y(I.thicknessMap.channel),alphaMapUv:de&&y(I.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ge||ft),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Ge||de),fog:!!W,useFog:I.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:I.flatShading===!0&&I.wireframe===!1,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Fe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ge&&I.map.isVideoTexture===!0&&Ye.getTransfer(I.map.colorSpace)===Je,decodeVideoTextureEmissive:me&&I.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(I.emissiveMap.colorSpace)===Je,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Ft,flipSided:I.side===Ot,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Me&&I.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&I.extensions.multiDraw===!0||Ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function f(I){let _=[];if(I.shaderID?_.push(I.shaderID):(_.push(I.customVertexShaderID),_.push(I.customFragmentShaderID)),I.defines!==void 0)for(let U in I.defines)_.push(U),_.push(I.defines[U]);return I.isRawShaderMaterial===!1&&(A(_,I),N(_,I),_.push(i.outputColorSpace)),_.push(I.customProgramCacheKey),_.join()}function A(I,_){I.push(_.precision),I.push(_.outputColorSpace),I.push(_.envMapMode),I.push(_.envMapCubeUVHeight),I.push(_.mapUv),I.push(_.alphaMapUv),I.push(_.lightMapUv),I.push(_.aoMapUv),I.push(_.bumpMapUv),I.push(_.normalMapUv),I.push(_.displacementMapUv),I.push(_.emissiveMapUv),I.push(_.metalnessMapUv),I.push(_.roughnessMapUv),I.push(_.anisotropyMapUv),I.push(_.clearcoatMapUv),I.push(_.clearcoatNormalMapUv),I.push(_.clearcoatRoughnessMapUv),I.push(_.iridescenceMapUv),I.push(_.iridescenceThicknessMapUv),I.push(_.sheenColorMapUv),I.push(_.sheenRoughnessMapUv),I.push(_.specularMapUv),I.push(_.specularColorMapUv),I.push(_.specularIntensityMapUv),I.push(_.transmissionMapUv),I.push(_.thicknessMapUv),I.push(_.combine),I.push(_.fogExp2),I.push(_.sizeAttenuation),I.push(_.morphTargetsCount),I.push(_.morphAttributeCount),I.push(_.numDirLights),I.push(_.numPointLights),I.push(_.numSpotLights),I.push(_.numSpotLightMaps),I.push(_.numHemiLights),I.push(_.numRectAreaLights),I.push(_.numDirLightShadows),I.push(_.numPointLightShadows),I.push(_.numSpotLightShadows),I.push(_.numSpotLightShadowsWithMaps),I.push(_.numLightProbes),I.push(_.shadowMapType),I.push(_.toneMapping),I.push(_.numClippingPlanes),I.push(_.numClipIntersection),I.push(_.depthPacking)}function N(I,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),_.gradientMap&&o.enable(22),I.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),I.push(o.mask)}function S(I){let _=g[I.type],U;if(_){let F=Un[_];U=ku.clone(F.uniforms)}else U=I.uniforms;return U}function b(I,_){let U;for(let F=0,V=u.length;F<V;F++){let W=u[F];if(W.cacheKey===_){U=W,++U.usedTimes;break}}return U===void 0&&(U=new Pg(i,_,I,r),u.push(U)),U}function T(I){if(--I.usedTimes===0){let _=u.indexOf(I);u[_]=u[u.length-1],u.pop(),I.destroy()}}function z(I){c.remove(I)}function R(){c.dispose()}return{getParameters:M,getProgramCacheKey:f,getUniforms:S,acquireProgram:b,releaseProgram:T,releaseShaderCache:z,programs:u,dispose:R}}function kg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,d,p,g,y,M){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:M},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=M),e++,f}function o(h,d,p,g,y,M){let f=a(h,d,p,g,y,M);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,y,M){let f=a(h,d,p,g,y,M);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||Bg),n.length>1&&n.sort(d||lh),s.length>1&&s.sort(d||lh)}function u(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:l}}function Vg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new uh,i.set(n,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new je};break;case"SpotLight":t={position:new j,direction:new j,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function Hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qg(i){let e=new Gg,t=Hg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);let s=new j,r=new ut,a=new ut;function o(l){let u=0,h=0,d=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,g=0,y=0,M=0,f=0,A=0,N=0,S=0,b=0,T=0,z=0;l.sort(Yg);for(let I=0,_=l.length;I<_;I++){let U=l[I],F=U.color,V=U.intensity,W=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=F.r*V,h+=F.g*V,d+=F.b*V;else if(U.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(U.sh.coefficients[H],V);z++}else if(U.isDirectionalLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ne=U.shadow,k=t.get(U);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=U.shadow.matrix,A++}n.directional[p]=H,p++}else if(U.isSpotLight){let H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(F).multiplyScalar(V),H.distance=W,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,n.spot[y]=H;let ne=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,ne.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[y]=ne.matrix,U.castShadow){let k=t.get(U);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,n.spotShadow[y]=k,n.spotShadowMap[y]=X,S++}y++}else if(U.isRectAreaLight){let H=e.get(U);H.color.copy(F).multiplyScalar(V),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=H,M++}else if(U.isPointLight){let H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){let ne=U.shadow,k=t.get(U);k.shadowIntensity=ne.intensity,k.shadowBias=ne.bias,k.shadowNormalBias=ne.normalBias,k.shadowRadius=ne.radius,k.shadowMapSize=ne.mapSize,k.shadowCameraNear=ne.camera.near,k.shadowCameraFar=ne.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=U.shadow.matrix,N++}n.point[g]=H,g++}else if(U.isHemisphereLight){let H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(V),H.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[f]=H,f++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==f||R.numDirectionalShadows!==A||R.numPointShadows!==N||R.numSpotShadows!==S||R.numSpotMaps!==b||R.numLightProbes!==z)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=N,n.pointShadowMap.length=N,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=N,n.spotLightMatrix.length=S+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=z,R.directionalLength=p,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=f,R.numDirectionalShadows=A,R.numPointShadows=N,R.numSpotShadows=S,R.numSpotMaps=b,R.numLightProbes=z,n.version=Wg++)}function c(l,u){let h=0,d=0,p=0,g=0,y=0,M=u.matrixWorldInverse;for(let f=0,A=l.length;f<A;f++){let N=l[f];if(N.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(M),h++}else if(N.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(N.matrixWorld),S.position.applyMatrix4(M),S.direction.setFromMatrixPosition(N.matrixWorld),s.setFromMatrixPosition(N.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(M),p++}else if(N.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(N.matrixWorld),S.position.applyMatrix4(M),a.identity(),r.copy(N.matrixWorld),r.premultiply(M),a.extractRotation(r),S.halfWidth.set(N.width*.5,0,0),S.halfHeight.set(0,N.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(N.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(N.matrixWorld),S.position.applyMatrix4(M),d++}else if(N.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(N.matrixWorld),S.direction.transformDirection(M),y++}}}return{setup:o,setupView:c,state:n}}function hh(i){let e=new Qg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Xg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new hh(i),e.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jg(i,e,t){let n=new Is,s=new Oe,r=new Oe,a=new ht,o=new ya({depthPacking:Tu}),c=new xa,l={},u=t.maxTextureSize,h={[Wn]:Ot,[Ot]:Wn,[Ft]:Ft},d=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:qg,fragmentShader:Zg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Nt(g,d),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nc;let f=this.type;this.render=function(T,z,R){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||T.length===0)return;let I=i.getRenderTarget(),_=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(qn),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=f!==En&&this.type===En,W=f===En&&this.type!==En;for(let X=0,H=T.length;X<H;X++){let ne=T[X],k=ne.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ae=k.getFrameExtents();if(s.multiply(ae),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,k.mapSize.y=r.y)),k.map===null||V===!0||W===!0){let Ne=this.type!==En?{minFilter:ln,magFilter:ln}:{};k.map!==null&&k.map.dispose(),k.map=new Tn(s.x,s.y,Ne),k.map.texture.name=ne.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let ue=k.getViewportCount();for(let Ne=0;Ne<ue;Ne++){let Fe=k.getViewport(Ne);a.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),F.viewport(a),k.updateMatrices(ne,Ne),n=k.getFrustum(),S(z,R,k.camera,ne,this.type)}k.isPointLightShadow!==!0&&this.type===En&&A(k,R),k.needsUpdate=!1}f=this.type,M.needsUpdate=!1,i.setRenderTarget(I,_,U)};function A(T,z){let R=e.update(y);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(z,null,R,d,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(z,null,R,p,y,null)}function N(T,z,R,I){let _=null,U=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)_=U;else if(_=R.isPointLight===!0?c:o,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){let F=_.uuid,V=z.uuid,W=l[F];W===void 0&&(W={},l[F]=W);let X=W[V];X===void 0&&(X=_.clone(),W[V]=X,z.addEventListener("dispose",b)),_=X}if(_.visible=z.visible,_.wireframe=z.wireframe,I===En?_.side=z.shadowSide!==null?z.shadowSide:z.side:_.side=z.shadowSide!==null?z.shadowSide:h[z.side],_.alphaMap=z.alphaMap,_.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,_.map=z.map,_.clipShadows=z.clipShadows,_.clippingPlanes=z.clippingPlanes,_.clipIntersection=z.clipIntersection,_.displacementMap=z.displacementMap,_.displacementScale=z.displacementScale,_.displacementBias=z.displacementBias,_.wireframeLinewidth=z.wireframeLinewidth,_.linewidth=z.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let F=i.properties.get(_);F.light=R}return _}function S(T,z,R,I,_){if(T.visible===!1)return;if(T.layers.test(z.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===En)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let V=e.update(T),W=T.material;if(Array.isArray(W)){let X=V.groups;for(let H=0,ne=X.length;H<ne;H++){let k=X[H],ae=W[k.materialIndex];if(ae&&ae.visible){let ue=N(T,ae,I,_);T.onBeforeShadow(i,T,z,R,V,ue,k),i.renderBufferDirect(R,null,V,ue,T,k),T.onAfterShadow(i,T,z,R,V,ue,k)}}}else if(W.visible){let X=N(T,W,I,_);T.onBeforeShadow(i,T,z,R,V,X,null),i.renderBufferDirect(R,null,V,X,T,null),T.onAfterShadow(i,T,z,R,V,X,null)}}let F=T.children;for(let V=0,W=F.length;V<W;V++)S(F[V],z,R,I,_)}function b(T){T.target.removeEventListener("dispose",b);for(let R in l){let I=l[R],_=T.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}var $g={[za]:Ua,[wa]:ja,[La]:Ra,[Ei]:Ca,[Ua]:za,[ja]:wa,[Ra]:La,[Ca]:Ei};function Kg(i,e){function t(){let E=!1,ee=new ht,se=null,de=new ht(0,0,0,0);return{setMask:function(J){se!==J&&!E&&(i.colorMask(J,J,J,J),se=J)},setLocked:function(J){E=J},setClear:function(J,Q,Me,Ue,nt){nt===!0&&(J*=Ue,Q*=Ue,Me*=Ue),ee.set(J,Q,Me,Ue),de.equals(ee)===!1&&(i.clearColor(J,Q,Me,Ue),de.copy(ee))},reset:function(){E=!1,se=null,de.set(-1,0,0,0)}}}function n(){let E=!1,ee=!1,se=null,de=null,J=null;return{setReversed:function(Q){if(ee!==Q){let Me=e.get("EXT_clip_control");Q?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),ee=Q;let Ue=J;J=null,this.setClear(Ue)}},getReversed:function(){return ee},setTest:function(Q){Q?Z(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Q){se!==Q&&!E&&(i.depthMask(Q),se=Q)},setFunc:function(Q){if(ee&&(Q=$g[Q]),de!==Q){switch(Q){case za:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case Ei:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Q}},setLocked:function(Q){E=Q},setClear:function(Q){J!==Q&&(ee&&(Q=1-Q),i.clearDepth(Q),J=Q)},reset:function(){E=!1,se=null,de=null,J=null,ee=!1}}}function s(){let E=!1,ee=null,se=null,de=null,J=null,Q=null,Me=null,Ue=null,nt=null;return{setTest:function(Ze){E||(Ze?Z(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Ze){ee!==Ze&&!E&&(i.stencilMask(Ze),ee=Ze)},setFunc:function(Ze,Rn,An){(se!==Ze||de!==Rn||J!==An)&&(i.stencilFunc(Ze,Rn,An),se=Ze,de=Rn,J=An)},setOp:function(Ze,Rn,An){(Q!==Ze||Me!==Rn||Ue!==An)&&(i.stencilOp(Ze,Rn,An),Q=Ze,Me=Rn,Ue=An)},setLocked:function(Ze){E=Ze},setClear:function(Ze){nt!==Ze&&(i.clearStencil(Ze),nt=Ze)},reset:function(){E=!1,ee=null,se=null,de=null,J=null,Q=null,Me=null,Ue=null,nt=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,y=!1,M=null,f=null,A=null,N=null,S=null,b=null,T=null,z=new je(0,0,0),R=0,I=!1,_=null,U=null,F=null,V=null,W=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=ne>=1):k.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=ne>=2);let ae=null,ue={},Ne=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),tt=new ht().fromArray(Ne),rt=new ht().fromArray(Fe);function qe(E,ee,se,de){let J=new Uint8Array(4),Q=i.createTexture();i.bindTexture(E,Q),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<se;Me++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(ee+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return Q}let Y={};Y[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(Ei),Te(!1),ge(Ic),Z(i.CULL_FACE),at(qn);function Z(E){u[E]!==!0&&(i.enable(E),u[E]=!0)}function fe(E){u[E]!==!1&&(i.disable(E),u[E]=!1)}function ze(E,ee){return h[E]!==ee?(i.bindFramebuffer(E,ee),h[E]=ee,E===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ee),E===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ie(E,ee){let se=p,de=!1;if(E){se=d.get(ee),se===void 0&&(se=[],d.set(ee,se));let J=E.textures;if(se.length!==J.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Me=J.length;Q<Me;Q++)se[Q]=i.COLOR_ATTACHMENT0+Q;se.length=J.length,de=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,de=!0);de&&i.drawBuffers(se)}function Ge(E){return g!==E?(i.useProgram(E),g=E,!0):!1}let bt={[hi]:i.FUNC_ADD,[eu]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};bt[nu]=i.MIN,bt[iu]=i.MAX;let D={[su]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[aa]:i.ONE_MINUS_SRC_ALPHA,[hu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[Mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function at(E,ee,se,de,J,Q,Me,Ue,nt,Ze){if(E===qn){y===!0&&(fe(i.BLEND),y=!1);return}if(y===!1&&(Z(i.BLEND),y=!0),E!==Kl){if(E!==M||Ze!==I){if((f!==hi||S!==hi)&&(i.blendEquation(i.FUNC_ADD),f=hi,S=hi),Ze)switch(E){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}A=null,N=null,b=null,T=null,z.set(0,0,0),R=0,M=E,I=Ze}return}J=J||ee,Q=Q||se,Me=Me||de,(ee!==f||J!==S)&&(i.blendEquationSeparate(bt[ee],bt[J]),f=ee,S=J),(se!==A||de!==N||Q!==b||Me!==T)&&(i.blendFuncSeparate(D[se],D[de],D[Q],D[Me]),A=se,N=de,b=Q,T=Me),(Ue.equals(z)===!1||nt!==R)&&(i.blendColor(Ue.r,Ue.g,Ue.b,nt),z.copy(Ue),R=nt),M=E,I=!1}function we(E,ee){E.side===Ft?fe(i.CULL_FACE):Z(i.CULL_FACE);let se=E.side===Ot;ee&&(se=!se),Te(se),E.blending===Ti&&E.transparent===!1?at(qn):at(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let de=E.stencilWrite;o.setTest(de),de&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),me(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(E){_!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),_=E)}function ge(E){E!==Zl?(Z(i.CULL_FACE),E!==U&&(E===Ic?i.cullFace(i.BACK):E===Jl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),U=E}function ot(E){E!==F&&(H&&i.lineWidth(E),F=E)}function me(E,ee,se){E?(Z(i.POLYGON_OFFSET_FILL),(V!==ee||W!==se)&&(i.polygonOffset(ee,se),V=ee,W=se)):fe(i.POLYGON_OFFSET_FILL)}function Re(E){E?Z(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function _t(E){E===void 0&&(E=i.TEXTURE0+X-1),ae!==E&&(i.activeTexture(E),ae=E)}function ft(E,ee,se){se===void 0&&(ae===null?se=i.TEXTURE0+X-1:se=ae);let de=ue[se];de===void 0&&(de={type:void 0,texture:void 0},ue[se]=de),(de.type!==E||de.texture!==ee)&&(ae!==se&&(i.activeTexture(se),ae=se),i.bindTexture(E,ee||Y[E]),de.type=E,de.texture=ee)}function v(){let E=ue[ae];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function m(){try{i.compressedTexImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function G(){try{i.texSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function q(){try{i.texSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function _e(){try{i.compressedTexSubImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ie(){try{i.texStorage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ye(){try{i.texStorage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function xe(){try{i.texImage2D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function K(){try{i.texImage3D(...arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function le(E){tt.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),tt.copy(E))}function De(E){rt.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),rt.copy(E))}function Se(E,ee){let se=l.get(ee);se===void 0&&(se=new WeakMap,l.set(ee,se));let de=se.get(E);de===void 0&&(de=i.getUniformBlockIndex(ee,E.name),se.set(E,de))}function oe(E,ee){let de=l.get(ee).get(E);c.get(ee)!==de&&(i.uniformBlockBinding(ee,de,E.__bindingPointIndex),c.set(ee,de))}function Ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,ue={},h={},d=new WeakMap,p=[],g=null,y=!1,M=null,f=null,A=null,N=null,S=null,b=null,T=null,z=new je(0,0,0),R=0,I=!1,_=null,U=null,F=null,V=null,W=null,tt.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:fe,bindFramebuffer:ze,drawBuffers:Ie,useProgram:Ge,setBlending:at,setMaterial:we,setFlipSided:Te,setCullFace:ge,setLineWidth:ot,setPolygonOffset:me,setScissorTest:Re,activeTexture:_t,bindTexture:ft,unbindTexture:v,compressedTexImage2D:m,compressedTexImage3D:C,texImage2D:xe,texImage3D:K,updateUBOMapping:Se,uniformBlockBinding:oe,texStorage2D:ie,texStorage3D:ye,texSubImage2D:G,texSubImage3D:q,compressedTexSubImage2D:B,compressedTexSubImage3D:_e,scissor:le,viewport:De,reset:Ce}}function em(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,m){return p?new OffscreenCanvas(v,m):ps("canvas")}function y(v,m,C){let G=1,q=ft(v);if((q.width>C||q.height>C)&&(G=C/Math.max(q.width,q.height)),G<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let B=Math.floor(G*q.width),_e=Math.floor(G*q.height);h===void 0&&(h=g(B,_e));let ie=m?g(B,_e):h;return ie.width=B,ie.height=_e,ie.getContext("2d").drawImage(v,0,0,B,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+B+"x"+_e+")."),ie}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),v;return v}function M(v){return v.generateMipmaps}function f(v){i.generateMipmap(v)}function A(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function N(v,m,C,G,q=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let B=m;if(m===i.RED&&(C===i.FLOAT&&(B=i.R32F),C===i.HALF_FLOAT&&(B=i.R16F),C===i.UNSIGNED_BYTE&&(B=i.R8)),m===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.R8UI),C===i.UNSIGNED_SHORT&&(B=i.R16UI),C===i.UNSIGNED_INT&&(B=i.R32UI),C===i.BYTE&&(B=i.R8I),C===i.SHORT&&(B=i.R16I),C===i.INT&&(B=i.R32I)),m===i.RG&&(C===i.FLOAT&&(B=i.RG32F),C===i.HALF_FLOAT&&(B=i.RG16F),C===i.UNSIGNED_BYTE&&(B=i.RG8)),m===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RG8UI),C===i.UNSIGNED_SHORT&&(B=i.RG16UI),C===i.UNSIGNED_INT&&(B=i.RG32UI),C===i.BYTE&&(B=i.RG8I),C===i.SHORT&&(B=i.RG16I),C===i.INT&&(B=i.RG32I)),m===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RGB8UI),C===i.UNSIGNED_SHORT&&(B=i.RGB16UI),C===i.UNSIGNED_INT&&(B=i.RGB32UI),C===i.BYTE&&(B=i.RGB8I),C===i.SHORT&&(B=i.RGB16I),C===i.INT&&(B=i.RGB32I)),m===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),C===i.UNSIGNED_INT&&(B=i.RGBA32UI),C===i.BYTE&&(B=i.RGBA8I),C===i.SHORT&&(B=i.RGBA16I),C===i.INT&&(B=i.RGBA32I)),m===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),m===i.RGBA){let _e=q?qs:Ye.getTransfer(G);C===i.FLOAT&&(B=i.RGBA32F),C===i.HALF_FLOAT&&(B=i.RGBA16F),C===i.UNSIGNED_BYTE&&(B=_e===Je?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function S(v,m){let C;return v?m===null||m===gi||m===bs?C=i.DEPTH24_STENCIL8:m===zn?C=i.DEPTH32F_STENCIL8:m===vs&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===gi||m===bs?C=i.DEPTH_COMPONENT24:m===zn?C=i.DEPTH_COMPONENT32F:m===vs&&(C=i.DEPTH_COMPONENT16),C}function b(v,m){return M(v)===!0||v.isFramebufferTexture&&v.minFilter!==ln&&v.minFilter!==mn?Math.log2(Math.max(m.width,m.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?m.mipmaps.length:1}function T(v){let m=v.target;m.removeEventListener("dispose",T),R(m),m.isVideoTexture&&u.delete(m)}function z(v){let m=v.target;m.removeEventListener("dispose",z),_(m)}function R(v){let m=n.get(v);if(m.__webglInit===void 0)return;let C=v.source,G=d.get(C);if(G){let q=G[m.__cacheKey];q.usedTimes--,q.usedTimes===0&&I(v),Object.keys(G).length===0&&d.delete(C)}n.remove(v)}function I(v){let m=n.get(v);i.deleteTexture(m.__webglTexture);let C=v.source,G=d.get(C);delete G[m.__cacheKey],a.memory.textures--}function _(v){let m=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(m.__webglFramebuffer[G]))for(let q=0;q<m.__webglFramebuffer[G].length;q++)i.deleteFramebuffer(m.__webglFramebuffer[G][q]);else i.deleteFramebuffer(m.__webglFramebuffer[G]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[G])}else{if(Array.isArray(m.__webglFramebuffer))for(let G=0;G<m.__webglFramebuffer.length;G++)i.deleteFramebuffer(m.__webglFramebuffer[G]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let G=0;G<m.__webglColorRenderbuffer.length;G++)m.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[G]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let C=v.textures;for(let G=0,q=C.length;G<q;G++){let B=n.get(C[G]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),a.memory.textures--),n.remove(C[G])}n.remove(v)}let U=0;function F(){U=0}function V(){let v=U;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),U+=1,v}function W(v){let m=[];return m.push(v.wrapS),m.push(v.wrapT),m.push(v.wrapR||0),m.push(v.magFilter),m.push(v.minFilter),m.push(v.anisotropy),m.push(v.internalFormat),m.push(v.format),m.push(v.type),m.push(v.generateMipmaps),m.push(v.premultiplyAlpha),m.push(v.flipY),m.push(v.unpackAlignment),m.push(v.colorSpace),m.join()}function X(v,m){let C=n.get(v);if(v.isVideoTexture&&Re(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&C.__version!==v.version){let G=v.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(C,v,m);return}}else v.isExternalTexture&&(C.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+m)}function H(v,m){let C=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&C.__version!==v.version){Y(C,v,m);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+m)}function ne(v,m){let C=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&C.__version!==v.version){Y(C,v,m);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+m)}function k(v,m){let C=n.get(v);if(v.version>0&&C.__version!==v.version){Z(C,v,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+m)}let ae={[oa]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},ue={[ln]:i.NEAREST,[bu]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ka]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Ne={[zu]:i.NEVER,[Ru]:i.ALWAYS,[Uu]:i.LESS,[Pc]:i.LEQUAL,[wu]:i.EQUAL,[ju]:i.GEQUAL,[Lu]:i.GREATER,[Cu]:i.NOTEQUAL};function Fe(v,m){if(m.type===zn&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===mn||m.magFilter===ka||m.magFilter===mr||m.magFilter===Mi||m.minFilter===mn||m.minFilter===ka||m.minFilter===mr||m.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,ae[m.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,ae[m.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,ae[m.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,ue[m.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,ue[m.minFilter]),m.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Ne[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===ln||m.minFilter!==mr&&m.minFilter!==Mi||m.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function tt(v,m){let C=!1;v.__webglInit===void 0&&(v.__webglInit=!0,m.addEventListener("dispose",T));let G=m.source,q=d.get(G);q===void 0&&(q={},d.set(G,q));let B=W(m);if(B!==v.__cacheKey){q[B]===void 0&&(q[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,C=!0),q[B].usedTimes++;let _e=q[v.__cacheKey];_e!==void 0&&(q[v.__cacheKey].usedTimes--,_e.usedTimes===0&&I(m)),v.__cacheKey=B,v.__webglTexture=q[B].texture}return C}function rt(v,m,C){return Math.floor(Math.floor(v/C)/m)}function qe(v,m,C,G){let B=v.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,m.width,m.height,C,G,m.data);else{B.sort((K,le)=>K.start-le.start);let _e=0;for(let K=1;K<B.length;K++){let le=B[_e],De=B[K],Se=le.start+le.count,oe=rt(De.start,m.width,4),Ce=rt(le.start,m.width,4);De.start<=Se+1&&oe===Ce&&rt(De.start+De.count-1,m.width,4)===oe?le.count=Math.max(le.count,De.start+De.count-le.start):(++_e,B[_e]=De)}B.length=_e+1;let ie=i.getParameter(i.UNPACK_ROW_LENGTH),ye=i.getParameter(i.UNPACK_SKIP_PIXELS),xe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,m.width);for(let K=0,le=B.length;K<le;K++){let De=B[K],Se=Math.floor(De.start/4),oe=Math.ceil(De.count/4),Ce=Se%m.width,E=Math.floor(Se/m.width),ee=oe,se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,E),t.texSubImage2D(i.TEXTURE_2D,0,Ce,E,ee,se,C,G,m.data)}v.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ie),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),i.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Y(v,m,C){let G=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(G=i.TEXTURE_3D);let q=tt(v,m),B=m.source;t.bindTexture(G,v.__webglTexture,i.TEXTURE0+C);let _e=n.get(B);if(B.version!==_e.__version||q===!0){t.activeTexture(i.TEXTURE0+C);let ie=Ye.getPrimaries(Ye.workingColorSpace),ye=m.colorSpace===Jn?null:Ye.getPrimaries(m.colorSpace),xe=m.colorSpace===Jn||ie===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let K=y(m.image,!1,s.maxTextureSize);K=_t(m,K);let le=r.convert(m.format,m.colorSpace),De=r.convert(m.type),Se=N(m.internalFormat,le,De,m.colorSpace,m.isVideoTexture);Fe(G,m);let oe,Ce=m.mipmaps,E=m.isVideoTexture!==!0,ee=_e.__version===void 0||q===!0,se=B.dataReady,de=b(m,K);if(m.isDepthTexture)Se=S(m.format===Ds,m.type),ee&&(E?t.texStorage2D(i.TEXTURE_2D,1,Se,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,Se,K.width,K.height,0,le,De,null));else if(m.isDataTexture)if(Ce.length>0){E&&ee&&t.texStorage2D(i.TEXTURE_2D,de,Se,Ce[0].width,Ce[0].height);for(let J=0,Q=Ce.length;J<Q;J++)oe=Ce[J],E?se&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,De,oe.data):t.texImage2D(i.TEXTURE_2D,J,Se,oe.width,oe.height,0,le,De,oe.data);m.generateMipmaps=!1}else E?(ee&&t.texStorage2D(i.TEXTURE_2D,de,Se,K.width,K.height),se&&qe(m,K,le,De)):t.texImage2D(i.TEXTURE_2D,0,Se,K.width,K.height,0,le,De,K.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){E&&ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Se,Ce[0].width,Ce[0].height,K.depth);for(let J=0,Q=Ce.length;J<Q;J++)if(oe=Ce[J],m.format!==un)if(le!==null)if(E){if(se)if(m.layerUpdates.size>0){let Me=Gc(oe.width,oe.height,m.format,m.type);for(let Ue of m.layerUpdates){let nt=oe.data.subarray(Ue*Me/oe.data.BYTES_PER_ELEMENT,(Ue+1)*Me/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ue,oe.width,oe.height,1,le,nt)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,K.depth,le,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Se,oe.width,oe.height,K.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,oe.width,oe.height,K.depth,le,De,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,Se,oe.width,oe.height,K.depth,0,le,De,oe.data)}else{E&&ee&&t.texStorage2D(i.TEXTURE_2D,de,Se,Ce[0].width,Ce[0].height);for(let J=0,Q=Ce.length;J<Q;J++)oe=Ce[J],m.format!==un?le!==null?E?se&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,J,Se,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?se&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,oe.width,oe.height,le,De,oe.data):t.texImage2D(i.TEXTURE_2D,J,Se,oe.width,oe.height,0,le,De,oe.data)}else if(m.isDataArrayTexture)if(E){if(ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,Se,K.width,K.height,K.depth),se)if(m.layerUpdates.size>0){let J=Gc(K.width,K.height,m.format,m.type);for(let Q of m.layerUpdates){let Me=K.data.subarray(Q*J/K.data.BYTES_PER_ELEMENT,(Q+1)*J/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,K.width,K.height,1,le,De,Me)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,le,De,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,K.width,K.height,K.depth,0,le,De,K.data);else if(m.isData3DTexture)E?(ee&&t.texStorage3D(i.TEXTURE_3D,de,Se,K.width,K.height,K.depth),se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,le,De,K.data)):t.texImage3D(i.TEXTURE_3D,0,Se,K.width,K.height,K.depth,0,le,De,K.data);else if(m.isFramebufferTexture){if(ee)if(E)t.texStorage2D(i.TEXTURE_2D,de,Se,K.width,K.height);else{let J=K.width,Q=K.height;for(let Me=0;Me<de;Me++)t.texImage2D(i.TEXTURE_2D,Me,Se,J,Q,0,le,De,null),J>>=1,Q>>=1}}else if(Ce.length>0){if(E&&ee){let J=ft(Ce[0]);t.texStorage2D(i.TEXTURE_2D,de,Se,J.width,J.height)}for(let J=0,Q=Ce.length;J<Q;J++)oe=Ce[J],E?se&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,le,De,oe):t.texImage2D(i.TEXTURE_2D,J,Se,le,De,oe);m.generateMipmaps=!1}else if(E){if(ee){let J=ft(K);t.texStorage2D(i.TEXTURE_2D,de,Se,J.width,J.height)}se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,De,K)}else t.texImage2D(i.TEXTURE_2D,0,Se,le,De,K);M(m)&&f(G),_e.__version=B.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function Z(v,m,C){if(m.image.length!==6)return;let G=tt(v,m),q=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+C);let B=n.get(q);if(q.version!==B.__version||G===!0){t.activeTexture(i.TEXTURE0+C);let _e=Ye.getPrimaries(Ye.workingColorSpace),ie=m.colorSpace===Jn?null:Ye.getPrimaries(m.colorSpace),ye=m.colorSpace===Jn||_e===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let xe=m.isCompressedTexture||m.image[0].isCompressedTexture,K=m.image[0]&&m.image[0].isDataTexture,le=[];for(let Q=0;Q<6;Q++)!xe&&!K?le[Q]=y(m.image[Q],!0,s.maxCubemapSize):le[Q]=K?m.image[Q].image:m.image[Q],le[Q]=_t(m,le[Q]);let De=le[0],Se=r.convert(m.format,m.colorSpace),oe=r.convert(m.type),Ce=N(m.internalFormat,Se,oe,m.colorSpace),E=m.isVideoTexture!==!0,ee=B.__version===void 0||G===!0,se=q.dataReady,de=b(m,De);Fe(i.TEXTURE_CUBE_MAP,m);let J;if(xe){E&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ce,De.width,De.height);for(let Q=0;Q<6;Q++){J=le[Q].mipmaps;for(let Me=0;Me<J.length;Me++){let Ue=J[Me];m.format!==un?Se!==null?E?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,Ue.width,Ue.height,Se,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ce,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):E?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,0,0,Ue.width,Ue.height,Se,oe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me,Ce,Ue.width,Ue.height,0,Se,oe,Ue.data)}}}else{if(J=m.mipmaps,E&&ee){J.length>0&&de++;let Q=ft(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ce,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(K){E?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,le[Q].width,le[Q].height,Se,oe,le[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ce,le[Q].width,le[Q].height,0,Se,oe,le[Q].data);for(let Me=0;Me<J.length;Me++){let nt=J[Me].image[Q].image;E?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,nt.width,nt.height,Se,oe,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ce,nt.width,nt.height,0,Se,oe,nt.data)}}else{E?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Se,oe,le[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ce,Se,oe,le[Q]);for(let Me=0;Me<J.length;Me++){let Ue=J[Me];E?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,0,0,Se,oe,Ue.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Me+1,Ce,Se,oe,Ue.image[Q])}}}M(m)&&f(i.TEXTURE_CUBE_MAP),B.__version=q.version,m.onUpdate&&m.onUpdate(m)}v.__version=m.version}function fe(v,m,C,G,q,B){let _e=r.convert(C.format,C.colorSpace),ie=r.convert(C.type),ye=N(C.internalFormat,_e,ie,C.colorSpace),xe=n.get(m),K=n.get(C);if(K.__renderTarget=m,!xe.__hasExternalTextures){let le=Math.max(1,m.width>>B),De=Math.max(1,m.height>>B);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,B,ye,le,De,m.depth,0,_e,ie,null):t.texImage2D(q,B,ye,le,De,0,_e,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),me(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,q,K.__webglTexture,0,ot(m)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,q,K.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(v,m,C){if(i.bindRenderbuffer(i.RENDERBUFFER,v),m.depthBuffer){let G=m.depthTexture,q=G&&G.isDepthTexture?G.type:null,B=S(m.stencilBuffer,q),_e=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=ot(m);me(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,B,m.width,m.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,B,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,B,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,v)}else{let G=m.textures;for(let q=0;q<G.length;q++){let B=G[q],_e=r.convert(B.format,B.colorSpace),ie=r.convert(B.type),ye=N(B.internalFormat,_e,ie,B.colorSpace),xe=ot(m);C&&me(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ye,m.width,m.height):me(m)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ye,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,ye,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(v,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(m.depthTexture);G.__renderTarget=m,(!G.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),X(m.depthTexture,0);let q=G.__webglTexture,B=ot(m);if(m.depthTexture.format===fs)me(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(m.depthTexture.format===Ds)me(m)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function Ge(v){let m=n.get(v),C=v.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==v.depthTexture){let G=v.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),G){let q=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,G.removeEventListener("dispose",q)};G.addEventListener("dispose",q),m.__depthDisposeCallback=q}m.__boundDepthTexture=G}if(v.depthTexture&&!m.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let G=v.texture.mipmaps;G&&G.length>0?Ie(m.__webglFramebuffer[0],v):Ie(m.__webglFramebuffer,v)}else if(C){m.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[G]),m.__webglDepthbuffer[G]===void 0)m.__webglDepthbuffer[G]=i.createRenderbuffer(),ze(m.__webglDepthbuffer[G],v,!1);else{let q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=m.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,B)}}else{let G=v.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),ze(m.__webglDepthbuffer,v,!1);else{let q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(v,m,C){let G=n.get(v);m!==void 0&&fe(G.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Ge(v)}function D(v){let m=v.texture,C=n.get(v),G=n.get(m);v.addEventListener("dispose",z);let q=v.textures,B=v.isWebGLCubeRenderTarget===!0,_e=q.length>1;if(_e||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=m.version,a.memory.textures++),B){C.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(m.mipmaps&&m.mipmaps.length>0){C.__webglFramebuffer[ie]=[];for(let ye=0;ye<m.mipmaps.length;ye++)C.__webglFramebuffer[ie][ye]=i.createFramebuffer()}else C.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){C.__webglFramebuffer=[];for(let ie=0;ie<m.mipmaps.length;ie++)C.__webglFramebuffer[ie]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ie=0,ye=q.length;ie<ye;ie++){let xe=n.get(q[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&me(v)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let ie=0;ie<q.length;ie++){let ye=q[ie];C.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[ie]);let xe=r.convert(ye.format,ye.colorSpace),K=r.convert(ye.type),le=N(ye.internalFormat,xe,K,ye.colorSpace,v.isXRRenderTarget===!0),De=ot(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,le,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,C.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),ze(C.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,m);for(let ie=0;ie<6;ie++)if(m.mipmaps&&m.mipmaps.length>0)for(let ye=0;ye<m.mipmaps.length;ye++)fe(C.__webglFramebuffer[ie][ye],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ye);else fe(C.__webglFramebuffer[ie],v,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(m)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ie=0,ye=q.length;ie<ye;ie++){let xe=q[ie],K=n.get(xe),le=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(le=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,K.__webglTexture),Fe(le,xe),fe(C.__webglFramebuffer,v,xe,i.COLOR_ATTACHMENT0+ie,le,0),M(xe)&&f(le)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ie=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,G.__webglTexture),Fe(ie,m),m.mipmaps&&m.mipmaps.length>0)for(let ye=0;ye<m.mipmaps.length;ye++)fe(C.__webglFramebuffer[ye],v,m,i.COLOR_ATTACHMENT0,ie,ye);else fe(C.__webglFramebuffer,v,m,i.COLOR_ATTACHMENT0,ie,0);M(m)&&f(ie),t.unbindTexture()}v.depthBuffer&&Ge(v)}function at(v){let m=v.textures;for(let C=0,G=m.length;C<G;C++){let q=m[C];if(M(q)){let B=A(v),_e=n.get(q).__webglTexture;t.bindTexture(B,_e),f(B),t.unbindTexture()}}}let we=[],Te=[];function ge(v){if(v.samples>0){if(me(v)===!1){let m=v.textures,C=v.width,G=v.height,q=i.COLOR_BUFFER_BIT,B=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(v),ie=m.length>1;if(ie)for(let xe=0;xe<m.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ye=v.texture.mipmaps;ye&&ye.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<m.length;xe++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let K=n.get(m[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,C,G,0,0,C,G,q,i.NEAREST),c===!0&&(we.length=0,Te.length=0,we.push(i.COLOR_ATTACHMENT0+xe),v.depthBuffer&&v.resolveDepthBuffer===!1&&(we.push(B),Te.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<m.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let K=n.get(m[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,K,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let m=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function ot(v){return Math.min(s.maxSamples,v.samples)}function me(v){let m=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Re(v){let m=a.render.frame;u.get(v)!==m&&(u.set(v,m),v.update())}function _t(v,m){let C=v.colorSpace,G=v.format,q=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||C!==zi&&C!==Jn&&(Ye.getTransfer(C)===Je?(G!==un||q!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),m}function ft(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=ne,this.setTextureCube=k,this.rebindTextures=bt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=me}function tm(i,e){function t(n,s=Jn){let r,a=Ye.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===As)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Lc)return i.RGB;if(n===un)return i.RGBA;if(n===fs)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===yr||n===xr||n===Sr||n===_r)if(a===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===Xa||n===qa||n===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===$a||n===Ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===$a)return a===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===uo||n===ho||n===fo||n===po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===eo)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ro)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return a===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===go||n===mo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return a===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===xo||n===So||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,im=`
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

}`,nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new or(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:nm,fragmentShader:im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},il=class extends Yn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",M=new nl,f={},A=t.getContextAttributes(),N=null,S=null,b=[],T=[],z=new Oe,R=null,I=new Yt;I.viewport=new ht;let _=new Yt;_.viewport=new ht;let U=[I,_],F=new Ea,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Ss,b[Y]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Ss,b[Y]=Z),Z.getGripSpace()},this.getHand=function(Y){let Z=b[Y];return Z===void 0&&(Z=new Ss,b[Y]=Z),Z.getHandSpace()};function X(Y){let Z=T.indexOf(Y.inputSource);if(Z===-1)return;let fe=b[Z];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,l||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<b.length;Y++){let Z=T[Y];Z!==null&&(T[Y]=null,b[Y].disconnect(Z))}V=null,W=null,M.reset();for(let Y in f)delete f[Y];e.setRenderTarget(N),p=null,d=null,h=null,s=null,S=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),A.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(z),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ze=null,Ie=null;A.depth&&(Ie=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=A.stencil?Ds:fs,ze=A.stencil?bs:gi);let Ge={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Tn(d.textureWidth,d.textureHeight,{format:un,type:xn,depthTexture:new ar(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Tn(p.framebufferWidth,p.framebufferHeight,{format:un,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ne(Y){for(let Z=0;Z<Y.removed.length;Z++){let fe=Y.removed[Z],ze=T.indexOf(fe);ze>=0&&(T[ze]=null,b[ze].disconnect(fe))}for(let Z=0;Z<Y.added.length;Z++){let fe=Y.added[Z],ze=T.indexOf(fe);if(ze===-1){for(let Ge=0;Ge<b.length;Ge++)if(Ge>=T.length){T.push(fe),ze=Ge;break}else if(T[Ge]===null){T[Ge]=fe,ze=Ge;break}if(ze===-1)break}let Ie=b[ze];Ie&&Ie.connect(fe)}}let k=new j,ae=new j;function ue(Y,Z,fe){k.setFromMatrixPosition(Z.matrixWorld),ae.setFromMatrixPosition(fe.matrixWorld);let ze=k.distanceTo(ae),Ie=Z.projectionMatrix.elements,Ge=fe.projectionMatrix.elements,bt=Ie[14]/(Ie[10]-1),D=Ie[14]/(Ie[10]+1),at=(Ie[9]+1)/Ie[5],we=(Ie[9]-1)/Ie[5],Te=(Ie[8]-1)/Ie[0],ge=(Ge[8]+1)/Ge[0],ot=bt*Te,me=bt*ge,Re=ze/(-Te+ge),_t=Re*-Te;if(Z.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(Re),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ie[10]===-1)Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ft=bt+Re,v=D+Re,m=ot-_t,C=me+(ze-_t),G=at*D/v*ft,q=we*D/v*ft;Y.projectionMatrix.makePerspective(m,C,G,q,ft,v),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ne(Y,Z){Z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Z=Y.near,fe=Y.far;M.texture!==null&&(M.depthNear>0&&(Z=M.depthNear),M.depthFar>0&&(fe=M.depthFar)),F.near=_.near=I.near=Z,F.far=_.far=I.far=fe,(V!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,W=F.far),F.layers.mask=Y.layers.mask|6,I.layers.mask=F.layers.mask&3,_.layers.mask=F.layers.mask&5;let ze=Y.parent,Ie=F.cameras;Ne(F,ze);for(let Ge=0;Ge<Ie.length;Ge++)Ne(Ie[Ge],ze);Ie.length===2?ue(F,I,_):F.projectionMatrix.copy(I.projectionMatrix),Fe(Y,F,ze)};function Fe(Y,Z,fe){fe===null?Y.matrix.copy(Z.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Z.projectionMatrix),Y.projectionMatrixInverse.copy(Z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ha*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(F)},this.getCameraTexture=function(Y){return f[Y]};let tt=null;function rt(Y,Z){if(u=Z.getViewerPose(l||a),g=Z,u!==null){let fe=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ze=!1;fe.length!==F.cameras.length&&(F.cameras.length=0,ze=!0);for(let D=0;D<fe.length;D++){let at=fe[D],we=null;if(p!==null)we=p.getViewport(at);else{let ge=h.getViewSubImage(d,at);we=ge.viewport,D===0&&(e.setRenderTargetTextures(S,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(S))}let Te=U[D];Te===void 0&&(Te=new Yt,Te.layers.enable(D),Te.viewport=new ht,U[D]=Te),Te.matrix.fromArray(at.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(at.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(we.x,we.y,we.width,we.height),D===0&&(F.matrix.copy(Te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ze===!0&&F.cameras.push(Te)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let D=h.getDepthInformation(fe[0]);D&&D.isValid&&D.texture&&M.init(D,s.renderState)}if(Ie&&Ie.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<fe.length;D++){let at=fe[D].camera;if(at){let we=f[at];we||(we=new or,f[at]=we);let Te=h.getCameraImage(at);we.sourceTexture=Te}}}}for(let fe=0;fe<b.length;fe++){let ze=T[fe],Ie=b[fe];ze!==null&&Ie!==void 0&&Ie.update(ze,Z,l||a)}tt&&tt(Y,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let qe=new dh;qe.setAnimationLoop(rt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},Fi=new yn,sm=new ut;function rm(i,e){function t(M,f){M.matrixAutoUpdate===!0&&M.updateMatrix(),f.value.copy(M.matrix)}function n(M,f){f.color.getRGB(M.fogColor.value,kc(i)),f.isFog?(M.fogNear.value=f.near,M.fogFar.value=f.far):f.isFogExp2&&(M.fogDensity.value=f.density)}function s(M,f,A,N,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(M,f):f.isMeshToonMaterial?(r(M,f),h(M,f)):f.isMeshPhongMaterial?(r(M,f),u(M,f)):f.isMeshStandardMaterial?(r(M,f),d(M,f),f.isMeshPhysicalMaterial&&p(M,f,S)):f.isMeshMatcapMaterial?(r(M,f),g(M,f)):f.isMeshDepthMaterial?r(M,f):f.isMeshDistanceMaterial?(r(M,f),y(M,f)):f.isMeshNormalMaterial?r(M,f):f.isLineBasicMaterial?(a(M,f),f.isLineDashedMaterial&&o(M,f)):f.isPointsMaterial?c(M,f,A,N):f.isSpriteMaterial?l(M,f):f.isShadowMaterial?(M.color.value.copy(f.color),M.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(M,f){M.opacity.value=f.opacity,f.color&&M.diffuse.value.copy(f.color),f.emissive&&M.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(M.map.value=f.map,t(f.map,M.mapTransform)),f.alphaMap&&(M.alphaMap.value=f.alphaMap,t(f.alphaMap,M.alphaMapTransform)),f.bumpMap&&(M.bumpMap.value=f.bumpMap,t(f.bumpMap,M.bumpMapTransform),M.bumpScale.value=f.bumpScale,f.side===Ot&&(M.bumpScale.value*=-1)),f.normalMap&&(M.normalMap.value=f.normalMap,t(f.normalMap,M.normalMapTransform),M.normalScale.value.copy(f.normalScale),f.side===Ot&&M.normalScale.value.negate()),f.displacementMap&&(M.displacementMap.value=f.displacementMap,t(f.displacementMap,M.displacementMapTransform),M.displacementScale.value=f.displacementScale,M.displacementBias.value=f.displacementBias),f.emissiveMap&&(M.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,M.emissiveMapTransform)),f.specularMap&&(M.specularMap.value=f.specularMap,t(f.specularMap,M.specularMapTransform)),f.alphaTest>0&&(M.alphaTest.value=f.alphaTest);let A=e.get(f),N=A.envMap,S=A.envMapRotation;N&&(M.envMap.value=N,Fi.copy(S),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),M.envMapRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Fi)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=f.reflectivity,M.ior.value=f.ior,M.refractionRatio.value=f.refractionRatio),f.lightMap&&(M.lightMap.value=f.lightMap,M.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,M.lightMapTransform)),f.aoMap&&(M.aoMap.value=f.aoMap,M.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,M.aoMapTransform))}function a(M,f){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity,f.map&&(M.map.value=f.map,t(f.map,M.mapTransform))}function o(M,f){M.dashSize.value=f.dashSize,M.totalSize.value=f.dashSize+f.gapSize,M.scale.value=f.scale}function c(M,f,A,N){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity,M.size.value=f.size*A,M.scale.value=N*.5,f.map&&(M.map.value=f.map,t(f.map,M.uvTransform)),f.alphaMap&&(M.alphaMap.value=f.alphaMap,t(f.alphaMap,M.alphaMapTransform)),f.alphaTest>0&&(M.alphaTest.value=f.alphaTest)}function l(M,f){M.diffuse.value.copy(f.color),M.opacity.value=f.opacity,M.rotation.value=f.rotation,f.map&&(M.map.value=f.map,t(f.map,M.mapTransform)),f.alphaMap&&(M.alphaMap.value=f.alphaMap,t(f.alphaMap,M.alphaMapTransform)),f.alphaTest>0&&(M.alphaTest.value=f.alphaTest)}function u(M,f){M.specular.value.copy(f.specular),M.shininess.value=Math.max(f.shininess,1e-4)}function h(M,f){f.gradientMap&&(M.gradientMap.value=f.gradientMap)}function d(M,f){M.metalness.value=f.metalness,f.metalnessMap&&(M.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,M.metalnessMapTransform)),M.roughness.value=f.roughness,f.roughnessMap&&(M.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,M.roughnessMapTransform)),f.envMap&&(M.envMapIntensity.value=f.envMapIntensity)}function p(M,f,A){M.ior.value=f.ior,f.sheen>0&&(M.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),M.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(M.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,M.sheenColorMapTransform)),f.sheenRoughnessMap&&(M.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,M.sheenRoughnessMapTransform))),f.clearcoat>0&&(M.clearcoat.value=f.clearcoat,M.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(M.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,M.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(M.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&M.clearcoatNormalScale.value.negate())),f.dispersion>0&&(M.dispersion.value=f.dispersion),f.iridescence>0&&(M.iridescence.value=f.iridescence,M.iridescenceIOR.value=f.iridescenceIOR,M.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(M.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,M.iridescenceMapTransform)),f.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),f.transmission>0&&(M.transmission.value=f.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(M.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,M.transmissionMapTransform)),M.thickness.value=f.thickness,f.thicknessMap&&(M.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=f.attenuationDistance,M.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(M.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(M.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=f.specularIntensity,M.specularColor.value.copy(f.specularColor),f.specularColorMap&&(M.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,M.specularColorMapTransform)),f.specularIntensityMap&&(M.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,M.specularIntensityMapTransform))}function g(M,f){f.matcap&&(M.matcap.value=f.matcap)}function y(M,f){let A=e.get(f).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function am(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,N){let S=N.program;n.uniformBlockBinding(A,S)}function l(A,N){let S=s[A.id];S===void 0&&(g(A),S=u(A),s[A.id]=S,A.addEventListener("dispose",M));let b=N.program;n.updateUBOMapping(A,b);let T=e.render.frame;r[A.id]!==T&&(d(A),r[A.id]=T)}function u(A){let N=h();A.__bindingPointIndex=N;let S=i.createBuffer(),b=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,N,S),S}function h(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let N=s[A.id],S=A.uniforms,b=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let T=0,z=S.length;T<z;T++){let R=Array.isArray(S[T])?S[T]:[S[T]];for(let I=0,_=R.length;I<_;I++){let U=R[I];if(p(U,T,I,b)===!0){let F=U.__offset,V=Array.isArray(U.value)?U.value:[U.value],W=0;for(let X=0;X<V.length;X++){let H=V[X],ne=y(H);typeof H=="number"||typeof H=="boolean"?(U.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,F+W,U.__data)):H.isMatrix3?(U.__data[0]=H.elements[0],U.__data[1]=H.elements[1],U.__data[2]=H.elements[2],U.__data[3]=0,U.__data[4]=H.elements[3],U.__data[5]=H.elements[4],U.__data[6]=H.elements[5],U.__data[7]=0,U.__data[8]=H.elements[6],U.__data[9]=H.elements[7],U.__data[10]=H.elements[8],U.__data[11]=0):(H.toArray(U.__data,W),W+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,N,S,b){let T=A.value,z=N+"_"+S;if(b[z]===void 0)return typeof T=="number"||typeof T=="boolean"?b[z]=T:b[z]=T.clone(),!0;{let R=b[z];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[z]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(A){let N=A.uniforms,S=0,b=16;for(let z=0,R=N.length;z<R;z++){let I=Array.isArray(N[z])?N[z]:[N[z]];for(let _=0,U=I.length;_<U;_++){let F=I[_],V=Array.isArray(F.value)?F.value:[F.value];for(let W=0,X=V.length;W<X;W++){let H=V[W],ne=y(H),k=S%b,ae=k%ne.boundary,ue=k+ae;S+=ae,ue!==0&&b-ue<ne.storage&&(S+=b-ue),F.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=S,S+=ne.storage}}}let T=S%b;return T>0&&(S+=b-T),A.__size=S,A.__cache={},this}function y(A){let N={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(N.boundary=4,N.storage=4):A.isVector2?(N.boundary=8,N.storage=8):A.isVector3||A.isColor?(N.boundary=16,N.storage=12):A.isVector4?(N.boundary=16,N.storage=16):A.isMatrix3?(N.boundary=48,N.storage=48):A.isMatrix4?(N.boundary=64,N.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),N}function M(A){let N=A.target;N.removeEventListener("dispose",M);let S=a.indexOf(N.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function f(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var bo=class{constructor(e={}){let{canvas:t=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),M=null,f=null,A=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,b=!1;this._outputColorSpace=nn;let T=0,z=0,R=null,I=-1,_=null,U=new ht,F=new ht,V=null,W=new je(0),X=0,H=t.width,ne=t.height,k=1,ae=null,ue=null,Ne=new ht(0,0,H,ne),Fe=new ht(0,0,H,ne),tt=!1,rt=new Is,qe=!1,Y=!1,Z=new ut,fe=new j,ze=new ht,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function bt(){return R===null?k:1}let D=n;function at(x,w){return t.getContext(x,w)}try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",J,!1),D===null){let w="webgl2";if(D=at(w,x),D===null)throw at(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let we,Te,ge,ot,me,Re,_t,ft,v,m,C,G,q,B,_e,ie,ye,xe,K,le,De,Se,oe,Ce;function E(){we=new vM(D),we.init(),Se=new tm(D,we),Te=new mM(D,we,e,Se),ge=new Kg(D,we),Te.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),ot=new DM(D),me=new kg,Re=new em(D,we,ge,me,Te,Se,ot),_t=new xM(S),ft=new NM(S),v=new wd(D),oe=new MM(D,v),m=new AM(D,v,ot,oe),C=new EM(D,m,v,ot),K=new TM(D,Te,Re),ie=new yM(me),G=new Fg(S,_t,ft,we,Te,oe,ie),q=new rm(S,me),B=new Vg,_e=new Xg(we),xe=new pM(S,_t,ft,ge,C,p,c),ye=new Jg(S,C,Te),Ce=new am(D,ot,Te,ge),le=new gM(D,we,ot),De=new bM(D,we,ot),ot.programs=G.programs,S.capabilities=Te,S.extensions=we,S.properties=me,S.renderLists=B,S.shadowMap=ye,S.state=ge,S.info=ot}E();let ee=new il(S,D);this.xr=ee,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=we.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=we.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(x){x!==void 0&&(k=x,this.setSize(H,ne,!1))},this.getSize=function(x){return x.set(H,ne)},this.setSize=function(x,w,P=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=x,ne=w,t.width=Math.floor(x*k),t.height=Math.floor(w*k),P===!0&&(t.style.width=x+"px",t.style.height=w+"px"),this.setViewport(0,0,x,w)},this.getDrawingBufferSize=function(x){return x.set(H*k,ne*k).floor()},this.setDrawingBufferSize=function(x,w,P){H=x,ne=w,k=P,t.width=Math.floor(x*P),t.height=Math.floor(w*P),this.setViewport(0,0,x,w)},this.getCurrentViewport=function(x){return x.copy(U)},this.getViewport=function(x){return x.copy(Ne)},this.setViewport=function(x,w,P,O){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,w,P,O),ge.viewport(U.copy(Ne).multiplyScalar(k).round())},this.getScissor=function(x){return x.copy(Fe)},this.setScissor=function(x,w,P,O){x.isVector4?Fe.set(x.x,x.y,x.z,x.w):Fe.set(x,w,P,O),ge.scissor(F.copy(Fe).multiplyScalar(k).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(x){ge.setScissorTest(tt=x)},this.setOpaqueSort=function(x){ae=x},this.setTransparentSort=function(x){ue=x},this.getClearColor=function(x){return x.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(x=!0,w=!0,P=!0){let O=0;if(x){let L=!1;if(R!==null){let $=R.texture.format;L=$===Ya||$===Wa||$===Ha}if(L){let $=R.texture.type,ce=$===xn||$===gi||$===vs||$===bs||$===Va||$===Ga,pe=xe.getClearColor(),he=xe.getClearAlpha(),be=pe.r,Ee=pe.g,ve=pe.b;ce?(g[0]=be,g[1]=Ee,g[2]=ve,g[3]=he,D.clearBufferuiv(D.COLOR,0,g)):(y[0]=be,y[1]=Ee,y[2]=ve,y[3]=he,D.clearBufferiv(D.COLOR,0,y))}else O|=D.COLOR_BUFFER_BIT}w&&(O|=D.DEPTH_BUFFER_BIT),P&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",J,!1),xe.dispose(),B.dispose(),_e.dispose(),me.dispose(),_t.dispose(),ft.dispose(),C.dispose(),oe.dispose(),Ce.dispose(),G.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",An),ee.removeEventListener("sessionend",_l),_i.stop()};function se(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let x=ot.autoReset,w=ye.enabled,P=ye.autoUpdate,O=ye.needsUpdate,L=ye.type;E(),ot.autoReset=x,ye.enabled=w,ye.autoUpdate=P,ye.needsUpdate=O,ye.type=L}function J(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Q(x){let w=x.target;w.removeEventListener("dispose",Q),Me(w)}function Me(x){Ue(x),me.remove(x)}function Ue(x){let w=me.get(x).programs;w!==void 0&&(w.forEach(function(P){G.releaseProgram(P)}),x.isShaderMaterial&&G.releaseShaderCache(x))}this.renderBufferDirect=function(x,w,P,O,L,$){w===null&&(w=Ie);let ce=L.isMesh&&L.matrixWorld.determinant()<0,pe=Qh(x,w,P,O,L);ge.setMaterial(O,ce);let he=P.index,be=1;if(O.wireframe===!0){if(he=m.getWireframeAttribute(P),he===void 0)return;be=2}let Ee=P.drawRange,ve=P.attributes.position,ke=Ee.start*be,$e=(Ee.start+Ee.count)*be;$!==null&&(ke=Math.max(ke,$.start*be),$e=Math.min($e,($.start+$.count)*be)),he!==null?(ke=Math.max(ke,0),$e=Math.min($e,he.count)):ve!=null&&(ke=Math.max(ke,0),$e=Math.min($e,ve.count));let dt=$e-ke;if(dt<0||dt===1/0)return;oe.setup(L,O,pe,P,he);let it,et=le;if(he!==null&&(it=v.get(he),et=De,et.setIndex(it)),L.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*bt()),et.setMode(D.LINES)):et.setMode(D.TRIANGLES);else if(L.isLine){let Ae=O.linewidth;Ae===void 0&&(Ae=1),ge.setLineWidth(Ae*bt()),L.isLineSegments?et.setMode(D.LINES):L.isLineLoop?et.setMode(D.LINE_LOOP):et.setMode(D.LINE_STRIP)}else L.isPoints?et.setMode(D.POINTS):L.isSprite&&et.setMode(D.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),et.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))et.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Ae=L._multiDrawStarts,ct=L._multiDrawCounts,Xe=L._multiDrawCount,$t=he?v.get(he).bytesPerElement:1,Xi=me.get(O).currentProgram.getUniforms();for(let Kt=0;Kt<Xe;Kt++)Xi.setValue(D,"_gl_DrawID",Kt),et.render(Ae[Kt]/$t,ct[Kt])}else if(L.isInstancedMesh)et.renderInstances(ke,dt,L.count);else if(P.isInstancedBufferGeometry){let Ae=P._maxInstanceCount!==void 0?P._maxInstanceCount:1/0,ct=Math.min(P.instanceCount,Ae);et.renderInstances(ke,dt,ct)}else et.render(ke,dt)};function nt(x,w,P){x.transparent===!0&&x.side===Ft&&x.forceSinglePass===!1?(x.side=Ot,x.needsUpdate=!0,jr(x,w,P),x.side=Wn,x.needsUpdate=!0,jr(x,w,P),x.side=Ft):jr(x,w,P)}this.compile=function(x,w,P=null){P===null&&(P=x),f=_e.get(P),f.init(w),N.push(f),P.traverseVisible(function(L){L.isLight&&L.layers.test(w.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),x!==P&&x.traverseVisible(function(L){L.isLight&&L.layers.test(w.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),f.setupLights();let O=new Set;return x.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let $=L.material;if($)if(Array.isArray($))for(let ce=0;ce<$.length;ce++){let pe=$[ce];nt(pe,P,L),O.add(pe)}else nt($,P,L),O.add($)}),f=N.pop(),O},this.compileAsync=function(x,w,P=null){let O=this.compile(x,w,P);return new Promise(L=>{function $(){if(O.forEach(function(ce){me.get(ce).currentProgram.isReady()&&O.delete(ce)}),O.size===0){L(x);return}setTimeout($,10)}we.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Ze=null;function Rn(x){Ze&&Ze(x)}function An(){_i.stop()}function _l(){_i.start()}let _i=new dh;_i.setAnimationLoop(Rn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(x){Ze=x,ee.setAnimationLoop(x),x===null?_i.stop():_i.start()},ee.addEventListener("sessionstart",An),ee.addEventListener("sessionend",_l),this.render=function(x,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(w),w=ee.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,w,R),f=_e.get(x,N.length),f.init(w),N.push(f),Z.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),rt.setFromProjectionMatrix(Z,gn,w.reversedDepth),Y=this.localClippingEnabled,qe=ie.init(this.clippingPlanes,Y),M=B.get(x,A.length),M.init(),A.push(M),ee.enabled===!0&&ee.isPresenting===!0){let $=S.xr.getDepthSensingMesh();$!==null&&Bo($,w,-1/0,S.sortObjects)}Bo(x,w,0,S.sortObjects),M.finish(),S.sortObjects===!0&&M.sort(ae,ue),Ge=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ge&&xe.addToRenderList(M,x),this.info.render.frame++,qe===!0&&ie.beginShadows();let P=f.state.shadowsArray;ye.render(P,x,w),qe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=M.opaque,L=M.transmissive;if(f.setupLights(),w.isArrayCamera){let $=w.cameras;if(L.length>0)for(let ce=0,pe=$.length;ce<pe;ce++){let he=$[ce];Nl(O,L,x,he)}Ge&&xe.render(x);for(let ce=0,pe=$.length;ce<pe;ce++){let he=$[ce];Il(M,x,he,he.viewport)}}else L.length>0&&Nl(O,L,x,w),Ge&&xe.render(x),Il(M,x,w);R!==null&&z===0&&(Re.updateMultisampleRenderTarget(R),Re.updateRenderTargetMipmap(R)),x.isScene===!0&&x.onAfterRender(S,x,w),oe.resetDefaultState(),I=-1,_=null,N.pop(),N.length>0?(f=N[N.length-1],qe===!0&&ie.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?M=A[A.length-1]:M=null};function Bo(x,w,P,O){if(x.visible===!1)return;if(x.layers.test(w.layers)){if(x.isGroup)P=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(w);else if(x.isLight)f.pushLight(x),x.castShadow&&f.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||rt.intersectsSprite(x)){O&&ze.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Z);let ce=C.update(x),pe=x.material;pe.visible&&M.push(x,ce,pe,P,ze.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||rt.intersectsObject(x))){let ce=C.update(x),pe=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ze.copy(x.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),ze.copy(ce.boundingSphere.center)),ze.applyMatrix4(x.matrixWorld).applyMatrix4(Z)),Array.isArray(pe)){let he=ce.groups;for(let be=0,Ee=he.length;be<Ee;be++){let ve=he[be],ke=pe[ve.materialIndex];ke&&ke.visible&&M.push(x,ce,ke,P,ze.z,ve)}}else pe.visible&&M.push(x,ce,pe,P,ze.z,null)}}let $=x.children;for(let ce=0,pe=$.length;ce<pe;ce++)Bo($[ce],w,P,O)}function Il(x,w,P,O){let L=x.opaque,$=x.transmissive,ce=x.transparent;f.setupLightsView(P),qe===!0&&ie.setGlobalState(S.clippingPlanes,P),O&&ge.viewport(U.copy(O)),L.length>0&&Cr(L,w,P),$.length>0&&Cr($,w,P),ce.length>0&&Cr(ce,w,P),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Nl(x,w,P,O){if((P.isScene===!0?P.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new Tn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?As:xn,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let $=f.state.transmissionRenderTarget[O.id],ce=O.viewport||U;$.setSize(ce.z*S.transmissionResolutionScale,ce.w*S.transmissionResolutionScale);let pe=S.getRenderTarget(),he=S.getActiveCubeFace(),be=S.getActiveMipmapLevel();S.setRenderTarget($),S.getClearColor(W),X=S.getClearAlpha(),X<1&&S.setClearColor(16777215,.5),S.clear(),Ge&&xe.render(P);let Ee=S.toneMapping;S.toneMapping=Zn;let ve=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),qe===!0&&ie.setGlobalState(S.clippingPlanes,O),Cr(x,P,O),Re.updateMultisampleRenderTarget($),Re.updateRenderTargetMipmap($),we.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let $e=0,dt=w.length;$e<dt;$e++){let it=w[$e],et=it.object,Ae=it.geometry,ct=it.material,Xe=it.group;if(ct.side===Ft&&et.layers.test(O.layers)){let $t=ct.side;ct.side=Ot,ct.needsUpdate=!0,vl(et,P,O,Ae,ct,Xe),ct.side=$t,ct.needsUpdate=!0,ke=!0}}ke===!0&&(Re.updateMultisampleRenderTarget($),Re.updateRenderTargetMipmap($))}S.setRenderTarget(pe,he,be),S.setClearColor(W,X),ve!==void 0&&(O.viewport=ve),S.toneMapping=Ee}function Cr(x,w,P){let O=w.isScene===!0?w.overrideMaterial:null;for(let L=0,$=x.length;L<$;L++){let ce=x[L],pe=ce.object,he=ce.geometry,be=ce.group,Ee=ce.material;Ee.allowOverride===!0&&O!==null&&(Ee=O),pe.layers.test(P.layers)&&vl(pe,w,P,he,Ee,be)}}function vl(x,w,P,O,L,$){x.onBeforeRender(S,w,P,O,L,$),x.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),L.onBeforeRender(S,w,P,O,x,$),L.transparent===!0&&L.side===Ft&&L.forceSinglePass===!1?(L.side=Ot,L.needsUpdate=!0,S.renderBufferDirect(P,w,O,L,x,$),L.side=Wn,L.needsUpdate=!0,S.renderBufferDirect(P,w,O,L,x,$),L.side=Ft):S.renderBufferDirect(P,w,O,L,x,$),x.onAfterRender(S,w,P,O,L,$)}function jr(x,w,P){w.isScene!==!0&&(w=Ie);let O=me.get(x),L=f.state.lights,$=f.state.shadowsArray,ce=L.state.version,pe=G.getParameters(x,L.state,$,w,P),he=G.getProgramCacheKey(pe),be=O.programs;O.environment=x.isMeshStandardMaterial?w.environment:null,O.fog=w.fog,O.envMap=(x.isMeshStandardMaterial?ft:_t).get(x.envMap||O.environment),O.envMapRotation=O.environment!==null&&x.envMap===null?w.environmentRotation:x.envMapRotation,be===void 0&&(x.addEventListener("dispose",Q),be=new Map,O.programs=be);let Ee=be.get(he);if(Ee!==void 0){if(O.currentProgram===Ee&&O.lightsStateVersion===ce)return bl(x,pe),Ee}else pe.uniforms=G.getUniforms(x),x.onBeforeCompile(pe,S),Ee=G.acquireProgram(pe,he),be.set(he,Ee),O.uniforms=pe.uniforms;let ve=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ve.clippingPlanes=ie.uniform),bl(x,pe),O.needsLights=qh(x),O.lightsStateVersion=ce,O.needsLights&&(ve.ambientLightColor.value=L.state.ambient,ve.lightProbe.value=L.state.probe,ve.directionalLights.value=L.state.directional,ve.directionalLightShadows.value=L.state.directionalShadow,ve.spotLights.value=L.state.spot,ve.spotLightShadows.value=L.state.spotShadow,ve.rectAreaLights.value=L.state.rectArea,ve.ltc_1.value=L.state.rectAreaLTC1,ve.ltc_2.value=L.state.rectAreaLTC2,ve.pointLights.value=L.state.point,ve.pointLightShadows.value=L.state.pointShadow,ve.hemisphereLights.value=L.state.hemi,ve.directionalShadowMap.value=L.state.directionalShadowMap,ve.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ve.spotShadowMap.value=L.state.spotShadowMap,ve.spotLightMatrix.value=L.state.spotLightMatrix,ve.spotLightMap.value=L.state.spotLightMap,ve.pointShadowMap.value=L.state.pointShadowMap,ve.pointShadowMatrix.value=L.state.pointShadowMatrix),O.currentProgram=Ee,O.uniformsList=null,Ee}function Al(x){if(x.uniformsList===null){let w=x.currentProgram.getUniforms();x.uniformsList=zs.seqWithValue(w.seq,x.uniforms)}return x.uniformsList}function bl(x,w){let P=me.get(x);P.outputColorSpace=w.outputColorSpace,P.batching=w.batching,P.batchingColor=w.batchingColor,P.instancing=w.instancing,P.instancingColor=w.instancingColor,P.instancingMorph=w.instancingMorph,P.skinning=w.skinning,P.morphTargets=w.morphTargets,P.morphNormals=w.morphNormals,P.morphColors=w.morphColors,P.morphTargetsCount=w.morphTargetsCount,P.numClippingPlanes=w.numClippingPlanes,P.numIntersection=w.numClipIntersection,P.vertexAlphas=w.vertexAlphas,P.vertexTangents=w.vertexTangents,P.toneMapping=w.toneMapping}function Qh(x,w,P,O,L){w.isScene!==!0&&(w=Ie),Re.resetTextureUnits();let $=w.fog,ce=O.isMeshStandardMaterial?w.environment:null,pe=R===null?S.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zi,he=(O.isMeshStandardMaterial?ft:_t).get(O.envMap||ce),be=O.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,Ee=!!P.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),ve=!!P.morphAttributes.position,ke=!!P.morphAttributes.normal,$e=!!P.morphAttributes.color,dt=Zn;O.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(dt=S.toneMapping);let it=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,et=it!==void 0?it.length:0,Ae=me.get(O),ct=f.state.lights;if(qe===!0&&(Y===!0||x!==_)){let Lt=x===_&&O.id===I;ie.setState(O,x,Lt)}let Xe=!1;O.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==ct.state.version||Ae.outputColorSpace!==pe||L.isBatchedMesh&&Ae.batching===!1||!L.isBatchedMesh&&Ae.batching===!0||L.isBatchedMesh&&Ae.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Ae.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Ae.instancing===!1||!L.isInstancedMesh&&Ae.instancing===!0||L.isSkinnedMesh&&Ae.skinning===!1||!L.isSkinnedMesh&&Ae.skinning===!0||L.isInstancedMesh&&Ae.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Ae.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Ae.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Ae.instancingMorph===!1&&L.morphTexture!==null||Ae.envMap!==he||O.fog===!0&&Ae.fog!==$||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ie.numPlanes||Ae.numIntersection!==ie.numIntersection)||Ae.vertexAlphas!==be||Ae.vertexTangents!==Ee||Ae.morphTargets!==ve||Ae.morphNormals!==ke||Ae.morphColors!==$e||Ae.toneMapping!==dt||Ae.morphTargetsCount!==et)&&(Xe=!0):(Xe=!0,Ae.__version=O.version);let $t=Ae.currentProgram;Xe===!0&&($t=jr(O,w,L));let Xi=!1,Kt=!1,ks=!1,lt=$t.getUniforms(),an=Ae.uniforms;if(ge.useProgram($t.program)&&(Xi=!0,Kt=!0,ks=!0),O.id!==I&&(I=O.id,Kt=!0),Xi||_!==x){ge.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),lt.setValue(D,"projectionMatrix",x.projectionMatrix),lt.setValue(D,"viewMatrix",x.matrixWorldInverse);let Wt=lt.map.cameraPosition;Wt!==void 0&&Wt.setValue(D,fe.setFromMatrixPosition(x.matrixWorld)),Te.logarithmicDepthBuffer&&lt.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&lt.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),_!==x&&(_=x,Kt=!0,ks=!0)}if(L.isSkinnedMesh){lt.setOptional(D,L,"bindMatrix"),lt.setOptional(D,L,"bindMatrixInverse");let Lt=L.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),lt.setValue(D,"boneTexture",Lt.boneTexture,Re))}L.isBatchedMesh&&(lt.setOptional(D,L,"batchingTexture"),lt.setValue(D,"batchingTexture",L._matricesTexture,Re),lt.setOptional(D,L,"batchingIdTexture"),lt.setValue(D,"batchingIdTexture",L._indirectTexture,Re),lt.setOptional(D,L,"batchingColorTexture"),L._colorsTexture!==null&&lt.setValue(D,"batchingColorTexture",L._colorsTexture,Re));let on=P.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&K.update(L,P,$t),(Kt||Ae.receiveShadow!==L.receiveShadow)&&(Ae.receiveShadow=L.receiveShadow,lt.setValue(D,"receiveShadow",L.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(an.envMap.value=he,an.flipEnvMap.value=he.isCubeTexture&&he.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&w.environment!==null&&(an.envMapIntensity.value=w.environmentIntensity),Kt&&(lt.setValue(D,"toneMappingExposure",S.toneMappingExposure),Ae.needsLights&&Xh(an,ks),$&&O.fog===!0&&q.refreshFogUniforms(an,$),q.refreshMaterialUniforms(an,O,k,ne,f.state.transmissionRenderTarget[x.id]),zs.upload(D,Al(Ae),an,Re)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(zs.upload(D,Al(Ae),an,Re),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&lt.setValue(D,"center",L.center),lt.setValue(D,"modelViewMatrix",L.modelViewMatrix),lt.setValue(D,"normalMatrix",L.normalMatrix),lt.setValue(D,"modelMatrix",L.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Lt=O.uniformsGroups;for(let Wt=0,Vo=Lt.length;Wt<Vo;Wt++){let Ii=Lt[Wt];Ce.update(Ii,$t),Ce.bind(Ii,$t)}}return $t}function Xh(x,w){x.ambientLightColor.needsUpdate=w,x.lightProbe.needsUpdate=w,x.directionalLights.needsUpdate=w,x.directionalLightShadows.needsUpdate=w,x.pointLights.needsUpdate=w,x.pointLightShadows.needsUpdate=w,x.spotLights.needsUpdate=w,x.spotLightShadows.needsUpdate=w,x.rectAreaLights.needsUpdate=w,x.hemisphereLights.needsUpdate=w}function qh(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(x,w,P){let O=me.get(x);O.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),me.get(x.texture).__webglTexture=w,me.get(x.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:P,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,w){let P=me.get(x);P.__webglFramebuffer=w,P.__useDefaultFramebuffer=w===void 0};let Zh=D.createFramebuffer();this.setRenderTarget=function(x,w=0,P=0){R=x,T=w,z=P;let O=!0,L=null,$=!1,ce=!1;if(x){let he=me.get(x);if(he.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(D.FRAMEBUFFER,null),O=!1;else if(he.__webglFramebuffer===void 0)Re.setupRenderTarget(x);else if(he.__hasExternalTextures)Re.rebindTextures(x,me.get(x.texture).__webglTexture,me.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ve=x.depthTexture;if(he.__boundDepthTexture!==ve){if(ve!==null&&me.has(ve)&&(x.width!==ve.image.width||x.height!==ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(x)}}let be=x.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ce=!0);let Ee=me.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ee[w])?L=Ee[w][P]:L=Ee[w],$=!0):x.samples>0&&Re.useMultisampledRTT(x)===!1?L=me.get(x).__webglMultisampledFramebuffer:Array.isArray(Ee)?L=Ee[P]:L=Ee,U.copy(x.viewport),F.copy(x.scissor),V=x.scissorTest}else U.copy(Ne).multiplyScalar(k).floor(),F.copy(Fe).multiplyScalar(k).floor(),V=tt;if(P!==0&&(L=Zh),ge.bindFramebuffer(D.FRAMEBUFFER,L)&&O&&ge.drawBuffers(x,L),ge.viewport(U),ge.scissor(F),ge.setScissorTest(V),$){let he=me.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+w,he.__webglTexture,P)}else if(ce){let he=w;for(let be=0;be<x.textures.length;be++){let Ee=me.get(x.textures[be]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+be,Ee.__webglTexture,P,he)}}else if(x!==null&&P!==0){let he=me.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,he.__webglTexture,P)}I=-1},this.readRenderTargetPixels=function(x,w,P,O,L,$,ce,pe=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he){ge.bindFramebuffer(D.FRAMEBUFFER,he);try{let be=x.textures[pe],Ee=be.format,ve=be.type;if(!Te.textureFormatReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=x.width-O&&P>=0&&P<=x.height-L&&(x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe),D.readPixels(w,P,O,L,Se.convert(Ee),Se.convert(ve),$))}finally{let be=R!==null?me.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(x,w,P,O,L,$,ce,pe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=me.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ce!==void 0&&(he=he[ce]),he)if(w>=0&&w<=x.width-O&&P>=0&&P<=x.height-L){ge.bindFramebuffer(D.FRAMEBUFFER,he);let be=x.textures[pe],Ee=be.format,ve=be.type;if(!Te.textureFormatReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.bufferData(D.PIXEL_PACK_BUFFER,$.byteLength,D.STREAM_READ),x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pe),D.readPixels(w,P,O,L,Se.convert(Ee),Se.convert(ve),0);let $e=R!==null?me.get(R).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,$e);let dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ou(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ke),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,$),D.deleteBuffer(ke),D.deleteSync(dt),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,w=null,P=0){let O=Math.pow(2,-P),L=Math.floor(x.image.width*O),$=Math.floor(x.image.height*O),ce=w!==null?w.x:0,pe=w!==null?w.y:0;Re.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,P,0,0,ce,pe,L,$),ge.unbindTexture()};let Jh=D.createFramebuffer(),$h=D.createFramebuffer();this.copyTextureToTexture=function(x,w,P=null,O=null,L=0,$=null){$===null&&(L!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),$=L,L=0):$=0);let ce,pe,he,be,Ee,ve,ke,$e,dt,it=x.isCompressedTexture?x.mipmaps[$]:x.image;if(P!==null)ce=P.max.x-P.min.x,pe=P.max.y-P.min.y,he=P.isBox3?P.max.z-P.min.z:1,be=P.min.x,Ee=P.min.y,ve=P.isBox3?P.min.z:0;else{let on=Math.pow(2,-L);ce=Math.floor(it.width*on),pe=Math.floor(it.height*on),x.isDataArrayTexture?he=it.depth:x.isData3DTexture?he=Math.floor(it.depth*on):he=1,be=0,Ee=0,ve=0}O!==null?(ke=O.x,$e=O.y,dt=O.z):(ke=0,$e=0,dt=0);let et=Se.convert(w.format),Ae=Se.convert(w.type),ct;w.isData3DTexture?(Re.setTexture3D(w,0),ct=D.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(Re.setTexture2DArray(w,0),ct=D.TEXTURE_2D_ARRAY):(Re.setTexture2D(w,0),ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,w.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,w.unpackAlignment);let Xe=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=D.getParameter(D.UNPACK_SKIP_PIXELS),Kt=D.getParameter(D.UNPACK_SKIP_ROWS),ks=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,it.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,it.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,be),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ee),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ve);let lt=x.isDataArrayTexture||x.isData3DTexture,an=w.isDataArrayTexture||w.isData3DTexture;if(x.isDepthTexture){let on=me.get(x),Lt=me.get(w),Wt=me.get(on.__renderTarget),Vo=me.get(Lt.__renderTarget);ge.bindFramebuffer(D.READ_FRAMEBUFFER,Wt.__webglFramebuffer),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vo.__webglFramebuffer);for(let Ii=0;Ii<he;Ii++)lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(x).__webglTexture,L,ve+Ii),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,me.get(w).__webglTexture,$,dt+Ii)),D.blitFramebuffer(be,Ee,ce,pe,ke,$e,ce,pe,D.DEPTH_BUFFER_BIT,D.NEAREST);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(L!==0||x.isRenderTargetTexture||me.has(x)){let on=me.get(x),Lt=me.get(w);ge.bindFramebuffer(D.READ_FRAMEBUFFER,Jh),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,$h);for(let Wt=0;Wt<he;Wt++)lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,L,ve+Wt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,L),an?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,$,dt+Wt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,$),L!==0?D.blitFramebuffer(be,Ee,ce,pe,ke,$e,ce,pe,D.COLOR_BUFFER_BIT,D.NEAREST):an?D.copyTexSubImage3D(ct,$,ke,$e,dt+Wt,be,Ee,ce,pe):D.copyTexSubImage2D(ct,$,ke,$e,be,Ee,ce,pe);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else an?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(ct,$,ke,$e,dt,ce,pe,he,et,Ae,it.data):w.isCompressedArrayTexture?D.compressedTexSubImage3D(ct,$,ke,$e,dt,ce,pe,he,et,it.data):D.texSubImage3D(ct,$,ke,$e,dt,ce,pe,he,et,Ae,it):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,$,ke,$e,ce,pe,et,Ae,it.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,$,ke,$e,it.width,it.height,et,it.data):D.texSubImage2D(D.TEXTURE_2D,$,ke,$e,ce,pe,et,Ae,it);D.pixelStorei(D.UNPACK_ROW_LENGTH,Xe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ks),$===0&&w.generateMipmaps&&D.generateMipmap(ct),ge.unbindTexture()},this.initRenderTarget=function(x){me.get(x).__webglFramebuffer===void 0&&Re.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Re.setTextureCube(x,0):x.isData3DTexture?Re.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Re.setTexture2DArray(x,0):Re.setTexture2D(x,0),ge.unbindTexture()},this.resetState=function(){T=0,z=0,R=null,ge.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var ws,mh,Ar,al,_h,Xt=641,om=361,yh=i=>Uint8Array.from(atob(i),e=>e.charCodeAt(0)),Ls=0,ll=[],Sn=[],{PI:$n,sin:He,cos:Qe,sqrt:Eo,hypot:Mt,floor:xh,abs:kt,max:cm,min:ol,exp:J1,pow:$1}=Math,At=(i,e=0,t=1)=>ol(t,cm(e,i)),To=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)},_n=(i,e,t)=>i+t*(e-i),cl=187193;function St(){return(cl=cl*16807%2147483647)/2147483647}var Ve=(i,e)=>_n(i,e,St()),Nr=i=>i.map((e,t)=>t<=Xt||t>=i.length-Xt-1?e:(e*4+2*(i[t-1]+i[t+1]+i[t-Xt]+i[t+Xt])+i[t+Xt+1]+i[t+Xt-1]+i[t-Xt-1]+i[t-Xt+1])/16),Ih=(i,e,t)=>{e=At(e/3,0,Xt-1.01),t=At(t/3,0,om-1.01);let n=xh(e),s=xh(t),r=s*Xt+n;return _n(_n(i[r],i[r+1],e-n),_n(i[r+Xt],i[r+Xt+1],e-n),t-s)},ul=(i,e)=>Ar[2*(Math.round(e/3)*Xt+Math.round(i/3))]>127,lm=[{id:"g",t:"\u9AD8\u9ECE\u8D21\u5C71",x:1100,z:213,dir:-1,zoom:4.6,sub:"\u5C71\u810A \xB7 \u5E38\u7EFF\u9614\u53F6\u6797"},{id:33,t:"\u94F6\u674F\u6751",x:1016,z:491,dir:-1,zoom:8.8,sub:"\u56FA\u4E1C \xB7 \u79CB\u8272\u6751\u843D"},{id:28,t:"\u706B\u5C71\u7FA4",x:1006,z:557,dir:1,zoom:7.1,sub:"\u9A6C\u7AD9 \xB7 \u706B\u5C71\u5730\u8C8C"},{id:32,t:"\u5317\u6D77\u6E7F\u5730",x:1042,z:630,dir:1,zoom:8,sub:"\u5317\u6D77 \xB7 \u6E56\u6CCA\u8349\u7538"},{id:30,t:"\u548C\u987A\u53E4\u9547",x:971,z:711,dir:-1,zoom:10.7,sub:"\u548C\u987A \xB7 \u4FA8\u4E61\u53E4\u5EFA"},{id:29,t:"\u70ED\u6D77",x:964,z:762,dir:1,zoom:11.3,sub:"\u6E05\u6C34 \xB7 \u5730\u70ED\u6E29\u6CC9"}],vr=[[],[],[[1,"\u9752\u534E\u6D77","lake"],[8,"\u65B0\u5BE8\u6751","coffee"],[6,"\u53CC\u8679\u6865","bridge"],[2,"\u677F\u6865\u53E4\u9547","old"],[7,"\u592A\u4FDD\u5C71","tower"]],[[17,"\u60E0\u901A\u6865","bridge"],[19,"\u9EC4\u9F99\u7389\u535A\u7269\u9986","old"],[16,"\u677E\u5C71","hill"],[18,"\u90A6\u814A\u638C\u6E29\u6CC9","spring"]],[[10,"\u91CE\u9E2D\u6E56","lake"],[9,"\u5584\u6D32\u6797\u573A","hill"],[12,"\u54C8\u5BE8\u53E4\u6751","old"],[13,"\u77F3\u74E2\u6E29\u6CC9","spring"]],[[25,"\u53E4\u8336\u516C\u56ED","tea"],[24,"\u9E21\u98DE\u6E29\u6CC9","spring"],[26,"\u53F3\u7538\u6CB3\u6E7F\u5730","lake"],[27,"\u963F\u80CC\u5BE8\u68AF\u7530","tea"]]];function Nh(i,e){Ls=e,ws=i.maps[e],cl=187193,mh=new Uint16Array(yh(ws.heights).buffer),Ar=yh(ws.cover);let t=Nr(Nr(Float32Array.from(mh))),n=Nr(Nr(Nr(t)));al=t.map((a,o)=>(_n(a,n[o],.28)-1520)*(e===0?.02:e===1?.029:.031)*To(0,125,Ar[2*o+1])),hn.fillStyle="#fff",hn.fillRect(0,0,1920,1080);let s=[[28,"\u706B\u5C71\u5730\u8D28\u516C\u56ED","cone"],[32,"\u5317\u6D77\u6E7F\u5730","lake"],[30,"\u548C\u987A\u53E4\u9547","old"],...vr[2].slice(0,3),vr[3][0],vr[4][0],vr[5][0]];Sn=e===1?lm:(e?vr[e]:s).map(([a,o,c])=>{let l=i.records.find(d=>d.id==="s"+a),[u,h]=ws.coords[a]||[l.x,l.y];return{id:a,t:o,kind:c,x:u,z:h,zoom:9.5}}),ll=e===1?[[1007,555,22,18],[984,562,12,9],[1029,568,13,10]]:e?[]:[[Sn[0].x,Sn[0].z,22,14]],_h=(e===1?[[970,710,48,30],[1042,631,44,23],[964,763,26,18],[1015,492,28,23],[1006,558,45,32]]:Sn.map(a=>[a.x,a.z,a.kind==="hill"?8:e?35:24,a.kind==="hill"?8:e?25:17])).map(([a,o,c,l])=>[a,o,c,l,Ih(al,a,o)])}var Cs=(i,e)=>{let t=Ih(al,i,e);for(let[n,s,r,a,o]of _h){let c=Mt((i-n)/r,(e-s)/a);c<1.32&&(t=_n(o,t,To(.82,1.32,c)))}return t};function Bt(i,e){let t=Cs(i,e);for(let[n,s,r,a]of ll){let o=i-n,c=e-s;if(kt(o)>r*1.3||kt(c)>r*1.3)continue;let l=Math.atan2(o,c),u=Mt(o,c)*(1+.03*He(5*l)+.023*Qe(9*l))/r;t+=a*(.31+.69*To(.06,.39,u))*(1-To(.36,1.17,u))*(1+.03*Qe(l*6))}return t}var zo=document.createElement("canvas");zo.width=3840;zo.height=2160;var hn=zo.getContext("2d");hn.scale(2,2);hn.fillStyle="#fff";hn.fillRect(0,0,1920,1080);function br(i,e,t,n,s=.46){hn.save(),hn.translate(i+t*.14,e+n*.12),hn.scale(t,n);let r=hn.createRadialGradient(0,0,.1,0,0,1);r.addColorStop(0,"rgba(0,0,0,"+s+")"),r.addColorStop(1,"rgba(0,0,0,0)"),hn.fillStyle=r,hn.fillRect(-1,-1,2,2),hn.restore()}function vh(i,e){let t=[],n=[],s=[],r=[],a=[],o=[0],c=[0];for(let g=0;g<1920;)g+=g>=900&&g<1134?1.5:g<510||g>=1410?6:3,o.push(g);for(let g=0;g<1080;)g+=g>=432&&g<816?1.5:3,c.push(g);let l=o.length;for(let g=0;g<c.length;g++)for(let y=0;y<l;y++){let M=o[y],f=c[g],A=g*l+y,N=Bt(M,f);t.push(M,N,f),n.push(M/1920,1-f/1080);let S=(Math.round(f/3)*Xt+Math.round(M/3))*2;r.push(Ar[S]/255,Ar[S+1]/255);let b=9;for(let[T,z,R]of ll)b=ol(b,Mt(M-T,f-z)/R);a.push(ol(b,1.32)),y&&g&&s.push(A-l-1,A-1,A,A,A-l,A-l-1)}let u=new Rt;for(let[g,y,M]of[["position",t,3],["uv",n,2],["region",r,2],["crater",a,1]])u.setAttribute(g,new mt(y,M));u.setIndex(s),u.computeVertexNormals();let h=new wi(zo);e.anisotropy=4,e.generateMipmaps=!0;let d=new Pt({uniforms:{paint:{value:e},ao:{value:h},pitch:{value:0},border:{value:1}},vertexShader:`attribute vec2 region;attribute float crater;
 varying vec2 vUv,area;varying vec3 norm,v;varying float r;
 void main(){area=region;vUv=uv;v=position;r=crater;norm=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
 uniform sampler2D paint,ao;uniform float pitch,border;
 varying vec2 vUv,area;varying vec3 norm,v;varying float r;
 float hash(vec2 p){vec3 u=fract(vec3(p.xyx)*.1031);u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
 void main(){
 vec3 paper=vec3(.976,.968,.948);
 vec3 c=texture2D(paint,vUv).rgb;
 vec3 n=normalize(norm);
 float h=clamp(v.y*.018,0.,1.);
 float d=dot(n,normalize(vec3(-.62,.8,-.52)));
 float l=clamp((d-.68)*(.39+.18*pitch),-.24,.17);
 float edge=min(min(vUv.x,1.-vUv.x)*1.78,min(vUv.y,1.-vUv.y));
 float ink=smoothstep(.40,.62,area.x);
 float blend=smoothstep(.0,.084,edge)*mix(.44+area.y*.43,1.,ink);
 float fleck=hash(floor(v.xz*3.6))-.5;
 if(r<1.25){
 vec3 rock=mix(vec3(.11,.23,.19),vec3(.66,.50,.31),smoothstep(.14,.39,r));
 rock=mix(rock,vec3(.27,.41,.24),smoothstep(.39,.51,r));
 rock+=.042*cos(v.y*2.8)+fleck*.11;
 c=mix(rock,c,smoothstep(.54,1.16,r)*.80+.20);
 }
 c*=vec3(.975,1.025,1.02);
 c+=l*vec3(1.,.93,.77)+fleck*.048;
 c=mix(c,paper,.055);
 vec2 t=v.xz*vec2(.97,1.36);
 float grain=(hash(floor(t+sin(t.yx*.58)))-.5)*.05+(hash(floor(t*6.1))-.5)*.035;
 c+=grain*(1.-smoothstep(.03,.14,fwidth(vUv.x)*128.));
 c=mix(c,vec3(.63,.76,.72),h*.2);
 c*=.54+.46*texture2D(ao,vUv).r;
 c=mix(paper,c,blend);
 gl_FragColor=vec4(c,1.);
 }`}),p=new Nt(u,d);return p.name="terrain",i.add(p),d}function Ah(i){for(let e of ws.regions)Sh(i,e,!0);Sh(i,ws.outline,!1)}function Sh(i,e,t){let n=e.match(/[\d.]+,[\d.]+/g).map(a=>a.split(",").map(Number)),s=new Gn,r=[];for(let a=0;a<n.length;a++){let[o,c]=n[a],[l,u]=n[(a+1)%n.length],h=Math.ceil(Mt(o-l,c-u)/1.2);for(let d=0;d<h;d++)r.push([_n(o,l,d/h),_n(c,u,d/h)])}for(let[a,o]of t?[[2.25,16775135],[1,11360052]]:[[2.5,16774610],[1.25,3233604]]){let c=[],l=[],u=[];r.forEach(([p,g],y)=>{let[M,f]=r[(y+1)%r.length],[A,N]=r[(y+r.length-1)%r.length],S=Mt(M-A,f-N)||1;for(let z of[-1,1])c.push(p,Bt(p,g)+.38,g),l.push(a*z*(f-N)/S,0,-a*z*(M-A)/S);let b=y*2,T=(b+2)%(r.length*2);u.push(b,b+1,T,T,b+1,T+1)});let h=new Rt;h.setAttribute("position",new mt(c,3)),h.setIndex(u),h.setAttribute("delta",new mt(l,3));let d=new Nt(h,new Ui({color:o,side:Ft,transparent:!0,opacity:a>2?.94:.98,depthWrite:!1,depthTest:!1}));d.renderOrder=(t?0:2)+(a>2?3:4),d.material.onBeforeCompile=p=>{p.vertexShader=`attribute vec3 delta;
`+p.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position+delta*min(1.,.0014/projectionMatrix[0][0]);")},s.add(d)}return i.add(s),s}var ei=2*$n,Kn=i=>i[Math.floor(St()*i.length)],wo=[],Lo=[],Uo=new je;function Dr(i,e,t,n,s=1){wo.push(...i,...e,...t),Uo.setHex(n);let r=Uo.r*s,a=Uo.g*s,o=Uo.b*s;Lo.push(r,a,o,r,a,o,r,a,o)}function In(i,e,t,n,s,r=1){Dr(i,e,t,s,r),Dr(i,t,n,s,r)}function ti(i,e,t,n,s,r,a,o=0){let c=Qe(o),l=He(o),u=(N,S,b)=>[i+N*c-S*l,e+b,t+N*l+S*c],h=u(-n/2,-r/2,0),d=u(n/2,-r/2,0),p=u(n/2,r/2,0),g=u(-n/2,r/2,0),y=u(-n/2,-r/2,s),M=u(n/2,-r/2,s),f=u(n/2,r/2,s),A=u(-n/2,r/2,s);In(y,A,f,M,a),In(h,y,M,d,a,.93),In(d,M,f,p,a,.75),In(p,f,A,g,a,.84),In(g,A,y,h,a)}function Ps(i,e,t,n,s){let r=e[0]-i[0],a=e[2]-i[2],o=Mt(r,a)||1,c=(f,A,N)=>[f[0]+A*a/o,f[1]+N,f[2]-A*r/o],l=c(i,t/2,0),u=c(e,t/2,0),h=c(e,-t/2,0),d=c(i,-t/2,0),p=c(i,t/2,n),g=c(e,t/2,n),y=c(e,-t/2,n),M=c(i,-t/2,n);In(p,M,y,g,s),In(l,p,g,u,s,.73),In(d,h,y,M,s,.82)}function Nn(i,e,t,n,s,r,a,o=7){let c=Ve(0,ei),l=[];for(let d=0;d<o;d++){let p=c+ei*d/o;l.push([i+Qe(p)*n*Ve(.8,1.14),e+s*Ve(.32,.65),t+He(p)*r*Ve(.8,1.14)])}let u=[i+n*.06,e+s,t],h=[i,e,t];for(let d=0;d<o;d++){let p=l[d],g=l[(d+1)%o];Dr(p,u,g,a,Ve(.9,1.09)),Dr(p,g,h,a,.71)}}var um=[3760712,5800276,7179341,5145704,3296824,3235397],bh=[15902767,16171586,14649121,16766057];function js(i,e,t,n=!1,s=!1,r=Bt(i,e)){let a=t*(s?.29:n?.51:.4),o=Kn(n?bh:um);if(br(i,e,a*2.1,a*1.96,.68),t>2.3&&ti(i,r-.4,e,t*.082,t*.89,t*.082,7164210),s){for(let c=0;c<2;c++)Nn(i,r+t*(.06+c*.32),e,a*(1-.24*c),t*.66,a*(1-.24*c),o,5);return}if(Nn(i,r+.23*t,e,a,.78*t,a,o,7),t>3.8)for(let c=0;c<(n?7:3);c++){let l=ei*c/(n?7:3),u=a*Ve(.35,.77);Nn(i+Qe(l)*u,r+Ve(.22,.57)*t,e+He(l)*u,a*.56,t*Ve(.34,.57),a*.56,n?Kn(bh):o,6)}}function wn(i,e,t,n,s,r,a=!1,o=()=>!0){for(let c=0;c<s;c++){let l=ei*St(),u=Eo(St()),h=i+t*u*Qe(l),d=e+n*u*He(l);o(h,d)&&js(h,d,Ve(.43,1.12)*r,a,!a&&St()<.4)}}var Rs=7750440,hm=11626039,dm=4542807,Co=16313036,Tr=13482904;function qt(i,e,t,n,s,r=0,a=!1,o=Bt(i,e),c=Kn([4805720,3951179,5529695,5399155])){let l=Qe(r),u=He(r),h=(A,N,S)=>[i+A*l-N*u,o+S,e+A*u+N*l],d=(A,N,S,b,T,z,R)=>{let[I,_,U]=h(A,N,S);ti(I,_,U,b,z,T,R,r)};br(i,e,t*1.04,n*1.24,.72),d(0,0,-.35,t+.42,n+.42,.72,Tr),a||d(0,0,.33,t,n,s-.32,Co);for(let A=0;A<=4;A++){let N=t*(A/4-.5);for(let S of[1,-1])if(d(N,S*(n/2+.015),.31,.15,.16,s-.14,Rs),A<4&&!a){let b=N+t/8;d(b,S*(n/2+.03),s*.36,t*.164,.09,s*.37,Rs),d(b,S*(n/2+.085),s*.4,t*.115,.065,s*.26,A===1?15051348:4474690)}}d(0,0,s-.25,t+.35,n+.33,.4,Rs);let p=t*.59,g=n*.64,y=s+.19+n*.39,M=(A,N)=>h(p*A,g*N,y-n*.39*(1-(1-kt(N))**1.65)+f(A)*n*(.03+.12*kt(N)));function f(A){return A*A*A*A}for(let A of[-1,1]){for(let N=0;N<8;N++)for(let S=0;S<3;S++){let b=N/4-1,T=A*S/3,z=A*(S+1)/3;In(M(b,T),M(b+.25,T),M(b+.25,z),M(b,z),c,1+N%2*.07)}for(let N=0;N<8;N++)Ps(M(N/4-1,A),M((N+1)/4-1,A),.17,.14,2571840);for(let N=0;N<3;N++)for(let S of[-1,1]){let b=M(A,S*N/3),T=M(A,S*(N+1)/3);Ps(b,T,.18,.13,11186849),Dr(h(p*A,0,s-.12),b,T,Co)}}d(0,0,y,t*1.24,.32,.23,8621699);for(let A of[-1,1])d(A*p,0,y,.3,.3,.51,3753799);if(a)for(let A of[-1,1])d(0,A*(n*.5),s*.35,t,.17,.16,hm)}var hl=[],dl=[];function Dh(i,e,t,n,s){let r=new je(s);for(let a of[i,e,n,e,t,n])hl.push(...a),dl.push(r.r,r.g,r.b)}function jo(i,e,t,n,s,r=4887186,a=2392203){let o=(c,l)=>{let u=c*ei/64,h=1+.081*He(u*5)+.043*Qe(u*11);return[i+n*l*h*Qe(u),t,e+s*l*h*He(u)]};for(let c=0;c<64;c++)for(let l=0;l<3;l++){let u=[0,.7,.92,1][l],h=[.7,.92,1][l];Dh(o(c,u),o(c,h),o(c+1,h),o(c+1,u),[a,r,9684399][l])}}function fl(i,e,t,n,s,r,a=!0){let o=(c,l,u)=>[i+c*n/2,t+r*(1-c*c)+u,e+l*s/2];for(let c=0;c<18;c++){let l=c/9-1,u=(c+1)/9-1;In(o(l,1,0),o(u,1,0),o(u,-1,0),o(l,-1,0),c%2?Tr:14733226);for(let h of[-1,1])if(In(o(l,h,0),o(u,h,0),o(u,h,-.5-u*u*1.7),o(l,h,-.5-l*l*1.7),12167827,c%2?.94:.82),a&&(Ps(o(l,h,.73),o(u,h,.73),.14,.13,13942934),c%2===0)){let[d,p,g]=o(l,h,0);ti(d,p,g,.23,1,.23,Co)}}}function fm(){let i=971,e=711,t=Cs(i,e),n=s=>i+2.5*He((s-e)*.17);br(i,e,42,32,.62);for(let s=-24;s<24;s++){let r=e+s,a=r+1,o=(c,l,u=4)=>[n(c)+u*l*Eo(1-At((kt(c-e)-18)/6)**2),t+.31,c];if(Dh(o(r,-1),o(r,1),o(a,1),o(a,-1),3771531),kt(s)<20)for(let c of[-1,1])Ps(o(r,c),o(a,c),.65,.54,Tr)}for(let s of[-12,3,16])fl(n(e+s),e+s,t+.61,14,2.15,1.95),ti(i,t+.08,e+s,50,.19,2.4,14139279);for(let s of[-1,1]){for(let r=0;r<5;r++){let a=e-16+r*7.5;qt(n(a)+s*8.1,a,Ve(5,6.6),4,Ve(3.2,4.7),$n/2,!1,t+.2)}for(let r=0;r<4;r++){let a=e-13+r*8.1;qt(i+s*18,a,Ve(7.1,9.4),Ve(4,5.4),Ve(3.2,5.4),Ve(-.08,.08),!1,t+.25)}for(let r=0;r<3;r++)qt(i+s*27,e-10+r*10,8.2,5.3,3.9,$n/2)}qt(i+12,e-2,6.8,5.5,4.3,0,!0,t+.32),qt(i+12,e-2,5,4.2,3,0,!0,t+6),wn(i,e,44,26,155,5,!1,(s,r)=>kt(s-i)>29||kt(r-e)>18);for(let s of[-1,1]){for(let r=-15;r<=15;r+=5)js(n(e+r)+s*4.8,e+r,Ve(2.6,4.3),!1,!1,t+.2);for(let r=0;r<46;r++){let a=Ve(0,$n),o=n(e+s*18)+5.6*Qe(a),c=e+s*(18+6.1*He(a));Nn(o,t-.27,c,Ve(.6,1.54),Ve(.85,1.83),1.03,Kn([Tr,10595718,12302753,6718550])),r%4===0&&js(o,c+s*1.27,Ve(1.84,4.31))}for(let r=0;r<82;r++){let a=i+Ve(-34,34),o=e+s*(17.7+Ve(.4,5.9));kt(a-n(o))<5||js(a,o,Ve(1.42,4.36))}}}function pm(i,e,t){let n=s=>i+4.7*He(.22*s)+s*.3;for(let s=-17;s<18;s++){let r=n(s),a=n(s+1),o=e+s,c=-Math.atan2(a-r,1);ti((r+a)*.5,t+.96,o+.5,1.94,.23,Mt(1,a-r),s%2?13077587:11762758,c);for(let l of[-.9,.9])s%2===0&&ti(r+l,t+.2,o,.13,1.82,.14,Rs),Ps([r+l,t+1.74,o],[a+l,t+1.74,o+1],.105,.115,Rs)}}function Mm(){let i=1042,e=631,t=Cs(i,e);jo(i,e,t+.37,35,16,6664371,2722456);for(let n=0;n<75;n++){let s=ei*St(),r=Eo(Ve(.09,1)),a=i+33*r*Qe(s),o=e+15*r*He(s);kt(a-i+5)<4||kt(a-i-8)<5||Nn(a,t+.1,o,Ve(1,5),Ve(.65,1.4),Ve(.7,2.4),Kn([8753985,11578950,6718280]),11)}pm(i-6,e,t);for(let n=0;n<3;n++){let s=7+n*6;Nn(i+s,t+.41,e+n*4-5,2.2,.7,.75,10247728),ti(i+s,t+.77,e+n*4-5,2.5,.2,.78,Co)}wn(i,e,43,23,125,3.9,!1,(n,s)=>Mt((n-i)/36,(s-e)/17)>1)}function gm(){let i=964,e=762,t=Cs(i,e);for(let[n,s,r]of[[-9,5,4.6],[9,3,4],[0,-2,8.6]]){for(let a=0;a<55;a++){let o=a*ei/55;Nn(i+n+Qe(o)*r,t-.45,e+s+He(o)*r*.81,Ve(.6,2),Ve(1.4,3),1.5,Kn([12951150,14929053,10720889,9859931]))}jo(i+n,e+s,t+.68,r*.98,r*.79,5290420,2133136)}qt(i+13,e-6,6,4.8,4,.31,!0),wn(i,e,25,17,170,5,!1,(n,s)=>Mt((n-i)/17,(s-e)/11)>1)}function mm(){let i=1016,e=491;for(let[t,n,s]of[[-7,0,.2],[2,-5,.14],[9,4,-.1],[0,9,.13],[-11,9,1.6]])qt(i+t,e+n,7,4.5,3.8,s);wn(i,e,28,20,100,4.6,!1,(t,n)=>Mt(t-i,n-e)>17),wn(i,e,20,16,64,6.5,!0,(t,n)=>Mt(t-i,n-e)>11);for(let[t,n]of[[-3,2],[9,-3],[-11,-6],[5,8]])js(i+t,e+n,7,!0)}function ym(){for(let i=0;i<2600;i++){let e=Ls===1?724+St()*472:438+St()*1044,t=74+St()*931;!ul(e,t)||Bt(e,t)<10||St()>.32+.32*He(e*.16)*He(t*.18)||js(e,t,Ve(1.7,4),!1,!0)}Ls===1&&(wn(1097,207,49,68,420,5.7,!1,(i,e)=>ul(i,e)),wn(1007,559,46,30,435,3.6,!1,(i,e)=>![[1007,555,14],[984,562,7.3],[1029,568,8]].some(([t,n,s])=>Mt(i-t,e-n)<s)))}function xm({x:i,z:e,kind:t}){let n=Cs(i,e),s=Ls?1:.69;br(i,e,34*s,24*s,.42);let r=(a,o=32,c=23)=>wn(i,e,o*s,c*s,a,5.1*s,!1,(l,u)=>Mt((l-i)/(o*s),(u-e)/(c*s))>.67);if(t==="hill"||t==="cone")wn(i,e,42*s,28*s,245,6.2*s,!1,(a,o)=>t!=="cone"||Mt(a-i,o-e)>12),t==="hill"&&qt(i+2,e+2,7,4,4,-.3,!0);else if(t==="tea"||t==="coffee"){for(let a=0;a<9;a++)for(let o=-12;o<12;o++){let c=i+o*1.72*s,l=e+(a*3.7-15-.03*o*o+2*He(o*.27))*s;if(c>i+5*s&&l<e-6*s)continue;let u=Bt(c,l);Nn(c,u-.45,l,2.3*s,2.46*s,1.54*s,Kn(t==="tea"?[8495945,6128186,10266950]:[5010484,3631430,6850362])),t==="coffee"&&St()<.46&&Nn(c,u+1.24*s,l+.44*s,.64*s,1.02*s,.54*s,12335397,5)}qt(i+12*s,e-10*s,13*s,7*s,5*s,.05),qt(i+20*s,e-5*s,6*s,4*s,3.6*s,1.6),r(64)}else if(t==="lake"||t==="spring"){if(jo(i,e,n+.34,t==="lake"?24*s:13*s,t==="lake"?14*s:9*s,6665649,2787479),t==="lake"){for(let a=0;a<36;a++){let o=St()*ei,c=Ve(.5,1);Nn(i+21*Qe(o)*c*s,n+.2,e+12*He(o)*c*s,3*s,1.5*s,2*s,Kn([9411908,10072938,11122533]))}fl(i-8*s,e+4*s,n+.76,22*s,2*s,1.5*s),qt(i+4*s,e+4*s,7*s,6*s,4*s,0,!0,n+.52)}else{for(let a=0;a<32;a++){let o=ei*a/32;Nn(i+13*s*Qe(o),n-.3,e+9*s*He(o),2*s,Ve(1.5,3)*s,2*s,Kn([Tr,13806202,10653557]))}qt(i+17*s,e-6*s,7*s,5*s,4*s,.27,!0)}r(92)}else if(t==="bridge"){jo(i,e,n+.24,9*s,17*s),fl(i,e,n+1.77,41*s,3.5*s,2.15*s);for(let a of[-1,1])for(let o of[-1,1]){let c=i+a*14*s,l=e+o*2*s;ti(c,n-.3,l,1.8*s,14*s,1.6*s,12957853);for(let u=-10;u<10;u++){let h=d=>[i+d*2*s,n+(6+.039*d*d*4)*s,l];Ps(h(u),h(u+1),.23,.23,dm),kt(u)<7&&ti(i+2*u*s,n+3.2*s,l,.14,(3+.156*u*u)*s,.14,Rs)}}wn(i,e,33*s,15*s,64,5*s,!1,(a,o)=>kt(a-i)>15*s&&kt(o-e)>3*s)}else{let a=t==="tower"?5:2;for(let o=0;o<a;o++)qt(i,e,(14-o*2)*s,(9-o*1.4)*s,4.6*s,0,o>0,n+o*6.2*s);for(let o of[-1,1])for(let c=-1;c<2;c++)qt(i+o*15*s,e+c*9*s,Ve(6,9)*s,5*s,Ve(3,5)*s,.12*c);r(86)}}function Th(i){hl.length=dl.length=wo.length=Lo.length=0,ym(),Ls===1?(mm(),gm(),Mm(),fm()):Sn.forEach(xm);let e=new Rt;e.setAttribute("position",new mt(wo,3)),e.setAttribute("color",new mt(Lo,3)),e.computeVertexNormals();let t=new Nt(e,new lr({vertexColors:!0,side:Ft,flatShading:!0}));t.name="\u817E\u51B2 \xB7 \u5C71\u6797\u6751\u9547",i.add(t);let n=new Rt;n.setAttribute("position",new mt(hl,3)),n.setAttribute("color",new mt(dl,3));let s=new Pt({vertexColors:!0,side:Ft,uniforms:{time:{value:0}},vertexShader:"varying vec3 tint;varying vec3 at;void main(){at=position;tint=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 tint;varying vec3 at;uniform float time;
 void main(){float waves=sin(at.z*4.2+sin(at.x*1.3+time*.88)+time*.75)*.53+.47*sin(at.x*.7-at.z*5.+time*.55);gl_FragColor=vec4(tint+smoothstep(.73,1.,waves)*.16,1.);
 #include <colorspace_fragment>
 }`});i.add(new Nt(n,s));let r=new pr(16772560,1.9);return r.position.set(-50,100,-30),i.add(r,new fr(16775658,11586223,1.86)),wo.length=Lo.length=0,s}var zt={names:["\u4FDD\u5C71\u5168\u57DF","\u817E\u51B2\u5E02","\u9686\u9633\u533A","\u9F99\u9675\u53BF","\u65BD\u7538\u53BF","\u660C\u5B81\u53BF"],maps:[null,null,null,null,null,null],records:[{id:"b1-1",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5927\u5730\u8336\u6D77\u5E03\u83B1\u6069\u5496\u5561\u9986",address:"\u817E\u51B2\u5E02\u6E05\u6C34\u4E61\u9A7C\u5CF0\u6751\u865E\u5BB6\u8425\u65B0\u6751\u9A7C\u5CF0\u660E\u5FB7\u5C0F\u5B66\u76F4\u884C500\u7C73",hours:"9:00-19:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u53E4\u6CD5\u5496\u5561",description:"",price:"30",nearby:`\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED
\u53F8\u83AB\u62C9`,notes:"",photos:["b1-1-0","b1-1-1","b1-1-2"],x:1001,y:761,i:1,k:2,n:1,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-2",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"YLK\u4E91\u5357\u5C0F\u7C92\u5496\u5561.\u4E91\u91CC\u5496\uFF08\u4E00\u53F7\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5927\u77F3\u5DF7\uFF0C\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u666F\u533A(\u5927\u77F3\u5DF7\u5357)",hours:"9:00-22:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u516C\u5171\u4EA4\u901A\u3001\u6B65\u884C\u3001\u6EF4\u6EF4\u6253\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u67E0\u6AAC\u51B0\u5496\u3001dirty  dirty\u3001\u5496\u5561\u51B0\u6C99\u3001\u5496\u5561\u96EA\u7CD5\u3001\u624B\u51B2\u5496\u5561",description:"\u4E91\u5357\u7279\u8272\u7CBE\u54C1\u5C0F\u7C92\u5496\u5561\uFF0C\u81EA\u5BB6\u79CD\u690D\u3001\u70D8\u7119\uFF0C\u98CE\u5473\u7EAF\u6B63\uFF0C\u5496\u5561\u53E3\u611F\u5177\u6709\u8BB0\u5FC6\u6027",price:"46",nearby:"\u5F2F\u697C\u5B50\u535A\u7269\u9986\u3001\u767E\u5E74\u83DC\u8857\u3001\u5BF8\u6C0F\u5B97\u7960\u3001\u6D17\u8863\u4EAD\u3001\u7530\u56ED\u98CE\u5149",notes:"YLK\xB7\u4E91\u91CC\u5496\u5561\uFF0C10\u591A\u5E74\u6765\u4E13\u6CE8\u4E8E\u9AD8\u54C1\u8D28\u7684\u4E91\u5357\u7CBE\u54C1\u5496\u5561\u3002\u4ECE\u5496\u5561\u79CD\u690D~\u751F\u8C46\u5904\u7406~\u70D8\u7119~\u51FA\u54C1\uFF0C\u628A\u4E00\u676F\u4F18\u8D8A\u7684\u5496\u5561\u5448\u73B0\u4E8E\u5BA2\u4EBA\u9762\u524D\u3002\u5E84\u56ED\u79CD\u690D\u7684\u5496\u5561\u53EA\u4F9B\u81EA\u8425\u5E97\u4F7F\u7528\u53CA\u9500\u552E\uFF0C\u628A\u5496\u5561\u7684\u54C1\u8D28\u653E\u5728\u7B2C\u4E00\u4F4D\u3002",photos:["b1-2-0","b1-2-1","b1-2-2","b1-2-3","b1-2-4","b1-2-5","b1-2-6","b1-2-7"],x:906,y:735,i:1,k:2,n:2,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-3",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u9AD8\u9ECE\u8D21\u5C71\u5496\u5561\u9986",address:"\u817E\u51B2\u5E02\u6E05\u6C34\u9547\u6E05\u6C34\u6751\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED",hours:"8:30-20:30",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u3001\u6253\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u53CC\u4EBA\u4E0B\u5348\u8336\u5957\u9910",description:"\u4E24\u676F\u624B\u51B2\u5496\u5561\uFF0C\u4FDD\u8BC1\u4E86\u5496\u5561\u7684\u539F\u6C41\u539F\u5473\uFF0C\u8FD8\u6709\u751C\u70B9\u6C34\u679C\u3001\u62AB\u8428\u7B49",price:"50\u5143/\u4EBA",nearby:`\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED
\u53F8\u83AB\u62C9
\u70ED\u6D77\u666F\u533A`,notes:"\u8DDD\u79BB\u673A\u573A\u4E00\u516C\u91CC\uFF0C\u57CE\u533A9\u516C\u91CC\uFF0C\u5728\u56FD\u5BB6AAAA\u7EA7\u65C5\u6E38\u666F\u533A\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED\u5185",photos:["b1-3-0","b1-3-1","b1-3-2","b1-3-3"],x:1040,y:798,i:1,k:2,n:3,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-4",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6570\u6570\u4E66\u5C40\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u6C34\u7893\u675167\u53F7\uFF0C\u6570\u6570\xB7\u4E66\u5C40\u4EAB\u9605\u6E29\u6CC9\u9152\u5E97(\u548C\u987A\u5E97)",hours:"8:00-22:30",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u6253\u8F66\u76F4\u8FBE\uFF0C\u9A7E\u8F66\u9009\u62E9\u5C31\u8FD1\u505C\u8F66\u573A\u53EF\u4EE5\u505C\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u6C64\u529B\u7F8E\u5F0F",description:"\u96C6\u5496\u5561\u5385\u3001\u6C11\u5BBF\u3001\u4E66\u5E97\u4E3A\u4E00\u4F53\uFF0C\u666F\u8272\u4F18\u7F8E",price:"30",nearby:"\u548C\u987A\u53E4\u9547\u3001\u6EC7\u897F\u6297\u6218\u7EAA\u5FF5\u9986\u3001\u70ED\u6D77\u516C\u56ED\u3001\u53F8\u83AB\u62C9\u4F64\u65CF",notes:"",photos:["b1-4-0","b1-4-1","b1-4-2","b1-4-3"],x:894,y:691,i:1,k:2,n:4,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-5",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6000\u91CE\u5496\u5561\u9986\uFF08\u6765\u51E4\u5C71\uFF09",address:"",hours:"",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"",services:{"Wi-Fi":"",\u9910\u996E:"",\u505C\u8F66\u573A:"",\u5BA0\u7269\u53CB\u597D:"",\u56E2\u5EFA:""},product:"",description:"",price:"",nearby:"",notes:"",status:"\u88C5\u4FEE\u4E2D\uFF0C\u4E0D\u8425\u4E1A",photos:[],x:1021,y:744,i:1,k:2,n:5,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-6",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u4FDD\u5C71\u5E02\u5E03\u83B1\u6069\u65B0\u5BE8\u5496\u5561\u4E2D\u5FC3\u817E\u51B2\u5E78\u798F\u5496\u5561\u5206\u5E97\uFF08\u53F8\u83AB\u62C9\u5E78\u798F\u4E66\u5427\u5496\u5561\u5C4B\uFF09",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\uFF0C\u817E\u51B2\u6E05\u6C34\u4E2D\u5BE8\u53F8\u83AB\u62C9\u4F64\u65CF\u6751",hours:"2023.11.20",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u8DDD\u817E\u51B2\u57CE13\u516C\u91CC\uFF0C\u53EF\u81EA\u9A7E\u6216\u6E05\u6C34\u5BA2\u8FD0\u8F66\u5230\u8FBE",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u5F0F\u5496\u5561\uFF0C\u62FF\u94C1\uFF0C\u6469\u5361",description:"\u73AF\u5883\u4F18\u96C5\uFF0C\u53E3\u5473\u7EAF\u771F\uFF0C\u624B\u5DE5\u5236\u4F5C\uFF0C\u6D53\u800C\u4E0D\u82E6\uFF0C\u9999\u800C\u4E0D\u70C8\uFF0C\u679C\u5473\u9187\u5408",price:"30",nearby:"\u5496\u5561\u9986\u4F4D\u4E8E\u53F8\u83AB\u62C9\u666F\u533A\uFF0C\u8DDD\u70ED\u6D775A\u7EA7\u666F\u533A7\u516C\u91CC\u3001\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED3\u516C\u91CC",notes:"",photos:["b1-6-0","b1-6-1","b1-6-2"],x:911,y:786,i:1,k:2,n:6,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-7",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u592A\u8C61\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u817E\u8D8A\u8DEF\u817E\u8D8A\u53E4\u9547\u6EE8\u6CB3\u5C0F\u533A119\u53F7\u897F1\u95E8\u5185\uFF0C\u592A\u8C61\u5496\u5561(\u817E\u8D8A\u53E4\u9547\u5E97)",hours:"9:30-21:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u5E02\u533A\u5185\uFF0C\u53EF\u81EA\u9A7E\uFF0C\u4E58\u5750\u516C\u4EA4\uFF0C\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5927\u4F17\uFF0C\u7F8E\u56E2\u90FD\u6709",description:"\u4E2D\u5F0F\u53E4\u8272\u53E4\u9999\uFF0C\u73AF\u5883\u4F18\u7F8E\u2026",price:"30",nearby:"\u53E0\u6C34\u6CB3\u7011\u5E03\uFF0C\u548C\u987A\u53E4\u9547\uFF0C\u7535\u5B50\u7EAA\u5FF5\u9986",notes:"",photos:["b1-7-0","b1-7-1","b1-7-2","b1-7-3","b1-7-4","b1-7-5","b1-7-6","b1-7-7"],x:1028,y:711,i:1,k:2,n:7,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-8",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6BD4\u987F\u5496\u5561\u548C\u987A\u5C0F\u5DF7\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u5C0F\u5DF7(\u9020\u7EB8\u535A\u7269\u9986\u65C1)\uFF0C\u6BD4\u987F\u5496\u5561(\u548C\u987A\u53E4\u9547\u5E97)",hours:"9:00-21:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u90FD\u65B9\u4FBF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u65E0",description:"\u548C\u987A\u6700\u7F8E\u89C2\u666F\u5496\u5561\u5385",price:"40",nearby:"\u56FE\u4E66\u9986\uFF0C\u91CE\u9E2D\u6E56\uFF0C\u603B\u5175\u5E9C\u7B49",notes:"",photos:["b1-8-0","b1-8-1","b1-8-2","b1-8-3","b1-8-4","b1-8-5","b1-8-6","b1-8-7","b1-8-8"],x:920,y:707,i:1,k:2,n:8,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-9",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"YLK\xB7\u4E91\u91CC\u5496\u4E91\u5357\u5C0F\u7C92\u5496\u5561\uFF08\u4E8C\u53F7\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5BF8\u5BB6\u6E7E\u6C34\u7893\u793E\u533A\u4E0A2\u5C0F\u7EC459\u53F7",hours:"9:20-22:00",awards:"\u65E0",travel:"\u90FD\u53EF\u4EE5",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u4E91\u91CC\u5496\u5496\u5561\u9986",description:"\u6B63\u5B97\u4E91\u5357\u5C0F\u7C92\u5496\u5561",price:"30",nearby:"\u706B\u5C71\u70ED\u6D77",notes:"\u65E0",photos:["b1-9-0","b1-9-1"],x:943,y:658,i:1,k:2,n:9,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-10",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"YLK\u4E91\u91CC\u5496\u7CBE\u54C1\u5496\u5561\u9986(\u4E09\u53F7\u5E97)",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u674E\u5BB6\u5DF729\u53F7(\u8FD1\u548C\u987A\u53E4\u9547\u56FE\u4E66\u9986)",hours:"09:00-22:00",awards:"\u65E0",travel:"\u516C\u5171\u4EA4\u901A\uFF0C\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u53EF\u4EE5\u54C1\u5C1D\u6B63\u5B97\u4E91\u5357\u5C0F\u7C92\u5496\u5561\uFF0C\u5957\u9910\u6682\u65E0",description:"\u81EA\u5DF1\u79CD\u690D\uFF0C\u81EA\u5DF1\u70D8\u7119",price:"45",nearby:"\u548C\u987A\u56FE\u4E66\u9986\uFF0C\u548C\u987A\u53CC\u8679\u6865\uFF0C\u548C\u987A\u5C0F\u5DF7",notes:"",photos:["b1-10-0","b1-10-1","b1-10-2","b1-10-3"],x:883,y:720,i:1,k:2,n:10,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-11",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"YLK\u4E91\u91CC\u5496\xB7\u9690\u5C45\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u674E\u5BB6\u5DF7\uFF0CYLK\u4E91\u91CC\u5496\xB7\u9690\u5C45\u5E97",hours:"9:30-20:00",awards:"\u65E0",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u5927\u4F17\u70B9\u8BC4",description:"\u5496\u5561\u7279\u8272\u548C\u666F",price:"70",nearby:"\u91CE\u9E2D\u6E56",notes:"",photos:["b1-11-0","b1-11-1","b1-11-2","b1-11-3","b1-11-4","b1-11-5","b1-11-6","b1-11-7","b1-11-8","b1-11-9"],x:894,y:665,i:1,k:2,n:11,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-12",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u70E8\u5C1A\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u4E0B\u7EEE\u7F57\u793E\u533A\u5DE6\u6240\u8425\u5C0F\u533A\uFF0C\u70E8\u5C1A\u5496\u5561",hours:"9:00-9:00",awards:"\u7814\u5B66\u57FA\u5730",travel:"\u516C\u4EA4\u8F66\u53EF\u5750\u70ED\u6D77\u4E13\u7EBF\uFF0C\u81EA\u9A7E\uFF0C\u51FA\u79DF\u5747\u53EF\u4EE5",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6296\u97F3",description:"\u70E8\u5C1A\u5496\u5561\u573A\u5730\u5BBD\uFF0C\u73AF\u5883\u597D\uFF0C\u5929\u7136\u6C27\u5427\uFF0C\u6536\u8D39\u5408\u7406\u3002\u662F\u4E00\u5BB6\u5496\u5561\u5DE5\u5382\u5E97\uFF0C\u62E5\u6709\u4F18\u8D28\u4E00\u624B\u8D27\u6E90\u3002\u5496\u5561\u5355\u54C1\u8C46\u3001\u62FC\u914D\u8C46\u6279\u53D1\u3001\u96F6\u552E\u517C\u8425\uFF0C\u676F\u996E\u79CD\u7C7B\u9F50\u5168",price:"10",nearby:"\u98DE\u864E\u516C\u56ED\u3001\u70ED\u6D77\u666F\u533A",notes:"",photos:["b1-12-0","b1-12-1","b1-12-2","b1-12-3","b1-12-4","b1-12-5","b1-12-6","b1-12-7","b1-12-8","b1-12-9"],x:1030,y:684,i:1,k:2,n:12,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-13",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u74E6\u732B\u5496\u5561\u6587\u5316\u7A7A\u95F4",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u739B\u5FA1\u8C37\uFF0C\u74E6\u732B\u5496\u5561\u6587\u5316\u7A7A\u95F4",hours:"09:00-21:00",awards:"\u817E\u51B2\u9910\u7F8E\u534F\u4F1A\u4F1A\u5458\u5355\u4F4D",travel:"11\u8DEF\u516C\u4EA4\u8F66\u76F4\u8FBE\uFF0C\u81EA\u9A7E\u9996\u9009",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"98\u5143\uFF5E688\u5143\u5957\u9910\uFF0C\u5927\u4F17\u70B9\u8BC4\u3001\u7F8E\u56E2\u56E2\u8D2D",description:"\u6587\u5316\u6C1B\u56F4\u6D53\u90C1\u3001\u7F8E\u5B66\u7A7A\u95F4\u3001\u73AF\u5883\u4F18\u7F8E\u3001\u4F11\u95F2\u653E\u677E\u3001\u53EF\u5F00\u5C55\u56E2\u5EFA\u6D3B\u52A8\u3001\u4EB2\u5B50\u6D3B\u52A8\u7B49\u96C6\u4F53\u6D3B\u52A8",price:"42",nearby:"\u60A6\u693F\u6E29\u6CC9\u3001\u6E38\u6CF3\u9986\u3001\u9647\u4E0B\u6EAA\u3001\u5357\u91CE\u7EAA",notes:"",photos:["b1-13-0","b1-13-1","b1-13-2","b1-13-3","b1-13-4","b1-13-5","b1-13-6","b1-13-7","b1-13-8"],x:1062,y:578,i:1,k:2,n:13,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-14",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5320\u5FC3\u5561\u8BED",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5DE5\u4E1A\u56ED\u533A\u8302\u6052\u8DEF6\u53F7(\u675C\u9E43\u738B\u68EE\u6797\u6E29\u6CC9\u8317\u73E0\u96C5\u96C6\u9662\u5185)\uFF0C\u8317\u73E0\u96C5\u96C6",hours:"9:00-22:00",awards:"\u65E0",travel:"\u8DDD\u817E\u51B2\u5E02\u533A\u4E94\u516C\u91CC\uFF0C\u53EF\u81EA\u9A7E\u53EF\u4E58\u5750\u516C\u4EA4\u6C7D\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6682\u65E0",description:"\u73AF\u5883\u6E05\u5E7D\uFF0C\u53EF\u6CE1\u6E29\u6CC9\uFF0C\u5403\u4F4F\u884C\u4E8E\u4E00\u4F53",price:"22",nearby:"\u675C\u9E43\u738B\u53E4\u6728\u535A\u89C8\u56ED\uFF0C\u548C\u987A\u53E4\u9547",notes:"\u65E0",photos:["b1-14-0","b1-14-1"],x:1052,y:699,i:1,k:2,n:14,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-15",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u53E4\u5496\u5496\u5561\u4F11\u95F2\u4E2D\u5FC3",address:"\u4E91\u5357\u7701\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u817E\u51B2\u5343\u91CC\u8D70\u5355\u9A91\u6E29\u6CC9\u9152\u5E9705\u53F7\u5546\u94FA\uFF0C\u53E4\u5496coffee",hours:"10:00-21:30",awards:"\u65E0",travel:"\u6709\u505C\u8F66\u4F4D\uFF0C\u65B9\u4FBF\u505C\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u4E91\u5357\u672C\u571F \u624B\u51B2\u5496\u5561",description:"\u7ECF\u5178\u4F20\u7EDF\u5496\u5561 \u5496\u5561\u79CD\u7C7B\u4E30\u5BCC \u7231\u5496\u4EBA\u58EB\u6B22\u8FCE\u54C1\u5C1D",price:"32",nearby:"\u4E09\u6865\u5E7F\u573A",notes:"",photos:["b1-15-0","b1-15-1","b1-15-2","b1-15-3"],x:1053,y:669,i:1,k:2,n:15,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-16",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5982\u590F\u800C\u81F3\u5496\u5561\u9986",address:"\u4E91\u5357\u7701\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u4E1C\u5C71\u793E\u5C45\u6C11\u59D4\u5458\u4F1A\u9AD8\u9ECE\u8D21\u56FD\u9645\u5065\u5EB7\u65C5\u5C45\u5C0F\u9547\u5546\u4E1A\u8857Z6\u53F7\uFF0C\u5982\u590F\u800C\u81F3\u5496\u5561\u9986",hours:"10:00\u201422:00",awards:"\u65E0",travel:"\u4E58\u5750\u516C\u5171\u4EA4\u901A\u6216\u81EA\u9A7E\u81F3\u9AD8\u9ECE\u8D21\u56FD\u9645\u65C5\u6E38\u57CE",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2\u3001\u6296\u97F3\u3001\u5927\u4F17\u70B9\u8BC4\u5355\u4EBA\u9910\u3001\u53CC\u4EBA\u9910\u3001\u4E09\u4EBA\u9910",description:"\u73AF\u5883\u8212\u9002\u4F18\u7F8E\u3001\u5496\u5561\u597D\u559D",price:"30",nearby:"\u6B22\u4E50\u6E56\u3001\u7FE1\u7FE0\u535A\u7269\u9986\u3001\u68A6\u5E7B\u817E\u51B2\u5927\u5267\u9662",notes:"",photos:["b1-16-0","b1-16-1","b1-16-2"],x:1110,y:684,i:1,k:2,n:16,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-17",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u8001\u6C88\u5496\u5561\u9152\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\uFF0C\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u666F\u533A",hours:"13:30-16:30",awards:"\u65E0",travel:"\u7F51\u7EA6\u8F66\u53EF\u76F4\u8FBE",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u7279\u8C03\u5496\u5561",description:"\u7279\u8C03\u5496\u5561/\u624B\u51B2\u5496\u5561",price:"38",nearby:"\u548C\u987A\u53E4\u9547",notes:"",photos:["b1-17-0","b1-17-1"],x:887,y:755,i:1,k:2,n:17,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-18",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5F97\u74DC\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u4E1C\u65B9\u8DEF\uFF0C\u817E\u51B2\u5E02\u9AD8\u9ECE\u8D21\xB7\u56FD\u9645\u65C5\u6E38\u57CE\u897F\u5357(\u4E1C\u65B9\u8DEF\u5357)",hours:"11:00-19:00",awards:"\u65E0",travel:"\u4EA4\u901A\u4FBF\u5229\uFF0C\u505C\u8F66\u65B9\u4FBF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561",description:"\u7279\u8272\u5496\u5561\u8C46\uFF0C\u6BCF\u4E00\u6B3E\u90FD\u503C\u5F97\u54C1\u5C1D",price:"35",nearby:"\u4E1C\u5C71\u8349\u573A\uFF0C\u9AD8\u5C14\u592B\u7403\u573A",notes:"",photos:["b1-18-0","b1-18-1","b1-18-2","b1-18-3","b1-18-4","b1-18-5","b1-18-6"],x:1073,y:715,i:1,k:2,n:18,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-19",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u83AF\u6A52\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u5C0F\u83DC\u8857\u5C45\u6C11\u59D4\u5458\u4F1A\u7B2C7\u7EC461\u53F7\uFF0C\u83AF\u6A52\u5496\u5561\u58F9\u53F7\u5E97",hours:"09:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2\u5957\u9910",description:"\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u53EF\u4EE5\u4EA4\u6D41\u5B66\u4E60\u548C\u4E86\u89E3\u4E91\u5357\u5496\u5561\uFF0C\u80FD\u4F53\u9A8C\u53CA\u4E92\u52A8\u3002",price:"16",nearby:"\u548C\u987A\u53E4\u9547\uFF0C\u67CF\u8054\u6E29\u6CC9",notes:"",photos:["b1-19-0","b1-19-1"],x:868,y:697,i:1,k:2,n:19,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-20",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u83AF\u6A52\u5496\u5561\u8D30\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u6C34\u7893\u6751\u793E\u533A\u4E0A\u4E09\u793E51\u53F7\uFF0C\u53E4\u6708\u8F69\u624B\u5DE5\u9C9C\u82B1\u997C\u4F53\u9A8C\u9986(\u548C\u987A\u53E4\u9547\u4E8C\u5E97)",hours:"09:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u516C\u4EA4",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5927\u4F17\u70B9\u8BC4",description:"\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u4E92\u52A8\u6027\u5F3A\uFF0C\u9AD8\u54C1\u8D28\u4E91\u5357\u7CBE\u54C1\u5496\u5561\u8C46",price:"18",nearby:"\u548C\u987A\u53E4\u9547\uFF0C\u67CF\u8054\u6E29\u6CC9",notes:"\u53E4\u6708\u8F69\u9C9C\u82B1\u997C\u70B9\u65C1\u8FB9",photos:["b1-20-0","b1-20-1","b1-20-2","b1-20-3","b1-20-4"],x:864,y:740,i:1,k:2,n:20,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-21",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u83AF\u6A52\u5496\u5561\u53C1\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u5C0F\u83DC\u8857\u5C45\u6C11\u59D4\u5458\u4F1A\u7B2C7\u7EC461\u53F7\uFF0C\u83AF\u6A52\u5496\u5561\u58F9\u53F7\u5E97",hours:"09:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u516C\u4EA4",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2",description:"\u53E4\u9547\u5185\u6027\u4EF7\u6BD4\u6700\u9AD8\u7684\u5496\u5561\u5E97\uFF0C\u4E09\u697C\u53EF\u8FDC\u773A\u53E4\u9547\uFF0C\u53E4\u9547\u5185\u6700\u5177\u6027\u4EF7\u6BD4\u7684\u4E91\u5357\u7CBE\u54C1\u5C0F\u7C92\u5496\u5561",price:"18",nearby:"\u548C\u987A\u53E4\u9547\uFF0C\u67CF\u8054\u6E29\u6CC9",notes:"",photos:["b1-21-0","b1-21-1","b1-21-2"],x:868,y:669,i:1,k:2,n:21,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-22",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u83AF\u6A52\u5496\u5561\u4F0D\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5C0F\u8C61\u5496\u5561(\u5927\u77F3\u5DF7)\uFF0C\u83AF\u6A52\u5496\u5561\u4F0D\u53F7\u5E97",hours:"09:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u516C\u4EA4",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2",description:"\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u53EF\u73A9\u6027\u5927\uFF0C\u4E91\u5357\u9AD8\u6027\u4EF7\u6BD4\u7CBE\u54C1\u5C0F\u7C92\u5496\u5561\uFF0C\u4E00\u697C\u662F\u514D\u8D39\u4F53\u9A8C\u533A",price:"18",nearby:"\u548C\u987A\u53E4\u9547\uFF0C\u67CF\u8054\u6E29\u6CC9",notes:"",photos:["b1-22-0","b1-22-1","b1-22-2","b1-22-3","b1-22-4"],x:1076,y:686,i:1,k:2,n:22,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-23",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u674E\u4E0D\u62FF\u94C1\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u6052\u76CA\u4E1C\u5C71\u56FD\u9645\u5EB7\u517B\u5EA6\u5047\u533A\uFF0C\u51A0\u4E91\u53F0.\u674E\u4E0D\u62FF\u94C1\u5496\u5561",hours:"10:00-22:00",awards:"\u65E0",travel:"\u4E1C\u5C71\u8349\u539F\u81EA\u9A7E\u6216\u5F92\u6B65\u81F3\u9AD8\u5C71\u8336\u5CAD\u7AD9\u674E\u4E0D\u62FF\u94C1\u51A0\u4E91\u53F0\u5496\u5561",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u4E94\u79CD\u4E0D\u540C\u5904\u7406\u6CD5\u7CBE\u54C1\u624B\u51B2\u5496\u5561",description:"\u7CBE\u54C1\u4E91\u5357\u5C0F\u7C92\u5496\u5561\uFF0C\u540C\u4E00\u53EA\u8C46\u5B505\u79CD\u4E0D\u540C\u5904\u7406\u6CD5\uFF0C\u76F4\u89C2\u611F\u53D7\u4E0D\u540C\u5904\u7406\u6CD5\u5E26\u6765\u7684\u4E0D\u540C\u98CE\u5473\u3002",price:"60",nearby:"\u4E1C\u5C71\u8349\u539F",notes:"",photos:["b1-23-0","b1-23-1","b1-23-2","b1-23-3","b1-23-4","b1-23-5","b1-23-6","b1-23-7","b1-23-8","b1-23-9"],x:1109,y:734,i:1,k:2,n:23,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-24",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u76EE\u6C90\u6DA7",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u817E\u51B2\u9E1F\u9E23\u6DA7\u68EE\u6797\u9910\u5385\u91CC\u9762\uFF0C\u76EE\u6728\u6DA7",hours:"11:30-20:00",awards:"\u6CA1\u6709",travel:"\u5BFC\u822A\u81F3\u76EE\u6C90\u6DA7",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u5361\u5E1D\u59C6\u5496\u5561\u8C46\uFF0C\u6696\u53E3\u59DC\u9EC4\u8349\u672C\u8336\uFF0C\u6842\u9999\u7EA2\u989C\u996E",description:"\u73AF\u5883\u5B9C\u4EBA\uFF0C\u662F\u4E2A\u653E\u677E\u4F11\u606F\u7684\u597D\u53BB\u5904",price:"30",nearby:"\u4E1C\u5C71\u8349\u539F",notes:"",photos:["b1-24-0","b1-24-1","b1-24-2","b1-24-3"],x:1101,y:709,i:1,k:2,n:24,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-25",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u7A3B\u7530\u5C7F\u4F60\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5341\u5B57\u8DEF\u793E\u533A11\u7EC452\u53F7\uFF0C\u5C7F\u542B\u8BBE\u8BA1\u5E08\u5EA6\u5047\u9152\u5E97",hours:"9:00-21:00",awards:"\u65E0",travel:"\u8DDF\u636E\u9AD8\u5FB7\u5730\u56FE\u5BFC\u822A\u53EF\u4EE5\u81EA\u9A7E\u5230\u5E97\u95E8\u53E3",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5361\u5E03\u5947\u8BFA",description:"\u5496\u5561\u9999\u9187\uFF0C\u53E3\u611F\u7EF5\u5BC6\u6D53\u90C1",price:"18.8",nearby:"\u767E\u5E74\u5C0F\u83DC\u8857\uFF0C\u4E2D\u5929\u5BFA",notes:"",photos:["b1-25-0","b1-25-1"],x:849,y:717,i:1,k:2,n:25,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-26",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5C7F\u4F60\u5496\u5561\u4F53\u9A8C\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u5341\u5B57\u8DEF\u793E\u533A\u5C45\u6C11\u59D4\u5458\u4F1A\u4F1A\uFF0C\u5C7F\u4F60\u5496\u5561\u4F53\u9A8C\u9986",hours:"9:00-10:00",awards:"\u65E0",travel:"\u6B65\u884C:\u53CC\u8679\u6865\u8FDB\u6765\u53F3\u8F6C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7126\u7CD6\u62FF\u94C1",description:"\u53E3\u611F\u4E30\u5BCC\uFF0C\u5507\u9F7F\u7559\u9999",price:"20",nearby:"\u53CC\u8679\u6865\uFF0C\u6D17\u8863\u4EAD\uFF0C\u5C0F\u6CB3\u8FB9\uFF0C\u9EA6\u7530",notes:"",photos:["b1-26-0","b1-26-1"],x:878,y:643,i:1,k:2,n:26,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-27",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u559C\u4E0A\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u7FE1\u7FE0\u4E1C\u8DEF\uFF0C\u817E\u51B2\u6C38\u5174\u8D22\u5BCC\u4E2D\u5FC3(\u7FE1\u7FE0\u4E1C\u8DEF\u5357)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u6240\u6709\u4EA4\u901A\u516C\u5177\u90FD\u53EF\u4EE5",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6682\u65F6\u6CA1\u6709",description:"\u4E00\u53E3\u80FD\u8BA9\u4F60\u7A7F\u8D8A\u4E1C\u5357\u4E9A\u7684\u611F\u89C9",price:"10",nearby:"\u6765\u98CE\u5C71",notes:"",photos:["b1-27-0","b1-27-1"],x:1099,y:760,i:1,k:2,n:27,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-28",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5496\u718F",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u4E0A\u7EEE\u7F57\u793E\u533A\u5C40\u6C11\u59D4\u5458\u4F1A\u53CC\u5761\u5C0F\u533A\u51E4\u9E93\u7554\u6EC7\u6E6B\u82D1D2-15\u53F7\uFF0C\u96C5\u9999\u9601\u996D\u5E97",hours:"10:00-21:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7279\u8C03",description:"\u72EC\u7279",price:"30",nearby:"\u65E0",notes:"",photos:["b1-28-0","b1-28-1","b1-28-2"],x:1073,y:764,i:1,k:2,n:28,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-29",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u90E8\u843D\u6742\u8D27\u94FA\u4E0E\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u9547\u5341\u5B57\u8DEF\u793E\u533A\u4E03\u7EC460\u53F7\uFF0CNomad\u90E8\u843D\u6742\u8D27\u94FA\u4E0E\u5496\u5561",hours:"10:00-22:00",awards:"\u5927\u4F17\u70B9\u8BC4\u548C\u987A\u53E4\u9547\u8D2D\u7269\u597D\u8BC4\u699Ctop3",travel:"\u8BE6\u89C1\u5927\u4F17\u70B9\u8BC4\u6216\u5C0F\u7EA2\u4E66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u54E5\u4F26\u6BD4\u4E9A\u624B\u51B2\u5496\u5561",description:"\u73AF\u5883\u597D\uFF0C\u5496\u5561\u597D",price:"100",nearby:"\u767E\u5E74\u5C0F\u83DC\u8857",notes:"",photos:["b1-29-0","b1-29-1","b1-29-2","b1-29-3","b1-29-4","b1-29-5","b1-29-6","b1-29-7","b1-29-8"],x:919,y:603,i:1,k:2,n:29,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-30",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5E7B\u8BED\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u6587\u7B14\u8857\uFF0C\u817E\u51B2\u6C38\u5174\u8D22\u5BCC\u4E2D\u5FC3(\u6587\u7B14\u8857\u5317)",hours:"10:00-23:00",awards:"\u65E0",travel:"\u4EA4\u901A\u4FBF\u5229",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1\uFF0C\u9999\u7C73\u62FF\u94C1",description:"\u4E91\u5357\u7279\u8272",price:"20",nearby:"\u65E0",notes:"",photos:["b1-30-0","b1-30-1","b1-30-2","b1-30-3","b1-30-4"],x:1072,y:790,i:1,k:2,n:30,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-31",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u77F3\u69B4\u5496\u5561\uFF08\u548C\u987A\u53E4\u9547\u666F\u533A\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u53BF\u57CE\u897F\u53573\u516C\u91CC\u5904\u548C\u987A\u53E4\u9547\u666F\u533A\uFF0C\u77F3\u69B4\u5496\u5561(\u548C\u987A\u53E4\u9547\u666F\u533A\u5E97)",hours:"8:30-21:00",awards:"\u65E0",travel:"\u548C\u987A\u53E4\u9547\u666F\u533A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561",description:"\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561\u7279\u4EA7",price:"15",nearby:"\u548C\u987A\u53E4\u9547",notes:"",photos:["b1-31-0","b1-31-1"],x:844,y:761,i:1,k:2,n:31,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-32",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u4E00\u65B9\u900D\u9065\u5496\u5561\u9152\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5341\u5B57\u8DEF\u793E\u533A\u5341\u56DB\u675122\u53F7\uFF0C\u4E00\u65B9\u900D\u9065\u5496\u5561\u9152\u9986",hours:"9:00-23:00",awards:"\u65E0",travel:"\u548C\u987A\u53E4\u9547\uFF0C\u767E\u5E74\u83DC\u8857",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561\u5957\u9910",description:"\u5339\u914D\u4E0D\u540C\u70D8\u7119\u5EA6\u3001\u5904\u7406\u6CD5\uFF0C\u4E86\u89E3\u4E91\u5357\u5C0F\u7C92\u5496\u5561\u98CE\u5473",price:"30",nearby:"\u4E2D\u5929\u5BFA\uFF0C\u5343\u624B\u89C2\u97F3\u53E4\u6811\uFF0C\u91CE\u9E2D\u6E56\uFF0C\u5927\u6C34\u8F66",notes:"",photos:["b1-32-0","b1-32-1","b1-32-2","b1-32-3","b1-32-4","b1-32-5","b1-32-6"],x:945,y:601,i:1,k:2,n:32,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-33",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6587\u5496\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u6587\u5496\u9986(\u6613\u96C5\u5BA2\u6808\u5BF9\u9762)\uFF0C\u6587\u5496\u9986",hours:"10:00-18:30",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u65E0",description:"\u4E13\u6CE8\u505A\u7CBE\u54C1\uFF0C\u4E13\u6CE8\u505A\u7CBE\u54C1\u5496\u5561\uFF0CCOE\u524D5\u540D\uFF0C\u4E91\u5357\u4FDD\u5C71\u6F5E\u6C5F\u575D \u94C1\u76AE\u5361 \u6CE2\u65C1",price:"30",nearby:"\u91CE\u9E2D\u6E56",notes:"",photos:["b1-33-0","b1-33-1","b1-33-2","b1-33-3","b1-33-4","b1-33-5"],x:852,y:640,i:1,k:2,n:33,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-34",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5C0F\u5B87\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5927\u6865\u5DF7\uFF0C\u5C0F\u5B87\u5496\u5561\u5E84\u56ED",hours:"9:00-22:00",awards:"\u65E0",travel:"\u65E0",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u624B\u51B2\u5496\u5561",description:"\u80FD\u559D\u5230\u5496\u5561\u7684\u539F\u6C41\u539F\u5473",price:"9.9",nearby:"\u65E0",notes:"\u65E0",photos:["b1-34-0"],x:1006,y:606,i:1,k:2,n:34,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-35",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6C99\u575D\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u9AD8\u9ECE\u8D21\u5C71\u56FE\u4E66\u9986",hours:"11:00-20:00",awards:"\u65E0",travel:"\u81EA\u9A82\uFF0C\u8DDD\u817E\u51B2\u5E0250\u516C\u91CC",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561\u3001\u5496\u5561\u8C46",description:"\u4F4D\u4E8E\u9AD8\u9ECE\u8D21\u5C71\u811A\u4E0B\uFF0C\u73AF\u5883\u4F18\u96C5\uFF0C\u6709\u56FE\u4E66\u9986",price:"30",nearby:"\u5F25\u52D2\u5BFA\u3001\u9AD8\u9ECE\u8D21\u5C71\u5F92\u6B65\u65C5\u6E38\u666F\u533A\u3001\u5929\u53F0\u5C71\u3001\u4EBA\u5DE5\u79C3\u6749\u6797",notes:"",photos:["b1-35-0","b1-35-1","b1-35-2","b1-35-3","b1-35-4","b1-35-5","b1-35-6"],x:1128,y:706,i:1,k:2,n:35,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-36",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u767D\u8349\u575D\u76D2\u5B50\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u9A6C\u7AD9\u4E61\u767D\u8349\u575D\u6C34\u5E93\u65C1\uFF0C\u817E\u51B2\u76D2\u5B50",hours:"10:00-19:00",awards:"\u817E\u51B2\u76D2\u5B50\u5728\u5927\u4F17\u70B9\u8BC4\u4E0A\u8363\u83B7\u4FDD\u5C71\u5496\u5561\u5385\u597D\u8BC4\u7B2C\u4E00\u540D\uFF0C\u7F8E\u56E2\u4E0A\u8BC4\u5206\u5F88\u9AD8\uFF0C\u6296\u97F3\u548C\u5C0F\u7EA2\u4E66\u4E0A\u6D4F\u89C8\u91CF\u5F88\u591A",travel:"\u516C\u4EA4\u53CA\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"89\u5143\u53CC\u4EBA\u5957\u9910B\u300196\u5143\u53CC\u4EBA\u5957\u9910A\u3001169\u5143\u56DB\u4EBA\u5957\u9910",description:"\u6211\u4EEC\u9009\u7528\u7684\u8C46\u5B50\u662F\u4E91\u5357\u7684\u5C0F\u7C92\u5496\u5561\u6BCF\u4E00\u676F\u90FD\u662F\u73B0\u78E8\uFF0C\u5496\u5561\u5473\u7EAF\u6B63\uFF0C\u8BA9\u60A8\u7684\u4E00\u5929\u4E0E\u4F17\u4E0D\u540C\uFF0C\u54C1\u5473\u6211\u4EEC\u7684\u72EC\u7279\u63A8\u8350\u5957\u9910\uFF0C\u7ED9\u60A8\u7684\u4E00\u5929\u5E26\u6765\u80FD\u91CF\u4E0E\u6EE1\u8DB3",price:"49",nearby:"\u767D\u8349\u575D\u6C34\u5E93",notes:"",photos:["b1-36-0","b1-36-1","b1-36-2","b1-36-3","b1-36-4","b1-36-5","b1-36-6","b1-36-7","b1-36-8"],x:932,y:534,i:1,k:2,n:36,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-37",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u6816\u6728\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\uFF0C\u5341\u5B57\u8DEF\u6751",hours:"9:00-22:00",awards:"\u65E0",travel:"\u817E\u51B2\u5E02\u533A\u516D\u8DEF\u516C\u8F66\u8FBE\u666F\u533A\u5927\u95E8\u53E3\uFF0C\u6B65\u884C\u5BFC\u822A\u674E\u5BB6\u5DF7\u6816\u6728\u5496\u5561\u9986",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5957\u9910\u6682\u65E0",description:"\u7504\u9009\u4E91\u5357\u5C0F\u7C92\u5496\u5561\u8C46\uFF0C\u4EF7\u683C\u4EB2\u6C11\uFF0C\u54C1\u8D28\u4FDD\u8BC1",price:"20",nearby:"\u767E\u5E74\u5C0F\u83DC\u8857",notes:"",photos:["b1-37-0","b1-37-1","b1-37-2"],x:876,y:617,i:1,k:2,n:37,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-38",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5DE6\u5C71\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\uFF0C\u817E\u51B2\u5E02\u754C\u5934\u9547\u5409\u5BB6\u5BE8",hours:"10:30-19:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u8DDD\u817E\u51B2\u5E02\u53BF\u57CE60\u516C\u91CC",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561\u3001\u5496\u5561\u8C46",description:"\u725B\u68DA\u3001\u70E4\u70DF\u7A96\u6539\u9020\uFF0C\u9AD8\u9ECE\u8D21\u5C71\u81EA\u6709\u5496\u5561\u79CD\u690D\u3001\u52A0\u5DE5\u57FA\u5730\u3002",price:"40",nearby:"\u817E\u51B2\u754C\u5934\u624B\u6284\u53E4\u7EB8\u827A\u672F\u6751AA\u666F\u533A\uFF0C\u9AD8\u9ECE\u8D21\u5C71\u3001\u53E4\u6CD5\u9020\u7EB8\u535A\u7269\u9986\u3001\u975E\u9057\u53E4\u7EB8\u666F\u533A",notes:"",photos:["b1-38-0","b1-38-1","b1-38-2","b1-38-3","b1-38-4","b1-38-5","b1-38-6"],x:1101,y:786,i:1,k:2,n:38,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-39",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u4E50\u7684\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u674E\u5BB6\u5DF7\uFF0C\u548C\u987A\u53E4\u9547\u666F\u533A(\u674E\u5BB6\u5DF7)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u5C0F\u83DC\u8857\u4E0A\u884C40\u7C73",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1\uFF0C\u94C1\u76AE\u5361\u624B\u51B2",description:"\u597D\u559D\u4E0D\u8D35\uFF0C\u7ECF\u6D4E\u5B9E\u60E0",price:"20",nearby:"\u548C\u987A\u5C0F\u83DC\u8857",notes:"",photos:["b1-39-0","b1-39-1","b1-39-2","b1-39-3"],x:972,y:603,i:1,k:2,n:39,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-40",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5BFB\u6728\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5927\u6865\u5DF7\uFF0C\u548C\u987A\u53E4\u9547\u666F\u533A(\u5927\u6865\u5DF7)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u65E0",description:"\u8C46\u5B50\u65B0\u9C9C\uFF0C\u4EF7\u683C\u9002\u4E2D",price:"10",nearby:"\u56FE\u4E66\u9986",notes:"",photos:["b1-40-0","b1-40-1","b1-40-2","b1-40-3","b1-40-4"],x:940,y:799,i:1,k:2,n:40,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-41",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u9053\u4E00\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u5143\u9F99\u9601\u9053\u89C2\u4E8C\u5C42\uFF0C\u9053\u4E00\u5496\u5561",hours:"10:00-19:30",awards:"\u5341\u4F73\u6CD5\u6CBB\u4FE1\u8A89\u5171\u5EFA\u5355\u4F4D",travel:"\u5728\u548C\u987A\u53E4\u9547\u666F\u533A\u5185\u9700\u8981\u6B65\u884C\u6216\u4E58\u5750\u89C2\u89C8\u8F66\u81F3\u5143\u9F99\u9601\u9053\u89C2",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561\u7279\u8C03\u996E\u54C1",description:"\u201C\u4FEE\u4ED9\u5496\u5561\u201D\uFF0C\u4E0D\u6765\u4E00\u676F\uFF1F",price:"35",nearby:"\u548C\u987A\u53E4\u9547",notes:"",photos:["b1-41-0","b1-41-1","b1-41-2","b1-41-3","b1-41-4"],x:892,y:595,i:1,k:2,n:41,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-42",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u817E\u51B2\u548C\u987A\u53E4\u9547\u559C\u4E50\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5341\u5B57\u8DEF\u793E\u533A\u6751\u59D4\u4F1A11\u5C0F\u7EC438\u53F7\u96441\u53F7\uFF0C\u559C\u4E50\u5496\u5561(\u5C0F\u83DC\u8857\u5E97)",hours:"8:00-19:00",awards:"\u65E0",travel:"\u505C\u8F66\u81F3\u505C\u8F66\u573A \u6B65\u884C\u81F3\u767E\u5E74\u5C0F\u83DC\u8857\u3001\u9633\u6E29\u66BE\u5C0F\u9152\u9986",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6CE1\u9C81\u8FBE\u3001\u7F8E\u5F0F\u5496\u5561\u3001\u53CC\u4EBA\u4F11\u95F2\u4E0B\u5348\u8336",description:"\u5230\u559C\u4E50\u5496\u5561\u5FC5\u70B9\u6CE1\u9C81\u8FBE\uFF0C\u7F8E\u5F0F\u5496\u5561\uFF08\u5496\u5561\u8C46\u83B7\u5956\u8C46\u5B50\uFF09",price:"29",nearby:"\u767E\u5E74\u5C0F\u83DC\u8857\u3001\u5343\u624B\u89C2\u97F3\u53E4\u6811\u7FA4",notes:"",photos:["b1-42-0","b1-42-1","b1-42-2","b1-42-3","b1-42-4","b1-42-5","b1-42-6"],x:842,y:690,i:1,k:2,n:42,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-43",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u95EE\u82B1\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u9A6C\u7AD9\u4E61\uFF0C\u4E09\u8054\u6751\u6C11\u59D4\u5458\u4F1A",hours:"10:30-17:30",awards:"\u7279\u8272\u4E0E\u54C1\u5473\u7ED3\u5408\u7684\u4E61\u95F4\u5496\u5561\u9986",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8702\u7A9D\u62FF\u94C1\u5496\u5561\u3001\u7126\u7CD6\u739B\u5947\u6735",description:"\u6EE1\u8DB3\u60A8\u7684\u5473\uFF0C\u5FEB\u4E50\u60A8\u7684\u80C3\u3002\u8702\u7A9D\u62FF\u94C1\u662F\u73B0\u78E8\u5496\u5561\u4E0E\u725B\u5976\u7684\u91D1\u5178\u6DF7\u5408\uFF0C\u6709\u4E00\u80A1\u9187\u9999\u7684\u9C9C\u5976\u5473\u3002",price:"36",nearby:"\u4E09\u8054\u571F\u9676",notes:"",photos:["b1-43-0","b1-43-1","b1-43-2","b1-43-3","b1-43-4","b1-43-5","b1-43-6","b1-43-7","b1-43-8"],x:940,y:508,i:1,k:2,n:43,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-44",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u817E\u51B2\u89C5\u6F5E\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u7FE1\u7FE0\u53E4\u9547\u82B1\u56ED\u5C0F\u533A119\u53F7\uFF0C\u817E\u51B2\u5E02\u89C5\u6F5E\u5496\u5561\u5E97",hours:"9:00-19:00",awards:"\u4E2D\u56FD\u5496\u5561\u8054\u76DFccl\u8BC4\u59D4\u8BA4\u8BC1\u57F9\u8BAD",travel:"2-10-6-8",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u89C5\u6F5E\u5496\u5561\u4E09\u4EF6\u5957\u4F53\u9A8C-\u6C34\u6D17+\u65E5\u6652+\u871C\u5904\u7406",description:"\u4ECE\u6E90\u5934\u5F00\u59CBQ\u56FD\u9645\u5496\u5561\u5E08\u66F2\u7EBF\u63A7\u5236\u70D8\u7119",price:"40",nearby:"\u548C\u987A\uFF0C\u56FD\u6B87\u5893\u56ED\uFF0C\u5317\u6D77\u6E7F\u5730\uFF0C\u7FE1\u7FE0\u53E4\u9547\uFF0C\u817E\u8D8A\u53E4\u9547\uFF0C\u7389\u6CC9\u56ED",notes:`\u817E\u51B2\u5E02\u89C5\u6F5E\u5496\u5561\u4E3B\u7406\u4EBA
Q-grader\u56FD\u9645\u5496\u5561\u5E08 QArabica Grader 
\u4E2D\u56FD\u56FD\u5BB6\u7EA7\u9AD8\u7EA7\u5496\u5561\u5E08 
pca\u4E00\u7EA7\u62C9\u82B1\u5496\u5561\u5E08
2024\u5E74\u7406\u60F3\u9752\u5E74\u676F\u7470\u590F\u70D8\u7119\u5927\u8D5B\u897F\u90E8\u8D5B\u533A\u6CF8\u6C34\u5E02\u5206\u8D5B\u8BC4\u59D4
\u4E2D\u56FD\u5496\u5561\u8054\u76DFccl\u8BC4\u59D4\u8BA4\u8BC1\u57F9\u8BAD
2024 \u7B2C\u4E5D\u5C4A\u4E91\u5357\u5496\u5561\u751F\u8C46\u5927\u8D5B\u66A8\u7B2C\u5341\u4E8C\u5C4A\u666E\u6D31\u5496\u5561\u751F\u8C46\u5927\u8D5B\u521D\u8D5B\u4E91\u5357\u56FD\u9645\u5496\u5561\u4EA4\u6613\u4E2D\u5FC3\u5927\u8D5B\u521D\u8D5B\u8BC4\u59D4\u3002
\u57F9\u8BAD\u8BFE\u7A0B\u53CA\u5185\u5BB9\uFF1A
Pca\u62C9\u82B1\u5168\u79D1\u8BA4\u8BC1
Sca\u5168\u79D1\u8BA4\u8BC1`,photos:["b1-44-0","b1-44-1","b1-44-2","b1-44-3","b1-44-4","b1-44-5"],x:1127,y:755,i:1,k:2,n:44,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-45",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u548C\u987A\u5982\u679C\u5496\u5561.\u8336\u9910\u5385",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5341\u5B57\u8DEF\u793E\u533A\u6751\u6C11\u59D4\u5458\u4F1A\u4E03\u7EC450\u53F7\uFF0C\u548C\u987A\u5982\u679C\u5496\u5561.\u8336\u9910\u5385",hours:"9:00-23:00",awards:"\u6CA1\u6709",travel:"\u4E58\u5750\u516C\u4EA46\u8DEF\uFF0C\u81EA\u9A7E\u5230\u548C\u987A\u53E4\u9547\u5927\u95E8\u53E3\u6709\u505C\u8F66\u573A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6842\u82B1\u71D5\u9EA6\u62FF\u94C1",description:"\u53E3\u5473\u597D\uFF0C\u73AF\u5883\u8212\u9002\u5B89\u9759",price:"38",nearby:"\u56FE\u4E66\u9986\uFF0C",notes:"",photos:["b1-45-0","b1-45-1","b1-45-2"],x:849,y:612,i:1,k:2,n:45,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-46",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u4E00\u76CF\u8336\u5496\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u53E4\u9547\u5C39\u5BB6\u5DF7\u5C3E(\u5B89\u5B81\u5E7C\u513F\u56ED\u5BF9\u9762)\uFF0C\u65B0\u6CF7\u95E8\u835F\u9986(\u548C\u987A\u53E4\u9547\u5E97)",hours:"9:00-21:00",awards:"\u6682\u65E0",travel:"\u5F00\u8F66 \u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8BF7\u53C2\u7167\u5927\u4F17\u70B9\u8BC4 \u7F8E\u56E2\u6D3B\u52A8",description:"\u65B0\u4E2D\u5F0F\u5496\u5561 \u8336\u996E\u7279\u8272\u5496\u5561\u9986",price:"30",nearby:"\u5BF8\u6C0F\u5B97\u7960 \u548C\u987A\u56FE\u4E66\u9986",notes:"",photos:["b1-46-0","b1-46-1","b1-46-2"],x:913,y:577,i:1,k:2,n:46,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-47",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5C0F\u8C61.\u60C5\u6696\u5496\u9999",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u548C\u987A\u9547\u5BF8\u5BB6\u6E7E\u6C34\u7893\u6751\u59D4\u4F1A\u56DB\u53F7\u5546\u94FA\uFF0C\u5C0F\u8C61.\u60C5\u6696\u5496\u9999",hours:"9:00-21:00",awards:"\u65E0",travel:"\u6B65\u884C\u5BFC\u822A\u548C\u987A\u53E4\u9547\u5BF8\u5BB6\u6E7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u6CE1\u9C81\u8FBE\uFF08\u4E91\u5357\u7279\u8272\uFF09\u4E91\u5357\u5C0F\u7C92\u5496\u5561",description:"\u6765\u4E91\u5357\u4E00\u5B9A\u8981\u5C1D\u4E91\u5357\u7279\u8272",price:"20",nearby:"\u548C\u987A\u5C0F\u5DF7\uFF0C\u56FE\u4E66\u9986\uFF0C\u827E\u601D\u5947\u7EAA\u5FF5\u9986",notes:"\u5C3D\u91CF\u6B65\u884C\uFF0C\u9644\u8FD1\u6CA1\u6709\u505C\u8F66\u573A\uFF0C\u4E5F\u53EF\u79DF\u7535\u52A8\u8F66\u51FA\u884C",photos:["b1-47-0","b1-47-1","b1-47-2"],x:826,y:629,i:1,k:2,n:47,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-48",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u8DEF\u4E0A",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u7389\u6CC9\u56ED\u7389\u6CC9\u5C0F\u533A8\u53F7\uFF0C\u8DEF\u4E0A\u5496\u5561",hours:"9:30",awards:"\u521D\u7EA7\u5496\u5561\u5E08",travel:"\u7389\u6CC9\u56ED\u534E\u83B1\u58EB\u65C1",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u94C1\u76AE\u5361",description:"\u597D\u559D",price:"10",nearby:"\u4E09\u6865",notes:"\u8DEF\u4E0A",photos:["b1-48-0","b1-48-1"],x:1112,y:635,i:1,k:2,n:48,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-49",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u8FDC\u5F81\u81EA\u52A9\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u66F2\u77F3\u9547\u6C5F\u82F4\u6751\uFF0C\u66F2\u77F3\u9547\u6C5F\u82F4\u5B8C\u5168\u5C0F\u5B66",hours:"8:00-18:00",awards:"\u5F71\u89C6\u62CD\u6444\u57FA\u5730",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5168\u5957\u81EA\u52A9",description:"\u6297\u6218 \u56E2\u8FF7\u5BFB\u8E2A",price:"15",nearby:"\u6C5F\u82F4\u53E4\u9547AAA\u666F\u533A",notes:"",photos:["b1-49-0","b1-49-1","b1-49-2","b1-49-3","b1-49-4"],x:1090,y:527,i:1,k:2,n:49,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-50",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u548C\u987A\u9547\u5C0F\u5496\u5E84\u56ED\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\uFF0C\u548C\u987A\u9547",hours:"9:00-21:00",awards:"\u65E0",travel:"\u516C\u4EA4\uFF0C\u79C1\u5BB6\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u4E91\u5357\u5C0F\u7C92\u5496\u5561\uFF0C\u624B\u51B2",description:"\u91C7\u7528\u4E91\u5357\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561",price:"48",nearby:"\u548C\u987A\u53E4\u9547",notes:"",photos:["b1-50-0","b1-50-1"],x:832,y:737,i:1,k:2,n:50,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-51",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u7121\u540D\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\uFF0C\u817E\u51B2\u4E16\u7EAA\u57CE\u817E\u76DB\u82D1",hours:"45587",awards:"\u65E0",travel:"\u9AD8\u5FB7\u5730\u56FE\u5BFC\u822A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u62FF\u94C1\u3001\u624B\u51B2",description:"\u73AF\u5883\u4F18\u7F8E",price:"25",nearby:"\u65E0",notes:"",photos:["b1-51-0","b1-51-1"],x:1065,y:816,i:1,k:2,n:51,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-52",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u4E91\u5357\u4F2F\u83B1\u79D1\u6280\u6709\u9650\u516C\u53F8\u6E05\u6C34\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED\u5206\u5E97",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u673A\u573A\u8DEF\uFF0C\u817E\u51B2\u5E02\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED\u9732\u8425\u5730(\u673A\u573A\u8DEF\u5317100\u7C73)",hours:"45323",awards:"\u65E0",travel:"\u8DDD\u817E\u51B2\u53BF\u57CE10\u516C\u91CC\uFF0C\u81EA\u9A7E\u6216\u4E58\u5750\u6E05\u6C34\u5BA2\u8FD0\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u5F0F\u3001\u62FF\u94C1\u3001\u624B\u51B2\u5496\u5561\u3001\u8D21\u5C71\u4E4B\u604B\u5957\u9910\u3001\u60C5\u9189\u9AD8\u9ECE\u8D21\u5957\u9910",description:"\u672C\u5E97\u5496\u5561\u6D53\u800C\u4E0D\u82E6\uFF0C\u9999\u800C\u4E0D\u70C8\uFF0C\u6E29\u67D4\u9187\u548C\uFF0C\u679C\u9999\u6D53\u539A\uFF0C\u56DE\u7518\u6301\u4E45\u3002",price:"30",nearby:"\u70ED\u6D775A\u7EA7\u666F\u533A\uFF0C\u53F8\u83AB\u62C9\u666F\u533A\uFF0C\u8336\u535A\u56ED\u666F\u533A",notes:"",photos:["b1-52-0","b1-52-1","b1-52-2"],x:971,y:799,i:1,k:2,n:52,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-53",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u610F\u6D32\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u79C0\u5CF0\u793E\u533A\u5C0F\u6708\u57CE5-1-1\uFF0C\u610F\u6D32\u5496\u5561\u9986",hours:"9:00-22:00",awards:"\u65E0",travel:"\u9756\u8FB9\u5E7F\u573A\u659C\u5BF9\u9762",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6296\u97F3\u56E2\u8D2D",description:"\u4FBF\u5B9C \u65B9\u4FBF",price:"15",nearby:"\u9756\u8FB9\u5E7F\u573A",notes:"",photos:["b1-53-0","b1-53-1"],x:1137,y:731,i:1,k:2,n:53,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-54",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u745E\u5E78\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u817E\u8DC3\u9547\u5929\u6210\u793E\u533A\u5EFA\u534E\u5C0F\u533A\u5EFA\u6750\u57CE30\u53F7\uFF0Cluckin coffee\u745E\u5E78\u5496\u5561(\u817E\u51B2\u5E02\u4EBA\u6C11\u533B\u9662\u5E97)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u5B9D\u7FE0\u8DEF",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1\uFF0C\u4E1D\u7ED2\u62FF\u94C1",description:"\u597D\u559D",price:"9.9-15",nearby:"\u6765\u51E4\u5C71\u68EE\u6797\u516C\u56ED",notes:"\u65E0",photos:["b1-54-0","b1-54-1","b1-54-2","b1-54-3","b1-54-4","b1-54-5"],x:1144,y:684,i:1,k:2,n:54,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b1-55",area:"\u817E\u51B2\u5E02",kind:"\u5496\u5561\u9986",name:"\u5E93\u8FEA\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u817E\u51B2\u5E02\u5929\u57CE\u5546\u4E1A\u8857s11\u680B-101\u53F7(\u5929\u6210\u7535\u5F71\u9662\u697C\u4E0B)\uFF0C\u5E93\u8FEA\u5496\u5561(\u817E\u51B2\u5929\u57CE\u5546\u4E1A\u8857\u5E97)",hours:"9:00-21:00",awards:"\u65E0",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5168\u90E8\u4E0Axian",description:"\u4FBF\u5B9C\u8D28\u91CF\u597D",price:"9.9",nearby:"\u6797\u4E91\u5546\u4E1A\u8857",notes:"\u65E0",photos:["b1-55-0","b1-55-1"],x:1086,y:594,i:1,k:2,n:55,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s28",name:"\u817E\u51B2\u706B\u5C71\u5730\u70ED\u56FD\u5BB6\u5730\u8D28\u516C\u56ED\uFF085A\uFF09",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u817E\u51B2\u706B\u5C71\u7FA4\u662F\u4E2D\u56FD\u6700\u5E74\u8F7B\u7684\u706B\u5C71\u7FA4\u4E4B\u4E00\uFF0C\u516C\u56ED\u91CC\u5927\u7A7A\u5C71\u3001\u5C0F\u7A7A\u5C71\u4E24\u5EA7\u9525\u4F53\u6700\u65B9\u4FBF\u6500\u767B\uFF0C\u5F80\u8FD4\u7EA630\u5206\u949F\u3002\u706B\u5C71\u53E3\u4E0D\u50CF\u60F3\u8C61\u4E2D\u90A3\u6837\u5BF8\u8349\u4E0D\u751F\uFF0C\u9525\u4F53\u88AB\u68EE\u6797\u8986\u76D6\uFF0C\u7AD9\u5728\u53E3\u6CBF\u5F80\u4E0B\u770B\u662F\u4E00\u4E2A\u7EFF\u8272\u7684\u5706\u76C6\uFF0C\u822A\u62CD\u89C6\u89D2\u66F4\u9707\u64BC\u3002\u5C71\u4E0B\u7684\u706B\u5C71\u535A\u7269\u9986\u628A\u706B\u5C71\u7FA4\u4E0E\u67F1\u72B6\u8282\u7406\u8BB2\u5F97\u6E05\u695A\uFF0C\u5E26\u5B69\u5B50\u503C\u5F97\u8FDB\u53BB\u3002\u95E8\u7968\u7EA635\u5143\uFF0C\u5F00\u653E\u7EA68:00\u81F318:00\u3002",photos:["s28-0"],credit:"\u56FE27\u3000\u5927\u7A7A\u5C71\u706B\u5C71\u53E3\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:937,y:562,i:1,k:3,n:56,loc:"\u5730\u6807\u53C2\u8003"},{id:"s29",name:"\u70ED\u6D77\u666F\u533A\uFF085A\uFF09",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u70ED\u6D77\u5728\u57CE\u897F\u5357\u7EA68\u516C\u91CC\uFF0C\u4E5D\u5E73\u65B9\u516C\u91CC\u5185\u805A\u96C6\u4E86\u55B7\u6C14\u5B54\u3001\u5192\u6C14\u5730\u9762\u3001\u6CB8\u6CC9\u7B49\u4E0D\u540C\u7C7B\u578B\u7684\u6CC9\u773C\u3002\u5927\u6EDA\u9505\u76F4\u5F846\u7C73\u591A\u3001\u6C34\u6E29\u7EA696\u2103\uFF0C\u6CB8\u6C34\u663C\u591C\u7FFB\u6EDA\uFF0C\u7528\u6E29\u6CC9\u84B8\u716E\u9E21\u86CB\u662F\u4FDD\u7559\u8282\u76EE\uFF1B\u86E4\u87C6\u5634\u3001\u73CD\u73E0\u6CC9\u6CBF\u6B65\u9053\u6392\u5F00\uFF0C\u4E00\u8DEF\u96FE\u6C14\u4E0D\u65AD\u3002\u95E8\u7968\u7EA650\u5143\uFF0C\u6E29\u6CC9\u53E6\u8BA1\u8D39\uFF0C\u508D\u665A\u6CE1\u6C64\u6700\u8212\u670D\u3002",photos:["s29-0"],credit:"\u56FE28\u3000\u70ED\u6D77\u6E29\u6CC9\u6C60\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:915,y:760,i:1,k:3,n:57,loc:"\u5730\u6807\u53C2\u8003"},{id:"s32",name:"\u5317\u6D77\u6E7F\u5730",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u5317\u6D77\u6E7F\u5730\u5728\u57CE\u5317\uFF0C\u662F\u706B\u5C71\u5830\u585E\u6E56\u6E7F\u5730\uFF0C\u6C34\u9762\u4E0A\u6D6E\u7740\u4E00\u7C73\u539A\u7684\u8349\u7538\uFF0C\u53EF\u4EE5\u8E29\u8349\u6392\u3001\u5212\u8239\u300212\u6708\u81F3\u6B21\u5E742\u6708\u5019\u9E1F\u805A\u96C6\uFF0C\u89C2\u9E1F\u6B63\u5F53\u65F6\u3002\u95E8\u7968\u7EA655\u5143\uFF0C\u5F00\u653E\u7EA68:30\u81F317:30\u3002",photos:["s32-0"],credit:"\u56FE31\u3000\u5317\u6D77\u6E7F\u5730\u8349\u6392\u4E0E\u6E38\u8239\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:994,y:630,i:1,k:3,n:58,loc:"\u5730\u6807\u53C2\u8003"},{id:"s33",name:"\u56FA\u4E1C\u94F6\u674F\u6751",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u94F6\u674F\u6751\u5728\u56FA\u4E1C\u9547\uFF0C\u8DDD\u57CE\u7EA640\u516C\u91CC\uFF0C\u4E09\u5343\u591A\u682A\u94F6\u674F\u957F\u5728\u519C\u5BB6\u9662\u5185\u5916\u3002\u6700\u4F73\u89C2\u8D4F\u671F\u572811\u6708\u4E2D\u65EC\u81F312\u6708\u521D\uFF0C\u9648\u5BB6\u5BE8\u6700\u5BC6\u96C6\uFF0C\u5176\u4F59\u7247\u533A\u76F8\u5BF9\u5B89\u9759\u3002\u95E8\u7968\u7EA630\u81F340\u5143\uFF0C\u65FA\u5B63\u4F4F\u5BBF\u7D27\u5F20\uFF0C\u52A1\u5FC5\u63D0\u524D\u8BA2\u623F\u3002",photos:["s33-0"],credit:"\u56FE32\u3000\u56FA\u4E1C\u94F6\u674F\u6751\u94F6\u674F\u6797\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:969,y:509,i:1,k:3,n:59,loc:"\u5730\u6807\u53C2\u8003"},{id:"s35",name:"\u754C\u5934\u4E0E\u9F99\u5DDD\u6C5F",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u754C\u5934\u4E00\u5E26\u662F\u65B0\u5E84\u3001\u82B1\u6D77\u3001\u5929\u53F0\u5C71\u7684\u7EC4\u5408\uFF0C3\u6708\u6CB9\u83DC\u82B1\u5F00\u65F6\u6700\u597D\u770B\uFF0C\u5176\u4ED6\u5B63\u8282\u8D70\u6751\u843D\u4E0E\u7530\u56ED\u4E5F\u7B97\u6E05\u9759\u3002\u6C5F\u82F4\u53E4\u9547\u8FD8\u4FDD\u7559\u7740\u53E4\u9053\u9A7F\u7AD9\u7684\u6837\u5B50\uFF0C\u9F99\u5DDD\u6C5F\u6F02\u6D41\u9002\u5408\u590F\u5929\u3002\u7247\u533A\u9762\u79EF\u5927\uFF0C\u81EA\u9A7E\u6700\u65B9\u4FBF\u3002",photos:["s35-0"],credit:"\u56FE34\u3000\u754C\u5934\u4E07\u4EA9\u6CB9\u83DC\u82B1\u6D77\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u56FE\u866B\uFF09",x:1113,y:407,i:1,k:3,n:60,loc:"\u7247\u533A\u53C2\u8003"},{id:"s36",name:"\u4E1C\u5C71\u8349\u539F",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u4E1C\u5C71\u8349\u539F\u5728\u57CE\u4E1C\u5C71\u9876\uFF0C\u6D77\u62D4\u7EA62300\u7C73\uFF0C\u8349\u7538\u4E00\u76F4\u94FA\u5230\u5C71\u810A\uFF0C\u4E91\u6D77\u8D77\u6765\u65F6\u80FD\u89C1\u5EA6\u53EA\u5269\u51E0\u5341\u7C73\u3002\u666F\u533A\u6709\u89C2\u5149\u6808\u9053\u4E0E\u9A91\u9A6C\u9879\u76EE\uFF0C\u590F\u5929\u907F\u6691\u3001\u79CB\u5929\u770B\u8349\u8272\u8F6C\u9EC4\uFF0C\u5C71\u9876\u98CE\u5927\u8981\u5E26\u5916\u5957\u3002",photos:["s36-0"],credit:"\u56FE35\u3000\u4E1C\u5C71\u8349\u539F\u4E91\u6D77\u4E0E\u8349\u7538\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:1130,y:659,i:1,k:3,n:61,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s38",name:"\u4E91\u5CF0\u5C71",area:"\u817E\u51B2\u5E02",kind:"\u81EA\u7136\u98CE\u5149",description:"\u4E91\u5CF0\u5C71\u5728\u817E\u51B2\u5317\u90E8\uFF0C\u5C71\u4F53\u9661\u5CED\uFF0C\u5CF0\u9876\u6709\u660E\u4EE3\u59CB\u5EFA\u7684\u9053\u89C2\uFF0C\u7D22\u9053\u4E0A\u5C71\u540E\u6CBF\u6808\u9053\u8D70\u4E00\u5708\uFF0C\u89C6\u91CE\u80FD\u671B\u5230\u9AD8\u9ECE\u8D21\u5C71\u7684\u5C71\u810A\u3002\u5C71\u8DEF\u9661\u3001\u53F0\u9636\u591A\uFF0C\u7A7F\u9632\u6ED1\u978B\u3002",photos:["s38-0"],credit:"\u56FE37\u3000\u4E91\u5CF0\u5C71\u9876\u7684\u9053\u89C2\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:941,y:439,i:1,k:3,n:62,loc:"\u5730\u6807\u53C2\u8003"},{id:"s30",name:"\u548C\u987A\u53E4\u9547\uFF085A\uFF09",area:"\u817E\u51B2\u5E02",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u548C\u987A\u5728\u57CE\u897F\u53574\u516C\u91CC\uFF0C\u516D\u767E\u591A\u5E74\u5386\u53F2\uFF0C\u4E03\u5343\u591A\u5C45\u6C11\u4ECD\u4F4F\u5728\u91CC\u9762\uFF0C\u662F\u201C\u6D3B\u7740\u7684\u53E4\u9547\u201D\u3002\u548C\u987A\u56FE\u4E66\u9986\u662F\u4E2D\u56FD\u4E61\u6751\u6700\u5927\u7684\u56FE\u4E66\u9986\uFF0C\u53CC\u8679\u6865\u3001\u6D17\u8863\u4EAD\u3001\u516B\u5927\u5B97\u7960\u3001\u827E\u601D\u5947\u6545\u5C45\u90FD\u5728\u6B65\u884C\u8303\u56F4\uFF0C\u6162\u6162\u901B\u534A\u5929\u521A\u597D\u3002\u95E8\u796855\u5143\uFF0C\u4E03\u5929\u6709\u6548\u3001\u53EF\u591A\u6B21\u8FDB\u51FA\uFF0C\u5F00\u653E7:30\u81F322:00\u3002",photos:["s30-0"],credit:"\u56FE29\u3000\u548C\u987A\u53E4\u9547\u822A\u62CD\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:920,y:674,i:1,k:4,n:63,loc:"\u5730\u6807\u53C2\u8003"},{id:"s31",name:"\u6EC7\u897F\u6297\u6218\u7EAA\u5FF5\u9986\u4E0E\u56FD\u6B87\u5893\u56ED",area:"\u817E\u51B2\u5E02",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u4E24\u5904\u5728\u817E\u51B2\u57CE\u5185\u76F8\u90BB\uFF0C\u514D\u8D39\u53C2\u89C2\u4F46\u9700\u63D0\u524D\u9884\u7EA6\uFF0C\u5468\u4E00\u95ED\u9986\uFF0C\u5F00\u653E\u7EA69:00\u81F317:00\u3002\u7EAA\u5FF5\u9986\u7528\u5B9E\u7269\u4E0E\u5F71\u50CF\u8FD8\u539F\u6EC7\u897F\u6297\u6218\uFF0C\u56FD\u6B87\u5893\u56ED\u4F9D\u5C71\u800C\u5EFA\uFF0C\u5893\u7891\u6309\u90E8\u961F\u5E8F\u5217\u6392\u5217\u3002\u8FD9\u662F\u817E\u51B2\u7684\u5E95\u8272\uFF0C\u5EFA\u8BAE\u75592\u81F33\u5C0F\u65F6\u5B89\u9759\u770B\u5B8C\u3002",photos:["s31-0"],credit:"\u56FE30\u3000\u56FD\u6B87\u5893\u56ED\u9635\u4EA1\u5C06\u58EB\u7EAA\u5FF5\u5854\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u767E\u5EA6\u767E\u79D1\uFF09",x:985,y:660,i:1,k:4,n:64,loc:"\u5730\u6807\u53C2\u8003"},{id:"s34",name:"\u53F8\u83AB\u62C9\u4F64\u65CF\u6751\u4E0E\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED",area:"\u817E\u51B2\u5E02",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u53F8\u83AB\u62C9\u5728\u6E05\u6C34\u4E61\uFF0C\u662F\u4F64\u65CF\u6751\u5BE8\uFF0C\u623F\u5C4B\u5F69\u7ED8\u3001\u5BE8\u95E8\u4E0E\u6C11\u4FD7\u5C55\u793A\u90FD\u4FDD\u7559\u7740\uFF1B\u9AD8\u9ECE\u8D21\u5C71\u8336\u535A\u56ED\u662F3A\u7EA7\u666F\u533A\uFF0C\u505A\u8336\u6587\u5316\u4F53\u9A8C\u4E0E\u81EA\u9A7E\u8425\u5730\uFF0C\u80FD\u770B\u91C7\u8336\u3001\u5236\u8336\u3001\u538B\u997C\u3002\u4E24\u5904\u76F8\u8DDD\u4E0D\u8FDC\uFF0C\u534A\u5929\u53EF\u4EE5\u4E32\u8D77\u6765\u3002",photos:["s34-0"],credit:"\u56FE33\u3000\u53F8\u83AB\u62C9\u4F64\u65CF\u6751\u5BE8\u95E8\u4E0E\u6728\u9F13\u5C4B\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u56FE\u866B\uFF09",x:1e3,y:787,i:1,k:4,n:65,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s37",name:"\u7EEE\u7F57\u53E4\u9547\uFF083A\uFF09",area:"\u817E\u51B2\u5E02",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u7EEE\u7F57\u5728\u57CE\u90CA\uFF0C\u662F\u4FA8\u4E61\u53E4\u9547\uFF0C\u5DF7\u5B50\u7A84\u3001\u8001\u5B85\u591A\uFF0C\u793E\u533A\u514D\u8D39\u5F00\u653E\uFF0C\u8FD1\u5E74\u706B\u8D77\u6765\u7684\u7F51\u7EA2\u5C0F\u83DC\u8857\u5C31\u5728\u9644\u8FD1\u3002\u901B\u5B8C\u53E4\u5B85\u4E0E\u5B97\u7960\uFF0C\u53EF\u4EE5\u5728\u6751\u91CC\u5750\u4E00\u4E0B\u5348\uFF0C\u4E0D\u5FC5\u8D76\u70B9\u3002",photos:["s37-0"],credit:"\u56FE36\u3000\u7EEE\u7F57\u6587\u660C\u5BAB\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u56FE\u866B\uFF09",x:1061,y:739,i:1,k:4,n:66,loc:"\u7247\u533A\u53C2\u8003"},{id:"s39",name:"\u7334\u6865\u56FD\u95E8\u65B0\u6751",area:"\u817E\u51B2\u5E02",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u7334\u6865\u5728\u817E\u51B2\u897F\u5317\u8FB9\u5883\uFF0C\u56FD\u95E8\u65B0\u6751\u662F\u8FB9\u5883\u6751\u5BE8\uFF0C\u80FD\u770B\u56FD\u95E8\u3001\u754C\u7891\u4E0E\u8FB9\u8D38\u5E02\u573A\u3002\u8FD9\u4E00\u6BB5\u63A5\u8FD1\u8FB9\u5883\uFF0C\u968F\u8EAB\u5E26\u8EAB\u4EFD\u8BC1\u3001\u914D\u5408\u68C0\u67E5\uFF0C\u519B\u4E8B\u7BA1\u7406\u533A\u4E0E\u7981\u98DE\u533A\u4E0D\u8981\u62CD\u6444\u3002",photos:["s39-0"],credit:"\u56FE38\u3000\u7334\u6865\u53E3\u5CB8\u56FD\u95E8\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u65B0\u534E\u7F51\uFF09",x:855,y:480,i:1,k:4,n:67,loc:"\u7247\u533A\u53C2\u8003"},{id:"b5-1",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u6BD4\u987F\u5496\u5561\u4EA7\u4E1A\u6587\u5316\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u8354\u56ED\u8DEF\uFF0C\u9686\u9633\u533A\u6BD4\u987F\u5496\u5561\u4EA7\u4E1A\u6587\u5316\u56ED(\u8354\u56ED\u8DEF\u5357)",hours:"8:00-22:00",awards:`\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED
\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED`,travel:"\u81EA\u9A7E\u3001\u987A\u98CE\u8F66\u3001\u519C\u5BA2",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u7F8E\u56E2\u3001\u6296\u97F3\u3001\u5FAE\u4FE1\u516C\u4F17\u53F7",description:"\u5496\u5561\u5168\u4F53\u9A8C\uFF0C\u5230\u56ED\u533A\u53EF\u4EE5\u89C2\u6469\u5496\u5561\u7684\u4E00\u751F\uFF0C\u53EF\u4EE5\u4F53\u9A8C\u5496\u5561\u5236\u4F5C\uFF0C\u53EF\u4EE5\u6DF1\u5165\u5B66\u4E60\u5496\u5561\u77E5\u8BC6\u53CA\u63D0\u5347\u6280\u80FD\u6280\u5DE7\u3002",price:"150-400",nearby:"\u5496\u5561\u8D44\u6E90\u5703\uFF0C\u70ED\u5E26\u690D\u7269\u8D44\u6E90\u5703\uFF0C\u9AD8\u9ECE\u8D21\u56FD\u5BB6\u7CBE\u54C1\u5496\u5561\u6587\u5316\u56ED4A\u7EA7\u666F\u533A",notes:"",photos:["b5-1-0","b5-1-1","b5-1-2","b5-1-3","b5-1-4","b5-1-5","b5-1-6","b5-1-7"],x:1052,y:776,i:2,k:1,n:1,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-2",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4F50\u56ED\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u8292\u68D2\u6751\u4F50\u56ED\u5496\u5561\u5E84\u56ED\uFF0C\u4E2D\u56FD.\u4F50\u56ED",hours:"9:00-18:00",awards:`\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED
\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED`,travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u5426"},product:"\u5496\u5561\u751F\u8C46",description:"\u53EF\u4EE5\u6700\u5FEB\u6700\u4F73\u9009\u62E9\u5230\u81EA\u5DF1\u7684\u559C\u6B22\u7684\u5496\u5561\u751F\u8C46",price:"50",nearby:"\u8292\u68D2\u6751",notes:"",photos:["b5-2-0","b5-2-1"],x:690,y:603,i:2,k:1,n:2,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-3",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u65B0\u5BE8\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A192\u53BF\u9053\u6F5E\u6C5F\u575D\u575D\u6E7E\u6751\u6F5E\u6C5F\u575D\u575D\u6E7E\u6751\uFF0C\u65B0\u5BE8\u5496\u5561\u5E84\u56ED",hours:"9:00-19:00",awards:`\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED
\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED`,travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u5496\u5561\u5BB4",description:"\u83B7\u5F972020\u5E74\u4E2D\u56FD\u5EFA\u7B51\u5E74\u5EA6\u5927\u5956\u5341\u4F73\u5EFA\u7B51",price:"40",nearby:"\u767E\u82B1\u5CAD\uFF0C\u9AD8\u9ECE\u8D21\u5C71",notes:"",photos:["b5-3-0","b5-3-1","b5-3-2","b5-3-3","b5-3-4"],x:690,y:744,i:2,k:1,n:3,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-4",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u9AD8\u665F\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u6F5E\u6C5F\u519C\u573A\u516B\u4E00\u961F\uFF0C\u4E91\u5357\u5341\u5927\u7CBE\u54C1\u5496\u5561\u5E84\u56ED \u9AD8\u665F\u5E84\u56ED\u4F53\u9A8C\u9986",hours:"2005\u5E74",awards:`\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED
\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED`,travel:`1\u3001\u81EA\u9A7E\u5BFC\u822A\u6F5E\u6C5F\u9AD8\u665F\u5E84\u56ED
2\u3001\u516C\u5171\u6C7D\u8F66\u4ECE\u4FDD\u5C71\u5357\u7AD9---\u5C0F\u5E73\u7530`,services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u662F"},product:"\u7F8E\u56E2\u8D2D\u4E70\u996E\u54C1",description:"\u5341\u5927\u7CBE\u54C1\u5E84\u56ED\u3001\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561",price:"50",nearby:"\u52D0\u8D6B\u5C0F\u9547",notes:"",photos:["b5-4-0","b5-4-1","b5-4-2","b5-4-3"],x:728,y:682,i:2,k:1,n:4,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-5",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u76CA\u5609\u56ED\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230\uFF0C\u9686\u9633\u533A\u9ECE\u5C71\u96EA\u6797\u5496\u5561\u516C\u53F8(S230\u897F)",hours:"8:00-20:00",awards:"\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u3001\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED\u3001\u5496\u5561\u4EA7\u4E1A\u6210\u957F\u578B\u4F18\u79C0\u4F01\u4E1A\u3001\u5E02\u7EA7\u9F99\u5934\u4F01\u4E1A\u3001\u8BDA\u4FE1\u7ECF\u8425\u653E\u5FC3\u6D88\u8D39\u793A\u8303\u4F01\u4E1A",travel:"\u81EA\u9A7E\u3001\u7F51\u7EA6\u8F66\u3001\u73ED\u8F66\u90FD\u53EF\u4EE5\u5230\u8FBE",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u5426"},product:"\u624B\u51B2\u5496\u5561\uFF0C\u7279\u8C03\u517B\u751F\u5496\u5561",description:"\u597D\u5496\u5561\u4E0E\u4E16\u754C\u5206\u4EAB",price:"22",nearby:"\u7F8E\u98DF\uFF1A\u5088\u50F3\u83DC\u3001\u7EDD\u5473\u70E4\u9C7C\u3001\u70E4\u9E21\u3001\u5E72\u9505\u9E2D\u3001\u9EC4\u7116\u9E2D\u3001\u7279\u8272\u50A3\u5473\u3001\u7EDD\u5473\u725B\u7F8A\u8089\u6C64\u9505.\u5404\u79CD\u7F8E\u5473\u5E94\u6709\u5C3D\u6709\uFF0C\u7B49\u4F60\u6765\u72C2\u5403\u3002 \u7AD9\u70B9\u63A8\u8350\uFF1A\u767E\u82B1\u5CAD\u3001\u53CC\u8679\u6865\u3001\u70EB\u4E60\u53E4\u6811\u8292\u679C\u6751\u3001\u4E07\u4EA9\u67D1\u6A58\u57FA\u5730\u3001\u6CBF\u6C5F\u6728\u68C9\u5927\u9053\u3001\u8292\u5BBD\u6587\u5316\u7AD9\u3001\u4E09\u53E0\u6C34\u516C\u56ED\u3001\u52D0\u6FD1\u5927\u6865\u3001\u5927\u95E8\u574E\u6E29\u6CC9\u3001\u671B\u5154\u5CE1\u94F6\u8272\u6C99\u6EE9\u3001\u821E\u5385\u6811\u3001\u52D0\u53E4\u6E21\u53E3\u3001\u76CA\u5609\u56ED\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u3002 \u8282\u65E5\u4F53\u9A8C\uFF1A\u8292\u5BBD\u6728\u68C9\u82B1\u6587\u5316\u65C5\u6E38\u8282\u3001\u6CFC\u6C34\u8282\u3001\u706B\u628A\u8282\u3001\u6807\u6746\u8282\u3001\u9614\u65F6\u8282\u3002\u4F4F\u5BBF\u60C5\u51B5\uFF1A\u8292\u5BBD\u8F96\u533A\u5185\u73B0\u6709\u9152\u5E9738\u5BB6\uFF0C\u4EF7\u4F4D\u572870\u2014150\u5143\u4E4B\u95F4\u3002",notes:"\u597D\u5496\u5561\u4E0E\u4E16\u754C\u5206\u4EAB",photos:["b5-5-0","b5-5-1","b5-5-2","b5-5-3","b5-5-4","b5-5-5","b5-5-6","b5-5-7","b5-5-8"],x:674,y:579,i:2,k:1,n:5,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-6",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4E4E\u58F3\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u65B0\u5BE8\u6751",hours:"8:00-21:00",awards:"\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u3001\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED\u3001\u9686\u9633\u533A\u6012\u6C5F\u6D41\u57DF\u5C31\u5730\u5C31\u8FD1\u5C31\u4E1A\u793A\u8303\u5E26\u3001\u519C\u6C11\u9662\u58EB\u79D1\u6280\u670D\u52A1\u7AD9",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u7CBE\u54C1\u5496\u5561\uFF0C\u5404\u79CD\u7279\u8272\u5C0F\u5403\uFF0C\u5496\u5561\u5BB4",description:"\u539F\u4EA7\u5730\uFF0C\u9AD8\u6D77\u62D4\uFF0C\u9AD8\u54C1\u8D28\u7CBE\u54C1\u5496\u5561",price:"50-100",nearby:"\u9AD8\u9ECE\u8D21\u5C71\u5F92\u6B65\uFF0C\u767E\u82B1\u5CAD\uFF0C\u767D\u9F99\u6F6D\uFF0C\u52D0\u8D6B\u5C0F\u9547\uFF0C\u53CC\u8679\u6865",notes:"",photos:["b5-6-0","b5-6-1","b5-6-2","b5-6-3","b5-6-4","b5-6-5","b5-6-6"],x:691,y:670,i:2,k:1,n:6,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-7",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"APEXONE\u5C71\u9876\u4E00\u53F7\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u5C71\u9876\u4E00\u53F7\u5E84\u56ED",hours:"\u5168\u5929",awards:"\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED",travel:"\u5730\u56FE\u641C\u7D22\u5C71\u9876\u4E00\u53F7",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u662F"},product:"\u54C1\u9274\u9AD8\u9ECE\u8D21",description:"\u5728\u4E0D\u4F4E\u4E8E120\u5206\u949F\u7684\u65F6\u95F4\u91CC\uFF0C\u80FD\u54C1\u9274\u52307\u6B3E\u7CBE\u54C1\u5496\u5561\uFF0C\u6BCF\u4E00\u6B3E\u5496\u5561\u90FD\u80FD\u7ED9\u60A8\u7684\u5473\u857E\u5E26\u6765\u4E0D\u4E00\u6837\u60CA\u559C\uFF0C\u5E76\u6709\u4E13\u4EBA\u5411\u60A8\u8BE6\u7EC6\u7684\u4ECB\u7ECD\u6BCF\u4E00\u6B3E\u5496\u5561\u54C1\u79CD\u4FE1\u606F\u3001\u5496\u5561\u4F20\u64AD\u7B80\u53F2\u53CA\u690D\u7269\u901A\u8BC6\u3002",price:"106",nearby:"\u65E0",notes:"\u6765\u8BBF\u9700\u63D0\u524D\u9884\u7EA6",photos:["b5-7-0","b5-7-1","b5-7-2","b5-7-3","b5-7-4","b5-7-5","b5-7-6","b5-7-7"],x:667,y:686,i:2,k:1,n:7,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-8",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u58F9\u4E01\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230\uFF0C\u9686\u9633\u533A\u4E19\u95F7\u516C\u8DEF\u7BA1\u7406\u7AD9\u4E1C100\u7C73(S230\u4E1C)",hours:"8:00-23:00",awards:"\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F\uFF08\u4F9B\u6C34\u4F9B\u7535\u53CA\u9732\u8425\u5E10\u7BF7\u7B49\u60C5\u51B5\uFF1A\u5065\u5168\uFF09",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u5496\u5561\u996E\u54C1\u7CFB\u5217:\u94C1\u76AE\u5361\u3001\u6CE2\u65C1\u3001\u5C0F\u5706\u8C46\u7B49",description:"\u4ECE\u79CD\u690D\u56ED\u5230\u4E00\u676F\u5496\u5561\uFF0C\u58F9\u4E01\u53EA\u505A\u7CBE\u54C1\u5496\u5561\uFF0C\u58F9\u4E01\u6000\u7740\u771F\u631A\u7684\u70ED\u60C5\uFF0C\u6B22\u8FCE\u5404\u4F4D\u8385\u4E34\uFF01",price:"70-90",nearby:"\u767E\u82B1\u5CAD\u6E29\u6CC9\u666F\u533A",notes:"",photos:["b5-8-0","b5-8-1"],x:729,y:621,i:2,k:1,n:8,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-9",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4E91\u9ECE\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u4E91\u5357\u4E91\u9ECE\u5496\u5561\u4EA7\u4E1A\u6709\u9650\u8D23\u4EFB\u516C\u53F8",hours:"8:00-20:00",awards:"2016\u5E74\u8363\u83B7\u4FDD\u5C71\u5E02\u73B0\u4EE3\u519C\u4E1A\u5E84\u56ED",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u624B\u51B2\u5496\u5561",description:"\u505C\u8F66\u65B9\u4FBF\uFF0C\u73AF\u5883\u4F18\u7F8E\uFF0C\u5496\u5561\u9187\u9999\uFF0C\u7528\u6C34\u65B9\u4FBF\uFF0C\u53EF\u505C\u623F\u8F66",price:"30",nearby:"\u4E2D\u56FD\u4E07\u4EA9\u5496\u5561\u56ED\uFF0C\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811\uFF0C\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811\uFF0C\u53F2\u8FEA\u5A01\u516C\u8DEF",notes:"",photos:["b5-9-0","b5-9-1","b5-9-2","b5-9-3","b5-9-4","b5-9-5","b5-9-6","b5-9-7","b5-9-8"],x:675,y:644,i:2,k:1,n:9,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-10",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u9AD8\u9ECE\u4E4B\u5FC3\u97F3\u4E50\u9910\u5427\uFF08\u9AD8\u9ECE\u4E4B\u5FC3\u5496\u5561\u5E84\u56ED\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u5C0F\u5E73\u7530\u519C\u79D1\u9662\u5185(\u539F\u9769\u59D4\u4F1A\u65E7\u5740\u623F\u5C4B)\uFF0C\u9AD8\u9ECE\u4E4B\u5FC3\u97F3\u4E50\u9910\u5427",hours:"11:00-24:00",awards:"\u6700\u7F8E\u9910\u5427",travel:"\u81EA\u9A7E\uFF1A\u641C\u7D22\u201C\u9AD8\u9ECE\u4E4B\u5FC3\u97F3\u4E50\u9910\u5427\u201D/\u70ED\u7ECF\u6240\u6F5E\u6C5F\u575D\u79D1\u7814\u57FA\u5730\u5BF9\u9762",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u5496\u5561\u5BB4\u3001\u5496\u5561\u716E\u9E21\u86CB\u3001\u50A3\u5473\u7279\u8272\u83DC\u3001\u70E4\u9C7C\u3001\u871C\u6C41\u70E4\u4E94\u82B1\u3001\u5B54\u96C0\u5BB4\u3001\u6CE1\u9C81\u8FBE\u3001\u8202\u9E21\u86CB\u3001\u6492\u6487",description:"\u5750\u5728\u9732\u5929\u684C\u6905\uFF0C\u5439\u7740\u51C9\u98CE\uFF0C\u770B\u7740\u4E91\u5377\u4E91\u8212\uFF0C\u5403\u7740\u6F5E\u6C5F\u575D\u7279\u8272\u83DC\uFF0C\u4EAB\u53D7\u7740\u4E00\u62B9\u5496\u9999\uFF1B\u662F\u56E2\u5EFA\u3001\u5546\u52A1\u63A5\u5F85\u7684\u597D\u5730\u65B9",price:"30-260",nearby:"\u70ED\u7ECF\u6240\u6F5E\u6C5F\u575D\u79D1\u7814\u57FA\u5730\u3001\u5C0F\u7C92\u5496\u5561\u5927\u53A6\u3001\u6BD4\u987F\u5E84\u56ED",notes:"",photos:["b5-10-0","b5-10-1","b5-10-2","b5-10-3","b5-10-4","b5-10-5","b5-10-6"],x:723,y:718,i:2,k:1,n:10,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-11",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4E91\u5357\u4E91\u9ECE\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\uFF0C\u65B0\u5BE8\u6751",hours:"8:00-23:00",awards:"\u65E0",travel:"\u516C\u5171\u4EA4\u901A\uFF1A\u4FDD\u5C71\u5BA2\u8FD0\u5357\u7AD9\u2014\u6F5E\u6C5F\u9547\u73ED\u8F66\u3002\u81EA\u9A7E\uFF1A\u5927\u745E\u9AD8\u901F\u5F80\u6F5E\u6C5F\u6536\u8D39\u7AD9\u65B9\u5411\u3002",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u624B\u51B2\u5496\u5561\u3001\u70D8\u7119\u5496\u5561\u3001\u6302\u8033\u5496\u5561",description:"\u5E84\u56ED\u4F4D\u4E8E\u4E2D\u56FD\u5496\u5561\u7B2C\u4E00\u6751\u6751\u53E3\uFF0C\u5E84\u56ED\u73AF\u5883\u4F18\u7F8E\uFF0C\u5496\u5561\u9999\u9187\u3002",price:"19.9\u2014100",nearby:"\u4E4E\u58F3\u5496\u5561\u5E84\u56ED\u3001\u590F\u8309\u5496\u5561\u5E84\u56ED\u3001\u5947\u817E\u5496\u5561\u9986\u3001\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811\u6797\u3001\u4E07\u4EA9\u706B\u9F99\u679C\u57FA\u5730\u3001\u8D67\u6D52\u767D\u9F99\u6F6D",notes:"",photos:["b5-11-0","b5-11-1"],x:759,y:782,i:2,k:1,n:11,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-12",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u5E03\u83B1\u6069\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u4E19\u95F7\u6751S230\uFF0C\u4E19\u95F7\u6751\u89C2\u666F\u53F0",hours:"8:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u5426"},product:"\u7CBE\u7F8E\u5C0F\u5403\u3001\u7279\u8C03\u5496\u5561\u3001\u624B\u51B2\u7CBE\u54C1\u5496\u5561",description:"\u98CE\u666F\u4F18\u7F8E\uFF0C\u50A3\u65CF\u98CE\u60C5\u3001\u5496\u5561\u98D8\u9999\u3002",price:"30\u201468",nearby:"\u4E07\u4EA9\u5496\u5561\u56ED\u3001\u52D0\u8D6B\u5C0F\u9547\u3001\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811",notes:"",photos:["b5-12-0","b5-12-1","b5-12-2","b5-12-3","b5-12-4"],x:731,y:563,i:2,k:1,n:12,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-13",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u6797\u679C\u6709\u673A\u7470\u590F\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u8292\u5BBD\u5F5D\u65CF\u50A3\u65CF\u4E61\u5927\u6D6A\u575D",hours:"\u57FA\u5730\u4E0D\u8425\u4E1A",awards:"\u5916\u5546\u6295\u8D44\u4F18\u79C0\u4F01\u4E1A",travel:"\u81EA\u5DF1\u9A7E\u9A76",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u662F"},product:"\u65E0",description:"\u7528\u516D\u5341\u4F59\u5E74\u7684\u5496\u5561\u9605\u5386\u751F\u6839\u4E8E\u4E91\u5357\u5496\u5561\uFF1A\u6797\u679C\u5496\u5561\u4EA7\u81EA\u4E8E\u4E91\u5357\u9AD8\u9ECE\u8D21\u5C71\uFF0C\u6012\u6C5F\u897F\u5CB8\u7684\u6CB3\u8C37\u80A5\u6C83\u5761\u5730\uFF0C\u6D77\u62D4I1300\u21921500\u7C73\uFF0C\u7ECF\u5EA698.8\u5EA6\uFF0C\u7EAC\u5EA625.5\u5EA6\uFF0C\u5E74\u964D\u96E8\u91CF1000\u52301500\u6BEB\u5347\uFF0C\u5F97\u5929\u72EC\u539A\u7684\u6C14\u5019\u5B55\u80B2\u51FA\u4E00\u676F\u4F18\u8D28\u5496\u5561\u3002",price:"\u65E0",nearby:"\u4E09\u53E0\u6C34\u516C\u56ED",notes:"",photos:["b5-13-0","b5-13-1","b5-13-2"],x:739,y:741,i:2,k:1,n:13,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-14",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4E1B\u5C97\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230\uFF0C\u9686\u9633\u533A\u4E1B\u5C97\u5496\u5561\u5E84\u56ED(S230\u897F)",hours:"9:00-21:00",awards:"\u7B2C\u516D\u5C4A\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u751F\u8C46\u8D5B\u7B2C\u516D\u540D",travel:"\u4FDD\u5C71\u5230\u8292\u5BBD\u5DF4\u58EB\u4E1B\u5C97\u6751\u4E0B\uFF0C320\u56FD\u9053\u4E1B\u5C97\u6751",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"1280\u5143\u5E84\u56ED\u4E00\u65E5\u6E38\uFF08\u542B\u4E09\u9910\u548C\u8FDB\u5C71\u91C7\u6458\u3001\u521D\u52A0\u5DE5\u3001\u70D8\u7119\u3001\u51B2\u716E\u3001\u676F\u6D4B\u7B49\uFF09",description:"\u4E13\u4E1A\u6DF1\u5EA6\u5B66\u4E60\u5230\u4ECE\u79CD\u5B50\u5230\u676F\u5B50\u7684\u5168\u8FC7\u7A0B\uFF0C\u4E0D\u4E00\u6837\u4F53\u9A8C\uFF01",price:"1280",nearby:"\u53CC\u8679\u6865\u3001\u70ED\u6C34\u6CB3\u91CE\u6E29\u6CC9\u3001\u9AD8\u9ECE\u8D21\u5C71\u767E\u82B1\u5CAD\u5F92\u6B65",notes:"\u8BF7\u63D0\u524D\u9884\u7EA6",photos:["b5-14-0","b5-14-1","b5-14-2","b5-14-3","b5-14-4","b5-14-5"],x:733,y:533,i:2,k:1,n:14,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-15",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u8001\u5730\u57FA\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u65B0\u57CE\uFF0C\u8001\u5730\u57FA\u5496\u5561\u5E84\u56ED",hours:`8:00-12:00
13:00-17:00`,awards:"\u65E0",travel:"\u5927\u5DF4\u8F66\u6216\u8005\u5305\u8F66",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u5426"},product:"\u7EBF\u4E0B",description:"\u4F4D\u4E8E\u65B0\u57CE\u519C\u573A\u7684\u4EE3\u8868\u6027\u5496\u5561\u5E84\u56ED\uFF0C\u5728\u7CBE\u54C1\u5496\u5561\u79CD\u690D\u3001\u4EA7\u54C1\u521B\u65B0\u4E0A\u6709\u4E00\u5B9A\u7684\u57FA\u7840",price:"58",nearby:"\u7A3B\u7530\u8292\u679C",notes:"",photos:["b5-15-0","b5-15-1","b5-15-2","b5-15-3"],x:752,y:713,i:2,k:1,n:15,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-16",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u590F\u8309\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u65B0\u5BE8\u67518\u7EC4\u5496\u5561\u4F53\u9A8C\u9986\uFF0Csummer\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",hours:"9:00-18:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u662F",description:"\u6700\u4F73\u89C2\u8D4F\u6012\u6C5F\u5CE1\u8C37\uFF0C\u6700\u4F73\u89C2\u8D4F\u4E07\u4EA9\u5496\u5561\uFF0C\u6700\u4F73\u5496\u5561\u65C5\u884C\u4F53\u9A8C",price:"35",nearby:"\u53CC\u8679\u6865\uFF0C\u767E\u82B1\u5CAD",notes:"",photos:["b5-16-0","b5-16-1","b5-16-2","b5-16-3","b5-16-4","b5-16-5"],x:667,y:794,i:2,k:1,n:16,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-17",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u8015\u95EE\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u4FDD\u5C71\u8015\u95EE\u9AD8\u6D77\u62D4\u5496\u5561\u57FA\u5730",hours:"9:00-19:00",awards:"\u5E02\u7EA7\u9F99\u5934\u4F01\u4E1A",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u662F"},product:"\u5496\u5561\u8BA2\u5236",description:"\u5E84\u56ED\u98CE\u5149",price:"\u65E0",nearby:"\u4FDD\u62A4\u533A",notes:"",photos:["b5-17-0","b5-17-1","b5-17-2","b5-17-3"],x:718,y:655,i:2,k:1,n:17,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b5-18",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u5E84\u56ED",name:"\u65B0\u5BE8\u4E00\u53F7\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u65B0\u5BE8\u6751(\u8001\u6751\u516C\u6240)\uFF0C\u65B0\u5BE8\u5947\u817E\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",hours:"8:30-20:30",awards:"\u7CBE\u54C1\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u3001\u4FDD\u4EA4\u884C\u7EA6\u8F66",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u662F",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u5496\u5561\u4F53\u9A8C\u5957\u9910",description:"\u8BA4\u8BC6\u4E00\u9897\u5496\u5561\u8C46\u53D8\u4E00\u676F\u5496\u5561\u7684\u6574\u4E2A\u8FC7\u7A0B\u3002",price:"188",nearby:"\u65B0\u5BE8\u4E07\u4EA9\u5496\u5561\u56ED\u666F\u533A",notes:"\u5957\u9910\u9700\u8981\u63D0\u524D\u9884\u5B9A",photos:["b5-18-0","b5-18-1","b5-18-2","b5-18-3"],x:645,y:740,i:2,k:1,n:18,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-1",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u677E\u67CF\u5496\u5561\u8336\u574A",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5170\u57CE\u8DEF589\u53F7\uFF0C\u677E\u67CF\u5496\u5561 Evergreen Coffee",hours:"9:00-23:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u516C\u5171\u6C7D\u8F66\uFF0C\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u5F0F\u70ED\u72D7\u5957\u9910",description:"\u4FDD\u5C71\u9996\u5BB6\u4E3B\u6253\u9732\u8425\u98CE\u7684\u5496\u5561\u9986\uFF0C\u4E3B\u8425\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561\u3001\u5496\u5561\u6C34\u679C\u7279\u8C03\uFF0C\u80FD\u7ED9\u6D88\u8D39\u8005\u8425\u9020\u4E00\u4E2A\u8F7B\u677E\u6109\u60A6\u7684\u4F53\u9A8C\u73AF\u5883",price:"20",nearby:"\u6E05\u534E\u6E56\uFF0C\u592A\u4FDD\u5C71",notes:"",photos:["b0-1-0","b0-1-1","b0-1-2","b0-1-3"],x:1025,y:647,i:2,k:2,n:19,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-2",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4F60\u7684\u5C0F\u9662\u513F",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6613\u7F57\u6C60\u5C0F\u533A247\u53F7\uFF0C\u4F60\u7684\u5C0F\u9662\u513F",hours:"11:00-23:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u516C\u5171\u6C7D\u8F66\uFF0C\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7CBE\u54C1\u5496\u5561",description:"\u7269\u7F8E\u4EF7\u5EC9\uFF0C\u51FA\u54C1\u7A33\u5B9A\uFF0C\u90FD\u5E02\u4E2D\u9759\u8C27\u3001\u8212\u9038\u7684\u5496\u5561\u5C0F\u9662\uFF0C\u6BCF\u5929\u8FCE\u6765\u5F88\u591A\u6587\u827A\u7231\u597D\u8005\uFF0C\u5750\u4E0B\u6765\u95F2\u804A\u7684\u6C1B\u56F4\u5F88\u81EA\u7136\uFF0C\u62CD\u7167\u6253\u5361\u7684\u4F18\u9009",price:"20",nearby:"\u6613\u7F57\u6C60\u516C\u56ED\uFF0C\u592A\u4FDD\u516C\u56ED\uFF0C\u68A8\u82B1\u575E",notes:"",photos:["b0-2-0","b0-2-1","b0-2-2","b0-2-3","b0-2-4"],x:1002,y:663,i:2,k:2,n:20,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-3",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u7F57\u5C3C\u5496\u5561\uFF08\u4E94\u6D32\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4E94\u6D32\u56FD\u9645\u5E7F\u573A5-2\u680B105-108\u53F7\uFF0C\u7F57\u5C3C\u5496\u5561(\u4E94\u6D32\u5E97)",hours:"45528",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u516C\u4EA4 \u81EA\u5BB6 \u9A91\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u677E\u67CF\u4E4B\u4E0B\uFF0C\u62FF\u94C1",description:"\u7CBE\u9009\u9AD8\u9ECE\u8D21\u5C71\u7F57\u5C3C\u677E\u67CF\u4E4B\u4E0B\u57FA\u5730\u677E\u6728\u677E\u82B1\u7C89\u52A0\u4E0A\u7279\u6709\u7684\u677E\u67CF\u82B1\u8702\u871C\uFF0C\u53E3\u611F\u72EC\u4E00\u65E0\u4E8C\u3002",price:"20",nearby:"\u4E94\u6D32\u56FD\u9645",notes:"",photos:["b0-3-0","b0-3-1","b0-3-2"],x:1020,y:616,i:2,k:2,n:21,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-4",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5706\u5468\u7387\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u674F\u82B1\u8DEF126\u53F7\uFF0C\u5706\u5468\u7387Circle Cafe&Bar(\u674F\u82B1\u8DEF\u5E97)",hours:"11:00-21:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u6B65\u884C\u3001\u516C\u4EA4\u3001\u7535\u52A8\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5976\u6CB9\u7CFB\u5217\u5496\u5561",description:"\u662F\u4E00\u5BB6\u7ECF\u8FC7\u65E7\u623F\u6539\u9020\u3001\u5177\u6709\u5E74\u4EE3\u611F\u7684\u5496\u5561\u9986\uFF0C\u9002\u5408\u5B89\u9759\u5B66\u4E60\u3001\u5DE5\u4F5C\uFF0C",price:"25",nearby:"\u674F\u82B1\u5546\u573A",notes:"",photos:["b0-4-0","b0-4-1","b0-4-2","b0-4-3","b0-4-4","b0-4-5","b0-4-6","b0-4-7","b0-4-8"],x:1029,y:676,i:2,k:2,n:22,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-5",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u53E4\u6995\u6811\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u575D\u4E19\u95F7\u5927\u6995\u6811\u5E03\u83B1\u6069\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",hours:"09:00-21:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u50A3\u65CF\u53E4\u6CD5\u5496\u5561",description:"\u5750\u843D\u4E8E1200\u4F59\u5E74\u7684\u83E9\u63D0\u6811\u548C\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811\u65C1\uFF0C\u7ECF\u8425\u5496\u556110\u4F59\u5E74\uFF0C\u5230\u5E97\u80FD\u6709\u8EAB\u4E34\u70ED\u5E26\u96E8\u6797\u7684\u6C89\u6D78\u5F0F\u4F53\u9A8C",price:"30",nearby:"\u4E9A\u6D32\u7B2C\u4E00\u5927\u53E4\u6995\u6811\u7FA4",notes:"",photos:["b0-5-0","b0-5-1","b0-5-2"],x:722,y:591,i:2,k:2,n:23,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-6",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u679C\u99A8\u732B\u5C4E\u5496\u5561\uFF08\u548C\u5E73\u8DEF\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u548C\u5E73\u8DEF9\u53F7\uFF0C\u9686\u9633\u533A\u9999\u683C\u91CC\u62C9\u7A97\u5E18\u5E03\u827A(\u548C\u5E73\u8DEF\u5357)",hours:"8:30-5:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u95E8\u53E3\u505C\u8F66\u65B9\u4FBF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u624B\u51B2\u732B\u5C4E\u5496\u5561",description:"\u4FDD\u5C71\u7279\u8272\uFF0C\u53E3\u611F\u975E\u5E38\u597D",price:"68",nearby:"\u9752\u9F99\u53E4\u9547\uFF0C\u4E09\u5B98\u5E7F\u573A\uFF0C\u4E94\u6D32\u56FD\u9645",notes:"",photos:["b0-6-0","b0-6-1"],x:974,y:654,i:2,k:2,n:24,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-7",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u65B0\u5BE8\u519C\u5E84\uFF08\u5BC2\u5FC3\u5496\u5561\u9986\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9752\u9F99\u8857279\u53F7\uFF0C\u65B0\u5BE8\u519C\u5E84\u5496\u5561\u5BC2\u5FC3\u5E97",hours:"10:00-10:30",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u5230\u677F\u6865\u9547\u9752\u9F99\u8857  \u6B65\u884C300\u7C73",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6296\u97F3\u56E2\u8D2D",description:"\u73AF\u5883\u4F18\u7F8E\uFF0C\u6253\u5361\u51FA\u7247\uFF0C\u6296\u97F3\u56E2\u8D2D\u597D\u8BC4\u699C\u7B2C\u4E00",price:"20",nearby:"\u9F99\u738B\u6F6D",notes:"",photos:["b0-7-0","b0-7-1","b0-7-2","b0-7-3","b0-7-4","b0-7-5","b0-7-6","b0-7-7"],x:1044,y:581,i:2,k:2,n:25,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-8",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u590F\u8309\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u65B0\u5BE8\u67518\u7EC4\u5496\u5561\u4F53\u9A8C\u9986\uFF0Csummer\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",hours:"9:00-18:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561",description:"\u6700\u4F73\u89C2\u8D4F\u6012\u6C5F\u5CE1\u8C37\uFF0C\u6700\u4F73\u89C2\u8D4F\u4E07\u4EA9\u5496\u5561\uFF0C\u6700\u4F73\u5496\u5561\u65C5\u884C\u4F53\u9A8C",price:"35",nearby:"\u53CC\u8679\u6865\uFF0C\u767E\u82B1\u5CAD",notes:"",photos:["b0-8-0","b0-8-1","b0-8-2"],x:664,y:763,i:2,k:2,n:26,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-9",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4FDD\u5C71\u6BD4\u987F\u5496\u5561\u6587\u5316\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5347\u9633\u8DEF65\u53F7\uFF0C\u9686\u9633\u533A\u6BD4\u987F\u5496\u5561\u6587\u5316\u9986(\u5347\u9633\u8DEF\u5E97)",hours:"8:30-23:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u516C\u5171\u6C7D\u8F66\uFF0C\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7CBE\u54C1\u5361\u8482\u59C6\u871C\u5904\u7406\uFF08\u9ED1\u5496/\u5976\u5496\uFF09\uFF08\u4E24\u676F\uFF09",description:"\u540C\u4E00\u53EA\u8C46\u5B50\u4E0D\u540C\u996E\u7528\u4F53\u9A8C",price:"38",nearby:"\u6E05\u534E\u6E56(\u8DDD\u79BB\u5496\u5561\u99862.9\u516C\u91CC)\uFF0C\u592A\u4FDD\u5C71\u68EE\u6797\u516C\u56ED\uFF08\u8DDD\u79BB\u5496\u5561\u99862.7\u516C\u91CC\uFF09",notes:"",photos:["b0-9-0","b0-9-1","b0-9-2","b0-9-3","b0-9-4","b0-9-5","b0-9-6","b0-9-7","b0-9-8"],x:981,y:611,i:2,k:2,n:27,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-10",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5E0C\u97F3\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u548C\u5E73\u8DEF12\u53F7\uFF0C\u5E0C\u97F3\u5496\u5561(\u548C\u5E73\u8DEF\u5E97)",hours:"10:00-22:30",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u5E0C\u97F3\u5496\u5561\u4F4D\u4E8E\u4FDD\u5C71\u5E02\u533A\u5185\u4E5D\u9F99\u8DEF\u4E0E\u548C\u5E73\u8DEF\u4EA4\u53C9\u8DEF\u53E3\uFF0C\u53EF\u4E58\u57504\u8DEF\u516C\u4EA4\u76F4\u8FBE\uFF0C\u6216\u5BFC\u822A\u81EA\u9A7E\u3001\u6B65\u884C\u5230\u8FBE\u3002",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8840\u96C0",description:"\u8840\u96C0\u662F2021\u5E74\u4E16\u754C\u5496\u5561\u5E08\u9526\u6807\u8D5B\u4E2D\u56FD\u8D5B\u533A\u603B\u51B3\u8D5B\u51A0\u519B\u7528\u8C46\u3002\u5728\u8FD9\u4E2A\u8D5B\u573A\u4E0A\uFF0C\u7B2C\u4E00\u6B21\u6709\u9009\u624B\u4F7F\u7528\u6765\u81EA\u4E2D\u56FD\u4EA7\u533A\u7684\u5496\u5561\uFF0C\u5E76\u83B7\u5F97\u5982\u6B64\u6B8A\u8363\u3002\u8840\u96C0\u662F\u4E00\u79CD\u6765\u81EA\u9AD8\u9ECE\u8D21\u5C71\u4E0A\u7684\u9E1F\uFF0C\u5B83\u5168\u8EAB\u901A\u7EA2\uFF0C\u548C\u6652\u5E72\u7684\u5496\u5561\u7684\u989C\u8272\u76F8\u4F3C\u3002\u8840\u96C0\u5496\u5561\u5728\u5904\u7406\u8FC7\u7A0B\u4E2D\uFF0C\u4F7F\u7528\u4EBA\u5DE5\u91C7\u6458100%\u5168\u7EA2\u679C\uFF0C\u5E76\u7ED3\u5408\u7CBE\u917F\u5564\u9152\u7684\u52A0\u5DE5\u65B9\u5F0F\uFF0C\u5C06\u5496\u5561\u8FDB\u884C\u53D1\u9175\u540E\uFF0C\u4F7F\u7528\u534A\u9634\u534A\u6652\u7684\u5E72\u71E5\u65B9\u5F0F\uFF0C\u72EC\u7279\u7684\u52A0\u5DE5\u65B9\u5F0F\uFF0C\u9020\u5C31\u4E86\u8840\u96C0\u72EC\u7279\u7684\u5496\u5561\u98CE\u5473\u3002",price:"30",nearby:"\u592A\u4FDD\u5C71\u68EE\u6797\u516C\u56ED\u3001\u91D1\u9E21\u53E4\u9547\u3001\u4E1C\u5C71\u516C\u56ED\u3001\u677F\u6865\u53E4\u9547\u7B2C",notes:"",photos:["b0-10-0","b0-10-1","b0-10-2","b0-10-3","b0-10-4","b0-10-5","b0-10-6","b0-10-7","b0-10-8"],x:1003,y:591,i:2,k:2,n:28,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-11",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E2D\u5496\u9ED1\u94BB\u81FB\u9009\u5E97",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u660C\u8857\u9053\u6B63\u9633\u5317\u8DEF\u5965\u65B0\u4F53\u80B2\u573A\u897F\u95E8\u65C1(\u4E07\u548C\u534E\u5E9C\u659C\u5BF9\u9762)",hours:"10:30-23:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u6C38\u660C\u8857\u9053\u6B63\u9633\u5317\u8DEF\u5965\u65B0\u4F53\u80B2\u573A\u897F\u95E8\u65C1",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u6A31\u6843\u871C\u67DA",description:"\u5E97\u5185\u7A7A\u6C14\u4E2D\u6709\u6EE1\u6EE1\u7684\u5496\u5561\u9999\u6C14\u3001\u9AD8\u989C\u503C\u7684\u8F7B\u5962\u73AF\u5883\uFF0C\u5496\u5561\u5E73\u4EF7\u4F46\u5B8C\u7F8E\u7684\u5496\u5561\u53E3\u611F\uFF0C\u7A7A\u95F4\u5F88\u5927\uFF0C\u8FD8\u6709\u72EC\u7ACB\u7684\u4E2D\u5496\u4E66\u9662\u3002",price:"29",nearby:"\u4FDD\u5C71\u5965\u6797\u5339\u514B\u4F53\u80B2\u4E2D\u5FC3",notes:"",photos:["b0-11-0","b0-11-1","b0-11-2","b0-11-3"],x:1019,y:566,i:2,k:2,n:29,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-12",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u53EF\u7C73\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF21\u53F7\uFF0C\u6C38\u660C\u9A6C\u91CC\u5546\u4E1A\u4E2D\u5FC3",hours:"11:00-22:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u6216\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u53EF\u7C73\u5496\u5561\uFF08\u725B\u5976\uFF09\u6854\u5B50\u786C\u7CD6\uFF08\u7F8E\u5F0F\u7279\u8C03\uFF09",description:"\u5E97\u91CC\u7684\u8C46\u5B50\u90FD\u662F\u81EA\u70D8\u7119\uFF0C\u5E73\u65F6\u4F1A\u505A\u4E00\u4E9B\u676F\u6D4B\u548C\u676F\u6D4B\u5206\u4EAB\u4F1A\uFF0C\u80FD\u63A5\u89E6\u6765\u81EA\u5168\u7403\u5404\u5730\u4EA7\u533A\u7684\u5355\u54C1\u8C46\u3002\u5E97\u91CC\u7684\u97F3\u4E50\u3001\u73AF\u5883\u3001\u5496\u5561\u548C\u4EBA\u90FD\u8BA9\u4EBA\u8212\u670D\u653E\u677E\u3002",price:"18-40\u5DE6\u53F3",nearby:"\u6613\u7F57\u6C60",notes:"",photos:["b0-12-0","b0-12-1","b0-12-2","b0-12-3"],x:954,y:634,i:2,k:2,n:30,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-13",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u53CC\u8679\u6865\u8DEF\u8FB9\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230(\u53CC\u8679\u6865)",hours:"8:00-24:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u4FDD\u5C71\u2014\u2014\u8292\u5BBD\u70EB\u4E60\u6751\u53CC\u8679\u6865",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u53CC\u8679\u6865\u571F\u7F50\u7096\u9E21\uFF08\u6BCD\u4EB2\u7684\u5473\u9053\uFF09\u300130\u5143\u4E00\u58F6\u624B\u51B2\u6216\u8679\u5438\u58F6\u716E\u5496\u5561:\u63D0\u4F9B\u5496\u5561\u82B1\u871C\u3001\u767D\u7CD6\u3001\u7EAF\u725B\u5976\u3001\u51B0\u5757",description:"\u8BA9\u5496\u5561\u5927\u4F17\u5316\u3001\u51B7\u996E\u3001\u70ED\u54C1\u3001\u7EAF\u539A\u7684\u5496\u5561\u878D\u5165\u5976\u9999\u52A0\u4E0A\u8702\u871C\u7684\u751C\u8BA9\u4E0D\u4F1A\u559D\u5496\u5561\u7684\u4EBA\u7231\u4E0A\u559D\u5496\u5561\u3002",price:"10-30",nearby:"\u56FD\u5BB6\u7EA7\u91CD\u70B9\u4FDD\u62A4\u6587\u7269\u2014\u2014300\u591A\u5E74\u5386\u53F2\u7684\u8336\u9A6C\u53E4\u9053\u53CC\u8679\u6865",notes:"\u9AD8\u9ECE\u8D21\u5C71\u4E0B\u6F5E\u6C5F\u575D\u516C\u8DEF\u8FB9\u5F00\u4E8613\u4E2A\u5E74\u5934\u7684\u8DEF\u8FB9\u5496\u5561\u9986",photos:["b0-13-0","b0-13-1","b0-13-2"],x:691,y:484,i:2,k:2,n:31,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-14",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"Fika \u83F2\u5496 \u65E5\u5496\u591C\u9152",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4E0A\u5DF7\u8857\uFF0CFIKA\u83F2\u5496",hours:"14:00-2:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561\u5957\u9910 \u5C71\u6942\u9152\u5957\u9910",description:"\u5C71\u6942\u9152\u662F\u6211\u4EEC\u7528\u4F0F\u7279\u52A0\u6CE1\u4E86\u4E09\u4E2A\u6708\u53C8\u8C03\u7684 \u65E0\u53EF\u66FF\u4EE3 \u975E\u5E38\u9002\u53E3",price:"48",nearby:"\u6613\u7F57\u6C60",notes:"",photos:["b0-14-0","b0-14-1","b0-14-2","b0-14-3","b0-14-4","b0-14-5","b0-14-6","b0-14-7","b0-14-8","b0-14-9"],x:1006,y:692,i:2,k:2,n:32,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-15",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u9AD8\u9ECE\u8D21\u5496\u5561\u9986\uFF08\u9AD8\u9ECE\u4E4B\u5FC3\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9686\u9633\u8DEF\u4FDD\u5C71\u5E02\u56FE\u4E66\u9986\u897F\u4FA7\uFF0C\u9AD8\u9ECE\u8D21\u5496\u5561\u9986",hours:"9:00-22:30",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561",description:"\u5546\u52A1\u6D3D\u8C08\u7684\u4E0D\u9519\u9009\u62E9\uFF0C\u6B22\u8FCE\u4F18\u7F8E\u5B89\u9759\uFF0C\u5496\u5561\u5F88\u9999",price:"21",nearby:"\u535A\u7269\u9986 \u6587\u5316\u9986  \u56FE\u4E66\u9986",notes:"",photos:["b0-15-0","b0-15-1","b0-15-2"],x:1048,y:610,i:2,k:2,n:33,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-16",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u56DB\u53F6\u5496\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4E94\u6D32\u56FD\u9645\u5E7F\u573A10\u680B127\u53F7",hours:"8:00\u201423:00",awards:"\u6700\u5177\u4EBA\u6C14\u5496\u5561\u9986",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u9178\u89D2\u6C14\u6CE1\u7F8E\u5F0F",description:"\u5E97\u94FA\u88C5\u4FEE\u6574\u4F53\u7EFF\u8272\u6E05\u65B0\u8C03\uFF0C\u62CD\u7167\u51FA\u7247\uFF0C\u98CE\u683C\u7B80\u7EA6\uFF0C\u662F\u4E2A\u559D\u4E0B\u5348\u8336\u7684\u597D\u5730\u65B9",price:"15",nearby:"\u4E94\u6D32\u56FD\u9645",notes:"",photos:["b0-16-0","b0-16-1"],x:1058,y:668,i:2,k:2,n:34,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-17",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u7F57\u5C3C\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF21\u53F7\uFF0C\u6C38\u660C\u9A6C\u91CC\u5546\u4E1A\u4E2D\u5FC3",hours:"8:00-23:00",awards:"\u65E0",travel:"\u516C\u5171\u6C7D\u8F66\uFF0C\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u677E\u67CF\u62FF\u94C1\uFF0C\u6469\u5361",description:"\u7CBE\u9009\u9AD8\u9ECE\u8D21\u5C71\u7F57\u5C3C\u677E\u67CF\u4E4B\u4E0B\u57FA\u5730\u677E\u6728\u677E\u82B1\u7C89\u52A0\u4E0A\u7279\u6709\u7684\u677E\u67CF\u82B1\u8702\u871C\uFF0C\u53E3\u611F\u72EC\u4E00\u65E0\u4E8C\u3002",price:"29",nearby:"\u6613\u7F57\u6C60",notes:"",photos:["b0-17-0","b0-17-1","b0-17-2","b0-17-3","b0-17-4","b0-17-5","b0-17-6","b0-17-7","b0-17-8"],x:952,y:605,i:2,k:2,n:35,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-18",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u7F57\u5C3C\u5496\u5561\uFF08\u677F\u6865\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9752\u9F99\u8857270\u53F7\uFF0C\u7F57\u5C3C\u5496\u5561(\u677F\u6865\u5E97)",hours:"11:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u6B65\u884C\uFF0C\u516C\u5171\u4EA4\u901A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u677E\u67CF\u4E4B\u4E0B\uFF0C1890\uFF0C\u4E91\u5357\u5C0F\u7C92\u5496\u5561",description:"\u5750\u843D\u4E8E\u53E4\u5357\u65B9\u201C\u4E1D\u7EF8\u4E4B\u8DEF\u201D\u7684\u91CD\u8981\u9A7F\u7AD9\u9752\u9F99\u8857\uFF0C\u9752\u9F99\u8857\u7D20\u6709\u201C\u5317\u6D25\u70DF\u67F3\u201D\u3001\u201C\u6885\u82B1\u53E4\u6E21\u201D \u7684\u7F8E\u8A89\uFF0C\u5728\u81F3\u4ECA\u67092000\u591A\u5E74\u5386\u53F2\u7684\u53E4\u8857\u9053\u8D4F\u7532\u9A6C\u7248\u753B\u3001\u4F20\u7EDF\u624B\u827A\uFF0C\u54C1\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561\u3002",price:"20-100",nearby:"\u9F99\u738B\u5858\uFF0C\u5367\u4F5B\u5BFA\uFF0C\u516B\u6212\u5BFA",notes:"",photos:["b0-18-0","b0-18-1","b0-18-2"],x:1076,y:620,i:2,k:2,n:36,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-19",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u9686\u9633\u533A\u7F57\u5C3C\u4E66\u5427\u996E\u54C1\u5E97",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AG320\uFF0C\u9686\u9633\u533A\u543E\u60A6\u5E7F\u573A(G320\u897F300\u7C73)",hours:"10:00-22:30",awards:"\u65E0",travel:"\u516C\u4EA4\u8F6622/5/23",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:`\u6296\u97F3\uFF1A\u679C\u8336/\u624B\u51B2\u5957\u9910
\u7F8E\u56E2\uFF1A\u5496\u5561/\u679C\u6C41\u5957\u9910`,description:"\u4EF7\u683C\u5B9E\u60E0\uFF0C\u5473\u9053\u597D\uFF0C\u73AF\u5883\u597D\uFF0C\u5496\u5561\u9009\u7528\u767E\u5206\u767E\u963F\u62C9\u6BD4\u5361\u8C46",price:"20",nearby:"\u543E\u60A6\u5E7F\u573A",notes:"",photos:["b0-19-0","b0-19-1"],x:979,y:684,i:2,k:2,n:37,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-20",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u679C\u99A8\u5496\u5561\u9986\uFF08\u706B\u8F66\u7AD9\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u660C\u8857\u9053\u6613\u7574\u793E\u533A\u4FDD\u5C71\u706B\u8F66\u7AD9\u7535\u4FE1\u516C\u53F8\u8425\u4E1A\u5385\u5185",hours:"09:00-17:00",awards:"\u65E0",travel:"\u4EA4\u901A\u4FBF\u5229",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2",description:"\u4E91\u5357\u5C0F\u7C92\u5496\u5561\u9500\u552E\u53CA\u996E\u54C1\u7C7B",price:"15",nearby:"\u4FDD\u5C71\u7AD9\u524D\u5E7F\u573A",notes:"\u52A8\u8F66\u7AD9\u51FA\u7AD9\u53E3\u4E00\u697C",photos:["b0-20-0","b0-20-1","b0-20-2","b0-20-3"],x:990,y:565,i:2,k:2,n:38,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-21",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u679C\u99A8\u732B\u5C4E\u5496\u5561\uFF08\u5EFA\u8BBE\u8DEF\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5EFA\u8BBE\u8DEF35\u53F7\uFF0C\u9686\u9633\u533A\u519C\u4E1A\u5C40\u674F\u82B1\u4F4F\u5B85\u533A(\u5EFA\u8BBE\u8DEF)",hours:"8:00-17:30",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u5496\u5561",description:"\u732B\u5C4E\u5496\u5561",price:"36",nearby:"\u9752\u534E\u6D77\u6E7F\u5730\u516C\u56ED",notes:"",photos:["b0-21-0"],x:1029,y:708,i:2,k:2,n:39,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-22",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u9AD8\u9ECE\u8D21\u4E4B\u5FC3\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u65B0\u5929\u5730\u5C0F\u7C92\u5496\u5561\u5927\u53A6\u4E8C\u697C\uFF0C\u9AD8\u9ECE\u8D21\u4E4B\u5FC3\u5496\u5561\u9986",hours:"10:00-21:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF1A\u5BFC\u822A\u641C\u7D22\u201C\u9AD8\u9ECE\u8D21\u4E4B\u5FC3\u5496\u5561\u9986\u201D/\u201C\u5C0F\u7C92\u5496\u5561\u5927\u53A6\u201D-\u4E0A\u4E8C\u697C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5361\u8482\u59C6\u3001\u624B\u51B2\u94C1\u76AE\u5361",description:"\u9002\u5408\u6253\u5361\u3001\u62CD\u7167\uFF0C\u8FDB\u884C\u5496\u5561\u51B2\u6CE1\u4F53\u9A8C\u4EE5\u53CA\u5496\u5561\u6587\u5316\u77E5\u8BC6\u7684\u4EA4\u6D41\uFF1B\u9002\u5408\u5546\u52A1\u6D3D\u8C08\u3001\u63D0\u4F9B\u63A5\u5F85\u670D\u52A1",price:"50-200",nearby:"\u52D0\u8D6B\u5C0F\u9547\u3001\u9AD8\u9ECE\u4E4B\u5FC3\u97F3\u4E50\u9910\u5427\u3001\u70ED\u7ECF\u6240\u6F5E\u6C5F\u575D\u79D1\u7814\u57FA\u5730\u3001",notes:"",photos:["b0-22-0","b0-22-1"],x:731,y:781,i:2,k:2,n:40,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-23",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E91\u5357\u7701\u7ACB\u6625\u51BB\u5E72\u98DF\u54C1\u6709\u9650\u516C\u53F8\uFF08\u57CE\u5357\u4F53\u9A8C\u9986\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u65B0\u6865\u8DEF23\u53F7\u6C38\u660C\u6587\u5316\u56ED\u4E8C\u671FB\u533A001\u5BA4\uFF0C\u4FDD\u5C71\u5E02\u5C71\u7530\u79CD\u690D\u6709\u9650\u8D23\u4EFB\u516C\u53F8",hours:"09:00-23:00",awards:"\u88AB\u6388\u4E88\u4FDD\u5C71\u5E02\u5496\u5561\u4EA7\u4E1A\u534F\u4F1A\u526F\u4F1A\u957F\u5355\u4F4D\u30012023\u5E74\u516C\u76CA\u52DF\u6350\u5148\u8FDB\u96C6\u4F53\u3001\u5496\u5561\u4EA7\u4E1A\u79D1\u6280\u521B\u65B0\u578B\u4F01\u4E1A",travel:"\u4F53\u9A8C\u5E97\u4F4D\u4E8E\u4FDD\u5C71\u5E02\u4E2D\u5FC3\u57CE\u533A\u4EE5\u5357\uFF0C\u65E2\u65B0\u6865\u8DEF\u548C\u6B63\u9633\u5317\u8DEF\u5341\u5B57\u8DEF\u53E3\u4EA4\u53C9\u5904\uFF0C\u4E34\u8FD1\u5BA2\u8FD0\u5357\u7AD9\u3001\u516C\u4EA4\u5357\u7AD9\uFF0C\u5B89\u5229\u533B\u9662\u3001\u4EA4\u901A\u975E\u5E38\u4FBF\u5229\uFF1B\u51FA\u79DF\u8F66\u3001\u516C\u4EA4\u8F66\u3001\u987A\u98CE\u8F66\u3001\u81EA\u9A7E\u3001\u6B65\u884C\u6216\u5171\u4EAB\u5355\u8F66\u7B49\u90FD\u80FD\u76F4\u8FBE\u4F53\u9A8C\u5E97\u95E8\u53E3\u3002",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7279\u8272\u624B\u51B2\u5496\u5561\u3001\u51BB\u5E72\u5496\u5561\u7C89\u3001\u7279\u8C03\u679C\u5496\u3001\u53E4\u6CD5\u5496\u5561\u3001\u7EA2\u7CD6\u5496\u5561\u716E\u9E21\u86CB\u7B49\u5404\u8272\u751C\u54C1\u5C0F\u5403\u3002",description:"\u6211\u4EEC\u6CE8\u91CD\u5496\u5561\u52A0\u5DE5\u7684\u6BCF\u4E00\u4E2A\u73AF\u8282\uFF0C\u4ECE\u4E00\u7C92\u79CD\u5B50\u5F00\u59CB\u3002\u516C\u53F8\u6709\u81EA\u5DF1\u7684\u5496\u5561\u79CD\u690D\u57FA\u57301000\u4EA9\uFF0C\u6BCF\u5E74\u80B2\u82D7200\u4E07\u682A\uFF0C\u6218\u7565\u5408\u4F5C\u7684\u57FA\u5730\u8FD1\u4E07\u4EA9\uFF0C\u53EF\u6301\u7EED\u4FDD\u8BC1\u5496\u5561\u539F\u6750\u6599\u6E90\u5934\u53EF\u6EAF\uFF0C\u7EFF\u8272\u6709\u673A\u3002\u4F53\u9A8C\u5E97\u5206\u4E3A\u5BA4\u5185\u3001\u5BA4\u5916\u5496\u5561\u4F53\u9A8C\u533A\uFF0C\u5BA4\u5185\u6709\u5496\u5561\u996E\u54C1\u4F11\u95F2\u533A\u3001\u5496\u5561\u8C46\u53CA\u4E03\u5F69\u51BB\u6210\u54C1\u5C55\u793A\u533A\u3001\u8FD8\u6709\u5404\u79CD\u5404\u6837\u7684\u5496\u5561\u5668\u5177\u5C55\u793A\u533A\u3002\u4F53\u9A8C\u9986\u5185\u73AF\u5883\u4F18\u96C5\u3001\u6E29\u99A8\u8212\u9002\uFF0C\u5230\u8FD9\u91CC\u53EF\u4EE5\u4EAB\u53D7\u4E00\u6BB5\u9759\u8C27\u3001\u5C5E\u4E8E\u4F60\u81EA\u5DF1\u7684\u4F11\u95F2\u65F6\u5149\u3002",price:"58",nearby:"\u4F53\u9A8C\u5E97\u4F4D\u4E8E\u4FDD\u5C71\u5E02\u4E2D\u5FC3\u57CE\u533A\u4EE5\u5357\uFF0C\u4E34\u8FD1\u5BA2\u8FD0\u5357\u7AD9\u3001\u516C\u4EA4\u5357\u7AD9\u3001\u9644\u8FD1\u6709\u5927\u578B\u519C\u8D38\u5E02\u573A\u3001\u4E09\u9986\u6587\u5316\u5E7F\u573A\uFF08\u535A\u7269\u9986\u3001\u6587\u5316\u9986\u3001\u56FE\u4E66\u9986\uFF09\u3001\u4E09\u9986\u591C\u5E02\u5C0F\u5403\u8857\u3001\u5B89\u5229\u533B\u9662\u3001\u8D85\u5E02\u7B49\u5404\u79CD\u5404\u6837\u7684\u4FDD\u5C71\u5F53\u5730\u7279\u8272\u7F8E\u98DF\u90FD\u5728\u4F53\u9A8C\u5E97\u9644\u8FD1\u3002",notes:"\u4F53\u9A8C\u9986\u4F4D\u4E8E\u4E2D\u5FC3\u57CE\u533A\u4EE5\u5357\u3001\u4EA4\u901A\u4FBF\u5229\uFF0C\u9664\u4E86\u5404\u79CD\u5404\u6837\u7279\u8272\u53E3\u5473\u7684\u5496\u5561\u996E\u54C1\u4EE5\u5916\uFF0C\u4F53\u9A8C\u533A\u5BA4\u5916\u8FD8\u589E\u8BBE\u4E86\u53E4\u6CD5\u5496\u5561\u4F53\u9A8C\u533A\uFF0C\u60A8\u53EF\u4EE5\u5E26\u4E0A\u5BB6\u4EBA\u548C\u5B69\u5B50\u4E00\u8D77\u6765\u4F53\u9A8C\u53E4\u6CD5\u624B\u78E8\u5496\u5561\uFF0C\u81EA\u5DF1\u52A8\u624B\u5728\u77F3\u78E8\u4E0A\u78E8\u5496\u5561\uFF0C\u78E8\u5B8C\u4E4B\u540E\u5728\u8BA9\u6211\u4EEC\u4E13\u4E1A\u7684\u670D\u52A1\u5458\u4E3A\u60A8\u716E\u4E0A\u4E00\u7897\u6211\u4EEC\u7684\u62DB\u724C\u7279\u8272\u201C\u5496\u5561\u716E\u9E21\u86CB\u201D\uFF0C\u9E21\u86CB\u7684\u9C9C\u5AE9\u52A0\u4E0A\u5496\u5561\u72EC\u7279\u800C\u53C8\u4E0E\u6D53\u90C1\u7684\u9999\u6C14\u5B8C\u7F8E\u7ED3\u5408\u5728\u4E00\u8D77\uFF0C\u4F1A\u7ED9\u4EBA\u5E26\u6765\u4E00\u79CD\u4E0D\u4E00\u6837\u7684\u4F53\u9A8C\u3002\u53E6\u5916\uFF0C\u6211\u4EEC\u8FD8\u514D\u8D39\u589E\u8BBE\u4E86\u5BB6\u5EAD\u5F0F\u5496\u5561\u70D8\u7119\u4F53\u9A8C\u533A\uFF0C\u60A8\u548C\u5BB6\u4EBA\u53EF\u4EE5\u5728\u8FD9\u91CC\u514D\u8D39\u4F53\u9A8C\u81EA\u5DF1\u70D8\u7119\u5496\u5561\u8C46\u7684\u4E50\u8DA3\u3002",photos:["b0-23-0","b0-23-1","b0-23-2","b0-23-3"],x:967,y:581,i:2,k:2,n:41,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-24",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5CA9\u58A8\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u548C\u5E73\u8DEF8\u53F7\uFF0C\u5CA9\u58A8\u5496\u5561",hours:"11:00-23:00",awards:"\u65E0",travel:"\u4E58\u8F66\u6216\u516C\u4EA4\u5230\u5347\u9633\u8DEF\u79FB\u52A8\u5927\u53A6\u8DEF\u53E3\uFF0C\u5F80\u4E1C\u6B65\u884C400m\u5230\u8FBE\u5CA9\u58A8\u5496\u5561",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5CA9\u58A8\u7279\u8C03\u5496\u5561",description:"\u65B0\u5DE5\u4E1A\u98CE\u88C5\u4FEE\uFF0C\u5916\u666F\u4EE5\u9C9C\u82B1\u505A\u6210\u7684\u82B1\u5899\uFF0C\u5185\u90E8\u4EE5\u9ED1\u767D\u7070\u4E3A\u4E3B\u7684\u88C5\u4FEE\u98CE\u683C\uFF0C\u6253\u5361\u51FA\u7247\u7387\u9AD8",price:"24",nearby:"\u4EC1\u5BFF\u95E8\u3001\u4E94\u6D32",notes:"",photos:["b0-24-0","b0-24-1","b0-24-2","b0-24-3"],x:1079,y:649,i:2,k:2,n:42,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-25",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E91\u5357\u519C\u57A6\u767E\u82B1\u5CAD\u5496\u5561\u6709\u9650\u516C\u53F8\u5496\u5561\u9986\uFF08\u8D5B\u7C73\u5C14\u5496\u5561\u9986\uFF09",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u8292\u5BBD\u5F5D\u65CF\u50A3\u65CF\u4E61\u767D\u82B1\u6797\u6751",hours:"8:30-20:30",awards:"\u4E91\u5357\u7701\u6797\u519C\u4E13\u4E1A\u5408\u4F5C\u793E\u7701\u7EA7\u793A\u8303\u793E\uFF0C\u4E91\u5357\u7701\u7701\u7EA7\u6210\u957F\u578B\u4E2D\u5C0F\u4F01\u4E1A",travel:"\u81EA\u9A7E\uFF0C\u5F92\u6B65",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5404\u79CD\u54C1\u79CD\u3001\u5904\u7406\u65B9\u5F0F\u624B\u51B2\u5496\u5561\u3001\u51B0\u5496\u5561\u3001\u70D8\u7119\u8C46\uFF0C\u4EE3\u52A0\u5DE5\u70D8\u7119\u70B9",description:"\u624B\u51B2\u5355\u54C1\u5496\u5561\u54C1\u8D28\u4E0A\u4E58\uFF0C\u53E3\u611F\u9187\u539A\uFF0C\u9999\u6C14\u6301\u4E45\uFF1B\u590F\u65E5\u51B0\u5496\u89E3\u6691\u6E05\u751C\uFF0C\u56DE\u7518\u60A0\u8FDC",price:"30",nearby:"\u767E\u82B1\u5CAD\u9634\u9633\u8C37\u6E29\u6CC9\uFF0C\u70ED\u5E26\u96E8\u6797\u5F92\u6B65\u5C0F\u73AF\u7EBF\uFF0C\u9AD8\u5C71\u7011\u5E03\uFF0C\u751F\u7269\u591A\u6837\u6027\u79D1\u666E\u6559\u80B2\u57FA\u5730\uFF0C\u9AD8\u9ECE\u8D21\u5C71\u81EA\u7136\u666F\u533A",notes:"\u672C\u5496\u5561\u9986\u53EF\u63A5\u53D7\u5B9A\u5236\u5316\u70D8\u7119\u5496\u5561\u8C46\uFF0C\u627F\u63A5\u7EBF\u4E0A\u53D1\u8D27\u4F53\u9A8C\uFF0C\u6240\u552E\u5496\u5561\u8C46\u5747\u4E3A\u672C\u5730\u54C1\u79CD\u4E91\u5357\u5C0F\u7C92\u5496\u5561\uFF08\u94C1\u76AE\u5361\u3001\u5361\u8482\u59C6\u3001\u9EC4\u6CE2\u90A6\uFF09\uFF0C\u91C7\u75281200\u7C73\u4EE5\u4E0A\u6D77\u62D4\u7684\u5496\u5561\u9C9C\u679C\u7ECF\u4E25\u683C\u7B5B\u9009\u7EAF\u7EA2\u679C\uFF0C\u628A\u63A7\u7CBE\u5236\u8FC7\u7A0B\uFF0C\u5168\u6D41\u7A0B\u4EB2\u81EA\u64CD\u4F5C\uFF0C\u4FDD\u8BC1\u54C1\u8D28\u51FA\u54C1\u3002",photos:["b0-25-0","b0-25-1","b0-25-2","b0-25-3","b0-25-4"],x:677,y:435,i:2,k:2,n:43,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-26",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u652F\u70B9\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u57CE\u5357\u76DB\u4E16\u4E1C\u6B65\u884C\u8857\u91CCI-9\u4E00\u5BA4\uFF0C\u652F\u70B9\u5496\u5561(\u5317\u666F\u6B65\u884C\u8857\u5E97)",hours:"12:00-21:00",awards:"2022\u95F5\u884C\u4E00\u4FDD\u5C71\u52B3\u52A1\u534F\u4F5C\u5496\u5561\u6280\u80FD\u57F9\u8BAD\u300A\u51B2\u716E\u4EA4\u6D41\u8D5B\u51A0\u519B\u300B\u3001\u9648\u6587\u5B87\u540C\u5FD7\uFF1A\u5728\u6F5E\u6C5F\u9547\u7B2C\u4E94\u5C4A\u5496\u5561\u6587\u5316\u65C5\u6E38\u8282\u201C\u4E2D\u5496\u676F\u201D\u5496\u5561\u624B\u51B2\u8D5B\u4E2D\u83B7\u5F97\u4E9A\u519B\uFF1B\u9648\u6587\u5B87\u540C\u5FD7\u8363\u83B7\u4FDD\u5C71\u5E02\u7B2C\u56DB\u5C4A\u804C\u4E1A\u6280\u80FD\u5927\u8D5B\u5496\u5561\u5E08\u6BD4\u8D5B\u4E8C\u7B49\u5956",travel:"\u4E58\u5750\u516C\u5171\u4EA4\u901A\u81EA\u9A7E\u6216\u6B65\u884C\u81F3\u652F\u70B9\u5496\u5561",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u624B\u51B2\u5496\u5561\uFF0C\u521B\u610F\u5496\u5561\uFF0C\u610F\u5F0F\u5496\u5561",description:"\u8001\u677F\u7ECF\u8425\u5496\u5561\u5E97\u56DB\u5E74\uFF0C\u4E0D\u65AD\u589E\u52A0\u50A8\u5907\u548C\u66F4\u65B0\u5496\u5561\u77E5\u8BC6\u3002\u8BA4\u771F\u79D1\u5B66\u3001\u4E25\u8C28\u7684\u51FA\u54C1\u6BCF\u4E00\u676F\u5496\u5561\u3002\u5728\u672C\u5730\u53C2\u52A0\u5927\u5C0F\u5496\u5561\u8D5B\u4E8B\u90FD\u83B7\u5F97\u8F83\u597D\u6210\u7EE9\uFF01",price:"20",nearby:"\u4E09\u9986\u535A\u7269\u9986\u3001\u6C34\u666F\u6B65\u884C\u8857",notes:"",photos:["b0-26-0","b0-26-1","b0-26-2","b0-26-3","b0-26-4","b0-26-5","b0-26-6","b0-26-7"],x:990,y:715,i:2,k:2,n:44,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-27",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"ROSWEET\u671D\u82B1\u5915\u98DF",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9999\u67F1\u5DF74\u53F7\uFF0C\u9686\u9633\u533A\u4FDD\u5C71\u5170\u90FD\u996D\u5E97\u897F\u5317(\u516B\u4E00\u8DEF\u897F)",hours:"10:00-20:00",awards:"\u4E3B\u7406\u4EBA\u8363\u83B7\u591A\u9879\u5496\u5561\u8D5B\u4E8B\u51A0\u519B",travel:"\u6B65\u884C/\u4E58\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u82F9\u679C\u51B7\u8403\u3001\u62FF\u94C1\u7F8E\u5F0F\u5957\u9910",description:"\u4E00\u5BB6\u82B1\u827A\u4E0E\u5496\u5561\u7684\u96C6\u5408\u5E97\uFF0C\u73AF\u5883\u4F18\u7F8E\uFF0C\u4E0D\u7BA1\u662F\u82B1\u827A\u8FD8\u662F\u5496\u5561\uFF0C\u90FD\u53EF\u4EE5\u7ED9\u5BA2\u4EBA\u4E13\u4E1A\u7684\u4F53\u9A8C",price:"25\u5DE6\u53F3",nearby:"\u4FDD\u5CAB\u5E7F\u573A\u3001\u592A\u4FDD\u516C\u56ED\u3001\u6613\u7F57\u6C60\u516C\u56ED",notes:"",photos:["b0-27-0","b0-27-1","b0-27-2","b0-27-3","b0-27-4","b0-27-5","b0-27-6","b0-27-7"],x:951,y:676,i:2,k:2,n:45,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-28",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4FDD\u5C71\u9192\u60A6\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4EC1\u5BFF\u95E8\u885717\u53F7\uFF0C\u9017\u4F34\u5320\u521B\u610F\u96C6\u5E02",hours:"8:30-24:00",awards:"\u65E0",travel:"\u81EA\u9A7E\uFF0C\u6B65\u884C\uFF0C\u4FDD\u5CAB\u897F\u8DEF\u81F3\u592A\u4FDD\u5C71\u811A\u53F3\u8F6C\u4EC1\u5BFF\u95E8\u885717\u53F7",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561\u878D\u548C\u70E4\u8089\u5957\u9910",description:"\u4EA4\u901A\u4FBF\u5229\uFF0C\u73AF\u5883\u4F18\u7F8E\uFF0C\u670D\u52A1\u4F18\u8D28\uFF0C\u590D\u53E4\u7684\u56DB\u5408\u9662\uFF0C\u82B1\u9999\u6251\u9F3B\uFF0C\u7CBE\u9009\u4F18\u8D28\u5C0F\u7C92\u5496\u5561\u6D53\u90C1\u9187\u9999\u4E0E\u53E3\u611F\u4E30\u5BCC\u591A\u6837\u7684\u4E2D\u5F0F\u751C\u70B9(\u5982\u6843\u82B1\u9165\uFF0C\u8309\u8389\u8336\u9165\uFF0C\u73AB\u7470\u8354\u679D\u7CD5)\u5B8C\u7F8E\u7ED3\u5408\uFF0C\u56F4\u7089\u70E4\u8089\uFF0C\u5C4B\u9876\u89C2\u661F\u8D4F\u6708\uFF0C\u662F\u4E00\u79CD\u7CBE\u81F4\u751F\u6D3B\u7684\u4EAB\u53D7\uFF0C\u4E5F\u662F\u5546\u4E1A\u6D3D\u8C08\uFF0C\u95F2\u6687\u4E4B\u4F59\u7684\u6253\u5361\u9996\u9009\u4E4B\u5730\uFF01",price:"50",nearby:"\u592A\u4FDD\u516C\u56ED\uFF0C\u7389\u7687\u9601\uFF0C\u4EC1\u5BFF\u95E8\u5386\u53F2\u6587\u5316\u8857\u533A",notes:"",photos:["b0-28-0","b0-28-1","b0-28-2","b0-28-3","b0-28-4"],x:1058,y:696,i:2,k:2,n:46,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-29",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"FunkCoffee",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u592A\u4FDD\u96C6\u8403A31-2\uFF0CFunkCoffee",hours:"12:00-21:30",awards:"\u65E0",travel:"\u81EA\u9A7E\u3001\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u83E0\u841D\u7F8E\u5F0F\u3001\u8461\u8404\u7F8E\u5F0F\u3001\u63A5\u9AA8\u6728\u51B0\u6447",description:"FUNKCOFFEE\u8BDE\u751F\u4E8E\u201C\u97F3\u4E50\u548C\u5496\u5561\u5982\u540C\u751F\u6D3B\u7684\u89E3\u836F\u201D\uFF0C\u5B9A\u4E49\u662F\u8981\u6253\u7834\u5E38\u89C4\uFF0C\u878D\u5408\u9ED1\u80F6\u5531\u7247\u548C\u5496\u5561\u7406\u5FF5\uFF0C\u56DE\u5F52\u672C\u771F",price:"20",nearby:"\u592A\u4FDD\u5C71\u516C\u56ED\u3001\u6613\u7F57\u6C60\u516C\u56ED",notes:"",photos:["b0-29-0","b0-29-1","b0-29-2","b0-29-3","b0-29-4","b0-29-5","b0-29-6"],x:927,y:644,i:2,k:2,n:47,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-30",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E0D\u6B62\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4E5D\u9686\u8857\u9053\u7389\u6CC9\u8DEF56\u53F7\u96444\u53F7\uFF0C\u4E0D\u6B62\xB7\u5496\u5561COFFEE",hours:"12:00-19:00",awards:"\u670D\u52A1\u7528\u5FC3\u5496\u5561\u597D\u8BC4\u6027\u4EF7\u6BD4\u9AD8",travel:"\u81EA\u9A7E\u516C\u4EA4\u6B65\u884C\u7686\u53EF\u3001\u4EA4\u901A\u4FBF\u5229",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u82B1\u679C\u5496\u5561\u5957\u9910",description:"\u4F4D\u7F6E\u826F\u597D\u3001\u5496\u5561\u5236\u4F5C\u7528\u5FC3\u6709\u6027\u4EF7\u6BD4\u3001\u8212\u9002\u60EC\u610F\u7684\u5C0F\u5E97",price:"21",nearby:"\u4EC1\u5BFF\u95E8\u3001\u592A\u4FDD\u68EE\u6797\u516C\u56ED",notes:"",photos:["b0-30-0","b0-30-1","b0-30-2"],x:1087,y:677,i:2,k:2,n:48,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-31",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u6F5E\u9876\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C49\u8425\u8D70\u9A6C\u53E4\u9547\u6F5E\u9876\u5496\u5561\uFF0C\u6F5E\u9876\u5496\u5561",hours:"10:30-9:00",awards:"\u65E0",travel:"21\u8DEF\u516C\u4EA4\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6F5E\u9876\u7518\u6CB9\u4E8C\u8102\u9ED1\u5496\u5561",description:"\u5404\u8272\u5404\u6837\u7684\u5496\u5561\u4EA7\u54C1\uFF0C\u73AF\u5883\u4F18\u7F8E\uFF0C\u5F85\u5BA2\u53CB\u597D\uFF0C\u4EF7\u683C\u5B9E\u60E0\uFF0C\u63D0\u4F9B\u514D\u8D39\u5496\u5561\uFF0C\u63D0\u4F9B\u514D\u8D39\u4F11\u606F\u533A\uFF0C\u63D0\u4F9B\u514D\u8D39\u4E66\u7C4D\uFF0C\u63D0\u4F9BK\u6B4C\u670D\u52A1.",price:"10-50",nearby:"\u4E1C\u5C71\u516C\u56ED\uFF0C\u6C49\u8425\u8D70\u9A6C\u53E4\u9547",notes:"",photos:["b0-31-0","b0-31-1","b0-31-2","b0-31-3"],x:1084,y:722,i:2,k:2,n:49,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-32",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u58F9\u6811\u5609\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u76DB\u8857\u9053\u529E\u4E8B\u5904\u6768\u5B98\u793E\u533A\u6751\u6C11\u59D4\u5458\u4F1A\u6C49\u8425\u8D70\u9A6C\u53E4\u9547\u4E00\u671F2\u680B13-14\u53F7\uFF0C\u58F9\u6811\u5609\u5496\u5561\u9986",hours:"9:00-18:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u7279\u8272\u9910\u996E",description:"\u77F3\u659B\u4E3B\u9898\u5496\u5561\u9986",price:"45",nearby:"\u9752\u534E\u6D77\u516C\u56ED",notes:"",photos:["b0-32-0","b0-32-1","b0-32-2","b0-32-3","b0-32-4"],x:1113,y:714,i:2,k:2,n:50,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-33",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E00\u862D\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u660C\u8857\u9053\u592A\u4FDD\u5317\u8DEF\u4E1C\u4FA7227\u53F7\uFF0C\u4E00\u862D\u5496\u5561",hours:"9:00-22:30",awards:"\u65E0",travel:"\u592A\u4FDD\u5317\u8DEF\u82B1\u5343\u6811\u5BF9\u9762",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"Dirty\u6C61\u5496\u5561\u3001\u4E00\u862D\u5496\u5561\u3001\u602A\u8354\u53E4\u549A\u3001\u534E\u592B\u997C\u3001\u6E05\u8FC8\u51B0\u62FF\u94C1\u3001\u6930\u5976\u65E0\u7CD6\u62FF\u94C1\u3001\u9EC4\u6CB9\u62FF\u94C1",description:"\u62DB\u724C\uFF0C\u5E97\u5185\u597D\u8BC4\u70ED\u9500\u4EA7\u54C1\u3002\u7528\u5FC3\u505A\u597D\u6BCF\u4E00\u676F\u5496\u5561\uFF0C\u9009\u7528\u5065\u5EB7\u4F18\u8D28\u98DF\u6750\uFF0C\u8BA9\u987E\u5BA2\u4EAB\u53D7\u4E00\u676F\u5065\u5EB7\u597D\u559D\u7684\u5496\u5561\uFF01",price:"25",nearby:"\u82B1\u5343\u6811\u5065\u4E4B\u4F73\u6B63\u5BF9\u9762",notes:"",photos:["b0-33-0","b0-33-1","b0-33-2","b0-33-3","b0-33-4","b0-33-5","b0-33-6","b0-33-7","b0-33-8"],x:923,y:614,i:2,k:2,n:51,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-34",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u7247\u523B\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u516B\u4E00\u8DEF84\u53F7\uFF0C\u4FDD\u5C71\u5170\u90FD\u9152\u5E97\u7BA1\u7406\u6709\u9650\u8D23\u4EFB\u516C\u53F8(\u516B\u4E00\u8DEF)",hours:"10:00-21:30",awards:"\u65E0",travel:"\u90FD\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u5496\u5561",description:"\u996E\u54C1\u5473\u9053\u4E0D\u9519\uFF0C\u73AF\u5883\u6E05\u96C5\uFF0C\u4F11\u95F2\u5C0F\u805A\u597D\u53BB\u5904",price:"19",nearby:"\u592A\u4FDD\u5C71",notes:"",photos:["b0-34-0","b0-34-1","b0-34-2"],x:961,y:709,i:2,k:2,n:52,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-35",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u718A\u732B\u516C\u793E\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u592A\u4FDD\u5317\u8DEF217\u53F7\uFF0C\u718A\u732B\u516C\u793E",hours:"9:30-22:30",awards:"\u65E0",travel:"\u5747\u53EF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7C73\u9999\u7279\u8C03\uFF0C\u7CD6\u6E23\u7F8E\u5F0F",description:"\u9ED1\u767D\u8BBE\u8BA1\uFF0C\u642D\u914D\u9732\u8425\u98CE\uFF0C\u7ECF\u5178\u7F8E\u5F0F\u5F00\u5C40\uFF0C\u6EE1\u8DB3\u4F60\u7684\u5473\u857E",price:"20",nearby:"\u592A\u4FDD\u5C71",notes:"",photos:["b0-35-0","b0-35-1","b0-35-2","b0-35-3"],x:922,y:673,i:2,k:2,n:53,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-36",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u9E64\u83B1\u5496\u5561\u4F53\u9A8C\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9ECE\u5C71\u8DEF192\u53BF\uFF0C\u4FDD\u5C71\u9E64\u83B1\u98DF\u54C1\u6709\u9650\u516C\u53F8",hours:"08:30-18:00",awards:"\u9752\u5C11\u5E74\u7814\u5B66\u57FA\u5730",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561",description:"\u5496\u5561\u5DE5\u5382\uFF0C\u5496\u5561\u4F53\u9A8C",price:"50",nearby:"\u52D0\u8D6B \u8D67\u6D52",notes:"",photos:["b0-36-0","b0-36-1","b0-36-2","b0-36-3"],x:695,y:710,i:2,k:2,n:54,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-37",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u652F\u4E66\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9752\u9F99\u8857\uFF0C\u652F\u4E66\u5496\u5561",hours:"9:00-21:30",awards:"\u6682\u65E0",travel:"5\u8DEF\u516C\u4EA4\u8F66\uFF0C\u82B1\u6865\u7AD9\u4E0B\u8F66\u6B65\u884C\u4E03\u767E\u7C73",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561",description:"\u5496\u5561\u8C46\u54C1\u8D28\u9AD8\uFF0C\u65B0\u9C9C\u5EA6\u9AD8",price:"20",nearby:"\u9752\u9F99\u8857",notes:"",photos:["b0-37-0","b0-37-1","b0-37-2","b0-37-3","b0-37-4","b0-37-5","b0-37-6"],x:1071,y:524,i:2,k:2,n:55,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-38",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u6709\u8336\u53CB\u5496",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6B63\u9633\u5357\u8DEF7-8\u53F7\u6B63\u5357\u56FD\u96452\u53F7\u5546\u94FA\uFF0C\u6709\u8336\u53CB\u5496",hours:"9:00-22:00",awards:"\u6682\u65E0",travel:"\u6B63\u9633\u5357\u8DEF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8BDD\u6885\u51B0\u7F8E\u5F0F",description:"\u996E\u54C1\u5473\u9053\u4E0D\u9519\uFF0C\u73AF\u5883\u6E05\u96C5\uFF0C\u4F11\u95F2\u5C0F\u805A\u597D\u53BB\u5904",price:"21",nearby:"\u592A\u4FDD\u5C71",notes:"",photos:["b0-38-0","b0-38-1","b0-38-2"],x:1013,y:734,i:2,k:2,n:56,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-39",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u6C14\u5473\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4EBA\u6C11\u8DEF\u4E0E\u592A\u4FDD\u5357\u8DEF\u4EA4\u53C9\u53E3\u4E2D\u8FDC\u94C2\u91D1\u6E7E\uFF0C\u6C14\u5473\u5496\u5561(\u4E2D\u8FDC\xB7\u94C2\u91D1\u6E7E\u5E97)",hours:"11:30-22:00",awards:"\u4E91\u5357\u7701\u7B2C\u5341\u4E5D\u5C4A\u804C\u5DE5\u804C\u4E1A\u6280\u80FD\u5927\u8D5B\u5496\u5561\u5E08\u6280\u80FD\u7ADE\u8D5B\u6388\u4E88\u6280\u672F\u80FD\u624B\u8363\u8A89\u79F0\u53F7\u3001\u95F5\u884CX\u4FDD\u5C71\u52B3\u52A1\u534F\u4F5C\u5496\u5561\u70D8\u7119\u8D5B\u51A0\u519B",travel:"\u81EA\u9A7E\u6216\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561",description:"\u5496\u5561\u5E08\u6280\u672F\u5A34\u719F\uFF0C\u996E\u54C1\u6781\u5177\u7279\u8272\u548C\u6027\u4EF7\u6BD4\uFF0C\u8F90\u5C04\u5468\u8FB9\u5C45\u6C11\uFF0C\u6253\u9020\u793E\u533A\u578B\u670D\u52A1\uFF0C\u95F9\u4E2D\u53D6\u9759\uFF0C\u5BCC\u6709\u60C5\u8C03",price:"25",nearby:"\u592A\u4FDD\u516C\u56ED\u3001\u6613\u7F57\u6C60",notes:"",photos:["b0-39-0","b0-39-1","b0-39-2","b0-39-3","b0-39-4","b0-39-5"],x:928,y:586,i:2,k:2,n:57,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-40",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u6811\u4E0B\u6591\u6593",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u8FDC\u5F81\u8DEF51\u53F7\uFF0C\u9686\u9633\u533A\u8FDC\u5F81\u8DEF(\u4FDD\u5C71\u6CCA\u5BA2\u9152\u5E97)",hours:"9:00-21:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6296\u97F3",description:"\u5BA2\u4EBA\u53CD\u9988\u8F83\u597D",price:"20",nearby:"\u65E0",notes:"",photos:["b0-40-0","b0-40-1","b0-40-2","b0-40-3","b0-40-4"],x:1103,y:628,i:2,k:2,n:58,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-41",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5C9A\u9192\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u8FDC\u5F81\u8DEF23\u53F7\uFF0C\u9686\u9633\u533A\u8FDC\u5F81\u8DEF(\u6587\u534E\u96C5\u82D1)",hours:"10:30-22:30",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561",description:"\u9ED1\u8272\u6781\u7B80\u4E3B\u4E49\u88C5\u4FEE\u98CE\u683C\uFF0C\u996E\u54C1\u5473\u9053\u4E0D\u9519\uFF0C\u73AF\u5883\u6E05\u96C5\uFF0C\u4F11\u95F2\u5C0F\u805A\u597D\u53BB\u5904",price:"20",nearby:"\u65E0",notes:"",photos:["b0-41-0","b0-41-1"],x:1052,y:724,i:2,k:2,n:59,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-42",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u6728\u5C7F\u732B\u5496",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u901A\u5C71\u5DF733\u53F7\uFF0C\u732B\u5496",hours:"12:30-22:30",awards:"\u65E0",travel:"\u90FD\u53EF\u4EE5",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2",description:"\u4F11\u95F2\u5A31\u4E50 \u5BA0\u7269\u4E92\u52A8",price:"30-40",nearby:"\u4E5D\u9F99\u73AF\u5C9B \u4FDD\u5CAB\u5E7F\u573A",notes:"",photos:["b0-42-0","b0-42-1"],x:933,y:702,i:2,k:2,n:60,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-43",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5927\u6F20\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6B63\u9633\u5317\u8DEF\uFF0C\u9686\u9633\u533A\u4E07\u4FE1\xB7\u4E07\u548C\u534E\u5E9C(\u6B63\u9633\u5317\u8DEF\u897F)",hours:"8:30-23:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u6296\u97F3\u7F8E\u56E2\u53CC\u4EBA\u5957\u9910",description:"\u6C99\u6F20\u4E3B\u9898\u5496\u5561\u9986\uFF0C\u88C5\u4FEE\u98CE\u683C\u72EC\u7279\uFF0C\u62CD\u7167\u51FA\u7247\u3002",price:"20-30",nearby:"\u5965\u65B0\u4F53\u80B2\u573A",notes:"",photos:["b0-43-0","b0-43-1","b0-43-2","b0-43-3"],x:1005,y:541,i:2,k:2,n:61,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-44",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u65F6\u6625\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u660C\u8DEF\uFF0C\u9686\u9633\u533A\u7687\u752B\u5496\u5561\u9986(\u6C38\u660C\u8DEF\u4E1C)",hours:"11:00-20:00",awards:"\u65E0",travel:"5\u8DEF\u516C\u4EA4\u8F66\uFF0C22\u8DEF\u516C\u4EA4\u8F66\uFF0C18\u8DEFA\u516C\u4EA4\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u5F0F\u5496\u5561\u3001\u82F9\u679C\u7F8E\u5F0F\u3001\u5561\u6A59\u52FF\u6270",description:"\u5496\u5561\u3001\u751C\u54C1",price:"50",nearby:"\u9752\u534E\u6E56",notes:"",photos:["b0-44-0","b0-44-1","b0-44-2"],x:1031,y:525,i:2,k:2,n:62,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-45",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E91\u6CAB\u533B\u5496",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\uFF0C\u9686\u9633\u533A\u6C38\u660C\u8857\u9053\u53CC\u7891",hours:"10:00\u201420:00",awards:"\u793A\u8303\u4F01\u4E1A",travel:"\u9AD8\u94C1\u7AD9\uFF0C\u543E\u60A6\u5E7F\u573A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u624B\u51B2\u5496\u5561",description:"\u5B9A\u5236\u6B3E\uFF0C\u91D1\u724C\u5496\u5561",price:"8",nearby:"\u543E\u60A6\u5E7F\u573A",notes:"",photos:["b0-45-0","b0-45-1"],x:964,y:550,i:2,k:2,n:63,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-46",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E91\u6CAB\u5927\u5496",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5DE5\u8D38\u56ED\u533A\uFF0C\u4FDD\u5C71\u5E02\u6C49\u8425\u8D70\u9A6C\u53E4\u9547",hours:"10:00-20:00",awards:"\u793A\u8303\u4F01\u4E1A",travel:"\u6C49\u8425",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u62FF\u94C1\u5496\u5561",description:"\u9C9C\u5976+\u7EAF\u5496\u5561",price:"10",nearby:"\u6C49\u8425\u53E4\u9547",notes:"",photos:["b0-46-0","b0-46-1","b0-46-2"],x:1096,y:750,i:2,k:2,n:64,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-47",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5E78\u8FD0\u5496",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF29\u53F7\uFF0C\u9686\u9633\u533A\u4FDD\u5C71\u5170\u90FD\u996D\u5E97(\u540C\u4EC1\u8857\u4E1C)",hours:"8:30-9:00",awards:"\u65E0",travel:"\u4E58\u5750\u516C\u5171\u4EA4\u901A\u3001\u81EA\u9A7E\u6216\u6B65\u884C\u90FD\u9002\u5B9C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7279\u8272\u5496\u5561",description:"\u7269\u7F8E\u4EF7\u5EC9",price:"9.9",nearby:"\u592A\u4FDD\u516C\u56ED",notes:"",photos:["b0-47-0","b0-47-1","b0-47-2","b0-47-3","b0-47-4"],x:900,y:635,i:2,k:2,n:65,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-48",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"9.9CAMELLIA COFFEE",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF54\u53F7\uFF0C9.9CAMELLIA COFFEE",hours:"10:30-22:00",awards:"\u65E0",travel:"\u5BFC\u822A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u6296\u97F3\uFF0C\u7F8E\u56E2",description:"\u5B9E\u60E0",price:"9.9",nearby:"\u4FDD\u5CAB\u5E7F\u573A",notes:"",photos:["b0-48-0","b0-48-1","b0-48-2","b0-48-3"],x:895,y:664,i:2,k:2,n:66,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-49",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E4E\u58F3\u5C0F\u9662",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5C71\u534E\u7A0B\u5BBE\u9986(\u8C61\u5C71\u8DEF)\uFF0C\u4E4E\u58F3\u5496\u5561\u5C0F\u9662",hours:"11:00-18:00",awards:"\u65E0",travel:"\u65E0",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u9AD8\u6D77\u62D4\u539F\u4EA7\u5730\u624B\u51B2\u5496\u5561",description:"\u9AD8\u6D77\u62D4\uFF0C\u539F\u4EA7\u5730",price:"50-100",nearby:"\u65E0",notes:"",photos:["b0-49-0","b0-49-1","b0-49-2","b0-49-3","b0-49-4","b0-49-5"],x:1112,y:657,i:2,k:2,n:67,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-50",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"mermaid\u4EBA\u9C7C\u5DE5\u4F5C\u5BA4",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6B63\u9633\u5357\u8DEF324\u53F7(\u57CE\u5357\u76DB\u4E16)\uFF0Cmermaid\u4EBA\u9C7C\u5DE5\u4F5C\u5BA4",hours:"11:00-21:00",awards:"\u65E0",travel:"\u4E58\u5750\u516C\u5171\u4EA4\u901A3\u8DEF\u300117\u8DEF\u81F3\u5973\u5B50\u533B\u9662\u7AD9",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u62FF\u94C1",description:"\u8BA4\u771F\u505A\u597D\u6BCF\u4E00\u4EFD\u751C\u54C1\u3001\u6BCF\u4E00\u676F\u5496\u5561\u3002",price:"28",nearby:"\u4E09\u9986\u535A\u7269\u9986",notes:"",photos:["b0-50-0","b0-50-1","b0-50-2","b0-50-3"],x:971,y:736,i:2,k:2,n:68,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-51",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u8001\u631D\u51B0\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6613\u4E50\u4E0A\u82D1\u6DA6\u82D1A21-13\u53F7\uFF0C\u8001\u631D\u51B0\u5496\u5561(\u4FDD\u5C71\u603B\u5E97)",hours:"11:00-20:30",awards:"\u65E0",travel:"\u4E58\u5750\u516C\u4EA4\u8F66\u3001\u81EA\u9A7E\u6216\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8001\u631D\u51B0\u5496\u5561\u3001\u6CF0\u5F0F\u5976\u8336\u3001\u7279\u8272\u5C0F\u5403",description:"\u5473\u9053\u6BD4\u8F83\u7279\u8272",price:"15-20",nearby:"\u592A\u4FDD\u516C\u56ED\u3001\u6613\u7F57\u6C60",notes:"",photos:["b0-51-0","b0-51-1","b0-51-2","b0-51-3","b0-51-4"],x:1037,y:749,i:2,k:2,n:69,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-52",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u54AA\u565C\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4E0A\u5DF7\u8857\u4E0E\u592A\u4FDD\u5357\u8DEF\u4EA4\u53C9\u53E3\u897F\u5317\u65B9\u541160\u7C73\u5DE6\u53F3\uFF0C\u56DB\u53F6\u5496(\u592A\u4FDD\u96C6\u8403\u5E97)",hours:"9:00-10:00",awards:"\u65E0",travel:"\u516C\u4EA4  \u81EA\u9A7E  \u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8309\u8389\u62FF\u94C1  \u5927\u7406\u9752\u6885\u51B7\u8403",description:"\u82B1\u9999\u5496\u5561 \u73AF\u5883\u6E05\u79C0  \u4EA4\u901A\u65B9\u4FBF   \u6B65\u884C\u8857",price:"13-20",nearby:"\u6613\u7F57\u6C60 \u592A\u4FDD\u5C71",notes:"",photos:["b0-52-0","b0-52-1","b0-52-2"],x:894,y:606,i:2,k:2,n:70,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-53",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u68B5\u5C4B\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u7389\u6CC9\u8DEF56\u53F7\uFF0C\u9686\u9633\u533A\u4FDD\u5C71\u6167\u4F01\u4FE1\u4F01\u4E1A\u7BA1\u7406\u6709\u9650\u516C\u53F8(\u7389\u6CC9\u8DEF\u5317)",hours:"8:00-00:00",awards:"\u97F3\u4E50\u7ED8\u753B\u827A\u672F\u878D\u5408\u9996\u5BB6\u5496\u5561\u9986",travel:"\u516C\u4EA4\u81EA\u9A7E\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2 \u6296\u97F3 \u997F\u4E86\u4E48",description:"\u73AF\u5883\u8212\u9002 \u670D\u52A1\u5230\u4F4D \u4EF7\u683C\u5408\u7406 \u7279\u8272\u5496\u5561",price:"22",nearby:"\u592A\u4FDD\u68EE\u6797\u516C\u56ED \u6E05\u534E\u6D77\u6E7F\u5730\u516C\u56ED \u4E94\u6D32\u56FD\u9645\u5E7F\u573A",notes:"",photos:["b0-53-0","b0-53-1"],x:936,y:559,i:2,k:2,n:71,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-54",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4E91\u9ECE\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230\uFF0C\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u4E0A\u8292\u65E6",hours:"9:00-21:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u9AD8\u54C1\u8D28\u5496\u5561\u624B\u51B2",description:"\u80FD\u54C1\u5C1D\u5230\u4E00\u676F\u9AD8\u54C1\u8D28\u7684\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561",price:"20",nearby:"\u4E2D\u56FD\u4E07\u4EA9\u5496\u5561\u56ED\uFF0C\u4E9A\u6D32\u7B2C\u4E00\u5927\u6995\u6811\uFF0C\u53CC\u8679\u6865",notes:"",photos:["b0-54-0","b0-54-1","b0-54-2","b0-54-3","b0-54-4"],x:705,y:541,i:2,k:2,n:72,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-55",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5496\u8499\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u76DB\u8857\u9053\u4FDD\u5C71\u5C0F\u7C92\u5496\u5561\u4EA7\u4E1A\u56ED-\u5496\u8499\u70D8\u7119\u5DE5\u53823\u680B\uFF0C\u4E91\u5357\u5496\u8499\u5B9E\u4E1A\u6709\u9650\u516C\u53F8",hours:"8:30-6:00",awards:"\u4FDD\u5C71\u5E02\u5496\u5561\u4EA7\u4E1A\u534F\u4F1A\u76D1\u4E8B\u957F\u5355\u4F4D",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u5496\u5561",description:"\u5496\u5561\u5DE5\u5382\u5496\u5561\u9986\u4E00\u7AD9\u5F0F\u4F53\u9A8C\uFF0C\u5496\u5561\u9986\u73AF\u5883\u8212\u9002\uFF0C\u5496\u5561\u8C46\u54C1\u7C7B\u9F50\u5168\uFF0C\u9876\u5C16\u5496\u5561\u8BBE\u5907\uFF0C\u8D85\u524D\u4F53\u9A8C",price:"20",nearby:"\u4E1C\u5C71\u516C\u56ED",notes:"",photos:["b0-55-0","b0-55-1","b0-55-2","b0-55-3","b0-55-4","b0-55-5","b0-55-6","b0-55-7","b0-55-8"],x:1067,y:750,i:2,k:2,n:73,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-56",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u76CA\u5609\u56ED\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AS230\uFF0C\u9686\u9633\u533A\u9ECE\u5C71\u96EA\u6797\u5496\u5561\u516C\u53F8(S230\u897F)",hours:"8:00-20:00",awards:"\u4E91\u5357\u7701\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u3001\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED\u3001\u5496\u5561\u4EA7\u4E1A\u6210\u957F\u578B\u4F18\u79C0\u4F01\u4E1A\u3001\u5E02\u7EA7\u9F99\u5934\u4F01\u4E1A\u3001\u8BDA\u4FE1\u7ECF\u8425\u653E\u5FC3\u6D88\u8D39\u793A\u8303\u4F01\u4E1A",travel:"\u81EA\u9A7E\u3001\u7F51\u7EA6\u8F66\u3001\u73ED\u8F66\u90FD\u53EF\u4EE5\u5230\u8FBE",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u624B\u51B2\u5496\u5561\uFF0C\u7279\u8C03\u517B\u751F\u5496\u5561",description:"\u597D\u5496\u5561\u4E0E\u4E16\u754C\u5206\u4EAB",price:"22",nearby:"\u7F8E\u98DF\uFF1A\u8292\u5BBD\u8F96\u533A\u5185\u73B0\u6709\u996D\u5E97163\u5BB6\uFF0C\u624B\u6293\u996D\u3001\u7EDD\u5473\u6492\u4E15\u513F\u3001\u5088\u50F3\u83DC\u3001\u7EDD\u5473\u70E4\u9C7C\u3001\u70E4\u9E21\u3001\u5E72\u9505\u9E2D\u3001\u9EC4\u7116\u9E2D\u3001\u7279\u8272\u50A3\u5473\u3001\u7EDD\u5473\u725B\u7F8A\u8089\u6C64\u9505.\u5404\u79CD\u7F8E\u5473\u5E94\u6709\u5C3D\u6709\uFF0C\u7B49\u4F60\u6765\u72C2\u5403\u3002 \u7AD9\u70B9\u63A8\u8350\uFF1A\u767E\u82B1\u5CAD\u3001\u53CC\u8679\u6865\u3001\u70EB\u4E60\u53E4\u6811\u8292\u679C\u6751\u3001\u4E07\u4EA9\u67D1\u6A58\u57FA\u5730\u3001\u6CBF\u6C5F\u6728\u68C9\u5927\u9053\u3001\u8292\u5BBD\u6587\u5316\u7AD9\u3001\u4E09\u53E0\u6C34\u516C\u56ED\u3001\u52D0\u6FD1\u5927\u6865\u3001\u5927\u95E8\u574E\u6E29\u6CC9\u3001\u671B\u5154\u5CE1\u94F6\u8272\u6C99\u6EE9\u3001\u821E\u5385\u6811\u3001\u52D0\u53E4\u6E21\u53E3\u3001\u76CA\u5609\u56ED\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u3002 \u8282\u65E5\u4F53\u9A8C\uFF1A\u8292\u5BBD\u6728\u68C9\u82B1\u6587\u5316\u65C5\u6E38\u8282\u3001\u6CFC\u6C34\u8282\u3001\u706B\u628A\u8282\u3001\u6807\u6746\u8282\u3001\u9614\u65F6\u8282\u3002\u4F4F\u5BBF\u60C5\u51B5\uFF1A\u8292\u5BBD\u8F96\u533A\u5185\u73B0\u6709\u9152\u5E9738\u5BB6\uFF0C\u4EF7\u4F4D\u572870\u2014150\u5143\u4E4B\u95F4\u3002",notes:"\u597D\u5496\u5561\u4E0E\u4E16\u754C\u5206\u4EAB",photos:["b0-56-0","b0-56-1","b0-56-2","b0-56-3","b0-56-4","b0-56-5","b0-56-6","b0-56-7","b0-56-8"],x:700,y:630,i:2,k:2,n:74,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-57",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u65B0\u5BE8\u5947\u817E\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6F5E\u6C5F\u9547\u65B0\u5BE8\u6751(\u8001\u6751\u516C\u6240)\uFF0C\u65B0\u5BE8\u5947\u817E\u5496\u5561\u4F53\u9A8C\u4E2D\u5FC3",hours:"8:30-20:30",awards:"\u7CBE\u54C1\u5496\u5561\u9986",travel:"\u81EA\u9A7E\u3001\u4FDD\u4EA4\u884C\u7EA6\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561\u4F53\u9A8C\u5957\u9910",description:"\u8BA4\u8BC6\u4E00\u9897\u5496\u5561\u8C46\u53D8\u4E00\u676F\u5496\u5561\u7684\u6574\u4E2A\u8FC7\u7A0B\u3002",price:"188",nearby:"\u65B0\u5BE8\u4E07\u4EA9\u5496\u5561\u56ED\u666F\u533A",notes:"\u5957\u9910\u9700\u8981\u63D0\u524D\u9884\u5B9A",photos:["b0-57-0","b0-57-1","b0-57-2","b0-57-3","b0-57-4","b0-57-5"],x:690,y:776,i:2,k:2,n:75,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-58",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u683C\u91CC\u62C9\u5496\u5561\u4F53\u9A8C\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6C38\u76DB\u8857\u9053\u5C0F\u5821\u5B50\uFF08\u4FDD\u5C71\u4EA7\u4E1A\u56ED\u533A\uFF09",hours:"8:30-17:30",awards:"\u65E0",travel:"\u81EA\u9A7E\u3001\u4FDD\u4EA4\u884C\u7EA6\u8F66",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u5496\u5561\u4F53\u9A8C\u5957\u9910",description:"\u514D\u8D39\u57F9\u8BAD\uFF0C\u4FBF\u6377\u4F53\u9A8C\uFF0C\u6709\u5496\u5561\u56ED",price:"",nearby:"",notes:"",photos:["b0-58-0","b0-58-1","b0-58-2"],x:1125,y:741,i:2,k:2,n:76,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-59",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5149\u675F\xB7light",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AG320\uFF0C\u9686\u9633\u533A\u543E\u60A6\u5E7F\u573A(G320\u897F50\u7C73)",hours:"9:00-22:30",awards:"\u7B2C\u516D\u5C4A\u4FDD\u5C71\u7CBE\u54C1\u5496\u5561\u5E84\u56ED\u751F\u8C46\u8D5B \u4F18\u79C0\u5956",travel:"\u516C\u4EA4\u8F665\u8DEF 22\u8DEF 23\u8DEF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7279\u60E0\u53CC\u4EBA\u9910 \u7CBE\u81F4\u53CC\u4EBA\u9910",description:"\u4EF7\u683C\u5B9E\u60E0 \u4E5F\u5F88\u597D\u5403",price:"25",nearby:"\u543E\u60A6\u5E7F\u573A",notes:"\u65E0",photos:["b0-59-0","b0-59-1"],x:942,y:732,i:2,k:2,n:77,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-60",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u67CF\u66FC\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5170\u57CE\u8DEF\u4E0E\u8C61\u5C71\u8DEF\u4EA4\u53C9\u53E3\u6B63\u5317\u65B9\u5411100\u7C73\u5DE6\u53F3\uFF0C\u51C0\u70B9\u6D17\u8F66\u7F8E\u5BB9\u88C5\u9970\u670D\u52A1\u4E2D\u5FC3",hours:"9:00-19:00",awards:"\u65E0",travel:"\u65E0",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7F8E\u56E2",description:"\u54C1\u8D28\u4F18\u9009",price:"22.00",nearby:"\u9752\u534E\u6D77",notes:"",photos:["b0-60-0"],x:993,y:754,i:2,k:2,n:78,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-61",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5B89\u6021\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u9752\u9F99\u8857\uFF0C\u9686\u9633\u533A\u8212\u5FC3\u5C0F\u82D1\u535750\u7C73(\u9752\u9F99\u8857\u5317)",hours:"10:00-22:00",awards:"\u65E0",travel:"\u81EA\u9A7E\u3001\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u51A0\u519B\u8C46\u3001\u94C1\u76AE\u5361\u624B\u51B2\u3001\u51B0\u6EF4",description:"\u94C1\u76AE\u5361\u6709\u67E0\u6AAC\u82B1\u3001\u9ED1\u674E\u3001\u751C\u67D1\u3001\u6D77\u62E81300m",price:"26-36",nearby:"\u9752\u9F99\u8857\u3001\u9F99\u738B\u5858",notes:"",photos:["b0-61-0","b0-61-1","b0-61-2"],x:1119,y:560,i:2,k:2,n:79,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-62",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u5E78\u5E78\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AG320\uFF0C\u9686\u9633\u533A\u543E\u60A6\u5E7F\u573A",hours:"09:30-22:30",awards:"\u65E0",travel:"\u516C\u4EA4\u8F665\u8DEF\u300122\u8DEF\u300123\u8DEF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u5496\u5561",description:"\u4EF7\u683C\u4FBF\u5B9C",price:"12.9",nearby:"\u543E\u60A6\u5E7F\u573A",notes:"",photos:["b0-62-0","b0-62-1"],x:1123,y:606,i:2,k:2,n:80,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-63",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u65E5\u6652\u5496\u5561\u5E97",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u6B63\u9633\u5317\u8DEF348\u53F7\uFF0C\u9686\u9633\u533A\u4E94\u6D32\u56FD\u9645\u5E7F\u573A(\u5965\u65B0\u4F53\u80B2\u57CE\u897F\u5357)",hours:"10:00-10:30",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u751F\u6930\u62FF\u94C1",description:"\u4EBA\u6C14\u699C\u5355\u7B2C\u4E00\u540D",price:"9.9",nearby:"\u4E94\u6D32\u56FD\u9645",notes:"",photos:["b0-63-0","b0-63-1","b0-63-2"],x:982,y:525,i:2,k:2,n:81,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-64",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u745E\u5E78\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u5170\u57CE\u8DEF163\u53F7\uFF0C\u9686\u9633\u533A\u8001\u5B57\u53F7\u6D3B\u8783\u87F9(\u5170\u57CE\u8DEF)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u516C\u4EA4\u3001\u81EA\u9A7E\u81F3\u4E09\u9986\u745E\u5E78\u5496\u5561",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u751F\u8036\u62FF\u94C1",description:"\u597D\u559D",price:"10",nearby:"\u4E09\u9986",notes:"",photos:["b0-64-0","b0-64-1"],x:1119,y:685,i:2,k:2,n:82,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-65",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u4FDD\u5C71\u4FDD\u5CAB\u897F\u8DEF\u745E\u5E78\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF29\u53F7\uFF0C\u9686\u9633\u533A\u4FDD\u5CAB\u897F\u8DEF(\u4FDD\u5C71\u5170\u90FD\u996D\u5E97)",hours:"8:30-22:00",awards:"\u7F8E\u56E2",travel:"\u516C\u4EA4\u8F66\u3001\u6B65\u884C",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u751F\u6930\u62FF\u94C1",description:"\u4EA4\u901A\u4FBF\u5229\u3001\u7269\u7F8E\u4EF7\u5EC9",price:"9.8-20",nearby:"\u6613\u7F57\u6C60",notes:"",photos:["b0-65-0","b0-65-1"],x:903,y:694,i:2,k:2,n:83,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b0-66",area:"\u9686\u9633\u533A",kind:"\u5496\u5561\u9986",name:"\u661F\u5DF4\u514B\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9686\u9633\u533AG320\uFF0C\u9686\u9633\u533A\u543E\u60A6\u5E7F\u573A",hours:"8:00-22:00",awards:"\u65E0",travel:"\u516C\u4EA4\u8F66\uFF1A5\u8DEF\u300122\u8DEF\u300123\u8DEF",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u53CC\u4EBA\u4E0B\u5348\u8336\u5957\u9910",description:"\u975E\u5E38\u5212\u7B97",price:"35",nearby:"\u543E\u60A6\u5E7F\u573A",notes:"",photos:["b0-66-0","b0-66-1"],x:1131,y:633,i:2,k:2,n:84,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s1",name:"\u9752\u534E\u6D77\u56FD\u5BB6\u6E7F\u5730\u516C\u56ED\uFF084A\uFF09",area:"\u9686\u9633\u533A",kind:"\u81EA\u7136\u98CE\u5149",description:"\u9752\u534E\u6D77\u5728\u4FDD\u5C71\u57CE\u4E1C\uFF0C\u4E1C\u6CB3\u7A7F\u6E56\u800C\u8FC7\uFF0C\u4E1C\u897F\u4E24\u6E56\u50CF\u4E00\u53CC\u773C\u775B\u5D4C\u5728\u575D\u5B50\u91CC\u3002\u73AF\u6E56\u6B65\u9053\u4E0E\u9A91\u884C\u9053\u8FDE\u6210\u5341\u51E0\u516C\u91CC\uFF0C\u6E05\u6668\u548C\u508D\u665A\u672C\u5730\u4EBA\u6700\u591A\u3002\u6E56\u7554\u7684\u6C38\u660C\u9601\u662F\u4EFF\u53E4\u697C\u9601\uFF0C\u767B\u4E0A\u53BB\u80FD\u4FEF\u77B0\u6574\u7247\u6E7F\u5730\u4E0E\u57CE\u533A\u5929\u9645\u7EBF\uFF1B\u9644\u8FD1\u7684\u6C38\u5B50\u68CB\u9662\u5C55\u793A\u56FD\u5BB6\u7EA7\u975E\u9057\u201C\u6C38\u5B50\u201D\u56F4\u68CB\u7684\u914D\u6599\u4E0E\u5236\u4F5C\u3002\u95E8\u7968\u514D\u8D39\uFF0C\u73AF\u6E56\u4E00\u5708\u7EA6\u4E24\u5C0F\u65F6\u3002",photos:["s1-0"],credit:"\u56FE1\u3000\u9752\u534E\u6D77\u6E7F\u5730\u4E0E\u6E56\u7554\u6C38\u660C\u9601\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u56FE\u866B\uFF09",x:1052,y:638,i:2,k:3,n:85,loc:"\u5730\u6807\u53C2\u8003"},{id:"s4",name:"\u9AD8\u9ECE\u8D21\u5C71\u767E\u82B1\u5CAD\uFF08\u8292\u5BBD\u4E61\uFF09",area:"\u9686\u9633\u533A",kind:"\u81EA\u7136\u98CE\u5149",description:"\u767E\u82B1\u5CAD\u5728\u9AD8\u9ECE\u8D21\u5C71\u4E1C\u5761\uFF0C\u662F\u56FD\u5185\u77E5\u540D\u7684\u89C2\u9E1F\u70B9\uFF0C\u8BB0\u5F55\u8FC7\u7684\u9E1F\u79CD\u8D85\u8FC7\u4E94\u767E\u79CD\u30025\u516C\u91CC\u751F\u6001\u6B65\u9053\u6CBF\u6EAA\u800C\u4E0A\uFF0C\u7011\u5E03\u3001\u540A\u6865\u3001\u96E8\u6797\u6BB5\u843D\u4EA4\u66FF\uFF0C\u8D70\u5B8C\u5168\u7A0B\u7EA6\u4E09\u5C0F\u65F6\u3002\u8D70\u5B8C\u53EF\u4EE5\u4E0B\u5230\u9634\u9633\u8C37\u6CE1\u91CE\u6E29\u6CC9\uFF0C\u6C60\u5B50\u5C31\u5728\u6EAA\u8FB9\uFF0C\u9700\u6B65\u884C\u62B5\u8FBE\u3002\u8FD9\u91CC\u5C5E\u4FDD\u62A4\u533A\u8303\u56F4\uFF0C\u4E0D\u6295\u5582\u3001\u4E0D\u91C7\u6458\uFF0C\u5783\u573E\u968F\u8EAB\u5E26\u8D70\u3002",photos:["s4-0"],credit:"\u56FE4\u3000\u767E\u82B1\u5CAD\u7011\u5E03\u4E0E\u6808\u9053\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:658,y:458,i:2,k:3,n:86,loc:"\u5730\u6807\u53C2\u8003"},{id:"s5",name:"\u4E19\u95F7\u6751\u5343\u5E74\u83E9\u63D0\u6811",area:"\u9686\u9633\u533A",kind:"\u81EA\u7136\u98CE\u5149",description:"\u4E19\u95F7\u6751\u5728230\u7701\u9053\u65C1\uFF0C\u6751\u53E3\u7684\u5927\u83E9\u63D0\u6811\u6811\u9F84\u903E\u5343\u5E74\uFF0C\u6C14\u6839\u5782\u5230\u5730\u9762\uFF0C\u6811\u4E0B\u662F\u6751\u6C11\u65E5\u5E38\u805A\u96C6\u7684\u5730\u65B9\u3002\u6811\u51A0\u94FA\u5F00\u8FD1\u767E\u7C73\uFF0C\u6811\u65C1\u7684\u6751\u9053\u80FD\u8D70\u5230\u7530\u57C2\u4E0E\u6CB3\u8C37\u53F0\u5730\uFF0C\u62AC\u5934\u5C31\u662F\u9AD8\u9ECE\u8D21\u5C71\u7684\u7EFF\u8272\u5C71\u810A\uFF0C\u662F\u6F5E\u6C5F\u575D\u8DEF\u4E0A\u6700\u65B9\u4FBF\u7684\u4E00\u5904\u505C\u7559\u70B9\u3002",photos:["s5-0"],credit:"\u56FE5\u3000\u4E19\u95F7\u6751\u5343\u5E74\u83E9\u63D0\u6811\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:703,y:570,i:2,k:3,n:87,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s2",name:"\u677F\u6865\u53E4\u9547\u9752\u9F99\u8857\uFF083A\uFF09",area:"\u9686\u9633\u533A",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u677F\u6865\u5728\u57CE\u5317\u7EA610\u516C\u91CC\uFF0C\u9752\u9F99\u8857\u5168\u957F731\u7C73\uFF0C\u9752\u77F3\u677F\u8DEF\u4E24\u4FA7\u662F\u524D\u5E97\u540E\u5B85\u7684\u8001\u94FA\u9762\u3002\u8FD9\u91CC\u66FE\u662F\u5357\u65B9\u4E1D\u8DEF\u6C38\u660C\u9053\u4E0A\u7684\u9A7F\u7AD9\uFF0C\u5982\u4ECA\u662F\u56FD\u5BB6\u7EA7\u591C\u95F4\u6587\u65C5\u6D88\u8D39\u96C6\u805A\u533A\u30013A\u7EA7\u666F\u533A\uFF0C\u8857\u533A\u514D\u8D39\u5F00\u653E\uFF0C\u5E02\u533A32\u8DEF\u516C\u4EA4\u53EF\u76F4\u8FBE\u3002\u5317\u6BB5\u975E\u9057\u8857\u533A\u6709\u7532\u9A6C\u7248\u753B\u3001\u4E4C\u94DC\u8D70\u94F6\u3001\u6C38\u660C\u9676\uFF0C\u5357\u6BB5\u662F\u5C0F\u5403\u8857\uFF0C\u6728\u74DC\u6C34\u3001\u70B8\u8106\u85D5\u3001\u6D46\u997A\u5B50\u3001\u706B\u70E7\u8089\u7C73\u7EBF\u4E00\u8DEF\u5403\u8FC7\u53BB\u3002\u6BCF\u5468\u4E00\u3001\u5468\u4E94\u662F\u8857\u5B50\u5929\uFF0C\u5E02\u4E95\u6C14\u6700\u8DB3\u3002",photos:["s2-0"],credit:"\u56FE2\u3000\u9752\u9F99\u8857\u591C\u666F\u4E0E\u8857\u53E3\u724C\u574A\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:1072,y:581,i:2,k:4,n:88,loc:"\u5730\u6807\u53C2\u8003"},{id:"s3",name:"\u91D1\u9E21\u53E4\u9547\u4E0E\u91D1\u9E21\u6E29\u6CC9",area:"\u9686\u9633\u533A",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u91D1\u9E21\u4E61\u5728\u57CE\u4E1C\u5317\uFF0C\u56DB\u65B9\u8857\u8FD8\u7559\u7740\u53E4\u4EE3\u8857\u573A\u7684\u683C\u5C40\uFF0C\u706B\u5C71\u77F3\u94FA\u7684\u8DEF\u9762\u88AB\u78E8\u5F97\u53D1\u4EAE\u3002\u9547\u4E0A\u7684\u91D1\u9E21\u6E29\u6CC9\u662F\u5929\u7136\u78B3\u9178\u6CC9\uFF0C\u6C34\u6E29\u5E38\u5E74\u56DB\u5341\u5EA6\u4E0A\u4E0B\uFF0C\u591A\u4E3A\u672C\u5730\u519C\u5BB6\u7ECF\u8425\u7684\u5C0F\u6C60\u5B50\uFF0C\u4EF7\u683C\u4FBF\u5B9C\u3002\u91D1\u9E21\u4E5F\u662F\u6C38\u5B50\u6587\u5316\u56ED\u7684\u6240\u5728\u5730\uFF0C\u80FD\u770B\u5230\u56FD\u5B9D\u6C38\u5B50\u4ECE\u914D\u6599\u3001\u7194\u70BC\u5230\u6210\u5B50\u7684\u5168\u8FC7\u7A0B\u3002",photos:["s3-0"],credit:"\u56FE3\u3000\u91D1\u9E21\u53E4\u9547\u4E3B\u8857\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:1096,y:597,i:2,k:4,n:89,loc:"\u7247\u533A\u53C2\u8003"},{id:"s6",name:"\u6012\u6C5F\u53CC\u8679\u6865",area:"\u9686\u9633\u533A",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u53CC\u8679\u6865\u6A2A\u5728\u6012\u6C5F\u4E0A\uFF0C\u662F\u6E05\u4EE3\u7684\u94C1\u7D22\u6865\uFF0C\u4E24\u6BB5\u6865\u8EAB\u5E76\u6392\u8DE8\u6C5F\uFF0C\u6545\u540D\u53CC\u8679\u3002\u6865\u9762\u7A84\uFF0C\u8D70\u4E0A\u53BB\u80FD\u542C\u89C1\u94C1\u94FE\u7684\u54CD\u52A8\uFF0C\u6865\u4E0B\u662F\u6012\u6C5F\u6025\u6D41\uFF0C\u4E24\u5CB8\u662F\u5E72\u70ED\u6CB3\u8C37\u7684\u704C\u4E1B\u3002\u8FD9\u91CC\u66FE\u662F\u6EC7\u7F05\u53E4\u9053\u8FC7\u6C5F\u7684\u8981\u6D25\uFF0C\u5982\u4ECA\u66F4\u591A\u662F\u81EA\u9A7E\u5BA2\u7684\u505C\u7559\u70B9\uFF0C\u62CD\u7167\u5341\u5206\u949F\u3001\u770B\u6C5F\u534A\u5C0F\u65F6\u3002",photos:["s6-0"],credit:"\u56FE6\u3000\u6012\u6C5F\u53CC\u8679\u6865\u6865\u9762\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:701,y:456,i:2,k:4,n:90,loc:"\u5730\u6807\u53C2\u8003"},{id:"s7",name:"\u592A\u4FDD\u5C71\u4E0E\u4FDD\u5C71\u535A\u7269\u9986",area:"\u9686\u9633\u533A",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u592A\u4FDD\u5C71\u5728\u57CE\u897F\uFF0C\u5C71\u4E0D\u9AD8\u3001\u6797\u5B50\u5BC6\uFF0C\u5C71\u4E0A\u7559\u6709\u671B\u57CE\u697C\u3001\u6B66\u4FAF\u7960\u7B49\u65E7\u8FF9\uFF0C\u662F\u672C\u5730\u4EBA\u6668\u7EC3\u7684\u5730\u65B9\u3002\u5C71\u811A\u7684\u4FDD\u5C71\u535A\u7269\u9986\u9648\u5217\u6C38\u660C\u90E1\u4EE5\u6765\u7684\u9752\u94DC\u5668\u3001\u5357\u7EA2\u739B\u7459\u4E0E\u54C0\u7262\u6587\u5316\uFF0C\u514D\u8D39\u5F00\u653E\uFF0C\u4E00\u5C0F\u65F6\u80FD\u770B\u5B8C\uFF0C\u9002\u5408\u4F5C\u4E3A\u4E86\u89E3\u4FDD\u5C71\u7684\u7B2C\u4E00\u7AD9\u3002",photos:["s7-0"],credit:"\u56FE7\u3000\u4FDD\u5C71\u535A\u7269\u9986\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:998,y:634,i:2,k:4,n:91,loc:"\u5730\u6807\u53C2\u8003"},{id:"s8",name:"\u6F5E\u6C5F\u575D\xB7\u65B0\u5BE8\u6751\uFF08\u4E2D\u56FD\u5496\u5561\u7B2C\u4E00\u6751\uFF0C3A\uFF09",area:"\u9686\u9633\u533A",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u4ECE\u57CE\u533A\u5411\u5357\u7EA670\u516C\u91CC\u3001\u8F66\u7A0B\u4E00\u4E2A\u534A\u5C0F\u65F6\uFF0C\u6D77\u62D4\u4ECE1650\u7C73\u964D\u5230700\u7C73\uFF0C\u6012\u6C5F\u5728\u8C37\u5E95\u6D41\u8FC7\u3002\u65B0\u5BE8\u6751\u67091.36\u4E07\u4EA9\u5496\u5561\u6838\u5FC3\u4EA7\u533A\uFF0C2010\u5E74\u88AB\u5217\u4E3A\u5168\u56FD\u7B2C\u4E00\u4E2A\u4E07\u4EA9\u5496\u5561\u793A\u8303\u6751\uFF0C\u6751\u91CC\u51E0\u4E4E\u5BB6\u5BB6\u79CD\u5496\u5561\uFF0C\u5496\u5561\u4F53\u9A8C\u9986\u3001\u5496\u5561\u535A\u7269\u9986\u3001\u5496\u5561\u5C0F\u9662\u6CBF\u6751\u9053\u5206\u5E03\uFF0C\u5E74\u63A5\u5F85\u6E38\u5BA2\u5341\u4E07\u4EBA\u6B21\u4EE5\u4E0A\u3002\u9C9C\u679C\u5B63\u572811\u6708\u81F3\u6B21\u5E743\u6708\uFF0C\u7EA2\u679C\u6EE1\u5C71\u662F\u6700\u51FA\u7247\u7684\u65F6\u6BB5\u3002",photos:[],x:666,y:721,i:2,k:4,n:92,loc:"\u5730\u6807\u53C2\u8003"},{id:"b6-1",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u5E84\u56ED",name:"\u4E00\u6811\u5496\u5561\u4FDD\u5C71\u6709\u9650\u516C\u53F8\u767D\u864E\u5C71\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u9547\u5B89\u9547\uFF0C\u5CAD\u5E72\u6751",hours:"9:00-18:00",awards:"\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u5426",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u5426",\u623F\u8F66\u57FA\u5730:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426",\u7814\u5B66:"\u5426"},product:"\u65E0",description:"\u9AD8\u6D77\u62D4\u7CBE\u54C1\u5496\u5561\u4EA7\u5730",price:"0",nearby:"\u65B0\u5BE8\u6751\u4E07\u4EA9\u5496\u5561\u56ED",notes:"",photos:["b6-1-0"],x:990,y:261,i:3,k:1,n:1,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b6-2",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u5E84\u56ED",name:"\u6960\u8FEA\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BFG320\uFF0C\u9F99\u9675\u53BF\u4FDD\u5C71\u6960\u8FEA\u5496\u5561\u6709\u9650\u516C\u53F8(\u5927\u6811\u8857\u725B\u8089\u9986\u4E1C)",hours:"8:00-18:00",awards:"\u7CBE\u54C1\u5496\u5561\u7279\u8272\u5E84\u56ED",travel:"\u4FDD\u5C71\u5357\u7AD9\u81F3\u7AF9\u83C1\u5BA2\u8F66\u76F4\u8FBE\uFF1B\u81EA\u9A7E\u76F4\u63A5\u5BFC\u822A\u4FDD\u5C71\u6960\u8FEA\u5496\u5561\u6709\u9650\u516C\u53F8",services:{"Wi-Fi":"\u662F",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u6960\u8FEA\u7EA2\uFF08227\u514B\uFF0C50\u5143/\u888B\uFF09\u62FC\u6960\u8FEA\u5C0F\u91D1\u521A\uFF08227\u514B\uFF0C260\u5143/\u888B\uFF09\uFF0C\u5957\u9910\u4EF7280\u5143/\u888B",description:"\u98CE\u5473\u72EC\u7279\uFF0C\u6027\u4EF7\u6BD4\u9AD8\uFF0C\u51A0\u519B\u5E84\u56ED\uFF0C\u5728\u6D77\u62D41900\u7C73\u9AD8\u5EA6\u79CD\u690D\u57C3\u8D5B\u6BD4\u4E9A\u539F\u751F\u79CD\u7470\u590F\uFF0C\u82B1\u679C\u9999\u660E\u663E",price:"20",nearby:"\u9AD8\u9ECE\u8D21\u5C71\u68EE\u6797\u516C\u56ED",notes:"",photos:["b6-2-0","b6-2-1","b6-2-2","b6-2-3","b6-2-4"],x:943,y:334,i:3,k:1,n:2,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b6-3",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u5E84\u56ED",name:"\u677E\u5C711887\u7CBE\u54C1\u5496\u5561\u5E84\u56ED",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u6EC7\u7F05\u516C\u8DEF\uFF0C\u9F99\u9675\u53BF\u814A\u52D0\u9547\u65E7\u5BE8\u6881\u5B50",hours:"9:00-18:00",awards:"\u6682\u65F6\u6CA1\u6709",travel:"\u9F99\u9675\u53BF\u5BA2\u8F66\u7AD9\u4E58\u5750\u814A\u52D0\u9547\u73ED\u8F66\u5230\u539F\u677E\u5C71\u5C0F\u5B66\u4E0B\u8F66\uFF0C\u81EA\u9A7E\u5BFC\u822A\u814A\u52D0\u9547\u65E7\u5BE8\u7CB1\u5B50",services:{"Wi-Fi":"\u5426",\u98DF\u5BBF:"\u5426",\u505C\u8F66\u573A:"\u662F",\u623F\u8F66\u57FA\u5730:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F",\u7814\u5B66:"\u662F"},product:"\u6682\u65F6\u6CA1\u6709",description:"\u6682\u65F6\u6CA1\u6709\uFF0C\u73B0\u5728\u6B63\u5728\u5EFA\u8BBE\u4E2D\uFF0C2024\u5E749\u670822\u65E5\u540E\u51C6\u5907\u7ECF\u8425",price:"100",nearby:"\u677E\u5C71\u6297\u6218\u5927\u9057\u5740\u516C\u56ED3\u516C\u91CC\uFF0C\u60E0\u901A\u6865\uFF0C\u8001\u864E\u563420\u516C\u91CC\uFF0C\u8292\u679C\u4E4B\u4E61\u5CAD\u5E7215\u516C\u91CC",notes:"",photos:["b6-3-0","b6-3-1","b6-3-2","b6-3-3","b6-3-4","b6-3-5"],x:1102,y:187,i:3,k:1,n:3,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-1",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u677E\u677E\u5496\u5561\u9762\u5305\u5E97",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u9F99\u534E\u8DEF\uFF0C\u9F99\u9675\u53BF\u817E\u9F99\u82B1\u56ED(\u9F99\u534E\u8DEF\u5357)",hours:"8:30-22:00",awards:"\u6700\u7F8E\u5496\u5561\u9986\u3001\u4FDD\u5C71\u5E02\u7B2C\u4E94\u5C4A\u804C\u4E1A\u6280\u80FD\u5927\u8D5B\u5496\u5561\u5E08\u6BD4\u5E08\u4F18\u79C0\u5956",travel:"\u4ECE\u4FDD\u5C71\u8F66\u7AD9\u4E58\u5750\u5BA2\u8F66\uFF0C\u5230\u8FBE\u9F99\u9675\u53BF\u57CE\u540E\u5BFC\u822A\u81F3\u677E\u677E\u5496\u5561\u9762\u5305\u5E97\uFF1B\u81EA\u9A7E\u76F4\u63A5\u5BFC\u822A",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u53EF\u9882\u5341\u62FF\u94C1\u3001\u7F8E\u5F0F",description:"\u73B0\u70E4\u9762\u5305\uFF0C\u9C9C\u8403\u5496\u5561",price:"15",nearby:"\u4E1C\u5761\u68EE\u6797\u516C\u56ED\uFF0C\u9F99\u9675\u53BF\u6297\u6218\u9057\u5740\u516C\u56ED\uFF0C\u674E\u946B\u6545\u5C45\uFF0C\u9F99\u5C71\u6E56\uFF0C\u90A6\u814A\u638C\u7B49",notes:"\u5496\u5561\u9986\u73AF\u5883\u4F18\u7F8E\uFF0C\u8001\u677F\u4EBA\u5F88\u597D\u5F88\u7F8E",photos:["b3-1-0","b3-1-1","b3-1-2","b3-1-3","b3-1-4","b3-1-5","b3-1-6","b3-1-7","b3-1-8"],x:837,y:408,i:3,k:2,n:4,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-2",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u9752\u96F2\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u9F99\u534E\u8DEF\uFF0C\u51EF\u9F99\u57CEA\u533A",hours:"10:30-21:30",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u9F99\u9675\u8F66\u7AD9\u6B65\u884C\u53EF\u8FBE\uFF0C\u81EA\u9A7E\u5BFC\u822A\u9752\u96F2\u5496\u5561\u9986",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u8BDD\u6885\u51B0\u7F8E\u5F0F\u3001\u9752\u96F2\u51B7\u8403",description:"\u53E3\u5473\u72EC\u7279\uFF0C\u6027\u4EF7\u6BD4\u9AD8",price:"20",nearby:"\u9F99\u5C71\u6E56\u516C\u56ED\u3001\u674E\u946B\u6545\u5C45\uFF0C\u6297\u6218\u6587\u5316\u5E7F\u573A\u3001\u9EC4\u9F99\u7389\u535A\u7269\u9986\u3001\u90A6\u814A\u638C\u7B49",notes:"\u63D0\u4F9B\u7B80\u9910\u6CF0\u56FD\u6930\u9999\u5496\u55B1\u867E\u7B49\u7F8E\u98DF",photos:["b3-2-0","b3-2-1","b3-2-2","b3-2-3","b3-2-4","b3-2-5"],x:786,y:406,i:3,k:2,n:5,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-3",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u677E\u67CF\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u9F99\u534E\u8DEF\uFF0C\u51EF\u9F99\u57CEA\u533A\u4E1C\u5357",hours:"9:00-23:00",awards:"\u65E0",travel:"\u5728\u9F99\u9675\u5BA2\u8FD0\u7AD9\u65C1\u8FB9\uFF0C\u53EF\u4EE5\u6B65\u884C\u5230\uFF1B\u9A7E\u8F66\u76F4\u63A5\u5BFC\u822A\u677E\u67CF\u5496\u5561\u9986\uFF08\u9F99\u9675\u51EF\u9F99\u57CE\u5E97\uFF09",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1",description:"\u98CE\u5473\u72EC\u7279\uFF0C\u6027\u4EF7\u6BD4\u9AD8",price:"23",nearby:"\u9F99\u5C71\u6E56\u516C\u56ED\uFF0C\u6297\u6218\u7EAA\u5FF5\u6587\u5316\u5E7F\u573A\uFF0C\u90A6\u814A\u638C\uFF0C\u4E1C\u5761\u68EE\u6797\u516C\u56ED\uFF0C\u674E\u946B\u6545\u5C45\u7B49",notes:"\u7D27\u4E34\u9F99\u9675\u8F66\u7AD9\uFF0C\u9F99\u5C71\u6E56",photos:["b3-3-0","b3-3-1","b3-3-2","b3-3-3","b3-3-4"],x:889,y:405,i:3,k:2,n:6,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-4",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u971C\u91CC",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u6C64\u5BB6\u5DF7\uFF0C\u4E0A\u8282\u8857\u5C0F\u533A28\u680B(\u6C64\u5BB6\u5DF7)",hours:"09:00-22:30",awards:"\u65E0",travel:"\u81EA\u9A7E\u5BFC\u822A\u971C\u91CC\u5496\u5561",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u83E0\u841D\u7F8E\u5F0F\uFF0C\u751F\u6930\u62FF\u94C1",description:"\u98CE\u5473\u72EC\u7279",price:"12",nearby:"\u9F99\u5C71\u6E56\uFF0C\u674E\u946B\u6545\u5C45\uFF0C\u897F\u5C71\u5761\u516C\u56ED\uFF0C\u4E1C\u5761\u516C\u56ED\uFF0C\u6297\u6218\u7EAA\u5FF5\u5E7F\u573A",notes:"\u624B\u4F5C\u751C\u54C1",photos:["b3-4-0","b3-4-1","b3-4-2","b3-4-3","b3-4-4","b3-4-5"],x:864,y:443,i:3,k:2,n:7,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-5",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u8336\u6709\u9165",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u70ED\u6CC9\u8DEF\uFF0C\u9F99\u9675\u53BF\u5C45\u5C1A\u88C5\u9970(\u70ED\u6CC9\u8DEF\u897F)",hours:"9:30-22:30",awards:"\u65E0",travel:"\u81EA\u9A7E\u5BFC\u822A\u8336\u6709\u9165",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u8336\u5496\uFF0C\u679C\u5496\uFF0C\u9165\u6CB9\u8336",description:"\u597D\u559D\uFF0C\u5065\u5EB7",price:"12",nearby:"\u9F99\u5C71\u6E56\uFF0C\u674E\u946B\u6545\u5C45\uFF0C\u897F\u5C71\u5761\u516C\u56ED\uFF0C\u4E1C\u5761\u516C\u56ED\uFF0C\u6297\u6218\u7EAA\u5FF5\u5E7F\u573A",notes:"\u624B\u51B2\uFF0C\u9165\u6CB9\u8336\u9009\u7528\u771F\u5976\uFF0C\u771F\u9165\u6CB9\uFF0C\u5065\u80C3\uFF0C\u8102\u80AA\u542B\u91CF\u504F\u9AD8",photos:["b3-5-0","b3-5-1","b3-5-2","b3-5-3","b3-5-4","b3-5-5"],x:841,y:474,i:3,k:2,n:8,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-6",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u6E05\u6728\u82B1\u56ED\u601D\u4EAB\u65F6\u5149\u9152\u5E97\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\uFF0C\u9F99\u9675\u53BF\u7CAE\u98DF\u535A\u7269\u9986",hours:"\u5168\u5929\u8425\u4E1A",awards:"\u65E0",travel:"\u9F99\u9675\u5230\u9F99\u6C5F\u516C\u8F66\uFF0C\u8292\u5E02\u5230\u9F99\u6C5F\u81EA\u9A7E\uFF0C\u817E\u51B2\u5230\u9F99\u6C5F\u81EA\u9A7E\uFF0C\u4FDD\u5C71\u5230\u9F99\u6C5F\u516C\u8F66(\u81EA\u9A7E)\uFF0C\u65F6\u95F41\u5C0F\u65F6\u4EE5\u5185\u3002",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u63D0\u4F9B\u5496\u5561\u51B2\u716E\u5B9E\u64CD\u4F53\u9A8C\u3001\u5496\u5561\u996E\u54C1",description:"\u6709\u68AF\u7530\u98CE\u5149\uFF0C\u9AD8\u539F\u6E56\uFF0C\u4E07\u4EA9\u8336\u56ED\uFF0C\u7279\u8272\u5C0F\u5403",price:"100-300",nearby:"\u9F99\u6C5F\u7A3B\u7530\u516C\u56ED\uFF0C\u4E07\u4EA9\u8336\u56ED\uFF0C\u9F99\u6C5F\u6E56",notes:"",photos:["b3-6-0","b3-6-1","b3-6-2","b3-6-3","b3-6-4"],x:848,y:354,i:3,k:2,n:9,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b3-7",area:"\u9F99\u9675\u53BF",kind:"\u5496\u5561\u9986",name:"\u745E\u5E78\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u9F99\u9675\u53BF\u70ED\u6CC9\u8DEF\uFF0C\u9F99\u9675\u53BF\u51EF\u9F99\u57CEB\u533A(\u70ED\u6CC9\u8DEF\u897F200\u7C73)",hours:"9:00-22:00",awards:"\u9996\u5E2D\u5496\u5561\u5927\u5E08wBC\u4E16\u754C\u51A0\u519B\uFF0C\u9996\u5E2D\u5496\u5561\u5927\u5E08wBC\u610F\u5927\u5229\u51A0\u519B",travel:"\u9F99\u9675\u8F66\u7AD9\u76F4\u63A5\u6B65\u884C\u4FBF\u53EF\u4EE5\u5230\u8FBE\uFF1B\u81EA\u9A7E\u5BFC\u822A\u5230\u745E\u5E78\u5496\u5561\u9986\u9F99\u9675\u5E97",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1\uFF0C\u6A59c\u7F8E\u5F0F\uFF0C\u67DAc\u7F8E\u5F0F",description:"\u98CE\u5473\u72EC\u7279",price:"16",nearby:"\u9F99\u5C71\u6E56\u516C\u56ED\uFF0C\u9EC4\u9F99\u7389\u535A\u7269\u9986\u7B49\u7B49",notes:"\u73AF\u5883\u4F18\u7F8E\uFF0C\u670D\u52A1\u6001\u5EA6\u597D",photos:["b3-7-0","b3-7-1","b3-7-2","b3-7-3","b3-7-4","b3-7-5","b3-7-6","b3-7-7","b3-7-8"],x:905,y:357,i:3,k:2,n:10,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s18",name:"\u90A6\u814A\u638C\u6E29\u6CC9\uFF084A\uFF09",area:"\u9F99\u9675\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u90A6\u814A\u638C\u5728\u53BF\u57CE\u897F\u5317\u7EA611\u516C\u91CC\uFF0C\u50A3\u8BED\u610F\u4E3A\u201C\u62F4\u5927\u8C61\u7684\u5730\u65B9\u201D\uFF0C\u6D77\u62D41200\u7C73\u4E0A\u4E0B\u30020.4\u5E73\u65B9\u516C\u91CC\u5185\u6709\u4E0A\u767E\u4E2A\u6CC9\u773C\uFF0C\u6700\u9AD8\u6C34\u6E29\u8D85\u8FC7100\u2103\uFF0C\u6C21\u6C1F\u6CC9\u3001\u78B3\u9178\u6CC9\u3001\u786B\u78FA\u6CC9\u5E76\u5B58\uFF0C\u88AB\u79F0\u4E3A\u201C\u6E29\u6CC9\u535A\u7269\u9986\u201D\u30022026\u5E74\u83B7\u8BC4\u56FD\u5BB64A\u7EA7\u65C5\u6E38\u666F\u533A\uFF0C\u6CE1\u6C60\u4F9D\u5C71\u800C\u5EFA\uFF0C\u51AC\u5B63\u6700\u8212\u670D\u3002",photos:["s18-0"],credit:"\u56FE17\u3000\u90A6\u814A\u638C\u6E29\u6CC9\u6CE1\u6C60\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u817E\u8BAF\u65B0\u95FB\uFF09",x:810,y:301,i:3,k:3,n:11,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s20",name:"\u6797\u6E90\u77F3\u659B\u82B1\u5349\u666F\u533A\uFF083A\uFF09",area:"\u9F99\u9675\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u9F99\u9675\u662F\u201C\u4E2D\u56FD\u7D2B\u76AE\u77F3\u659B\u4E4B\u4E61\u201D\uFF0C\u5168\u53BF\u77F3\u659B\u79CD\u690D\u9762\u79EF\u56DB\u4E07\u4F59\u4EA9\u3002\u666F\u533A\u6709\u5343\u4EA9\u77F3\u659B\u82B1\u6D77\u4E0E\u6728\u6808\u9053\uFF0C4\u6708\u76DB\u82B1\u671F\u7D2B\u82B1\u4E0E\u9EC4\u82B1\u53E0\u5728\u4E00\u8D77\uFF0C\u591C\u91CC\u8FD8\u6709\u706F\u5149\u79C0\u3002\u53EF\u4EE5\u4F53\u9A8C\u77F3\u659B\u79CD\u690D\u3001\u624B\u4F5C\u77F3\u659B\u82B1\u8336\uFF0C\u770B\u90A3\u682A\u767E\u5E74\u201C\u77F3\u659B\u738B\u201D\u3002",photos:["s20-0"],credit:"\u56FE19\u3000\u77F3\u659B\u82B1\uFF08\u6797\u6E90\u77F3\u659B\u57FA\u5730\uFF09\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:935,y:497,i:3,k:3,n:12,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s21",name:"\u5C0F\u9ED1\u5C71\u7701\u7EA7\u81EA\u7136\u4FDD\u62A4\u533A",area:"\u9F99\u9675\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u5C0F\u9ED1\u5C71\u5728\u9F99\u9675\u5317\u90E8\uFF0C\u4FDD\u5B58\u7740\u8F83\u5B8C\u6574\u7684\u4E2D\u5C71\u6E7F\u6027\u5E38\u7EFF\u9614\u53F6\u6797\uFF0C\u662F\u9AD8\u9ECE\u8D21\u5C71\u5357\u5EF6\u7684\u91CD\u8981\u8282\u70B9\u3002\u4FDD\u62A4\u533A\u5185\u6709\u7011\u5E03\u3001\u6EAA\u8C37\u4E0E\u6210\u7247\u675C\u9E43\uFF0C\u9002\u5408\u5F92\u6B65\u548C\u81EA\u7136\u89C2\u5BDF\u3002\u8FDB\u5165\u9700\u6309\u4FDD\u62A4\u533A\u89C4\u5B9A\u529E\u7406\u624B\u7EED\uFF0C\u4E0D\u5355\u72EC\u884C\u52A8\u3001\u4E0D\u8D70\u65E0\u6807\u8BC6\u8DEF\u7EBF\u3002",photos:["s21-0"],credit:"\u56FE20\u3000\u5C0F\u9ED1\u5C71\u4FDD\u62A4\u533A\u6797\u6D77\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4E91\u5357\u7701\u6797\u4E1A\u548C\u8349\u539F\u5C40\uFF09",x:796,y:155,i:3,k:3,n:13,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s16",name:"\u677E\u5C71\u5927\u6218\u9057\u5740\u516C\u56ED\uFF084A\uFF09",area:"\u9F99\u9675\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u677E\u5C71\u5728\u814A\u52D0\u9547\uFF0C\u8DDD\u53BF\u57CE35\u516C\u91CC\uFF0C\u4E3B\u5CF0\u6D77\u62D42019.8\u7C73\uFF0C\u4E09\u9762\u4FEF\u77B0\u6012\u6C5F\u5CE1\u8C37\uFF0C\u662F\u6EC7\u7F05\u516C\u8DEF\u7684\u54BD\u5589\uFF0C\u88AB\u79F0\u4F5C\u201C\u4E1C\u65B9\u76F4\u5E03\u7F57\u9640\u201D\u30021944\u5E74\u7684\u677E\u5C71\u6218\u5F79\u6253\u4E86\u4E09\u4E2A\u591A\u6708\uFF0C\u5982\u4ECA\u5C71\u4E0A\u4FDD\u5B58\u774069\u5904\u9057\u5740\u3001816\u4E2A\u9057\u8FF9\u300113200\u7C73\u6218\u58D5\uFF0C\u8FD8\u6709402\u5EA7\u4E2D\u56FD\u8FDC\u5F81\u519B\u96D5\u5851\u7FA4\u3002\u9057\u5740\u8303\u56F4\u5927\uFF0C\u5EFA\u8BAE\u7559\u534A\u5929\uFF0C\u7A7F\u597D\u8D70\u7684\u978B\uFF0C\u5E26\u8DB3\u6C34\u3002",photos:["s16-0"],credit:"\u56FE15\u3000\u677E\u5C71\u5927\u6218\u9057\u5740\u7EAA\u5FF5\u56ED\u96D5\u5851\u7FA4\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4FDD\u5C71\u5E02\u4EBA\u6C11\u653F\u5E9C\u95E8\u6237\u7F51\u7AD9\uFF09",x:1078,y:224,i:3,k:4,n:14,loc:"\u5730\u6807\u53C2\u8003"},{id:"s17",name:"\u60E0\u901A\u6865",area:"\u9F99\u9675\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u60E0\u901A\u6865\u6A2A\u5728\u6012\u6C5F\u6700\u7A84\u5904\uFF0C\u4E24\u5CB8\u5D16\u58C1\u9661\u7ACB\u30021942\u5E74\u4E3A\u963B\u654C\u8FC7\u6C5F\uFF0C\u5B88\u519B\u70B8\u6BC1\u6865\u4F53\uFF0C\u6012\u6C5F\u5929\u9669\u7531\u6B64\u6210\u4E3A\u5C4F\u969C\uFF0C\u4E0E\u677E\u5C71\u4E00\u8D77\u88AB\u6982\u62EC\u4E3A\u201C\u4E00\u6C5F\u4E00\u6865\u201D\u3002\u73B0\u5728\u7684\u6865\u4F53\u7ECF\u8FC7\u4FEE\u590D\uFF0C\u6865\u5934\u8FD8\u80FD\u770B\u5230\u65E7\u6865\u58A9\u4E0E\u6EC7\u7F05\u516C\u8DEF\u7684\u9057\u7EBF\uFF0C\u7AD9\u5728\u6865\u4E0A\u770B\u6C5F\u6C34\uFF0C\u6BD4\u770B\u5C55\u677F\u66F4\u5BB9\u6613\u7406\u89E3\u5F53\u5E74\u7684\u5904\u5883\u3002",photos:["s17-0"],credit:"\u56FE16\u3000\u60E0\u901A\u6865\u6865\u9762\u4E0E\u6865\u5934\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u89C6\u89C9\u4E2D\u56FD\uFF09",x:1140,y:235,i:3,k:4,n:15,loc:"\u5730\u6807\u53C2\u8003"},{id:"s19",name:"\u8FD0\u542F\u9EC4\u9F99\u7389\u535A\u7269\u9986\uFF084A\uFF09",area:"\u9F99\u9675\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u9EC4\u9F99\u73892004\u5E74\u524D\u540E\u5728\u9F99\u9675\u88AB\u53D1\u73B0\uFF0C\u535A\u7269\u99864000\u5E73\u65B9\u7C73\u5C55\u9648\u9762\u79EF\uFF0C\u85CF\u6709\u4E09\u5343\u4F59\u4EF6\u539F\u77F3\u4E0E\u7389\u96D5\uFF0C\u5206\u539F\u77F3\u3001\u96D5\u4EF6\u7B49\u5C55\u533A\u3002\u53EF\u4EE5\u4F53\u9A8C\u77FF\u6D1E\u63A2\u79D8\u4E0E\u516C\u76D8\u4EA4\u6613\u6A21\u62DF\uFF0C\u770B\u61C2\u4E00\u5757\u77F3\u5934\u5982\u4F55\u4ECE\u6CB3\u5E8A\u8D70\u8FDB\u5E02\u573A\u3002\u5BF9\u7389\u77F3\u5174\u8DA3\u4E0D\u5927\uFF0C\u770B\u534A\u5C0F\u65F6\u4E5F\u591F\u3002",photos:["s19-0"],credit:"\u56FE18\u3000\u8FD0\u542F\u9EC4\u9F99\u7389\u535A\u7269\u9986\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:794,y:352,i:3,k:4,n:16,loc:"\u5730\u6807\u53C2\u8003"},{id:"b2-1",area:"\u65BD\u7538\u53BF",kind:"\u5496\u5561\u9986",name:"\u7F57\u5C3C\u5496\u5561\uFF08\u65BD\u7538\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u65BD\u7538\u53BF\u4EA4\u901A\u8DEF\uFF0C\u65BD\u7538\u53BF\u7F57\u5C3C\u5496\u5561(\u65BD\u7538\u5E97)",hours:"10:00-22:00",awards:"\u6700\u7F8E\u5496\u5561\u9986",travel:"\u4EA4\u901A\u8DEF\u4F73\u5B87\u73E0\u5B9D\u8FDB\u6765",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u677E\u67CF\u4E4B\u4E0B\uFF0C1890",description:"\u559D\u4E00\u6B21\u5C31\u4F1A\u7231\u4E0A",price:"16",nearby:"\u65E0",notes:"",photos:["b2-1-0","b2-1-1","b2-1-2","b2-1-3","b2-1-4","b2-1-5","b2-1-6","b2-1-7","b2-1-8","b2-1-9"],x:1017,y:406,i:4,k:2,n:1,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b2-2",area:"\u65BD\u7538\u53BF",kind:"\u5496\u5561\u9986",name:"\u89C5\u53CB\u996E\u54C1\u5C4B",address:"\u4FDD\u5C71\u5E02\u65BD\u7538\u53BF\u7538\u9633\u9547\u5584\u5DDE\u5927\u9053\u5357\u6BB5\u897F\u4FA7(\u6E29\u6CC9\u5951\u4E39\u53E4\u9547BS6--8)\uFF0C\u6276\u6447(\u6E29\u6CC9\u5951\u4E39\u53E4\u9547\u5E97)",hours:"10:00-22:00",awards:"\u65E0",travel:"\u5584\u5DDE\u5927\u9053\u4E0E\u6587\u5316\u8DEF\u4EA4\u53C9\u8DEF\u53E3\u897F\u5357\u89D2\u6276\u6447\u4E8C\u697C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u7F8E\u5F0F\u9ED1\u5496",description:"\u4F18\u9009\u4FDD\u5C71\u6F5E\u6C5F\u575D\u5C0F\u7C92\u5496\u5561\u8C46\uFF0C\u7CBE\u5FC3\u70D8\u57F9\u5236\u4F5C\u51FA\u54C1\uFF01\u53E3\u611F\u7EAF\u6B63\u3001\u56DE\u5473\u7518\u751C\uFF01",price:"15",nearby:"\u6CE1\u6E29\u6CC9",notes:"",photos:["b2-2-0","b2-2-1","b2-2-2","b2-2-3"],x:1e3,y:460,i:4,k:2,n:2,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b2-3",area:"\u65BD\u7538\u53BF",kind:"\u5496\u5561\u9986",name:"\u5DF7\u5B50\u91CCC O F F E E",address:"\u4FDD\u5C71\u5E02\u65BD\u7538\u53BF\u7538\u9633\u8DEF\uFF0C\u65BD\u7538\u53BF\u559C\u8DEF\u8FBE\xB7\u8D22\u5BCC\u5E7F\u573A(\u7538\u9633\u8DEF\u897F)",hours:"9:00-18:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1",description:"\u56DE\u8D2D\u7387\u7B2C\u4E00\uFF0C\u5BA2\u8BC4\u6781\u9AD8",price:"16.00",nearby:"\u4E09\u9986",notes:"",photos:["b2-3-0","b2-3-1","b2-3-2"],x:966,y:396,i:4,k:2,n:3,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b2-4",area:"\u65BD\u7538\u53BF",kind:"\u5496\u5561\u9986",name:"\u5E78\u4E5F\u7CBE\u54C1\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u65BD\u7538\u53BF\u7538\u9633\u9547\u6587\u5316\u8DEF\u897F\u6BB5\u5357\u4FA7\u5609\u548C\u4EBA\u5BB67-6\u53F7\uFF0C\u5E78\u4E5F\u7CBE\u54C1\u5496\u5561(\u65BD\u7538\u5609\u548C\u5E97)",hours:"8:30-10:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u662F"},product:"\u98CE\u82B1\u96EA\u6708\u3001\u58A8\u7EA2\u73AB\u7470\u3001\u751F\u6930\u62FF\u94C1",description:"\u98CE\u82B1\u96EA\u6708\uFF1A\u7CBE\u9009\u4E91\u5357\u9AD8\u539F\u53E4\u6CD5\u917F\u9020\u7684\u751C\u767D\u9152\u642D\u7CB9\u4E94\u97F3\u8309\u8389\u878D\u5165\u9EC4\u91D1\u6BD4\u4F8B\u53BB\u53D6\u7684\u7CBE\u54C1\u5E84\u56ED\u5496\u5561\uFF0C\u9152\u9999\uFF0C\u8336\u9999\uFF0C\u5496\u5561\u9999\u5C42\u5C42\u8426\u7ED5\uFF0C\u58A8\u7EA2\u73AB\u7470\uFF1A\u7CBE\u9009\u4E91\u5357\u91CD\u78C5\u58A8\u7EA2\u73AB\u7470\u642D\u914D\u4E1D\u6ED1\u6930\u4E73\u878D\u5165\u9EC4\u91D1\u6BD4\u4F8B\u53BB\u53D6\u7684\u7CBE\u54C1\u5E84\u56ED\u5496\u5561\u73AB\u7470\u82B1\u9999\u5496\u5561\u9999\u5C42\u5C42\u8426\u7ED5",price:"10-20",nearby:"\u5951\u4E39\u6E29\u6CC9",notes:"",photos:["b2-4-0","b2-4-1","b2-4-2","b2-4-3","b2-4-4","b2-4-5"],x:1065,y:390,i:4,k:2,n:4,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b2-5",area:"\u65BD\u7538\u53BF",kind:"\u5496\u5561\u9986",name:"\u745E\u5E78\u5496\u5561\uFF08\u65BD\u7538\u6587\u5316\u8DEF\u5E97\uFF09",address:"\u4FDD\u5C71\u5E02\u65BD\u7538\u53BF\u7538\u9633\u9547\u6587\u5316\u8DEF164\u53F7(\u6E29\u5DDE\u5546\u8D38\u57CE\u7B2C\u4E00\u533A2-3\u53F7)\uFF0C\u745E\u5E78\u5496\u5561(\u65BD\u7538\u6587\u5316\u8DEF\u5E97)",hours:"9:00-22:00",awards:"\u65E0",travel:"\u6587\u5316\u8DEF\u4EA4\u53C9\u5341\u5B57\u8DEF\u53E3",services:{"Wi-Fi":"\u5426",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u5426",\u5BA0\u7269\u53CB\u597D:"\u5426",\u56E2\u5EFA:"\u5426"},product:"\u745E\u5E78\u5496\u5561\u5168\u56FD\u8FDE\u9501\u996E\u54C1\u5496\u5561\u5E97\uFF0C\u62DB\u724C\u751F\u6930\u62FF\u94C1",description:"\u7D2F\u8BA1\u9500\u552E\u8D851\u4EBF\u676F",price:"15",nearby:"\u65BD\u7538\u6587\u5316\u5E7F\u573A",notes:"",photos:["b2-5-0","b2-5-1","b2-5-2"],x:1052,y:443,i:4,k:2,n:5,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s9",name:"\u5584\u6D32\u6797\u573A\uFF084A\uFF09",area:"\u65BD\u7538\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u5584\u6D32\u6797\u573A\u539F\u540D\u5927\u4EAE\u5C71\uFF0C\u5728\u59DA\u5173\u3001\u9152\u623F\u3001\u65E7\u57CE\u4E09\u4E61\u9547\u4EA4\u754C\uFF0C\u8DDD\u53BF\u57CE44\u516C\u91CC\u30021988\u5E74\u6768\u5584\u6D32\u9000\u4F11\u540E\u4E0A\u5C71\u9020\u6797\uFF0C22\u5E74\u79CD\u4E0B5.6\u4E07\u4EA9\u534E\u5C71\u677E\uFF0C\u5982\u4ECA\u6797\u6D77\u853D\u65E5\u3002\u6797\u573A\u91CC\u4FDD\u7559\u7740\u7B2C\u4E00\u4EE3\u573A\u90E8\u7684\u6CB9\u6BDB\u6BE1\u623F\u3001\u5584\u6D32\u5893\u56ED\u3001\u5584\u6D32\u5C0F\u9053\u4E0E\u9648\u5217\u5BA4\uFF0C\u590F\u5929\u8FDB\u5C71\u6BD4\u57CE\u91CC\u4F4E\u597D\u51E0\u5EA6\uFF0C\u7EA2\u8272\u6559\u80B2\u4E0E\u68EE\u6797\u5F92\u6B65\u53E0\u5728\u4E00\u8D77\u3002",photos:["s9-0"],credit:"\u56FE8\u3000\u5584\u6D32\u6797\u573A\u6797\u6D77\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4FDD\u5C71\u5E02\u4EBA\u6C11\u653F\u5E9C\u95E8\u6237\u7F51\u7AD9\uFF09",x:1049,y:700,i:4,k:3,n:6,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s10",name:"\u59DA\u5173\u91CE\u9E2D\u6E56\u6E7F\u5730",area:"\u65BD\u7538\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u91CE\u9E2D\u6E56\u5728\u59DA\u5173\u96C6\u9547\u65C1\uFF0C\u8DDD\u53BF\u57CE16\u516C\u91CC\uFF0C\u6E7F\u5730\u6C34\u97623000\u4EA9\uFF0C\u5468\u8FB9\u662F\u4E07\u4EA9\u8377\u5858\u4E0E\u68EE\u6797\uFF0C\u7D20\u6709\u201C\u6EC7\u897F\u5C0F\u6842\u6797\u201D\u4E4B\u79F0\u3002\u590F\u5929\u8377\u82B1\u8FDE\u7247\uFF0C\u79CB\u5929\u82A6\u82C7\u6CDB\u767D\uFF0C\u6C34\u9E1F\u5E38\u5E74\u6816\u606F\u3002\u666F\u533A\u5468\u8FB9\u80FD\u5403\u5230\u8377\u82B1\u5BB4\u3001\u5E74\u732A\u996D\uFF0C\u4E5F\u6709\u8377\u53F6\u8336\u3001\u83B2\u5B50\u8FD9\u7C7B\u571F\u4EA7\u53EF\u4EE5\u5E26\u8D70\u3002",photos:["s10-0"],credit:"\u56FE9\u3000\u91CE\u9E2D\u6E56\u8377\u5858\u4E0E\u6808\u9053\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:1034,y:556,i:4,k:3,n:7,loc:"\u7247\u533A\u53C2\u8003"},{id:"s13",name:"\u77F3\u74E2\u6E29\u6CC9",area:"\u65BD\u7538\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u77F3\u74E2\u6E29\u6CC9\u5728\u592A\u5E73\u9547\u7B49\u5B50\u6751\uFF0C\u8DDD\u53BF\u57CE60\u516C\u91CC\uFF0C\u4E3B\u6CC9\u773C\u65C1\u4E00\u5757\u5DE8\u77F3\u5F62\u5982\u74E2\u72B6\uFF0C\u56E0\u6B64\u5F97\u540D\u3002\u6C34\u6E29\u5E38\u5E7450\u81F380\u2103\uFF0C\u65E5\u6D41\u91CF3000\u591A\u7ACB\u65B9\u7C73\uFF0C\u6CC9\u773C\u5341\u4F59\u5904\uFF0C\u5C5E\u5929\u7136\u78B3\u9178\u6CC9\uFF0C\u5F53\u5730\u4EBA\u8BF4\u5BF9\u98CE\u6E7F\u548C\u76AE\u80A4\u6709\u597D\u5904\u3002\u6C60\u5B50\u591A\u5728\u9732\u5929\uFF0C\u51AC\u5929\u96FE\u6C14\u817E\u817E\u3002",photos:["s13-0"],credit:"\u56FE12\u3000\u77F3\u74E2\u6E29\u6CC9\u5D16\u58C1\u4E0B\u7684\u6CE1\u6C60\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u516C\u5F00\u7F51\u7EDC\u56FE\u7247\uFF09",x:832,y:275,i:4,k:3,n:8,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s14",name:"\u5A32\u5973\u6E29\u6CC9\u4E0E\u6E29\u6CC9\u5951\u4E39\u53E4\u9547",area:"\u65BD\u7538\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u65BD\u7538\u5DF2\u53D1\u73B0\u6CC9\u773C78\u5904\uFF0C\u5176\u4E2D\u6012\u6C5F\u6CBF\u5CB827\u5904\u3002\u5A32\u5973\u4F5B\u6CC9\u5C0F\u9547\u4E3B\u6253\u5BCC\u7852\u6CC9\uFF0C\u53BF\u57CE\u5468\u8FB9\u7684\u6E29\u6CC9\u5951\u4E39\u53E4\u9547\u662F\u5BCC\u504F\u7845\u9178\u6CC9\u3002\u65BD\u7538\u8FD8\u6709\u4E00\u6279\u81EA\u79F0\u5951\u4E39\u540E\u88D4\u7684\u6751\u843D\uFF0C\u5B97\u7960\u4E0E\u65CF\u8C31\u91CC\u7559\u7740\u5317\u65B9\u8349\u539F\u7684\u59D3\u6C0F\u8BB0\u5FC6\uFF0C\u6CE1\u6C64\u4E4B\u5916\u53EF\u4EE5\u987A\u8DEF\u770B\u770B\u3002",photos:["s14-0"],credit:"\u56FE13\u3000\u5A32\u5973\u6E29\u6CC9\u5EAD\u9662\u6CE1\u6C60\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:944,y:490,i:4,k:3,n:9,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s15",name:"\u56DB\u5927\u5C71\uFF08\u6469\u82CD\u6797\u573A\u3001\u5C71\u5730\u7267\u573A\uFF09",area:"\u65BD\u7538\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u56DB\u5927\u5C71\u5728\u7538\u9633\u9547\u4E00\u5E26\uFF0C\u6700\u9AD8\u6D77\u62D42624\u7C73\uFF0C\u662F\u5168\u53BF\u9AD8\u70B9\u3002\u5C71\u4E0A20\u4E07\u4EA9\u9AD8\u5C71\u7267\u573A\u8FDE\u7247\uFF0C\u8349\u7538\u3001\u6797\u573A\u3001\u6C34\u5E93\u4E0E\u5E03\u6717\u6751\u5BE8\u4EA4\u9519\uFF0C\u6469\u82CD\u5BFA\u9057\u5740\u85CF\u5728\u6797\u95F4\u3002\u590F\u5929\u907F\u6691\u3001\u79CB\u5929\u770B\u8349\u8272\u8F6C\u9EC4\uFF0C\u4E0A\u5C71\u9053\u8DEF\u7A84\uFF0C\u81EA\u9A7E\u6CE8\u610F\u4F1A\u8F66\u3002",photos:["s15-0"],credit:"\u56FE14\u3000\u56DB\u5927\u5C71\u9AD8\u5C71\u7267\u573A\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:1110,y:367,i:4,k:3,n:10,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s11",name:"\u6E05\u5E73\u6D1E",area:"\u65BD\u7538\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u6E05\u5E73\u6D1E\u5728\u59DA\u5173\uFF0C\u662F\u660E\u4EE3\u620D\u8FB9\u5C06\u9886\u9093\u5B50\u9F99\u5F00\u51FF\u7684\u6D1E\u5E9C\uFF0C\u7701\u7EA7\u6587\u7269\u4FDD\u62A4\u5355\u4F4D\u3002\u6D1E\u5185\u5916\u7559\u7740\u78E8\u5251\u4EAD\u3001\u4E03\u661F\u6865\u3001\u8377\u82B1\u6C60\u3001\u6064\u5FE0\u7960\u7B49\u9057\u8FF9\uFF0C\u77F3\u58C1\u4E0A\u6709\u9898\u523B\u3002\u59DA\u5173\u5728\u660E\u4EE3\u662F\u519B\u4E8B\u91CD\u9547\uFF0C\u9547\u540E\u5C71\u5761\u4E0A\u4ECD\u5B58\u6570\u767E\u7C73\u592F\u571F\u57CE\u5899\uFF0C\u9547\u4E1C\u4E0B\u4E4C\u9091\u6751\u8FD8\u6709\u70B9\u5C06\u53F0\u3002",photos:["s11-0"],credit:"\u56FE10\u3000\u6E05\u5E73\u6D1E\u5916\u8377\u82B1\u6C60\u4E0E\u4EAD\u69AD\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:1083,y:576,i:4,k:4,n:11,loc:"\u7247\u533A\u53C2\u8003"},{id:"s12",name:"\u54C8\u5BE8\u5E03\u6717\u53E4\u6751\uFF083A\uFF09",area:"\u65BD\u7538\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u54C8\u5BE8\u662F\u5E03\u6717\u65CF\u805A\u5C45\u7684\u4F20\u7EDF\u6751\u843D\uFF0C\u5E74\u5747\u6C14\u6E2919\u2103\uFF0C\u623F\u5C4B\u6CBF\u5C71\u5761\u94FA\u5F00\uFF0C\u5C4B\u6A90\u4E0B\u6302\u6EE1\u7389\u7C73\u4E0E\u8FA3\u6912\u3002\u6751\u91CC\u7684\u5E03\u6717\u65CF\u670D\u9970\u3001\u7EC7\u9526\u8FD8\u5728\u65E5\u5E38\u4F7F\u7528\uFF0C\u8282\u5E86\u65F6\u80FD\u542C\u5230\u4E09\u5F26\u4E0E\u6253\u6B4C\u3002\u9002\u5408\u4F4F\u4E00\u665A\uFF0C\u65E9\u4E0A\u770B\u4E91\u96FE\u4ECE\u8C37\u5E95\u5347\u8D77\u6765\u3002",photos:["s12-0"],credit:"\u56FE11\u3000\u54C8\u5BE8\u6751\u4E00\u6B65\u697C\u4E0E\u5E03\u6717\u65CF\u6C11\u5C45\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u65BD\u7538\u53BF\u4EBA\u6C11\u653F\u5E9C\u95E8\u6237\u7F51\u7AD9\uFF09",x:1137,y:516,i:4,k:4,n:12,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b4-1",area:"\u660C\u5B81\u53BF",kind:"\u5496\u5561\u9986",name:"\u5DF4\u6BD4\u4F26\u5496\u5561\u9986",address:"\u4FDD\u5C71\u5E02\u660C\u5B81\u53BF\u6EE8\u6CB3\u76DB\u666F3\u5E62-201\uFF0C\u5DF4\u6BD4\u4F26\u5496\u5561\u4F53\u9A8C\u9986(\u6EE8\u6CB3\u76DB\u666F\u5E97)",hours:"11:00-21:00",awards:"\u5496\u5561\u62C9\u82B1\u4E8C\u7EA7",travel:"\u6B65\u884C",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u51B7\u8403\u3001\u6A59C\u7F8E\u5F0F",description:"\u5496\u5561\u8C46\u79CD\u72EC\u7279 \u7279\u522B\u9002\u5408\u7F8E\u5F0F\u7CFB\u5217 \u9187\u9999",price:"16-20",nearby:"\u4E16\u7EAA\u516C\u56ED\u65C1\u8FB9",notes:"\u65E5\u5496\u591C\u9152",photos:["b4-1-0","b4-1-1","b4-1-2","b4-1-3","b4-1-4","b4-1-5","b4-1-6","b4-1-7"],x:925,y:437,i:5,k:2,n:1,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b4-2",area:"\u660C\u5B81\u53BF",kind:"\u5496\u5561\u9986",name:"84\u2103\u9047\u89C1\xB7\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u660C\u5B81\u53BFS312\uFF0C\u660C\u5B81\u53BF\u67EF\u8857",hours:"09:00-21:00",awards:"\u65E0",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u751F\u6930\u62FF\u94C1",description:"\u5165\u53E3\u987A\u6ED1\u7EC6\u817B\uFF0C\u65E2\u6709\u5496\u5561\u7684\u9999\u6D53\uFF0C\u53C8\u6709\u6930\u6D46\u7684\u67D4\u6ED1\uFF0C\u8BA9\u4EBA\u56DE\u5473\u65E0\u7A77\u3002",price:"20",nearby:"\u6A44\u6984\u6CB3\u70ED\u6CC9\u3001\u661F\u8FB0\u519C\u573A",notes:"",photos:["b4-2-0","b4-2-1","b4-2-2"],x:856,y:392,i:5,k:2,n:2,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b4-3",area:"\u660C\u5B81\u53BF",kind:"\u5496\u5561\u9986",name:"\u781A\u58A8\u65F6\u5149",address:"\u4FDD\u5C71\u5E02\u660C\u5B81\u53BF\u6587\u660C\u8857\uFF0C\u660C\u5B81\u53BF\u781A\u58A8\u65F6\u5149(\u6587\u660C\u8857\u5317)",hours:"12:00-02:00",awards:"\u4E3D\u6C5F\u5E02\u8D1D\u5C14\u65AF\u9AD8\u7EA7\u5496\u5561\u5E08",travel:"\u81EA\u9A7E",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u7231\u5C14\u5170\u5496\u5561\u3001\u5361\u5E03\u5947\u8BFA",description:"9\u5E74\u8001\u5E97\uFF01",price:"20",nearby:"\u6E7F\u5730\u516C\u56ED",notes:"",photos:["b4-3-0","b4-3-1"],x:975,y:437,i:5,k:2,n:3,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b4-4",area:"\u660C\u5B81\u53BF",kind:"\u5496\u5561\u9986",name:"\u660C\u5B81\u95F2\u804A\u5496\u5561",address:"\u4FDD\u5C71\u5E02\u660C\u5B81\u53BF\u5174\u5B81\u8857111\u53F7\uFF0C\u9526\u8C6A\u5BBE\u9986(\u5174\u5B81\u8857\u5E97)",hours:"10:00-21:00",awards:"\u65E0",travel:"\u91D1\u6C34\u5E74\u534E\u4E00\u697C\u4E34\u8857\u4E00\u53F7\u5546\u94FA",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u662F",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u662F"},product:"\u77F3\u69B4\u7F8E\u5F0F",description:"\u4EF7\u683C\u5B9E\u60E0\uFF0C\u53E3\u611F\u7F8E\u5473\uFF0C\u53E3\u7CAE\u5496\u5561",price:"15",nearby:"\u65E0",notes:"\u65E0",photos:["b4-4-0","b4-4-1","b4-4-2","b4-4-3","b4-4-4","b4-4-5","b4-4-6","b4-4-7"],x:892,y:483,i:5,k:2,n:4,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"b4-5",area:"\u660C\u5B81\u53BF",kind:"\u5496\u5561\u9986",name:"\u701A\u73A5\u996E\u54C1",address:"\u4FDD\u5C71\u5E02\u660C\u5B81\u53BF\u798F\u60E0\u8DEF\uFF0C\u660C\u5B81\u53BF\u4F53\u80B2\u9986\u4E1C(\u798F\u60E0\u8DEF\u897F)",hours:"10:00-21:30",awards:"\u65E0",travel:"\u9686\u7965\u82B1\u56ED\u4E8C\u671F\u5C0F\u8DB3\u7403\u573A\u65C1",services:{"Wi-Fi":"\u662F",\u9910\u996E:"\u5426",\u505C\u8F66\u573A:"\u662F",\u5BA0\u7269\u53CB\u597D:"\u662F",\u56E2\u5EFA:"\u5426"},product:"\u5355\u54C1\u5496\u5561",description:"\u8679\u5438\u5F0F\u5355\u54C1\u5496\u5561\u80FD\u591F\u63D0\u53D6\u5496\u5561\u8C46\u6700\u521D\u59CB\u7684\u9999\u6C14\uFF0C\u4F7F\u5496\u5561\u6E05\u65B0\u9999\u9187\uFF0C\u4FDD\u7559\u4E86\u5496\u5561\u723D\u53E3\u4E14\u6E05\u751C\u7684\u6210\u5206\u3002",price:"25",nearby:"\u9F99\u6F6D\u5BFA\uFF0C\u6E7F\u5730\u516C\u56ED\uFF0C\u661F\u6CB3\u7530\u91CE",notes:"",photos:["b4-5-0","b4-5-1","b4-5-2","b4-5-3","b4-5-4","b4-5-5","b4-5-6","b4-5-7","b4-5-8"],x:937,y:492,i:5,k:2,n:5,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s22",name:"\u5929\u5802\u5C71",area:"\u660C\u5B81\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u5929\u5802\u5C71\u7D20\u6709\u6EC7\u897F\u201C\u539F\u751F\u79D8\u5883\u201D\u4E4B\u79F0\uFF0C\u5C71\u9876\u662F\u8FDE\u7247\u8349\u7538\uFF0C\u98CE\u4E00\u8D77\u8349\u6D6A\u80FD\u63A8\u5230\u5C71\u810A\u3002\u590F\u5929\u4E91\u6D77\u3001\u79CB\u5929\u91D1\u9EC4\u8349\u5761\u5404\u6709\u770B\u5934\uFF0C\u5C71\u4E0A\u6709\u98CE\u8C37\u8425\u5730\uFF0C\u53EF\u4EE5\u4F4F\u4E00\u665A\u7B49\u65E5\u51FA\u3002\u5F92\u6B65\u7EBF\u8DEF\u8F83\u591A\uFF0C\u8DDF\u7740\u5F53\u5730\u5411\u5BFC\u8D70\u66F4\u7A33\u59A5\u3002",photos:["s22-0"],credit:"\u56FE21\u3000\u5929\u5802\u5C71\u4E91\u6D77\u4E0E\u8349\u7538\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4FDD\u5C71\u5E02\u4EBA\u6C11\u653F\u5E9C\u95E8\u6237\u7F51\u7AD9\uFF09",x:939,y:243,i:5,k:3,n:6,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s23",name:"\u6F9C\u6CA7\u6C5F\u767E\u91CC\u957F\u6E56",area:"\u660C\u5B81\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u6F9C\u6CA7\u6C5F\u5728\u660C\u5B81\u5883\u5185\u6D41\u7ECF100\u591A\u516C\u91CC\uFF0C\u5C0F\u6E7E\u7535\u7AD9\u84C4\u6C34\u540E\u5F62\u6210\u201C\u9AD8\u5CE1\u51FA\u5E73\u6E56\u201D\u7684\u957F\u6E56\u666F\u89C2\u3002\u53EF\u4EE5\u4E58\u8239\u6E38\u6C5F\uFF0C\u6CBF\u9014\u6709\u5FB7\u65AF\u91CC\u534A\u5C9B\u3001\u8336\u9A6C\u53E4\u6E21\u3001\u7389\u5973\u5CF0\u3001\u9E70\u5634\u5D16\u4E0E\u6F9C\u6CA7\u6C5F\u5927\u6865\u3002\u6C5F\u9762\u8D77\u96FE\u7684\u6E05\u6668\u6700\u597D\u770B\uFF0C\u5EFA\u8BAE\u65E9\u51FA\u53D1\u3002",photos:["s23-0"],credit:"\u56FE22\u3000\u6F9C\u6CA7\u6C5F\u767E\u91CC\u957F\u6E56\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:1166,y:193,i:5,k:3,n:7,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s24",name:"\u9E21\u98DE\u6E29\u6CC9",area:"\u660C\u5B81\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u9E21\u98DE\u6E29\u6CC9\u5728\u9E21\u98DE\u9547\uFF0C\u6CC9\u773C\u4ECE\u6CB3\u8C37\u4E24\u4FA7\u7684\u6797\u5B50\u91CC\u5192\u51FA\u6765\uFF0C\u6700\u51FA\u540D\u7684\u662F\u201C\u96CC\u96C4\u53CC\u5854\u201D\u4E24\u5EA7\u6CC9\u534E\u5854\u3002\u6CC9\u6C34\u504F\u5F31\u78B1\u6027\uFF0C\u5F53\u5730\u4EBA\u7528\u6CC9\u6C34\u716E\u86CB\uFF0C\u86CB\u9EC4\u5148\u51DD\u3001\u86CB\u6E05\u5AE9\u5F97\u50CF\u8C46\u82B1\u3002\u6C60\u5B50\u5206\u516C\u5171\u4E0E\u5305\u95F4\uFF0C\u4EF7\u683C\u4E0D\u9AD8\uFF0C\u51AC\u5929\u4EBA\u6700\u591A\u3002",photos:["s24-0"],credit:"\u56FE23\u3000\u9E21\u98DE\u6E29\u6CC9\u201C\u516C\u6BCD\u5854\u201D\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4E61\u6751\u5E72\u90E8\u62A5\u7F51\uFF09",x:800,y:522,i:5,k:3,n:8,loc:"\u5730\u6807\u53C2\u8003"},{id:"s26",name:"\u5149\u5C71\u53E4\u8336\u6811\u7FA4\u4E0E\u53F3\u7538\u6CB3\u6E7F\u5730\u516C\u56ED",area:"\u660C\u5B81\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u5149\u5C71\u5728\u7530\u56ED\u9547\uFF0C\u8336\u6811\u591A\u5728\u767E\u5E74\u4EE5\u4E0A\uFF0C\u548C\u6751\u820D\u3001\u5761\u5730\u6DF7\u5728\u4E00\u8D77\uFF0C\u6CA1\u6709\u56F4\u5899\u4E5F\u4E0D\u6536\u95E8\u7968\u3002\u57CE\u91CC\u7684\u53F3\u7538\u6CB3\u6E7F\u5730\u516C\u56ED\u6CBF\u6C34\u7CFB\u94FA\u5F00\u51E0\u516C\u91CC\uFF0C\u79CB\u51AC\u6C34\u6749\u4E0E\u82A6\u82C7\u5206\u5C42\uFF0C\u662F\u6563\u6B65\u548C\u770B\u65E5\u843D\u7684\u5730\u65B9\uFF1B\u60F3\u4FEF\u77B0\u53F3\u7538\u575D\u5B50\uFF0C\u53EF\u4EE5\u767B\u897F\u5C71\u68EE\u6797\u516C\u56ED\u3002",photos:["s26-0"],credit:"\u56FE25\u3000\u53F3\u7538\u6CB3\u6E7F\u5730\u516C\u56ED\uFF08\u8336\u97F5\u516C\u56ED\u4E00\u5E26\uFF09\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u519C\u4E1A\u519C\u6751\u90E8\uFF09",x:908,y:378,i:5,k:3,n:9,loc:"\u7247\u533A\u53C2\u8003"},{id:"s27",name:"\u963F\u80CC\u5BE8\u68AF\u7530",area:"\u660C\u5B81\u53BF",kind:"\u81EA\u7136\u98CE\u5149",description:"\u963F\u80CC\u5BE8\u7684\u68AF\u7530\u987A\u7740\u5C71\u52BF\u4E00\u5C42\u5C42\u843D\u4E0B\u53BB\uFF0C\u4E94\u6708\u704C\u6C34\u65F6\u7530\u9762\u50CF\u955C\u5B50\uFF0C\u4E5D\u6708\u7A3B\u5B50\u9EC4\u4E86\u662F\u53E6\u4E00\u79CD\u989C\u8272\u3002\u8FD9\u91CC\u6CA1\u6709\u8FC7\u5EA6\u5546\u4E1A\u5316\uFF0C\u6751\u91CC\u80FD\u5403\u5230\u519C\u5BB6\u996D\uFF0C\u9002\u5408\u81EA\u9A7E\u505C\u7559\u534A\u5929\uFF0C\u628A\u8336\u5C71\u4E0E\u68AF\u7530\u653E\u5728\u540C\u4E00\u6761\u7EBF\u4E0A\u3002",photos:["s27-0"],credit:"\u56FE26\u3000\u963F\u80CC\u5BE8\u68AF\u7530\u79CB\u6536\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4EBA\u6C11\u7F51\u4E91\u5357\uFF09",x:1121,y:311,i:5,k:3,n:10,loc:"\u793A\u610F\u4F4D\u7F6E"},{id:"s25",name:"\u9EC4\u5BB6\u5BE8\u53E4\u8336\u516C\u56ED\uFF083A\uFF09",area:"\u660C\u5B81\u53BF",kind:"\u4EBA\u6587\u666F\u70B9",description:"\u9EC4\u5BB6\u5BE8\u5728\u6F2D\u6C34\u9547\uFF0C\u662F\u660C\u5B81\u53E4\u8336\u6811\u6700\u96C6\u4E2D\u7684\u533A\u57DF\u4E4B\u4E00\uFF0C\u56ED\u5185\u53E4\u8336\u6811\u6210\u7247\uFF0C\u6811\u5E72\u9052\u52B2\u3002\u53EF\u4EE5\u8DDF\u7740\u8336\u519C\u5B66\u505A\u79CB\u8336\uFF0C\u770B\u840E\u51CB\u3001\u63C9\u637B\u3001\u53D1\u9175\u3001\u70D8\u5E72\u7684\u5168\u8FC7\u7A0B\uFF0C\u4E5F\u80FD\u4E70\u5230\u5F53\u5B63\u7684\u7EA2\u8336\u3002\u660C\u5B81\u7EA2\u3001\u9EC4\u5BB6\u5BE8\u53E4\u8336\u516C\u56ED\u7B49\u516D\u4E2A\u8336\u65C5\u666F\u533A\u5DF2\u8BC4\u4E3A3A\u7EA7\u3002",photos:["s25-0"],credit:"\u56FE24\u3000\u9EC4\u5BB6\u5BE8\u53E4\u8336\u56ED\uFF08\u56FE\u7247\u6765\u6E90\uFF1A\u4ECA\u65E5\u5934\u6761\uFF09",x:1e3,y:357,i:5,k:4,n:11,loc:"\u7247\u533A\u53C2\u8003"}],logo:"assets/logo.png",north:"assets/north.png",icons:["data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjQzLjUiIGhlaWdodD0iMzMiIHZpZXdCb3g9IjAgMCA0My41IDMzIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBpZD0iJiMyMjk7JiMxNTU7JiMxOTA7JiMyMzA7JiMxNjA7JiMxMzU7ICYjMTk0OyYjMTgzOyAmIzIyOTsmIzEzMzsmIzE2ODsmIzIzMjsmIzE2NzsmIzEzNjsiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMzAuMzc1IDMuMzc1QzMwLjYyNSAzLjEyNSAzMSAzIDMxLjUgM0MzMiAzIDMyLjUgMyAzMyAzQzMzLjUgMyAzMy44NzUgMy4xMjUgMzQuMTI1IDMuMzc1QzM0LjM3NSAzLjYyNSAzNC41IDQgMzQuNSA0LjVDMzQuNSA1IDM0LjUgNS41IDM0LjUgNkMzNC41IDYuNSAzNC41IDcgMzQuNSA3LjVDMzQuNSA4IDM0LjUgOC41IDM0LjUgOUMzNC41IDkuNSAzNC41IDEwIDM0LjUgMTAuNUMzNC41IDExIDM0LjUgMTEuNSAzNC41IDEyQzM0LjUgMTIuNSAzNC41IDEzIDM0LjUgMTMuNUMzNC41IDE0IDM0LjUgMTQuNSAzNC41IDE1QzM0LjUgMTUuNSAzNC41IDE2IDM0LjUgMTYuNUMzNC41IDE3IDM0LjUgMTcuNSAzNC41IDE4QzM0LjUgMTguNSAzNC41IDE5IDM0LjUgMTkuNUMzNC41IDIwIDM0LjUgMjAuNSAzNC41IDIxQzM0LjUgMjEuNSAzNC41IDIyIDM0LjUgMjIuNUMzNC41IDIzIDM0LjUgMjMuNSAzNC41IDI0QzM0LjUgMjQuNSAzNC41IDI1IDM0LjUgMjUuNUMzNC41IDI2IDM0LjYyNSAyNi4zNzUgMzQuODc1IDI2LjYyNUMzNS4xMjUgMjYuODc1IDM1LjI1IDI3LjI1IDM1LjI1IDI3Ljc1QzM1LjI1IDI4LjI1IDM1LjEyNSAyOC42MjUgMzQuODc1IDI4Ljg3NUMzNC42MjUgMjkuMTI1IDM0LjI1IDI5LjI1IDMzLjc1IDI5LjI1QzMzLjI1IDI5LjI1IDMyLjc1IDI5LjI1IDMyLjI1IDI5LjI1QzMxLjc1IDI5LjI1IDMxLjI1IDI5LjI1IDMwLjc1IDI5LjI1QzMwLjI1IDI5LjI1IDI5Ljg3NSAyOS4zNzUgMjkuNjI1IDI5LjYyNUMyOS4zNzUgMjkuODc1IDI5IDMwIDI4LjUgMzBDMjggMzAgMjcuNSAzMCAyNyAzMEMyNi41IDMwIDI2LjEyNSAzMC4xMjUgMjUuODc1IDMwLjM3NUMyNS42MjUgMzAuNjI1IDI1LjM3NSAzMC44NzUgMjUuMTI1IDMxLjEyNUMyNC44NzUgMzEuMzc1IDI0LjUgMzEuNSAyNCAzMS41QzIzLjUgMzEuNSAyMy4xMjUgMzEuNjI1IDIyLjg3NSAzMS44NzVDMjIuNjI1IDMyLjEyNSAyMi4zNzUgMzIuMzc1IDIyLjEyNSAzMi42MjVDMjEuODc1IDMyLjg3NSAyMS41IDMzIDIxIDMzQzIwLjUgMzMgMjAuMjUgMzIuNzUgMjAuMjUgMzIuMjVDMjAuMjUgMzEuNzUgMjAuMjUgMzEuMjUgMjAuMjUgMzAuNzVDMjAuMjUgMzAuMjUgMjAuMjUgMjkuNzUgMjAuMjUgMjkuMjVDMjAuMjUgMjguNzUgMjAuMjUgMjguMjUgMjAuMjUgMjcuNzVDMjAuMjUgMjcuMjUgMjAuMjUgMjYuNzUgMjAuMjUgMjYuMjVDMjAuMjUgMjUuNzUgMjAuMjUgMjUuMjUgMjAuMjUgMjQuNzVDMjAuMjUgMjQuMjUgMjAuMjUgMjMuNzUgMjAuMjUgMjMuMjVDMjAuMjUgMjIuNzUgMjAuMjUgMjIuMjUgMjAuMjUgMjEuNzVDMjAuMjUgMjEuMjUgMjAuMjUgMjAuNzUgMjAuMjUgMjAuMjVDMjAuMjUgMTkuNzUgMjAuMjUgMTkuMjUgMjAuMjUgMTguNzVDMjAuMjUgMTguMjUgMjAuMjUgMTcuNzUgMjAuMjUgMTcuMjVDMjAuMjUgMTYuNzUgMjAuMjUgMTYuMjUgMjAuMjUgMTUuNzVDMjAuMjUgMTUuMjUgMjAuMjUgMTQuNzUgMjAuMjUgMTQuMjVDMjAuMjUgMTMuNzUgMjAuMjUgMTMuMjUgMjAuMjUgMTIuNzVDMjAuMjUgMTIuMjUgMjAuMjUgMTEuNzUgMjAuMjUgMTEuMjVDMjAuMjUgMTAuNzUgMjAuMjUgMTAuMjUgMjAuMjUgOS43NUMyMC4yNSA5LjI1IDIwLjI1IDguNzUgMjAuMjUgOC4yNUMyMC4yNSA3Ljc1IDIwLjUgNy41IDIxIDcuNUMyMS41IDcuNSAyMS44NzUgNy4zNzUgMjIuMTI1IDcuMTI1QzIyLjM3NSA2Ljg3NSAyMi42MjUgNi42MjUgMjIuODc1IDYuMzc1QzIzLjEyNSA2LjEyNSAyMy41IDYgMjQgNkMyNC41IDYgMjQuODc1IDUuODc1IDI1LjEyNSA1LjYyNUMyNS4zNzUgNS4zNzUgMjUuNjI1IDUuMTI1IDI1Ljg3NSA0Ljg3NUMyNi4xMjUgNC42MjUgMjYuNSA0LjUgMjcgNC41QzI3LjUgNC41IDI3Ljg3NSA0LjM3NSAyOC4xMjUgNC4xMjVDMjguMzc1IDMuODc1IDI4Ljc1IDMuNzUgMjkuMjUgMy43NUMyOS43NSAzLjc1IDMwLjEyNSAzLjYyNSAzMC4zNzUgMy4zNzVaTTEuODc1IDQuMTI1QzIuMTI1IDMuODc1IDIuNSAzLjc1IDMgMy43NUMzLjUgMy43NSA0IDMuNzUgNC41IDMuNzVDNSAzLjc1IDUuNSAzLjc1IDYgMy43NUM2LjUgMy43NSA3IDMuNzUgNy41IDMuNzVDOCAzLjc1IDguNSAzLjc1IDkgMy43NUM5LjUgMy43NSAxMCAzLjc1IDEwLjUgMy43NUMxMSAzLjc1IDExLjM3NSAzLjg3NSAxMS42MjUgNC4xMjVDMTEuODc1IDQuMzc1IDEyLjI1IDQuNSAxMi43NSA0LjVDMTMuMjUgNC41IDEzLjYyNSA0LjYyNSAxMy44NzUgNC44NzVDMTQuMTI1IDUuMTI1IDE0LjUgNS4yNSAxNSA1LjI1QzE1LjUgNS4yNSAxNS44NzUgNS4zNzUgMTYuMTI1IDUuNjI1QzE2LjM3NSA1Ljg3NSAxNi43NSA2IDE3LjI1IDZDMTcuNzUgNiAxOC4xMjUgNi4xMjUgMTguMzc1IDYuMzc1QzE4LjYyNSA2LjYyNSAxOC43NSA3IDE4Ljc1IDcuNUMxOC43NSA4IDE4Ljc1IDguNSAxOC43NSA5QzE4Ljc1IDkuNSAxOC43NSAxMCAxOC43NSAxMC41QzE4Ljc1IDExIDE4Ljc1IDExLjUgMTguNzUgMTJDMTguNzUgMTIuNSAxOC43NSAxMyAxOC43NSAxMy41QzE4Ljc1IDE0IDE4Ljc1IDE0LjUgMTguNzUgMTVDMTguNzUgMTUuNSAxOC43NSAxNiAxOC43NSAxNi41QzE4Ljc1IDE3IDE4Ljc1IDE3LjUgMTguNzUgMThDMTguNzUgMTguNSAxOC43NSAxOSAxOC43NSAxOS41QzE4Ljc1IDIwIDE4Ljc1IDIwLjUgMTguNzUgMjFDMTguNzUgMjEuNSAxOC43NSAyMiAxOC43NSAyMi41QzE4Ljc1IDIzIDE4Ljc1IDIzLjUgMTguNzUgMjRDMTguNzUgMjQuNSAxOC43NSAyNSAxOC43NSAyNS41QzE4Ljc1IDI2IDE4Ljc1IDI2LjUgMTguNzUgMjdDMTguNzUgMjcuNSAxOC43NSAyOCAxOC43NSAyOC41QzE4Ljc1IDI5IDE4Ljc1IDI5LjUgMTguNzUgMzBDMTguNzUgMzAuNSAxOC43NSAzMSAxOC43NSAzMS41QzE4Ljc1IDMyIDE4LjYyNSAzMi4zNzUgMTguMzc1IDMyLjYyNUMxOC4xMjUgMzIuODc1IDE3Ljg3NSAzMi44NzUgMTcuNjI1IDMyLjYyNUMxNy4zNzUgMzIuMzc1IDE3IDMyLjI1IDE2LjUgMzIuMjVDMTYgMzIuMjUgMTUuNjI1IDMyLjEyNSAxNS4zNzUgMzEuODc1QzE1LjEyNSAzMS42MjUgMTQuODc1IDMxLjM3NSAxNC42MjUgMzEuMTI1QzE0LjM3NSAzMC44NzUgMTQgMzAuNzUgMTMuNSAzMC43NUMxMyAzMC43NSAxMi42MjUgMzAuNjI1IDEyLjM3NSAzMC4zNzVDMTIuMTI1IDMwLjEyNSAxMS43NSAzMCAxMS4yNSAzMEMxMC43NSAzMCAxMC4yNSAzMCA5Ljc1IDMwQzkuMjUgMzAgOC43NSAzMCA4LjI1IDMwQzcuNzUgMzAgNy4yNSAzMCA2Ljc1IDMwQzYuMjUgMzAgNS43NSAzMCA1LjI1IDMwQzQuNzUgMzAgNC4yNSAzMCAzLjc1IDMwQzMuMjUgMzAgMi44NzUgMzAuMTI1IDIuNjI1IDMwLjM3NUMyLjM3NSAzMC42MjUgMiAzMC43NSAxLjUgMzAuNzVDMSAzMC43NSAwLjYyNSAzMC42MjUgMC4zNzUgMzAuMzc1QzAuMTI1IDMwLjEyNSAwLjEyNSAyOS44NzUgMC4zNzUgMjkuNjI1QzAuNjI1IDI5LjM3NSAwLjc1IDI5IDAuNzUgMjguNUMwLjc1IDI4IDAuNzUgMjcuNSAwLjc1IDI3QzAuNzUgMjYuNSAwLjc1IDI2IDAuNzUgMjUuNUMwLjc1IDI1IDAuNzUgMjQuNSAwLjc1IDI0QzAuNzUgMjMuNSAwLjc1IDIzIDAuNzUgMjIuNUMwLjc1IDIyIDAuNzUgMjEuNSAwLjc1IDIxQzAuNzUgMjAuNSAwLjc1IDIwIDAuNzUgMTkuNUMwLjc1IDE5IDAuNzUgMTguNSAwLjc1IDE4QzAuNzUgMTcuNSAwLjc1IDE3IDAuNzUgMTYuNUMwLjc1IDE2IDAuNzUgMTUuNSAwLjc1IDE1QzAuNzUgMTQuNSAwLjc1IDE0IDAuNzUgMTMuNUMwLjc1IDEzIDAuNzUgMTIuNSAwLjc1IDEyQzAuNzUgMTEuNSAwLjc1IDExIDAuNzUgMTAuNUMwLjc1IDEwIDAuNzUgOS41IDAuNzUgOUMwLjc1IDguNSAwLjc1IDggMC43NSA3LjVDMC43NSA3IDAuNzUgNi41IDAuNzUgNkMwLjc1IDUuNSAwLjg3NSA1LjEyNSAxLjEyNSA0Ljg3NUMxLjM3NSA0LjYyNSAxLjYyNSA0LjM3NSAxLjg3NSA0LjEyNVpNMzYuNzUgNi43NUMzNi43NSA2LjI1IDM3IDYgMzcuNSA2QzM4IDYgMzguMzc1IDYuMTI1IDM4LjYyNSA2LjM3NUMzOC44NzUgNi42MjUgMzkgNyAzOSA3LjVDMzkgOCAzOSA4LjUgMzkgOUMzOSA5LjUgMzkgMTAgMzkgMTAuNUMzOSAxMSAzOSAxMS41IDM5IDEyQzM5IDEyLjUgMzkgMTMgMzkgMTMuNUMzOSAxNCAzOSAxNC41IDM5IDE1QzM5IDE1LjUgMzkgMTYgMzkgMTYuNUMzOSAxNyAzOSAxNy41IDM5IDE4QzM5IDE4LjUgMzkgMTkgMzkgMTkuNUMzOSAyMCAzOSAyMC41IDM5IDIxQzM5IDIxLjUgMzkgMjIgMzkgMjIuNUMzOSAyMyAzOSAyMy41IDM5IDI0QzM5IDI0LjUgMzkgMjUgMzkgMjUuNUMzOSAyNiAzOSAyNi41IDM5IDI3QzM5IDI3LjUgMzkgMjggMzkgMjguNUMzOSAyOSAzOSAyOS41IDM5IDMwQzM5IDMwLjUgMzkgMzEgMzkgMzEuNUMzOSAzMiAzOC44NzUgMzIuMzc1IDM4LjYyNSAzMi42MjVDMzguMzc1IDMyLjg3NSAzOCAzMyAzNy41IDMzQzM3IDMzIDM2LjUgMzMgMzYgMzNDMzUuNSAzMyAzNSAzMyAzNC41IDMzQzM0IDMzIDMzLjUgMzMgMzMgMzNDMzIuNSAzMyAzMiAzMyAzMS41IDMzQzMxIDMzIDMwLjUgMzMgMzAgMzNDMjkuNSAzMyAyOSAzMyAyOC41IDMzQzI4IDMzIDI3LjUgMzMgMjcgMzNDMjYuNSAzMyAyNiAzMyAyNS41IDMzQzI1IDMzIDI0Ljg3NSAzMi44NzUgMjUuMTI1IDMyLjYyNUMyNS4zNzUgMzIuMzc1IDI1Ljc1IDMyLjI1IDI2LjI1IDMyLjI1QzI2Ljc1IDMyLjI1IDI3LjEyNSAzMi4xMjUgMjcuMzc1IDMxLjg3NUMyNy42MjUgMzEuNjI1IDI4IDMxLjUgMjguNSAzMS41QzI5IDMxLjUgMjkuNSAzMS41IDMwIDMxLjVDMzAuNSAzMS41IDMwLjg3NSAzMS4zNzUgMzEuMTI1IDMxLjEyNUMzMS4zNzUgMzAuODc1IDMxLjc1IDMwLjc1IDMyLjI1IDMwLjc1QzMyLjc1IDMwLjc1IDMzLjEyNSAzMC44NzUgMzMuMzc1IDMxLjEyNUMzMy42MjUgMzEuMzc1IDM0IDMxLjUgMzQuNSAzMS41QzM1IDMxLjUgMzUuNSAzMS41IDM2IDMxLjVDMzYuNSAzMS41IDM2Ljc1IDMxLjI1IDM2Ljc1IDMwLjc1QzM2Ljc1IDMwLjI1IDM2Ljc1IDI5Ljc1IDM2Ljc1IDI5LjI1QzM2Ljc1IDI4Ljc1IDM2Ljc1IDI4LjI1IDM2Ljc1IDI3Ljc1QzM2Ljc1IDI3LjI1IDM2Ljc1IDI2Ljc1IDM2Ljc1IDI2LjI1QzM2Ljc1IDI1Ljc1IDM2Ljc1IDI1LjI1IDM2Ljc1IDI0Ljc1QzM2Ljc1IDI0LjI1IDM2Ljc1IDIzLjc1IDM2Ljc1IDIzLjI1QzM2Ljc1IDIyLjc1IDM2Ljc1IDIyLjI1IDM2Ljc1IDIxLjc1QzM2Ljc1IDIxLjI1IDM2Ljc1IDIwLjc1IDM2Ljc1IDIwLjI1QzM2Ljc1IDE5Ljc1IDM2Ljc1IDE5LjI1IDM2Ljc1IDE4Ljc1QzM2Ljc1IDE4LjI1IDM2Ljc1IDE3Ljc1IDM2Ljc1IDE3LjI1QzM2Ljc1IDE2Ljc1IDM2Ljc1IDE2LjI1IDM2Ljc1IDE1Ljc1QzM2Ljc1IDE1LjI1IDM2Ljc1IDE0Ljc1IDM2Ljc1IDE0LjI1QzM2Ljc1IDEzLjc1IDM2Ljc1IDEzLjI1IDM2Ljc1IDEyLjc1QzM2Ljc1IDEyLjI1IDM2Ljc1IDExLjc1IDM2Ljc1IDExLjI1QzM2Ljc1IDEwLjc1IDM2Ljc1IDEwLjI1IDM2Ljc1IDkuNzVDMzYuNzUgOS4yNSAzNi43NSA4Ljc1IDM2Ljc1IDguMjVDMzYuNzUgNy43NSAzNi43NSA3LjI1IDM2Ljc1IDYuNzVaTTIuNjI1IDMxLjg3NUMyLjg3NSAzMS42MjUgMy4yNSAzMS41IDMuNzUgMzEuNUM0LjI1IDMxLjUgNC43NSAzMS41IDUuMjUgMzEuNUM1Ljc1IDMxLjUgNi4yNSAzMS41IDYuNzUgMzEuNUM3LjI1IDMxLjUgNy43NSAzMS41IDguMjUgMzEuNUM4Ljc1IDMxLjUgOS4yNSAzMS41IDkuNzUgMzEuNUMxMC4yNSAzMS41IDEwLjYyNSAzMS42MjUgMTAuODc1IDMxLjg3NUMxMS4xMjUgMzIuMTI1IDExLjUgMzIuMjUgMTIgMzIuMjVDMTIuNSAzMi4yNSAxMi44NzUgMzIuMzc1IDEzLjEyNSAzMi42MjVDMTMuMzc1IDMyLjg3NSAxMy4yNSAzMyAxMi43NSAzM0MxMi4yNSAzMyAxMS43NSAzMyAxMS4yNSAzM0MxMC43NSAzMyAxMC4yNSAzMyA5Ljc1IDMzQzkuMjUgMzMgOC43NSAzMyA4LjI1IDMzQzcuNzUgMzMgNy4yNSAzMyA2Ljc1IDMzQzYuMjUgMzMgNS43NSAzMyA1LjI1IDMzQzQuNzUgMzMgNC4yNSAzMyAzLjc1IDMzQzMuMjUgMzMgMi43NSAzMyAyLjI1IDMzQzEuNzUgMzMgMS4yNSAzMyAwLjc1IDMzQzAuMjUgMzMgMC4xMjUgMzIuODc1IDAuMzc1IDMyLjYyNUMwLjYyNSAzMi4zNzUgMSAzMi4yNSAxLjUgMzIuMjVDMiAzMi4yNSAyLjM3NSAzMi4xMjUgMi42MjUgMzEuODc1WiIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGZpbGw9IiNGRkZCRjIiLz4KPC9nPgo8L3N2Zz4K","data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjQ0LjI1IiBoZWlnaHQ9IjQyIiB2aWV3Qm94PSIwIDAgNDQuMjUgNDIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSImIzIyOTsmIzE1NTsmIzE5MDsmIzIzMDsmIzE2MDsmIzEzNTsgJiMxOTQ7JiMxODM7ICYjMjI5OyYjMTQ2OyYjMTUwOyYjMjI5OyYjMTQ5OyYjMTYxOyYjMjI5OyYjMTg2OyYjMTMyOyYjMjI5OyYjMTU1OyYjMTczOyI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0yOS42MjUgNC44NzVDMjkuODc1IDQuNjI1IDMwLjI1IDQuNSAzMC43NSA0LjVDMzEuMjUgNC41IDMxLjc1IDQuNSAzMi4yNSA0LjVDMzIuNzUgNC41IDMzLjI1IDQuNSAzMy43NSA0LjVDMzQuMjUgNC41IDM0Ljc1IDQuNSAzNS4yNSA0LjVDMzUuNzUgNC41IDM2LjI1IDQuNSAzNi43NSA0LjVDMzcuMjUgNC41IDM3LjYyNSA0LjYyNSAzNy44NzUgNC44NzVDMzguMTI1IDUuMTI1IDM4LjUgNS4yNSAzOSA1LjI1QzM5LjUgNS4yNSAzOS44NzUgNS4zNzUgNDAuMTI1IDUuNjI1QzQwLjM3NSA1Ljg3NSA0MC41IDYuMjUgNDAuNSA2Ljc1QzQwLjUgNy4yNSA0MC4zNzUgNy42MjUgNDAuMTI1IDcuODc1QzM5Ljg3NSA4LjEyNSAzOS43NSA4LjUgMzkuNzUgOUMzOS43NSA5LjUgMzkuNjI1IDkuODc1IDM5LjM3NSAxMC4xMjVDMzkuMTI1IDEwLjM3NSAzOSAxMC43NSAzOSAxMS4yNUMzOSAxMS43NSAzOC44NzUgMTIuMTI1IDM4LjYyNSAxMi4zNzVDMzguMzc1IDEyLjYyNSAzOC4yNSAxMyAzOC4yNSAxMy41QzM4LjI1IDE0IDM4LjEyNSAxNC4zNzUgMzcuODc1IDE0LjYyNUMzNy42MjUgMTQuODc1IDM3LjM3NSAxNS4xMjUgMzcuMTI1IDE1LjM3NUMzNi44NzUgMTUuNjI1IDM2LjYyNSAxNS44NzUgMzYuMzc1IDE2LjEyNUMzNi4xMjUgMTYuMzc1IDM1Ljg3NSAxNi42MjUgMzUuNjI1IDE2Ljg3NUMzNS4zNzUgMTcuMTI1IDM1LjEyNSAxNy4zNzUgMzQuODc1IDE3LjYyNUMzNC42MjUgMTcuODc1IDM0LjI1IDE4IDMzLjc1IDE4QzMzLjI1IDE4IDMyLjg3NSAxOC4xMjUgMzIuNjI1IDE4LjM3NUMzMi4zNzUgMTguNjI1IDMyIDE4Ljc1IDMxLjUgMTguNzVDMzEgMTguNzUgMzAuNjI1IDE4Ljg3NSAzMC4zNzUgMTkuMTI1QzMwLjEyNSAxOS4zNzUgMjkuNzUgMTkuNSAyOS4yNSAxOS41QzI4Ljc1IDE5LjUgMjguMzc1IDE5LjYyNSAyOC4xMjUgMTkuODc1QzI3Ljg3NSAyMC4xMjUgMjcuNSAyMC4yNSAyNyAyMC4yNUMyNi41IDIwLjI1IDI2IDIwLjI1IDI1LjUgMjAuMjVDMjUgMjAuMjUgMjQuNjI1IDIwLjM3NSAyNC4zNzUgMjAuNjI1QzI0LjEyNSAyMC44NzUgMjMuODc1IDIxLjEyNSAyMy42MjUgMjEuMzc1QzIzLjM3NSAyMS42MjUgMjMgMjEuNzUgMjIuNSAyMS43NUMyMiAyMS43NSAyMS42MjUgMjEuODc1IDIxLjM3NSAyMi4xMjVDMjEuMTI1IDIyLjM3NSAyMC44NzUgMjIuNjI1IDIwLjYyNSAyMi44NzVDMjAuMzc1IDIzLjEyNSAyMC4xMjUgMjMuMzc1IDE5Ljg3NSAyMy42MjVDMTkuNjI1IDIzLjg3NSAxOS4zNzUgMjQuMTI1IDE5LjEyNSAyNC4zNzVDMTguODc1IDI0LjYyNSAxOC42MjUgMjQuODc1IDE4LjM3NSAyNS4xMjVDMTguMTI1IDI1LjM3NSAxNy44NzUgMjUuNjI1IDE3LjYyNSAyNS44NzVDMTcuMzc1IDI2LjEyNSAxNy4xMjUgMjYuMzc1IDE2Ljg3NSAyNi42MjVDMTYuNjI1IDI2Ljg3NSAxNi4zNzUgMjcuMTI1IDE2LjEyNSAyNy4zNzVDMTUuODc1IDI3LjYyNSAxNS42MjUgMjcuODc1IDE1LjM3NSAyOC4xMjVDMTUuMTI1IDI4LjM3NSAxNC44NzUgMjguNjI1IDE0LjYyNSAyOC44NzVDMTQuMzc1IDI5LjEyNSAxNC4xMjUgMjkuMzc1IDEzLjg3NSAyOS42MjVDMTMuNjI1IDI5Ljg3NSAxMy4zNzUgMzAuMTI1IDEzLjEyNSAzMC4zNzVDMTIuODc1IDMwLjYyNSAxMi42MjUgMzAuODc1IDEyLjM3NSAzMS4xMjVDMTIuMTI1IDMxLjM3NSAxMS44NzUgMzEuNjI1IDExLjYyNSAzMS44NzVDMTEuMzc1IDMyLjEyNSAxMS4xMjUgMzIuMzc1IDEwLjg3NSAzMi42MjVDMTAuNjI1IDMyLjg3NSAxMC4zNzUgMzMuMTI1IDEwLjEyNSAzMy4zNzVDOS44NzUgMzMuNjI1IDkuNzUgMzQgOS43NSAzNC41QzkuNzUgMzUgOS42MjUgMzUuMzc1IDkuMzc1IDM1LjYyNUM5LjEyNSAzNS44NzUgOC44NzUgMzYuMTI1IDguNjI1IDM2LjM3NUM4LjM3NSAzNi42MjUgOC4xMjUgMzYuODc1IDcuODc1IDM3LjEyNUM3LjYyNSAzNy4zNzUgNy4zNzUgMzcuNjI1IDcuMTI1IDM3Ljg3NUM2Ljg3NSAzOC4xMjUgNi42MjUgMzguMzc1IDYuMzc1IDM4LjYyNUM2LjEyNSAzOC44NzUgNS44NzUgMzguODc1IDUuNjI1IDM4LjYyNUM1LjM3NSAzOC4zNzUgNS4yNSAzOCA1LjI1IDM3LjVDNS4yNSAzNyA1LjM3NSAzNi42MjUgNS42MjUgMzYuMzc1QzUuODc1IDM2LjEyNSA2LjEyNSAzNS44NzUgNi4zNzUgMzUuNjI1QzYuNjI1IDM1LjM3NSA2Ljg3NSAzNS4xMjUgNy4xMjUgMzQuODc1QzcuMzc1IDM0LjYyNSA3LjYyNSAzNC4zNzUgNy44NzUgMzQuMTI1QzguMTI1IDMzLjg3NSA4LjM3NSAzMy42MjUgOC42MjUgMzMuMzc1QzguODc1IDMzLjEyNSA5LjEyNSAzMi44NzUgOS4zNzUgMzIuNjI1QzkuNjI1IDMyLjM3NSA5Ljg3NSAzMi4xMjUgMTAuMTI1IDMxLjg3NUMxMC4zNzUgMzEuNjI1IDEwLjYyNSAzMS4zNzUgMTAuODc1IDMxLjEyNUMxMS4xMjUgMzAuODc1IDExLjM3NSAzMC42MjUgMTEuNjI1IDMwLjM3NUMxMS44NzUgMzAuMTI1IDEyLjEyNSAyOS44NzUgMTIuMzc1IDI5LjYyNUMxMi42MjUgMjkuMzc1IDEyLjg3NSAyOS4xMjUgMTMuMTI1IDI4Ljg3NUMxMy4zNzUgMjguNjI1IDEzLjYyNSAyOC4zNzUgMTMuODc1IDI4LjEyNUMxNC4xMjUgMjcuODc1IDE0LjM3NSAyNy42MjUgMTQuNjI1IDI3LjM3NUMxNC44NzUgMjcuMTI1IDE1LjEyNSAyNi44NzUgMTUuMzc1IDI2LjYyNUMxNS42MjUgMjYuMzc1IDE1Ljc1IDI2IDE1Ljc1IDI1LjVDMTUuNzUgMjUgMTUuNSAyNC43NSAxNSAyNC43NUMxNC41IDI0Ljc1IDE0LjEyNSAyNC44NzUgMTMuODc1IDI1LjEyNUMxMy42MjUgMjUuMzc1IDEzLjI1IDI1LjUgMTIuNzUgMjUuNUMxMi4yNSAyNS41IDExLjc1IDI1LjUgMTEuMjUgMjUuNUMxMC43NSAyNS41IDEwLjM3NSAyNS4zNzUgMTAuMTI1IDI1LjEyNUM5Ljg3NSAyNC44NzUgOS41IDI0Ljc1IDkgMjQuNzVDOC41IDI0Ljc1IDguMTI1IDI0LjYyNSA3Ljg3NSAyNC4zNzVDNy42MjUgMjQuMTI1IDcuMjUgMjQgNi43NSAyNEM2LjI1IDI0IDUuODc1IDIzLjg3NSA1LjYyNSAyMy42MjVDNS4zNzUgMjMuMzc1IDUuMTI1IDIzLjEyNSA0Ljg3NSAyMi44NzVDNC42MjUgMjIuNjI1IDQuMzc1IDIyLjM3NSA0LjEyNSAyMi4xMjVDMy44NzUgMjEuODc1IDMuNzUgMjEuNSAzLjc1IDIxQzMuNzUgMjAuNSAzLjYyNSAyMC4xMjUgMy4zNzUgMTkuODc1QzMuMTI1IDE5LjYyNSAyLjg3NSAxOS4zNzUgMi42MjUgMTkuMTI1QzIuMzc1IDE4Ljg3NSAyLjI1IDE4LjUgMi4yNSAxOEMyLjI1IDE3LjUgMi4xMjUgMTcuMTI1IDEuODc1IDE2Ljg3NUMxLjYyNSAxNi42MjUgMS41IDE2LjI1IDEuNSAxNS43NUMxLjUgMTUuMjUgMS41IDE0Ljc1IDEuNSAxNC4yNUMxLjUgMTMuNzUgMS41IDEzLjI1IDEuNSAxMi43NUMxLjUgMTIuMjUgMS42MjUgMTEuODc1IDEuODc1IDExLjYyNUMyLjEyNSAxMS4zNzUgMi41IDExLjI1IDMgMTEuMjVDMy41IDExLjI1IDMuODc1IDExLjEyNSA0LjEyNSAxMC44NzVDNC4zNzUgMTAuNjI1IDQuNzUgMTAuNSA1LjI1IDEwLjVDNS43NSAxMC41IDYuMjUgMTAuNSA2Ljc1IDEwLjVDNy4yNSAxMC41IDcuNzUgMTAuNSA4LjI1IDEwLjVDOC43NSAxMC41IDkuMTI1IDEwLjYyNSA5LjM3NSAxMC44NzVDOS42MjUgMTEuMTI1IDEwIDExLjI1IDEwLjUgMTEuMjVDMTEgMTEuMjUgMTEuMzc1IDExLjM3NSAxMS42MjUgMTEuNjI1QzExLjg3NSAxMS44NzUgMTIuMjUgMTIgMTIuNzUgMTJDMTMuMjUgMTIgMTMuNjI1IDEyLjEyNSAxMy44NzUgMTIuMzc1QzE0LjEyNSAxMi42MjUgMTQuMzc1IDEyLjg3NSAxNC42MjUgMTMuMTI1QzE0Ljg3NSAxMy4zNzUgMTUuMTI1IDEzLjYyNSAxNS4zNzUgMTMuODc1QzE1LjYyNSAxNC4xMjUgMTUuODc1IDE0LjM3NSAxNi4xMjUgMTQuNjI1QzE2LjM3NSAxNC44NzUgMTYuNjI1IDE1LjEyNSAxNi44NzUgMTUuMzc1QzE3LjEyNSAxNS42MjUgMTcuMzc1IDE1Ljg3NSAxNy42MjUgMTYuMTI1QzE3Ljg3NSAxNi4zNzUgMTggMTYuNzUgMTggMTcuMjVDMTggMTcuNzUgMTggMTguMjUgMTggMTguNzVDMTggMTkuMjUgMTggMTkuNzUgMTggMjAuMjVDMTggMjAuNzUgMTggMjEuMjUgMTggMjEuNzVDMTggMjIuMjUgMTguMTI1IDIyLjYyNSAxOC4zNzUgMjIuODc1QzE4LjYyNSAyMy4xMjUgMTguODc1IDIzLjEyNSAxOS4xMjUgMjIuODc1QzE5LjM3NSAyMi42MjUgMTkuNjI1IDIyLjM3NSAxOS44NzUgMjIuMTI1QzIwLjEyNSAyMS44NzUgMjAuMzc1IDIxLjYyNSAyMC42MjUgMjEuMzc1QzIwLjg3NSAyMS4xMjUgMjEuMTI1IDIwLjg3NSAyMS4zNzUgMjAuNjI1QzIxLjYyNSAyMC4zNzUgMjEuODc1IDIwLjEyNSAyMi4xMjUgMTkuODc1QzIyLjM3NSAxOS42MjUgMjIuMzc1IDE5LjM3NSAyMi4xMjUgMTkuMTI1QzIxLjg3NSAxOC44NzUgMjEuNjI1IDE4LjYyNSAyMS4zNzUgMTguMzc1QzIxLjEyNSAxOC4xMjUgMjEgMTcuNzUgMjEgMTcuMjVDMjEgMTYuNzUgMjEgMTYuMjUgMjEgMTUuNzVDMjEgMTUuMjUgMjEgMTQuNzUgMjEgMTQuMjVDMjEgMTMuNzUgMjEgMTMuMjUgMjEgMTIuNzVDMjEgMTIuMjUgMjEuMTI1IDExLjg3NSAyMS4zNzUgMTEuNjI1QzIxLjYyNSAxMS4zNzUgMjEuODc1IDExLjEyNSAyMi4xMjUgMTAuODc1QzIyLjM3NSAxMC42MjUgMjIuNSAxMC4yNSAyMi41IDkuNzVDMjIuNSA5LjI1IDIyLjYyNSA4Ljg3NSAyMi44NzUgOC42MjVDMjMuMTI1IDguMzc1IDIzLjM3NSA4LjEyNSAyMy42MjUgNy44NzVDMjMuODc1IDcuNjI1IDI0LjEyNSA3LjM3NSAyNC4zNzUgNy4xMjVDMjQuNjI1IDYuODc1IDI1IDYuNzUgMjUuNSA2Ljc1QzI2IDYuNzUgMjYuMzc1IDYuNjI1IDI2LjYyNSA2LjM3NUMyNi44NzUgNi4xMjUgMjcuMTI1IDUuODc1IDI3LjM3NSA1LjYyNUMyNy42MjUgNS4zNzUgMjggNS4yNSAyOC41IDUuMjVDMjkgNS4yNSAyOS4zNzUgNS4xMjUgMjkuNjI1IDQuODc1Wk0zMy4zNzUgOC42MjVDMzMuMTI1IDguMzc1IDMyLjg3NSA4LjM3NSAzMi42MjUgOC42MjVDMzIuMzc1IDguODc1IDMyLjEyNSA5LjEyNSAzMS44NzUgOS4zNzVDMzEuNjI1IDkuNjI1IDMxLjc1IDkuNzUgMzIuMjUgOS43NUMzMi43NSA5Ljc1IDMzLjEyNSA5LjYyNSAzMy4zNzUgOS4zNzVDMzMuNjI1IDkuMTI1IDMzLjYyNSA4Ljg3NSAzMy4zNzUgOC42MjVaTTMwLjc1IDEwLjVDMzAuMjUgMTAuNSAyOS44NzUgMTAuNjI1IDI5LjYyNSAxMC44NzVDMjkuMzc1IDExLjEyNSAyOS4xMjUgMTEuMzc1IDI4Ljg3NSAxMS42MjVDMjguNjI1IDExLjg3NSAyOC4zNzUgMTIuMTI1IDI4LjEyNSAxMi4zNzVDMjcuODc1IDEyLjYyNSAyNy42MjUgMTIuODc1IDI3LjM3NSAxMy4xMjVDMjcuMTI1IDEzLjM3NSAyNi44NzUgMTMuNjI1IDI2LjYyNSAxMy44NzVDMjYuMzc1IDE0LjEyNSAyNi4zNzUgMTQuMzc1IDI2LjYyNSAxNC42MjVDMjYuODc1IDE0Ljg3NSAyNy4xMjUgMTQuODc1IDI3LjM3NSAxNC42MjVDMjcuNjI1IDE0LjM3NSAyNy44NzUgMTQuMTI1IDI4LjEyNSAxMy44NzVDMjguMzc1IDEzLjYyNSAyOC42MjUgMTMuMzc1IDI4Ljg3NSAxMy4xMjVDMjkuMTI1IDEyLjg3NSAyOS4zNzUgMTIuNjI1IDI5LjYyNSAxMi4zNzVDMjkuODc1IDEyLjEyNSAzMC4xMjUgMTEuODc1IDMwLjM3NSAxMS42MjVDMzAuNjI1IDExLjM3NSAzMC44NzUgMTEuMTI1IDMxLjEyNSAxMC44NzVDMzEuMzc1IDEwLjYyNSAzMS4yNSAxMC41IDMwLjc1IDEwLjVaTTkuNzUgMTYuNUM3LjI1IDE0IDUuODc1IDEyLjg3NSA1LjYyNSAxMy4xMjVDNS4zNzUgMTMuMzc1IDUuMzc1IDEzLjYyNSA1LjYyNSAxMy44NzVDNS44NzUgMTQuMTI1IDYuMTI1IDE0LjM3NSA2LjM3NSAxNC42MjVDNi42MjUgMTQuODc1IDYuODc1IDE1LjEyNSA3LjEyNSAxNS4zNzVDNy4zNzUgMTUuNjI1IDcuNjI1IDE1Ljg3NSA3Ljg3NSAxNi4xMjVDOC4xMjUgMTYuMzc1IDguMzc1IDE2LjYyNSA4LjYyNSAxNi44NzVDOC44NzUgMTcuMTI1IDkuMTI1IDE3LjM3NSA5LjM3NSAxNy42MjVDOS42MjUgMTcuODc1IDkuODc1IDE4LjEyNSAxMC4xMjUgMTguMzc1QzEwLjM3NSAxOC42MjUgMTAuNjI1IDE4Ljg3NSAxMC44NzUgMTkuMTI1QzExLjEyNSAxOS4zNzUgMTEuMzc1IDE5LjYyNSAxMS42MjUgMTkuODc1QzExLjg3NSAyMC4xMjUgMTIuMTI1IDIwLjM3NSAxMi4zNzUgMjAuNjI1QzEyLjYyNSAyMC44NzUgMTIuODc1IDIxLjEyNSAxMy4xMjUgMjEuMzc1QzEzLjM3NSAyMS42MjUgMTMuNjI1IDIxLjg3NSAxMy44NzUgMjIuMTI1QzE0LjEyNSAyMi4zNzUgMTQuMzc1IDIyLjYyNSAxNC42MjUgMjIuODc1QzE0Ljg3NSAyMy4xMjUgMTUuMTI1IDIzLjM3NSAxNS4zNzUgMjMuNjI1QzE1LjYyNSAyMy44NzUgMTUuNzUgMjMuNzUgMTUuNzUgMjMuMjVDMTUuNzUgMjIuNzUgMTUuNjI1IDIyLjM3NSAxNS4zNzUgMjIuMTI1QzE1LjEyNSAyMS44NzUgMTQuODc1IDIxLjYyNSAxNC42MjUgMjEuMzc1QzE0LjM3NSAyMS4xMjUgMTQuMTI1IDIwLjg3NSAxMy44NzUgMjAuNjI1QzEzLjYyNSAyMC4zNzUgMTIuMjUgMTkgOS43NSAxNi41Wk0yNS44NzUgMTUuMzc1QzI1LjYyNSAxNS4xMjUgMjUuMzc1IDE1LjEyNSAyNS4xMjUgMTUuMzc1QzI0Ljg3NSAxNS42MjUgMjQuNzUgMTYgMjQuNzUgMTYuNUMyNC43NSAxNyAyNC44NzUgMTcuMTI1IDI1LjEyNSAxNi44NzVDMjUuMzc1IDE2LjYyNSAyNS42MjUgMTYuMzc1IDI1Ljg3NSAxNi4xMjVDMjYuMTI1IDE1Ljg3NSAyNi4xMjUgMTUuNjI1IDI1Ljg3NSAxNS4zNzVaTTMzLjM3NSAyMS4zNzVDMzMuNjI1IDIxLjEyNSAzNCAyMSAzNC41IDIxQzM1IDIxIDM1LjUgMjEgMzYgMjFDMzYuNSAyMSAzNi44NzUgMjEuMTI1IDM3LjEyNSAyMS4zNzVDMzcuMzc1IDIxLjYyNSAzNy43NSAyMS43NSAzOC4yNSAyMS43NUMzOC43NSAyMS43NSAzOS4xMjUgMjEuODc1IDM5LjM3NSAyMi4xMjVDMzkuNjI1IDIyLjM3NSAzOS44NzUgMjIuNjI1IDQwLjEyNSAyMi44NzVDNDAuMzc1IDIzLjEyNSA0MC42MjUgMjMuMzc1IDQwLjg3NSAyMy42MjVDNDEuMTI1IDIzLjg3NSA0MS4yNSAyNC4yNSA0MS4yNSAyNC43NUM0MS4yNSAyNS4yNSA0MS4yNSAyNS43NSA0MS4yNSAyNi4yNUM0MS4yNSAyNi43NSA0MS4yNSAyNy4yNSA0MS4yNSAyNy43NUM0MS4yNSAyOC4yNSA0MS4xMjUgMjguNjI1IDQwLjg3NSAyOC44NzVDNDAuNjI1IDI5LjEyNSA0MC4zNzUgMjkuMzc1IDQwLjEyNSAyOS42MjVDMzkuODc1IDI5Ljg3NSAzOS42MjUgMzAuMTI1IDM5LjM3NSAzMC4zNzVDMzkuMTI1IDMwLjYyNSAzOC44NzUgMzAuODc1IDM4LjYyNSAzMS4xMjVDMzguMzc1IDMxLjM3NSAzOC4xMjUgMzEuNjI1IDM3Ljg3NSAzMS44NzVDMzcuNjI1IDMyLjEyNSAzNy4zNzUgMzIuMzc1IDM3LjEyNSAzMi42MjVDMzYuODc1IDMyLjg3NSAzNi41IDMzIDM2IDMzQzM1LjUgMzMgMzUuMTI1IDMzLjEyNSAzNC44NzUgMzMuMzc1QzM0LjYyNSAzMy42MjUgMzQuMzc1IDMzLjYyNSAzNC4xMjUgMzMuMzc1QzMzLjg3NSAzMy4xMjUgMzMuNSAzMyAzMyAzM0MzMi41IDMzIDMyLjEyNSAzMi44NzUgMzEuODc1IDMyLjYyNUMzMS42MjUgMzIuMzc1IDMxLjI1IDMyLjI1IDMwLjc1IDMyLjI1QzMwLjI1IDMyLjI1IDI5Ljg3NSAzMi4xMjUgMjkuNjI1IDMxLjg3NUMyOS4zNzUgMzEuNjI1IDI5LjEyNSAzMS4zNzUgMjguODc1IDMxLjEyNUMyOC42MjUgMzAuODc1IDI4LjUgMzAuNSAyOC41IDMwQzI4LjUgMjkuNSAyOC4zNzUgMjkuMTI1IDI4LjEyNSAyOC44NzVDMjcuODc1IDI4LjYyNSAyNy43NSAyOC4yNSAyNy43NSAyNy43NUMyNy43NSAyNy4yNSAyNy44NzUgMjYuODc1IDI4LjEyNSAyNi42MjVDMjguMzc1IDI2LjM3NSAyOC41IDI2IDI4LjUgMjUuNUMyOC41IDI1IDI4LjYyNSAyNC42MjUgMjguODc1IDI0LjM3NUMyOS4xMjUgMjQuMTI1IDI5LjM3NSAyMy44NzUgMjkuNjI1IDIzLjYyNUMyOS44NzUgMjMuMzc1IDMwLjEyNSAyMy4xMjUgMzAuMzc1IDIyLjg3NUMzMC42MjUgMjIuNjI1IDMwLjg3NSAyMi4zNzUgMzEuMTI1IDIyLjEyNUMzMS4zNzUgMjEuODc1IDMxLjc1IDIxLjc1IDMyLjI1IDIxLjc1QzMyLjc1IDIxLjc1IDMzLjEyNSAyMS42MjUgMzMuMzc1IDIxLjM3NVpNMzUuNjI1IDI1LjEyNUMzNS4zNzUgMjQuODc1IDM1LjEyNSAyNC44NzUgMzQuODc1IDI1LjEyNUMzNC42MjUgMjUuMzc1IDM0LjM3NSAyNS42MjUgMzQuMTI1IDI1Ljg3NUMzMy44NzUgMjYuMTI1IDM0IDI2LjI1IDM0LjUgMjYuMjVDMzUgMjYuMjUgMzUuMzc1IDI2LjEyNSAzNS42MjUgMjUuODc1QzM1Ljg3NSAyNS42MjUgMzUuODc1IDI1LjM3NSAzNS42MjUgMjUuMTI1Wk0yMC42MjUgMzAuMzc1QzIwLjg3NSAzMC4xMjUgMjEuMjUgMzAgMjEuNzUgMzBDMjIuMjUgMzAgMjIuNzUgMzAgMjMuMjUgMzBDMjMuNzUgMzAgMjQuMjUgMzAgMjQuNzUgMzBDMjUuMjUgMzAgMjUuNzUgMzAgMjYuMjUgMzBDMjYuNzUgMzAgMjcuMTI1IDMwLjEyNSAyNy4zNzUgMzAuMzc1QzI3LjYyNSAzMC42MjUgMjcuODc1IDMwLjg3NSAyOC4xMjUgMzEuMTI1QzI4LjM3NSAzMS4zNzUgMjguNjI1IDMxLjYyNSAyOC44NzUgMzEuODc1QzI5LjEyNSAzMi4xMjUgMjkuMzc1IDMyLjM3NSAyOS42MjUgMzIuNjI1QzI5Ljg3NSAzMi44NzUgMzAuMTI1IDMzLjEyNSAzMC4zNzUgMzMuMzc1QzMwLjYyNSAzMy42MjUgMzAuNzUgMzQgMzAuNzUgMzQuNUMzMC43NSAzNSAzMC44NzUgMzUuMzc1IDMxLjEyNSAzNS42MjVDMzEuMzc1IDM1Ljg3NSAzMS41IDM2LjI1IDMxLjUgMzYuNzVDMzEuNSAzNy4yNSAzMS4zNzUgMzcuNjI1IDMxLjEyNSAzNy44NzVDMzAuODc1IDM4LjEyNSAzMC43NSAzOC41IDMwLjc1IDM5QzMwLjc1IDM5LjUgMzAuNjI1IDM5Ljg3NSAzMC4zNzUgNDAuMTI1QzMwLjEyNSA0MC4zNzUgMjkuODc1IDQwLjYyNSAyOS42MjUgNDAuODc1QzI5LjM3NSA0MS4xMjUgMjkgNDEuMjUgMjguNSA0MS4yNUMyOCA0MS4yNSAyNy42MjUgNDEuMzc1IDI3LjM3NSA0MS42MjVDMjcuMTI1IDQxLjg3NSAyNi43NSA0MiAyNi4yNSA0MkMyNS43NSA0MiAyNS4yNSA0MiAyNC43NSA0MkMyNC4yNSA0MiAyMy43NSA0MiAyMy4yNSA0MkMyMi43NSA0MiAyMi4zNzUgNDEuODc1IDIyLjEyNSA0MS42MjVDMjEuODc1IDQxLjM3NSAyMS42MjUgNDEuMTI1IDIxLjM3NSA0MC44NzVDMjEuMTI1IDQwLjYyNSAyMC44NzUgNDAuMzc1IDIwLjYyNSA0MC4xMjVDMjAuMzc1IDM5Ljg3NSAyMC4xMjUgMzkuNjI1IDE5Ljg3NSAzOS4zNzVDMTkuNjI1IDM5LjEyNSAxOS4zNzUgMzguODc1IDE5LjEyNSAzOC42MjVDMTguODc1IDM4LjM3NSAxOC42MjUgMzguMTI1IDE4LjM3NSAzNy44NzVDMTguMTI1IDM3LjYyNSAxOCAzNy4yNSAxOCAzNi43NUMxOCAzNi4yNSAxOCAzNS43NSAxOCAzNS4yNUMxOCAzNC43NSAxOCAzNC4yNSAxOCAzMy43NUMxOCAzMy4yNSAxOC4xMjUgMzIuODc1IDE4LjM3NSAzMi42MjVDMTguNjI1IDMyLjM3NSAxOC44NzUgMzIuMTI1IDE5LjEyNSAzMS44NzVDMTkuMzc1IDMxLjYyNSAxOS42MjUgMzEuMzc1IDE5Ljg3NSAzMS4xMjVDMjAuMTI1IDMwLjg3NSAyMC4zNzUgMzAuNjI1IDIwLjYyNSAzMC4zNzVaTTI1LjEyNSAzNC4xMjVDMjMuMzc1IDMyLjg3NSAyMi4zNzUgMzIuMzc1IDIyLjEyNSAzMi42MjVDMjEuODc1IDMyLjg3NSAyMiAzMyAyMi41IDMzQzIzIDMzIDIzLjM3NSAzMy4xMjUgMjMuNjI1IDMzLjM3NUMyMy44NzUgMzMuNjI1IDI0LjEyNSAzMy44NzUgMjQuMzc1IDM0LjEyNUMyNC42MjUgMzQuMzc1IDI0Ljg3NSAzNC42MjUgMjUuMTI1IDM0Ljg3NUMyNS4zNzUgMzUuMTI1IDI1LjYyNSAzNS4zNzUgMjUuODc1IDM1LjYyNUMyNi4xMjUgMzUuODc1IDI2LjM3NSAzNi4xMjUgMjYuNjI1IDM2LjM3NUMyNi44NzUgMzYuNjI1IDI3LjEyNSAzNi42MjUgMjcuMzc1IDM2LjM3NUMyNy42MjUgMzYuMTI1IDI2Ljg3NSAzNS4zNzUgMjUuMTI1IDM0LjEyNVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMjQyMTFCIi8+CjwvZz4KPC9zdmc+Cg==","data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjUxLjc1IiBoZWlnaHQ9IjQzLjUiIHZpZXdCb3g9IjAgMCA1MS43NSA0My41IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBpZD0iJiMyMjk7JiMxNTU7JiMxOTA7JiMyMzA7JiMxNjA7JiMxMzU7ICYjMTk0OyYjMTgzOyAmIzIyOTsmIzE0NjsmIzE1MDsmIzIyOTsmIzE0OTsmIzE2MTsmIzIzMzsmIzE2NjsmIzEzNDsiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNMjIuODc3IDMuMzc1QzIzLjEyNyAzLjEyNSAyMy41MDIgMyAyNC4wMDIgM0MyNC41MDIgMyAyNC42MjcgMy4xMjUgMjQuMzc3IDMuMzc1QzI0LjEyNyAzLjYyNSAyMy44NzcgMy44NzUgMjMuNjI3IDQuMTI1QzIzLjM3NyA0LjM3NSAyMy4yNTIgNC43NSAyMy4yNTIgNS4yNUMyMy4yNTIgNS43NSAyMy4zNzcgNi4xMjUgMjMuNjI3IDYuMzc1QzIzLjg3NyA2LjYyNSAyNC4xMjcgNi44NzUgMjQuMzc3IDcuMTI1QzI0LjYyNyA3LjM3NSAyNC44NzcgNy42MjUgMjUuMTI3IDcuODc1QzI1LjM3NyA4LjEyNSAyNS41MDIgOC41IDI1LjUwMiA5QzI1LjUwMiA5LjUgMjUuNTAyIDEwIDI1LjUwMiAxMC41QzI1LjUwMiAxMSAyNS4zNzcgMTEuMzc1IDI1LjEyNyAxMS42MjVDMjQuODc3IDExLjg3NSAyNC42MjcgMTIuMTI1IDI0LjM3NyAxMi4zNzVDMjQuMTI3IDEyLjYyNSAyMy44NzcgMTIuODc1IDIzLjYyNyAxMy4xMjVDMjMuMzc3IDEzLjM3NSAyMy4xMjcgMTMuMzc1IDIyLjg3NyAxMy4xMjVDMjIuNjI3IDEyLjg3NSAyMi42MjcgMTIuNjI1IDIyLjg3NyAxMi4zNzVDMjMuMTI3IDEyLjEyNSAyMy4zNzcgMTEuODc1IDIzLjYyNyAxMS42MjVDMjMuODc3IDExLjM3NSAyNC4wMDIgMTEgMjQuMDAyIDEwLjVDMjQuMDAyIDEwIDIzLjg3NyA5LjYyNSAyMy42MjcgOS4zNzVDMjMuMzc3IDkuMTI1IDIzLjEyNyA4Ljg3NSAyMi44NzcgOC42MjVDMjIuNjI3IDguMzc1IDIyLjM3NyA4LjEyNSAyMi4xMjcgNy44NzVDMjEuODc3IDcuNjI1IDIxLjc1MiA3LjI1IDIxLjc1MiA2Ljc1QzIxLjc1MiA2LjI1IDIxLjc1MiA1Ljc1IDIxLjc1MiA1LjI1QzIxLjc1MiA0Ljc1IDIxLjg3NyA0LjM3NSAyMi4xMjcgNC4xMjVDMjIuMzc3IDMuODc1IDIyLjYyNyAzLjYyNSAyMi44NzcgMy4zNzVaTTI5LjYyNyA0LjEyNUMyOS44NzcgMy44NzUgMzAuMTI3IDMuODc1IDMwLjM3NyA0LjEyNUMzMC42MjcgNC4zNzUgMzAuNzUyIDQuNzUgMzAuNzUyIDUuMjVDMzAuNzUyIDUuNzUgMzAuODc3IDYuMTI1IDMxLjEyNyA2LjM3NUMzMS4zNzcgNi42MjUgMzEuNTAyIDcgMzEuNTAyIDcuNUMzMS41MDIgOCAzMS42MjcgOC4zNzUgMzEuODc3IDguNjI1QzMyLjEyNyA4Ljg3NSAzMi4yNTIgOS4yNSAzMi4yNTIgOS43NUMzMi4yNTIgMTAuMjUgMzIuMjUyIDEwLjc1IDMyLjI1MiAxMS4yNUMzMi4yNTIgMTEuNzUgMzIuMTI3IDEyLjEyNSAzMS44NzcgMTIuMzc1QzMxLjYyNyAxMi42MjUgMzEuMzc3IDEyLjg3NSAzMS4xMjcgMTMuMTI1QzMwLjg3NyAxMy4zNzUgMzAuNjI3IDEzLjYyNSAzMC4zNzcgMTMuODc1QzMwLjEyNyAxNC4xMjUgMzAuMDAyIDE0IDMwLjAwMiAxMy41QzMwLjAwMiAxMyAzMC4xMjcgMTIuNjI1IDMwLjM3NyAxMi4zNzVDMzAuNjI3IDEyLjEyNSAzMC43NTIgMTEuNzUgMzAuNzUyIDExLjI1QzMwLjc1MiAxMC43NSAzMC44NzcgMTAuMzc1IDMxLjEyNyAxMC4xMjVDMzEuMzc3IDkuODc1IDMxLjM3NyA5LjYyNSAzMS4xMjcgOS4zNzVDMzAuODc3IDkuMTI1IDMwLjYyNyA4Ljg3NSAzMC4zNzcgOC42MjVDMzAuMTI3IDguMzc1IDI5Ljg3NyA4LjEyNSAyOS42MjcgNy44NzVDMjkuMzc3IDcuNjI1IDI5LjI1MiA3LjI1IDI5LjI1MiA2Ljc1QzI5LjI1MiA2LjI1IDI5LjI1MiA1Ljc1IDI5LjI1MiA1LjI1QzI5LjI1MiA0Ljc1IDI5LjM3NyA0LjM3NSAyOS42MjcgNC4xMjVaTTI1LjEyNyAyMi4xMjVDMTUuMzc3IDE4LjM3NSAxMC43NTIgMTYuNSAxMS4yNTIgMTYuNUMxMS43NTIgMTYuNSAxMi4yNTIgMTYuNSAxMi43NTIgMTYuNUMxMy4yNTIgMTYuNSAxMy43NTIgMTYuNSAxNC4yNTIgMTYuNUMxNC43NTIgMTYuNSAxNS4yNTIgMTYuNSAxNS43NTIgMTYuNUMxNi4yNTIgMTYuNSAxNi43NTIgMTYuNSAxNy4yNTIgMTYuNUMxNy43NTIgMTYuNSAxOC4yNTIgMTYuNSAxOC43NTIgMTYuNUMxOS4yNTIgMTYuNSAxOS43NTIgMTYuNSAyMC4yNTIgMTYuNUMyMC43NTIgMTYuNSAyMS4yNTIgMTYuNSAyMS43NTIgMTYuNUMyMi4yNTIgMTYuNSAyMi43NTIgMTYuNSAyMy4yNTIgMTYuNUMyMy43NTIgMTYuNSAyNC4yNTIgMTYuNSAyNC43NTIgMTYuNUMyNS4yNTIgMTYuNSAyNS43NTIgMTYuNSAyNi4yNTIgMTYuNUMyNi43NTIgMTYuNSAyNy4yNTIgMTYuNSAyNy43NTIgMTYuNUMyOC4yNTIgMTYuNSAyOC43NTIgMTYuNSAyOS4yNTIgMTYuNUMyOS43NTIgMTYuNSAzMC4yNTIgMTYuNSAzMC43NTIgMTYuNUMzMS4yNTIgMTYuNSAzMS43NTIgMTYuNSAzMi4yNTIgMTYuNUMzMi43NTIgMTYuNSAzMy4yNTIgMTYuNSAzMy43NTIgMTYuNUMzNC4yNTIgMTYuNSAzNC43NTIgMTYuNSAzNS4yNTIgMTYuNUMzNS43NTIgMTYuNSAzNi4yNTIgMTYuNSAzNi43NTIgMTYuNUMzNy4yNTIgMTYuNSAzNy43NTIgMTYuNSAzOC4yNTIgMTYuNUMzOC43NTIgMTYuNSAzOS4yNTIgMTYuNSAzOS43NTIgMTYuNUM0MC4yNTIgMTYuNSA0MC42MjcgMTYuNjI1IDQwLjg3NyAxNi44NzVDNDEuMTI3IDE3LjEyNSA0MS4yNTIgMTcuNSA0MS4yNTIgMThDNDEuMjUyIDE4LjUgNDEuNTAyIDE4Ljc1IDQyLjAwMiAxOC43NUM0Mi41MDIgMTguNzUgNDMuMDAyIDE4Ljc1IDQzLjUwMiAxOC43NUM0NC4wMDIgMTguNzUgNDQuNTAyIDE4Ljc1IDQ1LjAwMiAxOC43NUM0NS41MDIgMTguNzUgNDYuMDAyIDE4Ljc1IDQ2LjUwMiAxOC43NUM0Ny4wMDIgMTguNzUgNDcuMzc3IDE4Ljg3NSA0Ny42MjcgMTkuMTI1QzQ3Ljg3NyAxOS4zNzUgNDguMTI3IDE5LjYyNSA0OC4zNzcgMTkuODc1QzQ4LjYyNyAyMC4xMjUgNDguODc3IDIwLjM3NSA0OS4xMjcgMjAuNjI1QzQ5LjM3NyAyMC44NzUgNDkuNTAyIDIxLjI1IDQ5LjUwMiAyMS43NUM0OS41MDIgMjIuMjUgNDkuNTAyIDIyLjc1IDQ5LjUwMiAyMy4yNUM0OS41MDIgMjMuNzUgNDkuMzc3IDI0LjEyNSA0OS4xMjcgMjQuMzc1QzQ4Ljg3NyAyNC42MjUgNDguNzUyIDI1IDQ4Ljc1MiAyNS41QzQ4Ljc1MiAyNiA0OC42MjcgMjYuMzc1IDQ4LjM3NyAyNi42MjVDNDguMTI3IDI2Ljg3NSA0Ny44NzcgMjcuMTI1IDQ3LjYyNyAyNy4zNzVDNDcuMzc3IDI3LjYyNSA0Ny4xMjcgMjcuODc1IDQ2Ljg3NyAyOC4xMjVDNDYuNjI3IDI4LjM3NSA0Ni4yNTIgMjguNSA0NS43NTIgMjguNUM0NS4yNTIgMjguNSA0NC44NzcgMjguNjI1IDQ0LjYyNyAyOC44NzVDNDQuMzc3IDI5LjEyNSA0NC4xMjcgMjkuMzc1IDQzLjg3NyAyOS42MjVDNDMuNjI3IDI5Ljg3NSA0My4yNTIgMzAgNDIuNzUyIDMwQzQyLjI1MiAzMCA0MS44NzcgMzAuMTI1IDQxLjYyNyAzMC4zNzVDNDEuMzc3IDMwLjYyNSA0MS4wMDIgMzAuNzUgNDAuNTAyIDMwLjc1QzQwLjAwMiAzMC43NSAzOS43NTIgMzAuNSAzOS43NTIgMzBDMzkuNzUyIDI5LjUgNDAuMDAyIDI5LjI1IDQwLjUwMiAyOS4yNUM0MS4wMDIgMjkuMjUgNDEuMzc3IDI5LjEyNSA0MS42MjcgMjguODc1QzQxLjg3NyAyOC42MjUgNDIuMTI3IDI4LjM3NSA0Mi4zNzcgMjguMTI1QzQyLjYyNyAyNy44NzUgNDMuMDAyIDI3Ljc1IDQzLjUwMiAyNy43NUM0NC4wMDIgMjcuNzUgNDQuMzc3IDI3LjYyNSA0NC42MjcgMjcuMzc1QzQ0Ljg3NyAyNy4xMjUgNDUuMTI3IDI2Ljg3NSA0NS4zNzcgMjYuNjI1QzQ1LjYyNyAyNi4zNzUgNDUuODc3IDI2LjEyNSA0Ni4xMjcgMjUuODc1QzQ2LjM3NyAyNS42MjUgNDYuNTAyIDI1LjI1IDQ2LjUwMiAyNC43NUM0Ni41MDIgMjQuMjUgNDYuNTAyIDIzLjc1IDQ2LjUwMiAyMy4yNUM0Ni41MDIgMjIuNzUgNDYuMzc3IDIyLjM3NSA0Ni4xMjcgMjIuMTI1QzQ1Ljg3NyAyMS44NzUgNDUuNjI3IDIxLjYyNSA0NS4zNzcgMjEuMzc1QzQ1LjEyNyAyMS4xMjUgNDQuODc3IDIwLjg3NSA0NC42MjcgMjAuNjI1QzQ0LjM3NyAyMC4zNzUgNDQuMDAyIDIwLjI1IDQzLjUwMiAyMC4yNUM0My4wMDIgMjAuMjUgNDIuNjI3IDIwLjM3NSA0Mi4zNzcgMjAuNjI1QzQyLjEyNyAyMC44NzUgNDEuODc3IDIxLjEyNSA0MS42MjcgMjEuMzc1QzQxLjM3NyAyMS42MjUgNDEuMjUyIDIyIDQxLjI1MiAyMi41QzQxLjI1MiAyMyA0MS4xMjcgMjMuMzc1IDQwLjg3NyAyMy42MjVDNDAuNjI3IDIzLjg3NSA0MC41MDIgMjQuMjUgNDAuNTAyIDI0Ljc1QzQwLjUwMiAyNS4yNSA0MC41MDIgMjUuNzUgNDAuNTAyIDI2LjI1QzQwLjUwMiAyNi43NSA0MC4zNzcgMjcuMTI1IDQwLjEyNyAyNy4zNzVDMzkuODc3IDI3LjYyNSAzNC44NzcgMjUuODc1IDI1LjEyNyAyMi4xMjVaTTEzLjUwMiAxOEMxMy4wMDIgMTggMTIuNjI3IDE4LjEyNSAxMi4zNzcgMTguMzc1QzEyLjEyNyAxOC42MjUgMTIuMTI3IDE4Ljg3NSAxMi4zNzcgMTkuMTI1QzEyLjYyNyAxOS4zNzUgMTMuMDAyIDE5LjUgMTMuNTAyIDE5LjVDMTQuMDAyIDE5LjUgMTQuNTAyIDE5LjUgMTUuMDAyIDE5LjVDMTUuNTAyIDE5LjUgMTYuMDAyIDE5LjUgMTYuNTAyIDE5LjVDMTcuMDAyIDE5LjUgMTcuNTAyIDE5LjUgMTguMDAyIDE5LjVDMTguNTAyIDE5LjUgMTkuMDAyIDE5LjUgMTkuNTAyIDE5LjVDMjAuMDAyIDE5LjUgMjAuNTAyIDE5LjUgMjEuMDAyIDE5LjVDMjEuNTAyIDE5LjUgMjIuMDAyIDE5LjUgMjIuNTAyIDE5LjVDMjMuMDAyIDE5LjUgMjMuNTAyIDE5LjUgMjQuMDAyIDE5LjVDMjQuNTAyIDE5LjUgMjUuMDAyIDE5LjUgMjUuNTAyIDE5LjVDMjYuMDAyIDE5LjUgMjYuNTAyIDE5LjUgMjcuMDAyIDE5LjVDMjcuNTAyIDE5LjUgMjguMDAyIDE5LjUgMjguNTAyIDE5LjVDMjkuMDAyIDE5LjUgMjkuNTAyIDE5LjUgMzAuMDAyIDE5LjVDMzAuNTAyIDE5LjUgMzEuMDAyIDE5LjUgMzEuNTAyIDE5LjVDMzIuMDAyIDE5LjUgMzIuNTAyIDE5LjUgMzMuMDAyIDE5LjVDMzMuNTAyIDE5LjUgMzQuMDAyIDE5LjUgMzQuNTAyIDE5LjVDMzUuMDAyIDE5LjUgMzUuNTAyIDE5LjUgMzYuMDAyIDE5LjVDMzYuNTAyIDE5LjUgMzcuMDAyIDE5LjUgMzcuNTAyIDE5LjVDMzguMDAyIDE5LjUgMzguMzc3IDE5LjM3NSAzOC42MjcgMTkuMTI1QzM4Ljg3NyAxOC44NzUgMzguODc3IDE4LjYyNSAzOC42MjcgMTguMzc1QzM4LjM3NyAxOC4xMjUgMzguMDAyIDE4IDM3LjUwMiAxOEMzNy4wMDIgMTggMzYuNTAyIDE4IDM2LjAwMiAxOEMzNS41MDIgMTggMzUuMDAyIDE4IDM0LjUwMiAxOEMzNC4wMDIgMTggMzMuNTAyIDE4IDMzLjAwMiAxOEMzMi41MDIgMTggMzIuMDAyIDE4IDMxLjUwMiAxOEMzMS4wMDIgMTggMzAuNTAyIDE4IDMwLjAwMiAxOEMyOS41MDIgMTggMjkuMDAyIDE4IDI4LjUwMiAxOEMyOC4wMDIgMTggMjcuNTAyIDE4IDI3LjAwMiAxOEMyNi41MDIgMTggMjYuMDAyIDE4IDI1LjUwMiAxOEMyNS4wMDIgMTggMjQuNTAyIDE4IDI0LjAwMiAxOEMyMy41MDIgMTggMjMuMDAyIDE4IDIyLjUwMiAxOEMyMi4wMDIgMTggMjEuNTAyIDE4IDIxLjAwMiAxOEMyMC41MDIgMTggMjAuMDAyIDE4IDE5LjUwMiAxOEMxOS4wMDIgMTggMTguNTAyIDE4IDE4LjAwMiAxOEMxNy41MDIgMTggMTcuMDAyIDE4IDE2LjUwMiAxOEMxNi4wMDIgMTggMTUuNTAyIDE4IDE1LjAwMiAxOEMxNC41MDIgMTggMTQuMDAyIDE4IDEzLjUwMiAxOFpNMjYuMjUyIDMwQzM0Ljc1MiAyOS41IDM4Ljg3NyAyOS4zNzUgMzguNjI3IDI5LjYyNUMzOC4zNzcgMjkuODc1IDM4LjI1MiAzMC4yNSAzOC4yNTIgMzAuNzVDMzguMjUyIDMxLjI1IDM4LjEyNyAzMS42MjUgMzcuODc3IDMxLjg3NUMzNy42MjcgMzIuMTI1IDM3LjM3NyAzMi4zNzUgMzcuMTI3IDMyLjYyNUMzNi44NzcgMzIuODc1IDM2LjYyNyAzMy4xMjUgMzYuMzc3IDMzLjM3NUMzNi4xMjcgMzMuNjI1IDM1Ljg3NyAzMy44NzUgMzUuNjI3IDM0LjEyNUMzNS4zNzcgMzQuMzc1IDM1LjEyNyAzNC42MjUgMzQuODc3IDM0Ljg3NUMzNC42MjcgMzUuMTI1IDM0LjI1MiAzNS4yNSAzMy43NTIgMzUuMjVDMzMuMjUyIDM1LjI1IDMyLjg3NyAzNS4zNzUgMzIuNjI3IDM1LjYyNUMzMi4zNzcgMzUuODc1IDMyLjAwMiAzNiAzMS41MDIgMzZDMzEuMDAyIDM2IDMwLjUwMiAzNiAzMC4wMDIgMzZDMjkuNTAyIDM2IDI5LjAwMiAzNiAyOC41MDIgMzZDMjguMDAyIDM2IDI3LjUwMiAzNiAyNy4wMDIgMzZDMjYuNTAyIDM2IDI2LjAwMiAzNiAyNS41MDIgMzZDMjUuMDAyIDM2IDI0LjUwMiAzNiAyNC4wMDIgMzZDMjMuNTAyIDM2IDIzLjAwMiAzNiAyMi41MDIgMzZDMjIuMDAyIDM2IDIxLjUwMiAzNiAyMS4wMDIgMzZDMjAuNTAyIDM2IDIwLjEyNyAzNS44NzUgMTkuODc3IDM1LjYyNUMxOS42MjcgMzUuMzc1IDE5LjI1MiAzNS4yNSAxOC43NTIgMzUuMjVDMTguMjUyIDM1LjI1IDE3Ljg3NyAzNS4xMjUgMTcuNjI3IDM0Ljg3NUMxNy4zNzcgMzQuNjI1IDE3LjEyNyAzNC4zNzUgMTYuODc3IDM0LjEyNUMxNi42MjcgMzMuODc1IDE2LjM3NyAzMy42MjUgMTYuMTI3IDMzLjM3NUMxNS44NzcgMzMuMTI1IDE1LjYyNyAzMi44NzUgMTUuMzc3IDMyLjYyNUMxNS4xMjcgMzIuMzc1IDE0Ljg3NyAzMi4xMjUgMTQuNjI3IDMxLjg3NUMxNC4zNzcgMzEuNjI1IDE0LjEyNyAzMS4zNzUgMTMuODc3IDMxLjEyNUMxMy42MjcgMzAuODc1IDE3Ljc1MiAzMC41IDI2LjI1MiAzMFpNNy44NzY5NSAzNy44NzVDNy42MjY5NSAzNy42MjUgNy43NTE5NSAzNy41IDguMjUxOTUgMzcuNUM4Ljc1MTk1IDM3LjUgOS4yNTE5NSAzNy41IDkuNzUxOTUgMzcuNUMxMC4yNTIgMzcuNSAxMC43NTIgMzcuNSAxMS4yNTIgMzcuNUMxMS43NTIgMzcuNSAxMi4yNTIgMzcuNSAxMi43NTIgMzcuNUMxMy4yNTIgMzcuNSAxMy43NTIgMzcuNSAxNC4yNTIgMzcuNUMxNC43NTIgMzcuNSAxNS4yNTIgMzcuNSAxNS43NTIgMzcuNUMxNi4yNTIgMzcuNSAxNi43NTIgMzcuNSAxNy4yNTIgMzcuNUMxNy43NTIgMzcuNSAxOC4yNTIgMzcuNSAxOC43NTIgMzcuNUMxOS4yNTIgMzcuNSAxOS43NTIgMzcuNSAyMC4yNTIgMzcuNUMyMC43NTIgMzcuNSAyMS4yNTIgMzcuNSAyMS43NTIgMzcuNUMyMi4yNTIgMzcuNSAyMi43NTIgMzcuNSAyMy4yNTIgMzcuNUMyMy43NTIgMzcuNSAyNC4yNTIgMzcuNSAyNC43NTIgMzcuNUMyNS4yNTIgMzcuNSAyNS43NTIgMzcuNSAyNi4yNTIgMzcuNUMyNi43NTIgMzcuNSAyNy4yNTIgMzcuNSAyNy43NTIgMzcuNUMyOC4yNTIgMzcuNSAyOC43NTIgMzcuNSAyOS4yNTIgMzcuNUMyOS43NTIgMzcuNSAzMC4yNTIgMzcuNSAzMC43NTIgMzcuNUMzMS4yNTIgMzcuNSAzMS43NTIgMzcuNSAzMi4yNTIgMzcuNUMzMi43NTIgMzcuNSAzMy4yNTIgMzcuNSAzMy43NTIgMzcuNUMzNC4yNTIgMzcuNSAzNC43NTIgMzcuNSAzNS4yNTIgMzcuNUMzNS43NTIgMzcuNSAzNi4yNTIgMzcuNSAzNi43NTIgMzcuNUMzNy4yNTIgMzcuNSAzNy43NTIgMzcuNSAzOC4yNTIgMzcuNUMzOC43NTIgMzcuNSAzOS4yNTIgMzcuNSAzOS43NTIgMzcuNUM0MC4yNTIgMzcuNSA0MC43NTIgMzcuNSA0MS4yNTIgMzcuNUM0MS43NTIgMzcuNSA0Mi4yNTIgMzcuNSA0Mi43NTIgMzcuNUM0My4yNTIgMzcuNSA0My43NTIgMzcuNSA0NC4yNTIgMzcuNUM0NC43NTIgMzcuNSA0NS4xMjcgMzcuNjI1IDQ1LjM3NyAzNy44NzVDNDUuNjI3IDM4LjEyNSA0NS42MjcgMzguMzc1IDQ1LjM3NyAzOC42MjVDNDUuMTI3IDM4Ljg3NSA0NC43NTIgMzkgNDQuMjUyIDM5QzQzLjc1MiAzOSA0My4zNzcgMzkuMTI1IDQzLjEyNyAzOS4zNzVDNDIuODc3IDM5LjYyNSA0Mi41MDIgMzkuNzUgNDIuMDAyIDM5Ljc1QzQxLjUwMiAzOS43NSA0MS4xMjcgMzkuODc1IDQwLjg3NyA0MC4xMjVDNDAuNjI3IDQwLjM3NSA0MC4yNTIgNDAuNSAzOS43NTIgNDAuNUMzOS4yNTIgNDAuNSAzOC43NTIgNDAuNSAzOC4yNTIgNDAuNUMzNy43NTIgNDAuNSAzNy4yNTIgNDAuNSAzNi43NTIgNDAuNUMzNi4yNTIgNDAuNSAzNS43NTIgNDAuNSAzNS4yNTIgNDAuNUMzNC43NTIgNDAuNSAzNC4yNTIgNDAuNSAzMy43NTIgNDAuNUMzMy4yNTIgNDAuNSAzMi43NTIgNDAuNSAzMi4yNTIgNDAuNUMzMS43NTIgNDAuNSAzMS4yNTIgNDAuNSAzMC43NTIgNDAuNUMzMC4yNTIgNDAuNSAyOS43NTIgNDAuNSAyOS4yNTIgNDAuNUMyOC43NTIgNDAuNSAyOC4yNTIgNDAuNSAyNy43NTIgNDAuNUMyNy4yNTIgNDAuNSAyNi43NTIgNDAuNSAyNi4yNTIgNDAuNUMyNS43NTIgNDAuNSAyNS4yNTIgNDAuNSAyNC43NTIgNDAuNUMyNC4yNTIgNDAuNSAyMy43NTIgNDAuNSAyMy4yNTIgNDAuNUMyMi43NTIgNDAuNSAyMi4yNTIgNDAuNSAyMS43NTIgNDAuNUMyMS4yNTIgNDAuNSAyMC43NTIgNDAuNSAyMC4yNTIgNDAuNUMxOS43NTIgNDAuNSAxOS4yNTIgNDAuNSAxOC43NTIgNDAuNUMxOC4yNTIgNDAuNSAxNy43NTIgNDAuNSAxNy4yNTIgNDAuNUMxNi43NTIgNDAuNSAxNi4yNTIgNDAuNSAxNS43NTIgNDAuNUMxNS4yNTIgNDAuNSAxNC43NTIgNDAuNSAxNC4yNTIgNDAuNUMxMy43NTIgNDAuNSAxMy4yNTIgNDAuNSAxMi43NTIgNDAuNUMxMi4yNTIgNDAuNSAxMS44NzcgNDAuMzc1IDExLjYyNyA0MC4xMjVDMTEuMzc3IDM5Ljg3NSAxMS4wMDIgMzkuNzUgMTAuNTAyIDM5Ljc1QzEwLjAwMiAzOS43NSA5LjYyNjk1IDM5LjYyNSA5LjM3Njk1IDM5LjM3NUM5LjEyNjk1IDM5LjEyNSA4Ljg3Njk1IDM4Ljg3NSA4LjYyNjk1IDM4LjYyNUM4LjM3Njk1IDM4LjM3NSA4LjEyNjk1IDM4LjEyNSA3Ljg3Njk1IDM3Ljg3NVoiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjMjQyMTFCIi8+CjwvZz4KPC9zdmc+Cg==","data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjU2LjI1IiBoZWlnaHQ9IjM0LjUiIHZpZXdCb3g9IjAgMCA1Ni4yNSAzNC41IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBpZD0iJiMyMjk7JiMxNTU7JiMxOTA7JiMyMzA7JiMxNjA7JiMxMzU7ICYjMTk0OyYjMTgzOyAmIzIzMjsmIzEzNTsmIzE3MDsmIzIzMTsmIzEzMjsmIzE4MjsmIzIzMzsmIzE2MzsmIzE0MjsmIzIyOTsmIzEzMzsmIzEzNzsiPgo8cGF0aCBpZD0iVmVjdG9yIiBkPSJNNDAuODc1IDEuODc1QzQxLjEyNSAxLjYyNSA0MS41IDEuNSA0MiAxLjVDNDIuNSAxLjUgNDIuODc1IDEuNjI1IDQzLjEyNSAxLjg3NUM0My4zNzUgMi4xMjUgNDMuNjI1IDIuMzc1IDQzLjg3NSAyLjYyNUM0NC4xMjUgMi44NzUgNDQuMzc1IDMuMTI1IDQ0LjYyNSAzLjM3NUM0NC44NzUgMy42MjUgNDUgNCA0NSA0LjVDNDUgNSA0NS4xMjUgNS4zNzUgNDUuMzc1IDUuNjI1QzQ1LjYyNSA1Ljg3NSA0NS44NzUgNi4xMjUgNDYuMTI1IDYuMzc1QzQ2LjM3NSA2LjYyNSA0Ni42MjUgNi44NzUgNDYuODc1IDcuMTI1QzQ3LjEyNSA3LjM3NSA0Ny4yNSA3Ljc1IDQ3LjI1IDguMjVDNDcuMjUgOC43NSA0Ny4zNzUgOS4xMjUgNDcuNjI1IDkuMzc1QzQ3Ljg3NSA5LjYyNSA0OC4xMjUgOS44NzUgNDguMzc1IDEwLjEyNUM0OC42MjUgMTAuMzc1IDQ4Ljg3NSAxMC42MjUgNDkuMTI1IDEwLjg3NUM0OS4zNzUgMTEuMTI1IDQ5LjUgMTEuNSA0OS41IDEyQzQ5LjUgMTIuNSA0OS42MjUgMTIuODc1IDQ5Ljg3NSAxMy4xMjVDNTAuMTI1IDEzLjM3NSA1MC4zNzUgMTMuNjI1IDUwLjYyNSAxMy44NzVDNTAuODc1IDE0LjEyNSA1MSAxNC41IDUxIDE1QzUxIDE1LjUgNTEuMTI1IDE1Ljg3NSA1MS4zNzUgMTYuMTI1QzUxLjYyNSAxNi4zNzUgNTEuODc1IDE2LjYyNSA1Mi4xMjUgMTYuODc1QzUyLjM3NSAxNy4xMjUgNTIuNjI1IDE3LjM3NSA1Mi44NzUgMTcuNjI1QzUzLjEyNSAxNy44NzUgNTMuMjUgMTguMjUgNTMuMjUgMTguNzVDNTMuMjUgMTkuMjUgNTMuMzc1IDE5LjYyNSA1My42MjUgMTkuODc1QzUzLjg3NSAyMC4xMjUgNTQuMTI1IDIwLjM3NSA1NC4zNzUgMjAuNjI1QzU0LjYyNSAyMC44NzUgNTQuNzUgMjEuMjUgNTQuNzUgMjEuNzVDNTQuNzUgMjIuMjUgNTQuODc1IDIyLjYyNSA1NS4xMjUgMjIuODc1QzU1LjM3NSAyMy4xMjUgNTUuNjI1IDIzLjM3NSA1NS44NzUgMjMuNjI1QzU2LjEyNSAyMy44NzUgNTYuMjUgMjQuMjUgNTYuMjUgMjQuNzVDNTYuMjUgMjUuMjUgNTYuMjUgMjUuNzUgNTYuMjUgMjYuMjVDNTYuMjUgMjYuNzUgNTYuMjUgMjcuMjUgNTYuMjUgMjcuNzVDNTYuMjUgMjguMjUgNTYuMjUgMjguNzUgNTYuMjUgMjkuMjVDNTYuMjUgMjkuNzUgNTYgMzAgNTUuNSAzMEM1NSAzMCA1NC41IDMwIDU0IDMwQzUzLjUgMzAgNTMgMzAgNTIuNSAzMEM1MiAzMCA1MS43NSAzMC4yNSA1MS43NSAzMC43NUM1MS43NSAzMS4yNSA1MS41IDMxLjUgNTEgMzEuNUM1MC41IDMxLjUgNTAgMzEuNSA0OS41IDMxLjVDNDkgMzEuNSA0OC41IDMxLjUgNDggMzEuNUM0Ny41IDMxLjUgNDcuMTI1IDMxLjM3NSA0Ni44NzUgMzEuMTI1QzQ2LjYyNSAzMC44NzUgNDYuMjUgMzAuNzUgNDUuNzUgMzAuNzVDNDUuMjUgMzAuNzUgNDQuNzUgMzAuNzUgNDQuMjUgMzAuNzVDNDMuNzUgMzAuNzUgNDMuMzc1IDMwLjYyNSA0My4xMjUgMzAuMzc1QzQyLjg3NSAzMC4xMjUgNDIuNSAzMCA0MiAzMEM0MS41IDMwIDQxIDMwIDQwLjUgMzBDNDAgMzAgMzkuNSAzMCAzOSAzMEMzOC41IDMwIDM4LjEyNSAyOS44NzUgMzcuODc1IDI5LjYyNUMzNy42MjUgMjkuMzc1IDM3LjI1IDI5LjI1IDM2Ljc1IDI5LjI1QzM2LjI1IDI5LjI1IDM1Ljc1IDI5LjI1IDM1LjI1IDI5LjI1QzM0Ljc1IDI5LjI1IDM0LjM3NSAyOS4xMjUgMzQuMTI1IDI4Ljg3NUMzMy44NzUgMjguNjI1IDMzLjUgMjguNSAzMyAyOC41QzMyLjUgMjguNSAzMiAyOC41IDMxLjUgMjguNUMzMSAyOC41IDMwLjYyNSAyOC42MjUgMzAuMzc1IDI4Ljg3NUMzMC4xMjUgMjkuMTI1IDI5Ljc1IDI5LjI1IDI5LjI1IDI5LjI1QzI4Ljc1IDI5LjI1IDI4LjI1IDI5LjI1IDI3Ljc1IDI5LjI1QzI3LjI1IDI5LjI1IDI2Ljc1IDI5LjI1IDI2LjI1IDI5LjI1QzI1Ljc1IDI5LjI1IDI1LjM3NSAyOS4zNzUgMjUuMTI1IDI5LjYyNUMyNC44NzUgMjkuODc1IDI0LjUgMzAgMjQgMzBDMjMuNSAzMCAyMyAzMCAyMi41IDMwQzIyIDMwIDIxLjYyNSAzMC4xMjUgMjEuMzc1IDMwLjM3NUMyMS4xMjUgMzAuNjI1IDIwLjc1IDMwLjc1IDIwLjI1IDMwLjc1QzE5Ljc1IDMwLjc1IDE5LjI1IDMwLjc1IDE4Ljc1IDMwLjc1QzE4LjI1IDMwLjc1IDE3Ljg3NSAzMC42MjUgMTcuNjI1IDMwLjM3NUMxNy4zNzUgMzAuMTI1IDE3LjEyNSAyOS44NzUgMTYuODc1IDI5LjYyNUMxNi42MjUgMjkuMzc1IDE2LjI1IDI5LjI1IDE1Ljc1IDI5LjI1QzE1LjI1IDI5LjI1IDE0Ljc1IDI5LjI1IDE0LjI1IDI5LjI1QzEzLjc1IDI5LjI1IDEzLjM3NSAyOS4zNzUgMTMuMTI1IDI5LjYyNUMxMi44NzUgMjkuODc1IDEyLjYyNSAyOS44NzUgMTIuMzc1IDI5LjYyNUMxMi4xMjUgMjkuMzc1IDEyLjEyNSAyOS4xMjUgMTIuMzc1IDI4Ljg3NUMxMi42MjUgMjguNjI1IDEyLjg3NSAyOC4zNzUgMTMuMTI1IDI4LjEyNUMxMy4zNzUgMjcuODc1IDEzLjUgMjcuNSAxMy41IDI3QzEzLjUgMjYuNSAxMy42MjUgMjYuMTI1IDEzLjg3NSAyNS44NzVDMTQuMTI1IDI1LjYyNSAxNC4zNzUgMjUuMzc1IDE0LjYyNSAyNS4xMjVDMTQuODc1IDI0Ljg3NSAxNSAyNC41IDE1IDI0QzE1IDIzLjUgMTUuMTI1IDIzLjEyNSAxNS4zNzUgMjIuODc1QzE1LjYyNSAyMi42MjUgMTUuODc1IDIyLjM3NSAxNi4xMjUgMjIuMTI1QzE2LjM3NSAyMS44NzUgMTYuNSAyMS41IDE2LjUgMjFDMTYuNSAyMC41IDE2LjYyNSAyMC4xMjUgMTYuODc1IDE5Ljg3NUMxNy4xMjUgMTkuNjI1IDE3LjM3NSAxOS4zNzUgMTcuNjI1IDE5LjEyNUMxNy44NzUgMTguODc1IDE4LjEyNSAxOC42MjUgMTguMzc1IDE4LjM3NUMxOC42MjUgMTguMTI1IDE4Ljc1IDE3Ljc1IDE4Ljc1IDE3LjI1QzE4Ljc1IDE2Ljc1IDE4Ljg3NSAxNi4zNzUgMTkuMTI1IDE2LjEyNUMxOS4zNzUgMTUuODc1IDE5LjYyNSAxNS42MjUgMTkuODc1IDE1LjM3NUMyMC4xMjUgMTUuMTI1IDIwLjM3NSAxNC44NzUgMjAuNjI1IDE0LjYyNUMyMC44NzUgMTQuMzc1IDIxLjEyNSAxNC4zNzUgMjEuMzc1IDE0LjYyNUMyMS42MjUgMTQuODc1IDIxLjg3NSAxNS4xMjUgMjIuMTI1IDE1LjM3NUMyMi4zNzUgMTUuNjI1IDIyLjUgMTUuNSAyMi41IDE1QzIyLjUgMTQuNSAyMi42MjUgMTQuMTI1IDIyLjg3NSAxMy44NzVDMjMuMTI1IDEzLjYyNSAyMy4zNzUgMTMuMzc1IDIzLjYyNSAxMy4xMjVDMjMuODc1IDEyLjg3NSAyNCAxMi41IDI0IDEyQzI0IDExLjUgMjQuMTI1IDExLjEyNSAyNC4zNzUgMTAuODc1QzI0LjYyNSAxMC42MjUgMjQuODc1IDEwLjM3NSAyNS4xMjUgMTAuMTI1QzI1LjM3NSA5Ljg3NSAyNS41IDkuNSAyNS41IDlDMjUuNSA4LjUgMjUuNjI1IDguMTI1IDI1Ljg3NSA3Ljg3NUMyNi4xMjUgNy42MjUgMjYuMzc1IDcuMzc1IDI2LjYyNSA3LjEyNUMyNi44NzUgNi44NzUgMjcgNi41IDI3IDZDMjcgNS41IDI3LjEyNSA1LjEyNSAyNy4zNzUgNC44NzVDMjcuNjI1IDQuNjI1IDI3Ljg3NSA0LjM3NSAyOC4xMjUgNC4xMjVDMjguMzc1IDMuODc1IDI4LjYyNSAzLjg3NSAyOC44NzUgNC4xMjVDMjkuMTI1IDQuMzc1IDI5LjM3NSA0LjYyNSAyOS42MjUgNC44NzVDMjkuODc1IDUuMTI1IDMwLjEyNSA1LjM3NSAzMC4zNzUgNS42MjVDMzAuNjI1IDUuODc1IDMwLjc1IDYuMjUgMzAuNzUgNi43NUMzMC43NSA3LjI1IDMwLjg3NSA3LjYyNSAzMS4xMjUgNy44NzVDMzEuMzc1IDguMTI1IDMxLjYyNSA4LjM3NSAzMS44NzUgOC42MjVDMzIuMTI1IDguODc1IDMyLjM3NSA5LjEyNSAzMi42MjUgOS4zNzVDMzIuODc1IDkuNjI1IDMzIDEwIDMzIDEwLjVDMzMgMTEgMzMuMTI1IDExLjM3NSAzMy4zNzUgMTEuNjI1QzMzLjYyNSAxMS44NzUgMzMuODc1IDEyLjEyNSAzNC4xMjUgMTIuMzc1QzM0LjM3NSAxMi42MjUgMzQuNjI1IDEyLjg3NSAzNC44NzUgMTMuMTI1QzM1LjEyNSAxMy4zNzUgMzUuMzc1IDEzLjYyNSAzNS42MjUgMTMuODc1QzM1Ljg3NSAxNC4xMjUgMzYgMTQuNSAzNiAxNUMzNiAxNS41IDM2LjEyNSAxNS44NzUgMzYuMzc1IDE2LjEyNUMzNi42MjUgMTYuMzc1IDM2Ljg3NSAxNi42MjUgMzcuMTI1IDE2Ljg3NUMzNy4zNzUgMTcuMTI1IDM3LjYyNSAxNy4zNzUgMzcuODc1IDE3LjYyNUMzOC4xMjUgMTcuODc1IDM4LjI1IDE4LjI1IDM4LjI1IDE4Ljc1QzM4LjI1IDE5LjI1IDM4LjM3NSAxOS42MjUgMzguNjI1IDE5Ljg3NUMzOC44NzUgMjAuMTI1IDM5LjEyNSAyMC4zNzUgMzkuMzc1IDIwLjYyNUMzOS42MjUgMjAuODc1IDM5Ljg3NSAyMS4xMjUgNDAuMTI1IDIxLjM3NUM0MC4zNzUgMjEuNjI1IDQwLjYyNSAyMS44NzUgNDAuODc1IDIyLjEyNUM0MS4xMjUgMjIuMzc1IDQxLjI1IDIyLjc1IDQxLjI1IDIzLjI1QzQxLjI1IDIzLjc1IDQxLjM3NSAyNC4xMjUgNDEuNjI1IDI0LjM3NUM0MS44NzUgMjQuNjI1IDQyLjEyNSAyNC44NzUgNDIuMzc1IDI1LjEyNUM0Mi42MjUgMjUuMzc1IDQyLjc1IDI1Ljc1IDQyLjc1IDI2LjI1QzQyLjc1IDI2Ljc1IDQyLjg3NSAyNy4xMjUgNDMuMTI1IDI3LjM3NUM0My4zNzUgMjcuNjI1IDQzLjYyNSAyNy44NzUgNDMuODc1IDI4LjEyNUM0NC4xMjUgMjguMzc1IDQ0LjM3NSAyOC4zNzUgNDQuNjI1IDI4LjEyNUM0NC44NzUgMjcuODc1IDQ0Ljg3NSAyNy42MjUgNDQuNjI1IDI3LjM3NUM0NC4zNzUgMjcuMTI1IDQ0LjI1IDI2Ljc1IDQ0LjI1IDI2LjI1QzQ0LjI1IDI1Ljc1IDQ0LjEyNSAyNS4zNzUgNDMuODc1IDI1LjEyNUM0My42MjUgMjQuODc1IDQzLjM3NSAyNC42MjUgNDMuMTI1IDI0LjM3NUM0Mi44NzUgMjQuMTI1IDQyLjYyNSAyMy44NzUgNDIuMzc1IDIzLjYyNUM0Mi4xMjUgMjMuMzc1IDQyIDIzIDQyIDIyLjVDNDIgMjIgNDEuODc1IDIxLjYyNSA0MS42MjUgMjEuMzc1QzQxLjM3NSAyMS4xMjUgNDEuMTI1IDIwLjg3NSA0MC44NzUgMjAuNjI1QzQwLjYyNSAyMC4zNzUgNDAuMzc1IDIwLjEyNSA0MC4xMjUgMTkuODc1QzM5Ljg3NSAxOS42MjUgMzkuNzUgMTkuMjUgMzkuNzUgMTguNzVDMzkuNzUgMTguMjUgMzkuNjI1IDE3Ljg3NSAzOS4zNzUgMTcuNjI1QzM5LjEyNSAxNy4zNzUgMzguODc1IDE3LjEyNSAzOC42MjUgMTYuODc1QzM4LjM3NSAxNi42MjUgMzguMTI1IDE2LjM3NSAzNy44NzUgMTYuMTI1QzM3LjYyNSAxNS44NzUgMzcuMzc1IDE1LjYyNSAzNy4xMjUgMTUuMzc1QzM2Ljg3NSAxNS4xMjUgMzYuNzUgMTQuNzUgMzYuNzUgMTQuMjVDMzYuNzUgMTMuNzUgMzYuNjI1IDEzLjM3NSAzNi4zNzUgMTMuMTI1QzM2LjEyNSAxMi44NzUgMzUuODc1IDEyLjYyNSAzNS42MjUgMTIuMzc1QzM1LjM3NSAxMi4xMjUgMzUuMjUgMTEuNzUgMzUuMjUgMTEuMjVDMzUuMjUgMTAuNzUgMzUuMzc1IDEwLjM3NSAzNS42MjUgMTAuMTI1QzM1Ljg3NSA5Ljg3NSAzNi4xMjUgOS42MjUgMzYuMzc1IDkuMzc1QzM2LjYyNSA5LjEyNSAzNi44NzUgOC44NzUgMzcuMTI1IDguNjI1QzM3LjM3NSA4LjM3NSAzNy41IDggMzcuNSA3LjVDMzcuNSA3IDM3LjYyNSA2LjYyNSAzNy44NzUgNi4zNzVDMzguMTI1IDYuMTI1IDM4LjM3NSA1Ljg3NSAzOC42MjUgNS42MjVDMzguODc1IDUuMzc1IDM5LjEyNSA1LjEyNSAzOS4zNzUgNC44NzVDMzkuNjI1IDQuNjI1IDM5Ljg3NSA0LjM3NSA0MC4xMjUgNC4xMjVDNDAuMzc1IDMuODc1IDQwLjUgMy41IDQwLjUgM0M0MC41IDIuNSA0MC42MjUgMi4xMjUgNDAuODc1IDEuODc1Wk0yNyAxMkMyNyAxMS41IDI2Ljg3NSAxMS4zNzUgMjYuNjI1IDExLjYyNUMyNi4zNzUgMTEuODc1IDI2LjM3NSAxMi4xMjUgMjYuNjI1IDEyLjM3NUMyNi44NzUgMTIuNjI1IDI3IDEyLjUgMjcgMTJaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzI0MjExQiIvPgo8L2c+Cjwvc3ZnPgo=","data:image/svg+xml;base64,PHN2ZyBwcmVzZXJ2ZUFzcGVjdFJhdGlvPSJub25lIiBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjQyIiBoZWlnaHQ9IjQ1IiB2aWV3Qm94PSIwIDAgNDIgNDUiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSImIzIyOTsmIzE1NTsmIzE5MDsmIzIzMDsmIzE2MDsmIzEzNTsgJiMxOTQ7JiMxODM7ICYjMjI4OyYjMTg2OyYjMTg2OyYjMjMwOyYjMTUwOyYjMTM1OyYjMjMwOyYjMTUzOyYjMTc1OyYjMjMxOyYjMTMwOyYjMTg1OyI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0zNi4zNzUgNC44NzVDMzYuNjI1IDQuNjI1IDM2Ljg3NSA0LjYyNSAzNy4xMjUgNC44NzVDMzcuMzc1IDUuMTI1IDM3Ljc1IDUuMjUgMzguMjUgNS4yNUMzOC43NSA1LjI1IDM5LjEyNSA1LjM3NSAzOS4zNzUgNS42MjVDMzkuNjI1IDUuODc1IDM5Ljg3NSA2LjEyNSA0MC4xMjUgNi4zNzVDNDAuMzc1IDYuNjI1IDQwLjc1IDYuNzUgNDEuMjUgNi43NUM0MS43NSA2Ljc1IDQyIDcgNDIgNy41QzQyIDggNDIgOC41IDQyIDlDNDIgOS41IDQyIDEwIDQyIDEwLjVDNDIgMTEgNDIgMTEuNSA0MiAxMkM0MiAxMi41IDQxLjc1IDEyLjc1IDQxLjI1IDEyLjc1QzQwLjc1IDEyLjc1IDQwLjI1IDEyLjc1IDM5Ljc1IDEyLjc1QzM5LjI1IDEyLjc1IDM4Ljc1IDEyLjc1IDM4LjI1IDEyLjc1QzM3Ljc1IDEyLjc1IDM3LjI1IDEyLjc1IDM2Ljc1IDEyLjc1QzM2LjI1IDEyLjc1IDM1Ljc1IDEyLjc1IDM1LjI1IDEyLjc1QzM0Ljc1IDEyLjc1IDM0LjI1IDEyLjc1IDMzLjc1IDEyLjc1QzMzLjI1IDEyLjc1IDMyLjc1IDEyLjc1IDMyLjI1IDEyLjc1QzMxLjc1IDEyLjc1IDMxLjI1IDEyLjc1IDMwLjc1IDEyLjc1QzMwLjI1IDEyLjc1IDI5Ljc1IDEyLjc1IDI5LjI1IDEyLjc1QzI4Ljc1IDEyLjc1IDI4LjI1IDEyLjc1IDI3Ljc1IDEyLjc1QzI3LjI1IDEyLjc1IDI2Ljc1IDEyLjc1IDI2LjI1IDEyLjc1QzI1Ljc1IDEyLjc1IDI1LjI1IDEyLjc1IDI0Ljc1IDEyLjc1QzI0LjI1IDEyLjc1IDI0LjEyNSAxMi44NzUgMjQuMzc1IDEzLjEyNUMyNC42MjUgMTMuMzc1IDI1IDEzLjUgMjUuNSAxMy41QzI2IDEzLjUgMjYuNSAxMy41IDI3IDEzLjVDMjcuNSAxMy41IDI4IDEzLjUgMjguNSAxMy41QzI5IDEzLjUgMjkuNSAxMy41IDMwIDEzLjVDMzAuNSAxMy41IDMxIDEzLjUgMzEuNSAxMy41QzMyIDEzLjUgMzIuNSAxMy41IDMzIDEzLjVDMzMuNSAxMy41IDM0IDEzLjUgMzQuNSAxMy41QzM1IDEzLjUgMzUuNSAxMy41IDM2IDEzLjVDMzYuNSAxMy41IDM3IDEzLjUgMzcuNSAxMy41QzM4IDEzLjUgMzguNSAxMy41IDM5IDEzLjVDMzkuNSAxMy41IDQwIDEzLjUgNDAuNSAxMy41QzQxIDEzLjUgNDEuMzc1IDEzLjYyNSA0MS42MjUgMTMuODc1QzQxLjg3NSAxNC4xMjUgNDIgMTQuNSA0MiAxNUM0MiAxNS41IDQxLjg3NSAxNS44NzUgNDEuNjI1IDE2LjEyNUM0MS4zNzUgMTYuMzc1IDQxIDE2LjUgNDAuNSAxNi41QzQwIDE2LjUgMzkuNSAxNi41IDM5IDE2LjVDMzguNSAxNi41IDM4IDE2LjUgMzcuNSAxNi41QzM3IDE2LjUgMzYuNSAxNi41IDM2IDE2LjVDMzUuNSAxNi41IDM1IDE2LjUgMzQuNSAxNi41QzM0IDE2LjUgMzMuNSAxNi41IDMzIDE2LjVDMzIuNSAxNi41IDMyIDE2LjUgMzEuNSAxNi41QzMxIDE2LjUgMzAuNSAxNi41IDMwIDE2LjVDMjkuNSAxNi41IDI5IDE2LjUgMjguNSAxNi41QzI4IDE2LjUgMjcuNSAxNi41IDI3IDE2LjVDMjYuNSAxNi41IDI2IDE2LjUgMjUuNSAxNi41QzI1IDE2LjUgMjQuNSAxNi41IDI0IDE2LjVDMjMuNSAxNi41IDIzLjEyNSAxNi4zNzUgMjIuODc1IDE2LjEyNUMyMi42MjUgMTUuODc1IDIyLjI1IDE1Ljc1IDIxLjc1IDE1Ljc1QzIxLjI1IDE1Ljc1IDIwLjc1IDE1Ljc1IDIwLjI1IDE1Ljc1QzE5Ljc1IDE1Ljc1IDE5LjM3NSAxNS42MjUgMTkuMTI1IDE1LjM3NUMxOC44NzUgMTUuMTI1IDE4LjYyNSAxNC44NzUgMTguMzc1IDE0LjYyNUMxOC4xMjUgMTQuMzc1IDE4LjEyNSAxNC4xMjUgMTguMzc1IDEzLjg3NUMxOC42MjUgMTMuNjI1IDE5IDEzLjUgMTkuNSAxMy41QzIwIDEzLjUgMjAuNSAxMy41IDIxIDEzLjVDMjEuNSAxMy41IDIxLjg3NSAxMy4zNzUgMjIuMTI1IDEzLjEyNUMyMi4zNzUgMTIuODc1IDIyLjYyNSAxMi42MjUgMjIuODc1IDEyLjM3NUMyMy4xMjUgMTIuMTI1IDIzLjM3NSAxMS44NzUgMjMuNjI1IDExLjYyNUMyMy44NzUgMTEuMzc1IDI0LjEyNSAxMS4xMjUgMjQuMzc1IDEwLjg3NUMyNC42MjUgMTAuNjI1IDI1IDEwLjUgMjUuNSAxMC41QzI2IDEwLjUgMjYuMzc1IDEwLjM3NSAyNi42MjUgMTAuMTI1QzI2Ljg3NSA5Ljg3NSAyNy4yNSA5Ljc1IDI3Ljc1IDkuNzVDMjguMjUgOS43NSAyOC42MjUgOS42MjUgMjguODc1IDkuMzc1QzI5LjEyNSA5LjEyNSAyOS4zNzUgOC44NzUgMjkuNjI1IDguNjI1QzI5Ljg3NSA4LjM3NSAzMC4yNSA4LjI1IDMwLjc1IDguMjVDMzEuMjUgOC4yNSAzMS42MjUgOC4xMjUgMzEuODc1IDcuODc1QzMyLjEyNSA3LjYyNSAzMi4zNzUgNy4zNzUgMzIuNjI1IDcuMTI1QzMyLjg3NSA2Ljg3NSAzMy4yNSA2Ljc1IDMzLjc1IDYuNzVDMzQuMjUgNi43NSAzNC42MjUgNi42MjUgMzQuODc1IDYuMzc1QzM1LjEyNSA2LjEyNSAzNS4zNzUgNS44NzUgMzUuNjI1IDUuNjI1QzM1Ljg3NSA1LjM3NSAzNi4xMjUgNS4xMjUgMzYuMzc1IDQuODc1Wk0yMS4zNzUgMTcuNjI1QzIxLjYyNSAxNy4zNzUgMjEuODc1IDE3LjM3NSAyMi4xMjUgMTcuNjI1QzIyLjM3NSAxNy44NzUgMjIuNzUgMTggMjMuMjUgMThDMjMuNzUgMTggMjQuMjUgMTggMjQuNzUgMThDMjUuMjUgMTggMjUuNzUgMTggMjYuMjUgMThDMjYuNzUgMTggMjcuMjUgMTggMjcuNzUgMThDMjguMjUgMTggMjguNzUgMTggMjkuMjUgMThDMjkuNzUgMTggMzAuMjUgMTggMzAuNzUgMThDMzEuMjUgMTggMzEuNzUgMTggMzIuMjUgMThDMzIuNzUgMTggMzMuMjUgMTggMzMuNzUgMThDMzQuMjUgMTggMzQuNzUgMTggMzUuMjUgMThDMzUuNzUgMTggMzYuMjUgMTggMzYuNzUgMThDMzcuMjUgMTggMzcuNzUgMTggMzguMjUgMThDMzguNzUgMTggMzkuMjUgMTggMzkuNzUgMThDNDAuMjUgMTggNDAuNzUgMTggNDEuMjUgMThDNDEuNzUgMTggNDIgMTguMjUgNDIgMTguNzVDNDIgMTkuMjUgNDIgMTkuNzUgNDIgMjAuMjVDNDIgMjAuNzUgNDIgMjEuMjUgNDIgMjEuNzVDNDIgMjIuMjUgNDIgMjIuNzUgNDIgMjMuMjVDNDIgMjMuNzUgNDIgMjQuMjUgNDIgMjQuNzVDNDIgMjUuMjUgNDIgMjUuNzUgNDIgMjYuMjVDNDIgMjYuNzUgNDIgMjcuMjUgNDIgMjcuNzVDNDIgMjguMjUgNDIgMjguNzUgNDIgMjkuMjVDNDIgMjkuNzUgNDIgMzAuMjUgNDIgMzAuNzVDNDIgMzEuMjUgNDIgMzEuNzUgNDIgMzIuMjVDNDIgMzIuNzUgNDIgMzMuMjUgNDIgMzMuNzVDNDIgMzQuMjUgNDIgMzQuNzUgNDIgMzUuMjVDNDIgMzUuNzUgNDIgMzYuMjUgNDIgMzYuNzVDNDIgMzcuMjUgNDEuNzUgMzcuNSA0MS4yNSAzNy41QzQwLjc1IDM3LjUgNDAuMjUgMzcuNSAzOS43NSAzNy41QzM5LjI1IDM3LjUgMzguNzUgMzcuNSAzOC4yNSAzNy41QzM3Ljc1IDM3LjUgMzcuMjUgMzcuNSAzNi43NSAzNy41QzM2LjI1IDM3LjUgMzUuNzUgMzcuNSAzNS4yNSAzNy41QzM0Ljc1IDM3LjUgMzQuMjUgMzcuNSAzMy43NSAzNy41QzMzLjI1IDM3LjUgMzIuNzUgMzcuNSAzMi4yNSAzNy41QzMxLjc1IDM3LjUgMzEuMjUgMzcuNSAzMC43NSAzNy41QzMwLjI1IDM3LjUgMjkuNzUgMzcuNSAyOS4yNSAzNy41QzI4Ljc1IDM3LjUgMjguMjUgMzcuNSAyNy43NSAzNy41QzI3LjI1IDM3LjUgMjYuNzUgMzcuNSAyNi4yNSAzNy41QzI1Ljc1IDM3LjUgMjUuMjUgMzcuNSAyNC43NSAzNy41QzI0LjI1IDM3LjUgMjMuNzUgMzcuNSAyMy4yNSAzNy41QzIyLjc1IDM3LjUgMjIuMjUgMzcuNSAyMS43NSAzNy41QzIxLjI1IDM3LjUgMjAuODc1IDM3LjM3NSAyMC42MjUgMzcuMTI1QzIwLjM3NSAzNi44NzUgMjAuMzc1IDM2LjYyNSAyMC42MjUgMzYuMzc1QzIwLjg3NSAzNi4xMjUgMjEuMjUgMzYgMjEuNzUgMzZDMjIuMjUgMzYgMjIuNSAzNS43NSAyMi41IDM1LjI1QzIyLjUgMzQuNzUgMjIuNjI1IDM0LjM3NSAyMi44NzUgMzQuMTI1QzIzLjEyNSAzMy44NzUgMjMuMjUgMzMuNSAyMy4yNSAzM0MyMy4yNSAzMi41IDIzLjI1IDMyIDIzLjI1IDMxLjVDMjMuMjUgMzEgMjMuMjUgMzAuNSAyMy4yNSAzMEMyMy4yNSAyOS41IDIzLjEyNSAyOS4xMjUgMjIuODc1IDI4Ljg3NUMyMi42MjUgMjguNjI1IDIyLjUgMjguMjUgMjIuNSAyNy43NUMyMi41IDI3LjI1IDIyLjUgMjYuNzUgMjIuNSAyNi4yNUMyMi41IDI1Ljc1IDIyLjUgMjUuMjUgMjIuNSAyNC43NUMyMi41IDI0LjI1IDIyLjUgMjMuNzUgMjIuNSAyMy4yNUMyMi41IDIyLjc1IDIyLjYyNSAyMi4zNzUgMjIuODc1IDIyLjEyNUMyMy4xMjUgMjEuODc1IDIzLjEyNSAyMS42MjUgMjIuODc1IDIxLjM3NUMyMi42MjUgMjEuMTI1IDIyLjM3NSAyMC44NzUgMjIuMTI1IDIwLjYyNUMyMS44NzUgMjAuMzc1IDIxLjYyNSAyMC4xMjUgMjEuMzc1IDE5Ljg3NUMyMS4xMjUgMTkuNjI1IDIxIDE5LjI1IDIxIDE4Ljc1QzIxIDE4LjI1IDIxLjEyNSAxNy44NzUgMjEuMzc1IDE3LjYyNVpNMjguNSAyMC4yNUMyOCAyMC4yNSAyNy42MjUgMjAuMzc1IDI3LjM3NSAyMC42MjVDMjcuMTI1IDIwLjg3NSAyNyAyMS4yNSAyNyAyMS43NUMyNyAyMi4yNSAyNyAyMi43NSAyNyAyMy4yNUMyNyAyMy43NSAyNyAyNC4yNSAyNyAyNC43NUMyNyAyNS4yNSAyNyAyNS43NSAyNyAyNi4yNUMyNyAyNi43NSAyNyAyNy4yNSAyNyAyNy43NUMyNyAyOC4yNSAyNyAyOC43NSAyNyAyOS4yNUMyNyAyOS43NSAyNyAzMC4yNSAyNyAzMC43NUMyNyAzMS4yNSAyNyAzMS43NSAyNyAzMi4yNUMyNyAzMi43NSAyNyAzMy4yNSAyNyAzMy43NUMyNyAzNC4yNSAyNyAzNC43NSAyNyAzNS4yNUMyNyAzNS43NSAyNy4yNSAzNiAyNy43NSAzNkMyOC4yNSAzNiAyOC43NSAzNiAyOS4yNSAzNkMyOS43NSAzNiAzMC4xMjUgMzYuMTI1IDMwLjM3NSAzNi4zNzVDMzAuNjI1IDM2LjYyNSAzMC43NSAzNi41IDMwLjc1IDM2QzMwLjc1IDM1LjUgMzAuNzUgMzUgMzAuNzUgMzQuNUMzMC43NSAzNCAzMC43NSAzMy41IDMwLjc1IDMzQzMwLjc1IDMyLjUgMzAuNzUgMzIgMzAuNzUgMzEuNUMzMC43NSAzMSAzMC43NSAzMC41IDMwLjc1IDMwQzMwLjc1IDI5LjUgMzAuNzUgMjkgMzAuNzUgMjguNUMzMC43NSAyOCAzMC43NSAyNy41IDMwLjc1IDI3QzMwLjc1IDI2LjUgMzAuNzUgMjYgMzAuNzUgMjUuNUMzMC43NSAyNSAzMC43NSAyNC41IDMwLjc1IDI0QzMwLjc1IDIzLjUgMzAuNzUgMjMgMzAuNzUgMjIuNUMzMC43NSAyMiAzMC44NzUgMjEuNjI1IDMxLjEyNSAyMS4zNzVDMzEuMzc1IDIxLjEyNSAzMS4zNzUgMjAuODc1IDMxLjEyNSAyMC42MjVDMzAuODc1IDIwLjM3NSAzMC41IDIwLjI1IDMwIDIwLjI1QzI5LjUgMjAuMjUgMjkgMjAuMjUgMjguNSAyMC4yNVpNMzYuNzUgMjAuMjVDMzYuMjUgMjAuMjUgMzUuODc1IDIwLjM3NSAzNS42MjUgMjAuNjI1QzM1LjM3NSAyMC44NzUgMzUuMjUgMjEuMjUgMzUuMjUgMjEuNzVDMzUuMjUgMjIuMjUgMzUuMjUgMjIuNzUgMzUuMjUgMjMuMjVDMzUuMjUgMjMuNzUgMzUuMjUgMjQuMjUgMzUuMjUgMjQuNzVDMzUuMjUgMjUuMjUgMzUuMjUgMjUuNzUgMzUuMjUgMjYuMjVDMzUuMjUgMjYuNzUgMzUuMjUgMjcuMjUgMzUuMjUgMjcuNzVDMzUuMjUgMjguMjUgMzUuMjUgMjguNzUgMzUuMjUgMjkuMjVDMzUuMjUgMjkuNzUgMzUuMjUgMzAuMjUgMzUuMjUgMzAuNzVDMzUuMjUgMzEuMjUgMzUuMjUgMzEuNzUgMzUuMjUgMzIuMjVDMzUuMjUgMzIuNzUgMzUuMjUgMzMuMjUgMzUuMjUgMzMuNzVDMzUuMjUgMzQuMjUgMzUuMjUgMzQuNzUgMzUuMjUgMzUuMjVDMzUuMjUgMzUuNzUgMzUuMzc1IDM2LjEyNSAzNS42MjUgMzYuMzc1QzM1Ljg3NSAzNi42MjUgMzYuMjUgMzYuNzUgMzYuNzUgMzYuNzVDMzcuMjUgMzYuNzUgMzcuNzUgMzYuNzUgMzguMjUgMzYuNzVDMzguNzUgMzYuNzUgMzkuMTI1IDM2LjYyNSAzOS4zNzUgMzYuMzc1QzM5LjYyNSAzNi4xMjUgMzkuNzUgMzUuNzUgMzkuNzUgMzUuMjVDMzkuNzUgMzQuNzUgMzkuNzUgMzQuMjUgMzkuNzUgMzMuNzVDMzkuNzUgMzMuMjUgMzkuNzUgMzIuNzUgMzkuNzUgMzIuMjVDMzkuNzUgMzEuNzUgMzkuNzUgMzEuMjUgMzkuNzUgMzAuNzVDMzkuNzUgMzAuMjUgMzkuNzUgMjkuNzUgMzkuNzUgMjkuMjVDMzkuNzUgMjguNzUgMzkuNzUgMjguMjUgMzkuNzUgMjcuNzVDMzkuNzUgMjcuMjUgMzkuNzUgMjYuNzUgMzkuNzUgMjYuMjVDMzkuNzUgMjUuNzUgMzkuNzUgMjUuMjUgMzkuNzUgMjQuNzVDMzkuNzUgMjQuMjUgMzkuNzUgMjMuNzUgMzkuNzUgMjMuMjVDMzkuNzUgMjIuNzUgMzkuNzUgMjIuMjUgMzkuNzUgMjEuNzVDMzkuNzUgMjEuMjUgMzkuNjI1IDIwLjg3NSAzOS4zNzUgMjAuNjI1QzM5LjEyNSAyMC4zNzUgMzguNzUgMjAuMjUgMzguMjUgMjAuMjVDMzcuNzUgMjAuMjUgMzcuMjUgMjAuMjUgMzYuNzUgMjAuMjVaTTE3LjI1IDM5Ljc1QzE3LjI1IDM5LjI1IDE3LjUgMzkgMTggMzlDMTguNSAzOSAxOSAzOSAxOS41IDM5QzIwIDM5IDIwLjUgMzkgMjEgMzlDMjEuNSAzOSAyMiAzOSAyMi41IDM5QzIzIDM5IDIzLjUgMzkgMjQgMzlDMjQuNSAzOSAyNSAzOSAyNS41IDM5QzI2IDM5IDI2LjUgMzkgMjcgMzlDMjcuNSAzOSAyOCAzOSAyOC41IDM5QzI5IDM5IDI5LjUgMzkgMzAgMzlDMzAuNSAzOSAzMSAzOSAzMS41IDM5QzMyIDM5IDMyLjUgMzkgMzMgMzlDMzMuNSAzOSAzNCAzOSAzNC41IDM5QzM1IDM5IDM1LjUgMzkgMzYgMzlDMzYuNSAzOSAzNyAzOSAzNy41IDM5QzM4IDM5IDM4LjUgMzkgMzkgMzlDMzkuNSAzOSA0MCAzOSA0MC41IDM5QzQxIDM5IDQxLjM3NSAzOS4xMjUgNDEuNjI1IDM5LjM3NUM0MS44NzUgMzkuNjI1IDQyIDQwIDQyIDQwLjVDNDIgNDEgNDEuNzUgNDEuMjUgNDEuMjUgNDEuMjVDNDAuNzUgNDEuMjUgNDAuMjUgNDEuMjUgMzkuNzUgNDEuMjVDMzkuMjUgNDEuMjUgMzguNzUgNDEuMjUgMzguMjUgNDEuMjVDMzcuNzUgNDEuMjUgMzcuMjUgNDEuMjUgMzYuNzUgNDEuMjVDMzYuMjUgNDEuMjUgMzUuNzUgNDEuMjUgMzUuMjUgNDEuMjVDMzQuNzUgNDEuMjUgMzQuMjUgNDEuMjUgMzMuNzUgNDEuMjVDMzMuMjUgNDEuMjUgMzIuNzUgNDEuMjUgMzIuMjUgNDEuMjVDMzEuNzUgNDEuMjUgMzEuMjUgNDEuMjUgMzAuNzUgNDEuMjVDMzAuMjUgNDEuMjUgMjkuNzUgNDEuMjUgMjkuMjUgNDEuMjVDMjguNzUgNDEuMjUgMjguMjUgNDEuMjUgMjcuNzUgNDEuMjVDMjcuMjUgNDEuMjUgMjYuNzUgNDEuMjUgMjYuMjUgNDEuMjVDMjUuNzUgNDEuMjUgMjUuMjUgNDEuMjUgMjQuNzUgNDEuMjVDMjQuMjUgNDEuMjUgMjMuNzUgNDEuMjUgMjMuMjUgNDEuMjVDMjIuNzUgNDEuMjUgMjIuMjUgNDEuMjUgMjEuNzUgNDEuMjVDMjEuMjUgNDEuMjUgMjAuNzUgNDEuMjUgMjAuMjUgNDEuMjVDMTkuNzUgNDEuMjUgMTkuMjUgNDEuMjUgMTguNzUgNDEuMjVDMTguMjUgNDEuMjUgMTcuODc1IDQxLjEyNSAxNy42MjUgNDAuODc1QzE3LjM3NSA0MC42MjUgMTcuMjUgNDAuMjUgMTcuMjUgMzkuNzVaIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZmlsbD0iIzI0MjExQiIvPgo8L2c+Cjwvc3ZnPgo="],leaf:"assets/leaf.png"},te=i=>document.getElementById(i),ni=te("scene"),xi=$n/180,Jt,rn,Hi,wr,Lh,Ch,Wi=!0,Vi=!1,Ut="bird",Eh=0,Vt=!0,Zt=new Ci(-960,960,540,-540,.1,7200),Cn=new ir,jh=new j,zh=new j;Cn.background=new je(16381938);var Yi={x:960,z:542,y:12,zoom:1.08,yaw:-11,tilt:31,shift:0},zr=["\u5168\u89C8","\u5496\u5561\u5E84\u56ED","\u5496\u5561\u9986","\u81EA\u7136\u98CE\u5149","\u4EBA\u6587\u666F\u70B9"],Po=["","#275c42","#914922","#236d81","#ac4935"],Sm=[[649,236],[948,268],[780,850],[1037,685],[1255,715]],gt=0,dn=0,Ht=null,Gt=!1,vn=[],Oo=[],Gi=0,Si=!1,Rh=[],pl,jn=(i,e)=>{let t=te(i);t.classList.toggle("on",e),t.setAttribute("aria-pressed",!!e)},Fo=i=>String(i).padStart(2,"0"),wt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n},Ph=i=>zt.records.filter(e=>!i||e.i===i),Os=(i,e)=>Ph(i).filter(t=>!e||t.k===e).length,Lr=i=>Sn.find(e=>i&&"s"+e.id===i.id),gl=i=>({x:i.x,z:i.y}),Oh=i=>"photos/"+i+".webp",Uh=new Mr,_m=document.createElement("canvas").getContext("2d"),We={...Yi},Qi={...Yi},Fh={...Yi},mi=null;function kh(){Jt=innerWidth,rn=innerHeight,Hi=Math.min(Jt/1920,rn/1080),wr.setPixelRatio(Math.min(devicePixelRatio,1.55,2400/Jt)),wr.setSize(Jt,rn),Vt=!0}function Bh(){let{x:i,y:e,z:t,yaw:n,tilt:s,zoom:r,shift:a}=We,o=n*xi,c=s*xi,l=Hi*r;Jt/rn<1.2&&(l=_n(Math.min(rn/1450,Jt/885)*Math.min(r,1.05),l,At((r-1.3)/3)));let u=Jt/(2*l),h=rn/(2*l),d=Jt/rn>=1.2?-u*a:0,p=Jt/rn<1.2?-h*a:0;Zt.left=-u+d,Zt.right=u+d,Zt.top=h+p,Zt.bottom=-h+p,zh.set(i,e,t),Zt.position.set(i+3e3*He(c)*He(o),e+3e3*Qe(c),t+3e3*He(c)*Qe(o)),Zt.up.set(-He(o)*Qe(c),He(c),-Qe(o)*Qe(c)),Zt.lookAt(zh),Zt.updateProjectionMatrix(),Zt.updateMatrixWorld(),Lh.uniforms.pitch.value=c,te("north").style.transform="rotate("+We.yaw+"deg)"}function Er(i,e,t,n,s,r){let a=wt(s?"button":"span",e,i);if(s&&(a.onclick=s),r){a.style.setProperty("--tone",Po[r.k]),a.setAttribute("aria-label",Fo(r.n)+" "+r.name),a.dataset.label=r.name,a.dataset.id=r.id,a.classList.toggle("active",r===Ht);let o=Gt||Ut==="near"?35:gt===2?24:gt===1?22:32;a.style.setProperty("--size",Math.max(14,Hi*o)+"px"),a.style.setProperty("--fs",Math.max(9,Hi*o*.56)+"px")}return te("pins").append(a),Oo.push({b:a,x:t,z:n,r,y:Bt(t,n)+1,style:e}),a}function ko(){if(Oo=[],te("pins").replaceChildren(),gt){let i=Gt||Ut==="near";for(let e of i?[Ht]:vn){if(!e||Ut==="near"&&Lr(e))continue;let t=Ut==="near"&&Lr(e)||gl(e);Er(Fo(e.n),"poi"+(i?" solo":""),t.x,t.z,()=>xl(e),e)}if(gt===1&&Ut!=="near"&&!dn&&Er("\u9AD8\u9ECE\u8D21\u5C71","tag",1100,213,()=>{yi({x:1100,z:213,y:Bt(1100,213),zoom:4.6,tilt:52,yaw:-30,shift:.18}),jn("bird",!1),jn("top",!1)}),Ut!=="near")for(let[e,t,n]of zt.maps[gt].towns.filter(s=>s[0].length<=5).slice(0,10))Er(e,"town",t,n)}else{Sm.forEach(([i,e],t)=>{let n=Os(t+1,dn),s=Er(zt.names[t+1],"region",i,e,()=>Fs(t+1));s.append(wt("span","",n)),s.disabled=!n});for(let i of Sn){let e=zt.records.find(t=>t.id==="s"+i.id);dn&&dn!==e.k||Er(i.t,"tag",i.x,i.z+30,()=>Fs(e.i,e.id))}}Vt=!0}function Vh(){let i=[],e=[...["detail","catalog","legend","overview","nav","switch","camera","crumb"].map(n=>te(n))].filter(n=>!n.hidden).map(n=>n.getBoundingClientRect()),t=Jt-4;for(let n of Oo){let{b:s,x:r,z:a,y:o,r:c,style:l}=n,u=jh.set(r,o,a).project(Zt),h=(u.x+1)*Jt*.5,d=(1-u.y)*rn*.5,p=s.offsetWidth,g=s.offsetHeight;if(!Wi||h<0||h>Jt||d<0||d>rn){s.style.visibility="hidden";continue}let y=h-p/2,M=d-g/2,f=!0,A=l==="town"?1:c?130:45;for(let N=0;N<A;N++){let S=N?Math.sqrt(N)*(c?p*.53:g*.59):0;if(y=h-p/2+S*Math.cos(N*2.4),M=d-g/2+S*Math.sin(N*2.4),!(y<2||y+p>t||M<2||M+g>rn-2||e.some(b=>b.left<y+p+2&&b.right>y-2&&b.top<M+g+2&&b.bottom>M-2))&&!i.some(b=>c&&b.r?Mt(y+p*.5-b.x,M+g*.5-b.y)<p+2:y<b.l+b.w+3&&y+p+3>b.l&&M<b.t+b.h+3&&M+g+3>b.t)){f=!1;break}}f&&c&&(y=h-p/2,M=d-g/2,f=!1),s.style.visibility=f?"hidden":"visible",s.style.transform="translate3d("+y+"px,"+M+"px,0)",f||i.push({l:y,t:M,w:p,h:g,r:c,x:y+p*.5,y:M+g*.5})}}var ml=[];function Im(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,0,48,48,48);t.addColorStop(0,"rgba(255,255,247,0.73)"),t.addColorStop(.6,"rgba(250,253,246,0.28)"),t.addColorStop(1,"rgba(242,255,247,0)"),e.fillStyle=t,e.fillRect(0,0,96,96);let n=new wi(i);for(let s=0;s<44&&!(gt!==1&&!Sn.some(l=>l.kind==="spring"));s++){let r=new rr(new _s({map:n,transparent:!0,depthWrite:!1})),a=s<23,o=a?954+19*St():1065+80*St(),c=a?758+9*St():152+105*St();if(gt!==1){let l=Sn.find(u=>u.kind==="spring");if(!a)break;o+=l.x-964,c+=l.z-762}ml.push({x:o,z:c,y:Bt(o,c)+(a?1:4),r:St(),n:r,spring:a}),Cn.add(r)}}function Gh(i){for(let{x:e,z:t,y:n,r:s,n:r,spring:a}of ml){let o=(i*(a?.14:.026)+s)%1,c=He($n*o);r.position.set(e+(a?6:46)*(o-.4),n+(a?14:5)*o,t+1*Qe(o*$n)),r.material.opacity=(a?.5:.29)*c,a?r.scale.setScalar(4+o*8):r.scale.set(41,10,1)}}function Hh(){Vi=!1,te("spin").classList.remove("on")}function Ro(){mi=null,Qi={...We},Hh()}function yi(i,e=910){Hh(),Fh={...We},Qi={...We,...i};let t=Qi.yaw-We.yaw;Qi.yaw-=Math.round(t/360)*360,mi={start:performance.now(),duration:e},Vt=!0}function Ur(i){let e=Ht,t=e.photos.length;t&&(Gi=(i+t)%t,te("large").src=Oh(e.photos[Gi]),te("large").alt=e.name,te("picname").textContent=e.name+"\u3000"+(Gi+1)+" / "+t,te("before").hidden=te("after").hidden=t===1,te("gallery").open||te("gallery").showModal())}function Wh(){let i=Ht;if(te("detail").hidden=!i,!i)return;te("no").textContent=Fo(i.n),te("no").style.setProperty("--tone",Po[i.k]),te("type").textContent=i.area+"\u3000/\u3000"+i.kind,te("name").textContent=i.name,te("status").textContent=i.status||"",te("about").textContent=i.description||"",te("bodycopy").scrollTop=0;let e=te("pics");e.replaceChildren(),e.hidden=!i.photos.length,i.photos.slice(0,2).forEach((s,r)=>{let a=wt("button"),o=wt("img");o.src=Oh(s),o.alt=i.name+" "+(r+1),a.append(o),a.onclick=()=>Ur(r),e.append(a)}),i.photos.length>2&&e.append(wt("span","",i.photos.length+" \u5F20")),te("caption").textContent=[i.loc,i.credit||i.photos.length&&i.kind+"\u5B9E\u666F"].filter(Boolean).join("\u3000\xB7\u3000");let t=te("fields");t.replaceChildren();let n=Object.entries(i.services||{}).filter(([s,r])=>r==="\u662F").map(([s])=>s).join("\u3001");for(let[s,r]of[["\u4F4D\u7F6E",i.address],["\u8425\u4E1A\u65F6\u95F4",i.hours],["\u4EBA\u5747\u6D88\u8D39",i.price&&i.price+(/^[0-9.\-~—至～]+$/.test(i.price)?" \u5143":"")],["\u7279\u8272\u4EA7\u54C1",i.product],["\u5468\u8FB9",i.nearby],["\u670D\u52A1",n],["\u4EA4\u901A",i.travel],["\u8363\u8A89",i.awards],["\u5907\u6CE8",i.notes]])!r||r==="\u65E0"||r==="/"||r==="-"||t.append(wt("dt","",s),wt("dd","",r));te("near").textContent=Ut==="near"?"\u8FD4\u56DE\u5168\u666F":Lr(i)?"\u8FD1\u89C8\u5730\u6807":"\u653E\u5927\u4F4D\u7F6E",te("prev").disabled=te("next").disabled=vn.length<2}function yl(i=!1){let e=te("search").value.trim().toLowerCase(),t=vn.filter(r=>(r.name+" "+(r.address||"")).toLowerCase().includes(e)),n=te("list"),s=n.scrollTop;n.replaceChildren(),te("number").textContent=(e?"\u5339\u914D ":"\u5171 ")+t.length+" \u5904";for(let r of t){let a=wt("button","entry"+(r===Ht?" active":""));a.dataset.id=r.id,a.style.setProperty("--tone",Po[r.k]),a.title=r.name,a.append(wt("span","num",Fo(r.n)),wt("strong","",r.name)),a.onclick=()=>xl(r,!1),n.append(a)}t.length||n.append(wt("p","bronze","\u672A\u627E\u5230\u5339\u914D\u70B9\u4F4D")),n.scrollTop=s,i&&n.querySelector(".active")?.scrollIntoView({block:"nearest"})}function xl(i,e=!0){if(Si||!i)return;if(Ht=i,Gt&&yl(e),Ut==="near"){Ln("near");return}Wh();for(let s of Oo)s.r&&s.b.classList.toggle("active",i===s.r);(Gt||!Wi)&&(Wi=!0,jn("tags",!0),ko());let t=gl(i),n=jh.set(t.x,Bt(t.x,t.z),t.z).project(Zt);(Math.abs(n.x)>.44||Math.abs(n.y)>.71)&&yi({x:t.x,z:t.z,y:Bt(t.x,t.z)},550),Vt=!0}function wh(i){let e=vn.indexOf(Ht);xl(vn[(e+i+vn.length)%vn.length])}function Sl(i){let e=!!gt;te("ui").classList.toggle("area",e),te("ui").classList.toggle("list",Gt),te("brand").hidden=te("overview").hidden=e,te("crumb").hidden=!e,te("place").textContent=zt.names[gt]+" \xB7 \u4FDD\u5C71\u5496\u5561",te("legend").hidden=!e||Gt,te("catalog").hidden=!Gt,te("switch").hidden=gt!==2,jn("dots",!Gt),jn("rows",Gt);for(let t=0;t<zr.length;t++)jn("cat"+t,dn===t),te("cat"+t).disabled=!Os(gt,t),te("cat"+t).title=zr[t]+" "+Os(gt,t)+" \u5904";if(te("title").textContent=dn?zr[dn]:"\u5168\u57DF\u5BFC\u89C8",vn=Ph(gt).filter(t=>!dn||dn===t.k),te("total").textContent=te("count").textContent=vn.length+" \u5904",e){for(let t of["stats","counts"]){let n=te(t);n.replaceChildren();for(let s=1;s<5;s++){let r=Os(gt,s),a=wt("button","",t==="stats"?zr[s]:["","\u5E84\u56ED","\u5496\u5561\u9986","\u81EA\u7136","\u4EBA\u6587"][s]+" "+r);t==="stats"&&a.append(wt("b","",r)),a.style.setProperty("--tone",Po[s]),a.disabled=!r,a.onclick=()=>Ml(dn===s?0:s),n.append(a)}}Ht=vn.find(t=>t.id===i)||vn[0]}else Ht=null;Gt&&yl(!0),Wh(),ko()}function Ml(i){Si||!Os(gt,i)||(dn=i,te("search").value="",te("list").scrollTop=0,Sl(Ht?.id),Ln(Ut==="near"?"bird":Ut))}function Nm(i){let e=i.yaw*xi,t=i.tilt*xi,n=1/0,s=1/0,r=-1/0,a=-1/0;for(let p of zt.maps[gt].outline.match(/[\d.]+,[\d.]+/g)){let[g,y]=p.split(",").map(Number),M=(g-960)*Qe(e)-(y-540)*He(e),f=((g-960)*He(e)+(y-540)*Qe(e))*Qe(t)-(Bt(g,y)-12)*He(t);n=Math.min(n,M),r=Math.max(r,M),s=Math.min(s,f),a=Math.max(a,f)}let o=gt===0,l=Math.min((o?1170:Gt?876:1040)/(r-n),(o?857:837)/(a-s)),u=o?1010:Gt?975:1040,h=(r+n)*.5-(u-960)/l,d=((a+s)*.5+6/l)/Qe(t);return{...i,zoom:l,y:12,x:960+h*Qe(e)+d*He(e),z:540-h*He(e)+d*Qe(e)}}function Ln(i,e=!1){if(i==="near"&&!Ht)return;Ut=i,Wi=!0,jn("tags",!0),jn("top",i==="top"),jn("bird",i==="bird");let t=i==="top"?{...Yi,tilt:0,yaw:0}:{...Yi};if(i!=="near"&&(t=Nm(t)),i==="near"){let n=Lr(Ht),s=n||gl(Ht);t={...Yi,x:s.x,z:s.z,zoom:n?.zoom||3.65,y:Bt(s.x,s.z)+3,tilt:n?53:36,yaw:n?.id===30?-31:-21,shift:Gt?0:.21}}e?(Ro(),We=Qi={...t},Vt=!0):yi(t,i==="near"?930:680),te("near").textContent=i==="near"?"\u8FD4\u56DE\u5168\u666F":Lr(Ht)?"\u8FD1\u89C8\u5730\u6807":"\u653E\u5927\u4F4D\u7F6E",ko()}function vm(){let i=new Set;Cn.traverse(e=>{e.geometry?.dispose();let t=e.material;if(t){t.map&&i.add(t.map);for(let n of Object.values(t.uniforms||{}))n.value?.isTexture&&i.add(n.value);t.dispose()}}),i.forEach(e=>e.dispose()),Cn.clear(),ml=[]}async function Fs(i,e){if(Si||!Os(i,dn))return;Si=!0,Ro();let t=Ut==="top"?"top":"bird";te("splash").hidden=!1,te("splash").textContent="\u6B63\u5728\u8F7D\u5165"+zt.names[i]+"\u5730\u5F62\u2026";try{if(!zt.maps[i]){let s=await fetch("maps/"+i+".json");if(!s.ok)throw new Error("\u5730\u56FE\u6570\u636E\u6682\u65F6\u65E0\u6CD5\u52A0\u8F7D\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");zt.maps[i]=await s.json()}let n=await new hr().loadAsync(zt.maps[i].paint);vm(),gt=i,Gt=!1,te("search").value="",te("list").scrollTop=0,Nh(zt,i),Ch=Th(Cn),Lh=vh(Cn,n),Ah(Cn),Im(),pl=Cn.getObjectByName("terrain"),Rh=zt.maps[i].regions.map(s=>new Path2D(s)),Yi=i?{x:963,z:544,y:12,zoom:i===1?1.23:1.135,yaw:i===1?-22:-13,tilt:i===1?44:34,shift:0}:{x:965,z:545,y:9,zoom:1.088,yaw:-11,tilt:34,shift:0},Sl(e||["","b1-8","b5-3","b6-3","b2-1","b4-1"][i]),Ln(t,!0),Bh(),Vh(),Gh(0),wr.render(Cn,Zt),document.body.dataset.area=String(i),document.body.dataset.ready="yes",te("splash").hidden=!0}catch(n){te("splash").textContent="\u8F7D\u5165\u5931\u8D25\u3000"+n.message,console.error(n)}finally{Si=!1}}function Am(i,e){if(gt||!pl||Si)return;Uh.setFromCamera({x:i/Jt*2-1,y:1-e/rn*2},Zt);let t=Uh.intersectObject(pl,!1)[0];if(t){let n=Rh.findIndex(s=>_m.isPointInPath(s,t.point.x,t.point.z));n>=0&&Fs(n+1)}}function Yh(i){if(requestAnimationFrame(Yh),document.hidden||Si)return;let e=i-Eh;if(!(!Vt&&!mi&&!Vi&&e<(We.zoom<2?160:58))&&!(!Vt&&e<27)){if(Eh=i,mi){let t=At((i-mi.start)/mi.duration),n=t*t*(3-2*t);for(let s in Qi)We[s]=_n(Fh[s],Qi[s],n);t>=1&&(mi=null),Vt=!0}Vi&&(We.yaw+=Math.min(90,e)*.009,Vt=!0),Vt&&(Bh(),Vh(),Vt=!1),Gh(i*.001),Ch.uniforms.time.value=i*.001,wr.render(Cn,Zt)}}function bm(){for(let[a,o]of zr.entries()){let c=wt("button"),l=wt("img");l.src=zt.icons[a],l.alt="",c.id="cat"+a,c.append(l,wt("span","",o)),c.onclick=()=>Ml(a),te("nav").append(c)}te("leaf").src=zt.leaf,te("top").onclick=()=>Ln("top"),te("bird").onclick=()=>Ln("bird"),te("near").onclick=()=>Ln(Ut==="near"?"bird":"near"),te("back").onclick=()=>Fs(0),te("home").onclick=()=>Ln("bird"),te("rows").onclick=te("dots").onclick=a=>{Gt=a.currentTarget.id==="rows",te("search").value="",Sl(Ht?.id),Ln(Ut==="near"?"bird":Ut)},te("search").oninput=()=>{yl(),te("list").scrollTop=0},te("prev").onclick=()=>wh(-1),te("next").onclick=()=>wh(1),te("before").onclick=()=>Ur(Gi-1),te("after").onclick=()=>Ur(Gi+1),te("exit").onclick=()=>te("gallery").close(),te("tags").onclick=()=>{Wi=!Wi,jn("tags",Wi),Vt=!0},te("spin").onclick=()=>{mi=null,Vi=!Vi,te("spin").classList.toggle("on",Vi),Vi&&We.tilt<15&&(We.tilt=32),Vt=!0},te("compass").onclick=()=>yi({yaw:0},550),te("help").onclick=()=>te("info").showModal(),te("plus").onclick=()=>yi({zoom:At(We.zoom*1.45,.77,19)},340),te("minus").onclick=()=>yi({zoom:At(We.zoom/1.45,.77,19)},340),window.addEventListener("resize",()=>{kh(),ko()}),window.addEventListener("keydown",a=>{if(!(Si||te("info").open||a.target.tagName==="INPUT")){if(te("gallery").open){a.key==="ArrowLeft"&&Ur(Gi-1),a.key==="ArrowRight"&&Ur(Gi+1);return}a.key==="Escape"?Ut==="near"?Ln("bird"):gt?Fs(0):Ml(0):["1","2","3"].includes(a.key)?Ln(["top","bird","near"][Number(a.key)-1]):a.key==="ArrowLeft"||a.key==="ArrowRight"?yi({yaw:We.yaw+(a.key==="ArrowLeft"?-14:14)},250):(a.key==="ArrowUp"||a.key==="ArrowDown")&&yi({tilt:At(We.tilt+(a.key==="ArrowUp"?-8:8),0,67)},250)}});let i=new Map,e=null,t=(a,o)=>{let c=We.yaw*xi;We.x=At(We.x+a*Qe(c)+o*He(c),418,1520),We.z=At(We.z-a*He(c)+o*Qe(c),70,1008),Vt=!0},n=(a,o)=>t(-a/(Hi*We.zoom),-o/(Hi*We.zoom*Qe(We.tilt*xi))),s=(a,o)=>{We.yaw+=a,We.tilt=At(We.tilt+o,0,67),Vt=!0};ni.oncontextmenu=a=>a.preventDefault(),ni.onpointerdown=a=>{Ro(),e=!i.size&&a.button===0?[a.clientX,a.clientY]:null,ni.setPointerCapture(a.pointerId),i.set(a.pointerId,[a.clientX,a.clientY])},ni.onpointermove=a=>{let o=i.get(a.pointerId);if(!o)return;let c=a.clientX,l=a.clientY,u=c-o[0],h=l-o[1];if(e&&Mt(e[0]-c,e[1]-l)>5&&(e=null),i.set(a.pointerId,[c,l]),i.size===2){let[d,p]=[...i.entries()].find(([M])=>M!==a.pointerId)[1],g=Mt(c-d,l-p),y=Mt(o[0]-d,o[1]-p);if(g>8&&y>8){We.zoom=At(We.zoom*g/y,.77,19);let M=Math.atan2(l-p,c-d)-Math.atan2(o[1]-p,o[0]-d);s(Math.atan2(He(M),Qe(M))/xi,h*.12)}}else a.buttons===2||a.shiftKey?s(u*.28,-h*.23):n(u,h)},ni.onlostpointercapture=ni.onpointercancel=a=>{e=null,i.delete(a.pointerId)},ni.onpointerup=a=>{i.delete(a.pointerId),e&&Am(...e),e=null},ni.addEventListener("wheel",a=>{a.preventDefault(),Ro();let o=We.zoom;We.zoom=At(o*r(a.deltaY),.77,19);let c=(1/o-1/We.zoom)/Hi;t((a.clientX-Jt*(.5+We.shift*.5))*c,(a.clientY-rn/2)*c/Qe(We.tilt*xi))},{passive:!1});function r(a){return Math.exp(At(-a*.0014,-.45,.45))}}async function Dm(){te("logo").src=zt.logo,te("north").src=zt.north;let i=document.createElement("canvas"),e=i.getContext("webgl2",{antialias:!0,alpha:!1,powerPreference:"high-performance"});if(!e)throw new Error("WebGL 2 \u4E0D\u53EF\u7528\u3002\u8BF7\u5728 Chrome \u6216 Edge \u4E2D\u542F\u7528\u56FE\u5F62\u52A0\u901F\u3002");wr=new bo({canvas:i,context:e,antialias:!0}),ni.appendChild(i),bm(),kh(),await Fs(0),requestAnimationFrame(Yh)}Dm().catch(i=>{console.error(i),te("splash").textContent="\u52A0\u8F7D\u5931\u8D25\u3000"+i.message});})();

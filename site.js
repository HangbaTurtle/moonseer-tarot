(()=>{var te=0,ee=1,ne=2,ie=3,se=4,re=5,ae=6,oe=7;var Re=300;var ce=1e3,yt=1001,le=1002;var Ue=1006;var Ne=1008;var Fe=1009;var Oe=1023;var wt=2300,Ft=2301,Rt=2302,he=2400,ue=2401,de=2402;var Ie="",O="srgb",Pe="srgb-linear",Le="linear",Ot="srgb";var Mt=2e3,fe=2001,At=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},I=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bs=Math.PI/180,zs=180/Math.PI;function Kt(){let f=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(I[f&255]+I[f>>8&255]+I[f>>16&255]+I[f>>24&255]+"-"+I[t&255]+I[t>>8&255]+"-"+I[t>>16&15|64]+I[t>>24&255]+"-"+I[e&63|128]+I[e>>8&255]+"-"+I[e>>16&255]+I[e>>24&255]+I[n&255]+I[n>>8&255]+I[n>>16&255]+I[n>>24&255]).toLowerCase()}function D(f,t,e){return Math.max(t,Math.min(e,f))}function Be(f,t){return(f%t+t)%t}function It(f,t,e){return(1-e)*f+e*t}var z=class f{constructor(t=0,e=0){f.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(D(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},v=class f{constructor(t,e,n,i,s,r,a,o,c){f.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c)}set(t,e,n,i,s,r,a,o,c){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],h=n[7],d=n[2],u=n[5],p=n[8],m=i[0],x=i[3],_=i[6],w=i[1],A=i[4],T=i[7],M=i[2],R=i[5],b=i[8];return s[0]=r*m+a*w+o*M,s[3]=r*x+a*A+o*R,s[6]=r*_+a*T+o*b,s[1]=c*m+l*w+h*M,s[4]=c*x+l*A+h*R,s[7]=c*_+l*T+h*b,s[2]=d*m+u*w+p*M,s[5]=d*x+u*A+p*R,s[8]=d*_+u*T+p*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8];return e*r*l-e*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8],h=l*r-a*c,d=a*o-l*s,u=c*s-r*o,p=e*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=h*m,t[1]=(i*c-l*n)*m,t[2]=(a*n-i*r)*m,t[3]=d*m,t[4]=(l*e-i*o)*m,t[5]=(i*s-a*e)*m,t[6]=u*m,t[7]=(n*o-c*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+t,-i*c,i*o,-i*(-c*r+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pt.makeScale(t,e)),this}rotate(t){return this.premultiply(Pt.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pt.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pt=new v;function pe(f){return document.createElementNS("http://www.w3.org/1999/xhtml",f)}var N={enabled:!0,workingColorSpace:Pe,spaces:{},convert:function(f,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ot&&(f.r=H(f.r),f.g=H(f.g),f.b=H(f.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(f.applyMatrix3(this.spaces[t].toXYZ),f.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ot&&(f.r=tt(f.r),f.g=tt(f.g),f.b=tt(f.b))),f},fromWorkingColorSpace:function(f,t){return this.convert(f,this.workingColorSpace,t)},toWorkingColorSpace:function(f,t){return this.convert(f,t,this.workingColorSpace)},getPrimaries:function(f){return this.spaces[f].primaries},getTransfer:function(f){return f===Ie?Le:this.spaces[f].transfer},getLuminanceCoefficients:function(f,t=this.workingColorSpace){return f.fromArray(this.spaces[t].luminanceCoefficients)},define:function(f){Object.assign(this.spaces,f)},_getMatrix:function(f,t,e){return f.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(f){return this.spaces[f].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(f=this.workingColorSpace){return this.spaces[f].workingColorSpaceConfig.unpackColorSpace}};function H(f){return f<.04045?f*.0773993808:Math.pow(f*.9478672986+.0521327014,2.4)}function tt(f){return f<.0031308?f*12.92:1.055*Math.pow(f,.41666)-.055}var me=[.64,.33,.3,.6,.15,.06],ge=[.2126,.7152,.0722],_e=[.3127,.329],xe=new v().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ve=new v().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);N.define({[Pe]:{primaries:me,whitePoint:_e,transfer:Le,toXYZ:xe,fromXYZ:ve,luminanceCoefficients:ge,workingColorSpaceConfig:{unpackColorSpace:O},outputColorSpaceConfig:{drawingBufferColorSpace:O}},[O]:{primaries:me,whitePoint:_e,transfer:Ot,toXYZ:xe,fromXYZ:ve,luminanceCoefficients:ge,outputColorSpaceConfig:{drawingBufferColorSpace:O}}});var J,Bt=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{J===void 0&&(J=pe("canvas")),J.width=t.width,J.height=t.height;let n=J.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=J}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pe("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=H(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(H(e[n]/255)*255):e[n]=H(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ze=0,zt=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ze++}),this.uuid=Kt(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Lt(i[r].image)):s.push(Lt(i[r]))}else s=Lt(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Lt(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap?Bt.getDataURL(f):f.data?{data:Array.from(f.data),width:f.width,height:f.height,type:f.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ke=0,st=class f extends At{constructor(t=f.DEFAULT_IMAGE,e=f.DEFAULT_MAPPING,n=yt,i=yt,s=Ue,r=Ne,a=Oe,o=Fe,c=f.DEFAULT_ANISOTROPY,l=Ie){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ke++}),this.uuid=Kt(),this.name="",this.source=new zt(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new v,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Re)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ce:t.x=t.x-Math.floor(t.x);break;case yt:t.x=t.x<0?0:1;break;case le:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ce:t.y=t.y-Math.floor(t.y);break;case yt:t.y=t.y<0?0:1;break;case le:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};st.DEFAULT_IMAGE=null;st.DEFAULT_MAPPING=Re;st.DEFAULT_ANISOTROPY=1;var k=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],m=s[r+3];if(a===0){t[e+0]=o,t[e+1]=c,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=m;return}if(h!==m||o!==d||c!==u||l!==p){let x=1-a,_=o*d+c*u+l*p+h*m,w=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){let M=Math.sqrt(A),R=Math.atan2(M,_*w);x=Math.sin(x*R)/M,a=Math.sin(a*R)/M}let T=a*w;if(o=o*x+d*T,c=c*x+u*T,l=l*x+p*T,h=h*x+m*T,x===1-a){let M=1/Math.sqrt(o*o+c*c+l*l+h*h);o*=M,c*=M,l*=M,h*=M}}t[e]=o,t[e+1]=c,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],h=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return t[e]=a*p+l*h+o*u-c*d,t[e+1]=o*p+l*d+c*h-a*u,t[e+2]=c*p+l*u+a*d-o*h,t[e+3]=l*p-a*h-o*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,o=Math.sin,c=a(n/2),l=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"YXZ":this._x=d*l*h+c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"ZXY":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h-d*u*p;break;case"ZYX":this._x=d*l*h-c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h+d*u*p;break;case"YZX":this._x=d*l*h+c*u*p,this._y=c*u*h+d*l*p,this._z=c*l*p-d*u*h,this._w=c*l*h-d*u*p;break;case"XZY":this._x=d*l*h-c*u*p,this._y=c*u*h-d*l*p,this._z=c*l*p+d*u*h,this._w=c*l*h+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-o)*u,this._y=(s-c)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-o)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+c)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-c)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(o+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+c)/u,this._y=(o+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(D(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,o=e._y,c=e._z,l=e._w;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,a),h=Math.sin((1-e)*l)/c,d=Math.sin(e*l)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class f{constructor(t=0,e=0,n=0){f.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ye.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ye.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,o=t.w,c=2*(r*i-a*n),l=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*c+r*h-a*l,this.y=n+o*l+a*c-s*h,this.z=i+o*h+s*l-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dt.copy(this).projectOnVector(t),this.sub(Dt)}reflect(t){return this.sub(Dt.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(D(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dt=new S,ye=new k;var X=class f{constructor(t,e,n,i,s,r,a,o,c,l,h,d,u,p,m,x){f.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,o,c,l,h,d,u,p,m,x)}set(t,e,n,i,s,r,a,o,c,l,h,d,u,p,m,x){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=r,_[9]=a,_[13]=o,_[2]=c,_[6]=l,_[10]=h,_[14]=d,_[3]=u,_[7]=p,_[11]=m,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new f().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$.setFromMatrixColumn(t,0).length(),s=1/$.setFromMatrixColumn(t,1).length(),r=1/$.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*l,u=r*h,p=a*l,m=a*h;e[0]=o*l,e[4]=-o*h,e[8]=c,e[1]=u+p*c,e[5]=d-m*c,e[9]=-a*o,e[2]=m-d*c,e[6]=p+u*c,e[10]=r*o}else if(t.order==="YXZ"){let d=o*l,u=o*h,p=c*l,m=c*h;e[0]=d+m*a,e[4]=p*a-u,e[8]=r*c,e[1]=r*h,e[5]=r*l,e[9]=-a,e[2]=u*a-p,e[6]=m+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*l,u=o*h,p=c*l,m=c*h;e[0]=d-m*a,e[4]=-r*h,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*l,e[9]=m-d*a,e[2]=-r*c,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*l,u=r*h,p=a*l,m=a*h;e[0]=o*l,e[4]=p*c-u,e[8]=d*c+m,e[1]=o*h,e[5]=m*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,u=r*c,p=a*o,m=a*c;e[0]=o*l,e[4]=m-d*h,e[8]=p*h+u,e[1]=h,e[5]=r*l,e[9]=-a*l,e[2]=-c*l,e[6]=u*h+p,e[10]=d-m*h}else if(t.order==="XZY"){let d=r*o,u=r*c,p=a*o,m=a*c;e[0]=o*l,e[4]=-h,e[8]=c*l,e[1]=d*h+m,e[5]=r*l,e[9]=u*h-p,e[2]=p*h-u,e[6]=a*l,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ve,t,He)}lookAt(t,e,n){let i=this.elements;return U.subVectors(t,e),U.lengthSq()===0&&(U.z=1),U.normalize(),G.crossVectors(n,U),G.lengthSq()===0&&(Math.abs(n.z)===1?U.x+=1e-4:U.z+=1e-4,U.normalize(),G.crossVectors(n,U)),G.normalize(),St.crossVectors(U,G),i[0]=G.x,i[4]=St.x,i[8]=U.x,i[1]=G.y,i[5]=St.y,i[9]=U.y,i[2]=G.z,i[6]=St.z,i[10]=U.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],h=n[5],d=n[9],u=n[13],p=n[2],m=n[6],x=n[10],_=n[14],w=n[3],A=n[7],T=n[11],M=n[15],R=i[0],b=i[4],at=i[8],ot=i[12],ct=i[1],lt=i[5],ht=i[9],ut=i[13],dt=i[2],ft=i[6],pt=i[10],mt=i[14],gt=i[3],_t=i[7],xt=i[11],vt=i[15];return s[0]=r*R+a*ct+o*dt+c*gt,s[4]=r*b+a*lt+o*ft+c*_t,s[8]=r*at+a*ht+o*pt+c*xt,s[12]=r*ot+a*ut+o*mt+c*vt,s[1]=l*R+h*ct+d*dt+u*gt,s[5]=l*b+h*lt+d*ft+u*_t,s[9]=l*at+h*ht+d*pt+u*xt,s[13]=l*ot+h*ut+d*mt+u*vt,s[2]=p*R+m*ct+x*dt+_*gt,s[6]=p*b+m*lt+x*ft+_*_t,s[10]=p*at+m*ht+x*pt+_*xt,s[14]=p*ot+m*ut+x*mt+_*vt,s[3]=w*R+A*ct+T*dt+M*gt,s[7]=w*b+A*lt+T*ft+M*_t,s[11]=w*at+A*ht+T*pt+M*xt,s[15]=w*ot+A*ut+T*mt+M*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],c=t[13],l=t[2],h=t[6],d=t[10],u=t[14],p=t[3],m=t[7],x=t[11],_=t[15];return p*(+s*o*h-i*c*h-s*a*d+n*c*d+i*a*u-n*o*u)+m*(+e*o*u-e*c*d+s*r*d-i*r*u+i*c*l-s*o*l)+x*(+e*c*h-e*a*u-s*r*h+n*r*u+s*a*l-n*c*l)+_*(-i*a*l-e*o*h+e*a*d+i*r*h-n*r*d+n*o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],l=t[8],h=t[9],d=t[10],u=t[11],p=t[12],m=t[13],x=t[14],_=t[15],w=h*x*c-m*d*c+m*o*u-a*x*u-h*o*_+a*d*_,A=p*d*c-l*x*c-p*o*u+r*x*u+l*o*_-r*d*_,T=l*m*c-p*h*c+p*a*u-r*m*u-l*a*_+r*h*_,M=p*h*o-l*m*o-p*a*d+r*m*d+l*a*x-r*h*x,R=e*w+n*A+i*T+s*M;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/R;return t[0]=w*b,t[1]=(m*d*s-h*x*s-m*i*u+n*x*u+h*i*_-n*d*_)*b,t[2]=(a*x*s-m*o*s+m*i*c-n*x*c-a*i*_+n*o*_)*b,t[3]=(h*o*s-a*d*s-h*i*c+n*d*c+a*i*u-n*o*u)*b,t[4]=A*b,t[5]=(l*x*s-p*d*s+p*i*u-e*x*u-l*i*_+e*d*_)*b,t[6]=(p*o*s-r*x*s-p*i*c+e*x*c+r*i*_-e*o*_)*b,t[7]=(r*d*s-l*o*s+l*i*c-e*d*c-r*i*u+e*o*u)*b,t[8]=T*b,t[9]=(p*h*s-l*m*s-p*n*u+e*m*u+l*n*_-e*h*_)*b,t[10]=(r*m*s-p*a*s+p*n*c-e*m*c-r*n*_+e*a*_)*b,t[11]=(l*a*s-r*h*s-l*n*c+e*h*c+r*n*u-e*a*u)*b,t[12]=M*b,t[13]=(l*m*i-p*h*i+p*n*d-e*m*d-l*n*x+e*h*x)*b,t[14]=(p*a*i-r*m*i-p*n*o+e*m*o+r*n*x-e*a*x)*b,t[15]=(r*h*i-l*a*i+l*n*o-e*h*o-r*n*d+e*a*d)*b,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,o=t.z,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,c=s+s,l=r+r,h=a+a,d=s*c,u=s*l,p=s*h,m=r*l,x=r*h,_=a*h,w=o*c,A=o*l,T=o*h,M=n.x,R=n.y,b=n.z;return i[0]=(1-(m+_))*M,i[1]=(u+T)*M,i[2]=(p-A)*M,i[3]=0,i[4]=(u-T)*R,i[5]=(1-(d+_))*R,i[6]=(x+w)*R,i[7]=0,i[8]=(p+A)*b,i[9]=(x-w)*b,i[10]=(1-(d+m))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=$.set(i[0],i[1],i[2]).length(),r=$.set(i[4],i[5],i[6]).length(),a=$.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],F.copy(this);let c=1/s,l=1/r,h=1/a;return F.elements[0]*=c,F.elements[1]*=c,F.elements[2]*=c,F.elements[4]*=l,F.elements[5]*=l,F.elements[6]*=l,F.elements[8]*=h,F.elements[9]*=h,F.elements[10]*=h,e.setFromRotationMatrix(F),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=Mt){let o=this.elements,c=2*s/(e-t),l=2*s/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i),u,p;if(a===Mt)u=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===fe)u=-r/(r-s),p=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=l,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=u,o[14]=p,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=Mt){let o=this.elements,c=1/(e-t),l=1/(n-i),h=1/(r-s),d=(e+t)*c,u=(n+i)*l,p,m;if(a===Mt)p=(r+s)*h,m=-2*h;else if(a===fe)p=s*h,m=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-u,o[2]=0,o[6]=0,o[10]=m,o[14]=-p,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$=new S,F=new X,Ve=new S(0,0,0),He=new S(1,1,1),G=new S,St=new S,U=new S,Me=new X,Se=new k,et=class f{constructor(t=0,e=0,n=0,i=f.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(D(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-D(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(D(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-D(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(D(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-D(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Me.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Me,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Se.setFromEuler(this),this.setFromQuaternion(Se,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};et.DEFAULT_ORDER="XYZ";var kt=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ge=0,be=new S,K=new k,V=new X,bt=new S,it=new S,We=new S,Xe=new k,Ee=new S(1,0,0),Te=new S(0,1,0),we=new S(0,0,1),Ae={type:"added"},qe={type:"removed"},Q={type:"childadded",child:null},Ut={type:"childremoved",child:null},rt=class f extends At{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ge++}),this.uuid=Kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=f.DEFAULT_UP.clone();let t=new S,e=new et,n=new k,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new X},normalMatrix:{value:new v}}),this.matrix=new X,this.matrixWorld=new X,this.matrixAutoUpdate=f.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=f.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return K.setFromAxisAngle(t,e),this.quaternion.multiply(K),this}rotateOnWorldAxis(t,e){return K.setFromAxisAngle(t,e),this.quaternion.premultiply(K),this}rotateX(t){return this.rotateOnAxis(Ee,t)}rotateY(t){return this.rotateOnAxis(Te,t)}rotateZ(t){return this.rotateOnAxis(we,t)}translateOnAxis(t,e){return be.copy(t).applyQuaternion(this.quaternion),this.position.add(be.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ee,t)}translateY(t){return this.translateOnAxis(Te,t)}translateZ(t){return this.translateOnAxis(we,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(V.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bt.copy(t):bt.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),it.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?V.lookAt(it,bt,this.up):V.lookAt(bt,it,this.up),this.quaternion.setFromRotationMatrix(V),i&&(V.extractRotation(i.matrixWorld),K.setFromRotationMatrix(V),this.quaternion.premultiply(K.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ae),Q.child=t,this.dispatchEvent(Q),Q.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qe),Ut.child=t,this.dispatchEvent(Ut),Ut.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),V.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),V.multiply(t.parent.matrixWorld)),t.applyMatrix4(V),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ae),Q.child=t,this.dispatchEvent(Q),Q.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(it,t,We),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(it,Xe,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let h=o[c];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),c=r(t.textures),l=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};rt.DEFAULT_UP=new S(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var De={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},W={h:0,s:0,l:0},Et={h:0,s:0,l:0};function Nt(f,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?f+(t-f)*6*e:e<1/2?t:e<2/3?f+(t-f)*6*(2/3-e):f}var C=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=O){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,N.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=N.workingColorSpace){return this.r=t,this.g=e,this.b=n,N.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=N.workingColorSpace){if(t=Be(t,1),e=D(e,0,1),n=D(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Nt(r,s,t+1/3),this.g=Nt(r,s,t),this.b=Nt(r,s,t-1/3)}return N.toWorkingColorSpace(this,i),this}setStyle(t,e=O){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=O){let n=De[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=H(t.r),this.g=H(t.g),this.b=H(t.b),this}copyLinearToSRGB(t){return this.r=tt(t.r),this.g=tt(t.g),this.b=tt(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=O){return N.fromWorkingColorSpace(P.copy(this),t),Math.round(D(P.r*255,0,255))*65536+Math.round(D(P.g*255,0,255))*256+Math.round(D(P.b*255,0,255))}getHexString(t=O){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=N.workingColorSpace){N.fromWorkingColorSpace(P.copy(this),e);let n=P.r,i=P.g,s=P.b,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let h=r-a;switch(c=l<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=c,t.l=l,t}getRGB(t,e=N.workingColorSpace){return N.fromWorkingColorSpace(P.copy(this),e),t.r=P.r,t.g=P.g,t.b=P.b,t}getStyle(t=O){N.fromWorkingColorSpace(P.copy(this),t);let e=P.r,n=P.g,i=P.b;return t!==O?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(W),this.setHSL(W.h+t,W.s+e,W.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(W),t.getHSL(Et);let n=It(W.h,Et.h,e),i=It(W.s,Et.s,e),s=It(W.l,Et.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},P=new C;C.NAMES=De;function Ye(f){let t={};for(let e in f){t[e]={};for(let n in f[e]){let i=f[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function L(f){let t={};for(let e=0;e<f.length;e++){let n=Ye(f[e]);for(let i in n)t[i]=n[i]}return t}var Ze=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Je=`#ifdef USE_ALPHAHASH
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
#endif`,$e=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ke=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qe=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,je=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tn=`#ifdef USE_AOMAP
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
#endif`,en=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nn=`#ifdef USE_BATCHING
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
#endif`,sn=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rn=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,an=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,on=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cn=`#ifdef USE_IRIDESCENCE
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
#endif`,ln=`#ifdef USE_BUMPMAP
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
#endif`,hn=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,un=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dn=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fn=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pn=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mn=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gn=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_n=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xn=`#define PI 3.141592653589793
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
} // validated`,vn=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yn=`vec3 transformedNormal = objectNormal;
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
#endif`,Mn=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sn=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bn=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,En=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tn="gl_FragColor = linearToOutputTexel( gl_FragColor );",wn=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,An=`#ifdef USE_ENVMAP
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
#endif`,Cn=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rn=`#ifdef USE_ENVMAP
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
#endif`,In=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pn=`#ifdef USE_ENVMAP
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
#endif`,Ln=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dn=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Un=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nn=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fn=`#ifdef USE_GRADIENTMAP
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
}`,On=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bn=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kn=`uniform bool receiveShadow;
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
#endif`,Vn=`#ifdef USE_ENVMAP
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
#endif`,Hn=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wn=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xn=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qn=`PhysicalMaterial material;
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
#endif`,Yn=`struct PhysicalMaterial {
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
}`,Zn=`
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
#endif`,Jn=`#if defined( RE_IndirectDiffuse )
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
#endif`,$n=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kn=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qn=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jn=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ti=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ei=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ni=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ii=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,si=`#if defined( USE_POINTS_UV )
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
#endif`,ri=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ai=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oi=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ci=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,li=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hi=`#ifdef USE_MORPHTARGETS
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
#endif`,ui=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,di=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fi=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pi=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mi=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gi=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_i=`#ifdef USE_NORMALMAP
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
#endif`,xi=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vi=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yi=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mi=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Si=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bi=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ei=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ti=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wi=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ai=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ci=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ri=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ii=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Pi=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Li=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Di=`float getShadowMask() {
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
}`,Ui=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ni=`#ifdef USE_SKINNING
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
#endif`,Fi=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oi=`#ifdef USE_SKINNING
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
#endif`,Bi=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zi=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ki=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vi=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hi=`#ifdef USE_TRANSMISSION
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
#endif`,Gi=`#ifdef USE_TRANSMISSION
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
#endif`,Wi=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xi=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qi=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yi=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zi=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ji=`uniform sampler2D t2D;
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
}`,$i=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ki=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qi=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ji=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ts=`#include <common>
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
}`,es=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ns=`#define DISTANCE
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
}`,is=`#define DISTANCE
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
}`,ss=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rs=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,as=`uniform float scale;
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
}`,os=`uniform vec3 diffuse;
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
}`,cs=`#include <common>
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
}`,ls=`uniform vec3 diffuse;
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
}`,hs=`#define LAMBERT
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
}`,us=`#define LAMBERT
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
}`,ds=`#define MATCAP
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
}`,fs=`#define MATCAP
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
}`,ps=`#define NORMAL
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
}`,ms=`#define NORMAL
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
}`,gs=`#define PHONG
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
}`,_s=`#define PHONG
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
}`,xs=`#define STANDARD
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
}`,vs=`#define STANDARD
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
}`,ys=`#define TOON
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
}`,Ms=`#define TOON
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
}`,Ss=`uniform float size;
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
}`,bs=`uniform vec3 diffuse;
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
}`,Es=`#include <common>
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
}`,Ts=`uniform vec3 color;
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
}`,ws=`uniform float rotation;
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
}`,As=`uniform vec3 diffuse;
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
}`,y={alphahash_fragment:Ze,alphahash_pars_fragment:Je,alphamap_fragment:$e,alphamap_pars_fragment:Ke,alphatest_fragment:Qe,alphatest_pars_fragment:je,aomap_fragment:tn,aomap_pars_fragment:en,batching_pars_vertex:nn,batching_vertex:sn,begin_vertex:rn,beginnormal_vertex:an,bsdfs:on,iridescence_fragment:cn,bumpmap_pars_fragment:ln,clipping_planes_fragment:hn,clipping_planes_pars_fragment:un,clipping_planes_pars_vertex:dn,clipping_planes_vertex:fn,color_fragment:pn,color_pars_fragment:mn,color_pars_vertex:gn,color_vertex:_n,common:xn,cube_uv_reflection_fragment:vn,defaultnormal_vertex:yn,displacementmap_pars_vertex:Mn,displacementmap_vertex:Sn,emissivemap_fragment:bn,emissivemap_pars_fragment:En,colorspace_fragment:Tn,colorspace_pars_fragment:wn,envmap_fragment:An,envmap_common_pars_fragment:Cn,envmap_pars_fragment:Rn,envmap_pars_vertex:In,envmap_physical_pars_fragment:Vn,envmap_vertex:Pn,fog_vertex:Ln,fog_pars_vertex:Dn,fog_fragment:Un,fog_pars_fragment:Nn,gradientmap_pars_fragment:Fn,lightmap_pars_fragment:On,lights_lambert_fragment:Bn,lights_lambert_pars_fragment:zn,lights_pars_begin:kn,lights_toon_fragment:Hn,lights_toon_pars_fragment:Gn,lights_phong_fragment:Wn,lights_phong_pars_fragment:Xn,lights_physical_fragment:qn,lights_physical_pars_fragment:Yn,lights_fragment_begin:Zn,lights_fragment_maps:Jn,lights_fragment_end:$n,logdepthbuf_fragment:Kn,logdepthbuf_pars_fragment:Qn,logdepthbuf_pars_vertex:jn,logdepthbuf_vertex:ti,map_fragment:ei,map_pars_fragment:ni,map_particle_fragment:ii,map_particle_pars_fragment:si,metalnessmap_fragment:ri,metalnessmap_pars_fragment:ai,morphinstance_vertex:oi,morphcolor_vertex:ci,morphnormal_vertex:li,morphtarget_pars_vertex:hi,morphtarget_vertex:ui,normal_fragment_begin:di,normal_fragment_maps:fi,normal_pars_fragment:pi,normal_pars_vertex:mi,normal_vertex:gi,normalmap_pars_fragment:_i,clearcoat_normal_fragment_begin:xi,clearcoat_normal_fragment_maps:vi,clearcoat_pars_fragment:yi,iridescence_pars_fragment:Mi,opaque_fragment:Si,packing:bi,premultiplied_alpha_fragment:Ei,project_vertex:Ti,dithering_fragment:wi,dithering_pars_fragment:Ai,roughnessmap_fragment:Ci,roughnessmap_pars_fragment:Ri,shadowmap_pars_fragment:Ii,shadowmap_pars_vertex:Pi,shadowmap_vertex:Li,shadowmask_pars_fragment:Di,skinbase_vertex:Ui,skinning_pars_vertex:Ni,skinning_vertex:Fi,skinnormal_vertex:Oi,specularmap_fragment:Bi,specularmap_pars_fragment:zi,tonemapping_fragment:ki,tonemapping_pars_fragment:Vi,transmission_fragment:Hi,transmission_pars_fragment:Gi,uv_pars_fragment:Wi,uv_pars_vertex:Xi,uv_vertex:qi,worldpos_vertex:Yi,background_vert:Zi,background_frag:Ji,backgroundCube_vert:$i,backgroundCube_frag:Ki,cube_vert:Qi,cube_frag:ji,depth_vert:ts,depth_frag:es,distanceRGBA_vert:ns,distanceRGBA_frag:is,equirect_vert:ss,equirect_frag:rs,linedashed_vert:as,linedashed_frag:os,meshbasic_vert:cs,meshbasic_frag:ls,meshlambert_vert:hs,meshlambert_frag:us,meshmatcap_vert:ds,meshmatcap_frag:fs,meshnormal_vert:ps,meshnormal_frag:ms,meshphong_vert:gs,meshphong_frag:_s,meshphysical_vert:xs,meshphysical_frag:vs,meshtoon_vert:ys,meshtoon_frag:Ms,points_vert:Ss,points_frag:bs,shadow_vert:Es,shadow_frag:Ts,sprite_vert:ws,sprite_frag:As},g={common:{diffuse:{value:new C(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new v}},envmap:{envMap:{value:null},envMapRotation:{value:new v},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new v}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new v}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new v},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new v},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new v},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new v}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new v}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new v}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new C(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new C(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0},uvTransform:{value:new v}},sprite:{diffuse:{value:new C(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new v},alphaMap:{value:null},alphaMapTransform:{value:new v},alphaTest:{value:0}}},Ce={basic:{uniforms:L([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.fog]),vertexShader:y.meshbasic_vert,fragmentShader:y.meshbasic_frag},lambert:{uniforms:L([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.fog,g.lights,{emissive:{value:new C(0)}}]),vertexShader:y.meshlambert_vert,fragmentShader:y.meshlambert_frag},phong:{uniforms:L([g.common,g.specularmap,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.fog,g.lights,{emissive:{value:new C(0)},specular:{value:new C(1118481)},shininess:{value:30}}]),vertexShader:y.meshphong_vert,fragmentShader:y.meshphong_frag},standard:{uniforms:L([g.common,g.envmap,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.roughnessmap,g.metalnessmap,g.fog,g.lights,{emissive:{value:new C(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:y.meshphysical_vert,fragmentShader:y.meshphysical_frag},toon:{uniforms:L([g.common,g.aomap,g.lightmap,g.emissivemap,g.bumpmap,g.normalmap,g.displacementmap,g.gradientmap,g.fog,g.lights,{emissive:{value:new C(0)}}]),vertexShader:y.meshtoon_vert,fragmentShader:y.meshtoon_frag},matcap:{uniforms:L([g.common,g.bumpmap,g.normalmap,g.displacementmap,g.fog,{matcap:{value:null}}]),vertexShader:y.meshmatcap_vert,fragmentShader:y.meshmatcap_frag},points:{uniforms:L([g.points,g.fog]),vertexShader:y.points_vert,fragmentShader:y.points_frag},dashed:{uniforms:L([g.common,g.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:y.linedashed_vert,fragmentShader:y.linedashed_frag},depth:{uniforms:L([g.common,g.displacementmap]),vertexShader:y.depth_vert,fragmentShader:y.depth_frag},normal:{uniforms:L([g.common,g.bumpmap,g.normalmap,g.displacementmap,{opacity:{value:1}}]),vertexShader:y.meshnormal_vert,fragmentShader:y.meshnormal_frag},sprite:{uniforms:L([g.sprite,g.fog]),vertexShader:y.sprite_vert,fragmentShader:y.sprite_frag},background:{uniforms:{uvTransform:{value:new v},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:y.background_vert,fragmentShader:y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new v}},vertexShader:y.backgroundCube_vert,fragmentShader:y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:y.cube_vert,fragmentShader:y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:y.equirect_vert,fragmentShader:y.equirect_frag},distanceRGBA:{uniforms:L([g.common,g.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:y.distanceRGBA_vert,fragmentShader:y.distanceRGBA_frag},shadow:{uniforms:L([g.lights,g.fog,{color:{value:new C(0)},opacity:{value:1}}]),vertexShader:y.shadow_vert,fragmentShader:y.shadow_frag}};Ce.physical={uniforms:L([Ce.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new v},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new v},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new v},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new v},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new v},sheen:{value:0},sheenColor:{value:new C(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new v},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new v},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new v},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new v},attenuationDistance:{value:0},attenuationColor:{value:new C(0)},specularColor:{value:new C(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new v},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new v},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new v}}]),vertexShader:y.meshphysical_vert,fragmentShader:y.meshphysical_frag};var q=(1+Math.sqrt(5))/2,j=1/q,ks=[new S(-q,j,0),new S(q,j,0),new S(-j,0,q),new S(j,0,q),new S(0,q,-j),new S(0,q,j),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];var Vs=new Float32Array(16),Hs=new Float32Array(9),Gs=new Float32Array(4);var Ws={[te]:ee,[ne]:ae,[se]:oe,[ie]:re,[ee]:te,[ae]:ne,[oe]:se,[re]:ie};function Tt(f,t,e){return!f||!e&&f.constructor===t?f:typeof t.BYTES_PER_ELEMENT=="number"?new t(f):Array.prototype.slice.call(f)}function Cs(f){return ArrayBuffer.isView(f)&&!(f instanceof DataView)}var nt=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vt=class extends nt{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:he,endingEnd:he}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ue:s=t,a=2*e-n;break;case de:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case ue:r=t,o=2*n-e;break;case de:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,_=-d*x+2*d*m-d*p,w=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,A=(-1-u)*x+(1.5+u)*m+.5*p,T=u*x-u*m;for(let M=0;M!==a;++M)s[M]=_*r[l+M]+w*r[c+M]+A*r[o+M]+T*r[h+M];return s}},Ht=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,l=(n-e)/(i-e),h=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*h+r[o+d]*l;return s}},Gt=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},B=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tt(e,this.TimeBufferType),this.values=Tt(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tt(t.times,Array),values:Tt(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gt(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ht(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vt(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wt:e=this.InterpolantFactoryMethodDiscrete;break;case Ft:e=this.InterpolantFactoryMethodLinear;break;case Rt:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wt;case this.InterpolantFactoryMethodLinear:return Ft;case this.InterpolantFactoryMethodSmooth:return Rt}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0&&Cs(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Rt,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=t[a],l=t[a+1];if(c!==l&&(a!==1||c!==t[0]))if(i)o=!0;else{let h=a*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let m=e[h+p];if(m!==e[d+p]||m!==e[u+p]){o=!0;break}}}if(o){if(a!==r){t[r]=t[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};B.prototype.TimeBufferType=Float32Array;B.prototype.ValueBufferType=Float32Array;B.prototype.DefaultInterpolation=Ft;var Y=class extends B{constructor(t,e,n){super(t,e,n)}};Y.prototype.ValueTypeName="bool";Y.prototype.ValueBufferType=Array;Y.prototype.DefaultInterpolation=wt;Y.prototype.InterpolantFactoryMethodLinear=void 0;Y.prototype.InterpolantFactoryMethodSmooth=void 0;var Wt=class extends B{};Wt.prototype.ValueTypeName="color";var Xt=class extends B{};Xt.prototype.ValueTypeName="number";var qt=class extends nt{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),c=t*a;for(let l=c+a;c!==l;c+=4)k.slerpFlat(s,0,r,c-a,r,c,o);return s}},Ct=class extends B{InterpolantFactoryMethodLinear(t){return new qt(this.times,this.values,this.getValueSize(),t)}};Ct.prototype.ValueTypeName="quaternion";Ct.prototype.InterpolantFactoryMethodSmooth=void 0;var Z=class extends B{constructor(t,e,n){super(t,e,n)}};Z.prototype.ValueTypeName="string";Z.prototype.ValueBufferType=Array;Z.prototype.DefaultInterpolation=wt;Z.prototype.InterpolantFactoryMethodLinear=void 0;Z.prototype.InterpolantFactoryMethodSmooth=void 0;var Yt=class extends B{};Yt.prototype.ValueTypeName="vector";var Zt=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,a),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,h){return c.push(l,h),this},this.removeHandler=function(l){let h=c.indexOf(l);return h!==-1&&c.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],p=c[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return p}return null}}},Rs=new Zt,Jt=class{constructor(t){this.manager=t!==void 0?t:Rs,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jt.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qt="\\[\\]\\.:\\/",Is=new RegExp("["+Qt+"]","g"),jt="[^"+Qt+"]",Ps="[^"+Qt.replace("\\.","")+"]",Ls=/((?:WC+[\/:])*)/.source.replace("WC",jt),Ds=/(WCOD+)?/.source.replace("WCOD",Ps),Us=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jt),Ns=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jt),Fs=new RegExp("^"+Ls+Ds+Us+Ns+"$"),Os=["material","materials","bones","map"],$t=class{constructor(t,e,n){let i=n||E.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},E=class f{constructor(t,e,n){this.path=e,this.parsedPath=n||f.parseTrackName(e),this.node=f.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new f.Composite(t,e,n):new f(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Is,"")}static parseTrackName(t){let e=Fs.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Os.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=f.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};E.Composite=$t;E.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};E.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};E.prototype.GetterByBindingType=[E.prototype._getValue_direct,E.prototype._getValue_array,E.prototype._getValue_arrayElement,E.prototype._getValue_toArray];E.prototype.SetterByBindingTypeAndVersioning=[[E.prototype._setValue_direct,E.prototype._setValue_direct_setNeedsUpdate,E.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[E.prototype._setValue_array,E.prototype._setValue_array_setNeedsUpdate,E.prototype._setValue_array_setMatrixWorldNeedsUpdate],[E.prototype._setValue_arrayElement,E.prototype._setValue_arrayElement_setNeedsUpdate,E.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[E.prototype._setValue_fromArray,E.prototype._setValue_fromArray_setNeedsUpdate,E.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xs=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");globalThis.THREE={Color:C,Euler:et,Quaternion:k,Vector3:S};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

var e2=Object.defineProperty;var n2=(He,ne,G0)=>ne in He?e2(He,ne,{enumerable:!0,configurable:!0,writable:!0,value:G0}):He[ne]=G0;var Ss=(He,ne,G0)=>n2(He,typeof ne!="symbol"?ne+"":ne,G0);(function(){"use strict";var He={exports:{}},ne={};var G0;function d1(){if(G0)return ne;G0=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.fragment");function c(s,u,h){var f=null;if(h!==void 0&&(f=""+h),u.key!==void 0&&(f=""+u.key),"key"in u){h={};for(var y in u)y!=="key"&&(h[y]=u[y])}else h=u;return u=h.ref,{$$typeof:l,type:s,key:f,ref:u!==void 0?u:null,props:h}}return ne.Fragment=o,ne.jsx=c,ne.jsxs=c,ne}var zc;function h1(){return zc||(zc=1,He.exports=d1()),He.exports}var d=h1(),ks={exports:{}},Ya={};var Ac;function m1(){if(Ac)return Ya;Ac=1;var l=Symbol.for("react.transitional.element"),o=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),f=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),k=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),w=Symbol.iterator;function S(j){return j===null||typeof j!="object"?null:(j=w&&j[w]||j["@@iterator"],typeof j=="function"?j:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},p=Object.assign,E={};function A(j,R,V){this.props=j,this.context=R,this.refs=E,this.updater=V||b}A.prototype.isReactComponent={},A.prototype.setState=function(j,R){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,R,"setState")},A.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function M(){}M.prototype=A.prototype;function T(j,R,V){this.props=j,this.context=R,this.refs=E,this.updater=V||b}var q=T.prototype=new M;q.constructor=T,p(q,A.prototype),q.isPureReactComponent=!0;var O=Array.isArray;function _(){}var H={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function Y(j,R,V){var ea=V.ref;return{$$typeof:l,type:j,key:R,ref:ea!==void 0?ea:null,props:V}}function I(j,R){return Y(j.type,R,j.props)}function J(j){return typeof j=="object"&&j!==null&&j.$$typeof===l}function G(j){var R={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(V){return R[V]})}var F=/\/+/g;function K(j,R){return typeof j=="object"&&j!==null&&j.key!=null?G(""+j.key):R.toString(36)}function L(j){switch(j.status){case"fulfilled":return j.value;case"rejected":throw j.reason;default:switch(typeof j.status=="string"?j.then(_,_):(j.status="pending",j.then(function(R){j.status==="pending"&&(j.status="fulfilled",j.value=R)},function(R){j.status==="pending"&&(j.status="rejected",j.reason=R)})),j.status){case"fulfilled":return j.value;case"rejected":throw j.reason}}throw j}function $(j,R,V,ea,da){var ya=typeof j;(ya==="undefined"||ya==="boolean")&&(j=null);var ma=!1;if(j===null)ma=!0;else switch(ya){case"bigint":case"string":case"number":ma=!0;break;case"object":switch(j.$$typeof){case l:case o:ma=!0;break;case k:return ma=j._init,$(ma(j._payload),R,V,ea,da)}}if(ma)return da=da(j),ma=ea===""?"."+K(j,0):ea,O(da)?(V="",ma!=null&&(V=ma.replace(F,"$&/")+"/"),$(da,R,V,"",function(Aa){return Aa})):da!=null&&(J(da)&&(da=I(da,V+(da.key==null||j&&j.key===da.key?"":(""+da.key).replace(F,"$&/")+"/")+ma)),R.push(da)),1;ma=0;var ka=ea===""?".":ea+":";if(O(j))for(var wa=0;wa<j.length;wa++)ea=j[wa],ya=ka+K(ea,wa),ma+=$(ea,R,V,ya,da);else if(wa=S(j),typeof wa=="function")for(j=wa.call(j),wa=0;!(ea=j.next()).done;)ea=ea.value,ya=ka+K(ea,wa++),ma+=$(ea,R,V,ya,da);else if(ya==="object"){if(typeof j.then=="function")return $(L(j),R,V,ea,da);throw R=String(j),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.")}return ma}function N(j,R,V){if(j==null)return j;var ea=[],da=0;return $(j,ea,"","",function(ya){return R.call(V,ya,da++)}),ea}function D(j){if(j._status===-1){var R=j._result;R=R(),R.then(function(V){(j._status===0||j._status===-1)&&(j._status=1,j._result=V)},function(V){(j._status===0||j._status===-1)&&(j._status=2,j._result=V)}),j._status===-1&&(j._status=0,j._result=R)}if(j._status===1)return j._result.default;throw j._result}var P=typeof reportError=="function"?reportError:function(j){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var R=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof j=="object"&&j!==null&&typeof j.message=="string"?String(j.message):String(j),error:j});if(!window.dispatchEvent(R))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",j);return}console.error(j)},ia={map:N,forEach:function(j,R,V){N(j,function(){R.apply(this,arguments)},V)},count:function(j){var R=0;return N(j,function(){R++}),R},toArray:function(j){return N(j,function(R){return R})||[]},only:function(j){if(!J(j))throw Error("React.Children.only expected to receive a single React element child.");return j}};return Ya.Activity=v,Ya.Children=ia,Ya.Component=A,Ya.Fragment=c,Ya.Profiler=u,Ya.PureComponent=T,Ya.StrictMode=s,Ya.Suspense=g,Ya.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,Ya.__COMPILER_RUNTIME={__proto__:null,c:function(j){return H.H.useMemoCache(j)}},Ya.cache=function(j){return function(){return j.apply(null,arguments)}},Ya.cacheSignal=function(){return null},Ya.cloneElement=function(j,R,V){if(j==null)throw Error("The argument must be a React element, but you passed "+j+".");var ea=p({},j.props),da=j.key;if(R!=null)for(ya in R.key!==void 0&&(da=""+R.key),R)!U.call(R,ya)||ya==="key"||ya==="__self"||ya==="__source"||ya==="ref"&&R.ref===void 0||(ea[ya]=R[ya]);var ya=arguments.length-2;if(ya===1)ea.children=V;else if(1<ya){for(var ma=Array(ya),ka=0;ka<ya;ka++)ma[ka]=arguments[ka+2];ea.children=ma}return Y(j.type,da,ea)},Ya.createContext=function(j){return j={$$typeof:f,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null},j.Provider=j,j.Consumer={$$typeof:h,_context:j},j},Ya.createElement=function(j,R,V){var ea,da={},ya=null;if(R!=null)for(ea in R.key!==void 0&&(ya=""+R.key),R)U.call(R,ea)&&ea!=="key"&&ea!=="__self"&&ea!=="__source"&&(da[ea]=R[ea]);var ma=arguments.length-2;if(ma===1)da.children=V;else if(1<ma){for(var ka=Array(ma),wa=0;wa<ma;wa++)ka[wa]=arguments[wa+2];da.children=ka}if(j&&j.defaultProps)for(ea in ma=j.defaultProps,ma)da[ea]===void 0&&(da[ea]=ma[ea]);return Y(j,ya,da)},Ya.createRef=function(){return{current:null}},Ya.forwardRef=function(j){return{$$typeof:y,render:j}},Ya.isValidElement=J,Ya.lazy=function(j){return{$$typeof:k,_payload:{_status:-1,_result:j},_init:D}},Ya.memo=function(j,R){return{$$typeof:m,type:j,compare:R===void 0?null:R}},Ya.startTransition=function(j){var R=H.T,V={};H.T=V;try{var ea=j(),da=H.S;da!==null&&da(V,ea),typeof ea=="object"&&ea!==null&&typeof ea.then=="function"&&ea.then(_,P)}catch(ya){P(ya)}finally{R!==null&&V.types!==null&&(R.types=V.types),H.T=R}},Ya.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},Ya.use=function(j){return H.H.use(j)},Ya.useActionState=function(j,R,V){return H.H.useActionState(j,R,V)},Ya.useCallback=function(j,R){return H.H.useCallback(j,R)},Ya.useContext=function(j){return H.H.useContext(j)},Ya.useDebugValue=function(){},Ya.useDeferredValue=function(j,R){return H.H.useDeferredValue(j,R)},Ya.useEffect=function(j,R){return H.H.useEffect(j,R)},Ya.useEffectEvent=function(j){return H.H.useEffectEvent(j)},Ya.useId=function(){return H.H.useId()},Ya.useImperativeHandle=function(j,R,V){return H.H.useImperativeHandle(j,R,V)},Ya.useInsertionEffect=function(j,R){return H.H.useInsertionEffect(j,R)},Ya.useLayoutEffect=function(j,R){return H.H.useLayoutEffect(j,R)},Ya.useMemo=function(j,R){return H.H.useMemo(j,R)},Ya.useOptimistic=function(j,R){return H.H.useOptimistic(j,R)},Ya.useReducer=function(j,R,V){return H.H.useReducer(j,R,V)},Ya.useRef=function(j){return H.H.useRef(j)},Ya.useState=function(j){return H.H.useState(j)},Ya.useSyncExternalStore=function(j,R,V){return H.H.useSyncExternalStore(j,R,V)},Ya.useTransition=function(){return H.H.useTransition()},Ya.version="19.2.5",Ya}var $c;function js(){return $c||($c=1,ks.exports=m1()),ks.exports}var Q=js(),Ms={exports:{}},kl={},zs={exports:{}},As={};var Ec;function p1(){return Ec||(Ec=1,(function(l){function o($,N){var D=$.length;$.push(N);a:for(;0<D;){var P=D-1>>>1,ia=$[P];if(0<u(ia,N))$[P]=N,$[D]=ia,D=P;else break a}}function c($){return $.length===0?null:$[0]}function s($){if($.length===0)return null;var N=$[0],D=$.pop();if(D!==N){$[0]=D;a:for(var P=0,ia=$.length,j=ia>>>1;P<j;){var R=2*(P+1)-1,V=$[R],ea=R+1,da=$[ea];if(0>u(V,D))ea<ia&&0>u(da,V)?($[P]=da,$[ea]=D,P=ea):($[P]=V,$[R]=D,P=R);else if(ea<ia&&0>u(da,D))$[P]=da,$[ea]=D,P=ea;else break a}}return N}function u($,N){var D=$.sortIndex-N.sortIndex;return D!==0?D:$.id-N.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var h=performance;l.unstable_now=function(){return h.now()}}else{var f=Date,y=f.now();l.unstable_now=function(){return f.now()-y}}var g=[],m=[],k=1,v=null,w=3,S=!1,b=!1,p=!1,E=!1,A=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,T=typeof setImmediate<"u"?setImmediate:null;function q($){for(var N=c(m);N!==null;){if(N.callback===null)s(m);else if(N.startTime<=$)s(m),N.sortIndex=N.expirationTime,o(g,N);else break;N=c(m)}}function O($){if(p=!1,q($),!b)if(c(g)!==null)b=!0,_||(_=!0,G());else{var N=c(m);N!==null&&L(O,N.startTime-$)}}var _=!1,H=-1,U=5,Y=-1;function I(){return E?!0:!(l.unstable_now()-Y<U)}function J(){if(E=!1,_){var $=l.unstable_now();Y=$;var N=!0;try{a:{b=!1,p&&(p=!1,M(H),H=-1),S=!0;var D=w;try{t:{for(q($),v=c(g);v!==null&&!(v.expirationTime>$&&I());){var P=v.callback;if(typeof P=="function"){v.callback=null,w=v.priorityLevel;var ia=P(v.expirationTime<=$);if($=l.unstable_now(),typeof ia=="function"){v.callback=ia,q($),N=!0;break t}v===c(g)&&s(g),q($)}else s(g);v=c(g)}if(v!==null)N=!0;else{var j=c(m);j!==null&&L(O,j.startTime-$),N=!1}}break a}finally{v=null,w=D,S=!1}N=void 0}}finally{N?G():_=!1}}}var G;if(typeof T=="function")G=function(){T(J)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,K=F.port2;F.port1.onmessage=J,G=function(){K.postMessage(null)}}else G=function(){A(J,0)};function L($,N){H=A(function(){$(l.unstable_now())},N)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function($){$.callback=null},l.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<$?Math.floor(1e3/$):5},l.unstable_getCurrentPriorityLevel=function(){return w},l.unstable_next=function($){switch(w){case 1:case 2:case 3:var N=3;break;default:N=w}var D=w;w=N;try{return $()}finally{w=D}},l.unstable_requestPaint=function(){E=!0},l.unstable_runWithPriority=function($,N){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var D=w;w=$;try{return N()}finally{w=D}},l.unstable_scheduleCallback=function($,N,D){var P=l.unstable_now();switch(typeof D=="object"&&D!==null?(D=D.delay,D=typeof D=="number"&&0<D?P+D:P):D=P,$){case 1:var ia=-1;break;case 2:ia=250;break;case 5:ia=1073741823;break;case 4:ia=1e4;break;default:ia=5e3}return ia=D+ia,$={id:k++,callback:N,priorityLevel:$,startTime:D,expirationTime:ia,sortIndex:-1},D>P?($.sortIndex=D,o(m,$),c(g)===null&&$===c(m)&&(p?(M(H),H=-1):p=!0,L(O,D-P))):($.sortIndex=ia,o(g,$),b||S||(b=!0,_||(_=!0,G()))),$},l.unstable_shouldYield=I,l.unstable_wrapCallback=function($){var N=w;return function(){var D=w;w=N;try{return $.apply(this,arguments)}finally{w=D}}}})(As)),As}var Tc;function y1(){return Tc||(Tc=1,zs.exports=p1()),zs.exports}var $s={exports:{}},Bt={};var Cc;function v1(){if(Cc)return Bt;Cc=1;var l=js();function o(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var k=2;k<arguments.length;k++)m+="&args[]="+encodeURIComponent(arguments[k])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var s={d:{f:c,r:function(){throw Error(o(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},u=Symbol.for("react.portal");function h(g,m,k){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:v==null?null:""+v,children:g,containerInfo:m,implementation:k}}var f=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Bt.createPortal=function(g,m){var k=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(o(299));return h(g,m,null,k)},Bt.flushSync=function(g){var m=f.T,k=s.p;try{if(f.T=null,s.p=2,g)return g()}finally{f.T=m,s.p=k,s.d.f()}},Bt.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(g,m))},Bt.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Bt.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var k=m.as,v=y(k,m.crossOrigin),w=typeof m.integrity=="string"?m.integrity:void 0,S=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;k==="style"?s.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:v,integrity:w,fetchPriority:S}):k==="script"&&s.d.X(g,{crossOrigin:v,integrity:w,fetchPriority:S,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Bt.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var k=y(m.as,m.crossOrigin);s.d.M(g,{crossOrigin:k,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(g)},Bt.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var k=m.as,v=y(k,m.crossOrigin);s.d.L(g,k,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Bt.preloadModule=function(g,m){if(typeof g=="string")if(m){var k=y(m.as,m.crossOrigin);s.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:k,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(g)},Bt.requestFormReset=function(g){s.d.r(g)},Bt.unstable_batchedUpdates=function(g,m){return g(m)},Bt.useFormState=function(g,m,k){return f.H.useFormState(g,m,k)},Bt.useFormStatus=function(){return f.H.useHostTransitionStatus()},Bt.version="19.2.5",Bt}var Nc;function qc(){if(Nc)return $s.exports;Nc=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(o){console.error(o)}}return l(),$s.exports=v1(),$s.exports}var _c;function x1(){if(_c)return kl;_c=1;var l=y1(),o=js(),c=qc();function s(a){var t="https://react.dev/errors/"+a;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+a+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function h(a){var t=a,e=a;if(a.alternate)for(;t.return;)t=t.return;else{a=t;do t=a,(t.flags&4098)!==0&&(e=t.return),a=t.return;while(a)}return t.tag===3?e:null}function f(a){if(a.tag===13){var t=a.memoizedState;if(t===null&&(a=a.alternate,a!==null&&(t=a.memoizedState)),t!==null)return t.dehydrated}return null}function y(a){if(a.tag===31){var t=a.memoizedState;if(t===null&&(a=a.alternate,a!==null&&(t=a.memoizedState)),t!==null)return t.dehydrated}return null}function g(a){if(h(a)!==a)throw Error(s(188))}function m(a){var t=a.alternate;if(!t){if(t=h(a),t===null)throw Error(s(188));return t!==a?null:a}for(var e=a,n=t;;){var i=e.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){e=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===e)return g(i),a;if(r===n)return g(i),t;r=r.sibling}throw Error(s(188))}if(e.return!==n.return)e=i,n=r;else{for(var x=!1,z=i.child;z;){if(z===e){x=!0,e=i,n=r;break}if(z===n){x=!0,n=i,e=r;break}z=z.sibling}if(!x){for(z=r.child;z;){if(z===e){x=!0,e=r,n=i;break}if(z===n){x=!0,n=r,e=i;break}z=z.sibling}if(!x)throw Error(s(189))}}if(e.alternate!==n)throw Error(s(190))}if(e.tag!==3)throw Error(s(188));return e.stateNode.current===e?a:t}function k(a){var t=a.tag;if(t===5||t===26||t===27||t===6)return a;for(a=a.child;a!==null;){if(t=k(a),t!==null)return t;a=a.sibling}return null}var v=Object.assign,w=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),p=Symbol.for("react.fragment"),E=Symbol.for("react.strict_mode"),A=Symbol.for("react.profiler"),M=Symbol.for("react.consumer"),T=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),_=Symbol.for("react.suspense_list"),H=Symbol.for("react.memo"),U=Symbol.for("react.lazy"),Y=Symbol.for("react.activity"),I=Symbol.for("react.memo_cache_sentinel"),J=Symbol.iterator;function G(a){return a===null||typeof a!="object"?null:(a=J&&a[J]||a["@@iterator"],typeof a=="function"?a:null)}var F=Symbol.for("react.client.reference");function K(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===F?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case p:return"Fragment";case A:return"Profiler";case E:return"StrictMode";case O:return"Suspense";case _:return"SuspenseList";case Y:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case b:return"Portal";case T:return a.displayName||"Context";case M:return(a._context.displayName||"Context")+".Consumer";case q:var t=a.render;return a=a.displayName,a||(a=t.displayName||t.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case H:return t=a.displayName||null,t!==null?t:K(a.type)||"Memo";case U:t=a._payload,a=a._init;try{return K(a(t))}catch{}}return null}var L=Array.isArray,$=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,N=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D={pending:!1,data:null,method:null,action:null},P=[],ia=-1;function j(a){return{current:a}}function R(a){0>ia||(a.current=P[ia],P[ia]=null,ia--)}function V(a,t){ia++,P[ia]=a.current,a.current=t}var ea=j(null),da=j(null),ya=j(null),ma=j(null);function ka(a,t){switch(V(ya,t),V(da,a),V(ea,null),t.nodeType){case 9:case 11:a=(a=t.documentElement)&&(a=a.namespaceURI)?Od(a):0;break;default:if(a=t.tagName,t=t.namespaceURI)t=Od(t),a=Dd(t,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}R(ea),V(ea,a)}function wa(){R(ea),R(da),R(ya)}function Aa(a){a.memoizedState!==null&&V(ma,a);var t=ea.current,e=Dd(t,a.type);t!==e&&(V(da,a),V(ea,e))}function za(a){da.current===a&&(R(ea),R(da)),ma.current===a&&(R(ma),Ei._currentValue=D)}var $a,va;function na(a){if($a===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);$a=t&&t[1]||"",va=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$a+a+va}var xa=!1;function ja(a,t){if(!a||xa)return"";xa=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var fa=function(){throw Error()};if(Object.defineProperty(fa.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(fa,[])}catch(sa){var la=sa}Reflect.construct(a,[],fa)}else{try{fa.call()}catch(sa){la=sa}a.call(fa.prototype)}}else{try{throw Error()}catch(sa){la=sa}(fa=a())&&typeof fa.catch=="function"&&fa.catch(function(){})}}catch(sa){if(sa&&la&&typeof sa.stack=="string")return[sa.stack,la.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),x=r[0],z=r[1];if(x&&z){var B=x.split(`
`),ta=z.split(`
`);for(i=n=0;n<B.length&&!B[n].includes("DetermineComponentFrameRoot");)n++;for(;i<ta.length&&!ta[i].includes("DetermineComponentFrameRoot");)i++;if(n===B.length||i===ta.length)for(n=B.length-1,i=ta.length-1;1<=n&&0<=i&&B[n]!==ta[i];)i--;for(;1<=n&&0<=i;n--,i--)if(B[n]!==ta[i]){if(n!==1||i!==1)do if(n--,i--,0>i||B[n]!==ta[i]){var ra=`
`+B[n].replace(" at new "," at ");return a.displayName&&ra.includes("<anonymous>")&&(ra=ra.replace("<anonymous>",a.displayName)),ra}while(1<=n&&0<=i);break}}}finally{xa=!1,Error.prepareStackTrace=e}return(e=a?a.displayName||a.name:"")?na(e):""}function Ca(a,t){switch(a.tag){case 26:case 27:case 5:return na(a.type);case 16:return na("Lazy");case 13:return a.child!==t&&t!==null?na("Suspense Fallback"):na("Suspense");case 19:return na("SuspenseList");case 0:case 15:return ja(a.type,!1);case 11:return ja(a.type.render,!1);case 1:return ja(a.type,!0);case 31:return na("Activity");default:return""}}function pa(a){try{var t="",e=null;do t+=Ca(a,e),e=a,a=a.return;while(a);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Oa=Object.prototype.hasOwnProperty,Ja=l.unstable_scheduleCallback,at=l.unstable_cancelCallback,dt=l.unstable_shouldYield,ht=l.unstable_requestPaint,Fa=l.unstable_now,Et=l.unstable_getCurrentPriorityLevel,qt=l.unstable_ImmediatePriority,Qe=l.unstable_UserBlockingPriority,Kt=l.unstable_NormalPriority,Ze=l.unstable_LowPriority,_n=l.unstable_IdlePriority,Sa=l.log,La=l.unstable_setDisableYieldValue,mt=null,kt=null;function Jt(a){if(typeof Sa=="function"&&La(a),kt&&typeof kt.setStrictMode=="function")try{kt.setStrictMode(mt,a)}catch{}}var Lt=Math.clz32?Math.clz32:ro,Yl=Math.log,d6=Math.LN2;function ro(a){return a>>>=0,a===0?32:31-(Yl(a)/d6|0)|0}var On=256,Dn=262144,P0=4194304;function ze(a){var t=a&42;if(t!==0)return t;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Rn(a,t,e){var n=a.pendingLanes;if(n===0)return 0;var i=0,r=a.suspendedLanes,x=a.pingedLanes;a=a.warmLanes;var z=n&134217727;return z!==0?(n=z&~r,n!==0?i=ze(n):(x&=z,x!==0?i=ze(x):e||(e=z&~a,e!==0&&(i=ze(e))))):(z=n&~r,z!==0?i=ze(z):x!==0?i=ze(x):e||(e=n&~a,e!==0&&(i=ze(e)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,e=t&-t,r>=e||r===32&&(e&4194048)!==0)?t:i}function Oe(a,t){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&t)===0}function h6(a,t){switch(a){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xl(){var a=P0;return P0<<=1,(P0&62914560)===0&&(P0=4194304),a}function Un(a){for(var t=[],e=0;31>e;e++)t.push(a);return t}function Ke(a,t){a.pendingLanes|=t,t!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function m6(a,t,e,n,i,r){var x=a.pendingLanes;a.pendingLanes=e,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=e,a.entangledLanes&=e,a.errorRecoveryDisabledLanes&=e,a.shellSuspendCounter=0;var z=a.entanglements,B=a.expirationTimes,ta=a.hiddenUpdates;for(e=x&~e;0<e;){var ra=31-Lt(e),fa=1<<ra;z[ra]=0,B[ra]=-1;var la=ta[ra];if(la!==null)for(ta[ra]=null,ra=0;ra<la.length;ra++){var sa=la[ra];sa!==null&&(sa.lane&=-536870913)}e&=~fa}n!==0&&y7(a,n,0),r!==0&&i===0&&a.tag!==0&&(a.suspendedLanes|=r&~(x&~t))}function y7(a,t,e){a.pendingLanes|=t,a.suspendedLanes&=~t;var n=31-Lt(t);a.entangledLanes|=t,a.entanglements[n]=a.entanglements[n]|1073741824|e&261930}function v7(a,t){var e=a.entangledLanes|=t;for(a=a.entanglements;e;){var n=31-Lt(e),i=1<<n;i&t|a[n]&t&&(a[n]|=t),e&=~i}}function x7(a,t){var e=t&-t;return e=(e&42)!==0?1:p6(e),(e&(a.suspendedLanes|t))!==0?0:e}function p6(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function y6(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function g7(){var a=N.p;return a!==0?a:(a=window.event,a===void 0?32:i1(a.type))}function b7(a,t){var e=N.p;try{return N.p=a,t()}finally{N.p=e}}var b0=Math.random().toString(36).slice(2),_t="__reactFiber$"+b0,Ft="__reactProps$"+b0,Bn="__reactContainer$"+b0,v6="__reactEvents$"+b0,Vh="__reactListeners$"+b0,Qh="__reactHandles$"+b0,w7="__reactResources$"+b0,Gl="__reactMarker$"+b0;function x6(a){delete a[_t],delete a[Ft],delete a[v6],delete a[Vh],delete a[Qh]}function Hn(a){var t=a[_t];if(t)return t;for(var e=a.parentNode;e;){if(t=e[Bn]||e[_t]){if(e=t.alternate,t.child!==null||e!==null&&e.child!==null)for(a=Xd(a);a!==null;){if(e=a[_t])return e;a=Xd(a)}return t}a=e,e=a.parentNode}return null}function Ln(a){if(a=a[_t]||a[Bn]){var t=a.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return a}return null}function Vl(a){var t=a.tag;if(t===5||t===26||t===27||t===6)return a.stateNode;throw Error(s(33))}function Yn(a){var t=a[w7];return t||(t=a[w7]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Tt(a){a[Gl]=!0}var S7=new Set,k7={};function an(a,t){Xn(a,t),Xn(a+"Capture",t)}function Xn(a,t){for(k7[a]=t,a=0;a<t.length;a++)S7.add(t[a])}var Zh=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),j7={},M7={};function Kh(a){return Oa.call(M7,a)?!0:Oa.call(j7,a)?!1:Zh.test(a)?M7[a]=!0:(j7[a]=!0,!1)}function co(a,t,e){if(Kh(t))if(e===null)a.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":a.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){a.removeAttribute(t);return}}a.setAttribute(t,""+e)}}function uo(a,t,e){if(e===null)a.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttribute(t,""+e)}}function Je(a,t,e,n){if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttributeNS(t,e,""+n)}}function pe(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function z7(a){var t=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Jh(a,t,e){var n=Object.getOwnPropertyDescriptor(a.constructor.prototype,t);if(!a.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,r=n.set;return Object.defineProperty(a,t,{configurable:!0,get:function(){return i.call(this)},set:function(x){e=""+x,r.call(this,x)}}),Object.defineProperty(a,t,{enumerable:n.enumerable}),{getValue:function(){return e},setValue:function(x){e=""+x},stopTracking:function(){a._valueTracker=null,delete a[t]}}}}function g6(a){if(!a._valueTracker){var t=z7(a)?"checked":"value";a._valueTracker=Jh(a,t,""+a[t])}}function A7(a){if(!a)return!1;var t=a._valueTracker;if(!t)return!0;var e=t.getValue(),n="";return a&&(n=z7(a)?a.checked?"true":"false":a.value),a=n,a!==e?(t.setValue(a),!0):!1}function fo(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Fh=/[\n"\\]/g;function ye(a){return a.replace(Fh,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function b6(a,t,e,n,i,r,x,z){a.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?a.type=x:a.removeAttribute("type"),t!=null?x==="number"?(t===0&&a.value===""||a.value!=t)&&(a.value=""+pe(t)):a.value!==""+pe(t)&&(a.value=""+pe(t)):x!=="submit"&&x!=="reset"||a.removeAttribute("value"),t!=null?w6(a,x,pe(t)):e!=null?w6(a,x,pe(e)):n!=null&&a.removeAttribute("value"),i==null&&r!=null&&(a.defaultChecked=!!r),i!=null&&(a.checked=i&&typeof i!="function"&&typeof i!="symbol"),z!=null&&typeof z!="function"&&typeof z!="symbol"&&typeof z!="boolean"?a.name=""+pe(z):a.removeAttribute("name")}function $7(a,t,e,n,i,r,x,z){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(a.type=r),t!=null||e!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){g6(a);return}e=e!=null?""+pe(e):"",t=t!=null?""+pe(t):e,z||t===a.value||(a.value=t),a.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,a.checked=z?a.checked:!!n,a.defaultChecked=!!n,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(a.name=x),g6(a)}function w6(a,t,e){t==="number"&&fo(a.ownerDocument)===a||a.defaultValue===""+e||(a.defaultValue=""+e)}function Gn(a,t,e,n){if(a=a.options,t){t={};for(var i=0;i<e.length;i++)t["$"+e[i]]=!0;for(e=0;e<a.length;e++)i=t.hasOwnProperty("$"+a[e].value),a[e].selected!==i&&(a[e].selected=i),i&&n&&(a[e].defaultSelected=!0)}else{for(e=""+pe(e),t=null,i=0;i<a.length;i++){if(a[i].value===e){a[i].selected=!0,n&&(a[i].defaultSelected=!0);return}t!==null||a[i].disabled||(t=a[i])}t!==null&&(t.selected=!0)}}function E7(a,t,e){if(t!=null&&(t=""+pe(t),t!==a.value&&(a.value=t),e==null)){a.defaultValue!==t&&(a.defaultValue=t);return}a.defaultValue=e!=null?""+pe(e):""}function T7(a,t,e,n){if(t==null){if(n!=null){if(e!=null)throw Error(s(92));if(L(n)){if(1<n.length)throw Error(s(93));n=n[0]}e=n}e==null&&(e=""),t=e}e=pe(t),a.defaultValue=e,n=a.textContent,n===e&&n!==""&&n!==null&&(a.value=n),g6(a)}function Vn(a,t){if(t){var e=a.firstChild;if(e&&e===a.lastChild&&e.nodeType===3){e.nodeValue=t;return}}a.textContent=t}var Wh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function C7(a,t,e){var n=t.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?n?a.setProperty(t,""):t==="float"?a.cssFloat="":a[t]="":n?a.setProperty(t,e):typeof e!="number"||e===0||Wh.has(t)?t==="float"?a.cssFloat=e:a[t]=(""+e).trim():a[t]=e+"px"}function N7(a,t,e){if(t!=null&&typeof t!="object")throw Error(s(62));if(a=a.style,e!=null){for(var n in e)!e.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?a.setProperty(n,""):n==="float"?a.cssFloat="":a[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&e[i]!==n&&C7(a,i,n)}else for(var r in t)t.hasOwnProperty(r)&&C7(a,r,t[r])}function S6(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ih=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ph=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ho(a){return Ph.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function Fe(){}var k6=null;function j6(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Qn=null,Zn=null;function q7(a){var t=Ln(a);if(t&&(a=t.stateNode)){var e=a[Ft]||null;a:switch(a=t.stateNode,t.type){case"input":if(b6(a,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),t=e.name,e.type==="radio"&&t!=null){for(e=a;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+ye(""+t)+'"][type="radio"]'),t=0;t<e.length;t++){var n=e[t];if(n!==a&&n.form===a.form){var i=n[Ft]||null;if(!i)throw Error(s(90));b6(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<e.length;t++)n=e[t],n.form===a.form&&A7(n)}break a;case"textarea":E7(a,e.value,e.defaultValue);break a;case"select":t=e.value,t!=null&&Gn(a,!!e.multiple,t,!1)}}}var M6=!1;function _7(a,t,e){if(M6)return a(t,e);M6=!0;try{var n=a(t);return n}finally{if(M6=!1,(Qn!==null||Zn!==null)&&(as(),Qn&&(t=Qn,a=Zn,Zn=Qn=null,q7(t),a)))for(t=0;t<a.length;t++)q7(a[t])}}function Ql(a,t){var e=a.stateNode;if(e===null)return null;var n=e[Ft]||null;if(n===null)return null;e=n[t];a:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(a=a.type,n=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!n;break a;default:a=!1}if(a)return null;if(e&&typeof e!="function")throw Error(s(231,t,typeof e));return e}var We=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),z6=!1;if(We)try{var Zl={};Object.defineProperty(Zl,"passive",{get:function(){z6=!0}}),window.addEventListener("test",Zl,Zl),window.removeEventListener("test",Zl,Zl)}catch{z6=!1}var w0=null,A6=null,mo=null;function O7(){if(mo)return mo;var a,t=A6,e=t.length,n,i="value"in w0?w0.value:w0.textContent,r=i.length;for(a=0;a<e&&t[a]===i[a];a++);var x=e-a;for(n=1;n<=x&&t[e-n]===i[r-n];n++);return mo=i.slice(a,1<n?1-n:void 0)}function po(a){var t=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&t===13&&(a=13)):a=t,a===10&&(a=13),32<=a||a===13?a:0}function yo(){return!0}function D7(){return!1}function Wt(a){function t(e,n,i,r,x){this._reactName=e,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=x,this.currentTarget=null;for(var z in a)a.hasOwnProperty(z)&&(e=a[z],this[z]=e?e(r):r[z]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?yo:D7,this.isPropagationStopped=D7,this}return v(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=yo)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=yo)},persist:function(){},isPersistent:yo}),t}var tn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vo=Wt(tn),Kl=v({},tn,{view:0,detail:0}),am=Wt(Kl),$6,E6,Jl,xo=v({},Kl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:C6,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Jl&&(Jl&&a.type==="mousemove"?($6=a.screenX-Jl.screenX,E6=a.screenY-Jl.screenY):E6=$6=0,Jl=a),$6)},movementY:function(a){return"movementY"in a?a.movementY:E6}}),R7=Wt(xo),tm=v({},xo,{dataTransfer:0}),em=Wt(tm),nm=v({},Kl,{relatedTarget:0}),T6=Wt(nm),lm=v({},tn,{animationName:0,elapsedTime:0,pseudoElement:0}),im=Wt(lm),om=v({},tn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),sm=Wt(om),rm=v({},tn,{data:0}),U7=Wt(rm),cm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},um={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function dm(a){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(a):(a=fm[a])?!!t[a]:!1}function C6(){return dm}var hm=v({},Kl,{key:function(a){if(a.key){var t=cm[a.key]||a.key;if(t!=="Unidentified")return t}return a.type==="keypress"?(a=po(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?um[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:C6,charCode:function(a){return a.type==="keypress"?po(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?po(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),mm=Wt(hm),pm=v({},xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),B7=Wt(pm),ym=v({},Kl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:C6}),vm=Wt(ym),xm=v({},tn,{propertyName:0,elapsedTime:0,pseudoElement:0}),gm=Wt(xm),bm=v({},xo,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),wm=Wt(bm),Sm=v({},tn,{newState:0,oldState:0}),km=Wt(Sm),jm=[9,13,27,32],N6=We&&"CompositionEvent"in window,Fl=null;We&&"documentMode"in document&&(Fl=document.documentMode);var Mm=We&&"TextEvent"in window&&!Fl,H7=We&&(!N6||Fl&&8<Fl&&11>=Fl),L7=" ",Y7=!1;function X7(a,t){switch(a){case"keyup":return jm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function G7(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Kn=!1;function zm(a,t){switch(a){case"compositionend":return G7(t);case"keypress":return t.which!==32?null:(Y7=!0,L7);case"textInput":return a=t.data,a===L7&&Y7?null:a;default:return null}}function Am(a,t){if(Kn)return a==="compositionend"||!N6&&X7(a,t)?(a=O7(),mo=A6=w0=null,Kn=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return H7&&t.locale!=="ko"?null:t.data;default:return null}}var $m={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function V7(a){var t=a&&a.nodeName&&a.nodeName.toLowerCase();return t==="input"?!!$m[a.type]:t==="textarea"}function Q7(a,t,e,n){Qn?Zn?Zn.push(n):Zn=[n]:Qn=n,t=ss(t,"onChange"),0<t.length&&(e=new vo("onChange","change",null,e,n),a.push({event:e,listeners:t}))}var Wl=null,Il=null;function Em(a){Ed(a,0)}function go(a){var t=Vl(a);if(A7(t))return a}function Z7(a,t){if(a==="change")return t}var K7=!1;if(We){var q6;if(We){var _6="oninput"in document;if(!_6){var J7=document.createElement("div");J7.setAttribute("oninput","return;"),_6=typeof J7.oninput=="function"}q6=_6}else q6=!1;K7=q6&&(!document.documentMode||9<document.documentMode)}function F7(){Wl&&(Wl.detachEvent("onpropertychange",W7),Il=Wl=null)}function W7(a){if(a.propertyName==="value"&&go(Il)){var t=[];Q7(t,Il,a,j6(a)),_7(Em,t)}}function Tm(a,t,e){a==="focusin"?(F7(),Wl=t,Il=e,Wl.attachEvent("onpropertychange",W7)):a==="focusout"&&F7()}function Cm(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return go(Il)}function Nm(a,t){if(a==="click")return go(t)}function qm(a,t){if(a==="input"||a==="change")return go(t)}function _m(a,t){return a===t&&(a!==0||1/a===1/t)||a!==a&&t!==t}var re=typeof Object.is=="function"?Object.is:_m;function Pl(a,t){if(re(a,t))return!0;if(typeof a!="object"||a===null||typeof t!="object"||t===null)return!1;var e=Object.keys(a),n=Object.keys(t);if(e.length!==n.length)return!1;for(n=0;n<e.length;n++){var i=e[n];if(!Oa.call(t,i)||!re(a[i],t[i]))return!1}return!0}function I7(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function P7(a,t){var e=I7(a);a=0;for(var n;e;){if(e.nodeType===3){if(n=a+e.textContent.length,a<=t&&n>=t)return{node:e,offset:t-a};a=n}a:{for(;e;){if(e.nextSibling){e=e.nextSibling;break a}e=e.parentNode}e=void 0}e=I7(e)}}function af(a,t){return a&&t?a===t?!0:a&&a.nodeType===3?!1:t&&t.nodeType===3?af(a,t.parentNode):"contains"in a?a.contains(t):a.compareDocumentPosition?!!(a.compareDocumentPosition(t)&16):!1:!1}function tf(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var t=fo(a.document);t instanceof a.HTMLIFrameElement;){try{var e=typeof t.contentWindow.location.href=="string"}catch{e=!1}if(e)a=t.contentWindow;else break;t=fo(a.document)}return t}function O6(a){var t=a&&a.nodeName&&a.nodeName.toLowerCase();return t&&(t==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||t==="textarea"||a.contentEditable==="true")}var Om=We&&"documentMode"in document&&11>=document.documentMode,Jn=null,D6=null,ai=null,R6=!1;function ef(a,t,e){var n=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;R6||Jn==null||Jn!==fo(n)||(n=Jn,"selectionStart"in n&&O6(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ai&&Pl(ai,n)||(ai=n,n=ss(D6,"onSelect"),0<n.length&&(t=new vo("onSelect","select",null,t,e),a.push({event:t,listeners:n}),t.target=Jn)))}function en(a,t){var e={};return e[a.toLowerCase()]=t.toLowerCase(),e["Webkit"+a]="webkit"+t,e["Moz"+a]="moz"+t,e}var Fn={animationend:en("Animation","AnimationEnd"),animationiteration:en("Animation","AnimationIteration"),animationstart:en("Animation","AnimationStart"),transitionrun:en("Transition","TransitionRun"),transitionstart:en("Transition","TransitionStart"),transitioncancel:en("Transition","TransitionCancel"),transitionend:en("Transition","TransitionEnd")},U6={},nf={};We&&(nf=document.createElement("div").style,"AnimationEvent"in window||(delete Fn.animationend.animation,delete Fn.animationiteration.animation,delete Fn.animationstart.animation),"TransitionEvent"in window||delete Fn.transitionend.transition);function nn(a){if(U6[a])return U6[a];if(!Fn[a])return a;var t=Fn[a],e;for(e in t)if(t.hasOwnProperty(e)&&e in nf)return U6[a]=t[e];return a}var lf=nn("animationend"),of=nn("animationiteration"),sf=nn("animationstart"),Dm=nn("transitionrun"),Rm=nn("transitionstart"),Um=nn("transitioncancel"),rf=nn("transitionend"),cf=new Map,B6="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");B6.push("scrollEnd");function Ae(a,t){cf.set(a,t),an(t,[a])}var bo=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},ve=[],Wn=0,H6=0;function wo(){for(var a=Wn,t=H6=Wn=0;t<a;){var e=ve[t];ve[t++]=null;var n=ve[t];ve[t++]=null;var i=ve[t];ve[t++]=null;var r=ve[t];if(ve[t++]=null,n!==null&&i!==null){var x=n.pending;x===null?i.next=i:(i.next=x.next,x.next=i),n.pending=i}r!==0&&uf(e,i,r)}}function So(a,t,e,n){ve[Wn++]=a,ve[Wn++]=t,ve[Wn++]=e,ve[Wn++]=n,H6|=n,a.lanes|=n,a=a.alternate,a!==null&&(a.lanes|=n)}function L6(a,t,e,n){return So(a,t,e,n),ko(a)}function ln(a,t){return So(a,null,null,t),ko(a)}function uf(a,t,e){a.lanes|=e;var n=a.alternate;n!==null&&(n.lanes|=e);for(var i=!1,r=a.return;r!==null;)r.childLanes|=e,n=r.alternate,n!==null&&(n.childLanes|=e),r.tag===22&&(a=r.stateNode,a===null||a._visibility&1||(i=!0)),a=r,r=r.return;return a.tag===3?(r=a.stateNode,i&&t!==null&&(i=31-Lt(e),a=r.hiddenUpdates,n=a[i],n===null?a[i]=[t]:n.push(t),t.lane=e|536870912),r):null}function ko(a){if(50<Si)throw Si=0,Fr=null,Error(s(185));for(var t=a.return;t!==null;)a=t,t=a.return;return a.tag===3?a.stateNode:null}var In={};function Bm(a,t,e,n){this.tag=a,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ce(a,t,e,n){return new Bm(a,t,e,n)}function Y6(a){return a=a.prototype,!(!a||!a.isReactComponent)}function Ie(a,t){var e=a.alternate;return e===null?(e=ce(a.tag,t,a.key,a.mode),e.elementType=a.elementType,e.type=a.type,e.stateNode=a.stateNode,e.alternate=a,a.alternate=e):(e.pendingProps=t,e.type=a.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=a.flags&65011712,e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},e.sibling=a.sibling,e.index=a.index,e.ref=a.ref,e.refCleanup=a.refCleanup,e}function ff(a,t){a.flags&=65011714;var e=a.alternate;return e===null?(a.childLanes=0,a.lanes=t,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,a.type=e.type,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a}function jo(a,t,e,n,i,r){var x=0;if(n=a,typeof a=="function")Y6(a)&&(x=1);else if(typeof a=="string")x=Gp(a,e,ea.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case Y:return a=ce(31,e,t,i),a.elementType=Y,a.lanes=r,a;case p:return on(e.children,i,r,t);case E:x=8,i|=24;break;case A:return a=ce(12,e,t,i|2),a.elementType=A,a.lanes=r,a;case O:return a=ce(13,e,t,i),a.elementType=O,a.lanes=r,a;case _:return a=ce(19,e,t,i),a.elementType=_,a.lanes=r,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case T:x=10;break a;case M:x=9;break a;case q:x=11;break a;case H:x=14;break a;case U:x=16,n=null;break a}x=29,e=Error(s(130,a===null?"null":typeof a,"")),n=null}return t=ce(x,e,t,i),t.elementType=a,t.type=n,t.lanes=r,t}function on(a,t,e,n){return a=ce(7,a,n,t),a.lanes=e,a}function X6(a,t,e){return a=ce(6,a,null,t),a.lanes=e,a}function df(a){var t=ce(18,null,null,0);return t.stateNode=a,t}function G6(a,t,e){return t=ce(4,a.children!==null?a.children:[],a.key,t),t.lanes=e,t.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},t}var hf=new WeakMap;function xe(a,t){if(typeof a=="object"&&a!==null){var e=hf.get(a);return e!==void 0?e:(t={value:a,source:t,stack:pa(t)},hf.set(a,t),t)}return{value:a,source:t,stack:pa(t)}}var Pn=[],al=0,Mo=null,ti=0,ge=[],be=0,S0=null,De=1,Re="";function Pe(a,t){Pn[al++]=ti,Pn[al++]=Mo,Mo=a,ti=t}function mf(a,t,e){ge[be++]=De,ge[be++]=Re,ge[be++]=S0,S0=a;var n=De;a=Re;var i=32-Lt(n)-1;n&=~(1<<i),e+=1;var r=32-Lt(t)+i;if(30<r){var x=i-i%5;r=(n&(1<<x)-1).toString(32),n>>=x,i-=x,De=1<<32-Lt(t)+i|e<<i|n,Re=r+a}else De=1<<r|e<<i|n,Re=a}function V6(a){a.return!==null&&(Pe(a,1),mf(a,1,0))}function Q6(a){for(;a===Mo;)Mo=Pn[--al],Pn[al]=null,ti=Pn[--al],Pn[al]=null;for(;a===S0;)S0=ge[--be],ge[be]=null,Re=ge[--be],ge[be]=null,De=ge[--be],ge[be]=null}function pf(a,t){ge[be++]=De,ge[be++]=Re,ge[be++]=S0,De=t.id,Re=t.overflow,S0=a}var Ot=null,ut=null,Pa=!1,k0=null,we=!1,Z6=Error(s(519));function j0(a){var t=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ei(xe(t,a)),Z6}function yf(a){var t=a.stateNode,e=a.type,n=a.memoizedProps;switch(t[_t]=a,t[Ft]=n,e){case"dialog":Ka("cancel",t),Ka("close",t);break;case"iframe":case"object":case"embed":Ka("load",t);break;case"video":case"audio":for(e=0;e<ji.length;e++)Ka(ji[e],t);break;case"source":Ka("error",t);break;case"img":case"image":case"link":Ka("error",t),Ka("load",t);break;case"details":Ka("toggle",t);break;case"input":Ka("invalid",t),$7(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Ka("invalid",t);break;case"textarea":Ka("invalid",t),T7(t,n.value,n.defaultValue,n.children)}e=n.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||t.textContent===""+e||n.suppressHydrationWarning===!0||qd(t.textContent,e)?(n.popover!=null&&(Ka("beforetoggle",t),Ka("toggle",t)),n.onScroll!=null&&Ka("scroll",t),n.onScrollEnd!=null&&Ka("scrollend",t),n.onClick!=null&&(t.onclick=Fe),t=!0):t=!1,t||j0(a,!0)}function vf(a){for(Ot=a.return;Ot;)switch(Ot.tag){case 5:case 31:case 13:we=!1;return;case 27:case 3:we=!0;return;default:Ot=Ot.return}}function tl(a){if(a!==Ot)return!1;if(!Pa)return vf(a),Pa=!0,!1;var t=a.tag,e;if((e=t!==3&&t!==27)&&((e=t===5)&&(e=a.type,e=!(e!=="form"&&e!=="button")||fc(a.type,a.memoizedProps)),e=!e),e&&ut&&j0(a),vf(a),t===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));ut=Yd(a)}else if(t===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(317));ut=Yd(a)}else t===27?(t=ut,U0(a.type)?(a=yc,yc=null,ut=a):ut=t):ut=Ot?ke(a.stateNode.nextSibling):null;return!0}function sn(){ut=Ot=null,Pa=!1}function K6(){var a=k0;return a!==null&&(te===null?te=a:te.push.apply(te,a),k0=null),a}function ei(a){k0===null?k0=[a]:k0.push(a)}var J6=j(null),rn=null,a0=null;function M0(a,t,e){V(J6,t._currentValue),t._currentValue=e}function t0(a){a._currentValue=J6.current,R(J6)}function F6(a,t,e){for(;a!==null;){var n=a.alternate;if((a.childLanes&t)!==t?(a.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),a===e)break;a=a.return}}function W6(a,t,e,n){var i=a.child;for(i!==null&&(i.return=a);i!==null;){var r=i.dependencies;if(r!==null){var x=i.child;r=r.firstContext;a:for(;r!==null;){var z=r;r=i;for(var B=0;B<t.length;B++)if(z.context===t[B]){r.lanes|=e,z=r.alternate,z!==null&&(z.lanes|=e),F6(r.return,e,a),n||(x=null);break a}r=z.next}}else if(i.tag===18){if(x=i.return,x===null)throw Error(s(341));x.lanes|=e,r=x.alternate,r!==null&&(r.lanes|=e),F6(x,e,a),x=null}else x=i.child;if(x!==null)x.return=i;else for(x=i;x!==null;){if(x===a){x=null;break}if(i=x.sibling,i!==null){i.return=x.return,x=i;break}x=x.return}i=x}}function el(a,t,e,n){a=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var x=i.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var z=i.type;re(i.pendingProps.value,x.value)||(a!==null?a.push(z):a=[z])}}else if(i===ma.current){if(x=i.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(a!==null?a.push(Ei):a=[Ei])}i=i.return}a!==null&&W6(t,a,e,n),t.flags|=262144}function zo(a){for(a=a.firstContext;a!==null;){if(!re(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function cn(a){rn=a,a0=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function Dt(a){return xf(rn,a)}function Ao(a,t){return rn===null&&cn(a),xf(a,t)}function xf(a,t){var e=t._currentValue;if(t={context:t,memoizedValue:e,next:null},a0===null){if(a===null)throw Error(s(308));a0=t,a.dependencies={lanes:0,firstContext:t},a.flags|=524288}else a0=a0.next=t;return e}var Hm=typeof AbortController<"u"?AbortController:function(){var a=[],t=this.signal={aborted:!1,addEventListener:function(e,n){a.push(n)}};this.abort=function(){t.aborted=!0,a.forEach(function(e){return e()})}},Lm=l.unstable_scheduleCallback,Ym=l.unstable_NormalPriority,jt={$$typeof:T,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function I6(){return{controller:new Hm,data:new Map,refCount:0}}function ni(a){a.refCount--,a.refCount===0&&Lm(Ym,function(){a.controller.abort()})}var li=null,P6=0,nl=0,ll=null;function Xm(a,t){if(li===null){var e=li=[];P6=0,nl=ec(),ll={status:"pending",value:void 0,then:function(n){e.push(n)}}}return P6++,t.then(gf,gf),t}function gf(){if(--P6===0&&li!==null){ll!==null&&(ll.status="fulfilled");var a=li;li=null,nl=0,ll=null;for(var t=0;t<a.length;t++)(0,a[t])()}}function Gm(a,t){var e=[],n={status:"pending",value:null,reason:null,then:function(i){e.push(i)}};return a.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<e.length;i++)(0,e[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<e.length;i++)(0,e[i])(void 0)}),n}var bf=$.S;$.S=function(a,t){nd=Fa(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Xm(a,t),bf!==null&&bf(a,t)};var un=j(null);function ar(){var a=un.current;return a!==null?a:ct.pooledCache}function $o(a,t){t===null?V(un,un.current):V(un,t.pool)}function wf(){var a=ar();return a===null?null:{parent:jt._currentValue,pool:a}}var il=Error(s(460)),tr=Error(s(474)),Eo=Error(s(542)),To={then:function(){}};function Sf(a){return a=a.status,a==="fulfilled"||a==="rejected"}function kf(a,t,e){switch(e=a[e],e===void 0?a.push(t):e!==t&&(t.then(Fe,Fe),t=e),t.status){case"fulfilled":return t.value;case"rejected":throw a=t.reason,Mf(a),a;default:if(typeof t.status=="string")t.then(Fe,Fe);else{if(a=ct,a!==null&&100<a.shellSuspendCounter)throw Error(s(482));a=t,a.status="pending",a.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw a=t.reason,Mf(a),a}throw dn=t,il}}function fn(a){try{var t=a._init;return t(a._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(dn=e,il):e}}var dn=null;function jf(){if(dn===null)throw Error(s(459));var a=dn;return dn=null,a}function Mf(a){if(a===il||a===Eo)throw Error(s(483))}var ol=null,ii=0;function Co(a){var t=ii;return ii+=1,ol===null&&(ol=[]),kf(ol,a,t)}function oi(a,t){t=t.props.ref,a.ref=t!==void 0?t:null}function No(a,t){throw t.$$typeof===w?Error(s(525)):(a=Object.prototype.toString.call(t),Error(s(31,a==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":a)))}function zf(a){function t(W,X){if(a){var aa=W.deletions;aa===null?(W.deletions=[X],W.flags|=16):aa.push(X)}}function e(W,X){if(!a)return null;for(;X!==null;)t(W,X),X=X.sibling;return null}function n(W){for(var X=new Map;W!==null;)W.key!==null?X.set(W.key,W):X.set(W.index,W),W=W.sibling;return X}function i(W,X){return W=Ie(W,X),W.index=0,W.sibling=null,W}function r(W,X,aa){return W.index=aa,a?(aa=W.alternate,aa!==null?(aa=aa.index,aa<X?(W.flags|=67108866,X):aa):(W.flags|=67108866,X)):(W.flags|=1048576,X)}function x(W){return a&&W.alternate===null&&(W.flags|=67108866),W}function z(W,X,aa,ua){return X===null||X.tag!==6?(X=X6(aa,W.mode,ua),X.return=W,X):(X=i(X,aa),X.return=W,X)}function B(W,X,aa,ua){var Da=aa.type;return Da===p?ra(W,X,aa.props.children,ua,aa.key):X!==null&&(X.elementType===Da||typeof Da=="object"&&Da!==null&&Da.$$typeof===U&&fn(Da)===X.type)?(X=i(X,aa.props),oi(X,aa),X.return=W,X):(X=jo(aa.type,aa.key,aa.props,null,W.mode,ua),oi(X,aa),X.return=W,X)}function ta(W,X,aa,ua){return X===null||X.tag!==4||X.stateNode.containerInfo!==aa.containerInfo||X.stateNode.implementation!==aa.implementation?(X=G6(aa,W.mode,ua),X.return=W,X):(X=i(X,aa.children||[]),X.return=W,X)}function ra(W,X,aa,ua,Da){return X===null||X.tag!==7?(X=on(aa,W.mode,ua,Da),X.return=W,X):(X=i(X,aa),X.return=W,X)}function fa(W,X,aa){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=X6(""+X,W.mode,aa),X.return=W,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case S:return aa=jo(X.type,X.key,X.props,null,W.mode,aa),oi(aa,X),aa.return=W,aa;case b:return X=G6(X,W.mode,aa),X.return=W,X;case U:return X=fn(X),fa(W,X,aa)}if(L(X)||G(X))return X=on(X,W.mode,aa,null),X.return=W,X;if(typeof X.then=="function")return fa(W,Co(X),aa);if(X.$$typeof===T)return fa(W,Ao(W,X),aa);No(W,X)}return null}function la(W,X,aa,ua){var Da=X!==null?X.key:null;if(typeof aa=="string"&&aa!==""||typeof aa=="number"||typeof aa=="bigint")return Da!==null?null:z(W,X,""+aa,ua);if(typeof aa=="object"&&aa!==null){switch(aa.$$typeof){case S:return aa.key===Da?B(W,X,aa,ua):null;case b:return aa.key===Da?ta(W,X,aa,ua):null;case U:return aa=fn(aa),la(W,X,aa,ua)}if(L(aa)||G(aa))return Da!==null?null:ra(W,X,aa,ua,null);if(typeof aa.then=="function")return la(W,X,Co(aa),ua);if(aa.$$typeof===T)return la(W,X,Ao(W,aa),ua);No(W,aa)}return null}function sa(W,X,aa,ua,Da){if(typeof ua=="string"&&ua!==""||typeof ua=="number"||typeof ua=="bigint")return W=W.get(aa)||null,z(X,W,""+ua,Da);if(typeof ua=="object"&&ua!==null){switch(ua.$$typeof){case S:return W=W.get(ua.key===null?aa:ua.key)||null,B(X,W,ua,Da);case b:return W=W.get(ua.key===null?aa:ua.key)||null,ta(X,W,ua,Da);case U:return ua=fn(ua),sa(W,X,aa,ua,Da)}if(L(ua)||G(ua))return W=W.get(aa)||null,ra(X,W,ua,Da,null);if(typeof ua.then=="function")return sa(W,X,aa,Co(ua),Da);if(ua.$$typeof===T)return sa(W,X,aa,Ao(X,ua),Da);No(X,ua)}return null}function Ea(W,X,aa,ua){for(var Da=null,tt=null,Na=X,Va=X=0,Ia=null;Na!==null&&Va<aa.length;Va++){Na.index>Va?(Ia=Na,Na=null):Ia=Na.sibling;var et=la(W,Na,aa[Va],ua);if(et===null){Na===null&&(Na=Ia);break}a&&Na&&et.alternate===null&&t(W,Na),X=r(et,X,Va),tt===null?Da=et:tt.sibling=et,tt=et,Na=Ia}if(Va===aa.length)return e(W,Na),Pa&&Pe(W,Va),Da;if(Na===null){for(;Va<aa.length;Va++)Na=fa(W,aa[Va],ua),Na!==null&&(X=r(Na,X,Va),tt===null?Da=Na:tt.sibling=Na,tt=Na);return Pa&&Pe(W,Va),Da}for(Na=n(Na);Va<aa.length;Va++)Ia=sa(Na,W,Va,aa[Va],ua),Ia!==null&&(a&&Ia.alternate!==null&&Na.delete(Ia.key===null?Va:Ia.key),X=r(Ia,X,Va),tt===null?Da=Ia:tt.sibling=Ia,tt=Ia);return a&&Na.forEach(function(X0){return t(W,X0)}),Pa&&Pe(W,Va),Da}function Ba(W,X,aa,ua){if(aa==null)throw Error(s(151));for(var Da=null,tt=null,Na=X,Va=X=0,Ia=null,et=aa.next();Na!==null&&!et.done;Va++,et=aa.next()){Na.index>Va?(Ia=Na,Na=null):Ia=Na.sibling;var X0=la(W,Na,et.value,ua);if(X0===null){Na===null&&(Na=Ia);break}a&&Na&&X0.alternate===null&&t(W,Na),X=r(X0,X,Va),tt===null?Da=X0:tt.sibling=X0,tt=X0,Na=Ia}if(et.done)return e(W,Na),Pa&&Pe(W,Va),Da;if(Na===null){for(;!et.done;Va++,et=aa.next())et=fa(W,et.value,ua),et!==null&&(X=r(et,X,Va),tt===null?Da=et:tt.sibling=et,tt=et);return Pa&&Pe(W,Va),Da}for(Na=n(Na);!et.done;Va++,et=aa.next())et=sa(Na,W,Va,et.value,ua),et!==null&&(a&&et.alternate!==null&&Na.delete(et.key===null?Va:et.key),X=r(et,X,Va),tt===null?Da=et:tt.sibling=et,tt=et);return a&&Na.forEach(function(t2){return t(W,t2)}),Pa&&Pe(W,Va),Da}function rt(W,X,aa,ua){if(typeof aa=="object"&&aa!==null&&aa.type===p&&aa.key===null&&(aa=aa.props.children),typeof aa=="object"&&aa!==null){switch(aa.$$typeof){case S:a:{for(var Da=aa.key;X!==null;){if(X.key===Da){if(Da=aa.type,Da===p){if(X.tag===7){e(W,X.sibling),ua=i(X,aa.props.children),ua.return=W,W=ua;break a}}else if(X.elementType===Da||typeof Da=="object"&&Da!==null&&Da.$$typeof===U&&fn(Da)===X.type){e(W,X.sibling),ua=i(X,aa.props),oi(ua,aa),ua.return=W,W=ua;break a}e(W,X);break}else t(W,X);X=X.sibling}aa.type===p?(ua=on(aa.props.children,W.mode,ua,aa.key),ua.return=W,W=ua):(ua=jo(aa.type,aa.key,aa.props,null,W.mode,ua),oi(ua,aa),ua.return=W,W=ua)}return x(W);case b:a:{for(Da=aa.key;X!==null;){if(X.key===Da)if(X.tag===4&&X.stateNode.containerInfo===aa.containerInfo&&X.stateNode.implementation===aa.implementation){e(W,X.sibling),ua=i(X,aa.children||[]),ua.return=W,W=ua;break a}else{e(W,X);break}else t(W,X);X=X.sibling}ua=G6(aa,W.mode,ua),ua.return=W,W=ua}return x(W);case U:return aa=fn(aa),rt(W,X,aa,ua)}if(L(aa))return Ea(W,X,aa,ua);if(G(aa)){if(Da=G(aa),typeof Da!="function")throw Error(s(150));return aa=Da.call(aa),Ba(W,X,aa,ua)}if(typeof aa.then=="function")return rt(W,X,Co(aa),ua);if(aa.$$typeof===T)return rt(W,X,Ao(W,aa),ua);No(W,aa)}return typeof aa=="string"&&aa!==""||typeof aa=="number"||typeof aa=="bigint"?(aa=""+aa,X!==null&&X.tag===6?(e(W,X.sibling),ua=i(X,aa),ua.return=W,W=ua):(e(W,X),ua=X6(aa,W.mode,ua),ua.return=W,W=ua),x(W)):e(W,X)}return function(W,X,aa,ua){try{ii=0;var Da=rt(W,X,aa,ua);return ol=null,Da}catch(Na){if(Na===il||Na===Eo)throw Na;var tt=ce(29,Na,null,W.mode);return tt.lanes=ua,tt.return=W,tt}}}var hn=zf(!0),Af=zf(!1),z0=!1;function er(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nr(a,t){a=a.updateQueue,t.updateQueue===a&&(t.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function A0(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function $0(a,t,e){var n=a.updateQueue;if(n===null)return null;if(n=n.shared,(nt&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=ko(a),uf(a,null,e),t}return So(a,n,t,e),ko(a)}function si(a,t,e){if(t=t.updateQueue,t!==null&&(t=t.shared,(e&4194048)!==0)){var n=t.lanes;n&=a.pendingLanes,e|=n,t.lanes=e,v7(a,e)}}function lr(a,t){var e=a.updateQueue,n=a.alternate;if(n!==null&&(n=n.updateQueue,e===n)){var i=null,r=null;if(e=e.firstBaseUpdate,e!==null){do{var x={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};r===null?i=r=x:r=r.next=x,e=e.next}while(e!==null);r===null?i=r=t:r=r.next=t}else i=r=t;e={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},a.updateQueue=e;return}a=e.lastBaseUpdate,a===null?e.firstBaseUpdate=t:a.next=t,e.lastBaseUpdate=t}var ir=!1;function ri(){if(ir){var a=ll;if(a!==null)throw a}}function ci(a,t,e,n){ir=!1;var i=a.updateQueue;z0=!1;var r=i.firstBaseUpdate,x=i.lastBaseUpdate,z=i.shared.pending;if(z!==null){i.shared.pending=null;var B=z,ta=B.next;B.next=null,x===null?r=ta:x.next=ta,x=B;var ra=a.alternate;ra!==null&&(ra=ra.updateQueue,z=ra.lastBaseUpdate,z!==x&&(z===null?ra.firstBaseUpdate=ta:z.next=ta,ra.lastBaseUpdate=B))}if(r!==null){var fa=i.baseState;x=0,ra=ta=B=null,z=r;do{var la=z.lane&-536870913,sa=la!==z.lane;if(sa?(Wa&la)===la:(n&la)===la){la!==0&&la===nl&&(ir=!0),ra!==null&&(ra=ra.next={lane:0,tag:z.tag,payload:z.payload,callback:null,next:null});a:{var Ea=a,Ba=z;la=t;var rt=e;switch(Ba.tag){case 1:if(Ea=Ba.payload,typeof Ea=="function"){fa=Ea.call(rt,fa,la);break a}fa=Ea;break a;case 3:Ea.flags=Ea.flags&-65537|128;case 0:if(Ea=Ba.payload,la=typeof Ea=="function"?Ea.call(rt,fa,la):Ea,la==null)break a;fa=v({},fa,la);break a;case 2:z0=!0}}la=z.callback,la!==null&&(a.flags|=64,sa&&(a.flags|=8192),sa=i.callbacks,sa===null?i.callbacks=[la]:sa.push(la))}else sa={lane:la,tag:z.tag,payload:z.payload,callback:z.callback,next:null},ra===null?(ta=ra=sa,B=fa):ra=ra.next=sa,x|=la;if(z=z.next,z===null){if(z=i.shared.pending,z===null)break;sa=z,z=sa.next,sa.next=null,i.lastBaseUpdate=sa,i.shared.pending=null}}while(!0);ra===null&&(B=fa),i.baseState=B,i.firstBaseUpdate=ta,i.lastBaseUpdate=ra,r===null&&(i.shared.lanes=0),q0|=x,a.lanes=x,a.memoizedState=fa}}function $f(a,t){if(typeof a!="function")throw Error(s(191,a));a.call(t)}function Ef(a,t){var e=a.callbacks;if(e!==null)for(a.callbacks=null,a=0;a<e.length;a++)$f(e[a],t)}var sl=j(null),qo=j(0);function Tf(a,t){a=u0,V(qo,a),V(sl,t),u0=a|t.baseLanes}function or(){V(qo,u0),V(sl,sl.current)}function sr(){u0=qo.current,R(sl),R(qo)}var ue=j(null),Se=null;function E0(a){var t=a.alternate;V(wt,wt.current&1),V(ue,a),Se===null&&(t===null||sl.current!==null||t.memoizedState!==null)&&(Se=a)}function rr(a){V(wt,wt.current),V(ue,a),Se===null&&(Se=a)}function Cf(a){a.tag===22?(V(wt,wt.current),V(ue,a),Se===null&&(Se=a)):T0()}function T0(){V(wt,wt.current),V(ue,ue.current)}function fe(a){R(ue),Se===a&&(Se=null),R(wt)}var wt=j(0);function _o(a){for(var t=a;t!==null;){if(t.tag===13){var e=t.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||mc(e)||pc(e)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break;for(;t.sibling===null;){if(t.return===null||t.return===a)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var e0=0,Ga=null,ot=null,Mt=null,Oo=!1,rl=!1,mn=!1,Do=0,ui=0,cl=null,Vm=0;function gt(){throw Error(s(321))}function cr(a,t){if(t===null)return!1;for(var e=0;e<t.length&&e<a.length;e++)if(!re(a[e],t[e]))return!1;return!0}function ur(a,t,e,n,i,r){return e0=r,Ga=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,$.H=a===null||a.memoizedState===null?m5:Mr,mn=!1,r=e(n,i),mn=!1,rl&&(r=qf(t,e,n,i)),Nf(a),r}function Nf(a){$.H=hi;var t=ot!==null&&ot.next!==null;if(e0=0,Mt=ot=Ga=null,Oo=!1,ui=0,cl=null,t)throw Error(s(300));a===null||zt||(a=a.dependencies,a!==null&&zo(a)&&(zt=!0))}function qf(a,t,e,n){Ga=a;var i=0;do{if(rl&&(cl=null),ui=0,rl=!1,25<=i)throw Error(s(301));if(i+=1,Mt=ot=null,a.updateQueue!=null){var r=a.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}$.H=p5,r=t(e,n)}while(rl);return r}function Qm(){var a=$.H,t=a.useState()[0];return t=typeof t.then=="function"?fi(t):t,a=a.useState()[0],(ot!==null?ot.memoizedState:null)!==a&&(Ga.flags|=1024),t}function fr(){var a=Do!==0;return Do=0,a}function dr(a,t,e){t.updateQueue=a.updateQueue,t.flags&=-2053,a.lanes&=~e}function hr(a){if(Oo){for(a=a.memoizedState;a!==null;){var t=a.queue;t!==null&&(t.pending=null),a=a.next}Oo=!1}e0=0,Mt=ot=Ga=null,rl=!1,ui=Do=0,cl=null}function Xt(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?Ga.memoizedState=Mt=a:Mt=Mt.next=a,Mt}function St(){if(ot===null){var a=Ga.alternate;a=a!==null?a.memoizedState:null}else a=ot.next;var t=Mt===null?Ga.memoizedState:Mt.next;if(t!==null)Mt=t,ot=a;else{if(a===null)throw Ga.alternate===null?Error(s(467)):Error(s(310));ot=a,a={memoizedState:ot.memoizedState,baseState:ot.baseState,baseQueue:ot.baseQueue,queue:ot.queue,next:null},Mt===null?Ga.memoizedState=Mt=a:Mt=Mt.next=a}return Mt}function Ro(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fi(a){var t=ui;return ui+=1,cl===null&&(cl=[]),a=kf(cl,a,t),t=Ga,(Mt===null?t.memoizedState:Mt.next)===null&&(t=t.alternate,$.H=t===null||t.memoizedState===null?m5:Mr),a}function Uo(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return fi(a);if(a.$$typeof===T)return Dt(a)}throw Error(s(438,String(a)))}function mr(a){var t=null,e=Ga.updateQueue;if(e!==null&&(t=e.memoCache),t==null){var n=Ga.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),e===null&&(e=Ro(),Ga.updateQueue=e),e.memoCache=t,e=t.data[t.index],e===void 0)for(e=t.data[t.index]=Array(a),n=0;n<a;n++)e[n]=I;return t.index++,e}function n0(a,t){return typeof t=="function"?t(a):t}function Bo(a){var t=St();return pr(t,ot,a)}function pr(a,t,e){var n=a.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var i=a.baseQueue,r=n.pending;if(r!==null){if(i!==null){var x=i.next;i.next=r.next,r.next=x}t.baseQueue=i=r,n.pending=null}if(r=a.baseState,i===null)a.memoizedState=r;else{t=i.next;var z=x=null,B=null,ta=t,ra=!1;do{var fa=ta.lane&-536870913;if(fa!==ta.lane?(Wa&fa)===fa:(e0&fa)===fa){var la=ta.revertLane;if(la===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:ta.action,hasEagerState:ta.hasEagerState,eagerState:ta.eagerState,next:null}),fa===nl&&(ra=!0);else if((e0&la)===la){ta=ta.next,la===nl&&(ra=!0);continue}else fa={lane:0,revertLane:ta.revertLane,gesture:null,action:ta.action,hasEagerState:ta.hasEagerState,eagerState:ta.eagerState,next:null},B===null?(z=B=fa,x=r):B=B.next=fa,Ga.lanes|=la,q0|=la;fa=ta.action,mn&&e(r,fa),r=ta.hasEagerState?ta.eagerState:e(r,fa)}else la={lane:fa,revertLane:ta.revertLane,gesture:ta.gesture,action:ta.action,hasEagerState:ta.hasEagerState,eagerState:ta.eagerState,next:null},B===null?(z=B=la,x=r):B=B.next=la,Ga.lanes|=fa,q0|=fa;ta=ta.next}while(ta!==null&&ta!==t);if(B===null?x=r:B.next=z,!re(r,a.memoizedState)&&(zt=!0,ra&&(e=ll,e!==null)))throw e;a.memoizedState=r,a.baseState=x,a.baseQueue=B,n.lastRenderedState=r}return i===null&&(n.lanes=0),[a.memoizedState,n.dispatch]}function yr(a){var t=St(),e=t.queue;if(e===null)throw Error(s(311));e.lastRenderedReducer=a;var n=e.dispatch,i=e.pending,r=t.memoizedState;if(i!==null){e.pending=null;var x=i=i.next;do r=a(r,x.action),x=x.next;while(x!==i);re(r,t.memoizedState)||(zt=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),e.lastRenderedState=r}return[r,n]}function _f(a,t,e){var n=Ga,i=St(),r=Pa;if(r){if(e===void 0)throw Error(s(407));e=e()}else e=t();var x=!re((ot||i).memoizedState,e);if(x&&(i.memoizedState=e,zt=!0),i=i.queue,gr(Rf.bind(null,n,i,a),[a]),i.getSnapshot!==t||x||Mt!==null&&Mt.memoizedState.tag&1){if(n.flags|=2048,ul(9,{destroy:void 0},Df.bind(null,n,i,e,t),null),ct===null)throw Error(s(349));r||(e0&127)!==0||Of(n,t,e)}return e}function Of(a,t,e){a.flags|=16384,a={getSnapshot:t,value:e},t=Ga.updateQueue,t===null?(t=Ro(),Ga.updateQueue=t,t.stores=[a]):(e=t.stores,e===null?t.stores=[a]:e.push(a))}function Df(a,t,e,n){t.value=e,t.getSnapshot=n,Uf(t)&&Bf(a)}function Rf(a,t,e){return e(function(){Uf(t)&&Bf(a)})}function Uf(a){var t=a.getSnapshot;a=a.value;try{var e=t();return!re(a,e)}catch{return!0}}function Bf(a){var t=ln(a,2);t!==null&&ee(t,a,2)}function vr(a){var t=Xt();if(typeof a=="function"){var e=a;if(a=e(),mn){Jt(!0);try{e()}finally{Jt(!1)}}}return t.memoizedState=t.baseState=a,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n0,lastRenderedState:a},t}function Hf(a,t,e,n){return a.baseState=e,pr(a,ot,typeof n=="function"?n:n0)}function Zm(a,t,e,n,i){if(Yo(a))throw Error(s(485));if(a=t.action,a!==null){var r={payload:i,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){r.listeners.push(x)}};$.T!==null?e(!0):r.isTransition=!1,n(r),e=t.pending,e===null?(r.next=t.pending=r,Lf(t,r)):(r.next=e.next,t.pending=e.next=r)}}function Lf(a,t){var e=t.action,n=t.payload,i=a.state;if(t.isTransition){var r=$.T,x={};$.T=x;try{var z=e(i,n),B=$.S;B!==null&&B(x,z),Yf(a,t,z)}catch(ta){xr(a,t,ta)}finally{r!==null&&x.types!==null&&(r.types=x.types),$.T=r}}else try{r=e(i,n),Yf(a,t,r)}catch(ta){xr(a,t,ta)}}function Yf(a,t,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(n){Xf(a,t,n)},function(n){return xr(a,t,n)}):Xf(a,t,e)}function Xf(a,t,e){t.status="fulfilled",t.value=e,Gf(t),a.state=e,t=a.pending,t!==null&&(e=t.next,e===t?a.pending=null:(e=e.next,t.next=e,Lf(a,e)))}function xr(a,t,e){var n=a.pending;if(a.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=e,Gf(t),t=t.next;while(t!==n)}a.action=null}function Gf(a){a=a.listeners;for(var t=0;t<a.length;t++)(0,a[t])()}function Vf(a,t){return t}function Qf(a,t){if(Pa){var e=ct.formState;if(e!==null){a:{var n=Ga;if(Pa){if(ut){t:{for(var i=ut,r=we;i.nodeType!==8;){if(!r){i=null;break t}if(i=ke(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){ut=ke(i.nextSibling),n=i.data==="F!";break a}}j0(n)}n=!1}n&&(t=e[0])}}return e=Xt(),e.memoizedState=e.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vf,lastRenderedState:t},e.queue=n,e=f5.bind(null,Ga,n),n.dispatch=e,n=vr(!1),r=jr.bind(null,Ga,!1,n.queue),n=Xt(),i={state:t,dispatch:null,action:a,pending:null},n.queue=i,e=Zm.bind(null,Ga,i,r,e),i.dispatch=e,n.memoizedState=a,[t,e,!1]}function Zf(a){var t=St();return Kf(t,ot,a)}function Kf(a,t,e){if(t=pr(a,t,Vf)[0],a=Bo(n0)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=fi(t)}catch(x){throw x===il?Eo:x}else n=t;t=St();var i=t.queue,r=i.dispatch;return e!==t.memoizedState&&(Ga.flags|=2048,ul(9,{destroy:void 0},Km.bind(null,i,e),null)),[n,r,a]}function Km(a,t){a.action=t}function Jf(a){var t=St(),e=ot;if(e!==null)return Kf(t,e,a);St(),t=t.memoizedState,e=St();var n=e.queue.dispatch;return e.memoizedState=a,[t,n,!1]}function ul(a,t,e,n){return a={tag:a,create:e,deps:n,inst:t,next:null},t=Ga.updateQueue,t===null&&(t=Ro(),Ga.updateQueue=t),e=t.lastEffect,e===null?t.lastEffect=a.next=a:(n=e.next,e.next=a,a.next=n,t.lastEffect=a),a}function Ff(){return St().memoizedState}function Ho(a,t,e,n){var i=Xt();Ga.flags|=a,i.memoizedState=ul(1|t,{destroy:void 0},e,n===void 0?null:n)}function Lo(a,t,e,n){var i=St();n=n===void 0?null:n;var r=i.memoizedState.inst;ot!==null&&n!==null&&cr(n,ot.memoizedState.deps)?i.memoizedState=ul(t,r,e,n):(Ga.flags|=a,i.memoizedState=ul(1|t,r,e,n))}function Wf(a,t){Ho(8390656,8,a,t)}function gr(a,t){Lo(2048,8,a,t)}function Jm(a){Ga.flags|=4;var t=Ga.updateQueue;if(t===null)t=Ro(),Ga.updateQueue=t,t.events=[a];else{var e=t.events;e===null?t.events=[a]:e.push(a)}}function If(a){var t=St().memoizedState;return Jm({ref:t,nextImpl:a}),function(){if((nt&2)!==0)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Pf(a,t){return Lo(4,2,a,t)}function a5(a,t){return Lo(4,4,a,t)}function t5(a,t){if(typeof t=="function"){a=a();var e=t(a);return function(){typeof e=="function"?e():t(null)}}if(t!=null)return a=a(),t.current=a,function(){t.current=null}}function e5(a,t,e){e=e!=null?e.concat([a]):null,Lo(4,4,t5.bind(null,t,a),e)}function br(){}function n5(a,t){var e=St();t=t===void 0?null:t;var n=e.memoizedState;return t!==null&&cr(t,n[1])?n[0]:(e.memoizedState=[a,t],a)}function l5(a,t){var e=St();t=t===void 0?null:t;var n=e.memoizedState;if(t!==null&&cr(t,n[1]))return n[0];if(n=a(),mn){Jt(!0);try{a()}finally{Jt(!1)}}return e.memoizedState=[n,t],n}function wr(a,t,e){return e===void 0||(e0&1073741824)!==0&&(Wa&261930)===0?a.memoizedState=t:(a.memoizedState=e,a=id(),Ga.lanes|=a,q0|=a,e)}function i5(a,t,e,n){return re(e,t)?e:sl.current!==null?(a=wr(a,e,n),re(a,t)||(zt=!0),a):(e0&42)===0||(e0&1073741824)!==0&&(Wa&261930)===0?(zt=!0,a.memoizedState=e):(a=id(),Ga.lanes|=a,q0|=a,t)}function o5(a,t,e,n,i){var r=N.p;N.p=r!==0&&8>r?r:8;var x=$.T,z={};$.T=z,jr(a,!1,t,e);try{var B=i(),ta=$.S;if(ta!==null&&ta(z,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var ra=Gm(B,n);di(a,t,ra,me(a))}else di(a,t,n,me(a))}catch(fa){di(a,t,{then:function(){},status:"rejected",reason:fa},me())}finally{N.p=r,x!==null&&z.types!==null&&(x.types=z.types),$.T=x}}function Fm(){}function Sr(a,t,e,n){if(a.tag!==5)throw Error(s(476));var i=s5(a).queue;o5(a,i,t,D,e===null?Fm:function(){return r5(a),e(n)})}function s5(a){var t=a.memoizedState;if(t!==null)return t;t={memoizedState:D,baseState:D,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:n0,lastRenderedState:D},next:null};var e={};return t.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:n0,lastRenderedState:e},next:null},a.memoizedState=t,a=a.alternate,a!==null&&(a.memoizedState=t),t}function r5(a){var t=s5(a);t.next===null&&(t=a.alternate.memoizedState),di(a,t.next.queue,{},me())}function kr(){return Dt(Ei)}function c5(){return St().memoizedState}function u5(){return St().memoizedState}function Wm(a){for(var t=a.return;t!==null;){switch(t.tag){case 24:case 3:var e=me();a=A0(e);var n=$0(t,a,e);n!==null&&(ee(n,t,e),si(n,t,e)),t={cache:I6()},a.payload=t;return}t=t.return}}function Im(a,t,e){var n=me();e={lane:n,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},Yo(a)?d5(t,e):(e=L6(a,t,e,n),e!==null&&(ee(e,a,n),h5(e,t,n)))}function f5(a,t,e){var n=me();di(a,t,e,n)}function di(a,t,e,n){var i={lane:n,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(Yo(a))d5(t,i);else{var r=a.alternate;if(a.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var x=t.lastRenderedState,z=r(x,e);if(i.hasEagerState=!0,i.eagerState=z,re(z,x))return So(a,t,i,0),ct===null&&wo(),!1}catch{}if(e=L6(a,t,i,n),e!==null)return ee(e,a,n),h5(e,t,n),!0}return!1}function jr(a,t,e,n){if(n={lane:2,revertLane:ec(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Yo(a)){if(t)throw Error(s(479))}else t=L6(a,e,n,2),t!==null&&ee(t,a,2)}function Yo(a){var t=a.alternate;return a===Ga||t!==null&&t===Ga}function d5(a,t){rl=Oo=!0;var e=a.pending;e===null?t.next=t:(t.next=e.next,e.next=t),a.pending=t}function h5(a,t,e){if((e&4194048)!==0){var n=t.lanes;n&=a.pendingLanes,e|=n,t.lanes=e,v7(a,e)}}var hi={readContext:Dt,use:Uo,useCallback:gt,useContext:gt,useEffect:gt,useImperativeHandle:gt,useLayoutEffect:gt,useInsertionEffect:gt,useMemo:gt,useReducer:gt,useRef:gt,useState:gt,useDebugValue:gt,useDeferredValue:gt,useTransition:gt,useSyncExternalStore:gt,useId:gt,useHostTransitionStatus:gt,useFormState:gt,useActionState:gt,useOptimistic:gt,useMemoCache:gt,useCacheRefresh:gt};hi.useEffectEvent=gt;var m5={readContext:Dt,use:Uo,useCallback:function(a,t){return Xt().memoizedState=[a,t===void 0?null:t],a},useContext:Dt,useEffect:Wf,useImperativeHandle:function(a,t,e){e=e!=null?e.concat([a]):null,Ho(4194308,4,t5.bind(null,t,a),e)},useLayoutEffect:function(a,t){return Ho(4194308,4,a,t)},useInsertionEffect:function(a,t){Ho(4,2,a,t)},useMemo:function(a,t){var e=Xt();t=t===void 0?null:t;var n=a();if(mn){Jt(!0);try{a()}finally{Jt(!1)}}return e.memoizedState=[n,t],n},useReducer:function(a,t,e){var n=Xt();if(e!==void 0){var i=e(t);if(mn){Jt(!0);try{e(t)}finally{Jt(!1)}}}else i=t;return n.memoizedState=n.baseState=i,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:i},n.queue=a,a=a.dispatch=Im.bind(null,Ga,a),[n.memoizedState,a]},useRef:function(a){var t=Xt();return a={current:a},t.memoizedState=a},useState:function(a){a=vr(a);var t=a.queue,e=f5.bind(null,Ga,t);return t.dispatch=e,[a.memoizedState,e]},useDebugValue:br,useDeferredValue:function(a,t){var e=Xt();return wr(e,a,t)},useTransition:function(){var a=vr(!1);return a=o5.bind(null,Ga,a.queue,!0,!1),Xt().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,t,e){var n=Ga,i=Xt();if(Pa){if(e===void 0)throw Error(s(407));e=e()}else{if(e=t(),ct===null)throw Error(s(349));(Wa&127)!==0||Of(n,t,e)}i.memoizedState=e;var r={value:e,getSnapshot:t};return i.queue=r,Wf(Rf.bind(null,n,r,a),[a]),n.flags|=2048,ul(9,{destroy:void 0},Df.bind(null,n,r,e,t),null),e},useId:function(){var a=Xt(),t=ct.identifierPrefix;if(Pa){var e=Re,n=De;e=(n&~(1<<32-Lt(n)-1)).toString(32)+e,t="_"+t+"R_"+e,e=Do++,0<e&&(t+="H"+e.toString(32)),t+="_"}else e=Vm++,t="_"+t+"r_"+e.toString(32)+"_";return a.memoizedState=t},useHostTransitionStatus:kr,useFormState:Qf,useActionState:Qf,useOptimistic:function(a){var t=Xt();t.memoizedState=t.baseState=a;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=e,t=jr.bind(null,Ga,!0,e),e.dispatch=t,[a,t]},useMemoCache:mr,useCacheRefresh:function(){return Xt().memoizedState=Wm.bind(null,Ga)},useEffectEvent:function(a){var t=Xt(),e={impl:a};return t.memoizedState=e,function(){if((nt&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}},Mr={readContext:Dt,use:Uo,useCallback:n5,useContext:Dt,useEffect:gr,useImperativeHandle:e5,useInsertionEffect:Pf,useLayoutEffect:a5,useMemo:l5,useReducer:Bo,useRef:Ff,useState:function(){return Bo(n0)},useDebugValue:br,useDeferredValue:function(a,t){var e=St();return i5(e,ot.memoizedState,a,t)},useTransition:function(){var a=Bo(n0)[0],t=St().memoizedState;return[typeof a=="boolean"?a:fi(a),t]},useSyncExternalStore:_f,useId:c5,useHostTransitionStatus:kr,useFormState:Zf,useActionState:Zf,useOptimistic:function(a,t){var e=St();return Hf(e,ot,a,t)},useMemoCache:mr,useCacheRefresh:u5};Mr.useEffectEvent=If;var p5={readContext:Dt,use:Uo,useCallback:n5,useContext:Dt,useEffect:gr,useImperativeHandle:e5,useInsertionEffect:Pf,useLayoutEffect:a5,useMemo:l5,useReducer:yr,useRef:Ff,useState:function(){return yr(n0)},useDebugValue:br,useDeferredValue:function(a,t){var e=St();return ot===null?wr(e,a,t):i5(e,ot.memoizedState,a,t)},useTransition:function(){var a=yr(n0)[0],t=St().memoizedState;return[typeof a=="boolean"?a:fi(a),t]},useSyncExternalStore:_f,useId:c5,useHostTransitionStatus:kr,useFormState:Jf,useActionState:Jf,useOptimistic:function(a,t){var e=St();return ot!==null?Hf(e,ot,a,t):(e.baseState=a,[a,e.queue.dispatch])},useMemoCache:mr,useCacheRefresh:u5};p5.useEffectEvent=If;function zr(a,t,e,n){t=a.memoizedState,e=e(n,t),e=e==null?t:v({},t,e),a.memoizedState=e,a.lanes===0&&(a.updateQueue.baseState=e)}var Ar={enqueueSetState:function(a,t,e){a=a._reactInternals;var n=me(),i=A0(n);i.payload=t,e!=null&&(i.callback=e),t=$0(a,i,n),t!==null&&(ee(t,a,n),si(t,a,n))},enqueueReplaceState:function(a,t,e){a=a._reactInternals;var n=me(),i=A0(n);i.tag=1,i.payload=t,e!=null&&(i.callback=e),t=$0(a,i,n),t!==null&&(ee(t,a,n),si(t,a,n))},enqueueForceUpdate:function(a,t){a=a._reactInternals;var e=me(),n=A0(e);n.tag=2,t!=null&&(n.callback=t),t=$0(a,n,e),t!==null&&(ee(t,a,e),si(t,a,e))}};function y5(a,t,e,n,i,r,x){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(n,r,x):t.prototype&&t.prototype.isPureReactComponent?!Pl(e,n)||!Pl(i,r):!0}function v5(a,t,e,n){a=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(e,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(e,n),t.state!==a&&Ar.enqueueReplaceState(t,t.state,null)}function pn(a,t){var e=t;if("ref"in t){e={};for(var n in t)n!=="ref"&&(e[n]=t[n])}if(a=a.defaultProps){e===t&&(e=v({},e));for(var i in a)e[i]===void 0&&(e[i]=a[i])}return e}function x5(a){bo(a)}function g5(a){console.error(a)}function b5(a){bo(a)}function Xo(a,t){try{var e=a.onUncaughtError;e(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function w5(a,t,e){try{var n=a.onCaughtError;n(e.value,{componentStack:e.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function $r(a,t,e){return e=A0(e),e.tag=3,e.payload={element:null},e.callback=function(){Xo(a,t)},e}function S5(a){return a=A0(a),a.tag=3,a}function k5(a,t,e,n){var i=e.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;a.payload=function(){return i(r)},a.callback=function(){w5(t,e,n)}}var x=e.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(a.callback=function(){w5(t,e,n),typeof i!="function"&&(_0===null?_0=new Set([this]):_0.add(this));var z=n.stack;this.componentDidCatch(n.value,{componentStack:z!==null?z:""})})}function Pm(a,t,e,n,i){if(e.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=e.alternate,t!==null&&el(t,e,i,!0),e=ue.current,e!==null){switch(e.tag){case 31:case 13:return Se===null?ts():e.alternate===null&&bt===0&&(bt=3),e.flags&=-257,e.flags|=65536,e.lanes=i,n===To?e.flags|=16384:(t=e.updateQueue,t===null?e.updateQueue=new Set([n]):t.add(n),Pr(a,n,i)),!1;case 22:return e.flags|=65536,n===To?e.flags|=16384:(t=e.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},e.updateQueue=t):(e=t.retryQueue,e===null?t.retryQueue=new Set([n]):e.add(n)),Pr(a,n,i)),!1}throw Error(s(435,e.tag))}return Pr(a,n,i),ts(),!1}if(Pa)return t=ue.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Z6&&(a=Error(s(422),{cause:n}),ei(xe(a,e)))):(n!==Z6&&(t=Error(s(423),{cause:n}),ei(xe(t,e))),a=a.current.alternate,a.flags|=65536,i&=-i,a.lanes|=i,n=xe(n,e),i=$r(a.stateNode,n,i),lr(a,i),bt!==4&&(bt=2)),!1;var r=Error(s(520),{cause:n});if(r=xe(r,e),wi===null?wi=[r]:wi.push(r),bt!==4&&(bt=2),t===null)return!0;n=xe(n,e),e=t;do{switch(e.tag){case 3:return e.flags|=65536,a=i&-i,e.lanes|=a,a=$r(e.stateNode,n,a),lr(e,a),!1;case 1:if(t=e.type,r=e.stateNode,(e.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(_0===null||!_0.has(r))))return e.flags|=65536,i&=-i,e.lanes|=i,i=S5(i),k5(i,a,e,n),lr(e,i),!1}e=e.return}while(e!==null);return!1}var Er=Error(s(461)),zt=!1;function Rt(a,t,e,n){t.child=a===null?Af(t,null,e,n):hn(t,a.child,e,n)}function j5(a,t,e,n,i){e=e.render;var r=t.ref;if("ref"in n){var x={};for(var z in n)z!=="ref"&&(x[z]=n[z])}else x=n;return cn(t),n=ur(a,t,e,x,r,i),z=fr(),a!==null&&!zt?(dr(a,t,i),l0(a,t,i)):(Pa&&z&&V6(t),t.flags|=1,Rt(a,t,n,i),t.child)}function M5(a,t,e,n,i){if(a===null){var r=e.type;return typeof r=="function"&&!Y6(r)&&r.defaultProps===void 0&&e.compare===null?(t.tag=15,t.type=r,z5(a,t,r,n,i)):(a=jo(e.type,null,n,t,t.mode,i),a.ref=t.ref,a.return=t,t.child=a)}if(r=a.child,!Rr(a,i)){var x=r.memoizedProps;if(e=e.compare,e=e!==null?e:Pl,e(x,n)&&a.ref===t.ref)return l0(a,t,i)}return t.flags|=1,a=Ie(r,n),a.ref=t.ref,a.return=t,t.child=a}function z5(a,t,e,n,i){if(a!==null){var r=a.memoizedProps;if(Pl(r,n)&&a.ref===t.ref)if(zt=!1,t.pendingProps=n=r,Rr(a,i))(a.flags&131072)!==0&&(zt=!0);else return t.lanes=a.lanes,l0(a,t,i)}return Tr(a,t,e,n,i)}function A5(a,t,e,n){var i=n.children,r=a!==null?a.memoizedState:null;if(a===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|e:e,a!==null){for(n=t.child=a.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~r}else n=0,t.child=null;return $5(a,t,r,e,n)}if((e&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},a!==null&&$o(t,r!==null?r.cachePool:null),r!==null?Tf(t,r):or(),Cf(t);else return n=t.lanes=536870912,$5(a,t,r!==null?r.baseLanes|e:e,e,n)}else r!==null?($o(t,r.cachePool),Tf(t,r),T0(),t.memoizedState=null):(a!==null&&$o(t,null),or(),T0());return Rt(a,t,i,e),t.child}function mi(a,t){return a!==null&&a.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function $5(a,t,e,n,i){var r=ar();return r=r===null?null:{parent:jt._currentValue,pool:r},t.memoizedState={baseLanes:e,cachePool:r},a!==null&&$o(t,null),or(),Cf(t),a!==null&&el(a,t,n,!0),t.childLanes=i,null}function Go(a,t){return t=Qo({mode:t.mode,children:t.children},a.mode),t.ref=a.ref,a.child=t,t.return=a,t}function E5(a,t,e){return hn(t,a.child,null,e),a=Go(t,t.pendingProps),a.flags|=2,fe(t),t.memoizedState=null,a}function ap(a,t,e){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,a===null){if(Pa){if(n.mode==="hidden")return a=Go(t,n),t.lanes=536870912,mi(null,a);if(rr(t),(a=ut)?(a=Ld(a,we),a=a!==null&&a.data==="&"?a:null,a!==null&&(t.memoizedState={dehydrated:a,treeContext:S0!==null?{id:De,overflow:Re}:null,retryLane:536870912,hydrationErrors:null},e=df(a),e.return=t,t.child=e,Ot=t,ut=null)):a=null,a===null)throw j0(t);return t.lanes=536870912,null}return Go(t,n)}var r=a.memoizedState;if(r!==null){var x=r.dehydrated;if(rr(t),i)if(t.flags&256)t.flags&=-257,t=E5(a,t,e);else if(t.memoizedState!==null)t.child=a.child,t.flags|=128,t=null;else throw Error(s(558));else if(zt||el(a,t,e,!1),i=(e&a.childLanes)!==0,zt||i){if(n=ct,n!==null&&(x=x7(n,e),x!==0&&x!==r.retryLane))throw r.retryLane=x,ln(a,x),ee(n,a,x),Er;ts(),t=E5(a,t,e)}else a=r.treeContext,ut=ke(x.nextSibling),Ot=t,Pa=!0,k0=null,we=!1,a!==null&&pf(t,a),t=Go(t,n),t.flags|=4096;return t}return a=Ie(a.child,{mode:n.mode,children:n.children}),a.ref=t.ref,t.child=a,a.return=t,a}function Vo(a,t){var e=t.ref;if(e===null)a!==null&&a.ref!==null&&(t.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(s(284));(a===null||a.ref!==e)&&(t.flags|=4194816)}}function Tr(a,t,e,n,i){return cn(t),e=ur(a,t,e,n,void 0,i),n=fr(),a!==null&&!zt?(dr(a,t,i),l0(a,t,i)):(Pa&&n&&V6(t),t.flags|=1,Rt(a,t,e,i),t.child)}function T5(a,t,e,n,i,r){return cn(t),t.updateQueue=null,e=qf(t,n,e,i),Nf(a),n=fr(),a!==null&&!zt?(dr(a,t,r),l0(a,t,r)):(Pa&&n&&V6(t),t.flags|=1,Rt(a,t,e,r),t.child)}function C5(a,t,e,n,i){if(cn(t),t.stateNode===null){var r=In,x=e.contextType;typeof x=="object"&&x!==null&&(r=Dt(x)),r=new e(n,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Ar,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=n,r.state=t.memoizedState,r.refs={},er(t),x=e.contextType,r.context=typeof x=="object"&&x!==null?Dt(x):In,r.state=t.memoizedState,x=e.getDerivedStateFromProps,typeof x=="function"&&(zr(t,e,x,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(x=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),x!==r.state&&Ar.enqueueReplaceState(r,r.state,null),ci(t,n,r,i),ri(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(a===null){r=t.stateNode;var z=t.memoizedProps,B=pn(e,z);r.props=B;var ta=r.context,ra=e.contextType;x=In,typeof ra=="object"&&ra!==null&&(x=Dt(ra));var fa=e.getDerivedStateFromProps;ra=typeof fa=="function"||typeof r.getSnapshotBeforeUpdate=="function",z=t.pendingProps!==z,ra||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(z||ta!==x)&&v5(t,r,n,x),z0=!1;var la=t.memoizedState;r.state=la,ci(t,n,r,i),ri(),ta=t.memoizedState,z||la!==ta||z0?(typeof fa=="function"&&(zr(t,e,fa,n),ta=t.memoizedState),(B=z0||y5(t,e,B,n,la,ta,x))?(ra||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=ta),r.props=n,r.state=ta,r.context=x,n=B):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{r=t.stateNode,nr(a,t),x=t.memoizedProps,ra=pn(e,x),r.props=ra,fa=t.pendingProps,la=r.context,ta=e.contextType,B=In,typeof ta=="object"&&ta!==null&&(B=Dt(ta)),z=e.getDerivedStateFromProps,(ta=typeof z=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(x!==fa||la!==B)&&v5(t,r,n,B),z0=!1,la=t.memoizedState,r.state=la,ci(t,n,r,i),ri();var sa=t.memoizedState;x!==fa||la!==sa||z0||a!==null&&a.dependencies!==null&&zo(a.dependencies)?(typeof z=="function"&&(zr(t,e,z,n),sa=t.memoizedState),(ra=z0||y5(t,e,ra,n,la,sa,B)||a!==null&&a.dependencies!==null&&zo(a.dependencies))?(ta||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,sa,B),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,sa,B)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||x===a.memoizedProps&&la===a.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||x===a.memoizedProps&&la===a.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=sa),r.props=n,r.state=sa,r.context=B,n=ra):(typeof r.componentDidUpdate!="function"||x===a.memoizedProps&&la===a.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||x===a.memoizedProps&&la===a.memoizedState||(t.flags|=1024),n=!1)}return r=n,Vo(a,t),n=(t.flags&128)!==0,r||n?(r=t.stateNode,e=n&&typeof e.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,a!==null&&n?(t.child=hn(t,a.child,null,i),t.child=hn(t,null,e,i)):Rt(a,t,e,i),t.memoizedState=r.state,a=t.child):a=l0(a,t,i),a}function N5(a,t,e,n){return sn(),t.flags|=256,Rt(a,t,e,n),t.child}var Cr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Nr(a){return{baseLanes:a,cachePool:wf()}}function qr(a,t,e){return a=a!==null?a.childLanes&~e:0,t&&(a|=he),a}function q5(a,t,e){var n=t.pendingProps,i=!1,r=(t.flags&128)!==0,x;if((x=r)||(x=a!==null&&a.memoizedState===null?!1:(wt.current&2)!==0),x&&(i=!0,t.flags&=-129),x=(t.flags&32)!==0,t.flags&=-33,a===null){if(Pa){if(i?E0(t):T0(),(a=ut)?(a=Ld(a,we),a=a!==null&&a.data!=="&"?a:null,a!==null&&(t.memoizedState={dehydrated:a,treeContext:S0!==null?{id:De,overflow:Re}:null,retryLane:536870912,hydrationErrors:null},e=df(a),e.return=t,t.child=e,Ot=t,ut=null)):a=null,a===null)throw j0(t);return pc(a)?t.lanes=32:t.lanes=536870912,null}var z=n.children;return n=n.fallback,i?(T0(),i=t.mode,z=Qo({mode:"hidden",children:z},i),n=on(n,i,e,null),z.return=t,n.return=t,z.sibling=n,t.child=z,n=t.child,n.memoizedState=Nr(e),n.childLanes=qr(a,x,e),t.memoizedState=Cr,mi(null,n)):(E0(t),_r(t,z))}var B=a.memoizedState;if(B!==null&&(z=B.dehydrated,z!==null)){if(r)t.flags&256?(E0(t),t.flags&=-257,t=Or(a,t,e)):t.memoizedState!==null?(T0(),t.child=a.child,t.flags|=128,t=null):(T0(),z=n.fallback,i=t.mode,n=Qo({mode:"visible",children:n.children},i),z=on(z,i,e,null),z.flags|=2,n.return=t,z.return=t,n.sibling=z,t.child=n,hn(t,a.child,null,e),n=t.child,n.memoizedState=Nr(e),n.childLanes=qr(a,x,e),t.memoizedState=Cr,t=mi(null,n));else if(E0(t),pc(z)){if(x=z.nextSibling&&z.nextSibling.dataset,x)var ta=x.dgst;x=ta,n=Error(s(419)),n.stack="",n.digest=x,ei({value:n,source:null,stack:null}),t=Or(a,t,e)}else if(zt||el(a,t,e,!1),x=(e&a.childLanes)!==0,zt||x){if(x=ct,x!==null&&(n=x7(x,e),n!==0&&n!==B.retryLane))throw B.retryLane=n,ln(a,n),ee(x,a,n),Er;mc(z)||ts(),t=Or(a,t,e)}else mc(z)?(t.flags|=192,t.child=a.child,t=null):(a=B.treeContext,ut=ke(z.nextSibling),Ot=t,Pa=!0,k0=null,we=!1,a!==null&&pf(t,a),t=_r(t,n.children),t.flags|=4096);return t}return i?(T0(),z=n.fallback,i=t.mode,B=a.child,ta=B.sibling,n=Ie(B,{mode:"hidden",children:n.children}),n.subtreeFlags=B.subtreeFlags&65011712,ta!==null?z=Ie(ta,z):(z=on(z,i,e,null),z.flags|=2),z.return=t,n.return=t,n.sibling=z,t.child=n,mi(null,n),n=t.child,z=a.child.memoizedState,z===null?z=Nr(e):(i=z.cachePool,i!==null?(B=jt._currentValue,i=i.parent!==B?{parent:B,pool:B}:i):i=wf(),z={baseLanes:z.baseLanes|e,cachePool:i}),n.memoizedState=z,n.childLanes=qr(a,x,e),t.memoizedState=Cr,mi(a.child,n)):(E0(t),e=a.child,a=e.sibling,e=Ie(e,{mode:"visible",children:n.children}),e.return=t,e.sibling=null,a!==null&&(x=t.deletions,x===null?(t.deletions=[a],t.flags|=16):x.push(a)),t.child=e,t.memoizedState=null,e)}function _r(a,t){return t=Qo({mode:"visible",children:t},a.mode),t.return=a,a.child=t}function Qo(a,t){return a=ce(22,a,null,t),a.lanes=0,a}function Or(a,t,e){return hn(t,a.child,null,e),a=_r(t,t.pendingProps.children),a.flags|=2,t.memoizedState=null,a}function _5(a,t,e){a.lanes|=t;var n=a.alternate;n!==null&&(n.lanes|=t),F6(a.return,t,e)}function Dr(a,t,e,n,i,r){var x=a.memoizedState;x===null?a.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:e,tailMode:i,treeForkCount:r}:(x.isBackwards=t,x.rendering=null,x.renderingStartTime=0,x.last=n,x.tail=e,x.tailMode=i,x.treeForkCount=r)}function O5(a,t,e){var n=t.pendingProps,i=n.revealOrder,r=n.tail;n=n.children;var x=wt.current,z=(x&2)!==0;if(z?(x=x&1|2,t.flags|=128):x&=1,V(wt,x),Rt(a,t,n,e),n=Pa?ti:0,!z&&a!==null&&(a.flags&128)!==0)a:for(a=t.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&_5(a,e,t);else if(a.tag===19)_5(a,e,t);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break a;for(;a.sibling===null;){if(a.return===null||a.return===t)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(i){case"forwards":for(e=t.child,i=null;e!==null;)a=e.alternate,a!==null&&_o(a)===null&&(i=e),e=e.sibling;e=i,e===null?(i=t.child,t.child=null):(i=e.sibling,e.sibling=null),Dr(t,!1,i,e,r,n);break;case"backwards":case"unstable_legacy-backwards":for(e=null,i=t.child,t.child=null;i!==null;){if(a=i.alternate,a!==null&&_o(a)===null){t.child=i;break}a=i.sibling,i.sibling=e,e=i,i=a}Dr(t,!0,e,null,r,n);break;case"together":Dr(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function l0(a,t,e){if(a!==null&&(t.dependencies=a.dependencies),q0|=t.lanes,(e&t.childLanes)===0)if(a!==null){if(el(a,t,e,!1),(e&t.childLanes)===0)return null}else return null;if(a!==null&&t.child!==a.child)throw Error(s(153));if(t.child!==null){for(a=t.child,e=Ie(a,a.pendingProps),t.child=e,e.return=t;a.sibling!==null;)a=a.sibling,e=e.sibling=Ie(a,a.pendingProps),e.return=t;e.sibling=null}return t.child}function Rr(a,t){return(a.lanes&t)!==0?!0:(a=a.dependencies,!!(a!==null&&zo(a)))}function tp(a,t,e){switch(t.tag){case 3:ka(t,t.stateNode.containerInfo),M0(t,jt,a.memoizedState.cache),sn();break;case 27:case 5:Aa(t);break;case 4:ka(t,t.stateNode.containerInfo);break;case 10:M0(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,rr(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(E0(t),t.flags|=128,null):(e&t.child.childLanes)!==0?q5(a,t,e):(E0(t),a=l0(a,t,e),a!==null?a.sibling:null);E0(t);break;case 19:var i=(a.flags&128)!==0;if(n=(e&t.childLanes)!==0,n||(el(a,t,e,!1),n=(e&t.childLanes)!==0),i){if(n)return O5(a,t,e);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),V(wt,wt.current),n)break;return null;case 22:return t.lanes=0,A5(a,t,e,t.pendingProps);case 24:M0(t,jt,a.memoizedState.cache)}return l0(a,t,e)}function D5(a,t,e){if(a!==null)if(a.memoizedProps!==t.pendingProps)zt=!0;else{if(!Rr(a,e)&&(t.flags&128)===0)return zt=!1,tp(a,t,e);zt=(a.flags&131072)!==0}else zt=!1,Pa&&(t.flags&1048576)!==0&&mf(t,ti,t.index);switch(t.lanes=0,t.tag){case 16:a:{var n=t.pendingProps;if(a=fn(t.elementType),t.type=a,typeof a=="function")Y6(a)?(n=pn(a,n),t.tag=1,t=C5(null,t,a,n,e)):(t.tag=0,t=Tr(null,t,a,n,e));else{if(a!=null){var i=a.$$typeof;if(i===q){t.tag=11,t=j5(null,t,a,n,e);break a}else if(i===H){t.tag=14,t=M5(null,t,a,n,e);break a}}throw t=K(a)||a,Error(s(306,t,""))}}return t;case 0:return Tr(a,t,t.type,t.pendingProps,e);case 1:return n=t.type,i=pn(n,t.pendingProps),C5(a,t,n,i,e);case 3:a:{if(ka(t,t.stateNode.containerInfo),a===null)throw Error(s(387));n=t.pendingProps;var r=t.memoizedState;i=r.element,nr(a,t),ci(t,n,null,e);var x=t.memoizedState;if(n=x.cache,M0(t,jt,n),n!==r.cache&&W6(t,[jt],e,!0),ri(),n=x.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:x.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=N5(a,t,n,e);break a}else if(n!==i){i=xe(Error(s(424)),t),ei(i),t=N5(a,t,n,e);break a}else for(a=t.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,ut=ke(a.firstChild),Ot=t,Pa=!0,k0=null,we=!0,e=Af(t,null,n,e),t.child=e;e;)e.flags=e.flags&-3|4096,e=e.sibling;else{if(sn(),n===i){t=l0(a,t,e);break a}Rt(a,t,n,e)}t=t.child}return t;case 26:return Vo(a,t),a===null?(e=Zd(t.type,null,t.pendingProps,null))?t.memoizedState=e:Pa||(e=t.type,a=t.pendingProps,n=rs(ya.current).createElement(e),n[_t]=t,n[Ft]=a,Ut(n,e,a),Tt(n),t.stateNode=n):t.memoizedState=Zd(t.type,a.memoizedProps,t.pendingProps,a.memoizedState),null;case 27:return Aa(t),a===null&&Pa&&(n=t.stateNode=Gd(t.type,t.pendingProps,ya.current),Ot=t,we=!0,i=ut,U0(t.type)?(yc=i,ut=ke(n.firstChild)):ut=i),Rt(a,t,t.pendingProps.children,e),Vo(a,t),a===null&&(t.flags|=4194304),t.child;case 5:return a===null&&Pa&&((i=n=ut)&&(n=Cp(n,t.type,t.pendingProps,we),n!==null?(t.stateNode=n,Ot=t,ut=ke(n.firstChild),we=!1,i=!0):i=!1),i||j0(t)),Aa(t),i=t.type,r=t.pendingProps,x=a!==null?a.memoizedProps:null,n=r.children,fc(i,r)?n=null:x!==null&&fc(i,x)&&(t.flags|=32),t.memoizedState!==null&&(i=ur(a,t,Qm,null,null,e),Ei._currentValue=i),Vo(a,t),Rt(a,t,n,e),t.child;case 6:return a===null&&Pa&&((a=e=ut)&&(e=Np(e,t.pendingProps,we),e!==null?(t.stateNode=e,Ot=t,ut=null,a=!0):a=!1),a||j0(t)),null;case 13:return q5(a,t,e);case 4:return ka(t,t.stateNode.containerInfo),n=t.pendingProps,a===null?t.child=hn(t,null,n,e):Rt(a,t,n,e),t.child;case 11:return j5(a,t,t.type,t.pendingProps,e);case 7:return Rt(a,t,t.pendingProps,e),t.child;case 8:return Rt(a,t,t.pendingProps.children,e),t.child;case 12:return Rt(a,t,t.pendingProps.children,e),t.child;case 10:return n=t.pendingProps,M0(t,t.type,n.value),Rt(a,t,n.children,e),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,cn(t),i=Dt(i),n=n(i),t.flags|=1,Rt(a,t,n,e),t.child;case 14:return M5(a,t,t.type,t.pendingProps,e);case 15:return z5(a,t,t.type,t.pendingProps,e);case 19:return O5(a,t,e);case 31:return ap(a,t,e);case 22:return A5(a,t,e,t.pendingProps);case 24:return cn(t),n=Dt(jt),a===null?(i=ar(),i===null&&(i=ct,r=I6(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=e),i=r),t.memoizedState={parent:n,cache:i},er(t),M0(t,jt,i)):((a.lanes&e)!==0&&(nr(a,t),ci(t,null,null,e),ri()),i=a.memoizedState,r=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),M0(t,jt,n)):(n=r.cache,M0(t,jt,n),n!==i.cache&&W6(t,[jt],e,!0))),Rt(a,t,t.pendingProps.children,e),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function i0(a){a.flags|=4}function Ur(a,t,e,n,i){if((t=(a.mode&32)!==0)&&(t=!1),t){if(a.flags|=16777216,(i&335544128)===i)if(a.stateNode.complete)a.flags|=8192;else if(cd())a.flags|=8192;else throw dn=To,tr}else a.flags&=-16777217}function R5(a,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!Id(t))if(cd())a.flags|=8192;else throw dn=To,tr}function Zo(a,t){t!==null&&(a.flags|=4),a.flags&16384&&(t=a.tag!==22?Xl():536870912,a.lanes|=t,ml|=t)}function pi(a,t){if(!Pa)switch(a.tailMode){case"hidden":t=a.tail;for(var e=null;t!==null;)t.alternate!==null&&(e=t),t=t.sibling;e===null?a.tail=null:e.sibling=null;break;case"collapsed":e=a.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t||a.tail===null?a.tail=null:a.tail.sibling=null:n.sibling=null}}function ft(a){var t=a.alternate!==null&&a.alternate.child===a.child,e=0,n=0;if(t)for(var i=a.child;i!==null;)e|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=a,i=i.sibling;else for(i=a.child;i!==null;)e|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=a,i=i.sibling;return a.subtreeFlags|=n,a.childLanes=e,t}function ep(a,t,e){var n=t.pendingProps;switch(Q6(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ft(t),null;case 1:return ft(t),null;case 3:return e=t.stateNode,n=null,a!==null&&(n=a.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),t0(jt),wa(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(a===null||a.child===null)&&(tl(t)?i0(t):a===null||a.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,K6())),ft(t),null;case 26:var i=t.type,r=t.memoizedState;return a===null?(i0(t),r!==null?(ft(t),R5(t,r)):(ft(t),Ur(t,i,null,n,e))):r?r!==a.memoizedState?(i0(t),ft(t),R5(t,r)):(ft(t),t.flags&=-16777217):(a=a.memoizedProps,a!==n&&i0(t),ft(t),Ur(t,i,a,n,e)),null;case 27:if(za(t),e=ya.current,i=t.type,a!==null&&t.stateNode!=null)a.memoizedProps!==n&&i0(t);else{if(!n){if(t.stateNode===null)throw Error(s(166));return ft(t),null}a=ea.current,tl(t)?yf(t):(a=Gd(i,n,e),t.stateNode=a,i0(t))}return ft(t),null;case 5:if(za(t),i=t.type,a!==null&&t.stateNode!=null)a.memoizedProps!==n&&i0(t);else{if(!n){if(t.stateNode===null)throw Error(s(166));return ft(t),null}if(r=ea.current,tl(t))yf(t);else{var x=rs(ya.current);switch(r){case 1:r=x.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=x.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=x.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=x.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=x.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof n.is=="string"?x.createElement("select",{is:n.is}):x.createElement("select"),n.multiple?r.multiple=!0:n.size&&(r.size=n.size);break;default:r=typeof n.is=="string"?x.createElement(i,{is:n.is}):x.createElement(i)}}r[_t]=t,r[Ft]=n;a:for(x=t.child;x!==null;){if(x.tag===5||x.tag===6)r.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===t)break a;for(;x.sibling===null;){if(x.return===null||x.return===t)break a;x=x.return}x.sibling.return=x.return,x=x.sibling}t.stateNode=r;a:switch(Ut(r,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break a;case"img":n=!0;break a;default:n=!1}n&&i0(t)}}return ft(t),Ur(t,t.type,a===null?null:a.memoizedProps,t.pendingProps,e),null;case 6:if(a&&t.stateNode!=null)a.memoizedProps!==n&&i0(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(s(166));if(a=ya.current,tl(t)){if(a=t.stateNode,e=t.memoizedProps,n=null,i=Ot,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}a[_t]=t,a=!!(a.nodeValue===e||n!==null&&n.suppressHydrationWarning===!0||qd(a.nodeValue,e)),a||j0(t,!0)}else a=rs(a).createTextNode(n),a[_t]=t,t.stateNode=a}return ft(t),null;case 31:if(e=t.memoizedState,a===null||a.memoizedState!==null){if(n=tl(t),e!==null){if(a===null){if(!n)throw Error(s(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(s(557));a[_t]=t}else sn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ft(t),a=!1}else e=K6(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=e),a=!0;if(!a)return t.flags&256?(fe(t),t):(fe(t),null);if((t.flags&128)!==0)throw Error(s(558))}return ft(t),null;case 13:if(n=t.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(i=tl(t),n!==null&&n.dehydrated!==null){if(a===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(s(317));i[_t]=t}else sn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ft(t),i=!1}else i=K6(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(fe(t),t):(fe(t),null)}return fe(t),(t.flags&128)!==0?(t.lanes=e,t):(e=n!==null,a=a!==null&&a.memoizedState!==null,e&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)),e!==a&&e&&(t.child.flags|=8192),Zo(t,t.updateQueue),ft(t),null);case 4:return wa(),a===null&&oc(t.stateNode.containerInfo),ft(t),null;case 10:return t0(t.type),ft(t),null;case 19:if(R(wt),n=t.memoizedState,n===null)return ft(t),null;if(i=(t.flags&128)!==0,r=n.rendering,r===null)if(i)pi(n,!1);else{if(bt!==0||a!==null&&(a.flags&128)!==0)for(a=t.child;a!==null;){if(r=_o(a),r!==null){for(t.flags|=128,pi(n,!1),a=r.updateQueue,t.updateQueue=a,Zo(t,a),t.subtreeFlags=0,a=e,e=t.child;e!==null;)ff(e,a),e=e.sibling;return V(wt,wt.current&1|2),Pa&&Pe(t,n.treeForkCount),t.child}a=a.sibling}n.tail!==null&&Fa()>Io&&(t.flags|=128,i=!0,pi(n,!1),t.lanes=4194304)}else{if(!i)if(a=_o(r),a!==null){if(t.flags|=128,i=!0,a=a.updateQueue,t.updateQueue=a,Zo(t,a),pi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!r.alternate&&!Pa)return ft(t),null}else 2*Fa()-n.renderingStartTime>Io&&e!==536870912&&(t.flags|=128,i=!0,pi(n,!1),t.lanes=4194304);n.isBackwards?(r.sibling=t.child,t.child=r):(a=n.last,a!==null?a.sibling=r:t.child=r,n.last=r)}return n.tail!==null?(a=n.tail,n.rendering=a,n.tail=a.sibling,n.renderingStartTime=Fa(),a.sibling=null,e=wt.current,V(wt,i?e&1|2:e&1),Pa&&Pe(t,n.treeForkCount),a):(ft(t),null);case 22:case 23:return fe(t),sr(),n=t.memoizedState!==null,a!==null?a.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(e&536870912)!==0&&(t.flags&128)===0&&(ft(t),t.subtreeFlags&6&&(t.flags|=8192)):ft(t),e=t.updateQueue,e!==null&&Zo(t,e.retryQueue),e=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==e&&(t.flags|=2048),a!==null&&R(un),null;case 24:return e=null,a!==null&&(e=a.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),t0(jt),ft(t),null;case 25:return null;case 30:return null}throw Error(s(156,t.tag))}function np(a,t){switch(Q6(t),t.tag){case 1:return a=t.flags,a&65536?(t.flags=a&-65537|128,t):null;case 3:return t0(jt),wa(),a=t.flags,(a&65536)!==0&&(a&128)===0?(t.flags=a&-65537|128,t):null;case 26:case 27:case 5:return za(t),null;case 31:if(t.memoizedState!==null){if(fe(t),t.alternate===null)throw Error(s(340));sn()}return a=t.flags,a&65536?(t.flags=a&-65537|128,t):null;case 13:if(fe(t),a=t.memoizedState,a!==null&&a.dehydrated!==null){if(t.alternate===null)throw Error(s(340));sn()}return a=t.flags,a&65536?(t.flags=a&-65537|128,t):null;case 19:return R(wt),null;case 4:return wa(),null;case 10:return t0(t.type),null;case 22:case 23:return fe(t),sr(),a!==null&&R(un),a=t.flags,a&65536?(t.flags=a&-65537|128,t):null;case 24:return t0(jt),null;case 25:return null;default:return null}}function U5(a,t){switch(Q6(t),t.tag){case 3:t0(jt),wa();break;case 26:case 27:case 5:za(t);break;case 4:wa();break;case 31:t.memoizedState!==null&&fe(t);break;case 13:fe(t);break;case 19:R(wt);break;case 10:t0(t.type);break;case 22:case 23:fe(t),sr(),a!==null&&R(un);break;case 24:t0(jt)}}function yi(a,t){try{var e=t.updateQueue,n=e!==null?e.lastEffect:null;if(n!==null){var i=n.next;e=i;do{if((e.tag&a)===a){n=void 0;var r=e.create,x=e.inst;n=r(),x.destroy=n}e=e.next}while(e!==i)}}catch(z){it(t,t.return,z)}}function C0(a,t,e){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&a)===a){var x=n.inst,z=x.destroy;if(z!==void 0){x.destroy=void 0,i=t;var B=e,ta=z;try{ta()}catch(ra){it(i,B,ra)}}}n=n.next}while(n!==r)}}catch(ra){it(t,t.return,ra)}}function B5(a){var t=a.updateQueue;if(t!==null){var e=a.stateNode;try{Ef(t,e)}catch(n){it(a,a.return,n)}}}function H5(a,t,e){e.props=pn(a.type,a.memoizedProps),e.state=a.memoizedState;try{e.componentWillUnmount()}catch(n){it(a,t,n)}}function vi(a,t){try{var e=a.ref;if(e!==null){switch(a.tag){case 26:case 27:case 5:var n=a.stateNode;break;case 30:n=a.stateNode;break;default:n=a.stateNode}typeof e=="function"?a.refCleanup=e(n):e.current=n}}catch(i){it(a,t,i)}}function Ue(a,t){var e=a.ref,n=a.refCleanup;if(e!==null)if(typeof n=="function")try{n()}catch(i){it(a,t,i)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(i){it(a,t,i)}else e.current=null}function L5(a){var t=a.type,e=a.memoizedProps,n=a.stateNode;try{a:switch(t){case"button":case"input":case"select":case"textarea":e.autoFocus&&n.focus();break a;case"img":e.src?n.src=e.src:e.srcSet&&(n.srcset=e.srcSet)}}catch(i){it(a,a.return,i)}}function Br(a,t,e){try{var n=a.stateNode;Mp(n,a.type,e,t),n[Ft]=t}catch(i){it(a,a.return,i)}}function Y5(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&U0(a.type)||a.tag===4}function Hr(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||Y5(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&U0(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function Lr(a,t,e){var n=a.tag;if(n===5||n===6)a=a.stateNode,t?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(a,t):(t=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.appendChild(a),e=e._reactRootContainer,e!=null||t.onclick!==null||(t.onclick=Fe));else if(n!==4&&(n===27&&U0(a.type)&&(e=a.stateNode,t=null),a=a.child,a!==null))for(Lr(a,t,e),a=a.sibling;a!==null;)Lr(a,t,e),a=a.sibling}function Ko(a,t,e){var n=a.tag;if(n===5||n===6)a=a.stateNode,t?e.insertBefore(a,t):e.appendChild(a);else if(n!==4&&(n===27&&U0(a.type)&&(e=a.stateNode),a=a.child,a!==null))for(Ko(a,t,e),a=a.sibling;a!==null;)Ko(a,t,e),a=a.sibling}function X5(a){var t=a.stateNode,e=a.memoizedProps;try{for(var n=a.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Ut(t,n,e),t[_t]=a,t[Ft]=e}catch(r){it(a,a.return,r)}}var o0=!1,At=!1,Yr=!1,G5=typeof WeakSet=="function"?WeakSet:Set,Ct=null;function lp(a,t){if(a=a.containerInfo,cc=ps,a=tf(a),O6(a)){if("selectionStart"in a)var e={start:a.selectionStart,end:a.selectionEnd};else a:{e=(e=a.ownerDocument)&&e.defaultView||window;var n=e.getSelection&&e.getSelection();if(n&&n.rangeCount!==0){e=n.anchorNode;var i=n.anchorOffset,r=n.focusNode;n=n.focusOffset;try{e.nodeType,r.nodeType}catch{e=null;break a}var x=0,z=-1,B=-1,ta=0,ra=0,fa=a,la=null;t:for(;;){for(var sa;fa!==e||i!==0&&fa.nodeType!==3||(z=x+i),fa!==r||n!==0&&fa.nodeType!==3||(B=x+n),fa.nodeType===3&&(x+=fa.nodeValue.length),(sa=fa.firstChild)!==null;)la=fa,fa=sa;for(;;){if(fa===a)break t;if(la===e&&++ta===i&&(z=x),la===r&&++ra===n&&(B=x),(sa=fa.nextSibling)!==null)break;fa=la,la=fa.parentNode}fa=sa}e=z===-1||B===-1?null:{start:z,end:B}}else e=null}e=e||{start:0,end:0}}else e=null;for(uc={focusedElem:a,selectionRange:e},ps=!1,Ct=t;Ct!==null;)if(t=Ct,a=t.child,(t.subtreeFlags&1028)!==0&&a!==null)a.return=t,Ct=a;else for(;Ct!==null;){switch(t=Ct,r=t.alternate,a=t.flags,t.tag){case 0:if((a&4)!==0&&(a=t.updateQueue,a=a!==null?a.events:null,a!==null))for(e=0;e<a.length;e++)i=a[e],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&r!==null){a=void 0,e=t,i=r.memoizedProps,r=r.memoizedState,n=e.stateNode;try{var Ea=pn(e.type,i);a=n.getSnapshotBeforeUpdate(Ea,r),n.__reactInternalSnapshotBeforeUpdate=a}catch(Ba){it(e,e.return,Ba)}}break;case 3:if((a&1024)!==0){if(a=t.stateNode.containerInfo,e=a.nodeType,e===9)hc(a);else if(e===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":hc(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(s(163))}if(a=t.sibling,a!==null){a.return=t.return,Ct=a;break}Ct=t.return}}function V5(a,t,e){var n=e.flags;switch(e.tag){case 0:case 11:case 15:r0(a,e),n&4&&yi(5,e);break;case 1:if(r0(a,e),n&4)if(a=e.stateNode,t===null)try{a.componentDidMount()}catch(x){it(e,e.return,x)}else{var i=pn(e.type,t.memoizedProps);t=t.memoizedState;try{a.componentDidUpdate(i,t,a.__reactInternalSnapshotBeforeUpdate)}catch(x){it(e,e.return,x)}}n&64&&B5(e),n&512&&vi(e,e.return);break;case 3:if(r0(a,e),n&64&&(a=e.updateQueue,a!==null)){if(t=null,e.child!==null)switch(e.child.tag){case 27:case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}try{Ef(a,t)}catch(x){it(e,e.return,x)}}break;case 27:t===null&&n&4&&X5(e);case 26:case 5:r0(a,e),t===null&&n&4&&L5(e),n&512&&vi(e,e.return);break;case 12:r0(a,e);break;case 31:r0(a,e),n&4&&K5(a,e);break;case 13:r0(a,e),n&4&&J5(a,e),n&64&&(a=e.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(e=hp.bind(null,e),qp(a,e))));break;case 22:if(n=e.memoizedState!==null||o0,!n){t=t!==null&&t.memoizedState!==null||At,i=o0;var r=At;o0=n,(At=t)&&!r?c0(a,e,(e.subtreeFlags&8772)!==0):r0(a,e),o0=i,At=r}break;case 30:break;default:r0(a,e)}}function Q5(a){var t=a.alternate;t!==null&&(a.alternate=null,Q5(t)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(t=a.stateNode,t!==null&&x6(t)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var pt=null,It=!1;function s0(a,t,e){for(e=e.child;e!==null;)Z5(a,t,e),e=e.sibling}function Z5(a,t,e){if(kt&&typeof kt.onCommitFiberUnmount=="function")try{kt.onCommitFiberUnmount(mt,e)}catch{}switch(e.tag){case 26:At||Ue(e,t),s0(a,t,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:At||Ue(e,t);var n=pt,i=It;U0(e.type)&&(pt=e.stateNode,It=!1),s0(a,t,e),zi(e.stateNode),pt=n,It=i;break;case 5:At||Ue(e,t);case 6:if(n=pt,i=It,pt=null,s0(a,t,e),pt=n,It=i,pt!==null)if(It)try{(pt.nodeType===9?pt.body:pt.nodeName==="HTML"?pt.ownerDocument.body:pt).removeChild(e.stateNode)}catch(r){it(e,t,r)}else try{pt.removeChild(e.stateNode)}catch(r){it(e,t,r)}break;case 18:pt!==null&&(It?(a=pt,Bd(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.stateNode),Sl(a)):Bd(pt,e.stateNode));break;case 4:n=pt,i=It,pt=e.stateNode.containerInfo,It=!0,s0(a,t,e),pt=n,It=i;break;case 0:case 11:case 14:case 15:C0(2,e,t),At||C0(4,e,t),s0(a,t,e);break;case 1:At||(Ue(e,t),n=e.stateNode,typeof n.componentWillUnmount=="function"&&H5(e,t,n)),s0(a,t,e);break;case 21:s0(a,t,e);break;case 22:At=(n=At)||e.memoizedState!==null,s0(a,t,e),At=n;break;default:s0(a,t,e)}}function K5(a,t){if(t.memoizedState===null&&(a=t.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{Sl(a)}catch(e){it(t,t.return,e)}}}function J5(a,t){if(t.memoizedState===null&&(a=t.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Sl(a)}catch(e){it(t,t.return,e)}}function ip(a){switch(a.tag){case 31:case 13:case 19:var t=a.stateNode;return t===null&&(t=a.stateNode=new G5),t;case 22:return a=a.stateNode,t=a._retryCache,t===null&&(t=a._retryCache=new G5),t;default:throw Error(s(435,a.tag))}}function Jo(a,t){var e=ip(a);t.forEach(function(n){if(!e.has(n)){e.add(n);var i=mp.bind(null,a,n);n.then(i,i)}})}function Pt(a,t){var e=t.deletions;if(e!==null)for(var n=0;n<e.length;n++){var i=e[n],r=a,x=t,z=x;a:for(;z!==null;){switch(z.tag){case 27:if(U0(z.type)){pt=z.stateNode,It=!1;break a}break;case 5:pt=z.stateNode,It=!1;break a;case 3:case 4:pt=z.stateNode.containerInfo,It=!0;break a}z=z.return}if(pt===null)throw Error(s(160));Z5(r,x,i),pt=null,It=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)F5(t,a),t=t.sibling}var $e=null;function F5(a,t){var e=a.alternate,n=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Pt(t,a),ae(a),n&4&&(C0(3,a,a.return),yi(3,a),C0(5,a,a.return));break;case 1:Pt(t,a),ae(a),n&512&&(At||e===null||Ue(e,e.return)),n&64&&o0&&(a=a.updateQueue,a!==null&&(n=a.callbacks,n!==null&&(e=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=e===null?n:e.concat(n))));break;case 26:var i=$e;if(Pt(t,a),ae(a),n&512&&(At||e===null||Ue(e,e.return)),n&4){var r=e!==null?e.memoizedState:null;if(n=a.memoizedState,e===null)if(n===null)if(a.stateNode===null){a:{n=a.type,e=a.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":r=i.getElementsByTagName("title")[0],(!r||r[Gl]||r[_t]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=i.createElement(n),i.head.insertBefore(r,i.querySelector("head > title"))),Ut(r,n,e),r[_t]=a,Tt(r),n=r;break a;case"link":var x=Fd("link","href",i).get(n+(e.href||""));if(x){for(var z=0;z<x.length;z++)if(r=x[z],r.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&r.getAttribute("rel")===(e.rel==null?null:e.rel)&&r.getAttribute("title")===(e.title==null?null:e.title)&&r.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){x.splice(z,1);break t}}r=i.createElement(n),Ut(r,n,e),i.head.appendChild(r);break;case"meta":if(x=Fd("meta","content",i).get(n+(e.content||""))){for(z=0;z<x.length;z++)if(r=x[z],r.getAttribute("content")===(e.content==null?null:""+e.content)&&r.getAttribute("name")===(e.name==null?null:e.name)&&r.getAttribute("property")===(e.property==null?null:e.property)&&r.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&r.getAttribute("charset")===(e.charSet==null?null:e.charSet)){x.splice(z,1);break t}}r=i.createElement(n),Ut(r,n,e),i.head.appendChild(r);break;default:throw Error(s(468,n))}r[_t]=a,Tt(r),n=r}a.stateNode=n}else Wd(i,a.type,a.stateNode);else a.stateNode=Jd(i,n,a.memoizedProps);else r!==n?(r===null?e.stateNode!==null&&(e=e.stateNode,e.parentNode.removeChild(e)):r.count--,n===null?Wd(i,a.type,a.stateNode):Jd(i,n,a.memoizedProps)):n===null&&a.stateNode!==null&&Br(a,a.memoizedProps,e.memoizedProps)}break;case 27:Pt(t,a),ae(a),n&512&&(At||e===null||Ue(e,e.return)),e!==null&&n&4&&Br(a,a.memoizedProps,e.memoizedProps);break;case 5:if(Pt(t,a),ae(a),n&512&&(At||e===null||Ue(e,e.return)),a.flags&32){i=a.stateNode;try{Vn(i,"")}catch(Ea){it(a,a.return,Ea)}}n&4&&a.stateNode!=null&&(i=a.memoizedProps,Br(a,i,e!==null?e.memoizedProps:i)),n&1024&&(Yr=!0);break;case 6:if(Pt(t,a),ae(a),n&4){if(a.stateNode===null)throw Error(s(162));n=a.memoizedProps,e=a.stateNode;try{e.nodeValue=n}catch(Ea){it(a,a.return,Ea)}}break;case 3:if(fs=null,i=$e,$e=cs(t.containerInfo),Pt(t,a),$e=i,ae(a),n&4&&e!==null&&e.memoizedState.isDehydrated)try{Sl(t.containerInfo)}catch(Ea){it(a,a.return,Ea)}Yr&&(Yr=!1,W5(a));break;case 4:n=$e,$e=cs(a.stateNode.containerInfo),Pt(t,a),ae(a),$e=n;break;case 12:Pt(t,a),ae(a);break;case 31:Pt(t,a),ae(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Jo(a,n)));break;case 13:Pt(t,a),ae(a),a.child.flags&8192&&a.memoizedState!==null!=(e!==null&&e.memoizedState!==null)&&(Wo=Fa()),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Jo(a,n)));break;case 22:i=a.memoizedState!==null;var B=e!==null&&e.memoizedState!==null,ta=o0,ra=At;if(o0=ta||i,At=ra||B,Pt(t,a),At=ra,o0=ta,ae(a),n&8192)a:for(t=a.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(e===null||B||o0||At||yn(a)),e=null,t=a;;){if(t.tag===5||t.tag===26){if(e===null){B=e=t;try{if(r=B.stateNode,i)x=r.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none";else{z=B.stateNode;var fa=B.memoizedProps.style,la=fa!=null&&fa.hasOwnProperty("display")?fa.display:null;z.style.display=la==null||typeof la=="boolean"?"":(""+la).trim()}}catch(Ea){it(B,B.return,Ea)}}}else if(t.tag===6){if(e===null){B=t;try{B.stateNode.nodeValue=i?"":B.memoizedProps}catch(Ea){it(B,B.return,Ea)}}}else if(t.tag===18){if(e===null){B=t;try{var sa=B.stateNode;i?Hd(sa,!0):Hd(B.stateNode,!1)}catch(Ea){it(B,B.return,Ea)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===a)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===a)break a;for(;t.sibling===null;){if(t.return===null||t.return===a)break a;e===t&&(e=null),t=t.return}e===t&&(e=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=a.updateQueue,n!==null&&(e=n.retryQueue,e!==null&&(n.retryQueue=null,Jo(a,e))));break;case 19:Pt(t,a),ae(a),n&4&&(n=a.updateQueue,n!==null&&(a.updateQueue=null,Jo(a,n)));break;case 30:break;case 21:break;default:Pt(t,a),ae(a)}}function ae(a){var t=a.flags;if(t&2){try{for(var e,n=a.return;n!==null;){if(Y5(n)){e=n;break}n=n.return}if(e==null)throw Error(s(160));switch(e.tag){case 27:var i=e.stateNode,r=Hr(a);Ko(a,r,i);break;case 5:var x=e.stateNode;e.flags&32&&(Vn(x,""),e.flags&=-33);var z=Hr(a);Ko(a,z,x);break;case 3:case 4:var B=e.stateNode.containerInfo,ta=Hr(a);Lr(a,ta,B);break;default:throw Error(s(161))}}catch(ra){it(a,a.return,ra)}a.flags&=-3}t&4096&&(a.flags&=-4097)}function W5(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var t=a;W5(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),a=a.sibling}}function r0(a,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)V5(a,t.alternate,t),t=t.sibling}function yn(a){for(a=a.child;a!==null;){var t=a;switch(t.tag){case 0:case 11:case 14:case 15:C0(4,t,t.return),yn(t);break;case 1:Ue(t,t.return);var e=t.stateNode;typeof e.componentWillUnmount=="function"&&H5(t,t.return,e),yn(t);break;case 27:zi(t.stateNode);case 26:case 5:Ue(t,t.return),yn(t);break;case 22:t.memoizedState===null&&yn(t);break;case 30:yn(t);break;default:yn(t)}a=a.sibling}}function c0(a,t,e){for(e=e&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=a,r=t,x=r.flags;switch(r.tag){case 0:case 11:case 15:c0(i,r,e),yi(4,r);break;case 1:if(c0(i,r,e),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(ta){it(n,n.return,ta)}if(n=r,i=n.updateQueue,i!==null){var z=n.stateNode;try{var B=i.shared.hiddenCallbacks;if(B!==null)for(i.shared.hiddenCallbacks=null,i=0;i<B.length;i++)$f(B[i],z)}catch(ta){it(n,n.return,ta)}}e&&x&64&&B5(r),vi(r,r.return);break;case 27:X5(r);case 26:case 5:c0(i,r,e),e&&n===null&&x&4&&L5(r),vi(r,r.return);break;case 12:c0(i,r,e);break;case 31:c0(i,r,e),e&&x&4&&K5(i,r);break;case 13:c0(i,r,e),e&&x&4&&J5(i,r);break;case 22:r.memoizedState===null&&c0(i,r,e),vi(r,r.return);break;case 30:break;default:c0(i,r,e)}t=t.sibling}}function Xr(a,t){var e=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==e&&(a!=null&&a.refCount++,e!=null&&ni(e))}function Gr(a,t){a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&ni(a))}function Ee(a,t,e,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)I5(a,t,e,n),t=t.sibling}function I5(a,t,e,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ee(a,t,e,n),i&2048&&yi(9,t);break;case 1:Ee(a,t,e,n);break;case 3:Ee(a,t,e,n),i&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&ni(a)));break;case 12:if(i&2048){Ee(a,t,e,n),a=t.stateNode;try{var r=t.memoizedProps,x=r.id,z=r.onPostCommit;typeof z=="function"&&z(x,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(B){it(t,t.return,B)}}else Ee(a,t,e,n);break;case 31:Ee(a,t,e,n);break;case 13:Ee(a,t,e,n);break;case 23:break;case 22:r=t.stateNode,x=t.alternate,t.memoizedState!==null?r._visibility&2?Ee(a,t,e,n):xi(a,t):r._visibility&2?Ee(a,t,e,n):(r._visibility|=2,fl(a,t,e,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Xr(x,t);break;case 24:Ee(a,t,e,n),i&2048&&Gr(t.alternate,t);break;default:Ee(a,t,e,n)}}function fl(a,t,e,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=a,x=t,z=e,B=n,ta=x.flags;switch(x.tag){case 0:case 11:case 15:fl(r,x,z,B,i),yi(8,x);break;case 23:break;case 22:var ra=x.stateNode;x.memoizedState!==null?ra._visibility&2?fl(r,x,z,B,i):xi(r,x):(ra._visibility|=2,fl(r,x,z,B,i)),i&&ta&2048&&Xr(x.alternate,x);break;case 24:fl(r,x,z,B,i),i&&ta&2048&&Gr(x.alternate,x);break;default:fl(r,x,z,B,i)}t=t.sibling}}function xi(a,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var e=a,n=t,i=n.flags;switch(n.tag){case 22:xi(e,n),i&2048&&Xr(n.alternate,n);break;case 24:xi(e,n),i&2048&&Gr(n.alternate,n);break;default:xi(e,n)}t=t.sibling}}var gi=8192;function dl(a,t,e){if(a.subtreeFlags&gi)for(a=a.child;a!==null;)P5(a,t,e),a=a.sibling}function P5(a,t,e){switch(a.tag){case 26:dl(a,t,e),a.flags&gi&&a.memoizedState!==null&&Vp(e,$e,a.memoizedState,a.memoizedProps);break;case 5:dl(a,t,e);break;case 3:case 4:var n=$e;$e=cs(a.stateNode.containerInfo),dl(a,t,e),$e=n;break;case 22:a.memoizedState===null&&(n=a.alternate,n!==null&&n.memoizedState!==null?(n=gi,gi=16777216,dl(a,t,e),gi=n):dl(a,t,e));break;default:dl(a,t,e)}}function ad(a){var t=a.alternate;if(t!==null&&(a=t.child,a!==null)){t.child=null;do t=a.sibling,a.sibling=null,a=t;while(a!==null)}}function bi(a){var t=a.deletions;if((a.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var n=t[e];Ct=n,ed(n,a)}ad(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)td(a),a=a.sibling}function td(a){switch(a.tag){case 0:case 11:case 15:bi(a),a.flags&2048&&C0(9,a,a.return);break;case 3:bi(a);break;case 12:bi(a);break;case 22:var t=a.stateNode;a.memoizedState!==null&&t._visibility&2&&(a.return===null||a.return.tag!==13)?(t._visibility&=-3,Fo(a)):bi(a);break;default:bi(a)}}function Fo(a){var t=a.deletions;if((a.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var n=t[e];Ct=n,ed(n,a)}ad(a)}for(a=a.child;a!==null;){switch(t=a,t.tag){case 0:case 11:case 15:C0(8,t,t.return),Fo(t);break;case 22:e=t.stateNode,e._visibility&2&&(e._visibility&=-3,Fo(t));break;default:Fo(t)}a=a.sibling}}function ed(a,t){for(;Ct!==null;){var e=Ct;switch(e.tag){case 0:case 11:case 15:C0(8,e,t);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var n=e.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:ni(e.memoizedState.cache)}if(n=e.child,n!==null)n.return=e,Ct=n;else a:for(e=a;Ct!==null;){n=Ct;var i=n.sibling,r=n.return;if(Q5(n),n===e){Ct=null;break a}if(i!==null){i.return=r,Ct=i;break a}Ct=r}}}var op={getCacheForType:function(a){var t=Dt(jt),e=t.data.get(a);return e===void 0&&(e=a(),t.data.set(a,e)),e},cacheSignal:function(){return Dt(jt).controller.signal}},sp=typeof WeakMap=="function"?WeakMap:Map,nt=0,ct=null,Za=null,Wa=0,lt=0,de=null,N0=!1,hl=!1,Vr=!1,u0=0,bt=0,q0=0,vn=0,Qr=0,he=0,ml=0,wi=null,te=null,Zr=!1,Wo=0,nd=0,Io=1/0,Po=null,_0=null,$t=0,O0=null,pl=null,f0=0,Kr=0,Jr=null,ld=null,Si=0,Fr=null;function me(){return(nt&2)!==0&&Wa!==0?Wa&-Wa:$.T!==null?ec():g7()}function id(){if(he===0)if((Wa&536870912)===0||Pa){var a=Dn;Dn<<=1,(Dn&3932160)===0&&(Dn=262144),he=a}else he=536870912;return a=ue.current,a!==null&&(a.flags|=32),he}function ee(a,t,e){(a===ct&&(lt===2||lt===9)||a.cancelPendingCommit!==null)&&(yl(a,0),D0(a,Wa,he,!1)),Ke(a,e),((nt&2)===0||a!==ct)&&(a===ct&&((nt&2)===0&&(vn|=e),bt===4&&D0(a,Wa,he,!1)),Be(a))}function od(a,t,e){if((nt&6)!==0)throw Error(s(327));var n=!e&&(t&127)===0&&(t&a.expiredLanes)===0||Oe(a,t),i=n?up(a,t):Ir(a,t,!0),r=n;do{if(i===0){hl&&!n&&D0(a,t,0,!1);break}else{if(e=a.current.alternate,r&&!rp(e)){i=Ir(a,t,!1),r=!1;continue}if(i===2){if(r=t,a.errorRecoveryDisabledLanes&r)var x=0;else x=a.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){t=x;a:{var z=a;i=wi;var B=z.current.memoizedState.isDehydrated;if(B&&(yl(z,x).flags|=256),x=Ir(z,x,!1),x!==2){if(Vr&&!B){z.errorRecoveryDisabledLanes|=r,vn|=r,i=4;break a}r=te,te=i,r!==null&&(te===null?te=r:te.push.apply(te,r))}i=x}if(r=!1,i!==2)continue}}if(i===1){yl(a,0),D0(a,t,0,!0);break}a:{switch(n=a,r=i,r){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t)break;case 6:D0(n,t,he,!N0);break a;case 2:te=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=Wo+300-Fa(),10<i)){if(D0(n,t,he,!N0),Rn(n,0,!0)!==0)break a;f0=t,n.timeoutHandle=Rd(sd.bind(null,n,e,te,Po,Zr,t,he,vn,ml,N0,r,"Throttled",-0,0),i);break a}sd(n,e,te,Po,Zr,t,he,vn,ml,N0,r,null,-0,0)}}break}while(!0);Be(a)}function sd(a,t,e,n,i,r,x,z,B,ta,ra,fa,la,sa){if(a.timeoutHandle=-1,fa=t.subtreeFlags,fa&8192||(fa&16785408)===16785408){fa={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fe},P5(t,r,fa);var Ea=(r&62914560)===r?Wo-Fa():(r&4194048)===r?nd-Fa():0;if(Ea=Qp(fa,Ea),Ea!==null){f0=r,a.cancelPendingCommit=Ea(pd.bind(null,a,t,r,e,n,i,x,z,B,ra,fa,null,la,sa)),D0(a,r,x,!ta);return}}pd(a,t,r,e,n,i,x,z,B)}function rp(a){for(var t=a;;){var e=t.tag;if((e===0||e===11||e===15)&&t.flags&16384&&(e=t.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var n=0;n<e.length;n++){var i=e[n],r=i.getSnapshot;i=i.value;try{if(!re(r(),i))return!1}catch{return!1}}if(e=t.child,t.subtreeFlags&16384&&e!==null)e.return=t,t=e;else{if(t===a)break;for(;t.sibling===null;){if(t.return===null||t.return===a)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function D0(a,t,e,n){t&=~Qr,t&=~vn,a.suspendedLanes|=t,a.pingedLanes&=~t,n&&(a.warmLanes|=t),n=a.expirationTimes;for(var i=t;0<i;){var r=31-Lt(i),x=1<<r;n[r]=-1,i&=~x}e!==0&&y7(a,e,t)}function as(){return(nt&6)===0?(ki(0),!1):!0}function Wr(){if(Za!==null){if(lt===0)var a=Za.return;else a=Za,a0=rn=null,hr(a),ol=null,ii=0,a=Za;for(;a!==null;)U5(a.alternate,a),a=a.return;Za=null}}function yl(a,t){var e=a.timeoutHandle;e!==-1&&(a.timeoutHandle=-1,$p(e)),e=a.cancelPendingCommit,e!==null&&(a.cancelPendingCommit=null,e()),f0=0,Wr(),ct=a,Za=e=Ie(a.current,null),Wa=t,lt=0,de=null,N0=!1,hl=Oe(a,t),Vr=!1,ml=he=Qr=vn=q0=bt=0,te=wi=null,Zr=!1,(t&8)!==0&&(t|=t&32);var n=a.entangledLanes;if(n!==0)for(a=a.entanglements,n&=t;0<n;){var i=31-Lt(n),r=1<<i;t|=a[i],n&=~r}return u0=t,wo(),e}function rd(a,t){Ga=null,$.H=hi,t===il||t===Eo?(t=jf(),lt=3):t===tr?(t=jf(),lt=4):lt=t===Er?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,de=t,Za===null&&(bt=1,Xo(a,xe(t,a.current)))}function cd(){var a=ue.current;return a===null?!0:(Wa&4194048)===Wa?Se===null:(Wa&62914560)===Wa||(Wa&536870912)!==0?a===Se:!1}function ud(){var a=$.H;return $.H=hi,a===null?hi:a}function fd(){var a=$.A;return $.A=op,a}function ts(){bt=4,N0||(Wa&4194048)!==Wa&&ue.current!==null||(hl=!0),(q0&134217727)===0&&(vn&134217727)===0||ct===null||D0(ct,Wa,he,!1)}function Ir(a,t,e){var n=nt;nt|=2;var i=ud(),r=fd();(ct!==a||Wa!==t)&&(Po=null,yl(a,t)),t=!1;var x=bt;a:do try{if(lt!==0&&Za!==null){var z=Za,B=de;switch(lt){case 8:Wr(),x=6;break a;case 3:case 2:case 9:case 6:ue.current===null&&(t=!0);var ta=lt;if(lt=0,de=null,vl(a,z,B,ta),e&&hl){x=0;break a}break;default:ta=lt,lt=0,de=null,vl(a,z,B,ta)}}cp(),x=bt;break}catch(ra){rd(a,ra)}while(!0);return t&&a.shellSuspendCounter++,a0=rn=null,nt=n,$.H=i,$.A=r,Za===null&&(ct=null,Wa=0,wo()),x}function cp(){for(;Za!==null;)dd(Za)}function up(a,t){var e=nt;nt|=2;var n=ud(),i=fd();ct!==a||Wa!==t?(Po=null,Io=Fa()+500,yl(a,t)):hl=Oe(a,t);a:do try{if(lt!==0&&Za!==null){t=Za;var r=de;t:switch(lt){case 1:lt=0,de=null,vl(a,t,r,1);break;case 2:case 9:if(Sf(r)){lt=0,de=null,hd(t);break}t=function(){lt!==2&&lt!==9||ct!==a||(lt=7),Be(a)},r.then(t,t);break a;case 3:lt=7;break a;case 4:lt=5;break a;case 7:Sf(r)?(lt=0,de=null,hd(t)):(lt=0,de=null,vl(a,t,r,7));break;case 5:var x=null;switch(Za.tag){case 26:x=Za.memoizedState;case 5:case 27:var z=Za;if(x?Id(x):z.stateNode.complete){lt=0,de=null;var B=z.sibling;if(B!==null)Za=B;else{var ta=z.return;ta!==null?(Za=ta,es(ta)):Za=null}break t}}lt=0,de=null,vl(a,t,r,5);break;case 6:lt=0,de=null,vl(a,t,r,6);break;case 8:Wr(),bt=6;break a;default:throw Error(s(462))}}fp();break}catch(ra){rd(a,ra)}while(!0);return a0=rn=null,$.H=n,$.A=i,nt=e,Za!==null?0:(ct=null,Wa=0,wo(),bt)}function fp(){for(;Za!==null&&!dt();)dd(Za)}function dd(a){var t=D5(a.alternate,a,u0);a.memoizedProps=a.pendingProps,t===null?es(a):Za=t}function hd(a){var t=a,e=t.alternate;switch(t.tag){case 15:case 0:t=T5(e,t,t.pendingProps,t.type,void 0,Wa);break;case 11:t=T5(e,t,t.pendingProps,t.type.render,t.ref,Wa);break;case 5:hr(t);default:U5(e,t),t=Za=ff(t,u0),t=D5(e,t,u0)}a.memoizedProps=a.pendingProps,t===null?es(a):Za=t}function vl(a,t,e,n){a0=rn=null,hr(t),ol=null,ii=0;var i=t.return;try{if(Pm(a,i,t,e,Wa)){bt=1,Xo(a,xe(e,a.current)),Za=null;return}}catch(r){if(i!==null)throw Za=i,r;bt=1,Xo(a,xe(e,a.current)),Za=null;return}t.flags&32768?(Pa||n===1?a=!0:hl||(Wa&536870912)!==0?a=!1:(N0=a=!0,(n===2||n===9||n===3||n===6)&&(n=ue.current,n!==null&&n.tag===13&&(n.flags|=16384))),md(t,a)):es(t)}function es(a){var t=a;do{if((t.flags&32768)!==0){md(t,N0);return}a=t.return;var e=ep(t.alternate,t,u0);if(e!==null){Za=e;return}if(t=t.sibling,t!==null){Za=t;return}Za=t=a}while(t!==null);bt===0&&(bt=5)}function md(a,t){do{var e=np(a.alternate,a);if(e!==null){e.flags&=32767,Za=e;return}if(e=a.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!t&&(a=a.sibling,a!==null)){Za=a;return}Za=a=e}while(a!==null);bt=6,Za=null}function pd(a,t,e,n,i,r,x,z,B){a.cancelPendingCommit=null;do ns();while($t!==0);if((nt&6)!==0)throw Error(s(327));if(t!==null){if(t===a.current)throw Error(s(177));if(r=t.lanes|t.childLanes,r|=H6,m6(a,e,r,x,z,B),a===ct&&(Za=ct=null,Wa=0),pl=t,O0=a,f0=e,Kr=r,Jr=i,ld=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,pp(Kt,function(){return bd(),null})):(a.callbackNode=null,a.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=$.T,$.T=null,i=N.p,N.p=2,x=nt,nt|=4;try{lp(a,t,e)}finally{nt=x,N.p=i,$.T=n}}$t=1,yd(),vd(),xd()}}function yd(){if($t===1){$t=0;var a=O0,t=pl,e=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||e){e=$.T,$.T=null;var n=N.p;N.p=2;var i=nt;nt|=4;try{F5(t,a);var r=uc,x=tf(a.containerInfo),z=r.focusedElem,B=r.selectionRange;if(x!==z&&z&&z.ownerDocument&&af(z.ownerDocument.documentElement,z)){if(B!==null&&O6(z)){var ta=B.start,ra=B.end;if(ra===void 0&&(ra=ta),"selectionStart"in z)z.selectionStart=ta,z.selectionEnd=Math.min(ra,z.value.length);else{var fa=z.ownerDocument||document,la=fa&&fa.defaultView||window;if(la.getSelection){var sa=la.getSelection(),Ea=z.textContent.length,Ba=Math.min(B.start,Ea),rt=B.end===void 0?Ba:Math.min(B.end,Ea);!sa.extend&&Ba>rt&&(x=rt,rt=Ba,Ba=x);var W=P7(z,Ba),X=P7(z,rt);if(W&&X&&(sa.rangeCount!==1||sa.anchorNode!==W.node||sa.anchorOffset!==W.offset||sa.focusNode!==X.node||sa.focusOffset!==X.offset)){var aa=fa.createRange();aa.setStart(W.node,W.offset),sa.removeAllRanges(),Ba>rt?(sa.addRange(aa),sa.extend(X.node,X.offset)):(aa.setEnd(X.node,X.offset),sa.addRange(aa))}}}}for(fa=[],sa=z;sa=sa.parentNode;)sa.nodeType===1&&fa.push({element:sa,left:sa.scrollLeft,top:sa.scrollTop});for(typeof z.focus=="function"&&z.focus(),z=0;z<fa.length;z++){var ua=fa[z];ua.element.scrollLeft=ua.left,ua.element.scrollTop=ua.top}}ps=!!cc,uc=cc=null}finally{nt=i,N.p=n,$.T=e}}a.current=t,$t=2}}function vd(){if($t===2){$t=0;var a=O0,t=pl,e=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||e){e=$.T,$.T=null;var n=N.p;N.p=2;var i=nt;nt|=4;try{V5(a,t.alternate,t)}finally{nt=i,N.p=n,$.T=e}}$t=3}}function xd(){if($t===4||$t===3){$t=0,ht();var a=O0,t=pl,e=f0,n=ld;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?$t=5:($t=0,pl=O0=null,gd(a,a.pendingLanes));var i=a.pendingLanes;if(i===0&&(_0=null),y6(e),t=t.stateNode,kt&&typeof kt.onCommitFiberRoot=="function")try{kt.onCommitFiberRoot(mt,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=$.T,i=N.p,N.p=2,$.T=null;try{for(var r=a.onRecoverableError,x=0;x<n.length;x++){var z=n[x];r(z.value,{componentStack:z.stack})}}finally{$.T=t,N.p=i}}(f0&3)!==0&&ns(),Be(a),i=a.pendingLanes,(e&261930)!==0&&(i&42)!==0?a===Fr?Si++:(Si=0,Fr=a):Si=0,ki(0)}}function gd(a,t){(a.pooledCacheLanes&=t)===0&&(t=a.pooledCache,t!=null&&(a.pooledCache=null,ni(t)))}function ns(){return yd(),vd(),xd(),bd()}function bd(){if($t!==5)return!1;var a=O0,t=Kr;Kr=0;var e=y6(f0),n=$.T,i=N.p;try{N.p=32>e?32:e,$.T=null,e=Jr,Jr=null;var r=O0,x=f0;if($t=0,pl=O0=null,f0=0,(nt&6)!==0)throw Error(s(331));var z=nt;if(nt|=4,td(r.current),I5(r,r.current,x,e),nt=z,ki(0,!1),kt&&typeof kt.onPostCommitFiberRoot=="function")try{kt.onPostCommitFiberRoot(mt,r)}catch{}return!0}finally{N.p=i,$.T=n,gd(a,t)}}function wd(a,t,e){t=xe(e,t),t=$r(a.stateNode,t,2),a=$0(a,t,2),a!==null&&(Ke(a,2),Be(a))}function it(a,t,e){if(a.tag===3)wd(a,a,e);else for(;t!==null;){if(t.tag===3){wd(t,a,e);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(_0===null||!_0.has(n))){a=xe(e,a),e=S5(2),n=$0(t,e,2),n!==null&&(k5(e,n,t,a),Ke(n,2),Be(n));break}}t=t.return}}function Pr(a,t,e){var n=a.pingCache;if(n===null){n=a.pingCache=new sp;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(e)||(Vr=!0,i.add(e),a=dp.bind(null,a,t,e),t.then(a,a))}function dp(a,t,e){var n=a.pingCache;n!==null&&n.delete(t),a.pingedLanes|=a.suspendedLanes&e,a.warmLanes&=~e,ct===a&&(Wa&e)===e&&(bt===4||bt===3&&(Wa&62914560)===Wa&&300>Fa()-Wo?(nt&2)===0&&yl(a,0):Qr|=e,ml===Wa&&(ml=0)),Be(a)}function Sd(a,t){t===0&&(t=Xl()),a=ln(a,t),a!==null&&(Ke(a,t),Be(a))}function hp(a){var t=a.memoizedState,e=0;t!==null&&(e=t.retryLane),Sd(a,e)}function mp(a,t){var e=0;switch(a.tag){case 31:case 13:var n=a.stateNode,i=a.memoizedState;i!==null&&(e=i.retryLane);break;case 19:n=a.stateNode;break;case 22:n=a.stateNode._retryCache;break;default:throw Error(s(314))}n!==null&&n.delete(t),Sd(a,e)}function pp(a,t){return Ja(a,t)}var ls=null,xl=null,ac=!1,is=!1,tc=!1,R0=0;function Be(a){a!==xl&&a.next===null&&(xl===null?ls=xl=a:xl=xl.next=a),is=!0,ac||(ac=!0,vp())}function ki(a,t){if(!tc&&is){tc=!0;do for(var e=!1,n=ls;n!==null;){if(a!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var x=n.suspendedLanes,z=n.pingedLanes;r=(1<<31-Lt(42|a)+1)-1,r&=i&~(x&~z),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(e=!0,zd(n,r))}else r=Wa,r=Rn(n,n===ct?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||Oe(n,r)||(e=!0,zd(n,r));n=n.next}while(e);tc=!1}}function yp(){kd()}function kd(){is=ac=!1;var a=0;R0!==0&&Ap()&&(a=R0);for(var t=Fa(),e=null,n=ls;n!==null;){var i=n.next,r=jd(n,t);r===0?(n.next=null,e===null?ls=i:e.next=i,i===null&&(xl=e)):(e=n,(a!==0||(r&3)!==0)&&(is=!0)),n=i}$t!==0&&$t!==5||ki(a),R0!==0&&(R0=0)}function jd(a,t){for(var e=a.suspendedLanes,n=a.pingedLanes,i=a.expirationTimes,r=a.pendingLanes&-62914561;0<r;){var x=31-Lt(r),z=1<<x,B=i[x];B===-1?((z&e)===0||(z&n)!==0)&&(i[x]=h6(z,t)):B<=t&&(a.expiredLanes|=z),r&=~z}if(t=ct,e=Wa,e=Rn(a,a===t?e:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n=a.callbackNode,e===0||a===t&&(lt===2||lt===9)||a.cancelPendingCommit!==null)return n!==null&&n!==null&&at(n),a.callbackNode=null,a.callbackPriority=0;if((e&3)===0||Oe(a,e)){if(t=e&-e,t===a.callbackPriority)return t;switch(n!==null&&at(n),y6(e)){case 2:case 8:e=Qe;break;case 32:e=Kt;break;case 268435456:e=_n;break;default:e=Kt}return n=Md.bind(null,a),e=Ja(e,n),a.callbackPriority=t,a.callbackNode=e,t}return n!==null&&n!==null&&at(n),a.callbackPriority=2,a.callbackNode=null,2}function Md(a,t){if($t!==0&&$t!==5)return a.callbackNode=null,a.callbackPriority=0,null;var e=a.callbackNode;if(ns()&&a.callbackNode!==e)return null;var n=Wa;return n=Rn(a,a===ct?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),n===0?null:(od(a,n,t),jd(a,Fa()),a.callbackNode!=null&&a.callbackNode===e?Md.bind(null,a):null)}function zd(a,t){if(ns())return null;od(a,t,!0)}function vp(){Ep(function(){(nt&6)!==0?Ja(qt,yp):kd()})}function ec(){if(R0===0){var a=nl;a===0&&(a=On,On<<=1,(On&261888)===0&&(On=256)),R0=a}return R0}function Ad(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:ho(""+a)}function $d(a,t){var e=t.ownerDocument.createElement("input");return e.name=t.name,e.value=t.value,a.id&&e.setAttribute("form",a.id),t.parentNode.insertBefore(e,t),a=new FormData(a),e.parentNode.removeChild(e),a}function xp(a,t,e,n,i){if(t==="submit"&&e&&e.stateNode===i){var r=Ad((i[Ft]||null).action),x=n.submitter;x&&(t=(t=x[Ft]||null)?Ad(t.formAction):x.getAttribute("formAction"),t!==null&&(r=t,x=null));var z=new vo("action","action",null,n,i);a.push({event:z,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(R0!==0){var B=x?$d(i,x):new FormData(i);Sr(e,{pending:!0,data:B,method:i.method,action:r},null,B)}}else typeof r=="function"&&(z.preventDefault(),B=x?$d(i,x):new FormData(i),Sr(e,{pending:!0,data:B,method:i.method,action:r},r,B))},currentTarget:i}]})}}for(var nc=0;nc<B6.length;nc++){var lc=B6[nc],gp=lc.toLowerCase(),bp=lc[0].toUpperCase()+lc.slice(1);Ae(gp,"on"+bp)}Ae(lf,"onAnimationEnd"),Ae(of,"onAnimationIteration"),Ae(sf,"onAnimationStart"),Ae("dblclick","onDoubleClick"),Ae("focusin","onFocus"),Ae("focusout","onBlur"),Ae(Dm,"onTransitionRun"),Ae(Rm,"onTransitionStart"),Ae(Um,"onTransitionCancel"),Ae(rf,"onTransitionEnd"),Xn("onMouseEnter",["mouseout","mouseover"]),Xn("onMouseLeave",["mouseout","mouseover"]),Xn("onPointerEnter",["pointerout","pointerover"]),Xn("onPointerLeave",["pointerout","pointerover"]),an("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),an("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),an("onBeforeInput",["compositionend","keypress","textInput","paste"]),an("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ji="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ji));function Ed(a,t){t=(t&4)!==0;for(var e=0;e<a.length;e++){var n=a[e],i=n.event;n=n.listeners;a:{var r=void 0;if(t)for(var x=n.length-1;0<=x;x--){var z=n[x],B=z.instance,ta=z.currentTarget;if(z=z.listener,B!==r&&i.isPropagationStopped())break a;r=z,i.currentTarget=ta;try{r(i)}catch(ra){bo(ra)}i.currentTarget=null,r=B}else for(x=0;x<n.length;x++){if(z=n[x],B=z.instance,ta=z.currentTarget,z=z.listener,B!==r&&i.isPropagationStopped())break a;r=z,i.currentTarget=ta;try{r(i)}catch(ra){bo(ra)}i.currentTarget=null,r=B}}}}function Ka(a,t){var e=t[v6];e===void 0&&(e=t[v6]=new Set);var n=a+"__bubble";e.has(n)||(Td(t,a,2,!1),e.add(n))}function ic(a,t,e){var n=0;t&&(n|=4),Td(e,a,n,t)}var os="_reactListening"+Math.random().toString(36).slice(2);function oc(a){if(!a[os]){a[os]=!0,S7.forEach(function(e){e!=="selectionchange"&&(wp.has(e)||ic(e,!1,a),ic(e,!0,a))});var t=a.nodeType===9?a:a.ownerDocument;t===null||t[os]||(t[os]=!0,ic("selectionchange",!1,t))}}function Td(a,t,e,n){switch(i1(t)){case 2:var i=Jp;break;case 8:i=Fp;break;default:i=wc}e=i.bind(null,t,e,a),i=void 0,!z6||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?a.addEventListener(t,e,{capture:!0,passive:i}):a.addEventListener(t,e,!0):i!==void 0?a.addEventListener(t,e,{passive:i}):a.addEventListener(t,e,!1)}function sc(a,t,e,n,i){var r=n;if((t&1)===0&&(t&2)===0&&n!==null)a:for(;;){if(n===null)return;var x=n.tag;if(x===3||x===4){var z=n.stateNode.containerInfo;if(z===i)break;if(x===4)for(x=n.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===i)return;x=x.return}for(;z!==null;){if(x=Hn(z),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){n=r=x;continue a}z=z.parentNode}}n=n.return}_7(function(){var ta=r,ra=j6(e),fa=[];a:{var la=cf.get(a);if(la!==void 0){var sa=vo,Ea=a;switch(a){case"keypress":if(po(e)===0)break a;case"keydown":case"keyup":sa=mm;break;case"focusin":Ea="focus",sa=T6;break;case"focusout":Ea="blur",sa=T6;break;case"beforeblur":case"afterblur":sa=T6;break;case"click":if(e.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":sa=R7;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":sa=em;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":sa=vm;break;case lf:case of:case sf:sa=im;break;case rf:sa=gm;break;case"scroll":case"scrollend":sa=am;break;case"wheel":sa=wm;break;case"copy":case"cut":case"paste":sa=sm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":sa=B7;break;case"toggle":case"beforetoggle":sa=km}var Ba=(t&4)!==0,rt=!Ba&&(a==="scroll"||a==="scrollend"),W=Ba?la!==null?la+"Capture":null:la;Ba=[];for(var X=ta,aa;X!==null;){var ua=X;if(aa=ua.stateNode,ua=ua.tag,ua!==5&&ua!==26&&ua!==27||aa===null||W===null||(ua=Ql(X,W),ua!=null&&Ba.push(Mi(X,ua,aa))),rt)break;X=X.return}0<Ba.length&&(la=new sa(la,Ea,null,e,ra),fa.push({event:la,listeners:Ba}))}}if((t&7)===0){a:{if(la=a==="mouseover"||a==="pointerover",sa=a==="mouseout"||a==="pointerout",la&&e!==k6&&(Ea=e.relatedTarget||e.fromElement)&&(Hn(Ea)||Ea[Bn]))break a;if((sa||la)&&(la=ra.window===ra?ra:(la=ra.ownerDocument)?la.defaultView||la.parentWindow:window,sa?(Ea=e.relatedTarget||e.toElement,sa=ta,Ea=Ea?Hn(Ea):null,Ea!==null&&(rt=h(Ea),Ba=Ea.tag,Ea!==rt||Ba!==5&&Ba!==27&&Ba!==6)&&(Ea=null)):(sa=null,Ea=ta),sa!==Ea)){if(Ba=R7,ua="onMouseLeave",W="onMouseEnter",X="mouse",(a==="pointerout"||a==="pointerover")&&(Ba=B7,ua="onPointerLeave",W="onPointerEnter",X="pointer"),rt=sa==null?la:Vl(sa),aa=Ea==null?la:Vl(Ea),la=new Ba(ua,X+"leave",sa,e,ra),la.target=rt,la.relatedTarget=aa,ua=null,Hn(ra)===ta&&(Ba=new Ba(W,X+"enter",Ea,e,ra),Ba.target=aa,Ba.relatedTarget=rt,ua=Ba),rt=ua,sa&&Ea)t:{for(Ba=Sp,W=sa,X=Ea,aa=0,ua=W;ua;ua=Ba(ua))aa++;ua=0;for(var Da=X;Da;Da=Ba(Da))ua++;for(;0<aa-ua;)W=Ba(W),aa--;for(;0<ua-aa;)X=Ba(X),ua--;for(;aa--;){if(W===X||X!==null&&W===X.alternate){Ba=W;break t}W=Ba(W),X=Ba(X)}Ba=null}else Ba=null;sa!==null&&Cd(fa,la,sa,Ba,!1),Ea!==null&&rt!==null&&Cd(fa,rt,Ea,Ba,!0)}}a:{if(la=ta?Vl(ta):window,sa=la.nodeName&&la.nodeName.toLowerCase(),sa==="select"||sa==="input"&&la.type==="file")var tt=Z7;else if(V7(la))if(K7)tt=qm;else{tt=Cm;var Na=Tm}else sa=la.nodeName,!sa||sa.toLowerCase()!=="input"||la.type!=="checkbox"&&la.type!=="radio"?ta&&S6(ta.elementType)&&(tt=Z7):tt=Nm;if(tt&&(tt=tt(a,ta))){Q7(fa,tt,e,ra);break a}Na&&Na(a,la,ta),a==="focusout"&&ta&&la.type==="number"&&ta.memoizedProps.value!=null&&w6(la,"number",la.value)}switch(Na=ta?Vl(ta):window,a){case"focusin":(V7(Na)||Na.contentEditable==="true")&&(Jn=Na,D6=ta,ai=null);break;case"focusout":ai=D6=Jn=null;break;case"mousedown":R6=!0;break;case"contextmenu":case"mouseup":case"dragend":R6=!1,ef(fa,e,ra);break;case"selectionchange":if(Om)break;case"keydown":case"keyup":ef(fa,e,ra)}var Va;if(N6)a:{switch(a){case"compositionstart":var Ia="onCompositionStart";break a;case"compositionend":Ia="onCompositionEnd";break a;case"compositionupdate":Ia="onCompositionUpdate";break a}Ia=void 0}else Kn?X7(a,e)&&(Ia="onCompositionEnd"):a==="keydown"&&e.keyCode===229&&(Ia="onCompositionStart");Ia&&(H7&&e.locale!=="ko"&&(Kn||Ia!=="onCompositionStart"?Ia==="onCompositionEnd"&&Kn&&(Va=O7()):(w0=ra,A6="value"in w0?w0.value:w0.textContent,Kn=!0)),Na=ss(ta,Ia),0<Na.length&&(Ia=new U7(Ia,a,null,e,ra),fa.push({event:Ia,listeners:Na}),Va?Ia.data=Va:(Va=G7(e),Va!==null&&(Ia.data=Va)))),(Va=Mm?zm(a,e):Am(a,e))&&(Ia=ss(ta,"onBeforeInput"),0<Ia.length&&(Na=new U7("onBeforeInput","beforeinput",null,e,ra),fa.push({event:Na,listeners:Ia}),Na.data=Va)),xp(fa,a,ta,e,ra)}Ed(fa,t)})}function Mi(a,t,e){return{instance:a,listener:t,currentTarget:e}}function ss(a,t){for(var e=t+"Capture",n=[];a!==null;){var i=a,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Ql(a,e),i!=null&&n.unshift(Mi(a,i,r)),i=Ql(a,t),i!=null&&n.push(Mi(a,i,r))),a.tag===3)return n;a=a.return}return[]}function Sp(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function Cd(a,t,e,n,i){for(var r=t._reactName,x=[];e!==null&&e!==n;){var z=e,B=z.alternate,ta=z.stateNode;if(z=z.tag,B!==null&&B===n)break;z!==5&&z!==26&&z!==27||ta===null||(B=ta,i?(ta=Ql(e,r),ta!=null&&x.unshift(Mi(e,ta,B))):i||(ta=Ql(e,r),ta!=null&&x.push(Mi(e,ta,B)))),e=e.return}x.length!==0&&a.push({event:t,listeners:x})}var kp=/\r\n?/g,jp=/\u0000|\uFFFD/g;function Nd(a){return(typeof a=="string"?a:""+a).replace(kp,`
`).replace(jp,"")}function qd(a,t){return t=Nd(t),Nd(a)===t}function st(a,t,e,n,i,r){switch(e){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Vn(a,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Vn(a,""+n);break;case"className":uo(a,"class",n);break;case"tabIndex":uo(a,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":uo(a,e,n);break;case"style":N7(a,n,r);break;case"data":if(t!=="object"){uo(a,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||e!=="href")){a.removeAttribute(e);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(e);break}n=ho(""+n),a.setAttribute(e,n);break;case"action":case"formAction":if(typeof n=="function"){a.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(e==="formAction"?(t!=="input"&&st(a,t,"name",i.name,i,null),st(a,t,"formEncType",i.formEncType,i,null),st(a,t,"formMethod",i.formMethod,i,null),st(a,t,"formTarget",i.formTarget,i,null)):(st(a,t,"encType",i.encType,i,null),st(a,t,"method",i.method,i,null),st(a,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){a.removeAttribute(e);break}n=ho(""+n),a.setAttribute(e,n);break;case"onClick":n!=null&&(a.onclick=Fe);break;case"onScroll":n!=null&&Ka("scroll",a);break;case"onScrollEnd":n!=null&&Ka("scrollend",a);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(e=n.__html,e!=null){if(i.children!=null)throw Error(s(60));a.innerHTML=e}}break;case"multiple":a.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":a.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){a.removeAttribute("xlink:href");break}e=ho(""+n),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(e,""+n):a.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(e,""):a.removeAttribute(e);break;case"capture":case"download":n===!0?a.setAttribute(e,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?a.setAttribute(e,n):a.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?a.setAttribute(e,n):a.removeAttribute(e);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?a.removeAttribute(e):a.setAttribute(e,n);break;case"popover":Ka("beforetoggle",a),Ka("toggle",a),co(a,"popover",n);break;case"xlinkActuate":Je(a,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Je(a,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Je(a,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Je(a,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Je(a,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Je(a,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Je(a,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Je(a,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Je(a,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":co(a,"is",n);break;case"innerText":case"textContent":break;default:(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e=Ih.get(e)||e,co(a,e,n))}}function rc(a,t,e,n,i,r){switch(e){case"style":N7(a,n,r);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(s(61));if(e=n.__html,e!=null){if(i.children!=null)throw Error(s(60));a.innerHTML=e}}break;case"children":typeof n=="string"?Vn(a,n):(typeof n=="number"||typeof n=="bigint")&&Vn(a,""+n);break;case"onScroll":n!=null&&Ka("scroll",a);break;case"onScrollEnd":n!=null&&Ka("scrollend",a);break;case"onClick":n!=null&&(a.onclick=Fe);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!k7.hasOwnProperty(e))a:{if(e[0]==="o"&&e[1]==="n"&&(i=e.endsWith("Capture"),t=e.slice(2,i?e.length-7:void 0),r=a[Ft]||null,r=r!=null?r[e]:null,typeof r=="function"&&a.removeEventListener(t,r,i),typeof n=="function")){typeof r!="function"&&r!==null&&(e in a?a[e]=null:a.hasAttribute(e)&&a.removeAttribute(e)),a.addEventListener(t,n,i);break a}e in a?a[e]=n:n===!0?a.setAttribute(e,""):co(a,e,n)}}}function Ut(a,t,e){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ka("error",a),Ka("load",a);var n=!1,i=!1,r;for(r in e)if(e.hasOwnProperty(r)){var x=e[r];if(x!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:st(a,t,r,x,e,null)}}i&&st(a,t,"srcSet",e.srcSet,e,null),n&&st(a,t,"src",e.src,e,null);return;case"input":Ka("invalid",a);var z=r=x=i=null,B=null,ta=null;for(n in e)if(e.hasOwnProperty(n)){var ra=e[n];if(ra!=null)switch(n){case"name":i=ra;break;case"type":x=ra;break;case"checked":B=ra;break;case"defaultChecked":ta=ra;break;case"value":r=ra;break;case"defaultValue":z=ra;break;case"children":case"dangerouslySetInnerHTML":if(ra!=null)throw Error(s(137,t));break;default:st(a,t,n,ra,e,null)}}$7(a,r,z,B,ta,x,i,!1);return;case"select":Ka("invalid",a),n=x=r=null;for(i in e)if(e.hasOwnProperty(i)&&(z=e[i],z!=null))switch(i){case"value":r=z;break;case"defaultValue":x=z;break;case"multiple":n=z;default:st(a,t,i,z,e,null)}t=r,e=x,a.multiple=!!n,t!=null?Gn(a,!!n,t,!1):e!=null&&Gn(a,!!n,e,!0);return;case"textarea":Ka("invalid",a),r=i=n=null;for(x in e)if(e.hasOwnProperty(x)&&(z=e[x],z!=null))switch(x){case"value":n=z;break;case"defaultValue":i=z;break;case"children":r=z;break;case"dangerouslySetInnerHTML":if(z!=null)throw Error(s(91));break;default:st(a,t,x,z,e,null)}T7(a,n,i,r);return;case"option":for(B in e)e.hasOwnProperty(B)&&(n=e[B],n!=null)&&(B==="selected"?a.selected=n&&typeof n!="function"&&typeof n!="symbol":st(a,t,B,n,e,null));return;case"dialog":Ka("beforetoggle",a),Ka("toggle",a),Ka("cancel",a),Ka("close",a);break;case"iframe":case"object":Ka("load",a);break;case"video":case"audio":for(n=0;n<ji.length;n++)Ka(ji[n],a);break;case"image":Ka("error",a),Ka("load",a);break;case"details":Ka("toggle",a);break;case"embed":case"source":case"link":Ka("error",a),Ka("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ta in e)if(e.hasOwnProperty(ta)&&(n=e[ta],n!=null))switch(ta){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,t));default:st(a,t,ta,n,e,null)}return;default:if(S6(t)){for(ra in e)e.hasOwnProperty(ra)&&(n=e[ra],n!==void 0&&rc(a,t,ra,n,e,void 0));return}}for(z in e)e.hasOwnProperty(z)&&(n=e[z],n!=null&&st(a,t,z,n,e,null))}function Mp(a,t,e,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,x=null,z=null,B=null,ta=null,ra=null;for(sa in e){var fa=e[sa];if(e.hasOwnProperty(sa)&&fa!=null)switch(sa){case"checked":break;case"value":break;case"defaultValue":B=fa;default:n.hasOwnProperty(sa)||st(a,t,sa,null,n,fa)}}for(var la in n){var sa=n[la];if(fa=e[la],n.hasOwnProperty(la)&&(sa!=null||fa!=null))switch(la){case"type":r=sa;break;case"name":i=sa;break;case"checked":ta=sa;break;case"defaultChecked":ra=sa;break;case"value":x=sa;break;case"defaultValue":z=sa;break;case"children":case"dangerouslySetInnerHTML":if(sa!=null)throw Error(s(137,t));break;default:sa!==fa&&st(a,t,la,sa,n,fa)}}b6(a,x,z,B,ta,ra,r,i);return;case"select":sa=x=z=la=null;for(r in e)if(B=e[r],e.hasOwnProperty(r)&&B!=null)switch(r){case"value":break;case"multiple":sa=B;default:n.hasOwnProperty(r)||st(a,t,r,null,n,B)}for(i in n)if(r=n[i],B=e[i],n.hasOwnProperty(i)&&(r!=null||B!=null))switch(i){case"value":la=r;break;case"defaultValue":z=r;break;case"multiple":x=r;default:r!==B&&st(a,t,i,r,n,B)}t=z,e=x,n=sa,la!=null?Gn(a,!!e,la,!1):!!n!=!!e&&(t!=null?Gn(a,!!e,t,!0):Gn(a,!!e,e?[]:"",!1));return;case"textarea":sa=la=null;for(z in e)if(i=e[z],e.hasOwnProperty(z)&&i!=null&&!n.hasOwnProperty(z))switch(z){case"value":break;case"children":break;default:st(a,t,z,null,n,i)}for(x in n)if(i=n[x],r=e[x],n.hasOwnProperty(x)&&(i!=null||r!=null))switch(x){case"value":la=i;break;case"defaultValue":sa=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(s(91));break;default:i!==r&&st(a,t,x,i,n,r)}E7(a,la,sa);return;case"option":for(var Ea in e)la=e[Ea],e.hasOwnProperty(Ea)&&la!=null&&!n.hasOwnProperty(Ea)&&(Ea==="selected"?a.selected=!1:st(a,t,Ea,null,n,la));for(B in n)la=n[B],sa=e[B],n.hasOwnProperty(B)&&la!==sa&&(la!=null||sa!=null)&&(B==="selected"?a.selected=la&&typeof la!="function"&&typeof la!="symbol":st(a,t,B,la,n,sa));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ba in e)la=e[Ba],e.hasOwnProperty(Ba)&&la!=null&&!n.hasOwnProperty(Ba)&&st(a,t,Ba,null,n,la);for(ta in n)if(la=n[ta],sa=e[ta],n.hasOwnProperty(ta)&&la!==sa&&(la!=null||sa!=null))switch(ta){case"children":case"dangerouslySetInnerHTML":if(la!=null)throw Error(s(137,t));break;default:st(a,t,ta,la,n,sa)}return;default:if(S6(t)){for(var rt in e)la=e[rt],e.hasOwnProperty(rt)&&la!==void 0&&!n.hasOwnProperty(rt)&&rc(a,t,rt,void 0,n,la);for(ra in n)la=n[ra],sa=e[ra],!n.hasOwnProperty(ra)||la===sa||la===void 0&&sa===void 0||rc(a,t,ra,la,n,sa);return}}for(var W in e)la=e[W],e.hasOwnProperty(W)&&la!=null&&!n.hasOwnProperty(W)&&st(a,t,W,null,n,la);for(fa in n)la=n[fa],sa=e[fa],!n.hasOwnProperty(fa)||la===sa||la==null&&sa==null||st(a,t,fa,la,n,sa)}function _d(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function zp(){if(typeof performance.getEntriesByType=="function"){for(var a=0,t=0,e=performance.getEntriesByType("resource"),n=0;n<e.length;n++){var i=e[n],r=i.transferSize,x=i.initiatorType,z=i.duration;if(r&&z&&_d(x)){for(x=0,z=i.responseEnd,n+=1;n<e.length;n++){var B=e[n],ta=B.startTime;if(ta>z)break;var ra=B.transferSize,fa=B.initiatorType;ra&&_d(fa)&&(B=B.responseEnd,x+=ra*(B<z?1:(z-ta)/(B-ta)))}if(--n,t+=8*(r+x)/(i.duration/1e3),a++,10<a)break}}if(0<a)return t/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var cc=null,uc=null;function rs(a){return a.nodeType===9?a:a.ownerDocument}function Od(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Dd(a,t){if(a===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&t==="foreignObject"?0:a}function fc(a,t){return a==="textarea"||a==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var dc=null;function Ap(){var a=window.event;return a&&a.type==="popstate"?a===dc?!1:(dc=a,!0):(dc=null,!1)}var Rd=typeof setTimeout=="function"?setTimeout:void 0,$p=typeof clearTimeout=="function"?clearTimeout:void 0,Ud=typeof Promise=="function"?Promise:void 0,Ep=typeof queueMicrotask=="function"?queueMicrotask:typeof Ud<"u"?function(a){return Ud.resolve(null).then(a).catch(Tp)}:Rd;function Tp(a){setTimeout(function(){throw a})}function U0(a){return a==="head"}function Bd(a,t){var e=t,n=0;do{var i=e.nextSibling;if(a.removeChild(e),i&&i.nodeType===8)if(e=i.data,e==="/$"||e==="/&"){if(n===0){a.removeChild(i),Sl(t);return}n--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")n++;else if(e==="html")zi(a.ownerDocument.documentElement);else if(e==="head"){e=a.ownerDocument.head,zi(e);for(var r=e.firstChild;r;){var x=r.nextSibling,z=r.nodeName;r[Gl]||z==="SCRIPT"||z==="STYLE"||z==="LINK"&&r.rel.toLowerCase()==="stylesheet"||e.removeChild(r),r=x}}else e==="body"&&zi(a.ownerDocument.body);e=i}while(e);Sl(t)}function Hd(a,t){var e=a;a=0;do{var n=e.nextSibling;if(e.nodeType===1?t?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(t?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),n&&n.nodeType===8)if(e=n.data,e==="/$"){if(a===0)break;a--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||a++;e=n}while(e)}function hc(a){var t=a.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var e=t;switch(t=t.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":hc(e),x6(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}a.removeChild(e)}}function Cp(a,t,e,n){for(;a.nodeType===1;){var i=e;if(a.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(n){if(!a[Gl])switch(t){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(r=a.getAttribute("rel"),r==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(r!==i.rel||a.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||a.getAttribute("title")!==(i.title==null?null:i.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(r=a.getAttribute("src"),(r!==(i.src==null?null:i.src)||a.getAttribute("type")!==(i.type==null?null:i.type)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(t==="input"&&a.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&a.getAttribute("name")===r)return a}else return a;if(a=ke(a.nextSibling),a===null)break}return null}function Np(a,t,e){if(t==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=ke(a.nextSibling),a===null))return null;return a}function Ld(a,t){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=ke(a.nextSibling),a===null))return null;return a}function mc(a){return a.data==="$?"||a.data==="$~"}function pc(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function qp(a,t){var e=a.ownerDocument;if(a.data==="$~")a._reactRetry=t;else if(a.data!=="$?"||e.readyState!=="loading")t();else{var n=function(){t(),e.removeEventListener("DOMContentLoaded",n)};e.addEventListener("DOMContentLoaded",n),a._reactRetry=n}}function ke(a){for(;a!=null;a=a.nextSibling){var t=a.nodeType;if(t===1||t===3)break;if(t===8){if(t=a.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return a}var yc=null;function Yd(a){a=a.nextSibling;for(var t=0;a;){if(a.nodeType===8){var e=a.data;if(e==="/$"||e==="/&"){if(t===0)return ke(a.nextSibling);t--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||t++}a=a.nextSibling}return null}function Xd(a){a=a.previousSibling;for(var t=0;a;){if(a.nodeType===8){var e=a.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(t===0)return a;t--}else e!=="/$"&&e!=="/&"||t++}a=a.previousSibling}return null}function Gd(a,t,e){switch(t=rs(e),a){case"html":if(a=t.documentElement,!a)throw Error(s(452));return a;case"head":if(a=t.head,!a)throw Error(s(453));return a;case"body":if(a=t.body,!a)throw Error(s(454));return a;default:throw Error(s(451))}}function zi(a){for(var t=a.attributes;t.length;)a.removeAttributeNode(t[0]);x6(a)}var je=new Map,Vd=new Set;function cs(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var d0=N.d;N.d={f:_p,r:Op,D:Dp,C:Rp,L:Up,m:Bp,X:Lp,S:Hp,M:Yp};function _p(){var a=d0.f(),t=as();return a||t}function Op(a){var t=Ln(a);t!==null&&t.tag===5&&t.type==="form"?r5(t):d0.r(a)}var gl=typeof document>"u"?null:document;function Qd(a,t,e){var n=gl;if(n&&typeof t=="string"&&t){var i=ye(t);i='link[rel="'+a+'"][href="'+i+'"]',typeof e=="string"&&(i+='[crossorigin="'+e+'"]'),Vd.has(i)||(Vd.add(i),a={rel:a,crossOrigin:e,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Ut(t,"link",a),Tt(t),n.head.appendChild(t)))}}function Dp(a){d0.D(a),Qd("dns-prefetch",a,null)}function Rp(a,t){d0.C(a,t),Qd("preconnect",a,t)}function Up(a,t,e){d0.L(a,t,e);var n=gl;if(n&&a&&t){var i='link[rel="preload"][as="'+ye(t)+'"]';t==="image"&&e&&e.imageSrcSet?(i+='[imagesrcset="'+ye(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(i+='[imagesizes="'+ye(e.imageSizes)+'"]')):i+='[href="'+ye(a)+'"]';var r=i;switch(t){case"style":r=bl(a);break;case"script":r=wl(a)}je.has(r)||(a=v({rel:"preload",href:t==="image"&&e&&e.imageSrcSet?void 0:a,as:t},e),je.set(r,a),n.querySelector(i)!==null||t==="style"&&n.querySelector(Ai(r))||t==="script"&&n.querySelector($i(r))||(t=n.createElement("link"),Ut(t,"link",a),Tt(t),n.head.appendChild(t)))}}function Bp(a,t){d0.m(a,t);var e=gl;if(e&&a){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+ye(n)+'"][href="'+ye(a)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=wl(a)}if(!je.has(r)&&(a=v({rel:"modulepreload",href:a},t),je.set(r,a),e.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector($i(r)))return}n=e.createElement("link"),Ut(n,"link",a),Tt(n),e.head.appendChild(n)}}}function Hp(a,t,e){d0.S(a,t,e);var n=gl;if(n&&a){var i=Yn(n).hoistableStyles,r=bl(a);t=t||"default";var x=i.get(r);if(!x){var z={loading:0,preload:null};if(x=n.querySelector(Ai(r)))z.loading=5;else{a=v({rel:"stylesheet",href:a,"data-precedence":t},e),(e=je.get(r))&&vc(a,e);var B=x=n.createElement("link");Tt(B),Ut(B,"link",a),B._p=new Promise(function(ta,ra){B.onload=ta,B.onerror=ra}),B.addEventListener("load",function(){z.loading|=1}),B.addEventListener("error",function(){z.loading|=2}),z.loading|=4,us(x,t,n)}x={type:"stylesheet",instance:x,count:1,state:z},i.set(r,x)}}}function Lp(a,t){d0.X(a,t);var e=gl;if(e&&a){var n=Yn(e).hoistableScripts,i=wl(a),r=n.get(i);r||(r=e.querySelector($i(i)),r||(a=v({src:a,async:!0},t),(t=je.get(i))&&xc(a,t),r=e.createElement("script"),Tt(r),Ut(r,"link",a),e.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Yp(a,t){d0.M(a,t);var e=gl;if(e&&a){var n=Yn(e).hoistableScripts,i=wl(a),r=n.get(i);r||(r=e.querySelector($i(i)),r||(a=v({src:a,async:!0,type:"module"},t),(t=je.get(i))&&xc(a,t),r=e.createElement("script"),Tt(r),Ut(r,"link",a),e.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function Zd(a,t,e,n){var i=(i=ya.current)?cs(i):null;if(!i)throw Error(s(446));switch(a){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(t=bl(e.href),e=Yn(i).hoistableStyles,n=e.get(t),n||(n={type:"style",instance:null,count:0,state:null},e.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){a=bl(e.href);var r=Yn(i).hoistableStyles,x=r.get(a);if(x||(i=i.ownerDocument||i,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(a,x),(r=i.querySelector(Ai(a)))&&!r._p&&(x.instance=r,x.state.loading=5),je.has(a)||(e={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},je.set(a,e),r||Xp(i,a,e,x.state))),t&&n===null)throw Error(s(528,""));return x}if(t&&n!==null)throw Error(s(529,""));return null;case"script":return t=e.async,e=e.src,typeof e=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=wl(e),e=Yn(i).hoistableScripts,n=e.get(t),n||(n={type:"script",instance:null,count:0,state:null},e.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,a))}}function bl(a){return'href="'+ye(a)+'"'}function Ai(a){return'link[rel="stylesheet"]['+a+"]"}function Kd(a){return v({},a,{"data-precedence":a.precedence,precedence:null})}function Xp(a,t,e,n){a.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=a.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Ut(t,"link",e),Tt(t),a.head.appendChild(t))}function wl(a){return'[src="'+ye(a)+'"]'}function $i(a){return"script[async]"+a}function Jd(a,t,e){if(t.count++,t.instance===null)switch(t.type){case"style":var n=a.querySelector('style[data-href~="'+ye(e.href)+'"]');if(n)return t.instance=n,Tt(n),n;var i=v({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return n=(a.ownerDocument||a).createElement("style"),Tt(n),Ut(n,"style",i),us(n,e.precedence,a),t.instance=n;case"stylesheet":i=bl(e.href);var r=a.querySelector(Ai(i));if(r)return t.state.loading|=4,t.instance=r,Tt(r),r;n=Kd(e),(i=je.get(i))&&vc(n,i),r=(a.ownerDocument||a).createElement("link"),Tt(r);var x=r;return x._p=new Promise(function(z,B){x.onload=z,x.onerror=B}),Ut(r,"link",n),t.state.loading|=4,us(r,e.precedence,a),t.instance=r;case"script":return r=wl(e.src),(i=a.querySelector($i(r)))?(t.instance=i,Tt(i),i):(n=e,(i=je.get(r))&&(n=v({},e),xc(n,i)),a=a.ownerDocument||a,i=a.createElement("script"),Tt(i),Ut(i,"link",n),a.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(s(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,us(n,e.precedence,a));return t.instance}function us(a,t,e){for(var n=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,x=0;x<n.length;x++){var z=n[x];if(z.dataset.precedence===t)r=z;else if(r!==i)break}r?r.parentNode.insertBefore(a,r.nextSibling):(t=e.nodeType===9?e.head:e,t.insertBefore(a,t.firstChild))}function vc(a,t){a.crossOrigin==null&&(a.crossOrigin=t.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=t.referrerPolicy),a.title==null&&(a.title=t.title)}function xc(a,t){a.crossOrigin==null&&(a.crossOrigin=t.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=t.referrerPolicy),a.integrity==null&&(a.integrity=t.integrity)}var fs=null;function Fd(a,t,e){if(fs===null){var n=new Map,i=fs=new Map;i.set(e,n)}else i=fs,n=i.get(e),n||(n=new Map,i.set(e,n));if(n.has(a))return n;for(n.set(a,null),e=e.getElementsByTagName(a),i=0;i<e.length;i++){var r=e[i];if(!(r[Gl]||r[_t]||a==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var x=r.getAttribute(t)||"";x=a+x;var z=n.get(x);z?z.push(r):n.set(x,[r])}}return n}function Wd(a,t,e){a=a.ownerDocument||a,a.head.insertBefore(e,t==="title"?a.querySelector("head > title"):null)}function Gp(a,t,e){if(e===1||t.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(a=t.disabled,typeof t.precedence=="string"&&a==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Id(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function Vp(a,t,e,n){if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var i=bl(n.href),r=t.querySelector(Ai(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(a.count++,a=ds.bind(a),t.then(a,a)),e.state.loading|=4,e.instance=r,Tt(r);return}r=t.ownerDocument||t,n=Kd(n),(i=je.get(i))&&vc(n,i),r=r.createElement("link"),Tt(r);var x=r;x._p=new Promise(function(z,B){x.onload=z,x.onerror=B}),Ut(r,"link",n),e.instance=r}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(a.count++,e=ds.bind(a),t.addEventListener("load",e),t.addEventListener("error",e))}}var gc=0;function Qp(a,t){return a.stylesheets&&a.count===0&&ms(a,a.stylesheets),0<a.count||0<a.imgCount?function(e){var n=setTimeout(function(){if(a.stylesheets&&ms(a,a.stylesheets),a.unsuspend){var r=a.unsuspend;a.unsuspend=null,r()}},6e4+t);0<a.imgBytes&&gc===0&&(gc=62500*zp());var i=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&ms(a,a.stylesheets),a.unsuspend)){var r=a.unsuspend;a.unsuspend=null,r()}},(a.imgBytes>gc?50:800)+t);return a.unsuspend=e,function(){a.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function ds(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ms(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var hs=null;function ms(a,t){a.stylesheets=null,a.unsuspend!==null&&(a.count++,hs=new Map,t.forEach(Zp,a),hs=null,ds.call(a))}function Zp(a,t){if(!(t.state.loading&4)){var e=hs.get(a);if(e)var n=e.get(null);else{e=new Map,hs.set(a,e);for(var i=a.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var x=i[r];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(e.set(x.dataset.precedence,x),n=x)}n&&e.set(null,n)}i=t.instance,x=i.getAttribute("data-precedence"),r=e.get(x)||n,r===n&&e.set(null,i),e.set(x,i),this.count++,n=ds.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(i,a.firstChild)),t.state.loading|=4}}var Ei={$$typeof:T,Provider:null,Consumer:null,_currentValue:D,_currentValue2:D,_threadCount:0};function Kp(a,t,e,n,i,r,x,z,B){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Un(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Un(0),this.hiddenUpdates=Un(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.incompleteTransitions=new Map}function Pd(a,t,e,n,i,r,x,z,B,ta,ra,fa){return a=new Kp(a,t,e,x,B,ta,ra,fa,z),t=1,r===!0&&(t|=24),r=ce(3,null,null,t),a.current=r,r.stateNode=a,t=I6(),t.refCount++,a.pooledCache=t,t.refCount++,r.memoizedState={element:n,isDehydrated:e,cache:t},er(r),a}function a1(a){return a?(a=In,a):In}function t1(a,t,e,n,i,r){i=a1(i),n.context===null?n.context=i:n.pendingContext=i,n=A0(t),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=$0(a,n,t),e!==null&&(ee(e,a,t),si(e,a,t))}function e1(a,t){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var e=a.retryLane;a.retryLane=e!==0&&e<t?e:t}}function bc(a,t){e1(a,t),(a=a.alternate)&&e1(a,t)}function n1(a){if(a.tag===13||a.tag===31){var t=ln(a,67108864);t!==null&&ee(t,a,67108864),bc(a,67108864)}}function l1(a){if(a.tag===13||a.tag===31){var t=me();t=p6(t);var e=ln(a,t);e!==null&&ee(e,a,t),bc(a,t)}}var ps=!0;function Jp(a,t,e,n){var i=$.T;$.T=null;var r=N.p;try{N.p=2,wc(a,t,e,n)}finally{N.p=r,$.T=i}}function Fp(a,t,e,n){var i=$.T;$.T=null;var r=N.p;try{N.p=8,wc(a,t,e,n)}finally{N.p=r,$.T=i}}function wc(a,t,e,n){if(ps){var i=Sc(n);if(i===null)sc(a,t,n,ys,e),o1(a,n);else if(Ip(i,a,t,e,n))n.stopPropagation();else if(o1(a,n),t&4&&-1<Wp.indexOf(a)){for(;i!==null;){var r=Ln(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var x=ze(r.pendingLanes);if(x!==0){var z=r;for(z.pendingLanes|=2,z.entangledLanes|=2;x;){var B=1<<31-Lt(x);z.entanglements[1]|=B,x&=~B}Be(r),(nt&6)===0&&(Io=Fa()+500,ki(0))}}break;case 31:case 13:z=ln(r,2),z!==null&&ee(z,r,2),as(),bc(r,2)}if(r=Sc(n),r===null&&sc(a,t,n,ys,e),r===i)break;i=r}i!==null&&n.stopPropagation()}else sc(a,t,n,null,e)}}function Sc(a){return a=j6(a),kc(a)}var ys=null;function kc(a){if(ys=null,a=Hn(a),a!==null){var t=h(a);if(t===null)a=null;else{var e=t.tag;if(e===13){if(a=f(t),a!==null)return a;a=null}else if(e===31){if(a=y(t),a!==null)return a;a=null}else if(e===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;a=null}else t!==a&&(a=null)}}return ys=a,null}function i1(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Et()){case qt:return 2;case Qe:return 8;case Kt:case Ze:return 32;case _n:return 268435456;default:return 32}default:return 32}}var jc=!1,B0=null,H0=null,L0=null,Ti=new Map,Ci=new Map,Y0=[],Wp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o1(a,t){switch(a){case"focusin":case"focusout":B0=null;break;case"dragenter":case"dragleave":H0=null;break;case"mouseover":case"mouseout":L0=null;break;case"pointerover":case"pointerout":Ti.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ci.delete(t.pointerId)}}function Ni(a,t,e,n,i,r){return a===null||a.nativeEvent!==r?(a={blockedOn:t,domEventName:e,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},t!==null&&(t=Ln(t),t!==null&&n1(t)),a):(a.eventSystemFlags|=n,t=a.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),a)}function Ip(a,t,e,n,i){switch(t){case"focusin":return B0=Ni(B0,a,t,e,n,i),!0;case"dragenter":return H0=Ni(H0,a,t,e,n,i),!0;case"mouseover":return L0=Ni(L0,a,t,e,n,i),!0;case"pointerover":var r=i.pointerId;return Ti.set(r,Ni(Ti.get(r)||null,a,t,e,n,i)),!0;case"gotpointercapture":return r=i.pointerId,Ci.set(r,Ni(Ci.get(r)||null,a,t,e,n,i)),!0}return!1}function s1(a){var t=Hn(a.target);if(t!==null){var e=h(t);if(e!==null){if(t=e.tag,t===13){if(t=f(e),t!==null){a.blockedOn=t,b7(a.priority,function(){l1(e)});return}}else if(t===31){if(t=y(e),t!==null){a.blockedOn=t,b7(a.priority,function(){l1(e)});return}}else if(t===3&&e.stateNode.current.memoizedState.isDehydrated){a.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}a.blockedOn=null}function vs(a){if(a.blockedOn!==null)return!1;for(var t=a.targetContainers;0<t.length;){var e=Sc(a.nativeEvent);if(e===null){e=a.nativeEvent;var n=new e.constructor(e.type,e);k6=n,e.target.dispatchEvent(n),k6=null}else return t=Ln(e),t!==null&&n1(t),a.blockedOn=e,!1;t.shift()}return!0}function r1(a,t,e){vs(a)&&e.delete(t)}function Pp(){jc=!1,B0!==null&&vs(B0)&&(B0=null),H0!==null&&vs(H0)&&(H0=null),L0!==null&&vs(L0)&&(L0=null),Ti.forEach(r1),Ci.forEach(r1)}function xs(a,t){a.blockedOn===t&&(a.blockedOn=null,jc||(jc=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,Pp)))}var gs=null;function c1(a){gs!==a&&(gs=a,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){gs===a&&(gs=null);for(var t=0;t<a.length;t+=3){var e=a[t],n=a[t+1],i=a[t+2];if(typeof n!="function"){if(kc(n||e)===null)continue;break}var r=Ln(e);r!==null&&(a.splice(t,3),t-=3,Sr(r,{pending:!0,data:i,method:e.method,action:n},n,i))}}))}function Sl(a){function t(B){return xs(B,a)}B0!==null&&xs(B0,a),H0!==null&&xs(H0,a),L0!==null&&xs(L0,a),Ti.forEach(t),Ci.forEach(t);for(var e=0;e<Y0.length;e++){var n=Y0[e];n.blockedOn===a&&(n.blockedOn=null)}for(;0<Y0.length&&(e=Y0[0],e.blockedOn===null);)s1(e),e.blockedOn===null&&Y0.shift();if(e=(a.ownerDocument||a).$$reactFormReplay,e!=null)for(n=0;n<e.length;n+=3){var i=e[n],r=e[n+1],x=i[Ft]||null;if(typeof r=="function")x||c1(e);else if(x){var z=null;if(r&&r.hasAttribute("formAction")){if(i=r,x=r[Ft]||null)z=x.formAction;else if(kc(i)!==null)continue}else z=x.action;typeof z=="function"?e[n+1]=z:(e.splice(n,3),n-=3),c1(e)}}}function u1(){function a(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(x){return i=x})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(e,20)}function e(){if(!n&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(e,100),function(){n=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Mc(a){this._internalRoot=a}bs.prototype.render=Mc.prototype.render=function(a){var t=this._internalRoot;if(t===null)throw Error(s(409));var e=t.current,n=me();t1(e,n,a,t,null,null)},bs.prototype.unmount=Mc.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var t=a.containerInfo;t1(a.current,2,null,a,null,null),as(),t[Bn]=null}};function bs(a){this._internalRoot=a}bs.prototype.unstable_scheduleHydration=function(a){if(a){var t=g7();a={blockedOn:null,target:a,priority:t};for(var e=0;e<Y0.length&&t!==0&&t<Y0[e].priority;e++);Y0.splice(e,0,a),e===0&&s1(a)}};var f1=o.version;if(f1!=="19.2.5")throw Error(s(527,f1,"19.2.5"));N.findDOMNode=function(a){var t=a._reactInternals;if(t===void 0)throw typeof a.render=="function"?Error(s(188)):(a=Object.keys(a).join(","),Error(s(268,a)));return a=m(t),a=a!==null?k(a):null,a=a===null?null:a.stateNode,a};var a2={bundleType:0,version:"19.2.5",rendererPackageName:"react-dom",currentDispatcherRef:$,reconcilerVersion:"19.2.5"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ws=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ws.isDisabled&&ws.supportsFiber)try{mt=ws.inject(a2),kt=ws}catch{}}return kl.createRoot=function(a,t){if(!u(a))throw Error(s(299));var e=!1,n="",i=x5,r=g5,x=b5;return t!=null&&(t.unstable_strictMode===!0&&(e=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(x=t.onRecoverableError)),t=Pd(a,1,!1,null,null,e,n,null,i,r,x,u1),a[Bn]=t.current,oc(a),new Mc(t)},kl.hydrateRoot=function(a,t,e){if(!u(a))throw Error(s(299));var n=!1,i="",r=x5,x=g5,z=b5,B=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(r=e.onUncaughtError),e.onCaughtError!==void 0&&(x=e.onCaughtError),e.onRecoverableError!==void 0&&(z=e.onRecoverableError),e.formState!==void 0&&(B=e.formState)),t=Pd(a,1,!0,t,e??null,n,i,B,r,x,z,u1),t.context=a1(null),e=t.current,n=me(),n=p6(n),i=A0(n),i.callback=null,$0(e,i,n),e=n,t.current.lanes=e,Ke(t,e),Be(t),a[Bn]=t.current,oc(a),new bs(t)},kl.version="19.2.5",kl}var Oc;function g1(){if(Oc)return Ms.exports;Oc=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(o){console.error(o)}}return l(),Ms.exports=x1(),Ms.exports}var b1=g1();const w1=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dc=(...l)=>l.filter((o,c,s)=>!!o&&o.trim()!==""&&s.indexOf(o)===c).join(" ").trim();var S1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const k1=Q.forwardRef(({color:l="currentColor",size:o=24,strokeWidth:c=2,absoluteStrokeWidth:s,className:u="",children:h,iconNode:f,...y},g)=>Q.createElement("svg",{ref:g,...S1,width:o,height:o,stroke:l,strokeWidth:s?Number(c)*24/Number(o):c,className:Dc("lucide",u),...y},[...f.map(([m,k])=>Q.createElement(m,k)),...Array.isArray(h)?h:[h]]));const Ra=(l,o)=>{const c=Q.forwardRef(({className:s,...u},h)=>Q.createElement(k1,{ref:h,iconNode:o,className:Dc(`lucide-${w1(l)}`,s),...u}));return c.displayName=`${l}`,c};const j1=Ra("ArrowDown",[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]);const M1=Ra("ArrowLeftRight",[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]]);const qi=Ra("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);const jl=Ra("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);const z1=Ra("ArrowUpDown",[["path",{d:"m21 16-4 4-4-4",key:"f6ql7i"}],["path",{d:"M17 20V4",key:"1ejh1v"}],["path",{d:"m3 8 4-4 4 4",key:"11wl7u"}],["path",{d:"M7 4v16",key:"1glfcx"}]]);const Rc=Ra("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);const Uc=Ra("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]);const _i=Ra("AudioLines",[["path",{d:"M2 10v3",key:"1fnikh"}],["path",{d:"M6 6v11",key:"11sgs0"}],["path",{d:"M10 3v18",key:"yhl04a"}],["path",{d:"M14 8v7",key:"3a1oy3"}],["path",{d:"M18 5v13",key:"123xd1"}],["path",{d:"M22 10v3",key:"154ddg"}]]);const A1=Ra("BookHeart",[["path",{d:"M16 8.2A2.22 2.22 0 0 0 13.8 6c-.8 0-1.4.3-1.8.9-.4-.6-1-.9-1.8-.9A2.22 2.22 0 0 0 8 8.2c0 .6.3 1.2.7 1.6A226.652 226.652 0 0 0 12 13a404 404 0 0 0 3.3-3.1 2.413 2.413 0 0 0 .7-1.7",key:"1t75a8"}],["path",{d:"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",key:"k3hazp"}]]);const Bc=Ra("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);const Hc=Ra("Bookmark",[["path",{d:"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z",key:"1fy3hk"}]]);const Lc=Ra("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);const Yc=Ra("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);const h0=Ra("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);const $1=Ra("Coins",[["circle",{cx:"8",cy:"8",r:"6",key:"3yglwk"}],["path",{d:"M18.09 10.37A6 6 0 1 1 10.34 18",key:"t5s6rm"}],["path",{d:"M7 6h1v4",key:"1obek4"}],["path",{d:"m16.71 13.88.7.71-2.82 2.82",key:"1rbuyh"}]]);const E1=Ra("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);const T1=Ra("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);const Xc=Ra("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);const C1=Ra("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);const N1=Ra("GitFork",[["circle",{cx:"12",cy:"18",r:"3",key:"1mpf1b"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["path",{d:"M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9",key:"1uq4wg"}],["path",{d:"M12 12v3",key:"158kv8"}]]);const q1=Ra("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);const _1=Ra("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);const O1=Ra("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);const Gc=Ra("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);const D1=Ra("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);const R1=Ra("Maximize",[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]]);const U1=Ra("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);const Vc=Ra("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);const B1=Ra("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);const H1=Ra("Minimize",[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]]);const Qc=Ra("MoonStar",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9",key:"4ay0iu"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}]]);const L1=Ra("Music2",[["circle",{cx:"8",cy:"18",r:"4",key:"1fc0mg"}],["path",{d:"M12 18V2l7 4",key:"g04rme"}]]);const Y1=Ra("Music",[["path",{d:"M9 18V5l12-2v13",key:"1jmyc2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["circle",{cx:"18",cy:"16",r:"3",key:"1hluhg"}]]);const Zc=Ra("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);const X1=Ra("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);const G1=Ra("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);const Kc=Ra("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);const Jc=Ra("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);const V1=Ra("ScanFace",[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["path",{d:"M9 9h.01",key:"1q5me6"}],["path",{d:"M15 9h.01",key:"x1ddxp"}]]);const Es=Ra("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);const Fc=Ra("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);const Q1=Ra("Shuffle",[["path",{d:"m18 14 4 4-4 4",key:"10pe0f"}],["path",{d:"m18 2 4 4-4 4",key:"pucp1d"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22",key:"1ailkh"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2",key:"km57vx"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45",key:"os18l9"}]]);const Z1=Ra("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);const K1=Ra("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);const Wc=Ra("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);const Ic=Ra("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);const J1=Ra("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);const F1=Ra("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);const W1=Ra("UsersRound",[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]]);const I1=Ra("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);const P1=Ra("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);const Pc=Ra("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),a8=JSON.parse('[{"index":1,"id":"one","name":"每日一牌","category":"日常","use":"今天没有具体问题，想给自己留一件值得留意的事。","question":"今天与人相处时，我可以留意什么？","place":"中央放 1 张。可早上抽、晚上回看，也可在一天结束时做回顾。","synthesis":"用一个动词概括这张牌，再选一个今天可能发生的场景。晚上记录一次符合主题的经历，也记下不吻合的地方。","cue":"今天只带走一个词就好。到了晚上，再看看你有没有注意到它。","refs":["daily"],"version":"1.0","count":1,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1],"positions":[{"no":1,"label":"今日主题","prompt":"今天在哪个日常场景里，我能认出这个主题？","x":0,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":1,"height":1.55}},{"index":2,"id":"becoming","name":"双牌成长","category":"自我","use":"生活正在发生变化，想知道今天能为自己的成长做些什么。","question":"刚搬到陌生城市，今天怎样迈出独立生活的第一步？","place":"横排两张，先放左侧的 1，再放右侧的 2。","synthesis":"先用第一张为最近的变化找一个贴切的词。再把第二张变成今天能完成的动作，比如独自去熟悉附近的菜场，晚上记下做完时的感受。","cue":"最近有没有哪一刻，你发现自己跟以前有点不一样了？","refs":["biddy"],"version":"1.0","count":2,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2],"positions":[{"no":1,"label":"正在成为","prompt":"近来反复做出的选择，让我看见了自己怎样的变化？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"今日一步","prompt":"今天做哪件小事，能让这种变化更具体？","x":1.4,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":2.4,"height":1.55}},{"index":3,"id":"timeline","name":"时间之流","category":"日常","use":"一件事持续了一段时间，想看清它怎么走到了今天。","question":"这段合作过去一个月发生了什么，照旧推进可能走向哪里？","place":"从左向右摆 1、2、3。部分中文资料也把这版称为「圣三角」，另有三角形摆法。","synthesis":"先用已知事实校对 1 和 2，再把 3 写成「如果维持现状，可能……」。最后问哪一项条件一旦改变，就会让这条线转向。","cue":"先回想它是从什么时候开始的。第三张，我们只看照现在这样走会怎样。","refs":["threeLab","timeCN"],"version":"1.0","count":3,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3],"positions":[{"no":1,"label":"过去","prompt":"哪件已经发生的事仍然影响现在？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"现在","prompt":"这股影响今天如何表现出来？","x":1.42,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"后续趋势","prompt":"条件不变时，下一步可能延续什么？","x":2.84,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.84,"height":1.55}},{"index":4,"id":"three","name":"现状 · 阻力 · 建议","category":"日常","use":"知道自己卡在哪里，却想不出下一步能做什么。","question":"我怎样才能在这周完成第一版作品？","place":"从左到右依次摆 1、2、3。开场先说清希望推进的事情。","synthesis":"让 3 直接回答 2。若建议听起来放在哪里都合适，回到 1，把它改成有对象、有完成条件的行动。","cue":"先看事情本身，再看哪里卡住了。最后一张，我们一起找个做得到的起点。","refs":["biddy"],"version":"1.0","count":3,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3],"positions":[{"no":1,"label":"现状","prompt":"现在真正需要处理的是什么？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"阻力","prompt":"哪一处惯性或现实限制让进展慢下来？","x":1.42,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"建议","prompt":"针对这道阻力，可以先尝试哪个小动作？","x":2.84,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.84,"height":1.55}},{"index":5,"id":"mind","name":"想法 · 感受 · 行动","category":"自我","use":"嘴上说想做一件事，感受和实际行动却跟不上。","question":"我说想展示作品，为什么每次都停在发布前？","place":"本图将 1、2 放在左下、右下，3 置于上方。三个位置同等重要。","synthesis":"把前两张分别说成「我觉得应该……」和「我感到……」。用 3 检查行动更靠近哪一边，再尝试让两边都能接受的做法。","cue":"想法和感受可以有分歧。我们看看你上一次是怎么做的。","refs":["threeLab"],"version":"1.0","count":3,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3],"positions":[{"no":1,"label":"想法","prompt":"我认定了哪一条规则？","x":-0.85,"y":1.92,"rotation":0,"pool":"main"},{"no":2,"label":"感受","prompt":"想到这件事时，我最明显的感受是什么？","x":0.85,"y":1.92,"rotation":0,"pool":"main"},{"no":3,"label":"行动","prompt":"最近一次遇到它，我实际做了什么？","x":0,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3]],"readMode":"groups","canvas":{"left":-1.35,"top":-0.775,"width":2.7,"height":3.4699999999999998}},{"index":6,"id":"cause","name":"问题 · 根源 · 对策","category":"自我","use":"同一困惑反复出现，需要区分表面现象和可能的成因。","question":"每次组队都会拖到最后一天，哪里值得先改？","place":"本图横排三张。先确定反复出现的具体场景。","synthesis":"把 2 视为待核对的解释。找一次同样的前提下却没有发生 1 的反例，再用 3 设计能看出差别的小尝试。","cue":"我们先描述发生过的事。第二张提出一个可能的原因，你可以不同意。","refs":["biddy"],"version":"1.0","count":3,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3],"positions":[{"no":1,"label":"表面问题","prompt":"哪种情况已经重复发生？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"可能根源","prompt":"有什么习惯或前提值得查证？","x":1.42,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"可试对策","prompt":"怎样用一次小实验检验这个猜想？","x":2.84,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.84,"height":1.55}},{"index":7,"id":"diamond","name":"钻石牌阵","category":"日常","use":"想知道一件事当前受哪两种力量同时影响。","question":"为什么这次合作有进展，我却依旧不安心？","place":"本图用左 1、上 2、下 3、右 4。中间两张共同描述当下，内外之分为月见的细化。","synthesis":"先对照中间两张，分别写出一种推动和一种牵制。再连到 1 和 4，看哪一个现实条件最值得调整。","cue":"这次我们多留一个位置给现在。你自己的感受和周围的变化可以分开看。","refs":["diamondCN"],"version":"1.0","count":4,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4],"positions":[{"no":1,"label":"起点","prompt":"此前哪件事奠定了基础？","x":-1.55,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"此刻的自己","prompt":"我现在带着怎样的预期？","x":0,"y":-1.1,"rotation":0,"pool":"main"},{"no":3,"label":"此刻的环境","prompt":"哪些外在状况正在发生作用？","x":0,"y":1.1,"rotation":0,"pool":"main"},{"no":4,"label":"可能发展","prompt":"两股力量持续下去会怎样？","x":1.55,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1],[2,3],[4]],"readMode":"groups","canvas":{"left":-2.05,"top":-1.875,"width":4.1,"height":3.75}},{"index":8,"id":"relation3","name":"关系三张","category":"关系","use":"一段关系忽然变得疏远，想看清两个人平时怎样回应彼此。","question":"搬出宿舍以后，我和最好的朋友怎么就越聊越少了？","place":"1 放左侧，2 放右侧，中间留出一张牌的位置，最后把 3 放在两人之间。","synthesis":"给左右两张各找一句真实说过的话。再看中间一张，试着说清彼此的回应怎样影响了下一次联系。拿不准的地方，留到下次聊天时向对方确认。","cue":"先想起最近的一次对话，第三张牌会落在你们中间。","refs":["love"],"version":"1.0","count":3,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3],"positions":[{"no":1,"label":"我的角色","prompt":"上一次联系时，我主动表达了哪些需要？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"对方的表现","prompt":"从对方实际说过的话和做过的事里，我看到了什么？","x":2.8,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"互动模式","prompt":"把两边的回应连起来，哪种相处方式在反复出现？","x":1.4,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.8,"height":1.55}},{"index":9,"id":"relation5","name":"关系十字","category":"关系","use":"一段关系走到转折点，想弄清最初的默契如何影响今天的相处。","question":"我们快要异地了，以前那种相处方式还有哪些适合保留？","place":"先把 1 和 2 分放左右两侧，再从上到下放中央的 3、4、5。4 位于交点。","synthesis":"先读左右两张，再沿中轴回顾关系的变化。将第四张里最熟悉的互动放进第五张的情境，看看哪些约定需要重谈，选一件能和对方共同试行的小事。","cue":"先把你们放在两边，再一起回到这段关系开始的时候。","refs":["love"],"version":"1.0","count":5,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5],"positions":[{"no":1,"label":"我的角色","prompt":"面对这次变化，我习惯在关系中承担什么？","x":0,"y":2,"rotation":0,"pool":"main"},{"no":2,"label":"对方的参与","prompt":"对方明确表达过哪些期待或顾虑？","x":2.8,"y":2,"rotation":0,"pool":"main"},{"no":3,"label":"关系起点","prompt":"最初是哪一段共同经历把我们拉近了？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"当下互动","prompt":"现在遇到意见不合的事，我们平时怎样处理？","x":1.4,"y":2,"rotation":0,"pool":"main"},{"no":5,"label":"延续的方向","prompt":"如果继续沿用这种相处方式，接下来哪件事值得留意？","x":1.4,"y":4,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4,5]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.8,"height":5.550000000000001}},{"index":10,"id":"mirror","name":"灵感对应","category":"关系","use":"两人对关系的理解有落差，想把猜测变成可以沟通的问题。","question":"我们对这段关系有哪些认识需要当面确认？","place":"本图分两列三行，每行先左后右。左边是自己，右边只记录对方说过的话或待验证的猜想。","synthesis":"每对牌都留一栏「我还不知道」。把证据最少、影响最大的一格改成可以直接问对方的话，避免用牌面代替对方的回答。","cue":"你可以把没有答案的位置空着。我们最后只选一个值得好好谈的问题。","refs":["mirrorCN"],"version":"1.0","count":6,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6],"positions":[{"no":1,"label":"我眼中的对方","prompt":"我如何描述对方？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"对方眼中的我","prompt":"对方怎么描述过我？哪些是我猜的？","x":1.55,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"我理解的现状","prompt":"我认为我们处在什么阶段？","x":0,"y":1.93,"rotation":0,"pool":"main"},{"no":4,"label":"对方表达的现状","prompt":"对方曾怎样界定这段关系？","x":1.55,"y":1.93,"rotation":0,"pool":"main"},{"no":5,"label":"我的期待","prompt":"我愿意怎样继续？","x":0,"y":3.86,"rotation":0,"pool":"main"},{"no":6,"label":"有待确认的期待","prompt":"对方对下一步表达过什么？","x":1.55,"y":3.86,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4],[5,6]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":2.55,"height":5.41}},{"index":11,"id":"branches","name":"二择一 · 双路径","category":"决策","use":"已有两个具体选项，想对比各自的经历与代价。","question":"接下来两周，先打磨占卜师口型，还是先开放一轮完整试用？","place":"先写明 A、B 和共同期限。按 1 左中、2 右上、3 右下、4 最右上、5 最右下摆成两条分支。","synthesis":"从共同起点分别读 1→2→4、1→3→5。最后横向比较过程成本与可能收获，补上一条在现实中能查证的决策标准。","cue":"先把两条路说清楚。牌会分成两排，等会儿我们沿着每一排走到底。","refs":["choiceCN"],"version":"1.0","count":5,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5],"positions":[{"no":1,"label":"共同起点","prompt":"我现在要在什么约束下做选择？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"A 的过程","prompt":"选 A 首先要投入什么？","x":1.55,"y":-1.1,"rotation":0,"pool":"main"},{"no":3,"label":"B 的过程","prompt":"选 B 首先要投入什么？","x":1.55,"y":1.1,"rotation":0,"pool":"main"},{"no":4,"label":"A 的走向","prompt":"经过 2 之后，可能得到什么，又缺什么？","x":3.1,"y":-1.1,"rotation":0,"pool":"main"},{"no":5,"label":"B 的走向","prompt":"经过 3 之后，可能得到什么，又缺什么？","x":3.1,"y":1.1,"rotation":0,"pool":"main"}],"readGroups":[[1],[2,4],[3,5]],"readMode":"groups","canvas":{"left":-0.5,"top":-1.875,"width":4.1,"height":3.75}},{"index":12,"id":"compass","name":"选择罗盘","category":"决策","use":"两条路都值得尝试，想找出最影响自己取舍的那条标准。","question":"暑假留校做科研还是去公司实习，我该怎样衡量这两个机会？","place":"先说清 A 和 B 各指什么。中间一列从上到下放 1、2、3，4 在 2 左侧，5 在右侧。","synthesis":"沿中轴写下自己最看重的一项标准。用它分别衡量左右两条路径，再给每个选项补一个待核实的问题，例如向两边的负责人确认自己能独立完成什么。","cue":"请先给两条路各起一个名字，记住左边是 A，右边是 B。","refs":["compass"],"version":"1.0","count":5,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5],"positions":[{"no":1,"label":"动机","prompt":"这次选择里，真正吸引我投入时间的是什么？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"理想结果","prompt":"这段经历结束时，我最希望自己获得什么？","x":1.4,"y":2,"rotation":0,"pool":"main"},{"no":3,"label":"价值标准","prompt":"即使要多花一些时间，我也愿意守住哪条原则？","x":1.4,"y":4,"rotation":0,"pool":"main"},{"no":4,"label":"A 的走向","prompt":"如果选 A，接下来的生活可能发生什么变化？","x":0,"y":2,"rotation":0,"pool":"main"},{"no":5,"label":"B 的走向","prompt":"如果选 B，接下来的生活可能发生什么变化？","x":2.8,"y":2,"rotation":0,"pool":"main"}],"readGroups":[[1,2,3],[4,5]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.8,"height":5.550000000000001}},{"index":13,"id":"career","name":"职业路径","category":"事业","use":"已经有心仪的岗位，想把职业目标拆成一段可以实践的路径。","question":"我想做自然语言处理算法实习生，这学期该把力气花在哪里？","place":"从上到下先放 1、2、3，再把 4 放在 3 的左边，5 放在 3 的右边。","synthesis":"用前两张把目标落实到一项工作任务，再看底排的自身优势能否支撑它。挑一个能练习薄弱技能的小项目，试着约一位有经验的人两周后帮你看看成果。","cue":"想象你已经坐在工位上，今天最想接手什么任务？","refs":["career"],"version":"1.0","count":5,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5],"positions":[{"no":1,"label":"理想岗位","prompt":"理想的工作日里，我希望自己主要在解决什么问题？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"实现路径","prompt":"哪段经历最能帮我接近这样的工作？","x":1.4,"y":2,"rotation":0,"pool":"main"},{"no":3,"label":"已有优势","prompt":"我做过的哪件事可以说明自己有相关能力？","x":1.4,"y":4,"rotation":0,"pool":"main"},{"no":4,"label":"外部支持","prompt":"谁能给我的下一次尝试提供具体反馈？","x":0,"y":4,"rotation":0,"pool":"main"},{"no":5,"label":"待补盲点","prompt":"岗位要求里，我可能低估了哪项基本功？","x":2.8,"y":4,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4,5]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.8,"height":5.550000000000001}},{"index":14,"id":"job","name":"求职诊断","category":"事业","use":"投过一批简历却很少收到回应，想找出下一轮最值得调整的环节。","question":"实习投了二十多份才约到一次面试，我该从哪里开始改？","place":"原图 1 横放，2 竖放叠在 1 上。本图采用分行布局，中排 1、2，上排 3、4，下排 5、6。","synthesis":"用最近的投递记录核对中排提示的难点。上排两张可以帮你挑出一个展示能力的案例，再结合下排选一处调整。下一批投递时记下回复情况，方便复盘。","cue":"回想最近投出的那份简历，我们从你选它的原因看起。","refs":["job"],"version":"1.0","count":6,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6],"positions":[{"no":1,"label":"求职心态","prompt":"我带着怎样的期待去挑选投递的岗位？","x":0,"y":2,"rotation":0,"pool":"main"},{"no":2,"label":"主要阻碍","prompt":"根据最近几次投递的反馈，最可能卡在哪个环节？","x":1.4,"y":2,"rotation":0,"pool":"main"},{"no":3,"label":"可用技能","prompt":"用人方需要的哪项技能，我已经实际用过？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"独特经验","prompt":"哪段亲身经历能让面试官记住我解决问题的方式？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":5,"label":"内在需求","prompt":"我对工作的什么期待还没有体现在投递选择里？","x":0,"y":4,"rotation":0,"pool":"main"},{"no":6,"label":"下轮行动","prompt":"下一轮投递前，哪项调整值得先试一次？","x":1.4,"y":4,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4],[5,6]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":2.4,"height":5.550000000000001}},{"index":15,"id":"horse","name":"马蹄铁","category":"综合","use":"既要看时间变化，也想分清自己的态度、外部影响与阻力。","question":"我们的小组最近进度变慢，什么因素最值得先处理？","place":"采用 Barbara Moore 的七个位置含义。本图从左上沿 U 形落到右上，4 处于最低点。","synthesis":"前三张建立时间线，中三张解释为什么可能如此发展。最后看 7，反问如果能调整 4 或 6，原来的走向还会成立吗？","cue":"我们先把事情放回时间里。读到最下面时，再看看你在其中的位置。","refs":["horseRef"],"version":"1.0","count":7,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6,7],"positions":[{"no":1,"label":"过去影响","prompt":"哪段经历改变了局面？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"当前状况","prompt":"眼下最明显的事实是什么？","x":0.38,"y":1.94,"rotation":0,"pool":"main"},{"no":3,"label":"近期变化","prompt":"接下来哪一变化值得观察？","x":1.75,"y":3.12,"rotation":0,"pool":"main"},{"no":4,"label":"我的立场","prompt":"我怎样看待这件事？","x":3.17,"y":3.7,"rotation":0,"pool":"main"},{"no":5,"label":"其他影响","prompt":"还有谁或什么条件在起作用？","x":4.59,"y":3.12,"rotation":0,"pool":"main"},{"no":6,"label":"障碍","prompt":"什么会直接妨碍推进？","x":5.96,"y":1.94,"rotation":0,"pool":"main"},{"no":7,"label":"条件性结果","prompt":"条件不变，最可能延续什么？","x":6.34,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2,3],[4,5,6],[7]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":7.34,"height":5.250000000000001}},{"index":16,"id":"celtic","name":"凯尔特十字 · 现代","category":"综合","use":"一个复杂问题同时牵涉目标、旧经验、人际和外部处境。","question":"我想换研究方向，哪些内在和现实因素需要一起看？","place":"Joan Bunning 版。1 居中，2 横跨，3 下、4 左、5 上、6 右，右列 7 到 10 从下向上。","synthesis":"1 与 2 定核心，3 与 5 看深层动因和目标的落差，4 与 6 看变化，7 与 8 分内外。9 也可作提醒。将 10 与 5、6 核对，再回答原问题。","cue":"先看中央叠在一起的两张。读完整个十字，我们再看右边这四张。","refs":["bunning","crossKeys","pairs"],"version":"1.0","count":10,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6,7,8,9,10],"positions":[{"no":1,"label":"核心处境","prompt":"什么最能代表当前局面？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"交叉影响","prompt":"哪一力量阻碍、改变或强化它？","x":0,"y":0,"rotation":90,"pool":"main"},{"no":3,"label":"深层根因","prompt":"我尚未察觉的前提可能是什么？","x":0,"y":2.1,"rotation":0,"pool":"main"},{"no":4,"label":"渐退的过去","prompt":"什么经验正在失去影响？","x":-1.78,"y":0,"rotation":0,"pool":"main"},{"no":5,"label":"意识目标","prompt":"我清楚说得出的愿望是什么？","x":0,"y":-2.1,"rotation":0,"pool":"main"},{"no":6,"label":"近期动向","prompt":"什么已经开始浮现？","x":1.78,"y":0,"rotation":0,"pool":"main"},{"no":7,"label":"自身立场","prompt":"自己在这件事上采取了什么态度？","x":3.84,"y":2.97,"rotation":0,"pool":"main"},{"no":8,"label":"外在环境","prompt":"周围的人与现实条件怎样回应？","x":3.84,"y":0.99,"rotation":0,"pool":"main"},{"no":9,"label":"希望与担心","prompt":"我盼望发生什么，又怕失去什么？","x":3.84,"y":-0.99,"rotation":0,"pool":"main"},{"no":10,"label":"综合走向","prompt":"把前面的条件放在一起，可能导向什么？","x":3.84,"y":-2.97,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,5],[4,6],[7,8],[9,10]],"readMode":"groups","canvas":{"left":-2.2800000000000002,"top":-3.745,"width":6.62,"height":7.49}},{"index":17,"id":"waite","name":"凯尔特十字 · 韦特","category":"综合","use":"想按韦特书中的顺序，围绕明确的人或事项做一次细读。","question":"我希望推进的合作，当前最关键的阻碍在哪里？","place":"先明置指示牌 S，余牌洗切三次。1 覆盖 S、2 横跨、3 上、4 下。图示 S 朝左，5 右、6 左。","synthesis":"先选象征人物或事项的牌，正面朝上，不参与余牌抽取。5 在其背后、6 在其面前。若朝右便左右互换，朝向不清先约定。右列 7 至 10 自下向上，用 10 统合全局。","cue":"先给问题选一张代表牌。它会留在中央，接下来发的十张牌围绕它展开。","refs":["waiteText"],"version":"1.0","count":10,"extraCount":1,"deck":"setAsideFirst","orientation":"chooseBeforeShuffle","allowClarifier":false,"significator":{"visible":true,"excludeFromDraw":true,"defaultFacing":"left","mirrorPositionNumbers":[5,6],"under":1},"shuffleAndCutRounds":3,"drawOrder":[1,2,3,4,5,6,7,8,9,10],"positions":[{"no":1,"label":"整体氛围","prompt":"哪股力量笼罩着这件事？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"横越的障碍","prompt":"什么挡在这件事前面？","x":0,"y":0,"rotation":90,"pool":"main"},{"no":3,"label":"理想或可达上限","prompt":"想达成的最好情形是什么？","x":0,"y":-2.1,"rotation":0,"pool":"main"},{"no":4,"label":"已成基础","prompt":"什么条件已经落实？","x":0,"y":2.1,"rotation":0,"pool":"main"},{"no":5,"label":"身后影响","prompt":"哪一影响刚刚过去或正在退去？","x":1.78,"y":0,"rotation":0,"pool":"main"},{"no":6,"label":"面前影响","prompt":"哪一影响就要起作用？","x":-1.78,"y":0,"rotation":0,"pool":"main"},{"no":7,"label":"自身立场","prompt":"自己在这件事上采取了什么态度？","x":3.84,"y":2.97,"rotation":0,"pool":"main"},{"no":8,"label":"外在环境","prompt":"周围的人与现实条件怎样回应？","x":3.84,"y":0.99,"rotation":0,"pool":"main"},{"no":9,"label":"希望与担心","prompt":"我盼望发生什么，又怕失去什么？","x":3.84,"y":-0.99,"rotation":0,"pool":"main"},{"no":10,"label":"综合走向","prompt":"把前面的条件放在一起，可能导向什么？","x":3.84,"y":-2.97,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4],[5,6],[7,8,9],[10]],"readMode":"groups","canvas":{"left":-2.2800000000000002,"top":-3.745,"width":6.62,"height":7.49}},{"index":18,"id":"season","name":"四季牌阵","category":"周期","use":"准备跨入新的季度，希望从四个生活面向找出一个共同主题。","question":"未来三个月，我需要把精力放在哪里？","place":"五叠分别洗牌，各抽一张。图中 1 上、2 右、3 下、4 左、5 中，方位为月见约定。","synthesis":"按照四组花色分别说一个现实例子，最后用 5 提炼季度关键词。分至日可作为开启仪式的时间提示，月见也允许随时练习。","cue":"这次把牌分成五叠。我们从每一叠各抽一张，最后再看它们的共同主题。","refs":["seasonCN"],"version":"1.0","count":5,"extraCount":0,"deck":"fivePools","orientation":"chooseBeforeShuffle","allowClarifier":false,"drawOrder":[1,2,3,4,5],"positions":[{"no":1,"label":"权杖 · 行动","prompt":"哪件事值得投入热情？","x":0,"y":-1.93,"rotation":0,"pool":"wands"},{"no":2,"label":"圣杯 · 感受","prompt":"哪段联系需要照料？","x":1.48,"y":0,"rotation":0,"pool":"cups"},{"no":3,"label":"宝剑 · 判断","prompt":"哪个分歧或想法需要澄清？","x":0,"y":1.93,"rotation":0,"pool":"swords"},{"no":4,"label":"星币 · 资源","prompt":"时间和物质条件能支持什么？","x":-1.48,"y":0,"rotation":0,"pool":"pentacles"},{"no":5,"label":"大阿卡纳 · 总题","prompt":"哪一个主题能串起四个面向？","x":0,"y":0,"rotation":0,"pool":"major"}],"readGroups":[[1,2,3,4],[5]],"readMode":"groups","canvas":{"left":-1.98,"top":-2.705,"width":3.96,"height":5.41}},{"index":19,"id":"monthly","name":"月度计划","category":"周期","use":"月初有好几个计划，想先从上个月的实际效果里找方向。","question":"上个月计划排得很满却没做完多少，这个月该怎样调节节奏？","place":"从左到右横排 1 至 4。前三张回顾上月，最后一张转向本月。","synthesis":"翻开上个月的日历，为前两张各找一个例子。把第三张提炼成一条安排时间的原则，结合第四张确定本月重点，并在第一周划出一个具体时段。","cue":"把上个月的日历翻出来吧，先想想哪天过得特别顺。","refs":["biddy"],"version":"1.0","count":4,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4],"positions":[{"no":1,"label":"奏效的做法","prompt":"上个月哪项安排确实帮我推进了一件事？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"失效的做法","prompt":"有哪项安排花了不少力气，收获却很有限？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"上月经验","prompt":"从两种不同的体验里，我学到了什么？","x":2.8,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"本月主题","prompt":"这个月最值得留出时间的事情是什么？","x":4.2,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":5.2,"height":1.55}},{"index":20,"id":"newmoon","name":"新月 · 启动","category":"周期","use":"准备开始一个小计划，想理清自己愿意投入什么。","question":"这个月我想养成写作习惯，怎样才容易起步？","place":"两行各三张，先上后下、每行从左向右。","synthesis":"上排检查起点，下排落实愿望。选一个小到明天能开始的行动，约定在下一次回看时检查是否真的做过。","cue":"先看看有什么已经结束，给新计划留出位置。你只需挑一件想开始的事。","refs":["biddy"],"version":"1.0","count":6,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6],"positions":[{"no":1,"label":"已放下","prompt":"我腾出了什么空间？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"当前状态","prompt":"我带着什么条件开始？","x":1.48,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"新苗头","prompt":"哪个新念头反复冒出来？","x":2.96,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"培育方向","prompt":"我想持续培养什么？","x":0,"y":1.95,"rotation":0,"pool":"main"},{"no":5,"label":"具体实践","prompt":"怎样使计划迈出第一步？","x":1.48,"y":1.95,"rotation":0,"pool":"main"},{"no":6,"label":"可用资源","prompt":"还有什么支持能降低起步难度？","x":2.96,"y":1.95,"rotation":0,"pool":"main"}],"readGroups":[[1,2,3],[4,5,6]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.96,"height":3.5}},{"index":21,"id":"fullmoon","name":"满月 · 回顾","category":"周期","use":"计划推进了一段时间，想确认成果并调整不合适的承诺。","question":"从这次计划开始到现在，我想保留和放下什么？","place":"两行各三张，每行从左向右。若做过新月记录，可先读当时写下的行动。","synthesis":"用上排和原先计划作对照，下排只决定一个要停止或缩小的动作。没有做过新月牌阵，也可以直接根据实际经历回看。","cue":"先承认已经做成的部分。再看看有没有一件事，你现在可以放心地停下来。","refs":["biddy"],"version":"1.0","count":6,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6],"positions":[{"no":1,"label":"已有成果","prompt":"哪些事情确实发生了？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"此刻位置","prompt":"我离最初的目标还有多远？","x":1.48,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"新认识","prompt":"什么变得清楚了？","x":2.96,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"不再适合","prompt":"哪项投入已经没有必要？","x":0,"y":1.95,"rotation":0,"pool":"main"},{"no":5,"label":"放下方式","prompt":"我可以怎样停下或交接？","x":1.48,"y":1.95,"rotation":0,"pool":"main"},{"no":6,"label":"支持条件","prompt":"谁或什么能帮助我收尾？","x":2.96,"y":1.95,"rotation":0,"pool":"main"}],"readGroups":[[1,2,3],[4,5,6]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":3.96,"height":3.5}},{"index":22,"id":"houses","name":"黄道十二宫","category":"综合","use":"想同时审视不同生活领域，找出哪些领域相互牵动。","question":"这段时间，生活中哪些领域最需要重新平衡？","place":"本图从九点钟方向逆时针放 12 张，每张对应一个生活领域。中央留空。","synthesis":"先逐宫读，再把反复出现的花色、数字或主题连起来。试比较 1 与 7 的自我和合作，4 与 10 的家庭和事业，最终挑两个有关联的领域。","cue":"这一圈看的是十二个生活领域。你最先想停下来看哪一个？","refs":["housesRef","definition"],"version":"1.0","count":12,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6,7,8,9,10,11,12],"positions":[{"no":1,"label":"一宫 · 自我","prompt":"如何看待和呈现自己？","x":-3.92,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"二宫 · 资源","prompt":"哪些个人资源最被看重？","x":-3.395,"y":1.96,"rotation":0,"pool":"main"},{"no":3,"label":"三宫 · 沟通","prompt":"日常学习和交流怎样进行？","x":-1.96,"y":3.395,"rotation":0,"pool":"main"},{"no":4,"label":"四宫 · 家庭","prompt":"什么使我感到有归属？","x":0,"y":3.92,"rotation":0,"pool":"main"},{"no":5,"label":"五宫 · 创作","prompt":"什么创造性活动带来乐趣？","x":1.96,"y":3.395,"rotation":0,"pool":"main"},{"no":6,"label":"六宫 · 日常","prompt":"哪些习惯支撑日常责任？","x":3.395,"y":1.96,"rotation":0,"pool":"main"},{"no":7,"label":"七宫 · 伙伴","prompt":"如何与合作者或伴侣相处？","x":3.92,"y":0,"rotation":0,"pool":"main"},{"no":8,"label":"八宫 · 共享","prompt":"哪些承诺需要协商分担？","x":3.395,"y":-1.96,"rotation":0,"pool":"main"},{"no":9,"label":"九宫 · 视野","prompt":"什么学习或经历拓宽了视野？","x":1.96,"y":-3.395,"rotation":0,"pool":"main"},{"no":10,"label":"十宫 · 事业","prompt":"想以什么工作被人认识？","x":0,"y":-3.92,"rotation":0,"pool":"main"},{"no":11,"label":"十一宫 · 社群","prompt":"哪些群体与愿望相连？","x":-1.96,"y":-3.395,"rotation":0,"pool":"main"},{"no":12,"label":"十二宫 · 内在","prompt":"哪些隐而未说的感受值得察觉？","x":-3.395,"y":-1.96,"rotation":0,"pool":"main"}],"readGroups":[[1,2,3],[4,5,6],[7,8,9],[10,11,12]],"readMode":"groups","canvas":{"left":-4.42,"top":-4.695,"width":8.84,"height":9.39}},{"index":23,"id":"yearplan","name":"年度主题","category":"周期","use":"临近生日或新年，想回顾过去一年的得失，重新安排下一年的重心。","question":"明年就要毕业了，这一年里什么最值得我投入时间？","place":"三行居中，各行从左往右。上排 1 至 5，中排 6 至 9，下排 10 至 12，按主题看。","synthesis":"从上一年的经验出发，辨认新愿望的助力与阻力。逐一查看中排的四个生活领域，找出需要协调的地方。最后用底排选定一项年度重点，约好第一次复盘的日期。","cue":"这十二张牌各有一个主题，我们从去年的一段经历开始。","refs":["biddy"],"version":"1.0","count":12,"extraCount":0,"deck":"full","orientation":"chooseBeforeShuffle","allowClarifier":true,"drawOrder":[1,2,3,4,5,6,7,8,9,10,11,12],"positions":[{"no":1,"label":"年度回望","prompt":"回想过去一年，哪段经历最能代表这一年？","x":0,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"所得经验","prompt":"这段经历让我学会了什么？","x":1.4,"y":0,"rotation":0,"pool":"main"},{"no":3,"label":"未来愿望","prompt":"接下来十二个月，我最想完成哪件事？","x":2.8,"y":0,"rotation":0,"pool":"main"},{"no":4,"label":"可用助力","prompt":"身边已经有哪些条件能支持这个愿望？","x":4.2,"y":0,"rotation":0,"pool":"main"},{"no":5,"label":"潜在阻力","prompt":"为它投入时，我最容易被什么打断？","x":5.6,"y":0,"rotation":0,"pool":"main"},{"no":6,"label":"关系与情绪","prompt":"这一年里，我希望给哪段重要关系多留一点时间？","x":0.7,"y":2,"rotation":0,"pool":"main"},{"no":7,"label":"工作与资源","prompt":"在工作和个人开支上，哪项安排需要重新考虑？","x":2.1,"y":2,"rotation":0,"pool":"main"},{"no":8,"label":"身心照顾","prompt":"忙起来时，怎样的作息能帮我保持精力？","x":3.5,"y":2,"rotation":0,"pool":"main"},{"no":9,"label":"内在满足","prompt":"哪件事即使没有人看见，也会让我觉得生活充实？","x":4.9,"y":2,"rotation":0,"pool":"main"},{"no":10,"label":"年度焦点","prompt":"综合前面的生活领域，哪一项最值得优先照顾？","x":1.4,"y":4,"rotation":0,"pool":"main"},{"no":11,"label":"成长课题","prompt":"要给最重要的事留出时间，我还需要练习什么？","x":2.8,"y":4,"rotation":0,"pool":"main"},{"no":12,"label":"整体方向","prompt":"如果持续这样投入，明年回头时我希望看到什么变化？","x":4.2,"y":4,"rotation":0,"pool":"main"}],"readGroups":[[1,2],[3,4,5],[6,7,8,9],[10,11,12]],"readMode":"groups","canvas":{"left":-0.5,"top":-0.775,"width":6.6,"height":5.550000000000001}},{"index":24,"id":"wheel","name":"年轮十三张","category":"周期","use":"想按月回顾或规划一年，并为十二个月找到一条主线。","question":"未来十二个月，我可以用什么主题串联每月计划？","place":"1 月放九点钟位置，按顺时针排到 12 月，最后放中心 13。本版统一按正位解读。","synthesis":"先读 13，再从占卜当月顺时针读满十二个月。若从 9 月开始，就读 9 至 12 再接次年 1 至 8。月份编号始终对应自然月。","cue":"最后放下的那张先读。我们让它留在中心，再从这个月开始走一圈。","refs":["wheelRef"],"version":"1.0","count":13,"extraCount":0,"deck":"full","orientation":"interpretUpright","allowClarifier":false,"firstMonth":"readingMonth","firstRead":13,"monthNumbers":"calendar","drawOrder":[1,2,3,4,5,6,7,8,9,10,11,12,13],"positions":[{"no":1,"label":"1 月","prompt":"哪个计划最能体现年度主题？","x":-3.92,"y":0,"rotation":0,"pool":"main"},{"no":2,"label":"2 月","prompt":"本月的节奏与年度主题合拍吗？","x":-3.395,"y":-1.96,"rotation":0,"pool":"main"},{"no":3,"label":"3 月","prompt":"哪项投入值得继续？","x":-1.96,"y":-3.395,"rotation":0,"pool":"main"},{"no":4,"label":"4 月","prompt":"这张牌提示了什么新机会？","x":0,"y":-3.92,"rotation":0,"pool":"main"},{"no":5,"label":"5 月","prompt":"什么关系会影响本月的计划？","x":1.96,"y":-3.395,"rotation":0,"pool":"main"},{"no":6,"label":"6 月","prompt":"哪份承诺需要重新权衡？","x":3.395,"y":-1.96,"rotation":0,"pool":"main"},{"no":7,"label":"7 月","prompt":"有什么值得我亲自尝试？","x":3.92,"y":0,"rotation":0,"pool":"main"},{"no":8,"label":"8 月","prompt":"哪项资源可能派上用场？","x":3.395,"y":1.96,"rotation":0,"pool":"main"},{"no":9,"label":"9 月","prompt":"什么变化需要留意？","x":1.96,"y":3.395,"rotation":0,"pool":"main"},{"no":10,"label":"10 月","prompt":"哪个选择最贴合年度主题？","x":0,"y":3.92,"rotation":0,"pool":"main"},{"no":11,"label":"11 月","prompt":"哪件未竟之事值得回头看看？","x":-1.96,"y":3.395,"rotation":0,"pool":"main"},{"no":12,"label":"12 月","prompt":"本月的哪段经验值得记下？","x":-3.395,"y":1.96,"rotation":0,"pool":"main"},{"no":13,"label":"年度主题","prompt":"用什么关键词贯穿未来十二个月？","x":0,"y":0,"rotation":0,"pool":"main"}],"readGroups":[[13],[1],[2],[3],[4],[5],[6],[7],[8],[9],[10],[11],[12]],"readMode":"centerThenRotateMonths","canvas":{"left":-4.42,"top":-4.695,"width":8.84,"height":9.39}}]'),Ha=JSON.parse('[{"id":0,"name":"愚者","english":"The Fool","note":"白犬在崖边示警，旅人仍把白蔷薇举向晨光。","keywords":["启程","天真"],"suit":"大阿卡纳","up":"如果允许自己当一次新手，今天想试哪件小事？","down":"出发前停半分钟，看看有没有漏掉关键的准备。","feature":"日轮与衣襟"},{"id":1,"name":"魔术师","english":"The Magician","note":"杖尖指向天空，指尖下的种子已破土。","keywords":["意志","实践"],"suit":"大阿卡纳","up":"把手边能用的三样东西写下来，挑一样开工。","down":"你还在等哪件工具？试试用现有条件做个初稿。","feature":"魔杖与四元素"},{"id":2,"name":"女祭司","english":"The High Priestess","note":"纱帘轻掀一角，露出双柱后的月海。","keywords":["直觉","隐秘"],"suit":"大阿卡纳","up":"让四周安静一会儿，你心里最轻的声音在说什么？","down":"暂时放下别人的解释，写下你亲眼看到的细节。","feature":"月冠与月牙"},{"id":3,"name":"皇后","english":"The Empress","note":"一手捧着开裂的石榴，一手抚过成熟的麦穗。","keywords":["丰饶","滋养"],"suit":"大阿卡纳","up":"给正在慢慢长大的事留一点时间，今天能怎样照料它？","down":"照顾完别人的需要，给自己留一段不被打扰的时间。","feature":"星冠与麦穗"},{"id":4,"name":"皇帝","english":"The Emperor","note":"王座稳如群山，水渠穿过峡谷，把水引向城邦。","keywords":["秩序","守护"],"suit":"大阿卡纳","up":"给最混乱的一件事定个简单的规则，明天试用。","down":"哪条原本保护你的规矩，如今反而让你寸步难行？","feature":"王冠与权杖"},{"id":5,"name":"教皇","english":"The Hierophant","note":"两把钥匙交叠在师徒之间，等待下一双手。","keywords":["传统","传承"],"suit":"大阿卡纳","up":"找一位你信任的前辈，问问对方当初是怎样学会的。","down":"一句常听到的「应该」，还符合你现在的生活吗？","feature":"三重冠与双钥匙"},{"id":6,"name":"恋人","english":"The Lovers","note":"橙树在头顶合拢，交握的手下方是岔路。","keywords":["相爱","抉择"],"suit":"大阿卡纳","up":"想想你最看重的两件事，这次选择能守住哪一件？","down":"如果不用顾虑谁会失望，你还会做同样的决定吗？","feature":"羽翼与果枝"},{"id":7,"name":"战车","english":"The Chariot","note":"御者收紧缰绳，黑白双狮并肩疾驰。","keywords":["意志","驾驭"],"suit":"大阿卡纳","up":"先选定今天要抵达的地方，再把精力集中到第一步。","down":"停下来看看，你正赶往的终点是谁替你选的？","feature":"翼日与车轮"},{"id":8,"name":"力量","english":"Strength","note":"她俯身轻托狮子的下颌，狮子安心闭上了眼睛。","keywords":["温柔","勇气"],"suit":"大阿卡纳","up":"下次想立刻反驳时，先用平静的声音说出你的感受。","down":"最近哪一次，你把独自硬撑当成了必须做到的事？","feature":"无穷符与花冠"},{"id":9,"name":"隐士","english":"The Hermit","note":"六芒星灯照亮了脚下的雪，远山留在夜里。","keywords":["独处","探寻"],"suit":"大阿卡纳","up":"留十分钟独处，带着一个问题去散步，回来再写答案。","down":"如果一个人想了很久还在原地，你愿意找谁聊聊？","feature":"灯芯与手杖"},{"id":10,"name":"命运之轮","english":"Wheel of Fortune","note":"一侧秋叶飘落，另一侧的花沿着轮缘盛开。","keywords":["流转","时机"],"suit":"大阿卡纳","up":"回想上次遇到相似的变化，什么帮你稳住了脚步？","down":"圈出计划里你无法掌控的部分，给它留个备选方案。","feature":"轮心与辐条"},{"id":11,"name":"正义","english":"Justice","note":"目光平静，剑刃笔直，秤盘停在同一高度。","keywords":["公正","权衡"],"suit":"大阿卡纳","up":"把双方各自承担的责任列在纸上，有哪一项需要重谈？","down":"换个位置想一遍，你会用同一把尺子衡量自己吗？","feature":"天平与宝剑"},{"id":12,"name":"倒吊人","english":"The Hanged Man","note":"人倒悬在树下，湖面却把他的脸映正了。","keywords":["暂停","转念"],"suit":"大阿卡纳","up":"把问题倒过来问，暂时不行动会让你看清什么？","down":"给等待定个期限，到那一天你打算根据什么决定去留？","feature":"足踝与光环"},{"id":13,"name":"死神","english":"Death","note":"落叶埋住旧王冠，白马前方的雪滴花破雪而出。","keywords":["终结","新生"],"suit":"大阿卡纳","up":"认真和一个已经结束的阶段道别，你想留下什么纪念？","down":"有件事早已走到尾声，你舍不得放下的究竟是什么？","feature":"白蔷薇与残阳"},{"id":14,"name":"节制","english":"Temperance","note":"一足在岸，一足入水，两只杯间的细流从未中断。","keywords":["调和","分寸"],"suit":"大阿卡纳","up":"从两种做法里各取一点，试出你能长久维持的节奏。","down":"回看这周的日程，你最想把哪一小时还给自己？","feature":"金杯与流水"},{"id":15,"name":"恶魔","english":"The Devil","note":"金链仍牵着两人，她却已看见掌心打开的锁扣。","keywords":["欲望","依附"],"suit":"大阿卡纳","up":"观察一个反复出现的冲动，它在替你满足什么需要？","down":"为想摆脱的旧习惯设一道小门槛，从今晚开始。","feature":"锁链与火焰"},{"id":16,"name":"高塔","english":"The Tower","note":"闪电掀飞塔冠，坠落的两人仍向彼此伸手。","keywords":["骤变","揭示"],"suit":"大阿卡纳","up":"如果原来的设想站不住了，哪些事实依然可靠？","down":"哪处小裂缝你一直绕着走？找个合适的时机谈谈。","feature":"闪电与塔冠"},{"id":17,"name":"星星","english":"The Star","note":"一壶水荡开涟漪，另一壶水浇向岸边白花。","keywords":["希望","修复"],"suit":"大阿卡纳","up":"回想一件让你重新有了盼头的小事，今天再做一次。","down":"翻翻过去的记录，找一处自己当时没察觉的进步。","feature":"晨星与水流"},{"id":18,"name":"月亮","english":"The Moon","note":"犬与狼一同仰望，水中月影接上了通往双塔的路。","keywords":["迷惘","直觉"],"suit":"大阿卡纳","up":"把亲眼看到的和心里猜测的分开写，哪处还需要求证？","down":"雾散了一点，眼下你终于能确定的那件事是什么？","feature":"月轮与涟漪"},{"id":19,"name":"太阳","english":"The Sun","note":"红绸越过向日葵，白马上的骑手仰起了脸。","keywords":["喜悦","活力"],"suit":"大阿卡纳","up":"挑一件纯粹让你快乐的事，给它留出一个下午。","down":"即使今天过得很普通，也有哪一刻值得好好记住？","feature":"太阳与向日葵"},{"id":20,"name":"审判","english":"Judgement","note":"号角声沿着金色波纹传开，众人从石框里起身。","keywords":["觉醒","回应"],"suit":"大阿卡纳","up":"回看过去的一次选择，今天的你会给出什么新回答？","down":"把心里那句苛责改写成一条下次能做到的建议。","feature":"金号与光环"},{"id":21,"name":"世界","english":"The World","note":"舞者足尖轻点大地，桂冠上又开出愚者的白蔷薇。","keywords":["圆满","循环"],"suit":"大阿卡纳","up":"为刚刚完成的一段路做个收尾，想向谁分享这份喜悦？","down":"列出一直没收尾的事，看看哪件只差最后一个动作。","feature":"花冠与桂环"},{"id":22,"name":"权杖一","english":"Ace of Wands","note":"掌心握住一截新枝，嫩叶沿金色螺旋飞起。","keywords":["灵感","萌发"],"suit":"权杖","up":"抓住刚冒出来的灵感，花十五分钟把它做成小样。","down":"那个迟迟未动手的念头，是缺时间，还是已经没了兴趣？","feature":"日轮与新芽"},{"id":23,"name":"权杖二","english":"Two of Wands","note":"掌上的地球与脚下的海湾，隔着一道城墙。","keywords":["眼界","筹划"],"suit":"权杖","up":"向往的两条路各走一步，先查查它们的起点在哪里。","down":"为了把所有可能都留住，你推迟了哪个具体决定？","feature":"地球与双杖"},{"id":24,"name":"权杖三","english":"Three of Wands","note":"三艘船驶向地平线，岸上的红披肩迎风展开。","keywords":["远见","拓展"],"suit":"权杖","up":"把现有成果带到熟悉的圈子外，听听新朋友的看法。","down":"如果进展比预想慢，哪个环节最值得先去问一问？","feature":"港湾与逆光"},{"id":25,"name":"权杖四","english":"Four of Wands","note":"四根权杖撑起花门，归来的人在门下起舞。","keywords":["归属","欢庆"],"suit":"权杖","up":"叫上陪你走到这里的人，一起庆祝刚完成的小目标。","down":"怎样的相聚才让你自在？这次试着按自己的方式安排。","feature":"花环与四杖"},{"id":26,"name":"权杖五","english":"Five of Wands","note":"五人举杖并跑，彼此追赶，也彼此催促。","keywords":["竞争","磨合"],"suit":"权杖","up":"把眼前的分歧说具体，哪两种想法值得放在一起试试？","down":"有场争论已经耗掉太多精力，你想在哪一句停下来？","feature":"杖尖与太阳"},{"id":27,"name":"权杖六","english":"Six of Wands","note":"桂冠系上杖头，人群举杖回应白马上的骑手。","keywords":["胜利","认可"],"suit":"权杖","up":"大方说出一件自己做得好的事，也记得感谢帮忙的人。","down":"即使没人鼓掌，你仍然愿意为哪一份努力感到骄傲？","feature":"桂冠与马饰"},{"id":28,"name":"权杖七","english":"Seven of Wands","note":"六根杖从下方逼近，她横杖站稳了高地。","keywords":["坚守","挑战"],"suit":"权杖","up":"明确说出你想守住的底线，练习用一句话表达它。","down":"每个质疑都要回应吗？挑出真正值得解释的那一个。","feature":"迎风披巾与杖头"},{"id":29,"name":"权杖八","english":"Eight of Wands","note":"八杖掠过长空，信使握着信，抬头望向飞燕。","keywords":["速度","消息"],"suit":"权杖","up":"趁消息还新鲜，给正在等你回复的人一个明确答复。","down":"按下发送键前重读一遍，时间和地点都说清楚了吗？","feature":"飞杖与信封封蜡"},{"id":30,"name":"权杖九","english":"Nine of Wands","note":"额头还缠着绷带，守卫已经握紧木杖回望。","keywords":["警觉","韧性"],"suit":"权杖","up":"走到这里已经不容易，最后一段路需要带上什么支持？","down":"哪些防备来自上一次受伤，今天还需要全部保留吗？","feature":"额带与杖身"},{"id":31,"name":"权杖十","english":"Ten of Wands","note":"家门已亮灯，十根杖却压得他抬不起头。","keywords":["责任","重担"],"suit":"权杖","up":"把肩上的事逐项摊开，哪一件可以交给别人一起做？","down":"试着退回一项本不属于你的责任，想好怎样开口。","feature":"杖束与束带"},{"id":32,"name":"权杖侍从","english":"Page of Wands","note":"沙丘间冒出一点新绿，侍从仰头端详杖尖。","keywords":["好奇","探索"],"suit":"权杖","up":"顺着好奇心找个陌生领域，今天先问一个入门问题。","down":"新点子越攒越多，挑一个值得多花半小时的留下。","feature":"羽帽与衣襟"},{"id":33,"name":"权杖骑士","english":"Knight of Wands","note":"马蹄刚离地，骑士的权杖已指向远方。","keywords":["热情","冒进"],"suit":"权杖","up":"趁热情还在，为一直想去的地方定下第一次探访。","down":"现在就出发会打乱谁的安排？先和对方对一下时间。","feature":"头盔与马具"},{"id":34,"name":"权杖王后","english":"Queen of Wands","note":"王后手边的向日葵与脚下的黑猫都朝向你。","keywords":["自信","魅力"],"suit":"权杖","up":"带头邀大家试一次你喜欢的活动，看看谁也感兴趣。","down":"什么时候你会忍不住和别人比较？把注意力放回自己的进度。","feature":"王冠与向日葵"},{"id":35,"name":"权杖国王","english":"King of Wands","note":"火蜥蜴伏在靴边，国王已望向远处的城堡。","keywords":["远见","领导"],"suit":"权杖","up":"把你想做成的事讲给伙伴听，问问大家愿意负责哪部分。","down":"给伙伴留点决定的余地，哪件事可以让他们自己拿主意？","feature":"日冕与狮子"},{"id":36,"name":"圣杯一","english":"Ace of Cups","note":"白鸽衔珠而下，满溢的杯水分成五道清泉。","keywords":["敞开","爱意"],"suit":"圣杯","up":"今天什么让你心头一软？把当时的感受写成一句话。","down":"给情绪留个出口，写一封可以不寄出去的信。","feature":"圣杯与水珠"},{"id":37,"name":"圣杯二","english":"Two of Cups","note":"两只金杯举到同一高度，双蛇沿杖相缠。","keywords":["相遇","互信"],"suit":"圣杯","up":"找一个安静的时刻，和对方各说一件希望被理解的事。","down":"两个人最近的付出有落差吗？先说说你需要的回应。","feature":"双杯与双蛇杖"},{"id":38,"name":"圣杯三","english":"Three of Cups","note":"三个朋友围成一圈，酒杯举过了花冠。","keywords":["友谊","欢聚"],"suit":"圣杯","up":"给一位久未联系的好友发个邀请，约一顿轻松的饭。","down":"最近的聚会让你恢复精力了吗？下一场可以晚点答复。","feature":"三杯与花环"},{"id":39,"name":"圣杯四","english":"Four of Cups","note":"他在柳下抱膝沉思，云中伸来一只金杯。","keywords":["倦怠","内省"],"suit":"圣杯","up":"先承认自己的兴致不高，再看看身边还有哪些选择。","down":"重新翻看曾经拒绝的邀请，现在有哪一个值得再考虑？","feature":"云中杯与金绣"},{"id":40,"name":"圣杯五","english":"Five of Cups","note":"她只看见倾倒的三杯，身后两杯仍完好无损。","keywords":["失落","遗憾"],"suit":"圣杯","up":"给失落一点位置，等准备好了再看看身边还剩下什么。","down":"愿意重新开始的那部分自己，今天最想得到什么支持？","feature":"河畔的金杯"},{"id":41,"name":"圣杯六","english":"Six of Cups","note":"故园里，一杯熟悉的白花唤回了童年的夏天。","keywords":["怀念","赠予"],"suit":"圣杯","up":"想起小时候的一件乐事，找一种今天也能重温的方式。","down":"把回忆中的美好和当时的难处都写下来，再看眼前。","feature":"花束与杯沿"},{"id":42,"name":"圣杯七","english":"Seven of Cups","note":"城堡、珠宝和幻影悬在杯口，伸出的手停在半空。","keywords":["想象","诱惑"],"suit":"圣杯","up":"把想要的几种生活摆在一起，各写下最普通的一天。","down":"拿掉最诱人的想象，还有哪一个选择值得你亲自试试？","feature":"云中七杯"},{"id":43,"name":"圣杯八","english":"Eight of Cups","note":"新月照亮山路，旅人把八只金杯留在水边。","keywords":["告别","寻找"],"suit":"圣杯","up":"如果某件事已无法让你满足，你想腾出位置给什么？","down":"让你反复回头的，是还有期待，还是害怕从头开始？","feature":"月轮与八只金杯"},{"id":44,"name":"圣杯九","english":"Nine of Cups","note":"杯盏在身后排成弧线，他抱起双臂，得意地笑了。","keywords":["心愿","满足"],"suit":"圣杯","up":"细数眼前已经实现的愿望，选一个好好享受它。","down":"得到了当初想要的东西之后，你还在期待怎样的感受？","feature":"弧形杯阵与披巾"},{"id":45,"name":"圣杯十","english":"Ten of Cups","note":"十只金杯缀成彩虹，河流从远方一直通向家门。","keywords":["团圆","幸福"],"suit":"圣杯","up":"和亲近的人聊聊，你们心中舒服的日常是什么样子？","down":"理想中的和睦，有没有让某个真实的感受一直说不出口？","feature":"彩虹杯阵"},{"id":46,"name":"圣杯侍从","english":"Page of Cups","note":"小鱼探出杯口，与举杯的侍从对上了眼睛。","keywords":["灵感","惊喜"],"suit":"圣杯","up":"接住一份意外的小感动，把它画下来或讲给朋友听。","down":"收到一句让你在意的话，先问清对方当时的意思。","feature":"鱼鳞与杯沿"},{"id":47,"name":"圣杯骑士","english":"Knight of Cups","note":"马蹄轻触溪水，骑士手中的杯子依旧端平。","keywords":["邀约","浪漫"],"suit":"圣杯","up":"把一直藏在心里的欣赏，化成一次真诚具体的邀请。","down":"先看看对方做过什么，再回头读那些动听的承诺。","feature":"骑士的金杯与马饰"},{"id":48,"name":"圣杯王后","english":"Queen of Cups","note":"王后把合盖的金杯捧近，像在听里面的潮声。","keywords":["共情","倾听"],"suit":"圣杯","up":"陪人倾诉时，先问一句对方想听建议还是想被听见。","down":"听完别人的心事，分辨一下哪些情绪是你自己的。","feature":"珠冠与圣杯"},{"id":49,"name":"圣杯国王","english":"King of Cups","note":"海浪拍打王座，国王手里的金杯纹丝不动。","keywords":["平静","包容"],"suit":"圣杯","up":"情绪上来时，先给它取个名字，再决定怎样回应。","down":"如果一味维持平静让你疲惫，找个信任的人说句实话。","feature":"王冠与权杖"},{"id":50,"name":"宝剑一","english":"Ace of Swords","note":"银剑穿过金冠，剑尖把厚云劈出一道亮光。","keywords":["清明","突破"],"suit":"宝剑","up":"尝试用一句没有修饰的话，讲清此刻最想弄明白的问题。","down":"把说法里最含糊的词圈出来，问问双方理解是否一致。","feature":"剑冠与护手"},{"id":51,"name":"宝剑二","english":"Two of Swords","note":"双臂交叉，剑尖各指一方，白绸遮住了双眼。","keywords":["僵持","两难"],"suit":"宝剑","up":"面对两难，先找出能让你做决定的那条关键信息。","down":"你搜集的意见已经够多了吗？暂时关掉一个信息来源。","feature":"新月与双剑"},{"id":52,"name":"宝剑三","english":"Three of Swords","note":"三剑穿透红心，裂隙里的金线在雨中闪亮。","keywords":["心痛","裂痕"],"suit":"宝剑","up":"那句话究竟伤到了你哪里？试着把难过说得具体一点。","down":"当旧伤再次被提起，你希望别人怎样与你谈起这件事？","feature":"剑柄与裂金"},{"id":53,"name":"宝剑四","english":"Four of Swords","note":"三剑留在墙上，一剑横卧床侧，骑士合上眼睛。","keywords":["休息","复原"],"suit":"宝剑","up":"把一件费心的事暂时搁下，给自己一段安静的休息。","down":"如果休息时还在惦记工作，把下一步写下来再离开。","feature":"彩窗与横剑"},{"id":54,"name":"宝剑五","english":"Five of Swords","note":"胜者怀抱双剑回望，两人沿着海岸渐行渐远。","keywords":["争胜","代价"],"suit":"宝剑","up":"就算赢了这场争论，你愿意为结果付出怎样的代价？","down":"如果想修复这段关系，你愿意为哪一句话先道歉？","feature":"护手与落剑"},{"id":55,"name":"宝剑六","english":"Six of Swords","note":"船头载着六把剑，船尾渐渐离开急浪。","keywords":["过渡","远行"],"suit":"宝剑","up":"走向新的环境时，带上一件让你感到熟悉的小东西。","down":"有什么旧问题跟着你来到了新地方？这次想怎样处理？","feature":"船尾与六剑"},{"id":56,"name":"宝剑七","english":"Seven of Swords","note":"他带走五把剑，匆忙中仍回头看那两把。","keywords":["谋略","隐瞒"],"suit":"宝剑","up":"盘点手里的时间和精力，想想能否换条更巧的路径。","down":"哪件事越瞒越费力？考虑一下可以向谁坦诚一部分。","feature":"五柄剑与夕照"},{"id":57,"name":"宝剑八","english":"Eight of Swords","note":"八把剑分立两侧，蒙眼的人看不见正前方的路。","keywords":["受困","出路"],"suit":"宝剑","up":"把脑海里的「我不能」写下来，哪一句有过例外？","down":"想起一次你成功说不的经历，这次能借用哪句话？","feature":"剑阵与倒影"},{"id":58,"name":"宝剑九","english":"Nine of Swords","note":"九剑层层排开，像深夜里反复出现的念头。","keywords":["焦虑","失眠"],"suit":"宝剑","up":"把夜里最常冒出的担心记在纸上，留到白天逐条看。","down":"选一件独自想得太久的事，请信任的人陪你理一理。","feature":"九柄剑与锦被"},{"id":59,"name":"宝剑十","english":"Ten of Swords","note":"红披风覆着倒下的旅人，晨光从剑间透出。","keywords":["终局","破晓"],"suit":"宝剑","up":"承认这段尝试已经尽力了，今天先停下哪件耗力的事？","down":"回望最难熬的那段日子，现在有什么已经轻松了一点？","feature":"暮光与十柄剑"},{"id":60,"name":"宝剑侍从","english":"Page of Swords","note":"风把披肩吹向一侧，侍从却回头听远处的动静。","keywords":["求知","警觉"],"suit":"宝剑","up":"带着疑问追到最初的出处，看看原话究竟怎么说。","down":"转述一条消息之前，先找找有没有遗漏前后文。","feature":"剑格与流云"},{"id":61,"name":"宝剑骑士","english":"Knight of Swords","note":"烈风压弯树梢，骑士的剑尖已经冲到马头前。","keywords":["果断","急进"],"suit":"宝剑","up":"直奔主题之前，用十秒想清希望对方听懂哪一点。","down":"下一次急着插话时，先把想说的关键词记在手边。","feature":"盔甲与剑光"},{"id":62,"name":"宝剑王后","english":"Queen of Swords","note":"王后一手竖剑，一手摊开，请来者说出实情。","keywords":["明辨","边界"],"suit":"宝剑","up":"清楚说出你可以接受的条件，也给对方留出回应时间。","down":"把刚才那句评价改成对事实的描述，读起来有什么变化？","feature":"王冠与竖剑"},{"id":63,"name":"宝剑国王","english":"King of Swords","note":"一手持剑，一手按住法典，国王直视面前的人。","keywords":["理性","裁决"],"suit":"宝剑","up":"给这次决定列出三条标准，再用它们逐项比较选项。","down":"找一个敢说不同意见的人，请对方指出你忽略的前提。","feature":"蝶翼与王冠"},{"id":64,"name":"星币一","english":"Ace of Pentacles","note":"掌上托起一枚星币，脚边一颗橡实正在发芽。","keywords":["机遇","扎根"],"suit":"星币","up":"为一个具体目标准备第一份材料，今天就把它放在手边。","down":"机会看起来诱人，先算清需要投入多少时间和精力。","feature":"星币与拱门"},{"id":65,"name":"星币二","english":"Two of Pentacles","note":"两枚星币沿绸带起落，海上的船也随浪摇摆。","keywords":["平衡","应变"],"suit":"星币","up":"看看同时在忙的两件事，给它们分别安排合适的时段。","down":"日程已经没有空隙了吗？挑一件可以改期的事。","feature":"双币与无穷结"},{"id":66,"name":"星币三","english":"Three of Pentacles","note":"雕刻师停下手中的活，听伙伴讲解图纸。","keywords":["协作","手艺"],"suit":"星币","up":"请一位擅长不同领域的人看看初稿，问问最想改哪一处。","down":"合作卡住时，先确认大家对「做完」的理解是否一致。","feature":"石拱与三枚星币"},{"id":67,"name":"星币四","english":"Four of Pentacles","note":"双脚踩住星币，胸前又抱紧一枚，背后是整座城。","keywords":["积蓄","占有"],"suit":"星币","up":"清点手头已有的资源，你想为以后留出怎样的余地？","down":"有件东西你一直舍不得用，怎样使用才最有价值？","feature":"王冠与四币"},{"id":68,"name":"星币五","english":"Five of Pentacles","note":"两人相扶穿过风雪，身旁的彩窗透出暖光。","keywords":["匮乏","扶持"],"suit":"星币","up":"眼下最缺的帮助是什么？试着向一个具体的人提出请求。","down":"回想最近收到的一点帮助，你还可以从哪里获得支持？","feature":"玫瑰花窗与雪"},{"id":69,"name":"星币六","english":"Six of Pentacles","note":"一手提着秤，一手把钱袋递到另一双手里。","keywords":["给予","分寸"],"suit":"星币","up":"伸手帮忙前，问清对方最需要的是时间、信息还是陪伴。","down":"这份人情让你感到有负担吗？把彼此的期待说清楚。","feature":"天平与施赠"},{"id":70,"name":"星币七","english":"Seven of Pentacles","note":"园丁倚着铁锹，打量藤上这一季的收成。","keywords":["耐心","评估"],"suit":"星币","up":"回看上个月投入的时间，哪项努力已经有了细小的回报？","down":"给迟迟看不到进展的计划定个复盘日期和判断标准。","feature":"藤架与星币"},{"id":71,"name":"星币八","english":"Eight of Pentacles","note":"木柱上挂满成品，匠人仍低头刻下一颗星。","keywords":["专注","精进"],"suit":"星币","up":"挑一项想练熟的基本功，今天认真重复三遍并做记录。","down":"同一个地方反复返工，先请人示范一次不同的做法。","feature":"刻刀与币环"},{"id":72,"name":"星币九","english":"Nine of Pentacles","note":"猎隼停在手套上，葡萄园的主人独享收获。","keywords":["独立","自足"],"suit":"星币","up":"享受一项靠自己争取来的小自由，今天打算怎样使用它？","down":"为了维持看起来体面的生活，你放弃了哪些私人时间？","feature":"九币与猎鹰"},{"id":73,"name":"星币十","english":"Ten of Pentacles","note":"老人俯身轻抚白犬，晚辈身边立着新栽的树苗。","keywords":["家业","传承"],"suit":"星币","up":"想想前人留给你的一项好习惯，你想把它传给谁？","down":"家里沿用多年的做法，有哪一项需要重新商量？","feature":"门楣与十币"},{"id":74,"name":"星币侍从","english":"Page of Pentacles","note":"侍从举起星币细看，身后的田垄刚冒出新芽。","keywords":["求学","务实"],"suit":"星币","up":"把想学的技能拆成第一节课，找好材料并约定练习时间。","down":"收藏的教程里，哪一个能让你今天就动手做出东西？","feature":"举币与衣摆"},{"id":75,"name":"星币骑士","english":"Knight of Pentacles","note":"黑马停在耕地上，骑士端详掌中星币。","keywords":["勤勉","稳健"],"suit":"星币","up":"选一个可以每天做到的小动作，把它接在已有习惯后面。","down":"重复的日子里，哪个步骤最适合试一次新的做法？","feature":"金币与马镫"},{"id":76,"name":"星币王后","english":"Queen of Pentacles","note":"王后轻轻托住星币，脚边的兔子安心觅食。","keywords":["照料","富足"],"suit":"星币","up":"整理一个常用的角落，让明天的自己用起来更顺手。","down":"为别人忙碌之前，看看自己今天能否坐下来好好吃顿饭。","feature":"皇冠与怀中星币"},{"id":77,"name":"星币国王","english":"King of Pentacles","note":"国王守着膝上的星币，身后是成片的葡萄园。","keywords":["经营","安稳"],"suit":"星币","up":"给长期目标列一份资源清单，看看手里还缺哪一项。","down":"除了能数出来的成果，你还想怎样衡量这段时间的收获？","feature":"金冠与葡萄藤"}]'),Le=["感情关系","学业事业","财富与资源","人际关系","自我探索","重要抉择"],xn=a8;function yt(l){const o=xn.find(c=>c.id===l);if(!o)throw Error("找不到这套牌阵");return o}const m0=l=>String(l).padStart(2,"0"),Gt=l=>"./thumb/"+(l===-1?"back.png":m0(l)+".webp"),p0=l=>l.rev?"逆位":"正位",gn=(l,o=!1)=>{const c=new Date(l);return`${c.getFullYear()}.${m0(c.getMonth()+1)}.${m0(c.getDate())}${o?"  "+m0(c.getHours())+":"+m0(c.getMinutes()):""}`},Ts={daily:"每日一牌",topic:"主题占卜",free:"自由占卜"},bn=(l,o=!0)=>({mode:l,topic:"",question:"",spreadId:l==="daily"?"one":"three",reverse:o,a:"",b:"",sign:2,right:!1});function au(l,o){const c=o.trim();return/二选一|二择一|还是|或是|选择|选哪|哪个更|哪一个|[AB]和[AB]/i.test(c)?"branches":/求职|面试|简历|应聘|找工作/.test(c)?"job":/职业|转行|升职|换岗|晋升|跳槽/.test(c)?"career":/两人|我们俩|感情|和[他她]|恋人|爱情|相处|复合|伴侣|婚姻/.test(c)?"relation3":/趋势|走向|以后|将来|发展|接下来|未来/.test(c)?"timeline":/困难|阻碍|阻力|困境|瓶颈|卡在/.test(c)?"three":/根源|为何|为什么/.test(c)?"cause":/复杂|深入|全面/.test(c)?"celtic":/今天|今日/.test(c)?"one":/今年|明年|年度/.test(c)?"yearplan":/这个月|本月|下个月/.test(c)?"monthly":l===Le[1]&&/学业|考试|作业|复习|学习|读书/.test(c)?"three":["relation3","career","three","relation5","mind","branches"][Le.indexOf(l)]||"three"}const t8={main:"整副牌",wands:"权杖",cups:"圣杯",swords:"宝剑",pentacles:"星币",major:"大阿卡纳"},tu=l=>l<22?"major":["wands","cups","swords","pentacles"][Math.floor((l-22)/14)];function Te(l,o){const c=yt(l.spreadId).positions[o-1];if(!c)throw Error("牌位不存在");let s=c.label,u=c.x;return l.spreadId==="waite"&&l.right&&(o===5||o===6)&&(u=-u),/^A /.test(s)&&l.a?s=s.replace("A ",()=>l.a+" "):/^B /.test(s)&&l.b&&(s=s.replace("B ",()=>l.b+" ")),{...c,x:u,label:s}}function V0(l){const o=yt(l.spreadId);return o.id==="wheel"?[13,...Array.from({length:12},(c,s)=>(l.month+s)%12+1)]:o.readGroups.flat()}function eu(l){if(l.phase==="extra")return"main";const o=yt(l.spreadId);return o.positions[o.drawOrder[l.selected.length]-1]?.pool||"main"}function Cs(l){const o=eu(l);return l.deck.flatMap((c,s)=>o==="main"||o===tu(c.id)?[s]:[])}function Q0(l,o){return!l.deck[o]||l.selected.some(c=>c.id===l.deck[o].id)||l.extra?.card?.id===l.deck[o].id}function nu(l){const o=new Uint32Array(1),c=4294967296-4294967296%l;do crypto.getRandomValues(o);while(o[0]>=c);return o[0]%l}function e8(l,o){const c=l.map(s=>({...s,rev:o&&!!nu(2)}));for(let s=c.length-1;s>0;s--){const u=nu(s+1);[c[s],c[u]]=[c[u],c[s]]}return c}function lu(l,o=Date.now()){const c=yt(l.mode==="daily"?"one":l.spreadId);if(c.id==="waite"&&!Ha[l.sign])throw Error("请先选一张指示牌");const s=Ha.filter(u=>c.deck!=="setAsideFirst"||u.id!==l.sign).map(u=>({id:u.id,rev:!1,pos:0}));return{...l,topic:l.mode==="topic"?l.topic:"",question:l.mode==="topic"?l.question.trim():"",spreadId:c.id,reverse:c.orientation==="interpretUpright"?!1:l.reverse,a:["branches","compass"].includes(c.id)?l.a.trim():"",b:["branches","compass"].includes(c.id)?l.b.trim():"",key:Array.from(crypto.getRandomValues(new Uint32Array(4)),u=>u.toString(16).padStart(8,"0")).join(""),phase:"shuffle",created:o,month:new Date(o).getMonth(),shown:0,selected:[],deck:s,round:0}}function Oi(l,o){const c=yt(l.spreadId);switch(o.type){case"shuffle":return l.phase!=="shuffle"?l:{...l,phase:"cut",deck:e8(l.deck,l.reverse)};case"cut":{if(l.phase!=="cut"||!Number.isInteger(o.at)||o.at<1||o.at>=l.deck.length)return l;const s=[...l.deck.slice(o.at),...l.deck.slice(0,o.at)],u=l.round+1;return{...l,round:u,deck:s,phase:u<(c.shuffleAndCutRounds||1)?"shuffle":"draw"}}case"pick":{if(!["draw","extra"].includes(l.phase)||Q0(l,o.index)||!Cs(l).includes(o.index))return l;const s=l.deck[o.index];if(l.phase==="extra")return!l.pending||l.extra||!c.allowClarifier?l:{...l,phase:"summary",pending:void 0,extra:{...l.pending,card:{...s,pos:0}}};if(l.selected.length>=c.count)return l;const u=[...l.selected,{...s,pos:c.drawOrder[l.selected.length]}];return{...l,phase:u.length===c.count?"reveal":"draw",selected:u}}case"deal":{if(l.phase!=="draw")return l;let s=l;for(let u=0;u<c.count&&s.phase==="draw";u++){const h=Cs(s).find(f=>!Q0(s,f));if(h===void 0)break;s=Oi(s,{type:"pick",index:h})}return s}case"reveal":return!["reveal","read"].includes(l.phase)||l.shown>=c.count||l.selected.length!==c.count?l:{...l,phase:"read",shown:l.shown+1};case"summary":return l.phase==="read"&&l.shown===c.count?{...l,phase:"summary"}:l;case"ask":case"supplement":{if(l.phase!=="summary"||l.extra||!l.selected.some(u=>u.pos===o.target))return l;const s={target:o.target,question:o.question.trim().slice(0,180)};return o.type==="ask"?s.question?{...l,extra:s}:l:c.allowClarifier?{...l,phase:"extra",pending:s}:l}case"cancelExtra":return l.phase==="extra"?{...l,phase:"summary",pending:void 0}:l}}function n8(l){if(!l||typeof l!="object")return!1;try{const o=l,c=yt(o.spreadId),s=["shuffle","cut","draw","reveal","read","summary","extra"];if(!Array.isArray(o.deck)||!Array.isArray(o.selected)||!Number.isInteger(o.month)||o.month<0||o.month>11||typeof o.reverse!="boolean"||typeof o.right!="boolean"||!Number.isInteger(o.sign)||!Ha[o.sign]||o.mode==="daily"&&c.id!=="one"||c.orientation==="interpretUpright"&&o.reverse||o.question.length>180||o.topic.length>30||o.a.length>16||o.b.length>16)return!1;const u=o.phase==="shuffle"||o.phase==="cut",h=c.shuffleAndCutRounds||1;if(!Number.isInteger(o.round)||o.round<0||(u?o.round>=h:o.round!==h)||u&&o.selected.length||o.phase==="reveal"&&o.shown!==0||!o.reverse&&o.deck.some(m=>m.rev))return!1;const f=m=>typeof m.question=="string"&&m.question.length<=180&&o.selected.some(k=>k.pos===m.target);if(o.phase==="extra"){if(!c.allowClarifier||!o.pending||o.pending.card||!f(o.pending)||o.extra)return!1}else if(o.pending!==void 0)return!1;if(o.extra!==void 0&&(o.phase!=="summary"||!f(o.extra)||(o.extra.card?!c.allowClarifier||o.extra.card.pos!==0:!o.extra.question.trim())))return!1;const y=new Set(o.deck.map(m=>m.id)),g=[...o.selected,...o.extra?.card?[o.extra.card]:[]];return s.includes(o.phase)&&["daily","topic","free"].includes(o.mode)&&typeof o.key=="string"&&/^[a-f0-9]{32}$/.test(o.key)&&Number.isFinite(o.created)&&Number.isFinite(new Date(o.created).getTime())&&[o.question,o.topic,o.a,o.b].every(m=>typeof m=="string")&&y.size===78-c.extraCount&&o.deck.length===y.size&&o.deck.every(m=>Number.isInteger(m.id)&&Ha[m.id]&&typeof m.rev=="boolean"&&m.pos===0)&&(c.deck!=="setAsideFirst"||!y.has(o.sign)&&!!Ha[o.sign])&&o.selected.length<=c.count&&new Set(g.map(m=>m.id)).size===g.length&&g.every(m=>o.deck.some(k=>k.id===m.id&&m.rev===k.rev))&&o.selected.every((m,k)=>m.pos===c.drawOrder[k]&&(c.deck!=="fivePools"||tu(m.id)===Te(o,m.pos).pool))&&Number.isInteger(o.shown)&&o.shown>=0&&o.shown<=o.selected.length&&(["shuffle","cut","draw"].includes(o.phase)?o.shown===0&&o.selected.length<c.count:o.selected.length===c.count)&&(o.phase!=="read"||o.shown>0)&&(o.phase!=="extra"||!!o.pending)&&(!["extra","summary"].includes(o.phase)||o.shown===c.count)}catch{return!1}}const Ns={themes:[["初次尝试","出发前的准备"],["手边的资源","等待完美条件"],["内心的声音","亲眼看见的事实"],["耐心照料","给自己的时间"],["明确的规则","过时的规矩"],["前人的经验","自己的判断"],["真正在乎的事","他人的期待"],["专注的方向","目标的归属"],["温和的力量","独自硬撑"],["独处与思考","主动求助"],["变化中的支点","意外的余地"],["责任的分配","衡量自己的尺度"],["转换视角","等待的期限"],["与过去道别","难以割舍的事"],["长久的平衡","被挤占的时间"],["冲动背后的需要","摆脱旧习惯"],["变化后的事实","回避的裂缝"],["重燃的希望","微小的进步"],["事实与想象","渐渐清晰的线索"],["纯粹的快乐","平凡的亮点"],["重新看待选择","对自己的宽容"],["完成与分享","未完的心愿"],["灵感的萌芽","热情的消退"],["探索不同的路","迟迟未决的事"],["新的视野","放慢的进度"],["共同庆祝","自在的相聚"],["分歧的价值","无谓的消耗"],["付出被看见","自我肯定"],["守住边界","选择回应"],["及时回应","沟通的细节"],["坚持的后盾","过度防备"],["分担重压","责任的边界"],["好奇与探索","筛选灵感"],["行动的热情","彼此的步调"],["主动发起","与人比较"],["共同的方向","留给他人的空间"],["情感的萌动","情绪的出口"],["相互理解","付出的落差"],["朋友的支持","相聚后的疲惫"],["暂时的倦意","重看的机会"],["容纳失落","重新开始"],["旧日的快乐","记忆的另一面"],["愿望与现实","筛选可能"],["主动告别","反复回头"],["当下的满足","愿望之后的期待"],["共同的日常","未说出口的感受"],["细小的感动","确认原意"],["真诚的邀请","承诺与行动"],["用心倾听","情感的边界"],["觉察情绪","真实的表达"],["清晰的问题","词义的分歧"],["决定的依据","信息过载"],["受伤的缘由","旧事的影响"],["休息与复原","放不下的牵挂"],["争执的代价","关系的修复"],["转变中的依靠","旧问题的延续"],["灵活的思路","坦诚的时机"],["自我设限","松动的束缚"],["反复的担心","分担忧虑"],["适时停下","艰难后的好转"],["追查原委","信息的遗漏"],["表达的重点","倾听的耐心"],["清楚的界限","客观的描述"],["判断的准则","被忽略的前提"],["实际的起步","投入的代价"],["精力的分配","过满的日程"],["合作与改进","目标的分歧"],["保留余地","放手的空间"],["寻求支持","可用的帮助"],["恰当的给予","人情的负担"],["积累的回报","等待的价值"],["反复练习","改变方法"],["自主的生活","体面的代价"],["传下来的经验","家庭的约定"],["扎实地学习","学以致用"],["稳定的习惯","重复中的变化"],["日常的照料","自己的需要"],["长远的积累","成功的定义"]],leads:{one:["今天，留心「*」出现的时刻。"],three:["看清眼前的处境，可以从「*」开始。","遇到阻力时，看看「*」这件事上哪里失了平衡。","要迈出下一步，可以先关注「*」。"],timeline:["带着「*」回望过去，找找它留下的痕迹。","回到当下，试着辨认「*」的痕迹。","沿着现在的方向走，「*」可能会愈发重要。"],relation3:["回想你在这段关系里怎样面对「*」。","从「*」这个角度，回忆对方的实际表现。","留意每当「*」出现，你们如何回应彼此。"],branches:["无论走哪一条路，都值得先想想「*」。","走上 A 这条路时，请留心「*」。","走上 B 这条路时，请留心「*」。","沿着 A 往后看，「*」可能影响你的感受。","沿着 B 往后看，「*」值得再想一想。"]},exchanges:{大阿卡纳:["你想起了哪次选择？那次你照顾到了自己的需要吗？","找出一句对方说过的原话，分清哪些是你后来加上的猜测。","这种相处方式反复出现时，你希望下一次有什么不同？"],权杖:["最近一次主动靠近时，你真正希望对方回应的是什么？","对方最近主动做了哪件事？你们各自的步调合拍吗？","当一个人想更进一步，另一个人通常怎么做？"],圣杯:["你最希望被听见的那份感受，曾经亲口说出来吗？","对方表达过怎样的感受？留一处拿不准的地方，当面问问。","最近一次，你们是怎样接住或错过彼此的感受的？"],宝剑:["有没有一句话你一直想说，却还在斟酌该怎样开口？","对方说过的哪句话让你印象最深？有没有另一种理解？","意见不一致时，你们通常怎样开始，又怎样结束讨论？"],星币:["你愿意给这段关系留多少时间，又想为自己保留多少？","回想一次具体的约定，对方后来是怎样安排时间的？","你们平常怎样分担琐事？有没有一件值得重新商量？"]}},Ml=`愚者|轻装出发，容许自己在尝试中学习。好奇心能带你跨过熟悉的边界。|莽撞、迟疑|急于迈步或害怕走错，都可能让你忽略脚下的路。先看清最小的风险。
魔术师|想法已经有了落地的条件。把注意力和现成的工具用在同一个目标上。|分心、空谈|漂亮的计划还缺少一次实际的验证。留意自己许下的承诺能否做到。
女祭司|答案还在慢慢浮现。安静观察那些反复出现的细节，给直觉一点空间。|误读、封闭|沉默容易被填上自己的猜测。找一件能够核实的小事，分清感受和事实。
皇后|日常的照料正在产生变化。给身体、关系或创作留出滋养和生长的余地。|耗竭、过度照料|一直替别人张罗，自己的需要很容易被排到最后。试着给付出划一条线。
皇帝|清晰的规则和稳定的承担使事情有了依靠。把责任和决定权放在一起。|僵化、失序|控制每个细节会挤掉协商的空间。重新分清谁该做决定，谁需要支持。
教皇|已有的经验能缩短摸索的路。寻找可信的老师，问清一条规则背后的理由。|盲从、质疑|旧标准和眼前的生活有了距离。保留有用的经验，允许自己提出异议。
恋人|彼此靠近也意味着一次价值选择。说清自己重视什么，看看双方能否共同承担。|分歧、摇摆|心里的愿望和实际的承诺也许并不一致。给分歧一个可以说出口的位置。
战车|不同的力量可以驶向同一方向。先定好目的地，再把节奏握在自己手里。|失控、拉扯|越用力，方向的分歧越明显。先停一停，检查几项目标是否彼此冲突。
力量|温和地面对本能和情绪，需要持续的勇气。你可以有立场，也可以慢慢说。|自疑、强撑|表面的镇定可能耗费太多力气。让脆弱有个出口，再恢复自己的节奏。
隐士|暂时离开嘈杂的意见，独自辨认方向。眼前只需照亮下一段路。|隔绝、回避|独处久了也会让想法兜圈。把一个具体疑问交给值得信赖的人听听。
命运之轮|环境在变化，机会和限制也会移动。辨认这一轮变化里能够顺势调整的部分。|反复、阻滞|熟悉的困境重新出现。回看上一次如何应对，试着改变其中一个环节。
正义|事实、选择和后果需要放在同一张桌上。用同一套标准看待自己与他人。|偏见、失衡|判断可能漏掉了某一方的处境。先补充证据，再决定责任怎样分配。
倒吊人|悬而未决的空档能带来另一种视角。暂时松开一个执念，看看会发现什么。|拖延、无谓牺牲|等待已付出了代价。给这段停顿设一个复查时间，确认还值得继续。
死神|一个阶段正在收尾。承认哪些东西已经不再适合，才有余地接纳新的生活。|抗拒、留恋|舍不得的也许是熟悉感。先为旧阶段安排一个小小的告别。
节制|让两种需要慢慢调和，找到能持续的比例。小幅调整会比一次到位更容易观察。|过量、失调|在两个极端之间来回切换很消耗精力。先恢复一项规律，再看余下的困难。
恶魔|有些诱惑正以熟悉的奖赏牵住你。说出依赖带来的好处，也看清交换的代价。|松绑、觉察|你开始看见惯性留下的选择空间。为下一次诱惑准备一个可行的替代动作。
高塔|意外让原先被遮住的裂缝浮现。先站稳，再决定哪些部分值得重新搭建。|压抑、缓变|已经察觉不稳定，却还在维持旧结构。现在可以从一处小修正开始。
星星|动荡之后，信心能从安静的照料中一点点恢复。允许自己再次期待。|灰心、透支|遥远的目标一时照不到眼前。把希望放回今天能完成的一件小事上。
月亮|光线有限时，直觉和想象很容易靠近。先辨认情绪，再等待更多线索。|渐明、疑虑|雾气正在散去，残留的担忧仍值得听见。用已经确认的事实重新整理故事。
太阳|坦率的表达和共同的喜悦带来活力。让进展被看见，也分享促成它的过程。|勉强、延迟|快乐可能被过高的期待挡住。承认不顺利的部分，也给小成果一点位置。
审判|旧经历有了新的意义。回顾自己的选择，决定愿意回应怎样的召唤。|苛责、犹疑|反复责备自己会盖过真正的经验。试着把一句评判改成一个能回答的问题。
世界|一段旅程形成了完整的轮廓。把获得的能力、关系和经验带到下一阶段。|未竟、停滞|还有一个环节悬着。找出真正影响收尾的那一步，为它安排具体时间。
权杖一|新的兴趣刚刚点燃。给这股动力一次小规模试验，观察它能否延续。|迟滞、熄火|灵感缺少落脚的时间或条件。缩小第一步，给尝试留出空间。
权杖二|你已有立足之地，也看见更远的可能。适合比较路线，估算要带上的资源。|畏缩、犹豫|过多设想让出发变得困难。找一条容易回头的路线，先收集真实体验。
权杖三|前期投入正在向外延伸。留意来自远处的反馈，为下一阶段预留余地。|延误、短视|预想中的回应迟迟未到。核对依赖条件，并准备另一条可行路径。
权杖四|共同完成的小里程碑能带来归属感。邀请参与的人一起分享这份安定。|不安、疏离|表面的热闹未必让每个人都自在。问问自己需要怎样的空间才能真正放松。
权杖五|许多想法同时争取位置。把竞争变成可讨论的差异，试出更合适的方法。|内耗、避争|冲突被压下或在小事上反复发生。把争执还原成一个具体分歧。
权杖六|努力获得了回应。辨认这次做对了什么，把认可变成下一次可复用的经验。|失落、虚荣|别人的反应占据了太多注意力。选择一个自己认可的进步标准。
权杖七|你的立场正在经受检验。选出最值得维护的一点，把有限的精力留给它。|疲于防守、退让|每一件事都想守住会耗尽力气。区分核心原则与可以商量的细节。
权杖八|消息和行动正在加快。及时回应关键的信息，让几件事按先后顺序推进。|错位、延迟|细节可能在匆忙中走样。发出下一条消息前，先确认对方收到的版本。
权杖九|过去的经验使你更谨慎。保留有效的防护，也给最后一段路留些力气。|戒备、疲惫|长时间紧绷让新的机会看起来也像威胁。先休整，再看眼前的实际情况。
权杖十|已经承担了许多任务。看清每一份重量，决定哪些值得带到终点。|卸重、过劳|旧分工已经难以维持。尝试交还一项责任，给新的分配方式一个机会。
权杖侍从|一个小问题正在打开新的兴趣。跟随好奇心去问、去看、去试。|分散、三分钟热度|开头很多，继续很难。只留一个最想验证的点，约好下一次行动。
权杖骑士|热情让行动有了速度。适合主动争取机会，同时保留调整方向的余地。|躁进、起伏|冲劲可能快过了准备。把承诺和实际能投入的时间对照一次。
权杖王后|你能以自然的自信带动周围的人。让自己的兴趣和立场被清楚看见。|比较、缺乏自信|和别人比较容易忘记自己的节奏。回到一项能让你专注投入的活动。
权杖国王|长远的眼光正需要可信的行动。提出方向，也让伙伴参与决定实现方式。|专断、急功近利|目标压过了团队的承受力。听一次不同意见，检查节奏是否合适。
圣杯一|感情有了流动的出口。可以接住一份善意，也可以真实地表达自己的感受。|压抑、空乏|心里已经装得太满。先照料自己的需要，再决定能为别人做多少。
圣杯二|互相回应让联系逐渐稳定。一份真诚的邀请，需要双方都能自由选择。|失衡、误解|双方对这段联系的期待可能有差异。用一句具体的询问代替猜测。
圣杯三|同伴的陪伴让快乐更有分量。留意那些愿意与你相互庆祝和支持的人。|疏远、过度迎合|为了融入而忽略了自己的感受。留一段可以自在相处的时间。
圣杯四|暂时提不起兴趣，是一次重新辨认需求的机会。留心容易被忽略的邀请。|苏醒、重拾兴趣|你开始愿意重新接触外界。可以先回应一件压力很小的事。
圣杯五|失去确实值得哀伤。允许遗憾存在，等有余力时再看身边留下的支持。|接纳、释怀|你渐渐可以把目光移回当下。选择一段仍愿意经营的联系。
圣杯六|熟悉的记忆能唤回单纯的善意。看看过去哪种相处方式仍能滋养今天。|怀旧、停留|回忆容易只留下好的一面。把当年的需要和今天的处境分别写下来。
圣杯七|想象带来了多种可能。选择前逐一看看，每个愿景需要什么现实条件。|聚焦、幻灭|一些选项正在失去吸引力。用一个可验证的条件缩小范围。
圣杯八|已经投入许多，内心仍有空缺。给自己机会辨别，接下来真正想寻找什么。|徘徊、不舍|留与走之间还有未说清的需要。先问清继续留下需要改变什么。
圣杯九|一份心愿正在得到满足。停下来体会此刻拥有的东西，辨认自己的满足感。|落差、过度追求|得到以后仍觉得不足。看看最初期待的是物品、体验，还是被理解。
圣杯十|长久的安心来自彼此都能参与的日常。把共同愿景落在一次具体的陪伴里。|期待落差、失和|理想画面可能盖住了真实需求。让每个人说说自己理解的幸福。
圣杯侍从|一个意料之外的感受值得接住。用好奇而柔和的语言说出它。|敏感、退缩|害怕反应让表达停在心里。先写给自己，再决定愿意分享多少。
圣杯骑士|心里的愿望正走向一次表达或邀请。让浪漫的想象配得上具体的行动。|理想化、含糊|动人的话语需要时间验证。留意承诺之后是否有一致的行动。
圣杯王后|细腻的觉察让你听见话语背后的情绪。陪伴时也保留自己的感受。|过度共情、失界|别人的情绪占满了心里的位置。把自己的责任和对方的选择分开。
圣杯国王|情绪可以被承认，也可以被稳稳安放。适合在有分歧时保持温和的立场。|压抑、情绪拉扯|维持平静可能掩盖了积累的委屈。找一个合适的时机说清需要。
宝剑一|一个清晰的判断能切开混乱。抓住核心事实，用简单的语言说明问题。|混乱、偏执|结论走在证据前面。把已经知道的事和仍要确认的事分开。
宝剑二|两边都有难以舍弃的理由。暂缓决定，先找出自己还不愿面对的信息。|僵局松动、信息过载|拖延的代价开始显现。只比较最重要的两个标准，给决定留个期限。
宝剑三|刺痛来自真实的失落或分歧。给伤心一个名字，才能看见修复需要什么。|修复、积怨|情绪开始松动，也许还有没能说完的话。让恢复按自己的速度发生。
宝剑四|短暂的停顿能让思绪重新排列。把休息纳入计划，为下一次行动恢复精力。|不安、复苏|身体停下来，念头却还在奔跑。先处理一件最小的悬事，再安排安静时间。
宝剑五|赢下一次争论也会改变彼此的距离。选择开口前，先看清这场争执的代价。|和解、余波|冲突过后仍有影响。决定愿意修复哪一部分，并接受对方也有选择。
宝剑六|正在离开一段动荡。带上已经学到的经验，允许自己在过渡中慢慢适应。|滞留、反复|旧习惯把你拉回熟悉的局面。寻找一个能支持过渡的人或具体条件。
宝剑七|独立安排和谨慎表达有时很重要。考量保留信息会怎样影响信任。|坦白、暴露|绕开的事情重新引起注意。找出需要说明的事实，准备一次诚实沟通。
宝剑八|看似没有选择时，先分清限制来自现实还是预设。总有一项条件值得重查。|松动、自主|你开始看见可以改变的部分。用一个由自己决定的小行动试探边界。
宝剑九|夜深时担忧容易放大。把反复出现的念头写下，等清醒时再逐项核实。|缓解、反复忧虑|一些担忧开始有了出口。把难以独自消化的事告诉可以信任的人。
宝剑十|长期消耗的局面正走到尽头。承认已经发生的损失，先为自己保留恢复空间。|恢复、抗拒结束|最艰难的部分或许已经过去。留意哪些旧负担还在被重复承担。
宝剑侍从|敏锐的好奇心帮助你发现遗漏。多问一个问题，再传播或采用一条信息。|猜疑、轻率发言|消息未经核实就容易引起误会。查清来源，也留给别人解释的机会。
宝剑骑士|清晰的目标推动果断行动。出发之前，确认你的速度能让同行的人跟上。|急躁、冒失|急着给出答案会跳过倾听。把想说的话放一放，先听完对方的重点。
宝剑王后|清楚的边界可以和体谅共存。把决定依据说清楚，减少彼此的揣测。|苛刻、疏离|锋利的话可能保护了自己，也挡住了沟通。保留立场，调整表达方式。
宝剑国王|适合梳理规则和证据，做出经得起复查的决定。也给现实中的例外留个位置。|武断、滥用权威|单一标准可能压过真实处境。主动邀请一位持不同意见的人检查推理。
星币一|一个能在现实中扎根的机会出现了。先看清需要的时间、材料和持续投入。|空转、错失|机会还缺少落地的条件。把第一项准备工作写清楚，重新估算投入。
星币二|多项事务需要灵活调度。保留一点余量，才能应付临时变化。|失衡、超载|频繁切换消耗了注意力。暂时放下一件次要的事，排出真正的优先级。
星币三|不同的手艺能拼成更完整的成果。明确分工，也让反馈在过程中发生。|分工不清、脱节|合作中的期待还没有对齐。把完成标准和下一次交接写下来。
星币四|守住已有资源让人安心。辨认什么需要保护，什么可以适度投入和分享。|松手、匮乏感|紧抓资源也可能带来压力。重新检查安全感所需的实际条件。
星币五|资源紧张会让人觉得孤立。抬头看看周围有哪些真实可用的支持。|转机、求助|情况出现松动的空间。把需要说具体，让愿意帮忙的人知道从何入手。
星币六|给予和接受之间需要有分寸。先约定能力范围和彼此的期待。|失衡、附带条件|一份好意可能附带未说出口的要求。把回报和边界提前讲清。
星币七|投入需要时间显现。回头检查已有的生长迹象，再决定怎样继续照料。|急于求成、回报不明|等待需要依据。选一个能观察到的指标，给下一次评估定下日期。
星币八|重复练习正在累积手艺。把注意力放在一个能获得明确反馈的细节上。|机械重复、苛求|投入了时间却难见变化。换一种练习方法，或请人指出一个盲点。
星币九|长期的积累带来了自主空间。安心享受自己创造的秩序和从容。|依赖、过度消耗|体面的外表可能让维护成本被低估。看看什么才真正支撑你的独立。
星币十|长久的成果来自共同维护和经验传递。适合讨论资源如何被下一阶段使用。|代际分歧、基础松动|关于稳定的理解可能因人而异。核实长期安排里每个人的责任与意愿。
星币侍从|踏实的学习能把兴趣变成技能。选择一项能亲手完成的小练习。|拖延、不切实际|一直准备却难以开始。先完成一个粗糙的小样，让经验指出下一步。
星币骑士|稳定的节奏能够走得很远。把责任落实到可以持续执行的日常里。|停滞、僵化|熟练的流程开始失去效果。保留可靠的部分，试着调整其中一步。
星币王后|细致的照料让生活有了支撑。把自己的舒适和休息也放进安排里。|自我忽视、负担过重|照顾所有人的愿望可能超过了时间。让一项家务或责任得到分担。
星币国王|成熟的经营需要可靠的基础和长期眼光。让已有资源服务真正重视的生活。|执着得失、保守|过度看重可量化的成果会漏掉别的价值。把时间、信任和自由一起纳入考虑。`.split(`
`).map((l,o)=>{const[c,s,u,h]=l.split("|");if(Ha[o]?.name!==c||!h)throw Error("牌义编号不符 "+c);return{up:s,shadow:u,down:h}}),zl=l=>l.rev?Ml[l.id].down:Ml[l.id].up,Di=l=>l.rev?Ml[l.id].shadow.split("、"):Ha[l.id].keywords,Ri=l=>l.rev?Ha[l.id].down:Ha[l.id].up,qs=l=>Ns.themes[l.id][+l.rev],Al=l=>"「"+qs(l)+"」";function iu(l,o){return Te(l,o.pos).label}function ou(l,o){const c=Ha[o.id],s=Te(l,o.pos),u=Ns.leads[l.spreadId]?.[o.pos-1],h=Ns.exchanges[c.suit]?.[o.pos-1],f=u?u.replace(/\*| [AB](?= )/g,g=>g==="*"?qs(o):" "+(g===" A"?l.a||"A":l.b||"B")):`从${Al(o)}的角度看「${s.label}」。`,y=l.spreadId==="relation3"&&h?h:s.prompt;return{...o,label:s.label,meaning:zl(o),focus:f+y,practice:Ri(o)}}const l8=["回想最近的一次相处，哪些是你亲眼看见的，哪些还需要向对方确认？","如果只给自己一周，什么变化能证明你确实前进了一点？","把时间、精力和金钱放在一起看，哪一项最需要留出余量？","彼此的期待里，有哪一点还没有被清楚地说出来？","暂时放下别人对你的期待，你还愿意保留哪一个愿望？","两条路各需要你放弃什么？哪一种代价你愿意承担？"];function su(l,o){return/时间|多久|哪天|几时|什么时候|何时/.test(l)?"与其猜一个日期，可以先约定回看的时间，看看那时出现了什么新迹象。":/怎么想|爱我|喜欢我|对方|想我|心里有/.test(l)?"牌面无法替对方表态。找一句对方真正说过的话，再把仍想知道的部分直接问出来。":/分手|复合|重来|挽回/.test(l)?"先辨认让你想回头的那份需要。要再试一次，之前的分歧里哪些已经有了新解法？":/考试|上岸|学习|成绩|备考/.test(l)?"挑一道最近反复出错的题，标出最先卡住的步骤，明天再独立做一遍。":/工作|面试|求职|跳槽|升职|转行/.test(l)?"找一个具体的岗位要求，对照自己已经做过的事情。还缺少的部分，哪一项可以先试做？":/钱|收入|开支|投资|预算|买/.test(l)?"把确定的资源和仍在期待的收入分开记录，再看哪些条件需要查证。":/沟通|联系|开口|聊天|告诉|表白/.test(l)?"先把最想表达的内容写成一句话，确认它既说清了自己的感受，也给对方留下了回应的空间。":/成功|会不会|能否|能不能|结果|可能吗|可以吗/.test(l)?"先说清什么算是你期待的结果。现在有什么迹象支持它，又有哪些迹象提醒你调整方向？":l8[Le.indexOf(o)]||""}function i8(l){const o=yt(l.spreadId),c=l.selected.map(Al),[s,u,h,f,y]=c,g=l.a||"路线 A",m=l.b||"路线 B";return{one:`今天可以从${s}出发。${zl(l.selected[0])}`,becoming:`把${s}看作正在发生的变化，${u}则给它一个落脚点。今天的一个小选择，可以怎样支持这个方向？`,timeline:`过去的${s}，在今天换成了怎样的模样？现在更需要留意${u}。沿着当前的节奏走下去，${h}可能会成为下一处转折。`,three:`从${s}看眼前的处境。感到受阻时，先看看${u}这一面是否被忽略。最后一张牌把注意力带回${h}，这里或许有一个能先改变的细节。`,mind:`脑海里浮现的是${s}，心里的反应却和${u}有关。把两者都考虑进去，试着从${h}找到一个行动。`,cause:`表面的问题和${s}相连。透过这一层，还有${u}值得核实。接下来可以围绕${h}做一次小尝试。`,diamond:`从${s}出发，你自身的${u}和环境里的${h}正在互相影响。如果条件不变，接下来值得观察${f}。`,relation3:`用${s}理解自己的需要，用${u}回看对方实际的言行。把这两个角度放在同一次互动里，${h}会怎样影响你们接下来的回应？`,relation5:`你在意的${s}和对方表现出的${u}之间，还有哪些理解需要核实？从最初的${h}走到今天的${f}，下一次互动可以留心${y}。`,mirror:`从${s}和${u}看双方如何理解彼此，再用${h}与${f}核对实际说过的话。关于${y}和${c[5]}，哪些期待值得当面确认？`,branches:`两条路都要面对${s}。选择「${g}」，路上先留心${u}，往后再看${f}。选择「${m}」，先看${h}，再衡量${y}。哪条路更符合你想过的日常？`,compass:`${s}是出发点，${u}是你想抵达的地方。用${h}作为共同标准，比较「${g}」里的${f}和「${m}」里的${y}。`,career:`理想和路径分别指向${s}与${u}。可以借助${h}这方面的优势，向外寻找与${f}相关的支持，同时为${y}多做一点准备。`,job:`带着${s}去求职时，可能在${u}上卡住。用一段经历讲出${h}和${f}，下次行动围绕${c[5]}展开。`,horse:`从过去的${s}走到当下的${u}，眼前的变化与${h}有关。比较自己的${f}和外部的${y}，先处理${c[5]}这道障碍，再观察${c[6]}。`,celtic:`${s}与${u}在中心交叉。把深处的${h}与想达成的${y}对照，再看看自己和环境各自的影响。最后的${c[9]}是一种条件下的走向。`,waite:`指示牌「${Ha[l.sign]?.name}」代表你选择聚焦的人或事。${s}是此刻的氛围，${u}是横在其中的挑战。沿着${c[4]}和${c[5]}的变化，看${c[9]}能否统合其他线索。`,season:`这一季的中心是${y}。行动上留意${s}，感受上辨认${u}。需要判断时，再把${h}与手里的资源${f}放在一起看。`,monthly:`上个月，${s}提供了帮助，${u}可能让你多花了力气。把${h}的经验带进这个月，给${f}留一块时间。`,newmoon:`先放下与${s}有关的旧负担。看见此刻的${u}，再把${h}当作新月里的一颗种子。可以借助${c[5]}，从${y}试起。`,fullmoon:`从${s}回看已有的成果，${u}提醒你身在何处。这次的新发现是${h}。尝试通过${y}松开已经不适合的${f}。`,houses:`从第一宫的${s}认识自己，再看第七宫的${c[6]}如何在关系中浮现。第四宫的${f}与第十宫的${c[9]}之间，生活和事业怎样彼此支持？`,yearplan:`去年留下了${s}与${u}。带着${h}的愿望，看看怎样借助${f}来面对${y}。接下来的一年，可以用${c[9]}提醒自己把精力放在哪里。`,wheel:`把中央的${c[12]}作为一年中的线索。从 ${l.month+1} 月的${c[l.month]}开始，三个月后再回看${c[(l.month+3)%12]}，感受这条线索如何变化。`}[o.id]||o.synthesis}function o8(l){const o=l.extra;if(!o)return;const c=l.selected.find(w=>w.pos===o.target),s=o.card,u=Te(l,c.pos),h=o.question,f=V0(l).filter(w=>w!==c.pos).map(w=>l.selected.find(S=>S.pos===w)),y=f.find(w=>h.includes(Ha[w.id].name))||f.find(w=>Ha[w.id].suit===Ha[c.id].suit)||f[0],g=s||c,m=Di(g),k=/其他牌|和.+牌.*关系|相互|一起看|联系起来|怎么连|组合/.test(h)&&y?`再看「${Ha[y.id].name}」带来的${Al(y)}。试着把两张牌放回同一件小事里，哪一面已经出现了，另一面还缺什么？`:/图像|画面|图案|象征|这幅画|细节|线索/.test(h)?`看一眼画面。${Ha[g.id].note}如果你也在这幅画里，你会站在哪里？`:/忽略|盲点|风险|注意|遗漏|小心/.test(h)?`特别留心「${m[0]}」。回想一次你以为事情已经有了结论的时刻，哪些是事实，哪些是当时的猜测？`:/先做|下一步|行动|具体|实际|怎么办|试一试/.test(h)?Ri(g):su(h,l.topic),v=s?`「${Ha[c.id].name}」提醒你留意${Al(c)}，补牌「${Ha[s.id].name}」把视角转向${Al(s)}。${zl(s)}`:`回到「${u.label}」的${Ha[c.id].name}。${zl(c)}`;return{...o,response:v+(k||u.prompt+Ri(s||c)),label:u.label}}function _s(l){if(l.shown!==l.selected.length||l.phase!=="summary")throw Error("请先完成解读");const o=yt(l.spreadId),c=V0(l).map(g=>l.selected.find(m=>m.pos===g)),s=c[0],u=o.id==="wheel"?s:c[c.length-1],h=o8(l),f=h?.card||u,y=su(l.question,l.topic)||(o.id==="one"?"今天哪一刻让你想起这张牌？也记下一处与它不同的地方。":Te(l,s.pos).prompt);return{key:l.key,created:l.created,spreadId:l.spreadId,mode:l.mode,topic:l.topic,question:l.question,a:l.a,b:l.b,sign:o.id==="waite"?l.sign:void 0,right:l.right,details:c.map(g=>ou(l,g)),summary:i8(l),reflection:y,action:Ri(f),extra:h,title:o.count===1?Ha[s.id].name+" · "+p0(s):o.name,heading:o.count===1?Di(s).join(" · "):iu(l,s)+"与"+iu(l,u)}}const s8={music:!0,voice:!0,motion:!0,quick:!1,reverse:!0,quality:"auto",rate:1,recover:!0,large:!1,familiar:!0,asides:!0},y0="moonseer.room.1";function r8(){const l={...s8};try{const o=JSON.parse(localStorage.getItem(y0+".prefs")||"{}");for(const c of Object.keys(l))typeof l[c]=="boolean"&&typeof o[c]=="boolean"&&Object.assign(l,{[c]:o[c]});["auto","full","lite"].includes(o.quality)&&(l.quality=o.quality),Number.isFinite(o.rate)&&o.rate>=.7&&o.rate<=1.4&&(l.rate=o.rate)}catch{}return l}function c8(l){try{return localStorage.setItem(y0+".prefs",JSON.stringify(l)),!0}catch{return!1}}function ru(l){try{return l?sessionStorage.setItem(y0+".game",JSON.stringify(l)):sessionStorage.removeItem(y0+".game"),!0}catch{return!1}}function u8(){try{const l=JSON.parse(sessionStorage.getItem(y0+".game")||"null");return n8(l)?l:null}catch{return null}}function f8(l,o,c,s,u){const h=_s(c?l:{...l,a:"",b:""}),f={...h,note:s.trim(),star:o?.star||!1,updated:Date.now(),withQuestion:c};return c||(f.question="",h.extra&&(f.extra={...h.extra,question:""})),u?.text&&(c||!u.private)&&(f.insight=u.text,f.privateInsight=u.private),f}function Ui(l){try{const o=l,c=yt(o.spreadId),s=y=>typeof y=="string"&&y.length<1e4,u=y=>Number.isInteger(y.id)&&!!Ha[y.id]&&typeof y.rev=="boolean";if(!(o&&/^[a-f\d]{32}$/.test(o.key)&&typeof o.key=="string"&&Number.isFinite(o.created)&&Number.isFinite(o.updated)&&[o.title,o.topic,o.heading,o.summary,o.action,o.reflection,o.note,o.question,o.a,o.b].every(s)&&(o.insight===void 0||s(o.insight))&&["daily","topic","free"].includes(o.mode)&&typeof o.star=="boolean"&&typeof o.withQuestion=="boolean"&&(o.sign===void 0||Number.isInteger(o.sign)&&Ha[o.sign])&&Array.isArray(o.details)&&o.details.length===c.count&&o.details.every(y=>u(y)&&c.drawOrder.includes(y.pos)&&[y.meaning,y.practice,y.label,y.focus].every(s))&&new Set(o.details.map(y=>y.pos)).size===c.count))return!1;const h=o.extra;if(h&&(!c.drawOrder.includes(h.target)||![h.response,h.label,h.question].every(s)||h.card&&(!c.allowClarifier||!u(h.card))))return!1;const f=o.details.map(y=>y.id);return h?.card&&f.push(h.card.id),o.sign!==void 0&&f.push(o.sign),new Set(f).size===f.length}catch{return!1}}let Os;function cu(){return Os||(Os=new Promise(l=>{try{const o=indexedDB.open(y0,1);o.onupgradeneeded=()=>o.result.createObjectStore("journal",{keyPath:"key"}),o.onsuccess=()=>l(o.result),o.onblocked=o.onerror=()=>l(null)}catch{l(null)}})),Os}function uu(){return JSON.parse(localStorage.getItem(y0+".journal")||"[]").filter(Ui)}async function d8(){const l=await cu();return(l?await new Promise((c,s)=>{const u=l.transaction("journal").objectStore("journal").getAll();u.onsuccess=()=>c(u.result.filter(Ui)),u.onerror=()=>s(u.error)}):uu()).sort((c,s)=>s.created-c.created)}async function h8(l,o){if(!l.every(Ui))throw Error("手记格式有误");const c=await cu();if(!c){const s=new Map(uu().map(u=>[u.key,u]));o&&s.delete(o);for(const u of l)s.set(u.key,u);localStorage.setItem(y0+".journal",JSON.stringify([...s.values()]));return}await new Promise((s,u)=>{const h=c.transaction("journal","readwrite"),f=h.objectStore("journal");o&&f.delete(o);for(const y of l)f.put(y);h.oncomplete=()=>s(),h.onabort=h.onerror=()=>u(h.error)})}async function m8(l,o){if(l.size>20*1024*1024)throw Error("请导入 20 MB 以内的备份");const c=JSON.parse(await l.text());if(c?.format!=="moonseer-1"||!Array.isArray(c.entries)||!c.entries.every(Ui))throw Error("请选择月见塔罗导出的手记备份");const s=new Set(o.map(u=>u.key));return c.entries.filter(u=>s.has(u.key)?!1:(s.add(u.key),!0))}function fu(l,o,c){if(location.origin==="https://appassets.androidplatform.net"&&window.MoonseerAndroid){window.MoonseerAndroid.saveFile(l,o,c);return}const s=URL.createObjectURL(new Blob([o],{type:c+";charset=utf-8"})),u=document.createElement("a");u.href=s,u.download=l,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(s),3e3)}function p8(l){const o=l.extra,c=l.sign===void 0?[]:["指示牌　"+Ha[l.sign].name+" · 朝"+(l.right?"右":"左")],s=o?[o.card?"补牌 · "+o.label:"追问 · "+o.label,...o.card?[Ha[o.card.id].name+"（"+p0(o.card)+"）"]:[],...o.question?[o.question]:[],o.response,""]:[],u=["月见塔罗 · "+l.title,gn(l.created,!0)+"  "+l.topic,...c,l.question,"",...l.details.map(h=>`${h.pos} · ${h.label}   ${Ha[h.id].name}（${p0(h)}）
${h.meaning}${h.focus}
${h.practice}
`),"综合解读",l.summary,"",...s,l.insight?`AI 补充解读
`+l.insight+`
`:"","值得想一想",l.reflection,"","可以试试",l.action,"","我的手记",l.note];fu("月见手记-"+gn(l.created)+"-"+l.key.slice(0,6)+".txt","\uFEFF"+u.join(`\r
`),"text/plain")}const Bi=[{name:"相遇",lines:[{start:.184,end:1.05,text:"晚上好，"},{start:1.269,end:2.14,text:"我是月见。"},{start:2.694,end:4.168,text:"在你抽牌之前，"},{start:4.495,end:5.478,text:"先在心里，"},{start:5.618,end:6.804,text:"想一个问题。"},{start:7.75,end:8.795,text:"想好了吗？"},{start:9.305,end:10.455,text:"我们开始吧。"}]},{name:"星星",lines:[{start:.431,end:1.284,text:"你抽到的，"},{start:1.513,end:2.488,text:"是星星。"},{start:3.11,end:3.45,text:"看，"},{start:3.951,end:6.086,text:"她把水倒进了河里，"},{start:6.386,end:7.498,text:"也留了一些，"},{start:7.647,end:8.966,text:"给脚下的土地。"},{start:9.64,end:10.227,text:"今天，"},{start:10.714,end:11.771,text:"记得给自己，"},{start:12.08,end:13.493,text:"也留一点温柔。"}]},{name:"女祭司",lines:[{start:.485,end:1.371,text:"这张牌，"},{start:1.55,end:2.722,text:"是女祭司。"},{start:3.31,end:5.047,text:"先让周围的声音，"},{start:5.656,end:6.83,text:"安静一会儿。"},{start:7.702,end:8.466,text:"你心里，"},{start:8.72,end:10.458,text:"那个最轻的声音，"},{start:10.832,end:11.78,text:"在说什么？"}]},{name:"愚者",lines:[{start:.432,end:2.09,text:"来看看这张牌，"},{start:2.714,end:3.328,text:"愚者。"},{start:4.188,end:5.895,text:"他站在悬崖边，"},{start:6.316,end:7.874,text:"手里还握着，"},{start:8.219,end:9.613,text:"一朵白玫瑰。"},{start:10.374,end:13.216,text:"如果只往前走一小步，"},{start:13.779,end:15.414,text:"你想试试什么？"}]}];let Z=window.THREE;function y8(){Z=window.THREE}const{sin:ca,cos:Ta,exp:Ye,max:Ua,min:_a,abs:$l,PI:Xa}=Math,oa=(l=0,o=0,c=0)=>new Z.Vector3(l,o,c),ga=(l,o=0,c=1)=>Ua(o,_a(c,l)),v8=l=>ga(l)**2*(3-2*ga(l)),Ma=(l,o,c)=>l+(o-l)*c,Vt=(l,o,c,s)=>Ma(l,o,1-Ye(-c*s)),ba=(l,o,c)=>v8((l-o)/(c-o)),qa=(l,o,c,s,u)=>ba(l,o,c)*ba(l,u,s),Hi=l=>new Promise((o,c)=>{new Z.TextureLoader().load(l,s=>{s.colorSpace=Z.SRGBColorSpace,s.anisotropy=4,o(s)},void 0,c)});function du(l,o=!1){const c={alpha:!0,antialias:!o,depth:!0,stencil:!1,powerPreference:"high-performance"};try{if(!Z||!("WebGL2RenderingContext"in window))return null;const s=l.getContext("webgl2",c);return s?new Z.WebGLRenderer({...c,canvas:l,context:s}):null}catch{return null}}function Li(){const o=document.createElement("canvas");o.width=96,o.height=96;const c=o.getContext("2d"),s=c.createRadialGradient(96/2,96/2,0,96/2,96/2,96/2);s.addColorStop(0,"rgba(0,0,0,1)"),s.addColorStop(.44,"rgba(0,0,0,.75)"),s.addColorStop(1,"rgba(0,0,0,0)"),c.fillStyle=s,c.fillRect(0,0,96,96);const u=new Z.Mesh(new Z.PlaneGeometry(2,2),new Z.MeshBasicMaterial({map:new Z.CanvasTexture(o),transparent:!0,depthWrite:!1}));return u.renderOrder=-5,u}function hu(l){l.add(new Z.HemisphereLight(16774887,9726056,1.14));const o=(c,s,u,h,f)=>{const y=new Z.DirectionalLight(c,s);y.position.set(u,h,f),l.add(y)};o(16770247,1.42,-.58,1,.65),o(16761721,1.66,-1,.46,-.9),o(10607103,.96,1,.5,-.45)}const wn={ready:1.14,timeout:10.6,hit:2.23,release:2.02,lower:1.14},vt={hitAt:1/0,frame:-1/0,x:0,y:0,size:0};function mu(){vt.hitAt=1/0,vt.frame=-1/0}function pu(l,o,c,s){const u=l.getBoundingClientRect();vt.x=u.left+o*u.width,vt.y=u.top+c*u.height,vt.size=Math.max(52,Math.min(108,u.width*114/1280)),vt.frame=s}function x8(l,o){const{hit:c,release:s,timeout:u}=wn,h=(l-o)*.001,f=c+s;if(l>=vt.hitAt)return Math.min(1,(c+(l-vt.hitAt)*.001)/f);const y=u-h,g=h<1.48?h:1.72-.24*Math.cos((h-1.48)*2.06);return(y<1.2?f-y:g)/f}const Yt={style:"gaze",since:-3e4,length:0,phase:"",timer:0},Ds=3.65,g8={left:3.52,right:3.52,wave:Ds,wink:3.21,nod:2.76,shake:2.94,smile:3.53,gaze:4.3,warm:4.2,gentle:5.4,curious:3.38,palm:2.95};function Xe(l){clearTimeout(Yt.timer);const o=document.getElementById("reader");if(!l){Yt.length=0,o?.removeAttribute("data-expression");return}Yt.style=l,Yt.since=performance.now(),Yt.length=g8[l],Yt.phase=document.querySelector("#room")?.dataset.phase||"",o&&(o.dataset.expression=l),Yt.timer=window.setTimeout(()=>o?.removeAttribute("data-expression"),Yt.length*1e3)}function b8(l,o){const c=(l-Yt.since)/1e3;if(!Yt.length||c<0||c>Yt.length||o!==Yt.phase)return;const s=qa(c,0,.39,Yt.length-.78,Yt.length),u=S=>Yt.style===S?s:0,h=u("wink")*qa(c,1.63,1.84,2.075,2.38),f=(u("right")-u("left"))*qa(c,.12,.65,1.96,2.92),y=u("warm")+u("smile")+u("wave")+u("wink"),g=u("nod")*(qa(c,.22,.58,.64,.99)+.68*qa(c,1.06,1.36,1.46,1.98)-.11*qa(c,1.61,1.98,2.15,2.49)),m=u("shake")*ca((c-.29)*6.45)*ba(c,2.6,1.55),k=u("gentle"),v=u("curious"),w=ga(u("left")+u("right")+u("gaze")+u("wink")+u("wave")+u("nod")+u("shake")+u("smile"));return{wink:h,steady:w,smile:ga(y*.92+u("palm")*.53+u("gaze")*.42+.2*k),nod:g+.51*k*qa(c,.4,.78,.82,1.36),tilt:u("wink")*.77+u("wave")*.52+u("smile")*.48+v*.62-k*.27,turn:1.18*f+.82*m+u("palm")*.31*qa(c,.32,.7,1.22,1.86),lean:u("gaze")*.9+u("wave")*.22+k*.85+v*.58,brow:v*.22+y*.08+k*.105,quiet:k,narrow:y*(.082+.044*Ta(c*4.6))}}const w8={five:wn.timeout,welcome:3.9,invite:2.46,topic:2.3,listen:3.3,write:2.25,think:2.8,explain:2.85,look:1.7,present:2.65,read:2.8,finish:3.4,greet:2.8,cat:2.3,pet:3,idle:3.75,speak:2.75},C={phase:"",entered:0,action:"welcome",began:0,duration:0,variant:0,aimX:0,aimY:0,work:"draw",moved:-1e4,dwell:1,reachX:0,reachY:0,fromX:0,fromY:0,cut:.5,hidden:!1,still:!1,lite:!1,voice:!1,started:0,eyesX:0,eyesY:0,nod:0,tilt:0,smile:0,attention:0,turn:0,lean:0,twist:0,blink:0,handX:0,handY:0,opening:0,gaze:0,pulse:0,kittyAt:-1e4,kittyTouch:-1e4,kittyPaw:-1e4,kittyX:.8,kittyY:.57,kittyWake:-1e4,lastInput:0,hover:"",pointerX:0,pointerY:0,moveAt:-1e4,quietUntil:0,quiet:!1,wink:0,brow:0,soft:0,squint:0,follow:0};function S8(l){if(C.phase===l)return;Xe(),mu();const o={home:"welcome",talk:"greet",meeting:"greet",question:"listen",spread:"explain",reveal:"present",read:"read",summary:"finish"}[l];C.phase=l,C.entered=performance.now(),C.moveAt=-1e4,C.hover="",o&&Qa(o),(l==="draw"||l==="extra")&&Yi("draw",1300),(l==="cut"||l==="shuffle")&&(C.cut=.5)}const Rs=l=>{const o=l.getBoundingClientRect();return[o.left+o.width*.5,o.top+o.height*.5]};function Yi(l,o,c,s){const u=C;u.work=l,u.moved=performance.now(),u.dwell=o,c&&([u.reachX,u.reachY]=Rs(c)),s&&([u.fromX,u.fromY]=Rs(s))}function Qa(l,o,c=0){const s=C,u=performance.now();if(mu(),s.action=l,s.began=u,s.duration=l==="speak"&&c===2?Ds:w8[l],s.variant=c,s.aimX=s.aimY=0,o){const[h,f]=Rs(o);s.aimX=h/innerWidth,s.aimY=f/innerHeight}l!=="idle"&&l!=="speak"&&(s.lastInput=u),s.quietUntil=u+s.duration*1e3}function Us(l){return C.action==="five"&&C.phase==="talk"&&!C.hidden&&!C.still&&!C.quiet&&!document.hidden&&l-C.began>=wn.ready*1e3&&C.quietUntil-l>wn.lower*1e3&&!Number.isFinite(vt.hitAt)&&l-vt.frame<480&&vt.frame>=C.began}function k8(){const l=performance.now();return Us(l)?(vt.hitAt=C.lastInput=l,C.duration=(l-C.began)*.001+wn.release,C.quietUntil=l+wn.release*1e3,C.kittyWake=l,Xe("smile"),!0):!1}const yu=[{at:4.02,action:"topic"},{at:7.56,action:"listen"}];let v0,Bs=0;function j8(l,o){l!==C.voice&&(C.voice=l,C.started=performance.now(),v0=l?o:void 0,Bs=v0?yu.filter(c=>c.at<v0.currentTime).length:0,v0&&C.phase==="home"?v0.currentTime<.35&&Qa("welcome"):l&&C.started-C.began>680&&C.started>=C.quietUntil&&Qa("speak"))}let vu=!1,El=0,xu=0,gu=0,bu=0;function M8(){if(vu)return;vu=!0;const l=C,o=s=>{if(l.hidden||l.still||!(s instanceof Element))return;const u=s.closest("[data-mode],.topics button,.setup .spot,.dots button,.display-card,.fan-card,.kitty-hit,.say-hello,.table-controls input");if(!u){l.hover="";return}const h=u.getAttribute("aria-label")||u.dataset.mode||u.textContent||u.className;if(h===l.hover)return;l.hover=h;const f=performance.now();if(u.matches(".fan-card:not(:disabled)")&&(l.kittyWake=f),u.dataset.mode){Qa("invite",u,u.dataset.mode==="daily"?-1:u.dataset.mode==="free"?1:0);return}f-l.began<370||u.matches(".topics button,.setup .spot,.dots button,.display-card")&&Qa("look",u)};addEventListener("pointerover",s=>{s.pointerType==="mouse"&&l.moveAt>=l.entered&&o(s.target)}),addEventListener("focusin",s=>{s.target instanceof Element&&s.target.matches(":focus-visible")&&o(s.target)}),addEventListener("pointermove",s=>{l.hidden||l.still||s.pointerType==="touch"||(s.pointerType==="mouse"&&l.moveAt<l.entered&&o(s.target),l.moveAt=performance.now(),l.pointerX=s.clientX,l.pointerY=s.clientY)},{passive:!0}),addEventListener("focusin",s=>{!Us(performance.now())&&s.target?.matches("#question,#talk-message,.consult textarea")&&Qa("write",s.target)}),addEventListener("input",s=>{const u=s.target;u?.matches("#question,#talk-message,.consult textarea")&&((l.action!=="write"||performance.now()-l.began>2300)&&Qa("write",u),l.lastInput=performance.now())}),addEventListener("click",s=>{const h=s.target?.closest("button");!h||l.hidden||(h.matches(".topics button")&&Qa("topic",h),h.matches(".setup .spot,.setup .dots button,.bookmarks button,.setup .reverse-switch button")&&Qa("explain",h),h.matches(".chapters button,.report .spread-row button")&&Qa("look",h),h.matches(".consult .question-hints button")&&Qa("listen",h))});const c=s=>{if(document.hidden||l.hidden||l.still){El=s,window.setTimeout(()=>requestAnimationFrame(c),140);return}if(["draw","shuffle","cut","extra"].includes(l.phase)){El=s,window.setTimeout(()=>requestAnimationFrame(c),85);return}if(l.lite&&s-El<31){requestAnimationFrame(c);return}const u=ga((s-El)*.001,0,.08);El=s;const h=s/1e3,f=l.phase==="read"||l.phase==="reveal";if(v0&&l.phase==="home"){const N=yu[Bs];N&&v0.currentTime>=N.at&&(Bs++,(s>l.quietUntil||l.action==="welcome")&&(Qa(N.action),l.duration/=v0.playbackRate,l.quietUntil=s+l.duration*1e3))}else if(s>l.quietUntil){if(l.voice&&s>bu)Qa("speak",void 0,gu++%3-1),bu=s+3800+Math.random()*1750;else if(l.action==="write"&&s-l.lastInput>850)Qa("think");else if(s>xu&&s-l.lastInput>8500&&!l.voice){const N=gu++%4;Qa("idle",void 0,N),xu=s+10500+Math.random()*6200}}const y=(s-l.began)/1e3,g=qa(y,0,.32,l.duration-.68,l.duration),m=b8(s,l.phase),k=m?.steady||0,v=l.action,w=v==="five",S=(s-vt.hitAt)*.001,b=w?.55*qa(y,.1,.48,.77,1.31):0,p=v==="cat"||v==="pet",E=v==="write"||v==="think",A=!!l.aimX,M=v==="present"||v==="read"||v==="speak"&&f,T=innerWidth<=850?innerWidth>innerHeight&&innerHeight<=560?.202:.5:f?.187:l.phase==="question"||l.phase==="spread"||l.phase==="summary"?.245:l.phase==="talk"?.263:l.phase==="meeting"?.67:.5,q=l.phase==="home"?.25:.31,O=ba(s-l.moveAt,2500,900)*(l.voice?.12:1)*(1-g*.8)*(1-k),_=ga((l.pointerX/innerWidth-T)*2.5,-1,1)*.66*O,H=ga((q-l.pointerY/innerHeight)*1.7,-.72,.45)*.59*O,U=l.kittyX-T,Y=A?ga((l.aimX-T)*2,-.93,.93):M?.82:E?.76:p?Math.tanh(U*6.4):v==="explain"?.82:b,I=p?-.6:M?-.415:A?ga((q-l.aimY)*1.1,-.48,.33):v==="welcome"?-.19:E?-.41:v==="idle"?-.28:-.42*b,J=g*(M||v==="topic"||v==="welcome"?1-ba(y,l.duration*.48,l.duration*.75):1)*(1-k),G=(m?.nod||0)+(w?.71*qa(S,.06,.31,.35,.79):0)+(v==="topic"||v==="finish"||v==="greet"||v==="welcome"||v==="read"?(1-k)*(qa(y,.15,.58,.62,1.12)-.22*qa(y,.78,1.13,1.21,1.6)):0);l.wink=m?.wink||0,l.squint=m?.narrow||0,l.brow=m?.brow||0,l.soft=Vt(l.soft,m?.quiet||0,u,6),l.follow=Vt(l.follow,p?J:0,u,9);const F=ga((l.kittyY-q)*1.18,.25,.59),K=(m?.turn||0)*.19;l.eyesX=Vt(l.eyesX,ga(_+Y*J+K+ca(h*.82)*.034,-.95,.95),u,18),l.eyesY=Vt(l.eyesY,ga(H+(p?-F-.17:I)*J-G*.21,-.77,.35),u,19),l.nod=Vt(l.nod,G,u,10);const L=(w?.46-.79*qa(S,0,.18,.26,.76):E?.8:v==="listen"||v==="greet"?1:v==="finish"?-.42:p?.89:M?.45:0)*g;l.lean=Vt(l.lean,m?.lean?Ua(L,m.lean):L,u,4),l.turn=Vt(l.turn,_*.66+Y*J+(m?.turn||0),u,p?4.7:6.2),l.tilt=Vt(l.tilt,(m?.tilt||0)+(1-k)*g*(p?-.83:E||v==="listen"?.71:v==="idle"?ca(h)*.52:v==="topic"?.4:0),u,4.3),l.smile=Vt(l.smile,Ua(m?.smile||0,g*(w?.75:p?.87:v==="greet"||v==="finish"?.94:v==="welcome"||v==="speak"?.54:.05))*(1-.71*l.soft),u,7),l.attention=Vt(l.attention,g*(E||M?.65:v==="listen"?.5:0),u,5.8),l.blink=G>.76?ca((G-.76)/.24*1.68)*.57:0;const $=document.getElementById("breathe");if($&&!l.lite&&document.getElementById("reader")?.dataset.joined)$.style.transform&&($.style.transform="");else if($){const N=1+.042*l.lean+.0036*ca(h*1.39);$.style.transform=`translate3d(${(l.turn*1.05+l.tilt*.35).toFixed(3)}%,0,0) rotate(${(l.turn*1.42+l.tilt*.95).toFixed(3)}deg) scale(${N.toFixed(4)})`}requestAnimationFrame(c)};requestAnimationFrame(c)}function Xi(l,o=!1){const c=Uint8Array.from(atob(l),s=>s.charCodeAt(0));return o?new Uint16Array(c.buffer):new Float32Array(c.buffer)}const Tl=l=>Ye(-l*l),wu=oa(0,0,1);function Hs(l,o,c=0){const s=l.clone().normalize(),u=s.clone().cross(o);u.lengthSq()<1e-8&&u.set(1,0,0),u.normalize();const h=u.clone().cross(s);return new Z.Quaternion().setFromRotationMatrix(new Z.Matrix4().makeBasis(u,s,h)).multiply(new Z.Quaternion().setFromAxisAngle(oa(0,1,0),c))}const Gi=[1.145,1.112,1.134,1.16,1.046],Su=[.924,.935,.919,.92,.97];function z8(l){const o=new Z.BufferGeometry;for(const[v,w,S]of[["position",l.p,3],["normal",l.n,3],["uv",l.uv,2],["skinIndex",l.j,4],["skinWeight",l.w,4]])o.setAttribute(v,new Z.BufferAttribute(Xi(w,v==="skinIndex"),S));o.setIndex(new Z.BufferAttribute(Xi(l.i,!0),1));const c=l.pivots.map(v=>oa().fromArray(v));c[0].set(0,0,0);const s=c.map(v=>v.clone()),u=[oa(30,154,-34),oa(-6,165,-33),oa(-36,153,-29),oa(-54,122,-27),oa(61,88,-54)];for(let v=0;v<5;v++){const w=2+v*3;for(let S=1;S<=2;S++)s[w+S].lerpVectors(c[w],c[w+S],Gi[v])}const h=o.attributes,f=oa(),y=oa(),g=oa(),m=oa(),k=new Float32Array(h.position.count*4);for(let v=0;v<h.position.count;v++){f.fromBufferAttribute(h.position,v);const w=h.skinIndex.getX(v);let S=0,b=0,p=0,E=0;if(w>=2){const M=Math.floor((w-2)/3),T=2+3*M;let q=1e8;for(let H=0;H<3;H++){const U=c[T+H],Y=H===2?u[M]:c[T+H+1],I=m.subVectors(Y,U),J=ga(y.subVectors(f,U).dot(I)/I.lengthSq(),H===0?-.6:0,H===2?1.3:1);y.copy(U).addScaledVector(I,J);const G=y.distanceToSquared(f);G>=q||(q=G,S=H+J,g.subVectors(f,y),b=g.dot(m.cross(M===4?oa(1,0,.25):wu).normalize()))}p=ba(S,-.06,M===4?1.12:.59);const O=Ma(1,Su[M],ba(S,.18,2.5)),_=.027*(Tl((S-1)/.17)+.72*Tl((S-2)/.18));f.lerpVectors(c[T],f,1+(Gi[M]-1)*p).addScaledVector(g,p*(O+_-Gi[M])),E=.09*Tl((S-.22)/.37)*ga(Math.abs(b)/9)}const A=ba(f.z,-2,8)*ba(f.y,6,35)*ba(f.y,96,72);if(A>0)for(let M=2;M<12;M+=3){const T=c[M].x*Ma(.37,1,f.y/c[M].y)-2.5*(1-f.y/95);f.z+=A*(.62*Tl((f.x-T)/3.6)-.19*Tl((f.x-T+4)/2.8))}h.position.setXYZ(v,f.x,f.y,f.z),k.set([b,S,p,E],v*4)}return o.setAttribute("detail",new Z.BufferAttribute(k,4)),{geometry:o,pivot:s}}function A8(l,o,c){return new Z.ShaderMaterial({uniforms:{pigment:{value:l},ringX:{value:o},opposite:{value:c}},vertexShader:`
    #include <common>
    #include <skinning_pars_vertex>
    attribute vec4 detail;
    varying vec3 N,P,S,world;
    varying vec4 info;
    varying vec2 st;
    void main(){
     P=position; S=normal; st=uv;info=detail;
     #include <skinbase_vertex>
     #include <beginnormal_vertex>
     #include <skinnormal_vertex>
     #include <begin_vertex>
     #include <skinning_vertex>
     N=normalMatrix*objectNormal;
     vec4 mv=modelViewMatrix*vec4(transformed,1.);
     world=(modelMatrix*vec4(transformed,1.)).xyz;
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
   uniform sampler2D pigment;
   uniform float ringX;
   varying vec3 N,P,S,world;
   uniform vec3 opposite[7];
   varying vec4 info;
   varying vec2 st;
   float g(float x){return exp(-x*x);}
   float contact(vec3 start,vec3 end,float size){
     vec3 d=world-start,b=end-start;
     vec3 delta=d-b*clamp(dot(d,b)/max(dot(b,b),.001),0.,1.);
     float r=length(delta);
     float falloff=max(0.,r-size);
     float light=dot(-delta/max(.1,r),normalize(vec3(-.48,.93,.49)));
     return exp(-falloff*.052)*(.54+.46*max(0.,light));
   }
   float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    vec3 n=normalize(N),v=vec3(0.,0.,1.);
    vec3 skin=pow(texture2D(pigment,st,1.15).rgb,vec3(.45455));
    float dorsal=smoothstep(-.21,.62,S.z),palm=(1.-info.z)*(1.-dorsal);
    vec2 p=P.xy+P.z*vec2(.32,.17);float x=P.x,y=P.y;
    float detail=1.-smoothstep(.53,2.1,length(fwidth(p)));
    float grain=noise(p*2.14)-.5,blush=noise(p*.19)-.5;
    float freckle=smoothstep(.84,1.,noise(p*1.32))*dorsal*detail;
    float j=info.y-.0014*info.x*info.x+.012*blush;
    float fold=fract(j+.49)-.5;
    float lines=g(fold*48.)+.56*g((fold+.062)*75.)+.48*g((fold-.071)*91.);
    float bend=g(fold*5.)*info.z;
    float palmLine=g((y-68.+.28*x+.005*x*x)*1.52)*g((x+12.)/28.)
       +g((y-51.-.27*x+.002*x*x)*1.4)*g(x/26.)
       +g((x-1.-.012*(y-37.)*(y-37.))*.84)*g((y-38.)/25.);
    float tendons=0.;
    for(int i=0;i<4;i++){
     float dx=x-vec4(24.,0.,-17.5,-34.5)[i]*(.37+.63*y/90.)+2.5*(1.-y/95.);
     tendons+=g(dx/2.6)-.59*g((dx+3.3)/2.1);
    }
    float mcp=g((y-89.+.004*x*x)*.095);
    float tone=.099*blush+.019*(noise(p*.62)-.5)+.052*grain*detail;
    skin=mix(skin,vec3(.825,.553,.408),.38);
    skin+=vec3(.045,-.022,-.018)*(bend+mcp*.77+smoothstep(2.42,3.,j)*info.z);
    skin+=vec3(.041,.008,.019)*palm;
    skin+=vec3(.026,.023,.018)*tendons*dorsal*g((y-55.)/30.);
    skin*=1.+tone*.51-.092*freckle-info.w-.075*palmLine*palm
           -(.082+.027*detail)*lines*info.z*(1.-smoothstep(2.21,2.54,j));
    skin*=1.-.23*g((x-ringX)/9.)*g((y-107.)/7.5)-.18*smoothstep(4.,33.,-y);
    vec3 key=normalize(vec3(-.57,.8,.69)),fill=normalize(vec3(.66,.55,.62)),side=normalize(vec3(-.91,.25,-.39));
    float warm=max(0.,dot(n,key)*.79+.21);
    float bright=max(0.,dot(n,fill));
    float rim=pow(max(0.,dot(side,n)),2.);
    float shine=pow(max(0.,dot(n,normalize(key+v))),23.);
    float graze=pow(1.-max(0.,n.z),3.);
    vec3 color=skin*(vec3(.48,.404,.38)+vec3(.45,.428,.39)*warm+vec3(.12,.144,.17)*bright);
    color+=vec3(.087,.069,.05)*shine*(1.+grain*detail)+rim*vec3(.29,.159,.078);
    color+=graze*vec3(.089,.075,.069)+pow(max(0.,dot(n,vec3(.89,.25,-.37))),3.)*vec3(.07,.13,.2);
    float shadow=contact(opposite[0],opposite[1],26.);
    shadow=max(shadow,contact(opposite[0],opposite[2],23.));
    for(int i=3;i<=6;i++){
      vec3 root=mix(opposite[1],opposite[2],float(i-3)/3.);
      shadow=max(shadow,contact(root,opposite[i],10.));
    }
    color*=vec3(.93,.92,.90)*mix(vec3(1.),vec3(.42,.33,.25),shadow);
    color*=.66+.34*smoothstep(0.,43.,world.y);
    gl_FragColor=vec4(color,1.);
   }`})}function $8(l){const o=new Z.ShaderMaterial({side:Z.DoubleSide,vertexShader:`varying vec3 N;varying vec2 st;
    void main(){N=normalMatrix*normal;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;varying vec2 st;
    void main(){
     vec3 n=normalize(N);if(n.z<0.)n=-n;
     float edge=smoothstep(.74,1.,abs(st.x));
     float tip=smoothstep(.771,.862,st.y+.065*st.x*st.x);
    vec3 base=mix(vec3(.635,.37,.315),vec3(.804,.55,.474),st.y);
    base=mix(base,vec3(.92,.741,.633),.61*tip);
     base+=.073*(1.-smoothstep(.0,.163,st.y+st.x*st.x*.23));
     base*=.86+.14*smoothstep(0.,.11,st.y)-.13*edge;
     vec3 L=normalize(vec3(-.55,.76,.95));
     vec3 r=reflect(vec3(0.,0.,-1.),n);
     float glint=pow(max(0.,dot(r,L)),21.)+.38*pow(max(0.,dot(r,normalize(vec3(.65,.75,.44)))),32.);
    vec3 c=base*(.56+.4*max(0.,dot(L,n))+.11*n.z)+glint*vec3(.33,.3,.275);
     gl_FragColor=vec4(c,1.);
    }`});return[4,7,10,13,16].map((c,s)=>{const u=[],h=[],f=[],[y,g,m,k,v,w,S]=[[-1.08,10.4,27.35,4.83,2.54,.79,-.17],[.04,10,26.55,4.92,2.28,1.34,-.048],[-1.86,10.9,27.68,4.68,2.19,1.52,-.12],[-.95,7.6,21.48,3.88,2.5,1.99,-.07],[-3.32,9.5,27.74,5.84,.13,-4.11,-.135]][s],b=Gi[s],p=Su[s],E=16,A=22;for(let q=0;q<=A;q++)for(let O=0;O<=E;O++){const _=q/A,H=2*O/E-1,U=1-Math.sqrt(Ua(0,1-H*H)),Y=Ma(g+2.62*U,m-1.6-(3.5*U+1.56*H*H),_),I=(k-.83*_*_)*H,J=ga((Y-g)/(m-g)),G=Ma(v,w,J)+.52-1.29*H*H+I*S-.72*ba(_,.79,1)-.2*(1-ba(_,0,.075));u.push((y+I)*p,Y*b,G*p-.18),h.push(H,_);const F=q*(E+1)+O;q<A&&O<E&&f.push(F,F+1,F+E+1,F+1,F+E+2,F+E+1)}const M=new Z.BufferGeometry;M.setAttribute("position",new Z.Float32BufferAttribute(u,3)),M.setAttribute("uv",new Z.Float32BufferAttribute(h,2)),M.setIndex(f),M.computeVertexNormals();const T=Hs(l[c].clone().sub(l[c-1]),s===4?oa(1,0,.25):wu);return M.applyQuaternion(T),{g:M,polish:o,bone:c}})}function ku(){const l=[],o=[],c=[],s=[],u=[];function h(k,v,w,S,b,p=0){const E=l.length/3;k.rotateY(p),k.translate(w,S,b);const A=k.attributes;for(let M=0;M<A.position.count;M++)l.push(A.position.getX(M),A.position.getY(M),A.position.getZ(M)),o.push(A.normal.getX(M),A.normal.getY(M),A.normal.getZ(M)),c.push(A.uv.getX(M),A.uv.getY(M)),s.push(v);for(let M=0;M<k.index.count;M++)u.push(E+k.index.getX(M));k.dispose()}function f(k,v,w,S=1,b=0){const p=new Z.TorusGeometry(k,v,10,72);p.scale(1,S,1),p.rotateX(.5*Xa),h(p,b,0,w,0)}function y(k,v,w,S,b,p,E,A=2){h(new Z.SphereGeometry(1,S>2?22:9,S>2?15:6).scale(S,b,p),A,k,v,w,E)}function g(k,v,w,S){const b=(E,A,M)=>[k*ca(w)+E*Ta(w)+M*ca(w),A,v*Ta(w)-E*ca(w)+M*Ta(w)],p=new Z.TorusGeometry(5*S,.82*S,9,38).scale(1,1.24,1);h(p,0,...b(0,0,1.75*S),w),y(...b(0,0,.1),6.05*S,7.35*S,1.96*S,w,1),y(...b(0,0,1.33*S),4.51*S,5.66*S,3.31*S,w);for(let E=0;E<22;E++){const A=Xa*2*E/22;y(...b(5.97*S*ca(A),7.22*S*Ta(A),.78*S),.62*S,.68*S,.72*S,w,0)}for(const E of[-1,1])y(...b(0,E*8.2*S,.8*S),1.2*S,1.9*S,1.25*S,w,0),y(...b(0,E*8.15*S,1.5*S),.59*S,.83*S,1*S,w,2)}function m(){const k=new Z.BufferGeometry;return k.setIndex(u),k.setAttribute("position",new Z.Float32BufferAttribute(l,3)),k.setAttribute("normal",new Z.Float32BufferAttribute(o,3)),k.setAttribute("uv",new Z.Float32BufferAttribute(c,2)),k.setAttribute("alloy",new Z.Float32BufferAttribute(s,1)),k}return{stone:y,plaque:g,part:h,hoop:f,geometry:m}}function E8(){const{hoop:l,plaque:o,stone:c,geometry:s}=ku();l(9.05,.89,-1,1.058),l(9,.82,1.12,1.065),l(9.05,.89,0,1.061,1),o(8.7,9.4,0,1.12);for(let u of[-1,1])for(let h=0;h<3;h++){const f=u*(.82+.22*h);c(9*ca(f),0,8.57*Ta(f),1.17,1.53,1.42,f,0),c(9.79*ca(f),0,9.36*Ta(f),.73,.97,.8,f)}return s()}function T8(){const{part:l,hoop:o,plaque:c,stone:s,geometry:u}=ku();l(new Z.CylinderGeometry(28.55,29.18,12.3,70,1,!0).scale(1,1,.822),1,0,0,0);for(const h of[-1,1]){o(29,1.03,h*6.1,.831),o(29.4,.51,h*8.91,.837),o(29.7,.55,h*10.29,.837);for(let f=0;f<74;f++){const y=2*Xa*f/74;s(28.99*ca(y),h*4.15,23.96*Ta(y),.64,.64,.66,y,0)}}for(let h=0;h<8;h++){const f=2*Xa*h/8;c(29,23.83,f,h%2?.72:1.04);for(let y=0;y<2;y++){const g=f+Xa/8;s(29.2*ca(g),0,24*Ta(g),2.5-y,3.28-y,1.06+y*.5,g,y?2:0)}}return u()}function C8(){const l=new Z.ShaderMaterial({vertexShader:`attribute float alloy;varying vec3 N;varying vec2 st;varying float kind;
   void main(){N=normalMatrix*normal;st=uv;kind=alloy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 N;varying vec2 st;varying float kind;
   float g(float x){return exp(-x*x);}
   void main(){
    vec3 n=normalize(N),r=reflect(vec3(0,0,-1),n);
    float rim=1.-abs(n.z);
    float l=dot(n,normalize(vec3(-.61,.71,.75)));
    float spec=g((r.y-.51)*5.)*(.45+.55*r.z)+.75*g((r.y+.54)*11.)+.26*g((r.x+.15)*13.);
    float glint=pow(max(0.,dot(r,normalize(vec3(-.58,.62,.68)))),36.);
    float grain=.03*sin(st.x*646.+sin(74.*st.y))*sin(st.y*461.);
    vec3 c;
    if(kind>1.5){
     float moon=g((r.x-r.y*.73-.16)*2.6);
     c=mix(vec3(.07,.16,.24),vec3(.71,.8,.88),(.54+.34*l-.35*rim));
     c+=moon*vec3(.17,.21,.24)+vec3(.11,.17,.2)*g((n.y+.57)*3.)+.13*spec;
     c+=.18*vec3(.73,.52,.32)*pow(rim,1.6);
    }else{
     c=vec3(.89,.6,.29)*(.52+.24*l+grain+.23*r.y)+vec3(.84,.722,.48)*spec;
     c+=vec3(.33,.2,.09)*g((rim-.75)*7.);
     if(kind>.5)c*=.54+.17*cos(st.x*169.64+sin(st.y*12.56)*3.1);
    }
    gl_FragColor=vec4(c*.84+glint*vec3(.94,.9,.85),1.);
   }`}),o=E8(),c=T8();return()=>({ring:new Z.Mesh(o,l),bracelet:new Z.Mesh(c,l)})}const Ls=Math.atan(.19),Sn=oa(0,4,-88),ju=oa(1,0,0),Cl=oa(210,314.16,-253.23).applyAxisAngle(ju,-Ls).add(Sn),Mu={upper:341,fore:298};function N8(l){l.up.set(0,1,0),l.position.set(0,950,5e3).add(Sn),l.lookAt(Sn),l.updateProjectionMatrix()}function Ys(l,o,c,s=-1){const u=l.attributes.position.array,h=new Z.BufferAttribute(new Float32Array(u.length),3).setUsage(Z.DynamicDrawUsage),f=h.array;l.setAttribute("normal",h);const y=o+1,g=s>=0,m=g?1:-1,k=new Int32Array((c+1)*y*4);let v=0;for(let w=0;w<=c;w++)for(let S=0;S<=o;S++){const b=w*y+S;k[v++]=3*(g&&S===0?b+o-1:b-_a(S,1)),k[v++]=3*(g&&S===o?b-o+1:b+_a(o-S,1)),k[v++]=3*(w===0||g&&w===s+1?b:b-y),k[v++]=3*(w===c||g&&w===s?b:b+y)}return function(){for(let S=0,b=0;S<u.length;S+=3){const p=k[b++],E=k[b++],A=k[b++],M=k[b++],T=u[E]-u[p],q=u[E+1]-u[p+1],O=u[E+2]-u[p+2],_=u[M]-u[A],H=u[M+1]-u[A+1],U=u[M+2]-u[A+2],Y=q*U-O*H,I=O*_-T*U,J=T*H-q*_,G=m/Math.sqrt(Ua(1e-15,Y*Y+I*I+J*J));f[S]=Y*G,f[S+1]=I*G,f[S+2]=J*G}h.needsUpdate=!0}}const q8=Xa*2,Nt=80,Nl=114,Me=102,ql=l=>Ye(-l*l),zu=Array.from({length:Nt+1},(l,o)=>{const c=q8*o/Nt;return{a:c,s:ca(c),c:Ta(c),bias:1.3*Ta(2*c)+.63*ca(3*c+.5),weft:.41*ca(6*c+.5)+.21*Ta(11*c)}}),Vi=10,Xs=Vi+4,_8=()=>{const{upper:l,fore:o}=Mu,c=l+o-79,s=new Float32Array((Me+1)*(Nt+1)*Xs);for(let u=0;u<=Me;u++){const h=Ma(-67,c,u/Me),f=(h-l)/o,y=ba(h,10,116),g=ql((h-c+79)/69),m=4.15+8.45*g+5*y*(1-ba(f,-.4,.1));for(let k=0;k<=Nt;k++){const{a:v,bias:w,weft:S}=zu[k],b=(u*(Nt+1)+k)*Xs,p=h+15*w+7*ca(3*v+h*.019),E=v+.0026*h+.12*ca(h*.023+w),A=.69*Ta(7*E)+.31*ca(11*E-.5*w)+.18*Ta(16*E),M=.72*ca(4*E-.83)+S,T=ql((h-c+42+12*w)/9),q=ql((h-c+51+13*w)/11);s[b]=A*m+4.86*M+5.9*(q-T)+2.4*ca(.051*h+5*v-1)*y,s[b+1]=2.21*S+2.34*g*A;for(let O=0;O<=Vi+1;O++){const _=p+14.4*(O/Vi-.5);s[b+2+O]=ca(_*.112)+.39*ca(_*.2+w)+.17*Ta(_*.267-1.2)}}}return s};let _l;function O8(l){return l.wrapS=Z.RepeatWrapping,new Z.ShaderMaterial({uniforms:{velvet:{value:l}},side:Z.DoubleSide,vertexShader:`
   attribute vec3 surface;
   varying vec2 st;varying vec3 N,warp;
   void main(){
    N=normalMatrix*normal;st=uv;warp=surface;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 st;varying vec3 N,warp;
   uniform sampler2D velvet;
   float g(float x){return exp(-x*x);}
   void main(){
    vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
    vec3 L=normalize(vec3(-.56,.76,.69)),rim=normalize(vec3(-.91,.44,-.26));
    vec3 a=pow(texture2D(velvet,st).rgb,vec3(.45455));
    float thread=smoothstep(.091,.37,a.r-.37*a.b);
    float key=clamp(.31+.69*dot(n,L),0.,1.);
    float blue=max(0.,dot(n,normalize(vec3(.94,.42,-.17))));
    float edge=pow(max(0.,dot(n,rim)),3.);
    float shine=pow(max(0.,dot(n,normalize(vec3(-.26,.53,.92)))),12.);
    float grazing=pow(1.-abs(n.z),2.);
    float weave=sin(2150.*st.y+1.7*sin(st.x*514.))*sin(st.x*1781.)*(1.-smoothstep(.0007,.0034,fwidth(st.x)));
    float fibre=clamp(a.b-.4*a.r,.0,.33);
    vec3 silk=vec3(.009,.031,.047)+vec3(.065,.47,.575)*fibre;
    silk*=.32+.88*key+.68*shine;
    silk+=vec3(.022,.114,.141)*(.64*shine+.45*grazing+.61*blue*blue);
    silk+=edge*vec3(.28,.16,.078)+blue*blue*blue*vec3(.026,.124,.196);
    silk+=weave*.009;
    vec3 gold=a*vec3(1.,.98,.92)*(.34+.68*key+.12*blue);
    gold+=vec3(.27,.194,.095)*(shine+edge+.24*grazing+weave*.19);
    gold+=vec3(.066,.086,.114)*pow(blue,6.);
    vec3 c=mix(silk,gold,thread);
    float braid=warp.y;
    vec3 piping=vec3(.72,.489,.24)*(.42+.48*key+.26*edge)+vec3(.56,.41,.22)*shine;
    c=mix(c,piping,braid);
    c*=warp.x*(1.-.29*warp.z);
    gl_FragColor=vec4(c,1.);
   }`})}class D8{constructor(){Ss(this,"count",27);Ss(this,"nodes",Array.from({length:this.count},()=>({p:oa(),v:oa(),goal:oa(),start:oa(),free:0})));Ss(this,"last",-1)}advance(o){const c=o-this.last,s=this.last<0||c<=0||c>.23;this.last=o;const u=s?1:Math.ceil(c*120),h=c/u,f=oa(),y=oa(),g=oa(),m=oa(),k=oa();for(let v=1;v<=u;v++)for(let w=0;w<this.count;w++){const{p:S,v:b,start:p,goal:E,free:A}=this.nodes[w];if(s||A<.001){b.setScalar(0),S.copy(E);continue}const M=k.lerpVectors(p,E,v/u),T=23-10*A;f.subVectors(M,S).multiplyScalar(T*T),f.y-=910*A;const q=this.nodes[w-1],O=this.nodes[w+1];y.subVectors(q.p,q.goal),g.subVectors(O.p,O.goal),y.add(g).addScaledVector(S,-2).addScaledVector(E,2),f.addScaledVector(y,145),b.addScaledVector(f,h).multiplyScalar(Ye(-h*(27-11*A))),S.addScaledVector(b,h),m.subVectors(S,M).clampLength(0,15*A),S.copy(M).add(m)}for(const v of this.nodes)v.start.copy(v.goal)}offset(o,c){const s=ga(o)*(this.count-1),u=Math.floor(s),h=_a(this.count-1,u+1),f=this.nodes[u],y=this.nodes[h];return c.subVectors(f.p,f.goal).multiplyScalar(1-s+u).addScaledVector(y.p,s-u).addScaledVector(y.goal,u-s)}}function R8(l){_l??=_8();const o=new Z.BufferGeometry,c=new D8,s=(Nt+1)*(Nl+1),u=[],h=new Z.BufferAttribute(new Float32Array(s*3),3).setUsage(Z.DynamicDrawUsage),f=new Z.BufferAttribute(new Float32Array(s*3),3).setUsage(Z.DynamicDrawUsage),y=new Z.BufferAttribute(new Float32Array(s*2),2);for(let $=0;$<=Nl;$++)for(let N=0;N<=Nt;N++){const D=$*(Nt+1)+N;$<Nl&&N<Nt&&$!==Me&&u.push(D,D+1,D+Nt+1,D+1,D+Nt+2,D+Nt+1);const P=N/Nt+.123;if($<=Me){const ia=$/Me;y.setXY(D,P,.091+.78*Math.abs(1-ia*1.94))}else y.setXY(D,P,.896+.095*ga(($-Me-2)/6))}o.setIndex(u),o.setAttribute("position",h),o.setAttribute("surface",f),o.setAttribute("uv",y);const g=Ys(o,Nt,Nl,Me),m=new Z.Mesh(o,l);m.name="Gathered velvet · continuous sleeve",m.frustumCulled=!1;const k=oa(),v=oa(),w=oa(),S=oa(),b=oa(),p=oa(),E=oa(),A=oa(),M=oa(),T=oa(),q=oa(),O=oa(),_=oa(),H=oa(),U=oa(),Y=new Z.Quaternion,I=oa(.39,-.59,.706).normalize(),J=oa(.1,.79,.61).normalize(),G=oa().crossVectors(I,J).normalize(),F=[0,0,1.8,3.8,7,21,25,27.5,29,30,30,25,11],K=[0,0,1.15,1.55,.15,-1.1,.06,1.46,1.08,-.6,-3.9,-5.7,-17];function L({sh:$,e:N,w:D,roll:P},ia,j){k.subVectors(N,$),v.subVectors(D,N);const R=k.length(),V=v.length();k.normalize(),v.normalize(),w.crossVectors(k,v),w.lengthSq()<1e-8&&w.set(0,1,0),w.normalize(),S.crossVectors(w,k).normalize();const ea=Math.acos(ga(k.dot(v),-.99995,.99995)),da=Math.tan(.5*ea),ya=_a(95*da,R*.58,V-119),ma=ya/da;E.copy(N).addScaledVector(k,-ya).addScaledVector(S,ma),b.copy(G).applyQuaternion(Y.setFromUnitVectors(I,k)),p.crossVectors(b,k).normalize();const ka=R+V-79,wa=67;function Aa(za,$a){const va=ga((za-R+ya)/(2*ya));return va<=0?($a.copy($).addScaledVector(k,za),$a.x-=ba(za,49,-62)*(16+19*ba(k.x,.04,-.31))):va>=1?$a.copy(N).addScaledVector(v,za-R):$a.copy(E).addScaledVector(S,-ma*Ta(ea*va)).addScaledVector(k,ma*ca(ea*va)),va}for(let za=0;za<c.count;za++){const $a=za/(c.count-1),va=c.nodes[za];Aa(Ma(-wa,ka,$a),va.goal),va.free=ba($a,.09,.31)*ba($a,1,.78)*(.77+.23*ca($a*11))}c.advance(ia);for(let za=0;za<=Nl;za++){const $a=Ua(0,za-Me),va=_a(1,za/Me),na=Ma(-wa,ka,va)+F[$a],xa=(na-R)/V,ja=Aa(na,A);Y.setFromAxisAngle(w,ea*ja),M.copy(k).applyQuaternion(Y);const Ca=.38+.28*P*ba(na,R-110,ka);T.copy(b).applyQuaternion(Y).applyAxisAngle(M,Ca),q.crossVectors(T,M).normalize(),c.offset(va,_),A.add(_);const pa=Math.sqrt(Ua(2e-4,1-ga(-na/wa)**2)),Oa=ba(na,10,116),Ja=ba(na,ka-61,ka),at=ql((na-R)/104),dt=ql((na-ka+79)/69),ht=Ma(77-17*Oa+7*at+17*dt,46,Ja)+K[$a],Fa=(1-Ja)*ba(na,-52,35),Et=(4+11*dt+7*at)*Fa;A.y-=Et*(1-M.y*M.y),A.x+=M.y*M.x*Et,A.z+=M.y*M.z*Et,H.copy(S).applyQuaternion(Y);const qt=ba(ea,.19,2.31),Qe=qt*at,Kt=ga(1-ma/105)*ba(ja,0,.27)*ba(ja,1,.73);for(let Ze=0;Ze<=Nt;Ze++){const{s:_n,c:Sa}=zu[Ze];O.copy(T).multiplyScalar(_n).addScaledVector(q,Sa);const La=O.dot(H),mt=at*(.76+.24*qt)*(.58+.42*La),kt=(_a(za,Me)*(Nt+1)+Ze)*Xs,Jt=_.dot(O),Lt=ga(.5+Jt/30)*Vi,Yl=Lt|0,d6=Ma(_l[kt+2+Yl],_l[kt+3+Yl],Lt-Yl),ro=Fa*(_l[kt]+(2.69+7.1*mt+1.45*dt)*d6),On=ht+ro,Dn=1-.074*O.y*O.y-.12*(1-Fa)*Sa*Sa,P0=On*pa*Dn;U.copy(O).multiplyScalar(P0),La>0&&U.addScaledVector(H,-Kt*La*P0*.96);const ze=Fa*(.14*Jt+_l[kt+1]),Rn=A.x+U.x+M.x*ze,Oe=A.y+U.y+M.y*ze,h6=A.z+U.z+M.z*ze,Xl=j?Oe:Oe<15?15*Ye((Oe-15)/15):Oe,Un=za*(Nt+1)+Ze;h.setXYZ(Un,Rn,Xl,h6);let Ke=ga(.92+.018*ro-.15*mt-.12*Qe*La,.39,1.12);j||(Ke*=.52+.48*ba(Xl,0,43)),$a>=10&&(Ke*=$a===10?.48:.21);const m6=$a===2||$a===3||$a===7||$a===8?1:0;f.setXYZ(Un,Ke,m6,ga((.022-$l(xa))*.65))}}h.needsUpdate=f.needsUpdate=!0,g()}return{mesh:m,pose:L,drape:c}}const U8=oa(0,0,1);function B8(l,o,c){const s=O8(c),u=C8(),{geometry:h,pivot:f}=z8(l),y=$8(f),g=[-1,1].map(()=>Array.from({length:7},()=>oa(0,-1500,0))),m=new Z.MeshBasicMaterial({color:332567,side:Z.DoubleSide}),k=new Z.CylinderGeometry(35,35,7,64,1,!1);return v=>{const w=new Z.Group;w.scale.x=v;const S=new Z.Group,b=v===1?5:8,p=g[v===1?1:0],E=new Z.SkinnedMesh(h,A8(o,f[b].x,g[v===1?0:1]));E.frustumCulled=!1;const A=f.map(()=>new Z.Bone);A.forEach((L,$)=>{if(!$){E.add(L);return}const N=$===1?0:($-2)%3===0?1:$-1;L.position.copy(f[$]).sub(f[N]),A[N].add(L)}),E.bind(new Z.Skeleton(A)),E.normalizeSkinWeights(),S.add(E),S.scale.setScalar(1.215);for(const{g:L,polish:$,bone:N}of y)A[N].add(new Z.Mesh(L,$));const{ring:M,bracelet:T}=u();T.position.y=-20,T.scale.set(.903,.938,.875),S.add(T);const q=f[b+1].clone().sub(f[b]);M.quaternion.copy(Hs(q,U8,0)),M.position.copy(q).multiplyScalar(.365),M.position.z-=3.25,M.translateY(4.4).translateX(b===8?-.42:.6).translateZ(b===8?-3.37:-4.11),M.scale.setScalar(b===8?.969:1.015),A[b].add(M);const O=R8(s),_=new Z.Mesh(k,m);w.add(O.mesh,_,S);const H=Li(),U=Li(),Y=Li();w.add(H,U,Y);function I(L,$,N,D,P,ia){L.position.set($.x,-3,$.z),L.rotation.order="YXZ",L.rotation.set(-Xa/2,Math.atan2(N.x,N.z),0),L.scale.set(D,P,1),L.material.opacity=ia}let J=-1;const G=[0,0,0,0],F=[0,0,0,0];function K(L,$,N){const{w:D,e:P,dir:ia,normal:j,roll:R,bend:V,pinch:ea,open:da,point:ya,accent:ma,unfurl:ka,fold:wa,grasp:Aa}=L,za=D.clone().sub(P).normalize(),$a=ia.clone().normalize(),va=Hs($a,j,R),na=new Z.Quaternion().setFromUnitVectors($a,za).multiply(va);S.position.copy(D),S.quaternion.copy(na),_.position.copy(D).addScaledVector(za,-62),_.quaternion.copy(na),A[1].quaternion.copy(na.invert().multiply(va));const xa=$-J;O.pose(L,$,N);for(let pa=0;pa<4;pa++){const Oa=pa===0?ya:0,Ja=V*(1-Oa)+[0,.16,.27,.35][pa]*ya+[0,.023,.071,.115][pa]*(1+.36*ka)+ma*[-.063,-.008,.041,.088][pa]+wa*(v===1?[.061,.041,-.005,-.061]:[.13,.11,.063,.027])[pa]+Aa*[.123,.074,.07,.102][pa],at=(.012*ca(2.32*$-pa*.78+v*2)+.007*Ta(3.41*$+.8*pa))*(1-.82*wa),dt=[.164,.006,-.077,-.181][pa]+(pa-1.37)*(.063*da)+(pa===0?-.033*ya:0)+wa*[-.005,0,.002,v>0?-.064:-.102][pa],ht=2+pa*3,Fa=xa<=0||xa>.22||J<0||wa>.985?1:1-Math.exp(-xa*(N?35:23-pa*3.35));G[pa]=Ma(G[pa],Ja,Fa),F[pa]=Ma(F[pa],dt,Fa);const Et=G[pa],qt=F[pa];A[ht].rotation.set(.218-.42*Et+Oa*.073+at-.035*wa,(pa-1.5)*-.032,qt),A[ht+1].rotation.set(.139-.73*Et+.05*Oa+at*.4,at*.56,qt*.207),A[ht+2].rotation.set(.025-.34*Et+.021*wa,.012*pa,-.006)}A[14].rotation.set(.17-.16*ea+.061*ka+(v>0?.141*wa:0)+.29*Aa,-.116+.49*ea,.13-.15*da+.21*ea-.16*Aa),A[15].rotation.set(-.128*ea,.42*ea-.035*ma,0),A[16].rotation.set(-.168*ea,.18*ea,.126*ea+.064*ka),w.updateMatrixWorld(!0),p[0].copy(D),p[0].x*=v,p[1].setFromMatrixPosition(A[2].matrixWorld),p[2].setFromMatrixPosition(A[11].matrixWorld);for(let pa=0;pa<4;pa++)p[pa+3].set(-2,16,-8).applyMatrix4(A[4+3*pa].matrixWorld);J=$,I(H,P,za,118,154,ga(1.46-P.y*.008,.16,.82));const ja=P.clone().lerp(D,.55);I(U,ja,za,115,194,ga(1.18-ja.y*.006,.16,.74));const Ca=D.clone().addScaledVector($a,98);I(Y,Ca,ia,85,144,ga(1.12-Ca.y*.007,.09,.84)),!N&&D.y>122&&(Y.material.opacity*=.54)}return{root:w,pose:K,mesh:E,bones:A,garment:O}}}const Ge=24,kn=15,Qi=[[300,89,148,90,149],[344,71,155,72,148],[378,57,169,60,168],[414,48,175,53,172],[443,59,185,72,169],[469,61,190,68,179],[492,68,200,75,184],[514,68,197,81,185],[545,56,194,73,177],[571,59,198,73,182],[601,67,195,67,176],[629,58,198,66,180],[642,63,199,67,182],[670,56,198,61,178],[696,53,193,60,174],[725,58,191,58,177],[758,56,184,64,175]];function H8(l,o){let c=0;for(;c<Qi.length-2&&Qi[c+1][0]<o;)c++;const s=Qi[c],u=Qi[c+1],h=ba(o,s[0],u[0]),f=l===0?1:3;return[Ma(s[f],u[f],h),Ma(s[f+1],u[f+1],h)]}const jn=l=>Ye(-l*l);function Gs(l,o,c){const s=312+433*c,[u,h]=H8(l,s),f=Ma(u,h,o),y=-79+27*ca(o*Xa)+29*jn((s-559)/90)+6*Ta(5*o*Xa+c*19)-41e-5*f*f;return oa((l?1:-1)*f,754-s,y)}function L8(l,o,c){const s=Array.from({length:Ge+1},(h,f)=>{const y=Gs(l,o,f/Ge);return{base:y,p:y.clone(),old:y.clone(),goal:y.clone(),free:ba(f,0,6)}}),u=[];for(let h=1;h<s.length;h++)for(let f=1;f<=_a(3,h);f++){const y=s[h-f],g=s[h];u.push({a:y,b:g,length:y.p.distanceTo(g.p),scale:[0,.91,.36,.14][f]/(y.free+g.free)})}return{side:l,u:o,phase:c,nodes:s,links:u}}const Au=`
 uniform sampler2D field;
 vec3 sampleField(float row,float col){
   vec2 uv=vec2(clamp(col,0.,24.),clamp(row,0.,29.));
   ivec2 a=ivec2(uv);
   ivec2 b=min(a+ivec2(1),ivec2(24,29));
   vec2 s=fract(uv);
   vec3 low=mix(texelFetch(field,a,0).xyz,texelFetch(field,ivec2(b.x,a.y),0).xyz,s.x);
   vec3 high=mix(texelFetch(field,ivec2(a.x,b.y),0).xyz,texelFetch(field,b,0).xyz,s.x);
   return mix(low,high,s.y);
 }
`;function Y8(l,o,c){const s=new Z.Group;let u=1271;const h=()=>(u=Math.imul(u,1664525)+1013904223>>>0)/4294967296,f=Array.from({length:kn*2},(D,P)=>L8(P<kn?0:1,P%kn/(kn-1),h()*Xa*2)),y=new Float32Array(f.length*(Ge+1)*4),g=new Z.DataTexture(y,Ge+1,f.length,Z.RGBAFormat,Z.FloatType);g.needsUpdate=!0;const m={value:g},k=new Z.BufferGeometry,v=[],w=[],S=[],b=[],p=52,E=86;for(let D=0;D<2;D++)for(let P=0;P<=E;P++)for(let ia=0;ia<=p;ia++){const j=ia/p,R=P/E,V=v.length/3,ea=Gs(D,j,R);v.push(...ea.toArray()),w.push(.5+ea.x/800,1-(754-ea.y)/800),S.push(j,R,D*kn+j*(kn-1)),P&&ia&&b.push(V-p-2,V-1,V,V-p-2,V,V-p-1)}k.setAttribute("position",new Z.Float32BufferAttribute(v,3)),k.setAttribute("uv",new Z.Float32BufferAttribute(w,2)),k.setAttribute("strand",new Z.Float32BufferAttribute(S,3)),k.setIndex(b);const A=new Z.ShaderMaterial({uniforms:{atlas:{value:l},field:m,handL:o,handR:c},side:Z.DoubleSide,transparent:!0,depthWrite:!1,forceSinglePass:!0,vertexShader:Au+`
    attribute vec3 strand;varying vec2 st,band;varying vec3 P;
    void main(){
     st=uv;band=strand.xy;
     P=position+sampleField(strand.z,24.*strand.y);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
    }`,fragmentShader:`
    varying vec2 st,band;varying vec3 P;
    uniform sampler2D atlas;uniform vec3 handL,handR;
    float shade(vec3 q){vec3 d=P-q;return exp(-dot(d.xy,d.xy)/5500.)*exp(-abs(d.z)*.005);}
    void main(){
      vec3 c=pow(texture2D(atlas,st).rgb,vec3(.45455));
      float u=band.x,v=band.y;
      float fade=smoothstep(.0,.081,u)*(1.-smoothstep(.896,1.,u));
      float strand=sin(u*37.+v*18.3+sin(v*29.));
      // Keep the fine dark undercoat; do not sample gold from a neighbouring panel.
      float edge=1.-smoothstep(.032,.168,min(u,1.-u));
      float gilt=smoothstep(.32,.63,c.r)*smoothstep(.073,.185,c.r-c.b);
      c=mix(c,vec3(.092,.057,.043),clamp(gilt*edge+(1.-smoothstep(.0,.04,c.r)),0.,1.));
      vec3 tangent=normalize(dFdy(P));
      float sheen=pow(max(0.,1.-abs(dot(tangent,normalize(vec3(-.55,.14,1.))))),4.);
      float volume=.78+.22*sin(3.14159*u)+.054*strand;
      c=c*volume+vec3(.069,.04,.027)*sheen*(.52+.48*strand);
      c*=1.-.43*(shade(handL)+shade(handR));
      float tips=1.-smoothstep(.87+.03*strand,.955+.019*strand,v);
      float alpha=fade*smoothstep(.037,.285,v)*tips;
      gl_FragColor=vec4(c,alpha);
    }`}),M=new Z.Mesh(k,A);M.frustumCulled=!1,M.name="Long hair · undercoat",M.renderOrder=7.55,s.add(M);const T=new Z.BufferGeometry,q=[],O=[],_=[],H=[],U=[],Y=40;let I=0;f.forEach(({side:D,u:P,phase:ia},j)=>{const R=D?1:-1;for(let V=0;V<31;V++){const ea=V<4,da=h()*2*Xa,ya=h(),ma=.83+h()*.36,ka=(ea?12:5)+h()*(ea?16:9),wa=.007+h()*.147,za=Ma(ea?.57:.814,.915+h()*.046,h()**.44)-wa,$a=(ea?.22:.31)+h()**2*.68,va=.28+.72*h(),na=[];for(let xa=0;xa<=Y;xa++){const ja=xa/Y,Ca=wa+za*ja,pa=Gs(D,P,Ca),Oa=ca(21*ma*Ca+ia)+.49*ca(Ca*35+ia),Ja=da+Ca*6.2+.31*Oa;pa.x+=R*(Oa*(6.2+4*P)+ca(Ja)*ka+ja*4*ca(ia+da)+1.3*Ta(51*Ca+da)),pa.z+=10+ka*.49*Ta(Ja)+5*Ta(21*ma*Ca+ia),pa.y+=2*ca(23*Ca+da),na.push(pa)}I++;for(let xa=0;xa<=Y;xa++){const ja=xa/Y,Ca=wa+za*ja,pa=q.length/3,Oa=na[_a(Y,xa+1)].clone().sub(na[Ua(0,xa-1)]),Ja=$a*(.18+.82*ba(ja,0,.12))*(1-.91*ba(ja,.63,1));for(let at of[-1,1])q.push(...na[xa].toArray()),H.push(...Oa.toArray()),O.push(j,Ca*Ge,at*Ja*.5,ja),_.push(ya,va*(ea?.71:1),R);xa&&U.push(pa-2,pa-1,pa,pa,pa-1,pa+1)}}});for(const[D,P,ia]of[["position",q,3],["axis",H,3],["track",O,4],["dye",_,3]])T.setAttribute(D,new Z.Float32BufferAttribute(P,ia));T.setIndex(U);const J=new Z.ShaderMaterial({uniforms:{field:m},transparent:!0,side:Z.DoubleSide,depthWrite:!1,forceSinglePass:!0,vertexShader:Au+`
    attribute vec3 axis,dye;
    attribute vec4 track;
    varying vec4 pigment;
    void main(){
     vec3 offset=sampleField(track.x,track.y);
     vec3 d=normalize(axis+(sampleField(track.x,min(24.,track.y+1.))-offset));
     vec3 p=position+offset;
     p.xy+=normalize(vec2(-d.y,d.x))*track.z;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     float spec=dot(d,normalize(vec3(-.5,.26,.93)));
     float hot=pow(max(0.,1.-spec*spec),18.);
     float edge=smoothstep(113.,202.,abs(p.x));
     float glint=pow(max(0.,1.-pow(abs(dot(d,normalize(vec3(-.8,.17,.41)))),2.)),9.);
     float h=dye.x*dye.x;
     vec3 base=mix(vec3(.04,.018,.014),vec3(.28,.15,.089),h);
     vec3 highlight=dye.z<0.?vec3(.47,.32,.19):vec3(.22,.18,.17);
     vec3 col=base+highlight*(hot*.46+edge*.78*glint)*h;
     float opacity=dye.y*(.31+.29*h)*smoothstep(0.,.16,track.w)*(1.-smoothstep(.69,1.,track.w));
     pigment=vec4(col,opacity);
    }`,fragmentShader:"varying vec4 pigment;void main(){gl_FragColor=pigment;}"}),G=new Z.Mesh(T,J);G.frustumCulled=!1,G.name="Loose curls and fine strands",G.renderOrder=8.2,s.add(G);let F=-1,K=0;const L=oa(),$=oa();function N(D,P,ia,j,R,V,ea){const da=D-F;(F<0||da>.23||da<=0)&&(ea=!0),F=D;const ya=2.7*ca(D*1.64)+2*ca(D*2.49+.14)+.72*ca(D*4.32);for(const{side:wa,u:Aa,phase:za,nodes:$a}of f){const va=V[wa];for(let na=0;na<=Ge;na++){const xa=$a[na],ja=na/Ge,Ca=jn((ja-.44)/.29)*(.55+.45*Aa),pa=ca(D*2.73+za-ja*4.1)+ca(D*3.75+za*.78-ja*6.1)*.61,Oa=(26+41*ja)*P+ia*(46+171*ja)+ja*(ya+pa*3.3)+(wa?1:-1)*Ca*(va.draw*.12+va.lift*.21+1.6*R),Ja=-j*16+xa.base.x*ia*.55+R*(2+2*ja)+va.lift*Ca*.47,at=wa?c.value:o.value,dt=jn((at.x-xa.base.x)/114)*jn((at.y-xa.base.y)/81)*ba(at.z,155,5),ht=-xa.base.x*P*.55+j*(25+73*ja)+R*8*Ca+ja*4*pa+va.advance*.5*Ca-24*dt;xa.goal.copy(xa.base),xa.goal.x+=Oa+(wa?1:-1)*dt*6,xa.goal.y+=Ja,xa.goal.z+=ht,(ea||!na)&&(xa.p.copy(xa.goal),xa.old.copy(xa.goal))}}const ma=1/100;for(K=ea?ma:K+da;K>=ma-1e-8;){K-=ma;for(const{nodes:wa,u:Aa,links:za}of f){for(let $a=1;$a<=Ge;$a++){const va=wa[$a],na=98+39*Aa+150*(1-va.free);L.subVectors(va.p,va.old).multiplyScalar(.918),va.old.copy(va.p),va.p.add(L).addScaledVector($.subVectors(va.goal,va.p),na*ma*ma),va.p.y-=ma*ma*167*va.free}for(let $a=0;$a<(ea?8:3);$a++)for(const va of za){$.subVectors(va.b.p,va.a.p);const na=$.length()+1e-9,xa=(na-va.length)*va.scale/na;va.a.p.addScaledVector($,xa*va.a.free),va.b.p.addScaledVector($,-xa*va.b.free)}for(let $a=1;$a<=Ge;$a++){const va=wa[$a],na=-99+43*jn((754-va.p.y-556)/94)*jn((Math.abs(va.p.x)-88)/105);va.p.z=Ua(na,va.p.z),ea&&va.old.copy(va.p)}}}let ka=0;for(const wa of f)for(const Aa of wa.nodes)y[ka++]=Aa.p.x-Aa.base.x,y[ka++]=Aa.p.y-Aa.base.y,y[ka++]=Aa.p.z-Aa.base.z,ka++;g.needsUpdate=!0}return{root:s,move:N,guides:f,count:I,values:y}}function X8(l,o,c){const s=new Float64Array(l.length*4),u=new Uint32Array(c.length*2),h=new Float64Array(u.length),f=new Map;l.forEach((g,m)=>{f.set(g,m*4),s[m*4+3]=g.free}),c.forEach(({a:g,b:m,length:k,amount:v},w)=>{u[w*2]=f.get(g),u[w*2+1]=f.get(m),h[w*2]=k,h[w*2+1]=v});function y(g,m){const k=s;for(let v=0,w=0;v<o.length;v++,w+=4){const S=o[v];k[w]=S.x,k[w+1]=S.y,k[w+2]=S.z}for(let v=0;v<g;v++){for(let w=0;w<u.length;w+=2){const S=u[w],b=u[w+1],p=k[b]-k[S],E=k[b+1]-k[S+1],A=k[b+2]-k[S+2],M=Math.sqrt(p*p+E*E+A*A)+1e-8,T=h[w+1]*(M-h[w])/M,q=k[S+3]*T,O=k[b+3]*T;k[S]+=p*q,k[S+1]+=E*q,k[S+2]+=A*q,k[b]-=p*O,k[b+1]-=E*O,k[b+2]-=A*O}m&&m(k)}for(let v=0,w=0;v<o.length;v++,w+=4){const S=o[v];S.x=k[w],S.y=k[w+1],S.z=k[w+2]}}return y}const Qt=16,Mn=20;function $u(l,o){const c=new Z.BufferGeometry,s=Qt*3,u=Mn*2,h=new Z.BufferAttribute(new Float32Array((s+1)*(u+1)*3),3).setUsage(Z.DynamicDrawUsage),f=[],y=[],g=[],m=Array.from({length:(Qt+1)*(Mn+1)},(T,q)=>{const O=q%(Qt+1)/Qt,_=Math.floor(q/(Qt+1))/Mn,H=oa(l*(132+O*(107+111*_)),295-264*_,-249-29*O+32*_);return{u:O,v:_,start:H,p:H.clone(),q:H.clone(),goal:H.clone(),free:ba(_,0,.45)*ba(O,0,.41)}}),k=[];m.forEach((T,q)=>{const O=(_,H)=>{const U=m[_],Y=T.free+U.free;Y>1e-4&&k.push({a:T,b:U,length:T.start.distanceTo(U.start),amount:H/Y})};T.u>0&&O(q-1,.8),T.v>0&&O(q-Qt-1,.87),T.u>0&&T.v>0&&O(q-Qt-2,.38),T.u<1&&T.v>0&&O(q-Qt,.36)});for(let T=0;T<=u;T++)for(let q=0;q<=s;q++){const O=q/s,_=T/u,H=T*(s+1)+q;f.push(O,_);const U=Xa*2*(4.64*O-.24*_+.116*ca(_*4.61+O*3.9));g.push((.68+.32*_)*(11.5*ca(U)+4.5*ca(2*U+.7)+2.7*Ta(2.7*U+_*3.2))),q<s&&T<u&&y.push(H,H+s+1,H+1,H+1,H+s+1,H+s+2)}c.setAttribute("position",h),c.setAttribute("uv",new Z.Float32BufferAttribute(f,2)),c.setIndex(y);const v=Ys(c,s,u),w=new Z.ShaderMaterial({uniforms:{velvet:{value:o},side:{value:l}},transparent:!0,side:Z.DoubleSide,forceSinglePass:!0,vertexShader:`varying vec3 N;varying vec2 st;
   void main(){N=normalMatrix*normal;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   uniform sampler2D velvet;uniform float side;varying vec3 N;varying vec2 st;
   void main(){
    vec3 n=normalize(N)*side;
    vec3 tex=pow(texture2D(velvet,vec2(st.y*.89,.45+st.x*.11)).rgb,vec3(.45455));
    float light=max(0.,dot(n,normalize(vec3(-.8,.34,.74))));
    float sheen=pow(max(0.,dot(n,normalize(vec3(.64,.11,.94)))),4.);
    float trim=smoothstep(.916,.927,st.x);
    vec3 edge=pow(texture2D(velvet,vec2(st.y*.73,.895+(st.x-.926)*1.31)).rgb,vec3(.45455));
    vec3 color=vec3(.011,.053,.073)+.17*min(tex,vec3(.08,.2,.26));
    color=color*(.42+.64*light)+sheen*vec3(.021,.083,.116);
    color=mix(color,edge*(.31+.44*light),trim);
    float alpha=smoothstep(.0,.18,st.y)*(1.-smoothstep(.947,1.,st.y));
    color*=.64+.31*sin(3.14159*st.y);
    gl_FragColor=vec4(color,alpha);
   }`}),S=new Z.Mesh(c,w);S.name="Velvet mantle · bias cut",S.frustumCulled=!1,S.renderOrder=0;const b=oa(),p=oa(),E=X8(m,m.map(T=>T.p),k);let A=0;function M(T,q,O){const _=T.sh.y-Cl.y,H=T.e.x-365,U=T.w.y-59;for(const Y of m){const{u:I,v:J,start:G,goal:F}=Y;F.copy(G),F.x+=l*(T.sh.x-214+I*(.28*H+.058*U))*ba(J,1.2,0),F.y+=_*(1-J)+.108*I*U*(1-J),F.z+=(T.sh.z-Cl.z)*(1-J)+(T.e.z+142)*I*.21,(O||Y.free===0)&&(Y.p.copy(F),Y.q.copy(F))}for(A=O?0:A+q;A>=.01;){A-=.01;for(const{p:Y,q:I,goal:J,free:G}of m)G&&(b.subVectors(Y,I),I.copy(Y),Y.addScaledVector(b,.922).addScaledVector(p.subVectors(J,Y),.008),Y.y-=.081*G);E(3)}for(let Y=0;Y<=u;Y++){const I=Y/u,J=_a(Mn-1,Math.floor(I*Mn)),G=I*Mn-J;for(let F=0;F<=s;F++){const K=F/s,L=_a(Qt-1,Math.floor(K*Qt)),$=K*Qt-L,N=J*(Qt+1)+L,D=Y*(s+1)+F;b.lerpVectors(m[N].p,m[N+1].p,$),p.lerpVectors(m[N+Qt+1].p,m[N+Qt+2].p,$),b.lerp(p,G);const P=ca(Xa*I),ia=g[D]*(1+.003*U*P);h.setXYZ(D,b.x+l*ia*.18,b.y-6.5*ca(K*4.2)*P,b.z+ia)}}h.needsUpdate=!0,v()}return{mesh:S,pose:M,nodes:m}}function G8(l,o,c){const s=(o-vt.hitAt)*.001,u=qa(s,0,.119,.17,.54),h=qa(s,.21,.49,.54,.83),f=qa(s,.038,.204,.25,.63),y=qa(l,.7,1.25,11.1,12),g=ca((l-1)*2.5)*y;return{w:oa(301-57*c+3.7*g+14*u,338+3.1*Ta(l*2.7)+14*u-7*h,-62-54*u+11*h),e:oa(398,85+8*u,-205),dir:oa(-.064+.026*g-.091*f,.988,.077-.116*f),roll:1.125+.018*g-.095*f,bend:.082+.017*g+.15*f,pinch:.124+.086*f,open:-.024-.53*f,accent:.27*g+.6*f}}function V8(l,o,c=0){const s=qa(l,.73,1.1,o-1.12,o-.58),u=(l-1.05)*7.83,h=qa(l,1.7,2.48,o-.66,o-.4),f=ca(u)*(1-.235*h)*s,y=ca(u-.59)*(1-.19*h)*s,g=.5+.5*Ta(u-.9);return{w:oa(320-49*c+(40-15*c)*f,335+7*Ta(u)*s-13*h,-97+14*s+7*f),e:oa(404,84+4*f,-207),dir:oa(-.096+(.32-.044*c)*y,.986,.025+.038*f),roll:1.116-.116*y,bend:.083+.064*g+.026*h,pinch:.136+.076*g,open:-.12+.16*g,accent:.62*y}}const Eu={shoulder:[[[168,-79,10],[154,-102,17]],[[167,-79,10],[154,-101,16]],[[167,-79,11],[155,-101,15]],[[167,-79,12],[155,-101,13]],[[167,-79,12],[155,-102,12]],[[167,-80,12],[155,-101,12]],[[167,-81,12],[156,-100,13]],[[167,-81,11],[156,-100,13]],[[167,-81,12],[155,-100,13]],[[167,-81,12],[156,-100,13]],[[166,-81,12],[156,-100,13]],[[167,-80,12],[155,-100,13]],[[167,-80,11],[155,-101,13]],[[167,-79,11],[155,-101,14]],[[167,-79,10],[154,-102,16]],[[167,-81,5],[155,-100,22]],[[166,-83,1],[155,-98,28]],[[166,-82,1],[155,-98,29]],[[166,-82,0],[155,-98,30]],[[167,-80,0],[154,-100,29]],[[169,-76,4],[152,-104,23]],[[170,-74,6],[151,-106,20]],[[169,-75,6],[152,-105,20]],[[169,-76,5],[152,-104,21]],[[169,-76,4],[152,-105,22]],[[169,-77,4],[152,-103,22]],[[168,-79,2],[154,-101,25]],[[166,-83,0],[155,-97,31]],[[165,-84,-2],[155,-96,32]],[[166,-82,-1],[154,-99,28]],[[166,-82,-1],[154,-99,27]],[[166,-82,-1],[155,-99,26]],[[167,-80,4],[154,-101,20]],[[168,-79,6],[154,-102,17]],[[167,-80,6],[154,-101,17]],[[167,-81,4],[155,-100,19]],[[165,-85,0],[157,-96,25]],[[164,-86,-1],[157,-94,26]],[[164,-87,0],[158,-95,24]],[[164,-86,1],[158,-95,22]],[[164,-86,4],[158,-95,19]],[[165,-84,7],[157,-97,15]],[[165,-84,7],[157,-97,17]],[[165,-84,4],[157,-96,23]],[[165,-85,1],[157,-96,27]],[[165,-85,1],[157,-96,27]],[[165,-84,2],[156,-96,27]],[[166,-83,2],[156,-97,27]],[[166,-82,3],[155,-98,26]],[[167,-79,5],[154,-101,20]],[[169,-77,7],[153,-104,13]],[[169,-75,6],[152,-106,10]],[[169,-76,6],[152,-105,11]],[[168,-78,7],[154,-103,15]],[[168,-79,4],[154,-102,18]],[[168,-78,2],[153,-102,19]],[[168,-78,1],[153,-103,20]],[[168,-78,0],[153,-103,19]],[[169,-77,0],[152,-104,19]],[[170,-73,1],[150,-107,18]],[[170,-73,2],[150,-107,18]],[[170,-74,4],[151,-106,19]],[[170,-74,8],[151,-106,16]],[[170,-73,8],[150,-108,14]],[[170,-74,6],[151,-107,16]],[[170,-73,9],[150,-107,18]],[[170,-72,13],[150,-107,17]],[[170,-73,13],[151,-106,19]],[[170,-74,12],[151,-105,21]],[[170,-73,14],[151,-105,20]],[[168,-78,11],[154,-101,24]],[[166,-83,6],[156,-96,31]],[[166,-83,5],[156,-96,31]],[[166,-83,3],[155,-96,32]],[[167,-81,3],[154,-99,29]],[[167,-80,7],[154,-99,26]],[[167,-81,8],[155,-99,22]],[[167,-80,10],[155,-100,19]],[[168,-79,10],[154,-101,18]],[[168,-79,10],[154,-102,17]]],lift:[.3445,.3709,.4073,.4515,.5041,.5622,.6286,.6998,.7667,.8222,.8654,.9011,.9311,.9549,.973,.9854,.9932,.9979,.9994,1,.9972,.9878,.9647,.9226,.8636,.7907,.7104,.6304,.555,.4827,.4059,.3203,.2312,.149,.0863,.0428,.0137,0]},Tu={shuffle:2140,cut:1260};function Ol(l){return ga((l-C.moved)/Math.max(1,C.dwell))}const Vs=[.2068,.7097];function Cu(l,o){const c=Ol(l),s=C.work==="pick",u=s?ba(c,0,.9*454/C.dwell):ba(c,...Vs);return{x:Ma(C.fromX,C.reachX,u),z:Ma(C.fromY,C.reachY,u),u,hand:C.fromX*.49+C.reachX*.51<o?-1:1,visible:s?qa(c,0,.14,.45,.78):qa(c,.002,.183,.751,.998)}}function Nu(l,o,c,s=-1){const u=Ol(o),h=C.work==="cut"&&c,f=C.work==="shuffle"&&!c,y=C.dwell<500,g=(f||h)&&!y,m=l>0?1:-1,k=(C.cut-.5)*m,v=91-15*k,w=m*(10-4*k),S=m*(9-4*k),b=f?ba(u,.018,.139):0;let p=c?v:0,E=c?w:0,A=c?S:-4.3*(1-b),M=0,T=0,q=0,O=0,_=0,H=s;if(f&&g){const U=m>0?0:.023,Y=ba(u,.105+U,.314+U),I=ba(u,.31,.421),J=s<0?6.5:s%7*2+(l===1?1:0),G=.417+J*.014;O=ba(u,G,G+.054);const F=ba(u,.61,.765),K=ba(u,.814+U,1);p=(106*Y-15*I-23*O)*(1-F)+v*K,E=m*(13*ca(Xa*Y)+3*Y)*(1-F)+w*K,A+=m*(-11.3*Y+3*I+3.4*O)*(1-F)+S*K,q=(l>0?24:4)*qa(u,.086,.16,.234,.321)+9*qa(u,.294,.386,.576,.706)+(l>0?17:2)*ca(Xa*K),M=m*(13*qa(u,.298,.411,G,G+.055)+.31*q),T=qa(u,.005,.137,.712,.804)+.84*qa(u,.798,.851,.926,1),_=qa(u,.64,.75,.774,.812),u>.343&&u<.78&&(H=J)}else if(h&&g){const U=qa(u,.146,.331,.566,.732),Y=ba(u,l<0?.327:.164,l<0?.744:.613);p=v*(1-Y)+11*ca(Xa*Y),E=w*(1-Y)-l*22*ca(Xa*Y),A=S*(1-Y)+l*3*ca(Xa*Y),q=l<0?46*U:3*U,M=l<0?-9*U:1.8*U,T=qa(u,.008,.192,.724,.96),_=qa(u,.734,.824,.853,.96),l<0&&u>.29&&(H+=16)}else y&&f&&(T=.36*ca(Xa*u),A=-4.3);return{x:p,z:E,angle:A,bank:M,grip:T,up:q,release:O,square:_,layer:H}}function Q8(l,o,c,s){const u=Math.max(1,Math.min(13,Math.round(s*14))),h=l<(c?u:7)?-1:1,f=Nu(h,o,c,l),y=(c&&h<0?u-1:13)-l,g=Ma(13-l,y,ba(f.x,0,39)),m=f.angle+(l===13?0:(l%3-1)*.48);return{x:h*f.x,z:f.z+g*.96-f.up*.17,angle:m,bank:f.bank,up:f.up,layer:f.layer}}function Z8(l,o,c,s){for(let u=0;u<l.children.length;u++){const h=l.children[u],f=Q8(u,o,c,s);h.style.transform="translate("+f.x/1.43+"%,"+f.z/2.45+"%) rotate("+f.angle+"deg) rotateY("+f.bank+"deg) scale("+(1+f.up*9e-4)+")",h.style.zIndex=String(1+f.layer)}}const zn=()=>({sh:Cl.clone(),e:oa(370,68,-163),w:oa(186,54,81),dir:oa(-.834,.081,.55),normal:oa(0,1,0),roll:.589,bend:.165,pinch:.22,open:-.32,point:0,unfurl:0,accent:0,fold:0,grasp:0}),qu=zn;function An(l,o,c){const s=ga(c);for(const u of["sh","e","w","dir","normal"])o[u]&&l[u].lerp(o[u],s);for(const u of["roll","bend","pinch","open","point","unfurl","accent","fold","grasp"])o[u]!=null&&(l[u]=Ma(l[u],o[u],s));return l}function Qs(l){const o=l.w.clone().sub(l.sh),c=o.length(),{upper:s,fore:u}=Mu,h=ga(c,236,s+u-18);o.normalize(),c!==h&&l.w.copy(l.sh).addScaledVector(o,h);const f=(s*s-u*u+h*h)/(2*h),y=Math.sqrt(Ua(0,s*s-f*f)),g=l.sh.clone().addScaledVector(o,f),m=oa(o.z,0,-o.x).normalize(),k=o.clone().cross(m),v=(Ua(66,l.e.y)-g.y)/Ua(.01,y*k.y),w=Math.asin(v<-.76?-.76+.218*Math.tanh((v+.76)/.218):_a(.84,v)),S=ba(l.unfurl,.186,.945)*ba(g.y-y*k.y,66,102),b=Ma(w,-1.747,S);l.e.copy(g).addScaledVector(m,y*Ta(b)).addScaledVector(k,y*ca(b));const p=l.w.clone().sub(l.e).normalize(),E=l.e.clone().sub(l.sh).normalize(),A=p.clone().cross(E).normalize();if(l.fold>0){const U=l.normal,Y=Math.atan2(U.dot(p.clone().cross(A)),U.dot(A));l.roll=Ma(l.roll,Y,l.fold)}l.roll=ga(l.roll,-1.54,1.27);const M=A.clone().applyAxisAngle(p,l.roll),T=l.dir.clone(),q=l.normal.clone(),O=p.clone().cross(M),_=ga(l.dir.dot(M),-.39,.41),H=ga(l.dir.dot(O),-.31,.263);if(l.dir.copy(p).multiplyScalar(Math.sqrt(1-_*_-H*H)).addScaledVector(M,_).addScaledVector(O,H),l.fold>0&&l.dir.lerp(T,l.fold).normalize(),l.normal.copy(A).applyQuaternion(new Z.Quaternion().setFromUnitVectors(p,l.dir)),l.fold>0){const U=Math.atan2(q.dot(l.dir.clone().cross(l.normal)),q.dot(l.normal));l.roll=Ma(l.roll,U,l.fold)}return l}function K8(l,o){const c=zn(),s=l===1;c.w.set(s?101.17:93.94,s?86.02:56.55,s?55.67:50.07);const u=s?.145:.001,h=s?.457:.414,f=s?.664:.521;return c.dir.set(-Math.sqrt(1-h*h-u*u),u,h),c.normal.set(0,Ta(f),ca(f)),c.bend=(s?.625:.2)+.0025*ca(o*1.41+l),c.pinch=s?.281:.182,c.open=s?-2.639:-2.433,c.roll=s?-.05:.19,c.fold=1,c}function _u(l,o){return l<=850?ba(l/o,.754,.54):0}function J8(l,o,c=0){const s=K8(l,o*.001),u=(o-C.began)*.001,h=C.duration,f=C.action;if(u<=0||u>=h||f==="welcome"||(f==="idle"||f==="cat")&&C.phase==="home")return s;const y=f==="topic"||f==="think"||f==="write"||f==="greet"||f==="finish"||f==="read"||f==="explain"||(f==="invite"||f==="speak")&&C.variant<0;if(!y&&l<0)return s;const g=l>0,m=g&&y?zn():F8(l,o,c),k=g?.009:.199,v=g?.991:.801,w=g?y?.218:.287:.204,S=f==="five"?qa(u,.03,1.08,h-1.06,h-.03):qa(u/h,k,k+w,v-w,v),b=ca(Xa*S);return g&&y&&(m.w.set(232,57,105),m.dir.set(-.654,.084,.756).normalize(),m.roll=.595,m.bend=.337,m.pinch=.214,m.open=-.72),An(s,m,S),s.w.y+=b*(g?49:11),s.w.z+=b*(g?21:-10),s.w.z+=51*ca(Xa*s.unfurl),g||(s.w.x+=b*41),s.bend+=b*(g?.016:.04),s}function F8(l,o,c){const s=o/1e3,u=C.action,h=(o-C.began)/1e3,f=C.duration,y=l===1,g=C.variant,m=zn(),k=ca(s*1.31+l*1.78);m.w.x+=y?6:17,m.w.z+=y?-8:8,m.w.y+=y?4:1,m.w.x+=k*2.28,m.w.y+=ca(s*1.54+l*1.88)*1.55,m.w.z+=2.9*Ta(s*.95+l),m.roll+=.053*k,m.bend+=.039*ca(s*1.56),m.open+=.035*Ta(s*1.84);const v=y?.09:.174,w=_a(1.09,f*.425),S=f-_a(1.02,f*.443),b=J=>{const G=h-J,F=G<S?17*ga((G-v)/(w-v)):19+18*ga((G-S)/(f-S-.06)),K=Math.floor(F),L=Eu.lift,$=Ma(L[K],L[_a(37,K+1)],F-K),N=F<17?ga(($-L[0])/(L[17]-L[0])):$;return Ma(N,qa(G,v,w,S,f-.06),.43)},p=b(0),E=b(.084),A=ca(Xa*ba(h,v,f-.08)),M=qa(h,.3*f,.41*f,.48*f,.67*f)-.28*qa(h,.55*f,.68*f,.7*f,.88*f),T=ca(Xa*p),q=ga((h-.18)/(f-.35)),O=(J,G=1)=>{const F=m.roll,K=m.bend,L=m.open;return An(m,J,p*G),J.roll!==void 0&&(m.roll=Ma(F,J.roll,E*G)),J.bend!==void 0&&(m.bend=Ma(K,J.bend,b(.106)*G)),J.open!==void 0&&(m.open=Ma(L,J.open,b(.14)*G)),m},_=(J,G,F,K,L=1)=>O({w:oa(Ma(J-32+34*A,208+25*A,c),G+M*12*L+A*9+14*c,F+12+M*5+18*c),e:oa(307-33*c,68+14*A,-115),dir:oa(Ma(.64+.22*A,.62,c),.085+.069*M*L+.242*c,.585+.192*c),roll:-K-.046*M,bend:.135-.039*M*L,pinch:.166,open:-1.092,point:0,unfurl:1,accent:M*L}),H=(J=212)=>O({w:oa(165,J+3+4*M,-65),e:oa(392,96,-171),dir:oa(-.88,.43+.048*k,-.14),roll:-1.04,bend:.14,pinch:.25,open:-1.145,accent:.22*M}),U=()=>O({w:oa((u==="read"?-105:-71)-24*A,(u==="read"?198:226)+M*15,44+M*6),e:oa(162,117+12*M,-92),dir:oa(-.94,(u==="read"?.32:.22)+.084*M,.265),roll:(u==="read"?-.695:-.94)+.07*M,bend:u==="read"?.317:.18,pinch:.345,open:-.91,point:u==="read"?.71:.17,accent:M*.64});if(u==="invite")g===l||g===0&&y?_(g?377:340,137,208,1.5,.4):O({w:oa(203,62,95),roll:.46,bend:.212},.71);else if(u==="topic"||u==="listen")!y&&u==="topic"?H(207):y&&u==="listen"?_(342,138,206,1.45,.33):O({w:oa(193,61,87),roll:.44,bend:.2},.82);else if(u==="write"||u==="think")y?O({w:oa(185,58,82),roll:.52,bend:.194,pinch:.29}):O({w:oa(167,239,-50),e:oa(374,96,-180),dir:oa(-.7,.58,.012),roll:-.95,bend:.31,pinch:.44,open:-.18,accent:.35*M},u==="write"?.39:1);else if(u==="explain"||u==="read")U();else if(u==="five"&&y)O(G8(h,o,c));else if(u==="speak"&&g===2&&y)O(V8(h,f,c));else if(u==="present"||u==="speak")_(314+A*49,156-14*q,201,1.49);else if(u==="finish"||u==="greet")y?O({w:oa(194,67,98),roll:.44,bend:.217},.81):H(u==="finish"?226:203);else if(u==="cat"||u==="pet")if(y){const J=qa(h,.65,1.05,f-.88,f-.43),G=ca(5.33*h),F=C.handX<275,K=ga(C.handX+(F?125:-118),178,425),L=ga(C.handY+26,78,351);u==="pet"?O({w:oa(K+G*21,L+44-J*39+8*G+(F?0:27),F?115:183),e:oa(F?389:268,F?81:124+G*8,-63),dir:oa(F?-.82:.72,.31+.079*G,.63),roll:F?.12:1.2,bend:.14+.055*J,pinch:.2,open:-.13,accent:.84*G}):O({w:oa(196,72,98),e:oa(301,61,-96),dir:oa(-.31,.031,.9),normal:oa(0,1,.18),roll:.46,bend:.17,pinch:.18,open:-.11},.83)}else O({w:oa(193,59,89),roll:.56,pinch:.31});else u==="idle"?y===(g%2===0)?O({w:oa(188,81+5*k,121),roll:.18,bend:.29+.087*k,pinch:.32,open:-.05},.77):O({w:oa(205,57,86),roll:.52,bend:.19},.47):u==="look"&&y&&O({w:oa(209,85,118),dir:oa(-.64,.08,.78),roll:.34,bend:.32,pinch:.39,point:.52},.68);const Y=ga((Math.abs(m.w.y-56)+Math.abs(m.w.x-194))*.011),I=ba(h,f*.4,f*.64);return m.w.y+=Ua(0,T)*Ma(31,15,I)*Y,m.w.x+=T*Ma(23,-7,I)*Y,m.w.z+=T*Ma(-19,14,I)*Y,m.bend+=T*Ma(.084,.036,I)*Y,m.e.y+=T*Y*12,m.dir.normalize(),m}const Ou=new WeakMap;function Du(l,o,c,s,u){if(s)return o;let h=Ou.get(l);if(h||(h={gesture:C.began,from:zn(),progress:1,duration:.34,delay:0},Ou.set(l,h)),h.gesture!==C.began&&(h.gesture=C.began,h.progress=l.fold>.995?1:0,An(h.from,l,1),h.duration=.25+.27*ga(l.w.distanceTo(o.w)/197),h.delay=u?.37*(1-u.fold):0),h.progress<1){const f=Ua(0,c-h.delay);h.delay=Ua(0,h.delay-c),h.progress=ga(h.progress+f/h.duration);const y=ba(h.progress,0,1),g=h.from.w.distanceTo(o.w),m=o.fold-h.from.fold;An(o,h.from,1-y);const k=ca(y*Xa);if(o.w.y+=k*Ua(_a(32,g*.143),u?51*Ua(0,m):0),!u){const v=ba(h.from.w.x,106,-89)*Ua(0,m);o.w.x+=k*(39*Ua(0,m)+55*v),o.w.z-=k*44*v}}return An(l,o,c>.23?1:1-Math.exp(-c*18)),l.dir.normalize(),l.normal.normalize(),An(o,l,1)}function Ru(l,o,c){return c?ga(c/143,.55,1.84):ga(Ua(_a(l/1540,o/900),_a(l/715,o/1140)),.49,1.5)}function W8(l,o,c,s){const u=Cu(c,s.cx),h=Ol(c),y=(C.work==="deal"||C.work==="pick")&&o===u.hand?u.visible:0,g=(u.x-s.cx)*o/s.scale,m=(u.z-s.cy)/s.scale,k=ga((g-88)*.59,-305,356),v=oa(-.57,-.13,.815).normalize(),w=oa(g+22,86,m-27),S=Ma(ga(g+201,115,680),w.x,y),b=Ma(ga(m-163,-320,25),w.z,y),p=90+61*(1-y)+19*ca(Xa*u.u),E=ba(s.h/s.w,1.04,1.58),A=Ma(211+k,Ua(211+k,.5*s.w/s.scale+71),E),M=S-158*v.x,T=b-158*v.z,q=ga(A,M-420,M+420),O=-s.cy/s.scale+13,_=276-36*y,H=Math.sqrt(Ua(0,585**2-(_-p)**2-(q-M)**2));l.sh.set(q,_,Ua(O,T-H)),l.open=-1.27+.31*y,l.bend=.173+.103*y,l.point=.063*y,l.pinch=.221+.086*y,l.grasp=.36*y,l.roll=.54+.096*ca(Xa*h);for(let U=0;U<3;U++)l.w.set(S-158*v.x,p,b-158*v.z),l.e.y=104+38*(1-y)+21*u.u,l.dir.copy(v),Qs(l),v.copy(l.dir);return l.away=!y,l}function Uu(l,o,c){const s=zn(),u=o*.001;if(c.draw)return W8(s,l,o,c);const h=Nu(l,o,c.split),{grip:f,up:y,square:g,bank:m,release:k}=h,v=(C.work==="shuffle"||C.work==="cut")&&Ol(o)<1,w=c.split||v?1:ba(o-C.entered,346,1140),S=h.angle*l*Xa/180,p=ca(u*1.51+.9*l)*(1-f),E=C.work==="shuffle"&&!c.split?ca(Xa*k):0,A=ba(h.x,15,88),M=208-23*A-(42+9*A)*f+4*p-5*g,T=-135-17*f-8*A+l*4-2.3*p,q=h.x+M*Ta(S)-T*ca(S),O=h.z+M*ca(S)+T*Ta(S),_=1-w;s.sh.set(211,292,-556),s.w.set(q+_*(152-35*l),89+y+1.2*p+52*_,O-246*_),s.e.y=107+y*.51+54*_+5*l;const H=.811-S+.037*l+.028*p+.094*f+.021*g;return s.dir.set(-Ta(H),-.09-.054*f+.026*E,ca(H)).normalize(),s.open=-.81-.29*f,s.grasp=f,s.bend=.183+.061*f+.024*g,s.pinch=.265+.275*f-.127*E,s.roll=.518-.007*l*m+.04*f+.027*p,s.accent=.25*E,Qs(s)}function Bu(l,o){return o.draw?C.work==="deal"||C.work==="pick"?Cu(l,o.cx).visible:0:o.split||Ol(l)<1?1:ba(l-C.entered,419,881)}const I8=["Pelvis","Lumbar","Spine","Rib cage","Neck","Skull","R clavicle","R humerus","R radius","R wrist","L clavicle","L humerus","L radius","L wrist"],Hu=[-1,0,1,2,3,4,3,6,7,8,3,10,11,12];function P8(l){const o=new Z.BufferGeometry;for(const[L,$,N]of[["position","p",3],["normal","n",3],["skinIndex","j",4],["skinWeight","w",4]])o.setAttribute(L,new Z.BufferAttribute(Xi(l[$],$==="j"),N));o.setIndex(new Z.BufferAttribute(Xi(l.i,!0),1));const c=new Z.ShaderMaterial({side:Z.DoubleSide,vertexShader:`
   #include <common>
   #include <skinning_pars_vertex>
   varying vec3 dir;varying vec3 point;varying vec3 rest;
   void main(){
     #include <skinbase_vertex>
     #include <beginnormal_vertex>
     #include <skinnormal_vertex>
     #include <begin_vertex>
     #include <skinning_vertex>
     dir=normalMatrix*objectNormal;
     rest=position;point=transformed;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);
   }`,fragmentShader:`
    varying vec3 dir;varying vec3 point;varying vec3 rest;
    void main(){
      if(point.y<29.)discard;
      vec3 n=normalize(dir);
      float key=max(0.,dot(n,normalize(vec3(-.5,.7,.68))));
      float neck=smoothstep(373.,411.,rest.y);
      vec3 velvet=vec3(.008,.042,.067)*(.49+key)+vec3(.01,.05,.065)*pow(1.-abs(n.z),2.);
      vec3 skin=vec3(.68,.421,.266)*(.44+.51*key)*(.7+.3*smoothstep(383.,407.,point.y));
      gl_FragColor=vec4(mix(velvet,skin,neck),1.);
    }`}),s=new Z.SkinnedMesh(o,c);s.name="MakeHuman · waist through neck and both arms";const u=l.pivots.map(L=>oa().fromArray(L)),h=u.map((L,$)=>{const N=new Z.Bone;return N.name=I8[$],N.position.copy(L),$&&N.position.sub(u[Hu[$]]),N});h.forEach((L,$)=>($?h[Hu[$]]:s).add(L)),s.frustumCulled=!1,s.bind(new Z.Skeleton(h)),s.normalizeSkinWeights();const[f,y,g,m,k,v]=h,w=new Z.Group;w.position.set(-1.65,537.94,-191).sub(u[5]),w.scale.setScalar(465.6/1390),v.add(w);let S=null;function b(L,$){const N=L.head.getObjectByName("Embroidered standing collar and mantle");N&&(N.visible=$)}function p(L){S!==L&&(S&&(S.scene.add(S.head),b(S,!0)),L&&(w.add(L.head),b(L,!1)),S=L)}const E=new Z.Quaternion,A=new Z.Quaternion,M=oa(),T=oa(),q=oa(),O=(L,$,N)=>{const D=M.subVectors(u[L+1],u[L]).normalize(),P=T.subVectors(N,q.fromArray(h[L].matrixWorld.elements,12)).normalize();A.setFromUnitVectors(D,P),h[$].getWorldQuaternion(E).invert(),h[L].quaternion.copy(E.multiply(A)),h[L+1].position.subVectors(u[L+1],u[L]).setLength(N.distanceTo(q)),h[L].updateWorldMatrix(!1,!0)},_={x:0,y:0,z:0,lean:0,breathe:0},H=oa(),U=new Z.Matrix4,Y=new Z.Matrix4,I=new Z.Matrix4,J=new Z.Matrix4,G=u.map(L=>new Z.Matrix4().makeTranslation(-L.x,-L.y,-L.z)),F=new Z.Matrix4().makeScale(1390/465.6,1390/465.6,1390/465.6).multiply(new Z.Matrix4().makeTranslation(1.65,-537.94,191));function K(L,$,N,D,P){const ia=window.MoonRig?.F,j=P?1:1-Ye(-$*7.6),R=ja=>ba(ja.w.y,54,184),V=R(N),ea=R(D),da=ia?.ry??C.turn*.155,ya=ia?.rz??C.tilt*.071,ma=ia?.rx??C.nod*.078,ka=ia?.breath??ca(L*1.46)*.78;_.y=Ma(_.y,da*.38+.038*(V-ea),j),_.x=Ma(_.x,ma*.22+.052*C.lean+.013*(V+ea),j),_.z=Ma(_.z,ya*.33+.025*(V-ea),j),_.lean=Ma(_.lean,C.lean,j),_.breathe=Ma(_.breathe,ka,j);const{x:wa,y:Aa,z:za,breathe:$a}=_;y.rotation.set(.31*wa,.23*Aa,.27*za,"YXZ"),g.rotation.set(.39*wa,.36*Aa,.34*za,"YXZ"),m.rotation.set(.3*wa-.008*$a,.41*Aa,.39*za,"YXZ"),m.position.y=u[3].y-u[2].y+2.05*$a,f.position.x=u[0].x+_.lean*1.4+Aa*42,k.rotation.set(.24*(ma-wa),.42*(da-Aa),.43*(ya-za),"YXZ"),v.rotation.set(.14*(ma-wa),.16*(da-Aa),.13*(ya-za),"YXZ"),S&&(S.head.rotation.set(.62*(ma-wa),.42*(da-Aa),.44*(ya-za),"YXZ"),S.head.position.set(0,0,0));const va=Eu.shoulder,na=L*12%(va.length-1),xa=Math.floor(na);for(let ja=0;ja<2;ja++){const Ca=ja?1:-1,pa=6+ja*4,Oa=ja?D:N,Ja=va[xa][ja],at=va[xa+1][ja],dt=va[0][ja],ht=qt=>(Ma(Ja[qt],at[qt],na-xa)-dt[qt])*(C.voice?.41:.18),Fa=ja?ea:V,Et=ga((Oa.w.z-105)/175,-.6,1)*Fa;h[pa].rotation.set(.009*$a,-Ca*(Et*.14+Fa*.07+ht(2)*.004),Ca*(.081*Fa+.004*ht(1)),"YXZ")}s.updateWorldMatrix(!0,!0);for(let ja=0;ja<2;ja++){const Ca=ja?1:-1,pa=7+4*ja,Oa=ja?D:N;h[pa].getWorldPosition(Oa.sh),Oa.sh.x*=Ca,Qs(Oa),O(pa,pa-1,H.set(Ca*Oa.e.x,Oa.e.y,Oa.e.z)),O(pa+1,pa,H.set(Ca*Oa.w.x,Oa.w.y,Oa.w.z))}return U.makeRotationX(-Ls).setPosition(Sn).invert(),Y.multiplyMatrices(U,m.matrixWorld).multiply(G[3]),J.multiplyMatrices(U,k.matrixWorld).multiply(G[4]),S?I.multiplyMatrices(U,S.head.matrixWorld).multiply(F):I.multiplyMatrices(U,v.matrixWorld).multiply(G[5]),{pitch:ma,yaw:da,roll:ya,breath:$a}}return{mesh:s,bones:h,socket:w,mount:p,update:K,chestMatrix:Y,headMatrix:I,collarMatrix:J,turns:_}}function a9(l,o){const c=new Z.PlaneGeometry(592,412,104,76),s=oa(),u=oa(),h=new Z.ShaderMaterial({transparent:!0,depthWrite:!1,forceSinglePass:!0,side:Z.DoubleSide,uniforms:{atlas:{value:o},head:{value:l.headMatrix},ribs:{value:l.chestMatrix},left:{value:s},right:{value:u}},vertexShader:`
   varying vec2 tc;
   varying vec3 P;
   uniform mat4 head,ribs;
   uniform vec3 left,right;
   float bell(float k){return exp(-k*k);}
   void main(){
    float x=position.x,y=294.-position.y,a=abs(x);
    tc=vec2(.5+x/800.,1.-y/800.);
    vec3 shoulder=x<0.?left:right;
    float h=smoothstep(218.,457.,y),outer=smoothstep(142.,246.,a);
    float fold=sin(a*.097-y*.064+cos(a*.073))*.72+sin(.15*a-.102*y)*.24;
    float gusset=bell((y-412.)/56.)*smoothstep(80.,191.,a);
    float z=-207.+h*(73.-66.*outer)+gusset*(56.+13.*fold)-48.*bell((y-250.)/87.)*outer;
    vec4 ref=vec4(x,754.-y,z,1.);
    vec3 base=(ribs*ref).xyz;
    base+=vec3(sign(x)*shoulder.z*.082,shoulder.x*.67,shoulder.y*.51)*(outer*.52+.48);
    base.z+=gusset*(shoulder.x*.27+3.6)*fold;
    P=mix((head*ref).xyz,base,h);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
   }`,fragmentShader:`
   uniform sampler2D atlas;
   varying vec2 tc;varying vec3 P;
   void main(){
    vec4 s=texture2D(atlas,tc);
    float x=abs(tc.x-.5)*800.,y=(1.-tc.y)*800.;
    float width=111.+.35*clamp(y-230.,-75.,157.);
    float edge=smoothstep(width-16.,width+31.,x);
    float hem=1.-smoothstep(430.,494.,y);
    float alpha=s.a*edge*smoothstep(131.,248.,y)*hem;
    if(alpha<.003)discard;
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));if(n.z<0.)n=-n;
    float light=dot(n,normalize(vec3(-.48,.53,1.)));
    vec3 base=pow(s.rgb,vec3(.45455));
    float glint=pow(max(0.,dot(n,normalize(vec3(-.25,.22,1.)))),14.);
    float gold=smoothstep(.11,.4,base.r-base.b*.78);
    base*=.68+.23*light;
    base+=mix(vec3(.014,.054,.069),vec3(.156,.101,.032),gold)*glint;
    gl_FragColor=vec4(base,alpha);
   }`}),f=new Z.Mesh(c,h);return f.frustumCulled=!1,f.name="Hood · drape from skull to shoulders",f.renderOrder=2,{mesh:f,move:g=>{f.visible=l.socket.children.length>0;const[m,k]=g;s.set(m.lift,m.advance,m.draw),u.set(k.lift,k.advance,k.draw)}}}const $n=l=>Ye(-l*l),Lu=Ls;function t9(l,o){const c=new Z.Group;c.rotation.x=-Lu,c.position.copy(Sn);const s=P8(window.MoonHand.body),u=a9(s,l);c.add(s.mesh,u.mesh),c.name="High collar, fitted gown and curls";const h=new Z.BufferGeometry,f=88,y=76,g=(f+1)*(y+1),m=new Z.BufferAttribute(new Float32Array(g*3),3).setUsage(Z.DynamicDrawUsage),k=new Z.BufferAttribute(new Float32Array(g*2),2),v=[],w=new Float32Array(g),S=new Float32Array(g),b=new Float32Array(g),p=new Float32Array(g);for(let I=0;I<=y;I++){const J=I/y,G=Ma(330,745,J),K=285-56*ba(G,431,510)-29*ba(G,529,723);for(let L=0;L<=f;L++){const $=L/f,N=I*(f+1)+L,D=(2*$-1)*K,P=$l(D),ia=$n((G-562)/91)*$n((P-76)/92),j=ba(G,433,531),R=ca(P*.079+(G-476)*.017+1.28*ca(G*.018+D*.018))+.4*Ta(D*.146-G*.021),V=$n((G-638+P*.37)/57),ea=ca(G*.138+P*.045+2.2*Ta(.026*P));w[N]=-132+43*ia-71*(D/K)**2+23*$n((G-418)/38)+j*(4.5*R+5.4*V*ea)+3.6*$n(D/4),b[N]=D,p[N]=G,S[N]=j*(R+V*ea),k.setXY(N,.5+D/800,1-G/800),L<f&&I<y&&v.push(N,N+f+1,N+1,N+1,N+f+1,N+f+2)}}h.setAttribute("uv",k),h.setAttribute("position",m),h.setIndex(v);const E=Ys(h,f,y),A={atlas:{value:l},velvet:{value:o},handL:{value:oa()},handR:{value:oa()}},M=new Z.ShaderMaterial({uniforms:A,transparent:!0,depthWrite:!1,side:Z.DoubleSide,forceSinglePass:!0,vertexShader:`varying vec2 st;varying vec3 P,N;
   void main(){N=normalMatrix*normal;st=uv;P=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
   varying vec2 st;varying vec3 P,N;
   uniform sampler2D atlas,velvet;
   uniform vec3 handL,handR;
   float shadow(vec3 q){vec3 d=P-q;return exp(-dot(d.xy,d.xy)/7800.)*exp(-abs(d.z)*.0045);}
   void main(){
    vec3 n=normalize(N);
    vec4 src=texture2D(atlas,st);
    vec3 base=pow(src.rgb,vec3(.45455));
    float x=abs(st.x-.5)*800.,y=(1.-st.y)*800.;
    float coverage=smoothstep(341.,386.,y)*(1.-smoothstep(717.,745.,y));
    float side=smoothstep(431.,467.,y);
    float hem=smoothstep(372.,440.,y);
    coverage*=mix(src.a,1.-smoothstep(199.,232.,x),side);
    if(coverage<.005)discard;
    vec3 tex=pow(texture2D(velvet,vec2(.135+(x-208.)*.00165,.78-(y-420.)*.00194)).rgb,vec3(.45455));
    // The projecting gold centre and recessed side panels have independent grain.
    float sidePanel=smoothstep(49.,74.,x)*hem;
    vec3 velvetSide=mix(vec3(.014,.054,.075)+tex*.42,tex,.48*smoothstep(136.,204.,x));
    base=mix(base,velvetSide,sidePanel);
    float thread=smoothstep(.07,.4,base.r-base.b*.52);
    float light=dot(n,normalize(vec3(-.58,.71,.65)));
    float hot=pow(max(0.,dot(n,normalize(vec3(-.36,.37,1.)))),19.);
    float falloff=1.-.36*smoothstep(41.,79.,x)*hem;
    vec3 c=base*(.74+.29*light)*falloff;
    c+=hot*mix(vec3(.015,.064,.093),vec3(.235,.142,.048),thread);
    c*=1.-.37*(shadow(handL)+shadow(handR));
    c*=1.-.62*smoothstep(680.,731.,y);
    gl_FragColor=vec4(c,coverage);
   }`}),T=new Z.Mesh(h,M);T.frustumCulled=!1,T.name="Darted bodice and raised centre seam",T.renderOrder=1,c.add(T);const q=Y8(l,A.handL,A.handR);c.add(q.root);const O=[$u(-1,o),$u(1,o)];for(const I of O)c.add(I.mesh);const _=[{lift:0,advance:0,draw:0},{lift:0,advance:0,draw:0}];let H=-1;function U(I,J,G,F=!1){const K=G-H;F=F||H<0||K<0||K>.23,H=G;const{breath:L,yaw:$,roll:N,pitch:D}=s.update(G,K,I,J,F),P=F?1:1-Ye(-K*9.6),ia=[I,J];for(let j=0;j<2;j++){const R=ia[j],V=_[j];O[j].pose(R,K,F),V.lift=Ma(V.lift,R.sh.y-Cl.y+.045*(R.w.y-56),P),V.advance=Ma(V.advance,R.sh.z-Cl.z,P),V.draw=Ma(V.draw,R.e.x-365,P);const ea=j===0?A.handL:A.handR;ea.value.copy(R.w).addScaledVector(R.dir,79).sub(Sn).applyAxisAngle(ju,Lu),ea.value.x*=j===0?-1:1}u.move(_);for(let j=0;j<=y;j++){const R=p[j*(f+1)],V=ba(R,726,457),ea=ba(R,447,360),da=ca((R-420)*.022-G*1.46),ya=$n((R-514)/102);for(let ma=0;ma<=f;ma++){const ka=j*(f+1)+ma,wa=b[ka],Aa=$l(wa),za=_[wa<0?0:1],$a=ba(Aa,25,209)*V,va=$a*(za.lift*.53+.04*za.draw),na=wa+$*ea*5+wa*.013*L*ya+$a*(wa<0?-1:1)*(.092*za.draw+1.44*da),xa=754-R+va*.55+L*ya*2.7+ea*D*7+S[ka]*(.6*da+za.lift*.062),ja=w[ka]+L*ya*7.8+za.advance*$a*.28+S[ka]*(.69*da+za.lift*.117)-D*24*ea;Y.set(na,xa,ja).applyMatrix4(s.chestMatrix),m.setXYZ(ka,Ma(na,Y.x,V),Ma(xa,Y.y,V),Ma(ja,Y.z,V))}}m.needsUpdate=!0,E(),q.move(G,$,N,D,L,_,F),q.root.matrixAutoUpdate=!1,q.root.matrix.copy(s.chestMatrix),q.root.matrixWorldNeedsUpdate=!0}const Y=oa();return{root:c,pose:U,curls:q,surface:h,panels:O,skeleton:s}}const Ce={watch:5.6,paw:1.67,stretch:7.8,walk:12.4,knead:3.9,sleep:12.8,pet:3.03,wake:1.48,curious:3.05},Yu=.16,Dl=1.335;function Zi(l,o,c){const s=ga((l-o)/(c-o)),u=.14;return(s<u?s*s/(2*u):s>1-u?1-u-(1-s)**2/(2*u):s-u/2)/(1-u)}function Zs(l){const o=Zi(l,.14,3.47),c=Zi(l,5.32,8.65),s=Zi(l,3.31,5.43)-Zi(l,8.47,10.53);return{x:-1700*(o-c),yaw:Yu*(1-qa(l,0,.76,10,10.58))+Xa*s}}const Xu=[[3.06,5.7],[8.24,10.76]],Ks=2.45;function Js(l){let o=l;for(const[c,s]of Xu)o+=ga(l-c,0,s-c)*(Ks-1);return o}function e9(l){let o=l;for(const[c,s]of Xu)o-=ga(o-c,0,(s-c)*Ks)*(1-1/Ks);return o}function n9(l,o,c){const s=Js(l)/Dl-(c<0?.5:0)-(o?.235:0),u=s-Math.floor(s),h=.44,f=ca(Xa*ga(u/h))**2,y=Js(l)-u*Dl,g=o?-317:290,m=c*(o?98:101);function k(A){const M=e9(A),T=Zs(M),q=m+c*39*(qa(M,2.86,3.32,5.45,5.88)+qa(M,8.08,8.46,10.46,10.86));return{x:T.x+g*Ta(T.yaw)+q*ca(T.yaw),z:q*Ta(T.yaw)-g*ca(T.yaw),yaw:T.yaw}}const v=k(y-(1-h)*Dl*.5),w=k(y+(1+h)*Dl*.5),S=Zs(l),b=ba(u,0,h),p=Ma(v.x,w.x,b)-S.x,E=Ma(v.z,w.z,b);return{x:p*Ta(S.yaw)-E*ca(S.yaw),z:p*ca(S.yaw)+E*Ta(S.yaw)+c*f*14,lift:f,flex:f*Ta(Xa*u/h),twist:Ma(v.yaw,w.yaw,b)-S.yaw}}function l9(l,o,c,s=0,u=0,h=0,f=0){const y=ma=>l===ma?o:-10,g=y("stretch"),m=y("walk"),k=y("knead"),v=y("paw"),w=y("wake"),S=ba(y("sleep"),0,1.95)+(w>=0?ba(w,1.05,0):0),b=qa(y("pet"),0,.65,2.25,3),p=qa(v,.01,.3,.92,1.55),E=qa(v,.025,.24,.32,.54)+.34*qa(v,.8,.94,1.06,1.34),A=qa(v,.38,.66,.84,1.32),M=qa(y("curious"),0,.63,1.79,2.96),T=Ua(qa(w,.28,.61,.83,1.46),f),q=qa(w,.48,.67,.94,1.17)*ca(23*w),O=ma=>{const ka=ga(ma);return ka*ka*ka*(10+ka*(-15+6*ka))},_=(ma,ka)=>O((g-ma)/(ka-ma)),H=(ma,ka,wa,Aa)=>_(ma,ka)*(1-_(wa,Aa)),U=H(0,.69,.69,1.59),Y=H(.63,2.56,3.74,5.41),I=H(1.9,3.32,3.38,4.36),J=H(3.47,4.58,4.59,5.58),G=H(4.18,5.87,5.94,7.62),F=_(1.04,2.99)+(m>=0?ba(m,11.86,10.78):0),K=_(3.86,5.57)+(m>=0?ba(m,11.98,10.69):0),L=_(2.04,4.26)*.49+_(5.68,7.61)*.51+(m>=0?ba(m,12.37,10.96):0),$=m>=0,N=qa(m,0,.44,10.4,10.98),D=2*Xa*Js(m)/Dl,P=ca(D*2-.9)*N,ia=qa(k,0,.53,3.2,3.86),j=ca(k*Xa*1.66)*ia,R=ca(c*1.38),V=(1-S)*(1-.86*H(.27,1.48,6.3,7.76)),ea=qa(c%5.41,.42,.54,.58,.81)*.69+qa(c%5.41,.81,.91,.94,1.12)*.34,da=ca(c*1.54-.44);return{...$?Zs(m):{x:0,yaw:Yu},walk:m,stretchTime:g,stand:K,hips:F,gather:U,bow:Y,sink:I,chin:J,arch:G,tailUp:L,pet:b,asleep:S,lift:E,reach:A,bat:p,alert:T,curious:M,stride:N,footfall:P,beat:D,knead:ia,press:j,frontReach:H(.29,1.95,4.85,5.62),farReach:H(.79,2.31,4.19,4.94),stepIn:H(4.82,5.17,5.17,5.66),farStepIn:H(4.06,4.43,4.43,4.82),blink:Ua(h,S,b*.94,H(.39,1.87,3.84,4.92),.79*H(4.95,5.76,6.08,7.25),ia*.81),ear:ga(V*ea+.36*b+.22*T+.3*Y+.17*G+.29*Math.abs(q)),look:ga(s-.68*M-.6*Y+.25*R,-1,1),glance:V*(.28*s-.34*M-.24*b+.045*R)+q*.17,pitch:V*(.18*u-.12*b+.035*Ta(c*1.67))+.13*p+.14*M-.09*T,tilt:V*(.039*ca(c*1.16)+M*.185+b*.135-.065*T)+q*.28,wag:V*(.28*da+.088*ca(2.8*c)+.16*T+.19*p)-.31*Y+.19*G}}const Gu={rest:[1,1],breathe:[20,5],welcome:[24,6],invite:[28,7],offer:[28,7],topic:[35,7],listen:[40,8],look:[24,6],explain:[40,8],read:[35,7],speak:[36,6],five:[64,8],"five-narrow":[64,8],wave:[56,8],aside:[36,6],cat:[30,6],pet:[42,7],petNear:[42,7],petRoom:[42,7],petLap:[42,7],greet:[36,6],think:[36,6],write:[30,6],present:[36,6],finish:[40,8],"invite-narrow":[28,7],"offer-narrow":[28,7],"listen-narrow":[40,8],"speak-narrow":[36,6],"aside-narrow":[36,6],"present-narrow":[36,6],"wave-narrow":[56,8]},Vu=[39,8],i9={theta:.85,width:784,height:800,limit:.36,angles:13},o9={watch:[40,8],pet:[36,6],paw:[24,6],sleep:[24,6],stretch:[120,10],wake:[20,5],curious:[32,8],knead:[48,8],walk:[40,8],"walk-1":[40,8],"walk-2":[40,8],"walk-3":[40,8]},Fs={...Object.fromEntries(Object.entries(Gu).map(([l,o])=>["arm-"+l,o])),...Object.fromEntries(Object.entries(o9).map(([l,o])=>["cat-"+l,o])),dealer:Vu};function Qu(l,o){const c=new Map;let s="";function u(y){for(;c.size>y;)c.delete(c.keys().next().value)}function h(y){let g=c.get(y);if(g)y!==s&&(c.delete(y),c.set(y,g));else{const m=new Image;m.decoding="async",m.src="./room/"+l+"/"+y+".webp";const k={image:m,pending:typeof m.decode=="function"};if(k.pending){const v=()=>{k.pending=!1};m.decode().then(v,v)}g=k,c.set(y,g),u(o)}return s=y,!g.pending&&g.image.complete&&g.image.naturalWidth?g.image:null}function f(y){for(const g of c.keys())g.startsWith(y)&&c.delete(g)}return{load:h,drop:f,trim:u}}const Zu=Qu("frames",4),En=Zu.load,Ki=Zu.drop;function Ku(l,o,c,s,u,h=0,f=0,y=En(o)){if(!y||!Fs[o])return!1;const[g,m]=Fs[o],k=Math.round(ga(c)*(g-1)),v=y.naturalWidth/m,w=y.naturalHeight/Math.ceil(g/m);return l.drawImage(y,k%m*v,Math.floor(k/m)*w,v,w,h,f,s,u),!0}function Ji(l,o,c){const[s,u]=Fs[o]||[1,1],h=Math.round(ga(c)*(s-1)),f=o+"@"+h;if(l.dataset.pose===f)return!0;const y=En(o);if(!y)return!1;const g=l.getContext("2d");if(!g)return!1;const m=y.naturalWidth/u,k=y.naturalHeight/Math.ceil(s/u);return(l.width!==m||l.height!==k)&&(l.width=m,l.height=k),g.clearRect(0,0,m,k),Ku(g,o,c,m,k,0,0,y),l.dataset.pose=f,!0}function s9(l){const o=C.action;return l>C.quietUntil||C.phase==="home"&&(o==="idle"||o==="cat")||o==="idle"&&C.variant!==0?"breathe":o==="invite"?C.variant<0?"offer":"invite":o==="pet"&&C.phase==="talk"?C.handY>129?"petLap":"petRoom":o==="pet"&&C.handX<275?"petNear":o==="idle"?"look":o==="speak"&&C.variant===2?"wave":o==="speak"&&C.variant<0?"aside":o}function r9(l,o,c){if(o==="walk"){const u=ga(c/Ce.walk)*4,h=_a(3,Math.floor(u));return h<3&&u-h>.64&&En("cat-walk-"+(h+1)),Ji(l,h?"cat-walk-"+h:"cat-walk",u-h)}o==="stretch"&&c>Ce.stretch-.9&&En("cat-walk");const s=o==="sleep"?c/1.96:o==="watch"?c%4.2/4.2:c/Ce[o];return Ji(l,"cat-"+o,s)}let Ju=!1;const Rl={webgl:"waiting"};function Fi(){if(Ju)return;Ju=!0;const l=document.getElementById("reader"),o=document.getElementById("arms"),c=document.getElementById("dealer"),s=document.createElement("canvas"),u=document.createElement("canvas");s.className="gesture-reel",u.className="table-reel",s.hidden=u.hidden=!0,o.append(s),c.append(u);let h=0,f=!1,y=!1,g=-1;const m=()=>requestAnimationFrame(k);function k(v){if(document.hidden){document.addEventListener("visibilitychange",m,{once:!0});return}const w=!C.still&&(C.lite||Rl.webgl==="failed");if(!w||C.hidden||C.phase==="meeting"){f&&(!w||C.phase==="meeting")&&(s.hidden||(s.hidden=!0),u.hidden||(u.hidden=!0),l.dataset.arms==="frames"&&l.removeAttribute("data-arms"),Ki("arm-"),Ki("dealer"),f=y=!1),window.setTimeout(m,135);return}if(requestAnimationFrame(k),v-h<37)return;const S=C.phase==="draw"||C.phase==="extra",b=S||C.phase==="shuffle"||C.phase==="cut",p=b?En("dealer"):null;f||(b||En("arm-rest"),f=!0);const E=b&&(y||v-C.entered>412);if(y!==E&&(Ki(E?"arm-":"dealer"),y=E),!E){if(h=v,u.hidden||(u.hidden=!0),b&&!s.hidden)return;const I=s9(v),J=I+"-narrow",G="arm-"+(_u(innerWidth,innerHeight)>.12&&J in Gu?J:I),F=I==="five"?x8(v,C.began):G==="arm-breathe"?.5-.5*Math.cos(v*Math.PI/2210):ga((v-C.began)/1e3/C.duration);(Ji(s,G,F)||Ji(s,"arm-rest",0))&&(s.hidden&&(s.hidden=!1),l.dataset.arms!=="frames"&&(l.dataset.arms="frames"),I==="five"&&s.dataset.pose?.startsWith("arm-five")&&pu(s,G.endsWith("-narrow")?.687:.73,.27,v));return}if(s.hidden||(s.hidden=!0),!p||S&&(v-C.moved>C.dwell||C.work==="draw")){h=v,u.hidden||(u.hidden=!0);return}if(C.lite&&!S&&v-C.entered>1300&&v-C.moved>C.dwell&&g===C.cut&&v-h<95)return;h=v,g=C.cut;const A=innerWidth,M=innerHeight,T=S?null:document.querySelector(".stack"),q=T?.getBoundingClientRect(),O={cx:q?q.left+q.width/2:A*.5,cy:q?q.top+q.height/2:M*.493,w:A,h:M,scale:Ru(A,M,T?.offsetWidth),draw:S,split:C.phase==="cut"},_=Bu(v,O);if(!_){u.hidden||(u.hidden=!0);return}u.style.opacity!==String(_)&&(u.style.opacity=String(_));const H=_a(1.45,devicePixelRatio,1550/A),U=u.getContext("2d");if(!U)return;(u.width!==Math.round(A*H)||u.height!==Math.round(M*H))&&(u.width=Math.round(A*H),u.height=Math.round(M*H)),U.clearRect(0,0,u.width,u.height);const Y=H*O.scale;for(const I of[-1,1]){const J=Uu(I,v,O);if(J.away)continue;U.setTransform(I*Y,0,0,Y,O.cx*H+J.w.x*I*Y,O.cy*H+J.w.z*Y);const G=i9,F=Math.atan2(J.dir.z,-J.dir.x),K=Math.atan2(J.w.z-J.e.z,J.e.x-J.w.x),L=ga(.5+(F-K)/G.limit*.5),$=Math.round(L*(G.angles-1))+G.angles*Math.round(ga(J.grasp)*2);U.rotate(G.theta-F),Ku(U,"dealer",$/(Vu[0]-1),G.width,G.height,-260,-560,p),U.resetTransform()}u.hidden&&(u.hidden=!1)}requestAnimationFrame(k)}let Fu=!1,Z0=null,Ne=!1;function c9(l,o){Z0={model:l,advance:o}}const u9=()=>!!(Z0&&Ne&&!C.lite&&!C.still&&C.phase!=="meeting"&&!C.hidden);function f9(l){if(Fu)return;if(!Z||!window.WebGL2RenderingContext){Rl.webgl="failed",Fi();return}const o=document.createElement("canvas"),c=du(o);if(Fu=!0,!c){Rl.webgl="failed",Fi();return}const s=document.getElementById("arms"),u=document.getElementById("dealer"),h=document.getElementById("torso"),f=document.getElementById("reader"),y=()=>{Ne=!1,f.removeAttribute("data-joined"),f.removeAttribute("data-arms"),o.hidden=!0,Rl.webgl="failed",Fi()};o.addEventListener("webglcontextlost",g=>{g.preventDefault(),y()}),o.addEventListener("webglcontextrestored",()=>{o.hidden=!1}),l("./room/hand.js").then(async()=>{const g=window.MoonHand,[m,k,v]=await Promise.all([Hi(g.skin),Hi(g.velvet),Hi(g.torso),h.decode()]),w=B8(g,m,k),S=w(-1),b=w(1),p=t9(v,k),E=new Z.Vector3,A=new Z.Vector3,M=new Z.Scene,T=new Z.OrthographicCamera(-640,640,570,-150,5,7200);M.add(p.root,S.root,b.root),hu(M);const q=qu(),O=qu();o.id="gestures";let _="",H=0,U=0,Y=0,I=!1;const J={cx:0,cy:0,scale:1,w:0,h:0,draw:!1,split:!1};function G(N){const D=innerWidth,P=innerHeight;H=D,U=P;const ia=_a(1.6,devicePixelRatio||1);if(_=N?"table":"person",N)u.append(o),c.setSize(Math.ceil(Math.min(D*ia,1920)),Math.ceil(Math.min(P*ia,1280)),!1);else{s.append(o),o.style.opacity="";const j=ga(Math.round(P*1.82*ia),1136,2160);c.setSize(j,Math.round(j*(Ne?960:720)/1280),!1),T.left=-640,T.right=640,T.top=Ne?800:570,T.bottom=Ne?-160:-150,N8(T)}}function F(){const N=document.querySelector(".shuffle-table .stack"),D=J,P=N?.getBoundingClientRect();D.draw=!P,D.split=C.phase==="cut",D.w=innerWidth,D.h=innerHeight,D.cx=P?P.left+P.width/2:D.w*.5,D.cy=P?P.top+P.height/2:D.h*.493,D.scale=Ru(D.w,D.h,N?.offsetWidth),T.left=-D.cx/D.scale,T.right=(D.w-D.cx)/D.scale,T.top=D.cy/D.scale,T.bottom=(D.cy-D.h)/D.scale,T.position.set(0,4200,0),T.up.set(0,0,-1),T.lookAt(0,0,0),T.updateProjectionMatrix()}function K(){Ne=!1,p.skeleton.mount(null),f.hasAttribute("data-joined")&&f.removeAttribute("data-joined")}const L=N=>{if(C.still||C.lite||C.phase==="meeting"||o.hidden){K(),(C.still||C.lite)&&$(),window.setTimeout(()=>requestAnimationFrame(L),120);return}if(C.hidden||document.hidden){window.setTimeout(()=>requestAnimationFrame(L),120);return}const D=N-C.entered,P=["shuffle","cut","draw","extra"].includes(C.phase)&&(D>447||_==="table");if(P&&(C.phase==="draw"||C.phase==="extra")&&N-C.moved>C.dwell+148){I||(c.clear(),I=!0),requestAnimationFrame(L);return}const j=I||_!==(P?"table":"person")||!P&&Ne!==!!Z0,R=ga((N-Y)/1e3,.001,.18);if(!j&&N-Y<(P&&N-C.moved<C.dwell||N<C.quietUntil||C.voice?14:31)){requestAnimationFrame(L);return}I=!1,Y=N,Ne=!P&&!!Z0,(j||H!==innerWidth||U!==innerHeight)&&G(P),P&&(F(),o.style.opacity=String(Bu(N,J))),Ne&&Z0?(p.skeleton.mount(Z0.model),Z0.advance(N)):K();const V=_u(H,U),ea=ma=>P?Uu(ma,N,J):J8(ma,N,V),da=Du(q,ea(-1),j?1:R,P),ya=Du(O,ea(1),j?1:R,P,q);p.root.visible=!P,P||p.pose(da,ya,N/1e3,j),S.root.visible=!da.away,b.root.visible=!ya.away,da.away||S.pose(da,N/1e3,P),ya.away||b.pose(ya,N/1e3,P),c.render(M,T),!P&&C.action==="five"&&N<C.quietUntil&&(E.setFromMatrixPosition(b.bones[1].matrixWorld).lerp(A.setFromMatrixPosition(b.bones[5].matrixWorld),.61).project(T),pu(o,(1+E.x)*.5,(1-E.y)*.5,N)),f.dataset.arms!=="1"&&(f.dataset.arms="1"),Rl.webgl="active",Ne&&!f.dataset.joined&&(f.dataset.joined="1"),o.dataset.view!==_&&(o.dataset.view=_),o.dataset.action=P?C.work:C.action,o.style.visibility!=="visible"&&(o.style.visibility="visible"),requestAnimationFrame(L)};function $(){f.dataset.arms!=="frames"&&f.removeAttribute("data-arms"),o.style.visibility="hidden"}C.phase==="home"&&C.action==="welcome"&&Qa("welcome"),requestAnimationFrame(L)}).catch(g=>{y(),console.warn("Moonseer hands unavailable",g)})}function d9(l,o){if(!l||!o||typeof Worker>"u")return;const c=l.update,{nodes:s,links:u,drops:h}=l;let f;const y=URL.createObjectURL(new Blob([o],{type:"text/javascript"}));try{f=new Worker(y,{name:"Moonseer · hood and hair"})}catch{return}finally{URL.revokeObjectURL(y)}let g=new ArrayBuffer(24*(s.length+h.length)),m=-1,k=-1,v=0,w=0;const S=()=>{f.terminate(),l.update=c,l.reset()};f.onerror=S,f.onmessageerror=S,f.onmessage=({data:b})=>{if(g=b,v!==w||Math.abs(k-m)>.2)return;const p=new Float64Array(b);let E=0;for(let A=0;A<s.length;A++){const M=s[A];M.x=p[E++],M.y=p[E++],M.z=p[E++]}for(const A of h)A.obj.rotation.set(p[E++],p[E++],p[E++],"ZXY")};try{f.postMessage({nodes:s,links:u,drops:h.map(b=>b.side)})}catch{S();return}l.update=(...b)=>{const p=b[0];if((p<k||p-k>.2)&&(v++,l.reset()),k=p,!!g){m=p,w=v;try{f.postMessage({args:b,buffer:g},[g]),g=void 0}catch{S(),l.update(...b)}}}}const h9={hello:"000777766667777777777000000000aaaaaaaaaaaa666aaaaaaaaaaaaa000000000000055666666655666665000556666677777600000",chat:"000677888677777777700000000000000677776677aaaaaaa0000aa66880988888888880000000067888866aaaaaa666666500000",listen:"00066666666666800098866677765aaaaaaaaaaaa00000000677650007778898888888900000",pause:"000777777650000aaa677777777886aaaaa6650005aaa59988777776000000000000000099988888888aaaaa56aaaaaa666666000066600000",name:"000566665999999999999888855566666999555559900000000098888aaaaaa5000000",purr:"00aaaaaaaaaaa66666666665000660000000000000006666667770889999009999999555666666500000",paw:"0000008888aaaaaaaaaa0000000000000050006666677776aaaaaaa5667777aaaa500000",cat:"0006776667776aaaaaaaa5aaaaaa9999888888867777600000",choice:"00067778999559999999556666766aaaaa000000000056677777677766888888899988889955aaaaaaa000000",touch:"00055666689999999888899999999999555500000000000000000aaa99867777765000aa6666666650000888886666689998888888889000566500000",more:"0007777aa8888886666777769999999600000000000005aaaaaa98888955aaaa666566777aaaaaaaaaa000000",clarify:"000aa6776777689956aaa99966666666aaaaaa599999990000000000000000000666660aaaaaa50000099999aaaaa556676000066500000",clarifyOnly:"000aa6776aaaaa66556666666666777766667760006500000000088666666aaaaaaa5999990000666600000",finish:"000aaaaaaaaaaa665aa59885aaa666667788855666666000000000000000056aa5999999555666669999999960000000000000000600077669888899500000",question:"000aaaaaaaaaaaaaa666660000000998888667777aaa66599555556677788865aaaaaaaa000000",questionQuiet:"000000099995aa66776aaaaaaaaaaa6677677776655000000000000777766777aaaaaaaaaaaa555000000aaaa666666666aaaaaa000000",love:"0009888500055aaaa666598888865aaaaaa567777665556666866777766866776aaaaaaaaaaaaa55566666667777899988888000000000000000777885000676600000",study:"000996aaaaaaaaaaa59956aa68886776aaaaaaa55555550000000000099956aaaaaaaaaaaaaaaa600000055555588888889999888900000",money:"00098888888500066667777766677777888885000aaa68888855667776aaaaaaa5555555565550000000000066666666550005666698888888500000",people:"000999866778889566666666666666666650000000000aaaaaaaa677776aaaaaaa5566666666777777aaaaaa0000099000000",self:"00056666aaaaa9966aaaaaaaa000000000000000677889999999909aaaaaaaaaaaaa9988889566aaaaaaaaaaaaa0555555aaaaaaa000000",decide:"000a67777666778888999999955998889566665000009990000000000000000000006666677777760005667777666777aaaaaaaaaaaaaaaa6667777766677777600000",shuffle:"0007778888888866777aaaaaa50000677777aa000000000000006786666677777776aaaaaaaa6777776666600677766556666889666666555aaaa0000000",draw:"00055566aaaaaa5567777666aaaaaaaaaaaaaaaaaa5aaaaaa5555500056766600000",uncertain:"000677760000995aaaa59999999999aaaaaa555666666660000000000000000aaa666666666aaaaaa000067766aaaaa5998888899900000",first:"000aaaa650000aaaaaaaaaaa555566666667777aaa669995555500000000000000000aaaaaaaa6666777776666777666666666556666650005665500000",extra:"00066777655556aaaaa556677777777770000000000000055555566677776777777667776650006aa99998888855aaaaaaa555566655aaaa677777600000",answer:"000566665555555555550000000000566668867766666aa667889999999000000000066776677777677777776667777666776000066600000",saved:"000aaaaaa6667777666500000000000000000aa6655aaaaaa5555555555500000000066666aaaaaa99966aaaa566677776666777777776600000",woke:"000aa668856666666655a00000000000000000088aaaaa566777778956aaaaaaaaaaa500000",bye:"000667777788886000098888895aaaaaa66a6677888666677888900000000000000aa6778899888886555666999955555900000998886667777aaa500000",positions:"000005666666aaaaa500005665000678890000000000000006776666aaaaaaaaaaaaaaaaaaaaaa550000",cut:"000aa67777688888866777777766aaaaaa6550000000000000000006666666666666666777776aaaaaaaaaa5988666678800000",deal:"0006788850000000000000000000a6778886666aaa9999888888900000",reveal:"00000067766559988885aaaaaaaaaa0000000000000005aa66677788865a998806777766777760000677600000",tea:"000aaaaa59867777889988890006665566666099555999956a6867777888999998888550000000000000000000067aaaaaa666aaaaa0aaaaaaa506777888890aa00005aa00000",sigh:"000aaaaaaaaaaaaa66777777aa000000000aaaaaaaaa6656666665566666666666666666aaaaaa00000",happy:"00aaaaaaa555aaaaaa55556650005566600000000009888aaaaaa6606666665566666666777aaaaaaaaaaaaaa6677666666665500000",hurt:"00067888995555aaaaa6666677aaaa9888855aaa666667777777000000000000006aaaaaaaaaaaa6500000999999888855aaa559995555500000",story:"000aa67766aaaaa566666665000aaa00000aaa0000000000000000000055555aaaaa666677888500098888aaaaaaaaaaaa0000000000009988888666778899988865566605000676666666666aaaaa00000",joke:"000aaaa599955555566777888666677788896aa6555666650006677776500067766777770000000000000000000000aaaaa9999566556666888677680998888800000000099555566777776a677886655666500000",invite:"00067777777aa0000000089aaaaa99995666000000000000006a677888655aaaaaaa660000000000555aa6777776667777777776000677aa500000",rise01:"0006778888890000aa66556666688888899999995aaaaaaaaaaa5568800000000000000000aa66666666aaaaaa5988888998886566666500000",fall01:"000aaaaa68888889998865aaaa55666988865aaaa559999999555666777600000",rise02:"000aaa6655555555995555aaaa6666777aaaaaaaa688550000000000000aa777766777777aaaaa00000aaaaaaaaa555666599955555566550000000",fall02:"000677765000a6655666666666aaaa55677789988888000000000000000000aaaa666777766005566666556666650005555550000",rise03:"0007777776666666000066500006aaaaa65550000000000667777aaaaaaaaaa665999555667777666677777700000009566666606777666788600667776600000",fall03:"000aaa99888666777666777888899999900000aaaaa000000000000aaaaaaaa6666666000000055aaaaaaaa9888855aa666995555aaa665000666600000",rise04:"000aaaa667765aaaaaa99999999555566665aaaaaaaa5500000000006777766aaaaaaaa777766aaaa998888055555aaaaaaa5555666599555500000",rise05:"0009888966aa599888866777666666665566666aaaaaaaaa00000000000999955666666655aaaaaaaaaa5566665aaaaaaaa6655aaaaaaaa000000",fall05:"0007777699999566777666777888889999888855666666aaaaaaaaa000000000005666669995556666665aaaa00006666600000",fall06:"00099999988888850000990000778999665599999666600000000000067777668966aa9998888998888667777665555555556555566500066600000",rise07:"000667688888999955555555555aaa6778888999877777aaa99999999999000000000000000aaaa659566666778880677776aa6776000066600000",fall08:"000aa59999555566666665666666666666666066a500000000000000000000000aaaaaaaaa556666650006766aaaaaaa666660667777766aaaaaaaaaaaa6500000",rise09:"0006666667776899555555666666667886656677760aaaaa0000009000000000009888895aaa6665995555aaaaa666550000099995555555aa66776666776000066650000",rise10:"00099999555555aa9888999967777666666666666aaaaaaaaa0000000000956aaaaaaaaaaaaaa000000000aaaaa9867777776aaaaaaa999888896aaaaaaaaaaa5500000",fall10:"000988888888aaa988895aaaaa660555500009955aaaaaa667777600000000000000005555aaaaaa99988800988888995aaaaaaa555678889999999000000",rise11:"0000006669999999999556677777766777776aaaa66500000aaaa000000000777767777600056606666666650555555566666667777666666665555665500055500000",fall11:"000aaaaaa988888866677766666666677760000a6666666665566666066660006666999550000000000000aa68996aaa98888666777aa55555aaaaaa55566666667777760006676600000",rise12:"00086777776666666660a678889000000000067777aaaaaaa67760000998888886555599955550000000009999559995aaaaa599999999556666666550000",fall12:"000677666666667788856666655000566999555688888889000000000000006a655666688677776666666667777aa0aaaaa5566665aaaaaaaaaa6650000666500000",rise13:"000aaaaa59677777689999988886667778889556660aaaaaaaaaaaa0000000000000000000aaaaa66566777777000000006aaaaaa66677766777766677885000a66666666500000",fall13:"00098885aaaaa665995555aaaaaaaaaaa5667786666668856aa5555666666660000000000056555666600000995555606655556666999955566665500055500000",fall14:"000956aaaaaaa55667776aaaaa66599999555067777766666566777600067665000000000000000999999990000956776000aa66566666666666665500000",rise15:"000aaaa6655555aaaaaa6665555566666656600000000000000000000aaa677777776999950000000000000056666667777765aaaaaaaaaaaaaaaaa555555555555559996aaa55998889900000",fall15:"000667777777770000000000000000095aaaaaaaaaaaa998888866666666666665500000000000000000000000099995556666666667776500066aaaaaa56666666659888889955aaaaa599867777600000",rise16:"0005666666677777a655556666655566666a067777768888888aaa0000000000000000000000067777766777777777777000000000000000000556666666777886555566666689999999900000",fall16:"0009888555677886aa67778888650aaaaa66666666aaaaaaa59999555550000000000000000000056666aaaaa66666777a65500000000000666666677777776aaaaa5666777766667777660000",fall17:"00056aa55988886677776006777776777776659955555555666666660000000000000000000000000000aaaaaaa5555555555000aaaaaaaaa99995aa5556666666598885556899956666666666665500000",rise18:"0005666888677776aa6777650000000000000056666668999877777665566677777770000000000000666666aaaaa55999999999995556666666665566776655566666500000",fall18:"000999995567777776777777a666666666666aaa00000000000000000000567777665aaaaaaaa00000000000005aaaaaa5555566666600005666666666655500000",rise19:"00099999999955555555aaaaaaaa000008867777aa5aaaaa67766aaaaaaaaaaaaaaaa59956a5500066600000",fall19:"000aaaaaa599999999995555000009598888865566666aaaaaaaaaa000000000000000aaa68866aaaa9888889990aa56666666600000000555666665aaaaaaa999999000000",rise20:"00077776666aaaa009988885599556777766666886666655aaaa0000000000000555aaaaaa5556666666688666666776000066600000",fall20:"00000aaaaaaaaaa5555566556666668866776aaa5000000000000000000000aa67aaaaaaaaa5555555550000000000006776666665000556599998888900000",rise21:"000aaaa5988888886777766666666665556666666000000000000000000000667776777770677777765aaaaaaa00000000009888866666666656666665500056650000666600000",fall21:"000aaaaa99999996677788666677777666667777776aaaaaa00000000000000000000000667777776aaaaa66599999555559900000000006777888666678888888999996aaaaaaa00000",rise22:"000667777777000000000000005677776777778999999955666665aaaaaaaaaaaaaaaaaa665500000000000000000000888888556666666aaaaaa5666666666677788890999999aaaaa000066650000",fall22:"000aaaaa665000aaaa655000aaaaaa66665555550000000000000000a6777766777789999999999999555500000000000056666677766aaaaa5667777650005665aaaaaaaa506666650000",rise23:"0007777766777766556666660055aaaaa5666777666666666600000000000000000000000000677888566666656678860000aaaa9988889999988880566669999999990000000",fall23:"00067777766677888899999999998889955650000099955556666667777777000000000000000000077766999995aa6788889995556677888556666665000000000000000666677788895555666aaaaaaa500000",rise24:"00099677766aaaaaaaaaaaa5999999996777770000000000000000aaaaa9999966668999999995667776655666665aaa67766aaaa500006666600000",fall24:"000aaaaaa55677776000000aaaaaa67766aa67778888885000677666666666aaaaaa0000000000000000000006666aaaaaaa5556666699995556888888899000000000666668999888885aaaaaa66556666550005565500000",rise25:"000867777000566665aaaaaaaaaaa556667700666000000000000000000000555555555666666777766a67788865aaaa0000000000000aaaa9956aaaaa66776077888999999995aaaaa00000",fall25:"0000009995aaa98888866aaaaaaaaaaa66677777a0000000000000009999999955aa67776666777700777777700000000000000777776666666655555555555667766aaaaa9998666788885aaaaaaaaa0aaaaaa000000",rise26:"000aaaaa55aaaaaaaaa00000000000000066666698888889998888889555555aaaaaaaa555566899999999000000000000000000aaaaa9999999956aaaaa5099555555566559888889955aaa6777600000",fall26:"000988855aaa66666666669999999900000aaaaaaaaa5666666666666a666500000000000000000006aaaaaa677777777776000000000000099999996aa66666666655666665500055655500000",rise27:"000667777770000000000000088888895567777aaaaaa677777666677776666788890000000000000000000665999999995550aaaaaaa000000000055555555500005666666666666777776aaaaaa665500000",fall27:"000aaa66000067766777766666666666667777777660777aaaaaaa000000000000000000aaaa55677777776aaaaa6699999555555000000005555aaaaa5666666655000777766aaaaaa0000000",rise28:"000677778866666665aaaaaaa0000000000000000aaaa6699995555555555550000000988888995555666999998890000999000000",fall28:"0000009999aa998888056aa666777760005aaaaaaaaa55666666600000000000000a555666666aaaaaaaaaaa00000000aaa5566666666666666777aaaaaaaaaa55556666990000000059888888886666665550000",rise29:"0009995555aaaaaa59888889955566666666666666a00000000000000000076666aaaaaa55995555555aa677760866a5556665aaaaaaa50000000000006aaaaaa5088888500005556666550000",fall29:"000777788999999999999999aaaaaaaa665500000000009aaaaaaa00000aaaa660000000000000000000000aaa50000aaaaa500000766aaaaaa5556666666aaaaaaaa55555000066776600000",rise30:"00067777888888999888886677777660000000000856666aaaaaaa599988885667776655566666660000000000000000000006666650005666aaaa665999955555667776666666665aaaaaaaaaaaaaaa66500000",fall30:"00098885aaaaa6866aaaaaaaaa666aaaaaaaaaaa599988888859999999900000000000000000000000006786667777776aaaaa55955555aaaaa5000066665556666665aaaaa66500067776699888886aaaaaa99888888500000",rise31:"000000666888888995566666666666669888889550000000000000066777777777777600055556666666556665000556665999988800000000000000000000005566665000677665aaaaaaa666666066777776aaaaaaaaaaaa665500000",fall31:"0009885aaaaa6659999955555500000000000000aaaaaaaaaaaa00000a66666666666599988866666666666665aaa988888900000000000006666666aaaaaaaaa678888867777666aaaa5667777776666666655500000",rise32:"00067777777aaaaaaa5aaaaaaaaaaaaaaaa00000000000006777777777666666666666777765a59889950000000000000000000000a9889566666665000056666677777776655aaaa6667766aaaaa000000",fall32:"000677788899999999999aaaaaa566777777a0000000000000006666665000099995555556677888988888860667777665aaaaa0000000000000000000000556788886aaaaaaa566665000066600000",rise33:"000667777776667777776650000000000000000aaaaaaaa5556666650000095aaaaaaa0000000000000000000009999999996666666665aaaaaaaaaaa000000067776aaaaaaa0aaaaaa0000999566777600000",fall33:"000aaaaa9988889955566666655556666650000000000000000000000aa6655666666666666666600000055666666666777660006666600000",fall34:"00000a6666666665566666667777600066600000000000956aaaa667777777655aaaaaaa677776aaa67765900000000000000000005aaaaa55555555aaaaaa555666656667777899999990000666600000",rise35:"0006677777777aaaaaaaaaaa56677776aaaaa66666666666666669999999999990000000000000000005666666667777766598888500067777aa00666777776aaaa665000666600000",fall35:"000000777777776a6777788988885aaaaa9999999999999aaaaa56800000000000000000006a60000666666666659888889950aaaa666777778866a55566689999999955aaaaa0000666600000",rise36:"000005aaaa5555555aaaaaaaaaaaaaa5500006700000000000000000000006677776000888099999956777766556666666667777776aaaaa66aaaaaaa9988777777700000000009999909aaaaaaa56677666666650005666600000",rise37:"000a6777769955500006aaaaa5555555559999995555666666aaaaaaa6777000000000000000099987777765aaaaaaa555666666788888995000000000000aaaaa05aaaa59996aaaaaaaa7777776666665550000",fall37:"000566666888677777668866776aaaaaaa000000000aaaaa99999999999995556666666666666666555aaaa99988888556677700000000000006556666886666665500067766000000",rise38:"000aa67765aaaaaa56677788866aaaa66677788500056666998880000000000000000000009995aaaaaaaaaaa6aaa9888888800000000aaaa999956aa666677777aaaaa66aaaaaaaa0000aa666500000",fall38:"0006666666778888998888888888888888000000000095556666666698888855aaaaaa55556666666600000000000999999955555a667776aaaaaa00666666666666666677776655666500000",rise39:"0009888999955588888889990000000000066666500055666598888955aaaa0000009955aaaaaaaaaaaaaaaaa0000000000005555aaaa59966aaaa5500000999995aaa6778865aaaaaaaaaaaaaaaaaaaaa6500000",fall39:"00067777765555555aaaaa599999999999566a665566666aaa677770000000000000aaaaa66666777666700000aa677776667776666677777666777760006776600000",rise40:"00088888655988888895566666665566666aaaaaaa555599888888000000000000077778898888666666666666666667776650000000000000006555555aaaaaaaa5986777666aaaaaaa5686677660000",fall40:"0000067760007786677788988888866666665500000000006777766666666666600000000006777aaa88885567777669955556667777667778665556666550000aaaaaa55555500000",rise41:"00098885aaa6688777766666666666666000000000008888885598888899598888888888855550000000000000000000566666666667777699555566888889956aaaa777768677776666665500056665500066766600000",fall41:"00098889999555688888888890000000000056677776aaaa665556666666666660000000000999955677777776666666665555550566776656666666655055555aaaaaa000000",rise42:"00000066666666889666668898677768888889666666600000000000000000006778888999555555aaaaa666566677777777000000000aaaaa99956aaaaa5667777777aaaa5666688887777778995550aaaaaa6665500000",fall42:"0005556665666666667788666665500000000000aaaaaaaaaa56678888777776aaaaaaaaa67777776600000000000000006aaaaaa56666666667777a0aa7788866667777777aaaaaaa50666666500000",rise43:"000666777770000677600056aaaaa555555559888856677766500000000000000000009955550005aaa8888995666666666678895000000000000aaaa66666666666aaaaaaaa55556665556666666505566777aa00000",fall43:"000aaaaaa9888889956aaaa559888886667777766666666aaaaaaaaa000000000000000009666666500005666699955555aaaaaaaa000005a59999988886777766000667600000",rise44:"0066777777666667777667665666669998888855666600000000000000000099677777765aa000000000006777765aa677888888895566666666666665500067777699999990000066600000",fall44:"000888888899999950566666778886666666666677776aa6778665556666550000000000000000000aaaaaa66666666667776899999995aa677776a6777665666666aaaaaaaaa77777650006776600000",rise45:"000aaaaaaaaaaaaaa5aaaaaaa56777766666666a677777666666aaaaa67776550000000000006667776666777766666659956a550000999009988885556666665aaaaaaaa5555555aaaaa000000",fall45:"0007777aa6777888888955678888556666655556666999955559000000000000000005aaaaa9888889999aaaaa59999995566666aaaaaaaaaa000000000000000005aaaaa666778886aaaaaa55559999988888900000",rise46:"000005aaa55555555555aaaaa566777778999999999aaaaaaaa677788880000000000000aaaaaaaaaaaaaa666a00000006aaaaaaaaa996777766556665aaaaaaaaaaaaaaa9888955aaaa6655aaaaaaaa7777777600000",fall46:"0007777699999986777777000000006aaaaaaaaaaaaaaaaaaaaaa00aaaaaa900000000000000000996668866666669956aaaa067777777700000000000566677788998888555666699955555666500056665500000",rise47:"000aaaaaaa7777886666689956aaaaaaa00aaaaaaaaaaa998888899905aaaa9967777777000000000000000aa5999999566666566666655566666668888677770667776659888895a98888667788800000",fall47:"000aaaaa5999999098888865aaaaaa555556666656666666659000000000000006777688888950005a000988895000a665066666659999995055aaaaaa55566665aaaaaa599888888500000",fall48:"000aaaa56666666660aaaaa00005aaa50000aaa66666666666600000000000000006666666aaaaaa00006676555555aaaaaaaa55556666665aaaaaaaaa0000000006777888899996667788850000",rise49:"000aaaa566777776600000000000000666777766988888606777777700000000000aaaaa55666666500005aaaaaa55555555666666666666899900000000000000667777aaaaaaa5999999999999888855999999000000",fall49:"0009888999955568888888899000000000099999999888888000000066666666666777788888890000aaaaaaa0000000995555500006778889999955550000aaaaaaaa566666a0988888999988888888500000",fall50:"000aaaa65000aaaaaaaaaa55556666666600000000000000000056669999988866666655000000000000005555599888885aaaaaaaaaaa665999955550006777600000",fall51:"000888889996aaaa5556666666666666aaaaa55677777aa5590000000000000000000000000000005555aaaaaaaa55566665500006666650000",rise52:"0009999667776667777aaaa6777766000000000000000666666aaaaa55556666666666666600000000000000867777777667777765aaaaaa5667777768899888900000",fall52:"000988888895aaaaaaaaaaa99888880000000000000000866666665aa677776aaaaaaa56677765995555999956aaaaa0000000000000006666aaaaaaaa555666665550000",rise53:"000aaaa6677777777000000000000aaaaa66666777776aa677777666666666666000000000000000000667777777655555555aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa6500006650000",rise54:"000aaaaa55566666665556666666777766666666800000000000000566999888888888866777aa5500000000000000777aaa677688888899999999999995aaaa00000",fall54:"000aa6777766666666677776656688867777650000000000006aaaaaaaaaaa669999888899988888800000aaaaa588888800008966aa556666666677777aaaaaa599999900000",fall55:"0009887777666666666aaaaaaa55668886777665000000000009966655aaaaaaaaaaaa66666666650566666666667777677766666666550000",rise56:"00067778896aaaaa55598888667777766666666660000000000000000aaaaa65599999990000000000099966666665aa67788665566666550006777777777600000",fall56:"000566777767777aaaaaaaaa5aaaaa00566666660000000000a66886aaaaa599999999955566666666777760000677700000000000009999995667777665000666600000",rise57:"000555555aaaaaa56677777776600000000000000aaa666777777677777aaaaa988899aaaaaa555678889999999000000",fall57:"0005566665555555598888866666666aaaaaaaa000000000000000000555000067778888888899566666699999999566777660000666660000",rise58:"000556666aaaaaa66aaaaaa55566666666667777777000000000000066777600000aaaaaaaaa666aa67777776aaaaaaa568888888506777aaaaaaaaaaaaa5000000",fall58:"0009888899956aaa556666655aaaaaaa555aaaaaaaaa6777777000000000000000987776000aa5956aaaa667777665566666895666666aaaaaaaa500000",rise59:"000966666999999995aaaaa6666677777766600000000000000000006665aaaaaaaaaaaa00000000000aaaaaaaaaaaaa55aaaaaaa556666655500000",fall59:"000aaaaaaaaaaaaaa6660000000000aaa888888566777777aaaaaaaa0000000000000000098885aaaaaaaaaaaaa59988888666666666aaaaaaa500000",rise60:"0006777777666677765aaaaaaa566666655aaaaaa555566666600000000000000009886666666aaaaaaaaaaaaaa55500000000000055666666667777886666688666666500000",fall60:"0007776999999986777766000000000000000000677665566666666999955555555566650000999000667600000",rise61:"00067777000067865556666665566666666000000000000000000000067776777778966aaaaa677777665aaaaaaaaaaaa5566777777aaaaaa55999999000000",fall61:"00000677777776aaaaaa000000000000000000067770006668888895000077699999995aaaaaaaa66999998888886777766600000",rise62:"000aaaaa566666666aaaaaa99999666666660000000000000066666aaaaa5000066aaaaaaaaaaaaaaaa660000000005566666666666665aaaaaa5999999000000",fall62:"000aaaa6689988888888998888866667776995566677777766566666666666000000000000000567777aa5566666660000000000000986777776aaaaaaaaaaaa665500000",rise63:"000877776666666666555aaaaa9956a66677005566665000055000000000000000000000009888888856666666500055666500007888999999567770500067786777776600000",fall63:"0005666666066666667788665aaaaaaaa778889566666600000000000000005999995aa67788666777776aaaaaaa6555677665aaaa665566666500000",rise64:"000aaaa5666777777700000000005a676600068889999995666777666666666660000000000000006666889996aaaaaa000000098888888555aa665566666665500055665550000",fall64:"00067777aaaa559995555aaaaaaaa666000000000000a59967777689988889555aaaa556666699995555aaaaaaa666600000aaaaaa5aaaaaaa0000666600000",rise65:"00066777666777777668888888995000000006777777aa6667776698888999000000000000aaa66667777aaaa6559995555aaa67788885aaaaa66666778880999999000000",fall65:"000a77888999555555555a555566666600000000008888889999999995aaaaa566666666a67777788000000000000000000a6776677776678885666666500055665500000",rise66:"0006677655aaaaaaaa677777776550000000005988885000077776667777766599999999999955555550000000000006766aaaaaa55aaaa5556aaa555566665aaaaa66aaaaaaa000000",fall66:"0007776a677788998888865556666899988888866600000000000000555555666669995555555550000000000556666666aaaaaaa6668999850006676600000",rise67:"00066665000677886555666666555666665aa0000000000000000666aaaa555aaaaaaaa998889955a677780988888866788895000000000689566aa655566666777776aaaaaaaa500000",fall67:"000998888866677777aaaaaaaaaaaa0000000000000677aaaa8888998888999999995aa0000000aaaa55666666988888865aaaaaaaaa67777766500000",rise68:"0006666669566a66aaaaaa0000000000006677777768998777777777aaa6777776666655000000000000000aaa678865aa6678600056665500056776660000",fall68:"0009888866666666666689888889955556666599999999900000000000aaaaaaaaaaaa666666666aaaaaaa500000000000000066666677788559999956677888900000",rise69:"000aaaaa5566666aaaaaaaa56aa699988888866888950000000000000666665aaaaaaa598888655aaaaaaaaa56066a59998888866688950000",fall69:"000988895aaaaa6666666665aaaaaaaaaa500000000066aaaaa68888888955aaaaaaaa5aaaaaaaa98888995666665aaaa666aaaaa666555666665500000",fall70:"000999999998888865667776656666666660aaaa55666688990000000000000000a999996777777777666677886666665500056660000aa666688667660000",rise71:"000667777666665566666650000aaa0aaaaaaa5666666666660000000000008890000aa55667777aaaa05566666666606666689999995aaa66aaaaaaaaaaaaa665500000",fall71:"000aaa66666666655666666500055665000000000000000000000666666500067777777768995555aaaaaaaa555555550000000000000005666aa6777777600000",fall72:"00000aa666666666aaaaa6655aaaaa5555666666778888555aaaaaa0000000000000055555a0aaaaa599988880005666666999999999999999990006677600000",rise73:"000aaa7777776aaaaaaa555000000000000000a9888889566666650005666666777765aaaaa9967777777700000000056666aaaaaaaa98888955677777667777aa550000",fall73:"000aa7777aaaaaaaaaaaa599955555aaaaaa6aa9888886556668899566aaaaaa0000000000000a6677777666677776666666666999955550006777600000",rise74:"000677777777777766666668988888866666666666000000000000a677688888866677777776aaaaaaaaaa677888999555999566aaaaaaaaaa0000000",fall74:"000996aaaaaaaaa5555666667788865556666665988888800000000000000005aaaa98888955aaaaaa9956aaaaaaaaaaa599988899999999999999555550000000",fall75:"000998888999999995566666999990000000000000006666666aaaaaaa588867777666665988889986777776600000",rise76:"0007778866677888866666666aa9888899995556888888866666666660000000000000077766aaaaa5566777777700000000000aa59999995666666677777776600000",fall76:"000aaaa0000566776666677777776aaa677778888866778889999999000000000000000000000077765aaaaa555666666500000",rise77:"000556666688888888955667776000050000999955677778888000000000000000000099999999999886aaaaa666556666665aaaaaaaaa555555500000",fall77:"000aaaa666777777aa67776000aaaaaa6666666666555666666000000000000000056aaaaaaaaaaaa566777776890000000056666677777666776699677770889999999999990000000",rise00:"0006788899999998777777776665500000000000000000067776aaaaa655999999556777776aaaaa50667777766677777600000",fall04:"000556666666667888889956aaaaa0000000000aaaaaaa665000677778888888885aa000000000000000006677777aaaa59999995aa67788666667776000677600000",rise06:"000a677776666666666666666aaaaa669999888880000000000000000006777777766665599888995000000000000000056666aaaaaaaaaaaa555667776677777600000",fall07:"00000067666666656666665000056666650000000000000000000aaa555566669956699999955aa677769999995566777777776666550006776600000",rise08:"00067777899559999999955555aaaaaaaaaaaaaaa5555556666600000000000000000066666888888888990000000988888955aaaaaaaa6677776600000",rise17:"00067777766777766666aaa8886777776aaa667000000000000000000a55aaaaaa55556665aaaaaa5677766000000000000999995aa67788886677866667888900000",rise34:"000aaa56677776650000000000000888889666665000aaaaaaaaaaa88888999995555566786666aaaa5500088950000000000000000005598889999999995599886aaa677888855aaaaa500006665500000",fall36:"00098885aaaaa688887777777000000099988900000999999999988889950000000000000000000000006776aaaa66aaaaaaa66666aaaaaaa5555aaaaa06667777600000",rise48:"0005aaaaaa50000aa6666666668999888888888677766666666600000000000000aaa66000067766555555aaaaaaaa555666666777777700000000077776aaaaaaa777777600000",rise50:"000999955aaaaa55998889999999999aaaaa55677777777770000000000000000005aaaaa7777776888888855aaaaaa599999999955500000000009555666665500055665500000",rise51:"00066777777777777666777aaa988888890000000000000678899988899566665aaaaaaaa0000000000000956aaaa66666777777666678665a6778865aaaaaaa00000",fall53:"0009956aaaaaaaaaaaa666000000099888995aaaaaaaaaaa6669999955666000766aaaaaaaa777777000005a66776650000000000000000aaaaaaaaaa67776677777a65000066660000",rise70:"0005666666aaaaa599999955566669999999990000000000000000aaaaaaaa5567777666677777770000006667777688677776666666566666500000",rise72:"000aaaaaaaaaa6665556666898888888800000000000009aaaaaaaaaaaaaa66666aaaaa5555aaaaaaaa000077600007766aa667009988889900006650000",rise75:"0005666668899956aaaaaaaaaa5999555666666666aaa988866777700000000000000000000090aaaaaaaa000009999000000000000555555aaaaaaa55566669999999000000",sunrise:"000667788667777777777888950000000000000000000095566667777666777777677777000077766667777777a00000000067766677788850009888888aaaaaaa55556665500000",noon:"0009888888888889999998860000000000000000aaaaaaaa99956aaaaaaa666666550000000000677777667777776600006665000666660000",afternoon:"000aa677788899996677777778880000000006677777a65000066770000000000066000067777666667776000678866677888900000",evening:"00086777667777776678885000000000000000000666666666556666666667788950000000000000677777766aaaa6666677777606666666500000",late:"000777777a650000a69956aaaa00000000000000000000000077666666666000000000000aaaaa988889995666666556666666500000",friend:"0009988888667778888999966aaaaa0000000000000000000056666500066889988888886677777aaa509999999999000000000000000000aaaaaaaaaa9888855aaaaaa566777aaaaaa67776600000",moonname:"000966aaaaaaaaaaa66600000000000000099555555aaaaaaaa000000000000056666668999956aaaaa67777777766677777669900000000095666a677777667777766aaaa666666666655aaaaaa000000",myday:"000777777760000066000067665aaaaa5660000000000000aaaaaaa988888999956aaa998677777aa66666666aaaaa0000000000000000000aaaa65aaaaaaaaaa566777765555555566666500000",window:"000aaaaaaaa566777765999555555500000000000006666a6777665666666668886777766aaaa59986778809888888900000000000000000000aaaaa5555555689999000009995567777776656666666500000",withyou:"000a9888999888667777665566666666600000aaaaaa665aaaaa5667788850000000000000000000000000888888865aaaaaaaa555aaaa0000988850009888000098888aaaaaa500000",rest:"00066666666666666000000055988899000009999988888aaaaaaa6666666000000000000000000000aaaaaaa777766aaaaaa55aaaa6655666666500055555500000",again:"00099888886666777777700000000000000000000067777899998885000666600000",thank:"0006666666677766556666665aaaaa000000000aaaaaaaaaaa5999888aaaaa599966aaaaaa0000000000aaaaaa66666666666677788865aaaaaa5500000",kind:"000aaaaaaaaaaaaaa665500000000000aaaaaaaa56666668899888998888556666aaaaaaaaa6500000",onecup:"000667777888000000005aaa5956aa688677778889999988888888800000077765aaaaaa59988890000aaa665500000",cozy:"000aaaaaa500005aaa99999666666000000000000000677765aaaaaa599988895000aaa665500000",coffee:"0006677777888000000776aaaaaaaaaa0000000000000086777766aa6777777666677760006677600000",spark:"0007777a688888995566788655aaaaa6aaaaaaaa00000000000000000000000000098888995666666500055666aaa67888999995555556600000000000099888888660777766666666aaaaaaaaaaa655500000",paint:"000a6778888500006776aaaaaaa0aaaa6688867777666666666aaaaa566777770000000000000056aaaaaaa6668867777666666666500055665550000",daylight:"000777776650005aaaaaa677776777886a0aaaaaa6500005a55990000000000000000000000056500067765000777667777aa500000",nap:"0006677778888500000aaaaaaaa6688999888888800000000000000000000888888aaaaaa988888995aaaaa59867777a6599677788888888655566666555aaaaa067777600000",ears:"000667777aaaaa66666777777667777666aaaaa666666689998888888880000000000000000000000000aaaa65aaaaaaaaaa66766666776666665500000",moonstone:"0006777770005aaaaa678888966aaaaa677777777000000009988867788895566666666677766566666aaaaaa66aaaaaaaaaaaa6778865566665000000",shy:"0006667760000aaa5599959955556aa59888950000999999900000000000000000aaaaa555666666666666500a900000068888895998888666677665aaaaaa599988855aaaaaaaaaaaaa000000",close:"000677778888889999888888866666770000000000000000aa56666777777700000000000000988890000aaaaaaaaaaaa566677776666666665500000",scritch:"00000988888aaaaa55666666666666778888955655000559886777aaaaa5988866666666667778885aaaaaaaaaaaaaaa00000000000000000077766778889995555aaaaa59867777765aaaaa000000",gold:"000aaaa566777776aaaaa666607777777667777776655566666aaaaa5000055000000000000a9986666666650000999999999956666665500000",tail:"000aaaaa66599959999999566500066776aaaaa66669988888895aa0000000000000000055555555567766666666665556677777667766500000",returnPaw:"0006666667777888888899956aaa50000677650000aaaaa66000000000000056665566777606777777666777766667778866aa500056666677776067777776600000",backCat:"00099988666777888855a9888888800000000000000887777777777778000000006677777888888888850009888850009888900000",lamp:"00088888866777777aa000000000000000677777666777776899867760000aa66888888999aaaaaa506677766aaa67886056666666600000",seventh:"000aaaaaaaaaaaaa556666688999967777770000000000000005a66777888877778886777666066777766500000000000000aaa667778888888888899998889000066699956aa66667766666665500000",stay:"00056666665aa98889999555550000909aaaaaa55555666600000000000000000007776667777776667777609566aaa60000000000566777808888889955988889556666888988888889500000",zero:"00098888888666666500009888885000000000aaaaaaaa669998885aaaaa5066777777777700000000000000067766999566666777776aaaaaaa5000006777770000000000000000660aaaaaa0000000000890000999995566a0aaaa00000",lazy:"000aaaa56677777777000000000000066666668999888aaaaaaa66667777776665566666677aaaaaaaaaaa00000000000000000000005669999888888777777aaaaaaaaaaa6600000",way_one:"000999999998888889995aaaa56677777770000000000000000aaa6a98888999aaaaaaaaaaa00000000666666999988888886666776666666665a6678655aaaaaaaaaaaaaa500000",way_becoming:"000aaaaaa5667777776667777767777777655aaaaa55666660677765000a665556666655666666aaaa677777700000000000aaaaaa55677777760088886666aaaaaaaaaaaaaaa666666660098888855566666599999555500000",way_timeline:"00098888559999990000000000007777aaa888888800000000000aa677776677766666666666655666655666650000a66886777600000",way_three:"000aaaaaaaaaaaa566777776777776aaaaaa6600000000000000aaaaaaaaa66666677777606777776999999955550000000000000000077777765aaaaa00000000000999999999955599555666665500055555000000",way_mind:"000aa6777777777777766666666667777777008889aa9989999990956aaaa50000000000000000000000a6778899888800006666667777000000000000000000666666655566666777776aaaaaaa55988888800000",way_cause:"000598888888555aa5667777666666666666778886555666889999666600000000000000000099999998677765a0000067778886677788899666aa66660000000000000aa677776600007777777777600000",way_diamond:"0008888886aaaa6665556666665a677777777000000000000000055599555555aaaaaaa00000000000000000000005599999999988899056aaa5556666888677765aaaaaaa500000",way_relation3:"000aaaaa5667777767777766aa50000000000000056777777666677776656aaa67777776056665500006777000000000000000000067766777777777777770000000000000aaaaa00005665556666666a677776aa67778999999900000",way_relation5:"0009988865aaaaaa000056659956aa5999999556666aa67777788999900000000000000000007777766677886aaaaaa66655567776666666665aa6777899999867777769999555500000",way_mirror:"000988888890005566550006788677777777777776655566666605aaaaaaaa677777606667777000000000000000000000000000aaaa66777aa55999995aaa778865aaaa0558888899996666899666666996aaaaa7777777600000",way_branches:"00055566659955555aaaaaaa668900000000000067778899888006666aaaaaaa66677770766aaaaaa56667777600000",way_compass:"000aaaaaaaaa77776a67777765555555555aaaaaaa9956aaaa566777689999999950000000000000000000066677776500000aaaa6786600067776666660777776aa67777600000",way_career:"0008888865aaaaaaa6777776656666688888885999988899998885aa000000000000000000000000000888895666666666677777aaaaaa665000565999995555500000000000000565556666665000555500000",way_job:"00099888885000666666777777770000000000000776677777a6555566665aaaaaaaaaaa0000000000000000000a665555555555666666666000000099988886666666666607778865555666655aaaaa0a6777777600000",way_horse:"000aaaaa567777600006776600006776656666666aaaaaa5560009999995aaaaa66500000",way_celtic:"000aaaaa6666777766a678886677766666666777666777776600000",way_waite:"000aaaaa665955666666aaaaaaa556677699999999999555500000000000000000000aa6776677777665566665999956677777770000000000096aa655666666666777766677766667777a600000",way_season:"000aaaaa6666777776aaaaa599888889500000000000888889000067777000000666666655555559999956aaaa6666660000000000000005aaa56777777766598888890000000000666aaaaaaaaaaaaaaa555566669999999505aaaa000000",way_monthly:"000667777666666688566aaaaaa988889556666500055665500056777770000000000000000000000099888885000066667888885aaaaaaaa00000000000000000067766666666666666689566aaa6666777aa500000",way_newmoon:"000566666666aaaaaaaa500000000000077760006788899999996677777a65566666665aaaaaaa6660008889988888955aaa6655aaaaaa0000000000000000000000006666666650005566667778889999955667777600000",way_fullmoon:"00055666666666688566a6666666655000000000008886677777776aaaaaaaaaaa555000000000000000000009555555566665598889566777777766677777700000000000006aaaaaaaaa67777760a677777666666655500000",way_houses:"000566666666aaaaaa5666aaaaaa98899995555666666666660068899900000000000000000000056666559888885aaaaaaa55555555aaaaaaaa5666777770000000000000000999999999aaaaa9999999996667777660000",way_yearplan:"00056666666aaaaaaaa55aaaaaaaaaaaaa55aaaaaaaaaa0000000000000000000000aa6777766777766666666666667776aaaaaaaaaaaaaaaa0000000000000aaaaaaaa677777aaaaaaaaaaaaa6655500000",way_wheel:"000000a666666688566aaaaaaaaaaaaaaa0000000000000000888885566777770000000000000677776677777666666666aaaaaaaaaaa6655566666899999999550aaaaa00000000",spread:"000000666677776000077aaa07777766777766667777776aaa000000000098888889556667777766666666a98888888000000000000000000006776aaaa66666777776667777777776666500000",keep:"000a77886000067777770777777667776656666aa67777777777655000000000000005aaaaaa55566666500000aaaaaaaaaaaaaaaaa0000066766600000",rise14:"000a777776999555500005aaaa55555599955555550000000000095a9888889556666665000099998677aa65000000000000000aaa9888889999677777600000",rise55:"0009967776aaaaaaaaaaa59999999998677777770000000000000000000956666aaaaaaaaa000005aaaaaaaa990000aaaa665998888999aaaaaaa5096777776600000",fall00:"00066777766aaaaa55566aaaaaaa6777766667777aaaaaaaaa00000000000000aaaaaaaaa55aaaaaaaa500000677776888888999956aaaaa5000067660000",fall09:"000aa67766666665556666650000556890000000000000000000009999566666666aaaaaa56666650005666688888895667788889aaaaaa668889500000",returnCat:"00056677777776677776667777a6067777700000000000000000077788666666777777777aaaaa000000000aaa555aaaa000098890009880666677777600000",stretch:"0000098888aaaa50000000000000000068888889559988850005677777777700000000000000000000666666666666666667777776a67778886666666665500000",rain:"000777776aaaaa666899999955aa677777665566660000000000000066776666777888999956666669988889999955555500000000000000000aaaa5566777777aa00000000005566666666666677777666777766000676aa00000",mooncard:"00099999999666aa66677660000000000000000000000000000000600067777aaaaa777777666777768998677777655555aaa6665000aaaaa6660000000000066886777666aaaa99998888889900000",pocket:"00098888900005666666666666666aaaaaaaaaaa666500000000000000000000000aa566677777770000000000000000aaaaa66677776605566666666666666500005aaaaaaaaaaa000000",hear:"0009888667777055aaaaaaaaa000000000000000000009867788999999999999999559988886555aaaaa00000000000000888888886566666666777777aaaaaaa5999999566677769999555550005677766500000",sleepy:"000666668886777776666500000000000000000000aaaaa655aaaaaaa5556666500055666500056777600000",cloud:"0009999999888800055566666666666666666677770000aaa59956aaaa99998888868000000000000000555aaaaa6777655aaaaaaaaaaaa55aaaaaaa55556665000555500000",cross:"00098889999955555568888889995566666660000000000000599996aaaaaaaaaaaaaaa00aa66666666888886aa7778866566666699955555aaaaaa00000000099999900956aaa666666666655500000",asktime:"00098895aaaa666599995550000aa55555566777aaaaaaaaaaaa50aaaaa506677778886777777000000000000000000005666559888899988866677778899888885aaaaaaa00000",now:"0006677777888880000000000000000000aaaaa6655000667776666665aaaaaa6665999955666777777aaaaaaaa7777777600000",forget:"000667777788880000000000008677777765aaaaaa099956aaa000000000000000000000aa888888666777777aaaaaa566666600655aaaaaaa0000000056666999555555aaaa669998888655566666556665000aaa668867777aa500000",nod:"000666666666688000005aaa56677888666666665500000000000000aaaaaa6655566689988888888900000",company:"00aaaaaaaaa555aaaaaaaa0000000000000aaa6666666666667788850000",wonder:"0009988889955aaaa666667765aaaaaaa00000000000000000006676888880000aaaa5000067766556666699995555500000000099888886667777777aaaaaaaaaaaaa66699995555566666600000",wish:"00055666665aaaa99677776666666666666000000000067777666666667778886988888899909999999867777777777000000999999556666689566666550006776600000",wait:"00066666666666aaaaa500006776000aaaa55aaa666777aaaa7788889988888555666666666677777000000000000955555988889666aaaa50000aaaaaaa66500000",shade:"000aaaaaa67888899955555550000aaa67777777788895000000000000000066777a699988888888aaaa556aaaa0a66666666500000",garden:"0009889996aaaaaaaaaa59867777776889999909987777aaaaaa685aaaaaa55555666599999900000000000000996777677776666677777777000000966666667776689956aaaaaaaa6777766aaaaaa667776666666666500000",turn:"0009877776000aa6666677778888888888990000000000000a6777666666666666666899988888667777777000000000000000000a677665666666aaaaaaa999889000000000000000099aaaaaa5998888855556666665500000",listenSong:"0009888889888888888800000000000666677766666665aaaaaaaa50aaaaaaaaaaaaaaaaaaaa000000000000000009888889966777776677888655566666aaaaa5999999999999888888000000000aaaaaaaaaaa55aaaa50000667776660000",dream:"0000006665aaaaaaaaaaaa5888888995000000000000aa988889566777aaaaaaaaaaaaaa5566550000000000000000055666666806777000aaaaaaa66666600000000000555000088899988886677777669956aaa5500000",interpret:"0000006666aaaaaa5667778888888866677777777000000000000956aaaaaa5000077aaaaaaaaa6666a000aaaaa8888889909988890006666600000",rule:"00098888886aa599999995566666899999900000677665aaaaaa55566665aaaaaa5995555000066776660000000000000000000000005aaaaa556777777aaaaa55667777777770000000000aa999996668888888885a9988866678890000",why:"0009888800000999999555556677888996aaaaa667776866aaaa677777776656666666600000000000000000000006666aa6777766aaaaaa55aaaaaa55aaaaaaaaa00000000067788855666666677777600007665556666666677777699556a55500000",about:"00098888999955588888888899009955556677888885aaaaa566777600006aaa9888889568000000000000000000000000000aaaaaaaaa5599995555aaaaaa55566666666667777aa666888889999999900000000000006aaaaaaa988888666677777666777777600000",extraRule:"0006777777777688888865aaaaaaa655500000000000677777a666666666666aaaaaaaaa6665566688999966666650000000000000000000aaa660000776666666666666666a0000000000aaaaa000009999005aaaaaa566777760000666a5500000",moreTalk:"0007777888888890000665a98888895aaaaaa665566666666667866556678889500000000000000000000000000000000000067777776aaaaaa0000000095aaaaaa59999999000067600000",ending:"00000077600067776777aa5500000000000000000000888995aaaaa999999998677770a6777777000598888666aaaaaaa55555aaaaaaaaaa000000000aaaaaaaa67776677777a650000666600000",quietly:"0000056986777776aaaaaaa00000000000000000000aaaa59995555556677aaaaaaaaa55aaaaaaa67777006aaaaaaaa677777766500000",done:"000aaaaaaaaaaaaa665aaaaaaa99056666aaaaaa56667777800000000000000000000000000000a988889500056aaa00000000006777777aaaaaaaaaa6666666666aaaaaaa599999999955666666665500000",waitHere:"000aa67776667776999888888888aaaaa5580000000000000000000065555555aaaaaaaaaa005aaaaaa9888856677666788855666665aaaaaaaa0000000",milk:"000000099995aaa67776677777aaaaaaaa6660000000000000000000a6778888888888999995999999955555550000666600000",sugar:"000aaaaaaaaa0a668888866666677766500000000000000006788886aaaaaaa6777788888895555a00000000000000005a555555aa67777766666666500066766600000",answerNo:"0006677777888000000000000005566660000677aaaaaaa66667777766666666666666660000000000000550000777650007777667776aa500000",wave:"000667777666665000aaaaaa66000000000000000a6677778880005aaaaaa56666666666667778865aaaaaa550000",goodnight:"00066777778880000000000aaaaaaaa5556666000000000000000005555aaaaaaaaa5559888995aaaaaaaaaaaaa66666777885000666650000",waveBack:"000988667777777aaaaaa6655aaaaaaaaaa00000000000000000000000077766677776000aaaaa677788898888888866778889998895000677776600000",smile:"0006777766677776600000000000000056666666600000a677666666666600000",wink:"0006777777655aaaaaa5666666aaaa67866667777766555000000000000000000000000000000099aaaaaaaaaaa677778888888900000",lookme:"000666666666600000000007776666666666655aaaaaaaaaaa00000000000000660006777889888888900000",nodYes:"0006677777888000000000a66988888955666666665550000000000000000000066777777777aaaaaa5000006778665aaaaaa5566666500000",shakeNo:"000a7788666778809988889900000000000000000000888888899999888888800000aaaa65aaaaaaaa5606777886655666606555000000",palm:"000aaa56667777776500000000000000000000988885555aaaa55566666600000000aaaaaa6650005aaaa9888889900000",tips:"000aa677767777788888888888000005aaaaaa5667777776666666666677778888000000000000000005556667777765000888888aaaaaa5999988866777aa500000",doneTea:"000aaaaaaa67777666778865555666699955599900000000000099888995667776655666665aaaaa000000",wake:"0000008888aaaaaaaaa00000086777777777777766000000000000000777766677777665aaaaaa556666665550000",straight:"000777777677777666666666666aa00000000000000006aaaaaaa559999999990000000000066659995556667777766666668866aaaaa00000",after:"00067776667777667777777665566666666667777770000000000000000000000000aa669999999999aaaaa5677788665566669995555667777766aaaaa0000000",fewer:"0005666aaaaa55677777760006776aaaaaa0000000000000000aaa56777768956aaaaaaaa67776aaaaa665566777665666655aaaaaaaaa000000",softly:"0009888999955888888899500000000000099888885555666666888677706677760098888888800000000000aaa66a677888885aaaaaaa5599999000006660000",which:"00067777aa88888885566777777666677777760000000000006777777888888888888009888899988886667777669999999000000",slip:"000aaaa5566668996777765555555550000000000000099988885566665000066655956686677766666666500000",stayclose:"000676000676699888866667776667788888885566689888899667777766666500000",againTomorrow:"0006677777888000000000677665666665aaaaaaaa000000000005555555566677777777aaaaa000000056677777770aaaaaaaaaaa77777776600000",startTalk:"000aaaaaaaaaaa66aaa677766677865aaaaaaa66556666666660000000000000009aaaaa55566666699999999999955555500000000000000aaaaa5555555a0aaaaaaaaa555666659995555500000",time:"000677600009995aaa6788666667777aaaaaaa67777776000000000000000000000000000000999567778865aaaaaaaaa000000",five:"0006777777777aaaaaaa600000000000aaaaaaaaaaa5566666666667777600000",fiveDone:"000667777777888888950000999999556666666665500000",fiveAgain:"0005566668866aaaaa66777700000000000677777aaaaaaaaaa9888889500098885aaaaaaaaa0000000",fiveReady:"000998886666aaaaaaaaaa0000000000000000000000a67778888666666666500006776600000",fiveNear:"000666666666660000000000000000000aaaaaaaaaaaa55555555000000",fiveCat:"000566666aa6777660000000000000000008888aaaaa559988888899000000aaaaaaa6666668999888888666666666665500000",meow:"000aaaaaaaaaaaaa5500000000000000000000000007777666666666666000000000006655aaaaaaaa5667777aaaaa6666667777766666666665000000",oldCat:"000555665566665566666665aa67777766000000000000000000000000000677765aaaaaaa566777776066666665988888950006777776666666666500000",nickname:"00067778888777777600000000000000000aaaaaaaaaaaa66000556666666666666650000aaaaa5555555555550000000000000000000955566777665aaaaaaaa6677777a6666666665550000",pace:"00000677777600006777777700000000000000000000a67777778899988888866666666666666600000000000000a58888998888888aaaaa555666666600000",badnight:"000aaaa66655566665aaaaaaa9996777776650005aa6999956aa666850000000000aaaaaaaaaaa556666666666666aaaa000000000000000000000009999888889998888886777766666666665999555555000067776600000",favorite:"000988885aaaaaa9867777766aaaaaaaaaaaaaaa55000000000000000000776666777777000000000000000aa677866667777a6667777aaa55aaaaaaa5566777777777777760000000000066778865aaaaaaaaa0aaaaaaa50000666655666666899956aaa50000",whyStar:"000aaaaaaa5aaaaaaaaa000967766666666667777776000556669999888899000000000988877777767777777a0000000006666650000677776650006777766000567788995aaaa067778666677888500000",earlyBird:"00067778666677777777000000000000000000009888aaaaaaaaaaaaaaaa55555566666666677776a5667788950000",noonTea:"0008888888889999999667777778880000000000000000009988888777777666666666500066776600000",windowSun:"000aa6777788899995667788895000000000000000000667777aa65566666666666aaaaaaaaaaaa66566677aaaa677777777000000000005aaaaaaaaaaaaaa000067776600000",lampGlow:"0009677776667777776667777778800000000000000000000aa66999988886566666666556666666500055666aaa67777776600000",stillHere:"000567777666666666660000000000000000677777a666688888889999988888800000000000000aaaaaaaaaaaaa6666666666665500000",firstCard:"000998850aaaaaaaaaaaaaaaaa55555556677777766667776655666600000000000009999599999999999999555666500000",firstWhy:"00077777699955568888888800000000009955555559999999999556666677777666777777778999555550a677788800000000000000000988888866666666666777765a9900000000006667777766aaaaaaaaaa677865aaa67777666666555666aaa677777600000",dayCard:"000a998888999666777776aaaaaaaaaaaaa660000000000000000000098888889999aaaaaa5566777777770000000000000066aaaaaaa555aaaaaaaaa988889956666650000565999955555555556666598888955aaaaaa5556666666665550000",coldHands:"0009988899888855aaaaa6666a677777777700000000000000000000aa66000066666aaaaaa99956aaaaaaaa6666666666666666666777760005677776600000"},Ws=(l,o)=>l.audio?l.audio.currentTime:((l.hold??o)-l.start)*.001*l.rate;function m9(l,o){const c=Ws(l,o);if(l.take){const f=h9[l.take];return parseInt(f[Math.floor(c*30)]||"0",16)}const s=c*4.75,u=l.text[Math.floor(s)];if(!u||/[。，、《》「」！？!？?…,.·：:“”\s]/.test(u))return 0;const h=Math.sin(s*Math.PI)**2;return h<.063?0:h<.36?5:/[出无不幕暮如悟古路住孤读注初哭树五绿处图]/.test(u)?9:/[过我着说多错落或若做左着所和哦]/.test(u)?8:/[你里一给的意计听已经喜记比以几理起看起清系]/.test(u)?10:h>.63&&/[大把啊在想上哪他它下卡盏猫吧安话来吗开]/.test(u)?7:6}let Wu=!1;function Is(l){if(Wu)return;Wu=!0;const o=document.querySelector("#expression"),c=o.getContext("2d"),s=document.querySelector("#face"),u=document.querySelector("#standin");if(!c)return;const{load:h,trim:f}=Qu("faces",3);let y=0,g=4,m=1,k=2.44;const v=(b,p)=>$l(b-p)>.68?b+Math.sign(p-b):b,w=()=>requestAnimationFrame(S);function S(b){if(document.hidden){document.addEventListener("visibilitychange",w,{once:!0});return}const p=!C.still&&(C.lite||!s.dataset.ready);if(!p||C.hidden||u.dataset.live&&o.dataset.ready||["shuffle","cut","draw","extra","meeting"].includes(C.phase)){(!p||C.phase==="meeting")&&o.dataset.ready&&o.removeAttribute("data-ready"),f(C.still||s.dataset.ready?0:1),window.setTimeout(w,125);return}requestAnimationFrame(S);const E=l(b);if(b-y<(E?28:38))return;y=b;const A=b*.001;A>k+.28&&(k=A+2.2+Math.random()*3.6);const M=Ua(C.blink,qa(A-k,0,.07,.115,.235)),T=C.smile>.49,q=E?m9(E,b):0,O=C.wink;let _=M>.63?q?11:T?4:2:M>.18?1:q||(T?3:0);const H=ga(4+(C.eyesX*.52+C.turn*.48)*4.38,0,8),U=ga(1-C.eyesY*4.83+C.nod*1.6+C.attention*.41,0,4),Y=v(g,H),I=v(m,U),J=Y+"-"+I,G=h(J);G&&(g=Y,m=I);const F=G||(Y===g&&I===m?null:h(g+"-"+m));if(!F)return;if(O>.1){const L=h("4-1");if(L&&L.naturalHeight===L.naturalWidth){const $=L.naturalWidth/4,N=O<.62?12:q?14:13;o.dataset.pose!=="wink@"+N&&((o.width!==$||o.height!==$)&&(o.width=$,o.height=$),c.clearRect(0,0,$,$),c.drawImage(L,N%4*$,3*$,$,$,0,0,$,$),o.dataset.pose="wink@"+N),o.dataset.ready||(o.dataset.ready="frames");return}}T&&q&&g===4&&m===1&&F.naturalHeight===F.naturalWidth&&q!==9&&q!==8&&(_=15);const K=g+"-"+m+"@"+_;if(o.dataset.pose!==K){const L=F.naturalWidth/4;(o.width!==L||o.height!==L)&&(o.width=L,o.height=L),c.clearRect(0,0,L,L),c.drawImage(F,_%4*L,Math.floor(_/4)*L,L,L,0,0,L,L),o.dataset.pose=K}o.dataset.ready||(o.dataset.ready="frames")}requestAnimationFrame(S)}const Tn={hello:{text:"来啦，坐近一点。今天过得怎么样？",duration:3.615},chat:{text:"好啊，牌先放在一边。我们聊会儿。",duration:3.4815},listen:{text:"嗯，我在听。你慢慢说。",duration:2.5185},pause:{text:"还没想好也没关系。陪我坐一会儿吧。",duration:3.787},name:{text:"这是我的使魔，墨影。",duration:2.3225},purr:{text:"听见了吗？它在打呼噜呢。",duration:2.7885},paw:{text:"墨影，别把牌藏起来。",duration:2.368},cat:{text:"它在听你说话。",duration:1.6455},choice:{text:"它只是好奇，选哪张都由你。",duration:2.9365},touch:{text:"伸出手试试。它最喜欢别人摸耳朵后面。",duration:4.014},more:{text:"还有哪句话，让你有点在意？",duration:2.9385},clarify:{text:"想再追问一句吗？也可以补一张牌。",duration:3.6675},clarifyOnly:{text:"想接着哪张牌，再问一句吗？",duration:2.882},finish:{text:"今天就先到这儿吧。回去的路上，慢慢走。",duration:4.1765},question:{text:"今天，想从哪件事聊起？",duration:2.5705},questionQuiet:{text:"不想写下来的话，放在心里也可以。",duration:3.634},love:{text:"我们先从你在这段关系里的感受说起，好吗？",duration:4.439},study:{text:"最近最花心思的，是学业，还是工作？",duration:3.6915},money:{text:"我们看看手边有哪些资源，又能怎么用。",duration:3.969},people:{text:"说到这个人，你先想起了哪一幕？",duration:3.3595},self:{text:"这一回，我们把注意力留给你自己。",duration:3.684},decide:{text:"两条路都舍不得？那就把它们放在一起看看。",duration:4.456},shuffle:{text:"让我来洗牌。你只要想一想刚才的问题。",duration:4.121},draw:{text:"选一张最吸引你的吧。",duration:2.245},uncertain:{text:"拿不定主意的话，我也可以帮你抽。",duration:3.6965},first:{text:"先别急着看解释。你第一眼看到了什么？",duration:4.068},extra:{text:"再选一张。我们只看刚才没说清的地方。",duration:4.1075},answer:{text:"这次，我们换个角度，再看看那张牌。",duration:3.741},saved:{text:"记好了。过些日子，你可以回来看看。",duration:3.8345},woke:{text:"小声点儿，墨影刚睡醒。",duration:2.489},bye:{text:"好，那就先聊到这儿。想说的时候，我在。",duration:4.116},positions:{text:"碰一碰牌位，我讲给你听。",duration:2.796},cut:{text:"想从哪儿切？把牌分成两叠就好。",duration:3.415},deal:{text:"好，那就交给我。",duration:1.905},reveal:{text:"牌都齐了。准备好就翻开吧。",duration:2.9915},tea:{text:"今晚我泡的是桂花乌龙。要不要也给你倒一杯？",duration:4.6845},sigh:{text:"听起来，你今天真的很累。",duration:2.7585},happy:{text:"听你这么说，我也跟着开心起来了。",duration:3.572},hurt:{text:"要是现在有点难过，可以先不用解释。",duration:3.835},story:{text:"想听个秘密吗？第一次见到墨影，它就坐在我的牌盒里。",duration:5.4305},joke:{text:"你知道它为什么爱趴在这里吗？因为这块桌布，是它挑的。",duration:5.65},invite:{text:"来，坐一会儿。想聊天，还是想看看牌？",duration:3.913},rise01:{text:"他手边的工具已经够了。你也可以动手了。",duration:3.804},fall01:{text:"先用手里的东西试试看。",duration:2.1465},rise02:{text:"帘子只掀开一角。静下来，听听你的直觉。",duration:3.9355},fall02:{text:"外面的声音太多了。你自己看见了什么？",duration:3.4975},rise03:{text:"看这片麦田。想让一件事长大，就得照料它。",duration:4.281},fall03:{text:"你总在照顾别人。今天，给自己留点时间吧。",duration:4.0815},rise04:{text:"一条清楚的界限，能让你安心做自己的事。",duration:3.9555},rise05:{text:"有位过来人的经验，也许能替你省些力气。",duration:3.8765},fall05:{text:"那句大家都说的应该，真的适合你吗？",duration:3.4005},fall06:{text:"如果不怕谁失望，你还会做同样的选择吗？",duration:3.9625},rise07:{text:"两头狮子要往一处使劲。先选好方向吧。",duration:3.9265},fall08:{text:"一直撑着很累吧？你可以请人帮你分担一点。",duration:4.3275},rise09:{text:"灯光只能照亮几步路。留点时间，独自想想吧。",duration:4.5595},rise10:{text:"轮子又转了一圈。这回，你可以换一种回应。",duration:4.483},fall10:{text:"总有些事不听安排。给自己多留一条路。",duration:4.1565},rise11:{text:"把事实放上天平，看看两边各自承担了什么。",duration:4.4515},fall11:{text:"你用来衡量别人的那把尺子，也会用在自己身上吗？",duration:4.9455},rise12:{text:"换个角度，原来想不通的事也许就清楚了。",duration:4.164},fall12:{text:"要等到什么时候呢？给这段等待定个期限吧。",duration:4.37},rise13:{text:"一段路走到这里就够了。现在，可以好好道别了。",duration:4.7595},fall13:{text:"有件事已经到了尾声。你最舍不得的是什么？",duration:4.329},fall14:{text:"最近哪件事占得太满，让你顾不上别的了？",duration:4.1575},rise15:{text:"链子牵着他们。想想，是什么让你一次次回头？",duration:5.115},fall15:{text:"看，锁扣已经松了。你可以试着改变一个旧习惯。",duration:5.4225},rise16:{text:"原来的设想动摇了。先看看，还有什么靠得住。",duration:5.1135},fall16:{text:"有条小裂缝一直都在。趁现在，认真看一看它。",duration:5.13},fall17:{text:"回头看看来时的路。你已经比自己以为的走得远了。",duration:5.4165},rise18:{text:"月光下，影子格外长。先分清事实和猜测。",duration:4.634},fall18:{text:"雾散开了一点。现在，你能确定什么了？",duration:4.3425},rise19:{text:"允许自己痛快地高兴一回吧。",duration:2.9145},fall19:{text:"即使是普通的一天，也会有一刻值得记住。",duration:4.6275},rise20:{text:"再给过去那个问题，一次新的回答吧。",duration:3.591},fall20:{text:"别急着责怪自己。下一次，你想怎么做？",duration:4.214},rise21:{text:"你走完了这一圈。好好看看你收获了什么吧。",duration:4.742},fall21:{text:"离句号还差一小步。有哪件事，值得好好收尾？",duration:4.9195},rise22:{text:"看，树枝上长出了新叶。你也刚有了一个好主意吧？",duration:5.29},fall22:{text:"先别勉强自己。想想当初，是什么让你那么兴奋？",duration:4.9945},rise23:{text:"站在这里看得很远。要不要选条没走过的路？",duration:4.6845},fall23:{text:"两条路都舍不得放下。你还需要知道什么，才好决定？",duration:5.571},rise24:{text:"船已经出发了。留心远处来的消息吧。",duration:3.9675},fall24:{text:"进展比想象中慢了一点。等消息的时候，你还能做些什么？",duration:5.932},rise25:{text:"花门已经搭好了。这次的好消息，你最想告诉谁？",duration:5.051},fall25:{text:"不用费心安排。一顿家常饭，也能让人自在地坐到一起。",duration:5.752},rise26:{text:"你听，每个人都有自己的主意。哪一句最值得留下？",duration:5.383},fall26:{text:"有些争论已经很累了。想一想，最初是为了什么？",duration:5.1515},rise27:{text:"看，大家都在向他招手。你的努力，也值得被人看见。",duration:5.5085},fall27:{text:"先把掌声放在一边。最近哪件事，你自己很满意？",duration:5.1315},rise28:{text:"站稳一点。有些事，你有权说不。",duration:3.5175},fall28:{text:"不用回答每一个声音。选一件你真正在意的事就够了。",duration:5.631},rise29:{text:"事情走得很快。那封一直想回的信，可以动笔了。",duration:5.132},fall29:{text:"发出去以前，读一遍。对方能听明白你的意思吗？",duration:5.0865},rise30:{text:"他受过伤，还愿意守在这里。你靠什么坚持到了今天？",duration:5.5935},fall30:{text:"有些危险已经过去了。要不要让一直紧绷的肩膀松一松？",duration:5.9425},rise31:{text:"门口的灯都亮了，他还背着这么多东西。谁能帮你分担一点？",duration:6.2275},fall31:{text:"有件事，你已经替别人做了很久。现在可以交还给他了。",duration:5.761},rise32:{text:"那一点新绿，让他看了好久。最近有什么让你好奇？",duration:5.4105},fall32:{text:"好主意太多，反而不知道从哪里开始。先挑一个吧。",duration:5.2855},rise33:{text:"看他的马，已经等不及了。把这股热情用在第一步上。",duration:5.527},fall33:{text:"你走得这么快，身边的人跟得上吗？",duration:3.7725},fall34:{text:"别人的光芒，不会让你暗下去。说说你自己的长处吧。",duration:5.3735},rise35:{text:"他已经看见了远处的城。你能让同伴也看见吗？",duration:4.865},fall35:{text:"把方向说清楚以后，也给别人留点发挥的余地吧。",duration:5.1065},rise36:{text:"杯子已经满了。心里刚冒出来的那点喜欢，你注意到了吗？",duration:6.0375},rise37:{text:"两只杯子举得一样高。说完你的感受，也听听对方的。",duration:5.596},fall37:{text:"这段关系里，你付出的和你收到的，差得远吗？",duration:4.8355},rise38:{text:"想起哪位老朋友了？也许今天就可以约她见一面。",duration:5.3185},fall38:{text:"热闹过后，你是更有精神，还是只想一个人待着？",duration:5.075},rise39:{text:"有时候，对什么都提不起兴趣，是因为你需要歇一歇。",duration:5.6215},fall39:{text:"那次你拒绝的邀请，现在还想再看看吗？",duration:4.443},rise40:{text:"弄丢了珍惜的东西，难过很正常。先让自己缓一缓。",duration:5.365},fall40:{text:"慢慢转过身。你看，身后还有两只好好的杯子。",duration:4.8425},rise41:{text:"有些快乐，小时候就懂。你还记得那时候最爱玩什么吗？",duration:5.801},fall41:{text:"有时候我们想念的，是过去那个自在的自己。",duration:4.6825},rise42:{text:"每个愿望都很美。真要实现它，你愿意为哪一个花时间？",duration:5.8525},fall42:{text:"选择少了，心里倒安静下来。现在你更想要哪一个？",duration:5.307},rise43:{text:"他把杯子留在身后。即使没有争吵，人也可以选择离开。",duration:5.7645},fall43:{text:"你又回头看了一眼。还有什么事情没说完吗？",duration:4.733},rise44:{text:"看他笑得多得意。今晚，就好好享受这份满足吧。",duration:5.046},fall44:{text:"终于得到了想要的东西。心里和当初想象的一样吗？",duration:5.351},rise45:{text:"你心里那个家的样子，藏在哪个最普通的日子里？",duration:5.155},fall45:{text:"大家都笑着的时候，有没有一句真心话，你没好意思说？",duration:5.72},rise46:{text:"杯子里探出一条小鱼。今天，也给意外的惊喜留点地方。",duration:5.762},fall46:{text:"那句话让你心里一动。先问问对方，原本想说的是什么。",duration:5.6655},rise47:{text:"你想约谁一起走一段呢？用一句真诚的话开头就好。",duration:5.378},fall47:{text:"一句动听的承诺，后来有没有变成具体的行动？",duration:5.0065},fall48:{text:"你可以陪别人难过，也可以把自己的心情照顾好。",duration:5.1785},rise49:{text:"你看，海面在动，他手里的杯子却很稳。先让情绪过去。",duration:5.7765},fall49:{text:"有时候，一句我也很难过，比一直保持平静更有用。",duration:5.5185},fall50:{text:"先别急着争。你们说的，真是同一件事吗？",duration:4.442},fall51:{text:"周围的声音太多了。听听自己的吧。",duration:3.8275},rise52:{text:"雨还在下。你可以承认，那句话让你难过。",duration:4.438},fall52:{text:"有些旧事，偶尔想起还是会疼。没关系的。",duration:4.563},rise53:{text:"你看，他把剑放下了。今晚也让自己歇一歇吧。",duration:4.863},rise54:{text:"赢了这场争论，回过头来，你还想留住谁？",duration:4.429},fall54:{text:"想和好的话，可以先说说自己后悔的那一句。",duration:4.688},fall55:{text:"换了一条船，旧问题也跟着上来了。",duration:3.7975},rise56:{text:"他回头看了一眼。也许，还有更巧的办法。",duration:4.349},fall56:{text:"藏在心里的话，挑一句能坦白的，说出来吧。",duration:4.5175},rise57:{text:"仔细看，正前方还有一条路。",duration:3.209},fall57:{text:"绳子松了一点。试着把手伸出来吧。",duration:3.7925},rise58:{text:"深夜里的担心，常常比天亮以后大一些。",duration:4.3355},fall58:{text:"有谁能听你讲讲，昨晚没睡好的原因？",duration:4.0815},rise59:{text:"远处天亮了。到这里，你已经尽力了。",duration:3.9715},fall59:{text:"今天有没有哪一刻，比昨天轻松了些？",duration:4.0325},rise60:{text:"他在听风里的动静。有个细节，值得再问问。",duration:4.684},fall60:{text:"那句话，你听到的是全部吗？",duration:3.0205},rise61:{text:"他跑得真快。你最想让对方听清哪一句？",duration:4.2035},fall61:{text:"慢一点。等他把后半句也说完。",duration:3.467},rise62:{text:"你可以温和，也可以把界限说得很清楚。",duration:4.2885},fall62:{text:"先说说当时发生了什么，猜测可以晚一点。",duration:4.5435},rise63:{text:"换成你最好的朋友，你会用什么标准来判断？",duration:4.668},fall63:{text:"这个道理要成立，还需要哪些条件呢？",duration:4.024},rise64:{text:"你看，小芽冒出来了。今天，能为它做点什么？",duration:4.7615},fall64:{text:"答应之前，算一算手里的时间和精力吧。",duration:4.217},rise65:{text:"海上有浪，船还在走。今天哪件事要先照顾？",duration:4.568},fall65:{text:"要是日程里能空出一个下午，你想拿掉什么？",duration:4.5505},rise66:{text:"他停下来，听同伴讲图纸。你想听听谁的建议？",duration:4.8915},fall66:{text:"大家说的做好了，指的是同一个结果吗？",duration:4.21},rise67:{text:"他抱得真紧。想给自己留下多少，才觉得安心？",duration:4.911},fall67:{text:"松开一点，你才有手去接新的东西呀。",duration:4.0345},rise68:{text:"风雪里，那扇窗还亮着。试着敲敲门吧。",duration:4.1905},fall68:{text:"有人伸手的时候，你也可以说，正好需要。",duration:4.457},rise69:{text:"你愿意给多少，又能轻松地给多少？",duration:3.775},fall69:{text:"有些人情，收下以后心里就沉甸甸的。",duration:4.0792},fall70:{text:"如果再等一个月，你希望看到什么变化？",duration:4.1965},rise71:{text:"他刻的每一颗星，都比上一颗更熟练一点。",duration:4.527},fall71:{text:"练了这么久，换个办法试一次，怎么样？",duration:4.3175},fall72:{text:"别人眼里的好日子，你自己过得舒服吗？",duration:4.286},rise73:{text:"想一想，家里有什么好习惯，你愿意留下来？",duration:4.5225},fall73:{text:"家里一直沿用的约定，现在还合适吗？",duration:4.104},rise74:{text:"他看得多认真。你想从哪件小事学起？",duration:4.0055},fall74:{text:"最近学到的东西，有没有机会亲手试试？",duration:4.3055},fall75:{text:"走熟的路，也可以换个走法。",duration:3.118},rise76:{text:"照料人有时候很简单。一盏灯，一顿热饭。",duration:4.4535},fall76:{text:"你把大家都照顾好了。那你呢？",duration:3.4075},rise77:{text:"身后那片葡萄园，花了许多年的心思。",duration:4.066},fall77:{text:"先放下别人的标准。对你来说，怎样才算富足？",duration:4.8715},rise00:{text:"要出发了。你想先去哪里看看？",duration:3.427},fall04:{text:"这条规矩，以前帮过你。现在还需要它吗？",duration:4.421},rise06:{text:"两个人牵着手。往哪儿走，也得一起商量。",duration:4.483},fall07:{text:"跑得这么快，还记得最初想去哪儿吗？",duration:4.004},rise08:{text:"她只是轻轻伸出手。温柔，也有力量。",duration:4.082},rise17:{text:"她在给花浇水。心里的希望，也需要照料。",duration:4.417},rise34:{text:"你看，王后身边也有只小黑猫。喜欢就主动邀请吧。",duration:5.4135},fall36:{text:"有些话还说不出口。要不要先写给自己看？",duration:4.53},rise48:{text:"听别人说话的时候，先把自己的答案放一放。",duration:4.7505},rise50:{text:"云里透出一道光。你最想弄清楚的，是什么？",duration:4.7445},rise51:{text:"她还在犹豫。要做决定，你还缺哪条消息？",duration:4.427},fall53:{text:"睡前，总有一件事让你放不下。把它记下来吧。",duration:4.899},rise70:{text:"这一路的努力，已经在哪儿开花了呢？",duration:3.981},rise72:{text:"今天的收获，留一点给自己慢慢享受吧。",duration:4.1275},rise75:{text:"这位骑士很有耐心。一步一步，走自己的路。",duration:4.661},sunrise:{text:"早上好。今天是来看看牌，还是来找墨影的？",duration:4.7675},noon:{text:"中午好。先歇一会儿，再看看牌吧。",duration:3.7935},afternoon:{text:"下午好。进来吧，我刚把茶泡好。",duration:3.551},evening:{text:"晚上好。你来得正好，我刚点上灯。",duration:3.922},late:{text:"还没睡呀。坐吧，灯给你留着呢。",duration:3.581},friend:{text:"我叫月见。这里的牌我来读，故事可以由你来讲。",duration:5.261},moonname:{text:"月见。你说，是你看见了月亮，还是月亮看见了你？",duration:5.394},myday:{text:"刚把牌理好，墨影又推歪了一张。今天第三次了。",duration:5.177},window:{text:"你来之前，我正想着换一块桌布。墨影似乎不赞成。",duration:5.514},withyou:{text:"就坐在这儿也挺好。要不要我替你摸摸墨影？",duration:4.8925},rest:{text:"嗯，什么都不做也可以。今天想听点什么？",duration:4.3705},again:{text:"我还在。慢慢说吧。",duration:2.2375},thank:{text:"能在这里陪你坐一会儿，我也很高兴。",duration:4.075},kind:{text:"谢谢你愿意和我说这些。",duration:2.7275},onecup:{text:"好，一杯桂花乌龙，放在你手边。",duration:3.138},cozy:{text:"一杯温水，放在你手边。",duration:2.6425},coffee:{text:"好，咖啡。你喜欢加糖吗？",duration:2.778},spark:{text:"那就聊点轻的。今天有什么小事，让你多看了一眼？",duration:5.504},paint:{text:"要把今天画成一张牌，你会先画什么？",duration:4.033},daylight:{text:"还没想好也没关系。我们慢慢来。",duration:3.545},nap:{text:"好，轻一点。我们给墨影留一块暖和的地方。",duration:4.668},ears:{text:"看见它那对耳朵了吗？听见你叫它了。",duration:4.083},moonstone:{text:"那枚小月牙，是我照着它的眼睛挑的。",duration:4.0375},shy:{text:"它平时谁都不理。高兴了，就把头送到你手心里。",duration:5.121},close:{text:"它凑过来了。你看，眼睛都眯起来了。",duration:4.007},scritch:{text:"墨影很少这么快就肯靠近一个人。它倒是喜欢你。",duration:5.263},gold:{text:"一看见发亮的金边，它就忍不住了。",duration:3.837},tail:{text:"先是尾巴尖动一下，爪子才跟上来。",duration:3.8375},returnPaw:{text:"等它走回牌边，我们再看看它会碰哪张。",duration:4.367},backCat:{text:"说到就到。好啦，过来让我摸摸。",duration:3.52},lamp:{text:"后来，我每晚在窗边留一盏小灯。",duration:3.727},seventh:{text:"第七个晚上，它没再往外看，直接在我手边睡着了。",duration:5.3485},stay:{text:"这就是墨影的故事。它大概觉得，是它收留了我。",duration:5.108},zero:{text:"我问墨影，今天抽几张？它往牌堆上一趴。好吧，一张都不给。",duration:6.2905},lazy:{text:"你看，它连耳朵也懒得抬一下。我们说话轻点。",duration:4.83},way_one:{text:"只抽一张。给今天，留一个能做到的小提醒。",duration:4.782},way_becoming:{text:"一张看看你正在变成怎样的人。一张留给今天能做的事。",duration:5.989},way_timeline:{text:"过去，现在，还有接下来可能的变化。",duration:3.6135},way_three:{text:"第一张看现状。第二张看阻力。最后，看你能试试什么。",duration:5.7075},way_mind:{text:"想法和感受有时会不一样。我们再看看，能怎样行动。",duration:5.655},way_cause:{text:"从你看得到的问题开始，往下找找原因，再想办法。",duration:5.4335},way_diamond:{text:"中间这两张，一边是你，一边是周围的环境。",duration:4.792},way_relation3:{text:"一张看你，一张看对方的表现。第三张，看看你们怎样相处。",duration:6.1925},way_relation5:{text:"从你们最初的相遇，慢慢看到现在的相处方式。",duration:4.9015},way_mirror:{text:"我们把双方的理解放在一起。哪里还需要亲口问问对方？",duration:6.0385},way_branches:{text:"选之前，我们把过程也看一看。",duration:3.149},way_compass:{text:"先想想自己最在乎什么。再来比较两个方向。",duration:4.743},way_career:{text:"从理想的工作说起。你已经有了哪些本事，还缺什么？",duration:5.55},way_job:{text:"我们看看你带来的经验，和下次可以做得更好的地方。",duration:5.824},way_horse:{text:"七张牌排成一道弧线。",duration:2.421},way_celtic:{text:"先看交叉的两张。",duration:1.8105},way_waite:{text:"先选一张指示牌。接下来的十张，会围着它展开。",duration:5.1855},way_season:{text:"先看行动，感受，判断和资源。最后一张，留给这一季的主题。",duration:6.3235},way_monthly:{text:"上个月有什么办法管用？我们挑一件，带到这个月来。",duration:5.7065},way_newmoon:{text:"这一次，给刚冒出来的念头留点地方。看看怎么照顾它。",duration:5.891},way_fullmoon:{text:"趁着月圆，回头看一眼。哪些值得留下，哪些可以放下了？",duration:5.981},way_houses:{text:"这一圈有十二个位置。我们从你自己开始，一处一处看。",duration:5.894},way_yearplan:{text:"这一年经历了什么？想带着哪些经验，走进下一年？",duration:5.461},way_wheel:{text:"每个月一张。最后，在中间放上这一年的主题。",duration:4.7757},spread:{text:"每张牌放在哪里，都有它的用意。你想先看哪儿？",duration:5.149},keep:{text:"要把刚才的想法，写进你的笔记里吗？",duration:4.0855},rise14:{text:"两只杯子之间，水流得不快，也没有断。",duration:4.26},rise55:{text:"船已经出发了。谁愿意陪你往前走一段？",duration:4.406},fall00:{text:"他离悬崖太近了。停一停，看看周围吧。",duration:4.1635},fall09:{text:"想了这么久，也许可以跟朋友聊一聊。",duration:4.0685},returnCat:{text:"它还在散步。等它回来，我替你摸摸它。",duration:4.2055},stretch:{text:"墨影，起来走走吧。这是要伸个懒腰了。",duration:4.3165},rain:{text:"那天雨下得很大，它浑身都湿透了。你猜，它挑了哪张牌？",duration:6.062},mooncard:{text:"是月亮。它把那张牌压在爪子下面，不肯还给我。",duration:5.275},pocket:{text:"我们可以先不说话。你看，墨影也在这儿陪你。",duration:4.989},hear:{text:"我在听。先不用管顺序，从你最想说的那一句开始吧。",duration:5.6055},sleepy:{text:"很晚了，还在惦记什么吗？",duration:2.928},cloud:{text:"如果这份担心会说话，它最想提醒你什么？",duration:4.6475},cross:{text:"有时候生气，是因为一件很重要的事情被忽略了。",duration:5.3185},asktime:{text:"有件事一直在心里打转吗？我们就从它说起。",duration:4.763},now:{text:"好，那我们先把这件事放一放。",duration:3.4435},forget:{text:"好，换个话题。最近有没有哪一刻，你觉得时间过得特别快？",duration:6.2325},nod:{text:"嗯，我听到了。你接着说。",duration:2.8795},company:{text:"听你讲，也很好。",duration:1.9845},wonder:{text:"有点好奇。你最想弄明白的，是其中哪一件事呢？",duration:5.219},wish:{text:"生日快乐。桌上正好有烛光，要许个愿吗？",duration:4.5445},wait:{text:"可以把明天才要做的那件事，留给明天。",duration:4.3865},shade:{text:"你要是没想好，我们再坐一会儿。",duration:3.555},garden:{text:"我最喜欢雨快要停的时候。窗台上，偶尔还会响一两声。",duration:5.9735},turn:{text:"窗边那摞书里，夹着很多干花。最小的一朵，是墨影送的。",duration:5.9725},listenSong:{text:"有空我会在这里听琴。点一下右上角的音符，我们一起听吧。",duration:6.3655},dream:{text:"梦醒以后，还留在心里的，是一个画面，还是某种感觉？",duration:5.8435},interpret:{text:"梦里那种感觉，最近白天也有过吗？",duration:3.946},rule:{text:"我会读这副牌里的七十八张牌。想听哪一张，直接问我就好。",duration:6.2615},why:{text:"我不知道未来会发生什么。我更想听听，你看到这张牌的感觉。",duration:6.6225},about:{text:"有时候，只要一张牌就够了。想理清事情的来龙去脉，可以用三张。",duration:7.063},extraRule:{text:"看完总结，你还可以接着问一句。有些牌阵，也可以补一张牌。",duration:6.5015},moreTalk:{text:"那我们就接着聊聊这张牌。还有哪里不清楚吗？",duration:5.032},ending:{text:"慢慢来。如果有一句话想留给自己，就写下来吧。",duration:5.1785},quietly:{text:"没关系。你可以只在心里想一想。",duration:3.648},done:{text:"谢谢你愿意告诉我。现在，有没有哪一点更清楚了？",duration:5.4725},waitHere:{text:"想再坐一会儿，还是今天就聊到这里？",duration:4.0795},milk:{text:"不加糖也好。喝一小口试试吧。",duration:3.409},sugar:{text:"一小块糖。慢慢搅一搅，听见杯子响了吗？",duration:4.467},answerNo:{text:"好。手边的牌先放着，我们慢慢来。",duration:3.87},wave:{text:"看这边。嗨，见到你很高兴。",duration:3.098},goodnight:{text:"好，晚安。记得给自己留一点好梦。",duration:3.7955},waveBack:{text:"我看见你啦。你也在那边向我招手吗？",duration:4.076},smile:{text:"好呀。嗯，这样呢？",duration:2.1515},wink:{text:"那你可要看仔细了。只有一下哦。",duration:3.604},lookme:{text:"嗯，我看着你呢。慢慢说。",duration:2.916},nodYes:{text:"好，我点头了。接下来，轮到你了。",duration:3.789},shakeNo:{text:"摇摇头。有时候，说不也挺好的。",duration:3.642},palm:{text:"你看，我的手里什么也没有。",duration:3.264},tips:{text:"想让我跟你打个招呼，还是让墨影过来？",duration:4.383},doneTea:{text:"你想聊的时候，我就在这里。",duration:2.847},wake:{text:"墨影，早安。有人来看你了。",duration:3.0935},straight:{text:"当然可以。这一局，我们只看正位。",duration:3.7745},after:{text:"再看看这张牌。你最先注意到的是哪里？",duration:4.3185},fewer:{text:"这几张牌里，哪一张最像现在的你？",duration:3.854},softly:{text:"有时候，想说的话太多，就先挑一句吧。",duration:4.296},which:{text:"还有哪张牌，想让我多说两句？",duration:3.4795},slip:{text:"一伸爪子，又把我的牌推歪了。",duration:3.0535},stayclose:{text:"它把头靠在我的手上了。",duration:2.2885},againTomorrow:{text:"好，留在这里。下次来，记得翻一翻。",duration:3.981},startTalk:{text:"今天想聊些什么？墨影的故事，还是你自己的事？",duration:5.2095},time:{text:"要不要再想一会儿？我不着急。",duration:3.4045},five:{text:"来，跟我击个掌。",duration:2.156},fiveDone:{text:"好，接住了。",duration:1.5915},fiveAgain:{text:"这回咱们还挺有默契。",duration:2.7355},fiveReady:{text:"手给你，准备好了吗？",duration:2.5485},fiveNear:{text:"嗯，再来一次。",duration:1.9405},fiveCat:{text:"这下，连墨影都竖起耳朵了。",duration:3.426},meow:{text:"你听，墨影还真以为你在叫它呢。",duration:4.0335},oldCat:{text:"学得真像。它都快把你当成同伴了。",duration:4.1595},nickname:{text:"好啊。以后听见这个名字，我就知道你来了。",duration:5.095},pace:{text:"慢慢来。等你想说了，再叫我一声。",duration:4.2175},badnight:{text:"连着几晚没睡好，一定很累吧。想说说昨晚的事吗？",duration:5.919},favorite:{text:"我喜欢星星。你看，她一只脚踩在地上，一只脚轻轻碰着水。",duration:6.85},whyStar:{text:"心里装着那么多事，手上还是能慢慢把水倒好。",duration:5.442},earlyBird:{text:"早呀。你比墨影醒得还早。",duration:3.1135},noonTea:{text:"中午好呀。吃过饭了吗？",duration:2.812},windowSun:{text:"下午好。窗边还剩一点太阳，分你一半。",duration:4.679},lampGlow:{text:"晚上好。你今天过得怎么样？",duration:3.5},stillHere:{text:"在呢。你一开口，我就听见了。",duration:3.679},firstCard:{text:"我第一次翻开的牌，是愚者。",duration:3.308},firstWhy:{text:"那时候我只顾着看那只小白狗，过了好久才看见脚下的悬崖。",duration:6.9655},dayCard:{text:"就看今天吗？咱们抽一张，看看今天有什么值得留心的。",duration:6.438},coldHands:{text:"手有点凉？那就先捧一会儿热茶吧。",duration:4.2605}},ha=l=>Tn[l].text,p9=new Map(Object.keys(Tn).map(l=>[Tn[l].text,l])),Wi=l=>p9.get(l),y9=l=>Tn[l],v9=l=>{const o=window.MoonDiction?.[l];if(!o)return;const[c,s]=o,u=atob(c),h=[];for(let f=0;f<u.length;f+=3)h.push([u.charCodeAt(f),u.charCodeAt(f+1),u.charCodeAt(f+2)]);return{...Tn[l],lines:s,features:h}},qe=(l,o=!1)=>ha((o?"fall":"rise")+String(l).padStart(2,"0")),Ps=l=>ha("way_"+l in Tn?"way_"+l:"spread"),x9=l=>l<5?"late":l<11?"sunrise":l<14?"noon":l<18?"afternoon":"evening";function K0(l){return new Promise((o,c)=>{const s=document.createElement("script");s.onload=()=>{s.remove(),o()},s.onerror=()=>{s.remove(),c(new Error("资源无法读取 "+l))},s.src=l,document.head.append(s)})}const g9=(l,o=-1,c=1)=>Math.min(c,Math.max(o,l));let a6=0,Ii=0,le=!1,Pi=!1,x0=!1,xt=null,J0=null;function b9(l){const o=xt;return o?.take!==l||!o.audio?null:{source:o.audio,time:o.audio.currentTime}}const ao=l=>(J0&&(!J0.until||l>=J0.until)&&(J0=null),xt||J0);let Iu=!1;function w9(){if(le)return;if(x0||!("WebGL2RenderingContext"in window)){Is(ao);return}if(Iu)return;const l=document.querySelector("#face");if(!l.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance"})){Is(ao);return}Iu=!0,K0("./room/diction.js").catch(()=>{});const o=()=>{l.removeAttribute("data-ready"),l.dataset.fallback="true",Is(ao)};l.addEventListener("webglcontextlost",c=>{c.preventDefault(),o()}),l.addEventListener("webglcontextrestored",()=>{delete l.dataset.fallback}),K0("./room/oracle.js").then(()=>{const c=window.MoonRig;new window.THREE.TextureLoader().load(c.ART,s=>{try{const u=c.sculpt(s,l),h=c.F;d9(u.wardrobe?.solver,c.crownWorker);let f=0,y=2.6,g=!1;const m=document.getElementById("room"),k={},v=new Map,w=(S,b=!1)=>{if(!b&&u9()){requestAnimationFrame(w);return}if(l.dataset.fallback||document.hidden||Pi||Ii===3||Ii===4||x0||le){if(b)return;(x0||le)&&l.removeAttribute("data-ready"),window.setTimeout(()=>requestAnimationFrame(w),170);return}const p=ao(S);if(!b&&S-f<(p?15:36)){requestAnimationFrame(w);return}g!==(m.dataset.phase==="meeting")&&(g=!g,u.resize());const E=Math.min((S-f)/1e3,.12);f=S;const A=S/1e3,M=(T,q,O=8)=>h[T]+=(q-h[T])*(1-Math.exp(-E*O));if(xt?.audio&&xt.clip!==void 0){c.performancePose(xt.clip,xt.audio.currentTime,k);for(const T in k)T in h&&(h[T]=k[T]);y=A+2}else{A>y+.26&&(y=A+2.2+Math.random()*3.9);const T=S<a6?1:0,q=C.eyesX,O=g9(C.eyesY-T*.12,-.77,.37);M("x",q,16),M("y",O,16),M("rx",-O*.207+C.nod*.135+C.follow*.135+.013*Math.sin(A*.83),11),M("ry",C.turn*(g?.23:.23+C.follow*.078)+.016*Math.cos(A*.7),9),M("rz",-.016*Math.cos(A*.94)+C.tilt*.072-q*.024),M("breath",.78*Math.sin(A*1.46)),M("brow",.1+.054*Math.sin(A*1.15)+C.smile*.25+C.brow),M("warm",(Ii===0?.38+.09*Math.sin(A*.92):.26+.065*Math.sin(A))+.64*C.smile-.12*C.soft),M("focus",.11+T*.22+C.attention*.56),M("asym",.105*Math.sin(1.2*A)+.15*C.smile),C.wink>.01&&(y=A+2.46);const _=.14*Math.max(0,-O)+C.squint+C.follow*.135;h.blink=Math.min(1,Math.max(c.blinkCurve(A-y),C.blink,C.wink)+_),h.blinkR=Math.min(1,Math.max(c.blinkCurve(A-y-.008),C.blink)+_);for(const U of c.speechKeys)h[U]*=Math.exp(-E*19);if(p?.take&&!p.hold&&window.MoonDiction?.[p.take]){const U=p.take;v.has(U)||(v.size>=16&&v.delete(v.keys().next().value),v.set(U,c.speechData(v9(U)))),v.get(U).sample(Ws(p,S),h),h.brow+=.064*h.stress,h.rx+=.007*h.stress}else if(p&&!p.hold){const U=Ws(p,S),Y=U*4.75,I=p.text[Math.floor(Y)]||"",J=I&&!/[，、。？！·“”「」\s]/.test(I)?1:0,G=J*(.12+.45*Math.sin(Y*Math.PI)**2);M("open",G,22),M("jaw",G*.79,22),M("upper",G*.43,21),M("lower",G*.81,19),M("pucker",J*.21*(1+Math.sin(16*U)),22),M("wide",J*.2*(1+Math.cos(13*U)),22)}const H=c.effort(h);c.fibreKeys.forEach((U,Y)=>M(U,H[Y],U==="skinJaw"?32:U==="frontalis"?13:17))}h.wind=.55;try{u.draw(A,h.rx,h.ry,h.rz),l.dataset.ready||(l.dataset.ready="1"),b||requestAnimationFrame(w)}catch{o()}};c9(u,S=>w(S,!0)),requestAnimationFrame(w)}catch{o()}},void 0,o)}).catch(o)}let to;const eo=!!document.querySelector('meta[name="moon-mobile"]'),Pu=l=>l==="lite"||l==="auto"&&eo&&matchMedia("(pointer: coarse)").matches;let t6;function S9(l,o,c){const[s,u]=Q.useState(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[h,f]=Q.useState(()=>!!Z?.WebGLRenderer),y=Pu(o.quality);Q.useEffect(()=>{if(h||y||!o.motion||s||!window.WebGL2RenderingContext)return;let g=!0;return t6??=K0("./room/three.js").then(y8),t6.then(()=>{g&&f(!0)},()=>{t6=void 0}),()=>{g=!1}},[h,y,o.motion,s]),Q.useEffect(()=>{const g=window.matchMedia("(prefers-reduced-motion: reduce)"),m=()=>u(g.matches);return g.addEventListener("change",m),m(),()=>g.removeEventListener("change",m)},[]),Q.useLayoutEffect(()=>{!to&&window.mountSalon&&(to=window.mountSalon({mount:()=>({aim:g=>{g==="cards"&&(a6=performance.now()+1260)}})})),M8()},[]),Q.useEffect(()=>{Pi=c,le=!o.motion||s,x0=y||!h,C.hidden=c,C.still=le,C.lite=x0,!le&&!x0&&f9(K0),!le&&x0&&Fi(),le&&(document.getElementById("breathe").style.transform=""),document.body.classList.toggle("suspended",Pi),document.body.classList.toggle("large",o.large),document.body.classList.toggle("still",le),document.body.dataset.scene=String(l),Ii=l,to?.motion(le||Pi),to?.move(l),document.body.classList.toggle("still",le),window.SalonSound?.stage(l),c||w9()},[l,o.motion,o.quality,o.large,c,s,y,h])}function Zt(l){window.SalonSound?.click(l)}function e6(){a6=performance.now()+1e3}function k9(l,o,c,s,u,h){const[f,y]=Q.useState("idle");Q.useEffect(()=>{j8(f==="playing",xt?.clip===0?xt.audio:void 0)},[f]);const[g,m]=Q.useState(""),k=Q.useRef(0),v=Q.useRef(null),w=Q.useRef(null),S=Q.useRef(l),b=Q.useRef(null),p=Q.useRef(0),E=Q.useRef(0),A=()=>{if(k.current++,w.current=null,v.current){const _=v.current;_.pause(),_.onplaying=_.ontimeupdate=_.onerror=_.onended=null,_ instanceof HTMLVideoElement&&(_.removeAttribute("data-live"),_.removeAttribute("src"),_.load()),v.current=null}b.current&&(b.current=null,window.speechSynthesis?.cancel()),clearTimeout(p.current),clearTimeout(E.current),xt=null,J0=null,document.getElementById("reader")?.removeAttribute("data-saying"),y("idle"),m("")};function M(_,H=!1){if(!_||u||xt||document.hidden)return;const U=Wi(_),Y=performance.now(),I=U?y9(U).duration:Math.min(9,_.length/4.75);J0=le?null:{text:_,take:U,start:Y,rate:s,until:Y+I*1e3/s},E.current&&(clearTimeout(E.current),E.current=0,H||m("")),H&&(m(_),E.current=window.setTimeout(()=>{xt||m("")},Math.max(4300,I*1e3/s+470)))}function T(_,H=!1){A();const U=k.current,Y=_||l;S.current=Y;const I=()=>{U===k.current&&A()},J=()=>{U===k.current&&(A(),H?M(Y.text):h("此设备暂时无法朗读，仍可阅读文字。"))},G=()=>{if(U!==k.current)return;if(!Y.text||!window.speechSynthesis){J();return}const D=speechSynthesis.getVoices().filter(j=>j.localService&&/^(zh[-_]?(CN|Hans)|cmn)/i.test(j.lang)),P=D.find(j=>/晓晓|Xiaoxiao|Tingting|Yaoyao|Huihui|慧慧/.test(j.name))||D[0];if(!P){J();return}const ia=new SpeechSynthesisUtterance(Y.text);b.current=ia,ia.voice=P,ia.rate=s*.94,ia.lang=P.lang,ia.onstart=()=>{U===k.current&&(clearTimeout(p.current),xt={text:Y.text,start:performance.now(),rate:ia.rate},y("playing"))},ia.onboundary=j=>{U===k.current&&xt&&j.charIndex>=0&&(xt.start=performance.now()-j.charIndex*1e3/(4.75*ia.rate))},ia.onend=I,ia.onerror=J,p.current=window.setTimeout(J,5e3),speechSynthesis.resume(),speechSynthesis.speak(ia)},F=Wi(Y.text);if(Y.clip===void 0&&!F){G();return}const K=Y.clip,L=document.querySelector("#standin"),$=!le&&!u&&(x0||!document.querySelector("#face[data-ready]"));function N(D){D.playbackRate=s,v.current=D;const P=()=>{U!==k.current||v.current!==D||(w.current=null,v.current=null,D===L?(D.removeAttribute("data-live"),N(new Audio("./voice/"+K+".wav"))):G())};D.onended=I,D.onerror=P;const ia=()=>{if(k.current!==U||v.current!==D)return;const R=K===0&&C.phase==="home",V=K===void 0?void 0:Bi[K]?.lines;let ea=(V?.length||0)-1;for(;V&&ea>=0&&(V[ea].start>D.currentTime||!R&&D.currentTime>=V[ea].end+.36);)ea--;const da=V?.[ea];m(F?Y.text:da?.text||""),D.paused||(p.current=window.setTimeout(ia,45))};D.onplaying=()=>{k.current===U&&v.current===D&&(w.current=null,D===L&&(D.dataset.live="1"),y("playing"),xt={clip:K,take:F,audio:D,text:Y.text,start:performance.now(),rate:s},F&&(document.getElementById("reader").dataset.saying=F),clearTimeout(p.current),ia())};const j=()=>{U!==k.current||v.current!==D||D.play().catch(R=>{U!==k.current||v.current!==D||(R?.name==="NotAllowedError"&&c?w.current=j:P())})};j()}F?N(new Audio("./talk/"+F+".mp3")):L&&$?(L.src="./voice/"+K+".mp4",N(L)):N(new Audio("./voice/"+K+".wav"))}const q=_=>{if(f==="idle"){T(_);return}f==="playing"?(v.current?v.current.pause():speechSynthesis.pause(),xt&&(xt.hold=performance.now()),y("paused")):(v.current?v.current.play().catch(A):speechSynthesis.resume(),xt?.hold&&(xt.start+=performance.now()-xt.hold,xt.hold=void 0),y("playing"))},O=Q.useRef("");return Q.useEffect(()=>{if(A(),c||(O.current=""),!u&&c&&l.text&&O.current!==o){const _=k.current,H=setTimeout(()=>{!xt&&k.current===_&&!document.hidden&&(O.current=o,T(void 0,!0))},260);return()=>{clearTimeout(H),A()}}},[o,c,u]),Q.useEffect(()=>{v.current&&(v.current.playbackRate=s)},[s]),Q.useEffect(()=>{window.speechSynthesis?.getVoices();const _=()=>{document.hidden&&A()},H=Y=>{if(!w.current||document.hidden||Y.type!=="click"&&Y.target instanceof Element&&Y.target.closest("button,a,input,select,textarea"))return;const I=w.current;w.current=null,I()},U=["touchend","click","keydown"];for(const Y of U)window.addEventListener(Y,H);return document.addEventListener("visibilitychange",_),()=>{A();for(const Y of U)window.removeEventListener(Y,H);document.removeEventListener("visibilitychange",_)}},[]),{status:f,caption:g,saying:f==="idle"?"":S.current.text,play:T,toggle:q,stop:A,mime:M,replay:()=>T(S.current)}}function j9({dress:l=!0}){return d.jsxs("div",{id:"lens","aria-hidden":"true",children:[d.jsxs("div",{id:"hall",children:[d.jsx("img",{alt:"",src:"./room/salon.webp",fetchPriority:"high"}),d.jsx("div",{id:"lights"})]}),d.jsx("div",{id:"dais"}),d.jsxs("div",{id:"reader",children:[d.jsx("img",{id:"arrival",src:"./room/reader-rest.webp",fetchPriority:"high",alt:"",onError:o=>{o.currentTarget.dataset.missing="1"}}),d.jsxs("div",{id:"breathe",children:[d.jsx("img",{id:"dress",alt:"",src:l?"./room/body.webp":void 0}),d.jsx("img",{id:"torso",alt:"",src:"./room/torso.webp",fetchPriority:"high"}),d.jsxs("div",{id:"head",children:[d.jsx("canvas",{id:"expression"}),d.jsx("canvas",{id:"face"}),d.jsx("video",{id:"standin",playsInline:!0,preload:"none",disablePictureInPicture:!0})]}),d.jsx("div",{id:"arms"})]})]}),d.jsxs("div",{id:"desk",children:[d.jsx("img",{alt:"",src:"./room/table.webp"}),d.jsx("i",{})]}),d.jsx("canvas",{id:"dust"}),d.jsx("div",{id:"shade"}),d.jsx("div",{id:"veil"}),d.jsx("div",{id:"night"})]})}function M9(){return d.jsxs("svg",{viewBox:"0 0 60 60",width:"54",height:"54",fill:"none",stroke:"currentColor","aria-hidden":"true",children:[d.jsx("circle",{cx:"30",cy:"30",r:"23",strokeWidth:".7",strokeDasharray:"1.1 3.1"}),d.jsx("circle",{cx:"30",cy:"30",r:"20",strokeWidth:".75"}),d.jsx("path",{d:"M13 26Q30 49 47 26C46 51 14 51 13 26Z",fill:"currentColor"}),d.jsx("path",{d:"M30 2 32 22 44 26 32 28 30 37 28 28 16 26 28 22Z",fill:"currentColor",strokeWidth:".5"}),d.jsx("path",{d:"M21 17L39 34M39 17 21 34M30 48V59M3 30H11M49 30H57",strokeWidth:".75"}),d.jsx("path",{d:"m30 52 2 3-2 3-2-3Z",fill:"currentColor"})]})}function n6({children:l}){return d.jsxs("div",{className:"ornament",children:[d.jsx("i",{}),l||"✦",d.jsx("i",{})]})}function z9(){return d.jsx(d.Fragment,{children:[0,1,2,3].map(l=>d.jsxs("svg",{"aria-hidden":"true",className:"corner c"+l,viewBox:"0 0 80 60",fill:"none",stroke:"currentColor",children:[d.jsx("path",{d:"M3 60V26Q3 4 26 4H80M8 47V28Q8 9 27 9H57M4 4Q20 18 37 13Q20 18 13 36Q17 20 4 4Z"}),d.jsx("path",{d:"M5 30Q0 15 20 5M16 26Q18 13 31 15M4 15Q18 17 19 4",strokeWidth:".65"}),d.jsx("path",{d:"M23 22Q21 17 16 15Q23 15 26 17Q23 18 23 22Z",fill:"currentColor"})]},l))})}function A9({kind:l}){return d.jsx("svg",{viewBox:"0 0 60 60",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l===0?d.jsxs(d.Fragment,{children:[d.jsx("rect",{x:"16",y:"9",width:"28",height:"42",rx:"3"}),d.jsx("circle",{cx:"30",cy:"30",r:"6"}),Array.from({length:12},(o,c)=>d.jsx("path",{transform:"rotate("+c*30+" 30 30)",d:c%3?"M30 21V19":"M30 21V16"},c)),d.jsx("path",{d:"M20 14h2m16 32h2M8 23v14M52 23v14"})]}):l===1?d.jsxs(d.Fragment,{children:[d.jsx("path",{d:"M30 7C10 10 8 29 17 39C28 51 47 44 50 30C41 40 24 34 23 21Q23 12 30 7Z"}),d.jsx("path",{d:"M38 9Q39 19 47 20Q39 21 38 30Q37 21 29 20Q37 19 38 9Z",fill:"currentColor"}),d.jsx("path",{d:"M14 46Q29 58 44 46M7 20v7m-3-3h6M50 8v5m-2-3h4"})]}):d.jsxs(d.Fragment,{children:[d.jsx("path",{d:"M17 17 5 22l12 31 13-5 13 5 12-31-12-5M17 26l-5 2 5 13m26-15 5 2-5 13"}),d.jsx("rect",{x:"18",y:"7",width:"24",height:"40",rx:"3"}),d.jsx("path",{d:"m30 12 1.8 11L38 27l-6.2 3L30 41l-2-11-6-3 6-4Z"}),d.jsx("circle",{cx:"30",cy:"27",r:"2",fill:"currentColor"})]})})}function ie({title:l,children:o,onClick:c,active:s,disabled:u,className:h=""}){return d.jsx("button",{type:"button",title:l,"aria-label":l,disabled:u,"aria-pressed":s,className:"iconbtn "+h,onClick:c,children:o})}const a7=[{id:"home",label:"占卜室",icon:O1},{id:"library",label:"塔罗牌典",icon:Bc},{id:"atlas",label:"牌阵图谱",icon:Gc},{id:"journal",label:"占卜手记",icon:A1}];function $9({go:l,home:o,prefs:c,toggle:s,notify:u}){const[h,f]=Q.useState(!!document.fullscreenElement);return Q.useEffect(()=>{const y=()=>f(!!document.fullscreenElement);return document.addEventListener("fullscreenchange",y),()=>document.removeEventListener("fullscreenchange",y)},[]),d.jsxs("header",{className:"headbar",children:[d.jsxs("button",{type:"button",className:"brand",onClick:o,"aria-label":"月见塔罗，返回占卜室",children:[d.jsx(M9,{}),d.jsxs("span",{children:["月见塔罗",d.jsx("small",{children:"MOONSEER"})]})]}),d.jsx("nav",{"aria-label":"主导航",children:a7.map(y=>d.jsx("button",{type:"button","aria-current":y.id==="home"?"page":void 0,onClick:()=>y.id==="home"?o():l(y.id),children:y.label},y.id))}),d.jsxs("div",{className:"tools",children:[d.jsx(ie,{active:c.music,title:c.music?"关闭音乐":"开启音乐",onClick:()=>s("music"),children:c.music?d.jsx(Y1,{}):d.jsx(L1,{})}),d.jsx(ie,{active:c.voice,title:c.voice?"关闭自动朗读":"开启自动朗读",onClick:()=>s("voice"),children:c.voice?d.jsx(_i,{}):d.jsx(P1,{})}),document.fullscreenEnabled&&d.jsx(ie,{className:"full",title:h?"退出全屏":"全屏",onClick:async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{u("当前窗口不支持全屏")}},children:h?d.jsx(H1,{}):d.jsx(R1,{})}),d.jsx(ie,{title:"体验设置",onClick:()=>l("settings"),children:d.jsx(K1,{})}),d.jsx(ie,{className:"moreNav",title:"打开导航",onClick:()=>l("menu"),children:d.jsx(U1,{})})]})]})}function Ul({voice:l,caption:o="听月见说",line:c}){return d.jsxs("div",{className:"listen",children:[d.jsxs("button",{type:"button",onClick:()=>l.toggle(c?{text:c}:void 0),className:"textbutton",children:[l.status==="idle"?d.jsx(_i,{}):l.status==="playing"?d.jsx(Zc,{}):d.jsx(X1,{}),l.status==="playing"?"暂停":l.status==="paused"?"继续朗读":o]}),l.status!=="idle"&&d.jsxs(d.Fragment,{children:[d.jsx(ie,{title:"重新播放",onClick:l.replay,children:d.jsx(Kc,{})}),d.jsx(ie,{title:"停止朗读",onClick:l.stop,children:d.jsx(Pc,{})})]})]})}function oe({checked:l,onChange:o,children:c,disabled:s=!1}){return d.jsxs("label",{className:"switch",children:[d.jsx("input",{type:"checkbox",disabled:s,checked:l,onChange:u=>o(u.target.checked)}),d.jsx("i",{}),d.jsx("span",{children:c})]})}function E9({title:l,close:o,back:c,children:s,size:u=""}){const h=Q.useRef(null);return Q.useEffect(()=>{const f=h.current;return f.showModal(),()=>f.close()},[]),Q.useEffect(()=>{const f=h.current?.querySelector(".sheet-body");f&&(f.scrollTop=0,f.focus({preventScroll:!0}))},[l,!!c]),d.jsx("dialog",{ref:h,"aria-label":l,className:"sheet "+u,onCancel:f=>{f.preventDefault(),(c||o)()},onClick:f=>{f.currentTarget===f.target&&o()},children:d.jsxs("div",{className:"sheet-inner",children:[d.jsxs("div",{className:"sheet-header",children:[c&&d.jsx(ie,{title:"返回",onClick:c,children:d.jsx(qi,{})}),d.jsx("h2",{children:l}),d.jsx("span",{className:"hairline"}),d.jsx(ie,{title:"关闭",onClick:o,children:d.jsx(Pc,{})})]}),d.jsx("div",{className:"sheet-body",tabIndex:-1,children:s})]})})}function F0({form:l,drawn:o=[],seen:c=[],focus:s=0,tiny:u=!1,choose:h}){const f=yt(l.spreadId),y=f.canvas,g=o.filter(m=>c.includes(m.pos));return d.jsx("div",{className:"scheme"+(u?" mini":""),"aria-label":f.name+"牌位图",children:d.jsx("div",{className:"scheme-inner",style:{"--cw":y.width,"--ch":y.height},children:f.positions.map((m,k)=>{const v=Te(l,k+1),w=g.find(M=>M.pos===v.no),S=o.some(M=>M.pos===v.no),b=f.id==="waite"&&k===0&&!S,p={className:"spot"+(s===v.no?" marked":"")+(S?" occupied":"")+(v.rotation?" cross":""),style:{left:100*(v.x-y.left)/y.width+"%",top:100*(v.y-y.top)/y.height+"%",transform:`translate(-50%,-50%) rotate(${v.rotation}deg)`,zIndex:v.no===s?25:k+1},title:v.no+" · "+v.label,"data-pos":v.no},E=w?w.id:b?l.sign:-1,A=d.jsxs(d.Fragment,{children:[(S||b)&&d.jsx("img",{className:w?.rev?"upside":"",alt:E<0?"":Ha[E].name,src:Gt(E)}),(!S||u)&&!b&&d.jsx("span",{children:v.no}),b&&d.jsx("small",{children:"S"})]});return h&&(!S||w)?d.jsx("button",{type:"button",...p,onClick:()=>h(v.no),"aria-label":p.title,children:A},k):d.jsx("div",{...p,children:A},k)})})})}const t7=["love","study","money","people","self","decide"],e7=l=>l.extra?"keep":yt(l.spreadId).allowClarifier?"clarify":"clarifyOnly",l6={more:"listen",invite:"welcome",first:"present",questionQuiet:"listen",clarify:"explain",clarifyOnly:"explain",keep:"finish",saved:"greet",purr:"pet",paw:"cat",story:"pet",name:"cat",touch:"cat",joke:"cat"};function T9(l,o,c,s,u,h){const[f,y]=Q.useState(),g=Q.useRef(0),m=Q.useRef({when:0,phase:"",id:""}),k=Q.useRef({p:o,voice:c,modal:s,phase:l,s:u,clean:h});k.current={p:o,voice:c,modal:s,phase:l,s:u,clean:h};const v=Q.useRef(""),w=(S,b=!1)=>{const{p,voice:E,modal:A,phase:M}=k.current;if(A||document.hidden||!b&&!p.asides)return;const T=performance.now();if(!b&&S===m.current.id&&T-m.current.when<12e3)return;m.current={id:S,when:T,phase:M};const q=ha(S);if(!b&&E.status!=="idle")return;l6[S]&&!(C.action==="pet"&&T<C.quietUntil)&&Qa(l6[S]);const O=M==="home"&&b;O&&(clearTimeout(g.current),y(void 0)),p.voice?E.play({text:q}):E.mime(q,O),b||(clearTimeout(g.current),y({text:q,phase:M}),g.current=window.setTimeout(()=>y(void 0),Math.max(4300,q.length*268)))};return Q.useEffect(()=>(y(void 0),clearTimeout(g.current),()=>clearTimeout(g.current)),[l,s,u?.shown,h,o.asides]),Q.useEffect(()=>{if(s||!o.asides)return;const S=[],b=(p,E)=>S.push(window.setTimeout(()=>{document.hidden||k.current.modal||k.current.phase!==l||E()},p));if(l==="home")b(12900,()=>{performance.now()-Math.max(C.moveAt,C.kittyTouch)>5300&&w("pause")}),b(32300,()=>{performance.now()-Math.max(C.moveAt,C.kittyTouch)>9100&&w("startTalk")}),o.familiar&&b(48500,()=>{if(performance.now()-Math.max(C.lastInput,C.kittyTouch)<15e3)return;const p=document.querySelector(".kitty[data-active=true]");p&&p.dataset.state!=="sleep"&&p.dispatchEvent(new CustomEvent("visit",{detail:"pet"}))});else if(l==="question")b(18300,()=>{document.activeElement?.id!=="question"&&w("questionQuiet")});else if(l==="spread")b(15200,()=>{document.querySelector(".setup :focus")||w("positions")});else if(l==="draw"){const p=u.selected.length;b(16500,()=>{!document.querySelector(".distributing")&&k.current.s?.selected.length===p&&w("uncertain")})}else if(l==="reveal")b(9100,()=>w("first"));else if(l==="read"&&u){const p=u.shown;b(22500,()=>{p!==k.current.s?.shown||performance.now()-C.lastInput<14500||document.querySelector(".reading-copy :focus-visible")||w(p===u.selected.length&&p>1?"fewer":"after")})}else if(l==="summary"&&u){const p=u.key+(u.extra?"follow":"original")+(h?"saved":"");if(h&&v.current!==p)b(550,()=>{v.current=p,w("saved",!0)});else if(!h&&v.current!==p){let E=0;const A=()=>{if(k.current.voice.status!=="idle"){E++<55&&b(1380,A);return}v.current=p,w(e7(u),!0)};b(o.voice?5500:1800,A)}}return()=>S.forEach(p=>clearTimeout(p))},[l,s,o.asides,o.familiar,o.voice,u?.extra,u?.shown,h]),{offer:w,remark:f?.phase===l&&!s?f.text:""}}function C9({s:l,voice:o,open:c,clean:s}){const u=s?"saved":e7(l),h=ha(u);return d.jsxs("div",{className:"invitation",children:[d.jsxs("button",{className:"whisper-button",type:"button",title:"听月见说","aria-label":"听月见的邀请",onClick:()=>{Qa(l6[u]||"explain"),o.play({text:h})},children:[d.jsx(_i,{size:17}),d.jsx("span",{children:"月见"})]}),s?d.jsx("span",{children:h}):d.jsxs("button",{type:"button",className:"whisper-reply",onClick:c,children:[h,d.jsx(h0,{size:15})]})]})}const N9={one:[[0,1]],becoming:[[0,1],[3.1,2]],timeline:[[0,1],[.79,2],[1.62,3]],three:[[0,1],[1.54,2],[3.39,3]],mind:[[0,1],[.62,2],[3.6,3]],cause:[[0,1],[2.32,2],[4.2,3]],diamond:[[0,2],[2.68,3]],relation3:[[0,1],[1.13,2],[3.16,3]],relation5:[[0,3],[2.23,4]],mirror:[[0,1],[1.49,2],[3.18,6]],branches:[[0,1],[.95,2],[1.92,3]],compass:[[0,3],[2.55,4],[3.55,5]],career:[[0,1],[2.12,3],[4.32,5]],job:[[0,4],[2.9,6]],horse:[[0,1],[1,4],[1.9,7]],celtic:[[0,1],[.85,2]],waite:[[0,1],[2.2,2],[3.23,7],[4.14,10]],season:[[0,1],[1.25,2],[2.02,3],[2.85,4],[4.43,5]],monthly:[[0,1],[2.58,3],[4.03,4]],newmoon:[[0,3],[3.94,4]],fullmoon:[[0,1],[2.51,3],[4.29,4]],houses:[[0,1],[3.9,2],[4.89,3]],yearplan:[[0,1],[2.03,2],[3.78,3]],wheel:[[0,1],[.82,5],[1.64,10],[2.46,13]]};function q9(l,o){const c=Q.useRef(!1),s=Q.useRef(null),u=h=>{c.current=!0,o(h);const f=document.querySelector('.setup .spot[data-pos="'+h+'"]');f&&!C.still&&Qa("explain",f)};return Q.useEffect(()=>{const h=Wi(Ps(l)),f=document.querySelector(".setup"),y=N9[l];if(!h||!y||!f)return;let g=-1,m=null,k=0,v=0;function w(S){if(k=requestAnimationFrame(w),S-v<45)return;v=S;const b=b9(h);if(!b||C.hidden||C.still||document.hidden||C.phase!=="spread"){m&&(f.removeAttribute("data-guiding"),m=null,g=-1);return}if(b.source!==m?.source&&(s.current&&s.current!==b.source&&(c.current=!1),s.current=b.source,m=b,g=-1),c.current){f.removeAttribute("data-guiding");return}let p=y.length-1;for(;p>=0&&y[p][0]>b.time+.07;)p--;if(p<0||p===g)return;g=p;const E=y[g][1],A=f.querySelector('.spot[data-pos="'+E+'"]');if(f.dataset.guiding=String(E),o(E),A)if(!g||C.action==="idle"||C.action==="speak"||S>C.quietUntil-180)Qa("explain",A);else{const M=A.getBoundingClientRect();C.aimX=(M.left+M.width*.5)/innerWidth,C.aimY=(M.top+M.height*.5)/innerHeight}}return k=requestAnimationFrame(w),()=>{cancelAnimationFrame(k),f.removeAttribute("data-guiding")}},[l,o]),u}const _9="晚上好，我是月见。在你抽牌之前，先在心里想一个问题。想好了吗？我们开始吧。",n7=["我和他之间，还有哪些期待需要说清楚？","怎样为下一次机会做好准备？","这段时间，我最值得把精力放在哪里？","下次出现分歧时，我能换一种怎样的说法？","最近反复出现的感受，想提醒我什么？","两条路之间，我最看重的差别是什么？"],O9=[_1,q1,$1,W1,E1,N1];function D9({choose:l,voice:o,meet:c,chat:s,remark:u}){const h=o.caption||u;return d.jsxs("section",{className:"welcome rise",children:[d.jsx(n6,{children:d.jsxs("div",{className:"meet-controls",children:[d.jsx(Ul,{voice:o,caption:"听月见说"}),d.jsxs("button",{type:"button",className:"textbutton chat-entry",onClick:s,children:[d.jsx(Vc,{}),"与月见闲谈"]}),o.status==="idle"&&d.jsxs("button",{className:"textbutton",onClick:c,children:[d.jsx(V1,{}),"走近月见"]})]})}),d.jsx("h1",{"aria-live":"polite",children:d.jsx("span",{children:(h||"今夜，你想问些什么？").match(/[^。？！]*[。？！]|[^。？！]+$/gu)?.map((f,y)=>d.jsx("span",{children:f},y))})}),d.jsx("div",{className:"paths",children:["daily","topic","free"].map((f,y)=>d.jsxs("button",{"data-mode":f,type:"button",className:"path "+f,onClick:()=>l(f),children:[d.jsx(A9,{kind:y}),d.jsxs("span",{children:[d.jsx("strong",{children:Ts[f]}),d.jsx("small",{children:["收下今日的指引","带着问题来找我","随心选择牌阵"][y]})]}),d.jsx(h0,{className:"path-arrow",strokeWidth:1.25})]},f))})]})}function R9({form:l,set:o,next:c,offer:s}){const u=Le.indexOf(l.topic);function h(f){if(!l.topic)return;const y=f?"":l.question.trim();c({...l,question:y,spreadId:au(l.topic,y)})}return d.jsxs("section",{className:"side question rise",children:[d.jsxs("div",{className:"choice-scroll",children:[d.jsx("div",{className:"overline",children:"主题占卜"}),d.jsx("h1",{children:"今天你想聊些什么？"}),d.jsx("p",{className:"sub","aria-live":"polite",children:u>=0?ha(t7[u]):"选一个最牵动你的主题。"}),d.jsx("div",{className:"topics",children:Le.map((f,y)=>{const g=O9[y];return d.jsxs("button",{type:"button","aria-pressed":l.topic===f,onClick:()=>{o({...l,topic:f}),s(t7[y],!0)},children:[d.jsx(g,{}),f]},f)})}),d.jsxs("div",{className:"field",children:[d.jsx("label",{htmlFor:"question",children:"你的问题"}),d.jsxs("span",{children:[l.question.length," / 180"]}),d.jsx("textarea",{id:"question",placeholder:n7[u]||"可以写下困惑，也可以只在心里默想。",maxLength:180,rows:3,value:l.question,onChange:f=>o({...l,question:f.target.value})})]})]}),d.jsxs("div",{className:"actions",children:[l.question.trim()?d.jsxs("button",{className:"btn primary",disabled:u<0,onClick:()=>h(!1),children:["确认问题 ",d.jsx(Fc,{})]}):d.jsxs("button",{className:"btn primary",disabled:u<0,onClick:()=>h(!0),children:["在心中默想 ",d.jsx(jl,{})]}),u>=0&&!l.question&&d.jsxs("button",{className:"textbutton",onClick:()=>o({...l,question:n7[u]}),children:[d.jsx(G1,{}),"用示例提问"]})]})]})}function U9({form:l,set:o,all:c,confirm:s}){const u=yt(l.spreadId),[h,f]=Q.useState(1),y=Te(l,h),g=q9(u.id,f);Q.useEffect(()=>{f(1)},[u.id]);const m=l.mode==="topic"?au(l.topic,l.question):"",k=[...new Set([u.id,m,"three","timeline","relation3","branches"].filter(Boolean))].slice(0,3);return d.jsxs("section",{className:"side setup rise",children:[d.jsxs("div",{className:"choice-scroll",children:[d.jsxs("div",{className:"setup-head",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"overline",children:[m===u.id?"为你推荐":Ts[l.mode],"　·　",u.count," 张",u.extraCount?" + 指示牌":""]}),d.jsx("h1",{children:u.name})]}),d.jsxs("button",{type:"button",onClick:c,className:"textbutton",children:[d.jsx(Gc,{}),"全部牌阵"]})]}),d.jsx("p",{className:"sub",children:u.cue}),d.jsxs("div",{className:"arrange",children:[d.jsx(F0,{form:l,focus:h,choose:g}),d.jsxs("div",{className:"meaning",children:[d.jsxs("div",{className:"position-title",children:[h,"　",y.label]}),d.jsx("p",{children:y.prompt}),d.jsx("div",{className:"dots",children:u.positions.map(v=>d.jsx("button",{type:"button",onClick:()=>g(v.no),"aria-pressed":v.no===h,"aria-label":v.label,children:v.no},v.no))})]})]}),["branches","compass"].includes(u.id)&&d.jsxs("div",{className:"pair",children:[d.jsxs("label",{children:["A ",d.jsx("input",{maxLength:16,"aria-label":"选项 A",placeholder:"第一种选择（可留空）",value:l.a,onChange:v=>o({...l,a:v.target.value})})]}),d.jsxs("label",{children:["B ",d.jsx("input",{maxLength:16,"aria-label":"选项 B",placeholder:"第二种选择（可留空）",value:l.b,onChange:v=>o({...l,b:v.target.value})})]})]}),u.id==="waite"&&d.jsxs("div",{className:"sign",children:[d.jsx("img",{src:Gt(l.sign),alt:"指示牌"}),d.jsxs("label",{children:["指示牌",d.jsx("select",{value:l.sign,onChange:v=>o({...l,sign:Number(v.target.value)}),children:Ha.map(v=>d.jsx("option",{value:v.id,children:v.name},v.id))})]}),d.jsxs("button",{className:"textbutton",onClick:()=>o({...l,right:!l.right}),children:[d.jsx(M1,{}),"朝",l.right?"右":"左"]})]})]}),d.jsxs("div",{className:"reverse-switch",children:[u.id==="wheel"?d.jsx("span",{children:"年轮十三张统一按正位解读"}):d.jsx(oe,{checked:l.reverse,onChange:v=>o({...l,reverse:v}),children:"启用逆位"}),d.jsx("small",{children:u.id==="season"?"五组牌各抽一张":u.id==="waite"?"指示牌留在桌上，余牌洗切三次":u.id==="wheel"?"先读中心，再从本月开始":u.category+"牌阵"})]}),d.jsxs("div",{className:"actions",children:[d.jsxs("button",{className:"btn primary",onClick:s,children:["确认牌阵 ",d.jsx(jl,{})]}),d.jsxs("button",{className:"textbutton",onClick:c,children:[d.jsx(Jc,{}),"换个牌阵"]})]}),k.length>0&&d.jsxs("div",{className:"other-spreads",children:["也可以选",k.filter(v=>v!==u.id).map(v=>d.jsx("button",{onClick:()=>{g(1),o({...l,spreadId:v})},children:yt(v).name},v))]})]})}const l7=["全部",...new Set(xn.map(l=>l.category))];function B9({form:l,show:o,select:c,choose:s,blocked:u}){const[h,f]=Q.useState(l7[0]),[y,g]=Q.useState(1),m=o?yt(o):null;if(m){const k={...l,spreadId:o,a:"",b:"",right:!1};return d.jsxs("div",{className:"atlas-detail",children:[d.jsxs("div",{className:"scheme-board",children:[d.jsx(F0,{form:k,focus:y,choose:g}),d.jsx("p",{children:m.place})]}),d.jsxs("div",{children:[d.jsxs("div",{className:"overline",children:[m.category,"　·　",m.count," 张",m.extraCount?" + 1 张指示牌":""]}),d.jsx("h1",{children:m.name}),d.jsx("p",{children:m.use}),d.jsx("p",{className:"example",children:m.question}),d.jsxs("button",{className:"btn primary",onClick:()=>s(m.id),children:[u?"用这套牌阵开启新占卜":"选用这套牌阵",d.jsx(jl,{})]}),d.jsx("div",{className:"position-list",children:m.positions.map(v=>d.jsxs("button",{"aria-pressed":v.no===y,onClick:()=>g(v.no),children:[d.jsx("span",{children:v.no}),d.jsxs("div",{children:[v.label,d.jsx("p",{children:v.prompt})]})]},v.no))}),d.jsx("h3",{children:"怎样连起来读"}),d.jsx("p",{children:m.synthesis})]})]})}return d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"toolbar",children:[d.jsx("div",{className:"tabs",children:l7.map(k=>d.jsx("button",{"aria-pressed":k===h,onClick:()=>f(k),children:k},k))}),d.jsxs("small",{children:["共 ",xn.filter(k=>h==="全部"||k.category===h).length," 套"]})]}),d.jsx("div",{className:"atlas-list",children:xn.filter(k=>h==="全部"||k.category===h).map(k=>d.jsxs("button",{type:"button","data-spread":k.id,onClick:()=>{g(1),c(k.id)},children:[d.jsx(F0,{form:{...l,spreadId:k.id,right:!1},tiny:!0}),d.jsx("h3",{children:k.name}),d.jsxs("small",{children:[k.category,"　·　",k.count," 张",k.extraCount?" + 指示牌":""]}),d.jsx("p",{children:k.use})]},k.id))})]})}let no;const g0=new Map,Cn=new Map;window.MoonPlate=(l,o)=>{Cn.get(l)?.(o),Cn.delete(l)};function i7(l){const o=g0.get(l);if(o)return g0.delete(l),g0.set(l,o),o;const s=new Promise((u,h)=>{Cn.set(l,u),K0("./plates/"+(l<0?"back":m0(l))+".js").then(()=>{Cn.delete(l)&&h(new Error("牌面编号不匹配"))}).catch(f=>{Cn.delete(l),h(f)})}).then(u=>({layers:u})).catch(u=>{throw g0.delete(l),u});return g0.set(l,s),s.then(()=>{for(const u of g0.keys()){if(g0.size<=(eo?3:5))break;Cn.has(u)||g0.delete(u)}},()=>{}),s}function lo({id:l,rev:o=!1,prefs:c,enabled:s=!0,detail:u=!1,shine:h=1,depth:f=1,iris:y=1}){const g=Q.useRef(null),m=Q.useRef(null),k=Q.useRef({depth:f,shine:h,iris:y});k.current={depth:f,shine:h,iris:y};const[v,w]=Q.useState({id:l,src:Gt(l)}),S=c.motion&&!matchMedia("(prefers-reduced-motion:reduce)").matches,b=eo&&Pu(c.quality),p=b&&!u;return Q.useEffect(()=>{const E=g.current,A=m.current;if(!s||p&&l<0)return;const M=i7(l);let T=!1;if(M.then(({layers:ia})=>{T||w({id:l,src:ia[0]})}).catch(()=>{}),p||!S)return()=>{T=!0};no||(no=K0("./plates/relief.js").catch(ia=>{throw no=void 0,ia}));let q=0,O=0,_=0,H=0,U=0,Y=0,I=0,J,G=document.createElement("canvas"),F;function K(ia){if(T||!J||(q=requestAnimationFrame(K),document.hidden||ia-Y<(b?J.gl?45:72:J.gl?31:48)))return;Y=ia;const j=ia*.001,R=Math.min(1,Math.max(0,(ia-I-1750)*.001));O+=(H*(1-R)+R*Math.sin(j*.78)*.39-O)*.155,_+=(U*(1-R)+R*Math.sin(j*.47)*.265-_)*.155;const V=o?-1:1;A.style.transform=`perspective(1160px) rotateY(${O*10}deg) rotateX(${-_*9}deg)`;try{J.render(F,{x:O*V,y:_*V,time:j,...k.current,light:1}),G.isConnected||A.append(G)}catch{J.gl?P(G):(cancelAnimationFrame(q),G.remove())}}function L(ia){const j=E.getBoundingClientRect();H=Math.min(1,Math.max(-1,2*(ia.clientX-j.left)/j.width-1)),U=Math.min(1,Math.max(-1,2*(ia.clientY-j.top)/j.height-1)),I=performance.now()}function $(){I=performance.now()-1750,H=U=0}function N(){const ia=Math.round(Math.min(c.quality==="full"?960:b?480:680,Math.max(236,E.offsetWidth*Math.max(1.33,Math.min(devicePixelRatio,b?1.6:2)))));G.width!==ia&&(G.width=ia,G.height=Math.round(ia*12/7))}const D=new ResizeObserver(N);function P(ia){if(!(T||ia!==G||!J?.gl)){cancelAnimationFrame(q),ia.remove(),G=document.createElement("canvas");try{J=window.MoonFoil.createLite(G),G.dataset.fx="layers",N(),Y=0,K(performance.now())}catch{A.style.transform=""}}}return Promise.all([M,no]).then(async([ia])=>{if(!T&&(ia.pack??=window.MoonFoil.readyBundle(l,ia.layers,l<0?"back":"front").catch(j=>{throw ia.pack=void 0,j}),F=await ia.pack,!T)){b&&(G.dataset.compact="1");try{c.quality!=="lite"&&(J=window.MoonFoil.createGL(G)||void 0)}catch{G=document.createElement("canvas")}J||(J=window.MoonFoil.createLite(G)),G.dataset.fx=J.gl?"depth":"layers",J.gl&&G.addEventListener("webglcontextlost",j=>P(j.currentTarget),{once:!0}),N(),D.observe(E),E.addEventListener("pointermove",L),E.addEventListener("pointerleave",$),E.addEventListener("pointerup",$),K(performance.now())}}).catch(()=>{}),()=>{T=!0,cancelAnimationFrame(q),D.disconnect(),E.removeEventListener("pointermove",L),E.removeEventListener("pointerleave",$),E.removeEventListener("pointerup",$),G.remove(),J?.gl?.getExtension("WEBGL_lose_context")?.loseContext(),A.style.transform=""}},[l,o,c.quality,S,s,p,b]),d.jsx("div",{className:"foil",ref:g,children:d.jsx("div",{className:"paper"+(o?" reverse":"")+(p&&s&&S?" glint":""),ref:m,children:d.jsx("img",{src:l===v.id?v.src:Gt(l),draggable:!1,alt:l<0?"月见塔罗牌背":Ha[l].name+(o?"逆位":"正位")})})})}function H9(l,o,c){return l.clientX>=o.left-c&&l.clientX<=o.right+c&&l.clientY>=o.top-c&&l.clientY<=o.bottom+c}function L9(l,o,c,s){const u=Q.useRef(null),h=Q.useRef(0);function f(){const b=u.current;b&&(u.current=null,b.kind!=="pending"&&(h.current=performance.now()+500),b.el?.removeAttribute("data-held"),b.el?.style.removeProperty("translate"),b.stage.removeAttribute("data-lifting"),b.slot?.removeAttribute("data-drop"))}Q.useEffect(()=>{f();const b=()=>{document.hidden&&f()};return document.addEventListener("visibilitychange",b),window.addEventListener("blur",f),()=>{f(),document.removeEventListener("visibilitychange",b),window.removeEventListener("blur",f)}},[l,o]);function y(b){if(l||!b.isPrimary||b.button!==0||u.current)return;const p=b.currentTarget.closest(".draw-table"),E=b.target.closest(".fan-card:not(:disabled)"),A=p.querySelector(".board"),M=A?.querySelector(".spot.marked")||null;h.current=0,u.current={id:b.pointerId,x:b.clientX,y:b.clientY,kind:"pending",el:E,stage:p,slot:M,board:A},(E||b.currentTarget).setPointerCapture(b.pointerId)}const g=(b,p)=>!!(b.board&&b.slot&&p.clientY<b.y-18&&H9(p,b.board.getBoundingClientRect(),m()));function m(){return Math.max(6,Math.min(innerHeight*.022,20))}function k(b){const p=u.current;if(!p||p.id!==b.pointerId||l)return;const E=b.clientX-p.x,A=b.clientY-p.y;if(p.kind==="pending"&&Math.hypot(E,A)>11&&(p.kind=p.el&&Math.abs(A)>.84*Math.abs(E)?"pull":"page",h.current=performance.now()+500),p.kind==="page"&&A<-35&&p.el&&g(p,b)&&(p.kind="pull"),p.kind!=="pull"||!p.el||!p.slot)return;b.preventDefault();const M=g(p,b);p.stage.dataset.lifting=M?"ready":"moving",p.slot.dataset.drop=String(M),p.el.dataset.held="true",p.el.style.translate=E+"px "+A+"px",C.lastInput=performance.now()}function v(b){const p=u.current;if(!p||p.id!==b.pointerId)return;const E=b.clientX-p.x,A=b.clientY-p.y;if(p.kind==="pending"&&Math.hypot(E,A)>11&&k(b),!l&&p.kind==="pull"&&p.el&&g(p,b)){const M=Number(p.el.dataset.index);Number.isInteger(M)&&s(M,p.el)}else!l&&p.kind==="page"&&Math.abs(E)>32&&Math.abs(E)>Math.abs(A)&&c(E<0?1:-1);f()}function w(b){u.current?.id===b.pointerId&&(h.current=performance.now()+500,f())}return{events:{onPointerDown:y,onPointerMove:k,onPointerUp:v,onLostPointerCapture:w,onPointerCancel:w},allow:b=>!l&&(b.detail===0||h.current<performance.now())}}function Y9({s:l,prefs:o,update:c,quick:s,paused:u}){const h=yt(l.spreadId),f=h.shuffleAndCutRounds||1,[y,g]=Q.useState(Math.floor(l.deck.length/2)),[m,k]=Q.useState(""),v=Q.useRef(0),w=Q.useRef(0),S=Q.useRef(!1),b=Q.useRef([0,0]),p=Q.useRef(null),E=()=>{clearTimeout(w.current),p.current?.removeAttribute("data-hold")};Q.useEffect(()=>{E();const q=()=>E();return document.addEventListener("visibilitychange",q),addEventListener("blur",q),()=>{E(),document.removeEventListener("visibilitychange",q),removeEventListener("blur",q)}},[u,m,o.quick,l.phase]),Q.useEffect(()=>()=>clearTimeout(v.current),[]);const A=l.phase==="cut",M=!o.motion||matchMedia("(prefers-reduced-motion:reduce)").matches;Q.useLayoutEffect(()=>{let q=0;const O=_=>{p.current&&(Z8(p.current,_,A,y/l.deck.length),m&&!M&&_-C.moved<C.dwell&&(q=requestAnimationFrame(O)))};return O(performance.now()),()=>cancelAnimationFrame(q)},[y,l.deck.length,m,A,M]);function T(){if(m||u)return;E(),Zt(A?"cut":"shuffle");const q=M?10:o.quick?285:A?Tu.cut:Tu.shuffle;Yi(A?"cut":"shuffle",q),k(A?"cutting":"shuffling");let O=Oi(l,A?{type:"cut",at:y}:{type:"shuffle"});if(o.quick)for(;O.phase==="cut"||O.phase==="shuffle";)O=Oi(O,O.phase==="shuffle"?{type:"shuffle"}:{type:"cut",at:y});v.current=window.setTimeout(()=>{k(""),c(O)},q)}return d.jsxs("section",{className:"shuffle-table on-table rise",children:[d.jsxs("div",{className:"table-title",children:[d.jsxs(n6,{children:[h.name,f>1?"　·　"+(l.round+1)+" / "+f:""]}),d.jsx("h1",{children:m?m==="cutting"?"合拢牌堆":"正在洗牌":A?"选择切牌的位置":"让心慢慢静下来"}),d.jsx("p",{children:h.id==="season"?"权杖、圣杯、宝剑、星币与大阿卡纳各成一叠":A?"移动滑块，决定从哪里分开这副牌。":l.question||"在心里想着你此刻最在意的事。"})]}),d.jsxs("button",{type:"button",ref:p,className:"stack "+m+(A?" split":""),onClick:q=>{(!S.current||q.detail===0)&&T(),S.current=!1},"aria-label":A?"在此切牌":"点击牌堆洗牌",disabled:!!m,title:A?"在这里合拢牌堆":"点击或长按牌堆洗牌",onPointerDown:q=>{m||u||q.button!==0||!q.isPrimary||(S.current=!1,!A&&(E(),b.current=[q.clientX,q.clientY],q.currentTarget.dataset.hold="1",w.current=window.setTimeout(()=>{document.hidden||(S.current=!0,T())},540)))},onPointerMove:q=>{p.current?.dataset.hold&&Math.hypot(q.clientX-b.current[0],q.clientY-b.current[1])>16&&(S.current=!0,E())},onPointerLeave:E,onPointerCancel:E,onPointerUp:E,onContextMenu:q=>q.preventDefault(),children:[Array.from({length:13},(q,O)=>d.jsx("span",{className:"leaf "+(O<Math.max(1,Math.round(y/l.deck.length*14))?"pile-a":"pile-b")},O)),d.jsx("span",{className:"topcard pile-b",children:d.jsx(lo,{prefs:o,id:-1})})]}),d.jsxs("div",{className:"table-controls",children:[A&&d.jsxs("div",{className:"cut-range",children:[d.jsx("span",{children:y}),d.jsx("input",{type:"range","aria-label":"切牌位置",min:1,max:l.deck.length-1,value:y,onChange:q=>{C.cut=+q.target.value/l.deck.length,g(+q.target.value)},disabled:!!m}),d.jsx("span",{children:l.deck.length-y})]}),d.jsx("button",{type:"button",disabled:!!m,className:"btn primary",onClick:T,children:A?d.jsxs(d.Fragment,{children:[d.jsx(Lc,{}),"确认切牌"]}):d.jsxs(d.Fragment,{children:[d.jsx(Q1,{}),o.quick?"快速洗切":"开始洗牌"]})}),!A&&d.jsx(oe,{checked:o.quick,onChange:s,disabled:!!m,children:"简洁模式"})]})]})}const o7=(l,o,c,s=0)=>{if(c||matchMedia("(prefers-reduced-motion:reduce)").matches||!l.animate)return;const u=l.getBoundingClientRect(),h=o.getBoundingClientRect(),f=l.offsetWidth||u.width,y=l.offsetHeight||u.height,g=o.offsetWidth,m=o.offsetHeight,k=Math.max(f,g,1),v=Math.max(y,m,1),w=document.createElement("img");w.src=Gt(-1),w.className="traveler",w.alt="",w.style.width=k+"px",w.style.height=v+"px",document.getElementById("room").append(w);const S=(M,T,q,O)=>({transform:`translate(${M.x+M.width/2}px,${M.y+M.height/2}px) translate(-50%,-50%) rotate(${T}deg) scale(${q/k},${O/v})`,opacity:1}),b=Number.parseFloat(l.style.getPropertyValue("--pos"))||0,p=S(u,b*14,f,y),E=S(h,o.classList.contains("cross")?90:0,g,m),A=w.animate([{...p,offset:0},{...p,offset:s?Vs[0]/.94:0,easing:"cubic-bezier(.333333,0,.666667,1)"},{...E,offset:s?Vs[1]/.94:.9},{...E,offset:1,opacity:s?1:0}],{duration:s?s*.94:454,fill:"forwards"});return A.onfinish=A.oncancel=()=>{l.removeAttribute("data-flying"),w.remove()},s&&(l.dataset.flying="true"),A};function X9({s:l,send:o,prefs:c,paused:s,offer:u}){const h=Q.useRef(null),f=Cs(l),y=l.phase==="extra",g=yt(l.spreadId),[m,k]=Q.useState(0),v=()=>innerWidth<370?6:innerWidth<470?7:innerWidth<=600?8:innerWidth<850?9:innerWidth<1150?10:13,[w,S]=Q.useState(v),b=Math.ceil(f.length/w);Q.useLayoutEffect(()=>{const J=()=>S(v());return addEventListener("resize",J),J(),()=>removeEventListener("resize",J)},[]);const p=Math.min(m,b-1),E=f.slice(p*w,(p+1)*w),A=y?l.pending.target:g.drawOrder[l.selected.length],M=y?1:g.count-l.selected.length,T=eu(l),q=Q.useRef(T),[O,_]=Q.useState(!1),H=J=>{O||k((J+b)%b)},U=()=>{if(c.quick||C.still||O){Zt("pick"),_(!1),o({type:"deal"});return}u("deal",!0),_(!0)};Q.useEffect(()=>{if(!O||s)return;if(C.still||c.quick){_(!1),o({type:"deal"});return}const J=f.find(D=>!Q0(l,D));if(J===void 0){_(!1);return}const G=Math.floor(f.indexOf(J)/w);if(p!==G){k(G);return}const F=h.current;let K,L=0;const $=g.count<4?1150:g.count<7?905:690,N=window.setTimeout(()=>{const D=F.querySelector('.fan-card[data-index="'+J+'"]'),P=F.querySelector('[data-pos="'+A+'"]');D&&P&&(Yi("deal",$,P,D),K=o7(D,P,!1,$)),L=window.setTimeout(()=>{Zt("pick"),o({type:"pick",index:J})},$*.911)},q.current===T?52:450);return()=>{clearTimeout(N),clearTimeout(L),K?.cancel()}},[l,O,s,p,w,c.quick,c.motion]),Q.useEffect(()=>{if(q.current!==T)q.current=T,k(0);else if(E.every(J=>Q0(l,J))){const J=f.findIndex(G=>!Q0(l,G));J>=0&&k(Math.floor(J/w))}},[l,w]);function Y(J,G){if(s||Q0(l,J)||O)return;const F=h.current?.querySelector('[data-pos="'+A+'"]');F&&(c.quick||Yi("pick",940,F,G),o7(G,F,!c.motion||c.quick)),Zt("pick"),e6(),o({type:"pick",index:J})}const I=L9(s||O,T+"-"+p+"-"+w+"-"+l.selected.length,J=>H(p+J),Y);return d.jsxs("section",{className:"on-table draw-table rise"+(O?" distributing":""),ref:h,children:[d.jsxs("div",{className:"table-title",children:[d.jsxs(n6,{children:[y?"补牌":g.name,T!=="main"?"　·　"+t8[T]+"组":""]}),d.jsx("h1",{children:y?"再选一张，澄清「"+Te(l,A).label+"」":`第 ${l.selected.length+1} 张　${Te(l,A).label}`}),d.jsxs("p",{"aria-live":"polite",children:[O?"月见正在发牌　"+(l.selected.length+1)+" / "+g.count:y?"从本次剩余的牌中抽取":`还需抽取 ${M} 张`,!O&&d.jsx("span",{className:"pull-note",children:"　·　点选或拖至牌阵"})]})]}),d.jsx("div",{className:"board",children:d.jsx(F0,{form:l,drawn:l.selected,seen:y?V0(l):[],focus:A})}),d.jsxs("div",{className:"deck-chooser",inert:O,onKeyDown:J=>{J.key==="ArrowRight"&&H(p+1),J.key==="ArrowLeft"&&H(p-1)},children:[d.jsx(ie,{title:"上一组",className:"prev",disabled:b===1,onClick:()=>H(p-1),children:d.jsx(Yc,{})}),d.jsx("div",{className:"fan",...I.events,children:E.map((J,G)=>{const F=E.length===1?0:(G/(E.length-1)-.5)*2;return d.jsx("button",{className:"fan-card","data-index":J,type:"button","aria-label":"选第 "+(p*w+G+1)+" 张牌",disabled:Q0(l,J),onClick:K=>{I.allow(K)&&Y(J,K.currentTarget)},style:{"--i":G,"--pos":F,"--dip":F*F,"--shift":.5+(G-(E.length-1)/2)/(w-1)},children:d.jsx("span",{})},J)})},p+"-"+T),d.jsx(ie,{title:"下一组",className:"next",disabled:b===1,onClick:()=>H(p+1),children:d.jsx(h0,{})})]}),d.jsxs("div",{className:"deck-footer",children:[d.jsxs("div",{className:"pagers",inert:O,children:[Array.from({length:b},(J,G)=>d.jsx("button",{onClick:()=>H(G),"aria-pressed":G===p,"aria-label":"第 "+(G+1)+" 组"},G)),d.jsxs("span",{children:[d.jsx("i",{children:"左右滑动　"}),"第 ",p+1," / ",b," 组"]})]}),y?d.jsx("button",{className:"textbutton",onClick:()=>o({type:"cancelExtra"}),children:"取消补牌"}):d.jsxs("button",{className:"textbutton",onClick:U,children:[d.jsx(Z1,{}),O?"跳过发牌动画":l.selected.length?"发完剩下的牌":"请月见代抽"]})]})]})}function G9({s:l,send:o,prefs:c,voice:s,openCard:u,overlay:h}){const f=V0(l),[y,g]=Q.useState(Math.max(0,l.shown-1)),m=Math.min(y,Math.max(0,l.shown-1)),k=U=>l.selected.find(Y=>Y.pos===f[U]),v=k(m),w=Ha[v.id],S=ou(l,v),b=yt(l.spreadId),[p,E]=Q.useState(!1),A=Q.useRef(0),M=Q.useRef(l.shown),T=l.shown>0,q=l.shown===f.length;Q.useEffect(()=>()=>clearTimeout(A.current),[]),Q.useEffect(()=>{l.shown>M.current&&(M.current=l.shown,g(l.shown-1))},[l.shown]),Q.useEffect(()=>{if(!T||h)return;const U=requestAnimationFrame(()=>{const Y=document.querySelector(".reveal-screen .display-card");if(!Y||document.hidden||C.phase!=="read"||C.hidden)return;const I=Di(v).join(""),J=/伤|痛|疲|失|恐|危|困|离|冲突|焦虑|束缚|压力|崩|孤|偏见|迷惘|阻滞/.test(I)?"gentle":/欢|祝|丰|幸|收获|团结|希望|愉|爱|满足|成功|和谐|喜悦|胜利|温暖/.test(I)?"warm":"curious";C.still||(Qa("read",Y),Xe(J)),!c.voice&&c.asides&&s.mime(qe(v.id,v.rev),!0)});return()=>cancelAnimationFrame(U)},[l.key,m,l.shown]),Q.useEffect(()=>{if(!q){const U=k(l.shown);i7(U.id).catch(()=>{})}},[l.shown]);function O(){if(!p){if(q){Zt("finish"),o({type:"summary"});return}Zt("reveal"),e6(),Qa("read"),E(!0),g(l.shown),o({type:"reveal"}),A.current=window.setTimeout(()=>E(!1),c.motion&&!c.quick?580:80)}}function _(U){if(!T||U<0||U>=l.shown)return;s.stop(),g(U),e6();const Y=k(U),I=qe(Y.id,Y.rev);c.voice?s.play({text:I},!0):c.asides&&U===m&&s.mime(I,!0)}const H=()=>_(l.shown-1);return d.jsxs("section",{className:"reveal-screen rise"+(T?"":" covered-cards"),children:[d.jsxs("div",{className:"read-card",children:[d.jsx("button",{className:"display-card "+(p?"turn":""),onClick:()=>T?u(w.id):O(),"aria-label":T?"放大查看"+w.name:"翻开第一张牌",children:d.jsx(lo,{id:T?w.id:-1,rev:T&&v.rev,prefs:c,enabled:!h})},T?m:-1),T&&d.jsxs("button",{className:"textbutton",onClick:()=>u(w.id),children:[d.jsx(C1,{}),"查看牌义"]})]}),d.jsxs("div",{className:"reading-copy",children:[d.jsxs("div",{className:"overline",children:[b.name,"　·　",T?m+1:0," / ",b.count]}),d.jsx("h1",{children:T?d.jsxs(d.Fragment,{children:[w.name," ",d.jsx("span",{className:"direction",children:p0(v)})]}):"牌已就位"}),T?d.jsxs(d.Fragment,{children:[d.jsxs("h3",{children:[S.label,"　·　",Di(v).join("，")]}),d.jsxs("div",{className:"reading-verse","data-speaking":s.caption===qe(v.id,v.rev),children:[d.jsx("span",{children:"月见"}),s.caption||qe(v.id,v.rev)]}),d.jsx("p",{children:S.meaning}),d.jsx("p",{children:S.focus}),d.jsxs("div",{className:"read-voices",children:[d.jsx(Ul,{voice:s,line:qe(v.id,v.rev),caption:"听月见解牌"}),m!==l.shown-1&&d.jsx("button",{className:"textbutton",onClick:H,children:"回到当前解读"}),s.status==="idle"&&d.jsxs(d.Fragment,{children:[[0,2,17].includes(v.id)&&!v.rev&&d.jsx("button",{type:"button",className:"textbutton",onClick:()=>s.play({text:S.meaning,clip:[-1,17,2,0].indexOf(v.id)}),children:"听完整故事"}),d.jsx("button",{type:"button",className:"textbutton",title:"使用设备的中文语音朗读完整解读",onClick:()=>s.play({text:`${S.label}。${w.name}，${p0(v)}。${S.meaning}${S.focus}`}),children:"朗读全文"})]})]})]}):d.jsxs(d.Fragment,{children:[d.jsxs("p",{children:["从「",S.label,"」开始，逐张翻开你选中的牌。"]}),d.jsx("div",{className:"ready-layout",children:d.jsx(F0,{form:l,drawn:l.selected,focus:v.pos})})]}),f.length>1&&T&&d.jsx("div",{className:"bookmarks",children:f.map((U,Y)=>d.jsx("button",{type:"button",disabled:Y>=l.shown,"aria-label":Y<l.shown?"回看"+Ha[k(Y).id].name:"未翻开","aria-pressed":m===Y,onClick:()=>_(Y),children:d.jsx("img",{alt:"",src:Gt(Y<l.shown?k(Y).id:-1),className:Y<l.shown&&k(Y).rev?"upside":""})},U))}),d.jsx("div",{className:"actions",children:d.jsxs("button",{className:"btn primary",onClick:O,disabled:p,children:[q?"查看综合解读":T?"翻开下一张":"翻开第一张",d.jsx(jl,{})]})})]},T?m:-1)]})}const V9=["全部","大阿卡纳","权杖","圣杯","宝剑","星币"];function Q9({open:l,prefs:o,active:c,voice:s}){const[u,h]=Q.useState("全部"),[f,y]=Q.useState(""),g=f.toLowerCase().trim(),m=Ha.filter(w=>(u==="全部"||w.suit===u)&&(!g||[w.name,w.english,w.keywords.join(""),Ml[w.id].shadow,m0(w.id)].some(S=>S.toLowerCase().includes(g)))),k=Q.useRef(null),v=Q.useRef(0);return Q.useEffect(()=>{c===null&&k.current?.parentElement&&(k.current.parentElement.scrollTop=v.current)},[c]),d.jsxs(d.Fragment,{children:[d.jsxs("div",{hidden:c!==null,ref:k,children:[d.jsxs("div",{className:"toolbar",children:[d.jsx("div",{className:"tabs",children:V9.map(w=>d.jsx("button",{"aria-pressed":w===u,onClick:()=>h(w),children:w},w))}),d.jsxs("label",{className:"search",children:[d.jsx(Es,{}),d.jsx("input",{type:"search",placeholder:"牌名、编号或关键词",value:f,onChange:w=>y(w.target.value)})]})]}),d.jsxs("div",{className:"collection-count",children:[u==="全部"?"全套塔罗":u,"　·　",m.length," 张"]}),d.jsx("div",{className:"collection",children:m.map(w=>d.jsxs("button",{"data-card":w.id,onClick:()=>{v.current=k.current?.parentElement?.scrollTop||0,l(w.id)},children:[d.jsx("img",{loading:"lazy",src:Gt(w.id),alt:""}),d.jsx("strong",{children:w.name}),d.jsx("small",{children:w.keywords.join(" · ")})]},w.id))}),!m.length&&d.jsxs("div",{className:"empty",children:[d.jsx(Es,{}),d.jsx("p",{children:"这组牌里没有匹配的结果。"}),d.jsx("button",{className:"textbutton",onClick:()=>{y(""),h("全部")},children:"查看全部"})]})]}),c!==null&&d.jsx(s7,{id:c,prefs:o,voice:s,change:l,list:m.map(w=>w.id)})]})}function s7({id:l,prefs:o,change:c,list:s,voice:u,initialReverse:h=!1}){const f=Ha[l],y=Ml[l],[g,m]=Q.useState(!1),[k,v]=Q.useState(h),[w,S]=Q.useState(!1),[b,p]=Q.useState(1),[E,A]=Q.useState(1),[M,T]=Q.useState(1),q=s||Ha.map(_=>_.id);Q.useEffect(()=>()=>u.stop(),[l,k,w,g]);function O(_){m(!1),v(!1),c(q[(q.indexOf(l)+q.length+_)%q.length])}return Q.useEffect(()=>{const _=H=>{H.target instanceof HTMLInputElement||H.target instanceof HTMLTextAreaElement||(H.key==="ArrowRight"&&O(1),H.key==="ArrowLeft"&&O(-1))};return addEventListener("keydown",_),()=>removeEventListener("keydown",_)}),d.jsxs("div",{className:"card-view"+(w?" enlarged":""),children:[d.jsxs("div",{className:"card-display",children:[d.jsx(ie,{title:"上一张",onClick:()=>O(-1),disabled:q.length===1,children:d.jsx(Yc,{})}),d.jsx("button",{className:"card-figure","aria-label":g?"查看正面":"查看背面",onClick:()=>m(!g),children:d.jsx(lo,{detail:!0,id:g?-1:l,rev:k&&!g,prefs:o,shine:b,depth:E,iris:M},l+"-"+g)}),d.jsx(ie,{title:"下一张",onClick:()=>O(1),disabled:q.length===1,children:d.jsx(h0,{})}),d.jsxs("div",{className:"card-options",children:[d.jsxs("button",{className:"textbutton",onClick:()=>m(!g),children:[d.jsx(Jc,{}),g?"看正面":"看背面"]}),d.jsxs("button",{className:"textbutton",onClick:()=>{m(!1),v(!k)},children:[d.jsx(z1,{}),k?"转正":"逆位"]}),d.jsxs("button",{className:"textbutton",onClick:()=>S(!w),children:[w?d.jsx(B1,{}):d.jsx(D1,{}),w?"还原":"放大"]})]})]}),!w&&d.jsxs("article",{className:"card-notes",children:[d.jsxs("div",{className:"overline",children:[f.suit,"　·　NO. ",m0(f.id)]}),d.jsxs("h1",{children:[f.name," ",d.jsx("small",{children:f.english})]}),d.jsx("p",{children:f.note}),d.jsxs("div",{className:"card-verse",children:[d.jsx(Ul,{voice:u,line:qe(l,k),caption:k?"听月见说逆位":"听月见说正位"}),d.jsx("p",{children:qe(l,k)})]}),d.jsxs("button",{type:"button",className:"definition","aria-pressed":!k,onClick:()=>{m(!1),v(!1)},children:[d.jsxs("h3",{children:[d.jsx(Uc,{}),"正位　",f.keywords.join(" · ")]}),d.jsx("p",{children:y.up})]}),d.jsxs("button",{type:"button",className:"definition","aria-pressed":k,onClick:()=>{m(!1),v(!0)},children:[d.jsxs("h3",{children:[d.jsx(j1,{}),"逆位　",y.shadow.replace("、"," · ")]}),d.jsx("p",{children:y.down})]}),d.jsx("p",{className:"example",children:k?f.down:f.up}),o.motion&&d.jsxs("details",{className:"tune",children:[d.jsxs("summary",{children:["牌面光影　·　",f.feature]}),[["景深",E,A],["闪光",b,p],["虹彩",M,T]].map(([_,H,U])=>d.jsxs("label",{children:[_,d.jsx("input",{type:"range",value:H,min:0,max:1.5,step:.05,onChange:Y=>U(+Y.target.value)}),Math.round(H*100),"%"]},_))]})]})]})}function Z9({prefs:l,update:o,voice:c}){return d.jsxs("div",{className:"settings",children:[d.jsx("h3",{children:"声音"}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"背景音乐与牌声"}),d.jsx(oe,{checked:l.music,onChange:s=>o({music:s}),children:"音乐"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"自动朗读引导与解牌"}),d.jsx(oe,{checked:l.voice,onChange:s=>o({voice:s}),children:"语音"})]}),d.jsxs("div",{className:"option",children:[d.jsxs("label",{htmlFor:"speed",children:["语速　",l.rate.toFixed(1)," ×"]}),d.jsx("input",{id:"speed",type:"range",value:l.rate,min:.7,max:1.4,step:.1,onChange:s=>o({rate:Number(s.target.value)})})]}),d.jsxs("button",{className:"textbutton",onClick:()=>c.status==="idle"?c.play({text:"晚上好，我是月见。",clip:0}):c.stop(),children:[d.jsx(I1,{}),c.status==="idle"?"试听月见的问候":"停止试听"]}),d.jsx("h3",{children:"占卜体验"}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"新牌局可以出现逆位"}),d.jsx(oe,{checked:l.reverse,onChange:s=>o({reverse:s}),children:"启用逆位"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"自动完成洗牌与切牌"}),d.jsx(oe,{checked:l.quick,onChange:s=>o({quick:s}),children:"简洁模式"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"人物、镜头与卡牌动效"}),d.jsx(oe,{checked:l.motion,onChange:s=>o({motion:s}),children:"动态效果"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"桌边的黑猫使魔"}),d.jsx(oe,{checked:l.familiar,onChange:s=>o({familiar:s}),children:"墨影陪伴"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"等待时的闲话与追问提示"}),d.jsx(oe,{checked:l.asides,onChange:s=>o({asides:s}),children:"月见的闲话"})]}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"放大解读和正文"}),d.jsx(oe,{checked:l.large,onChange:s=>o({large:s}),children:"大字阅读"})]}),d.jsxs("div",{className:"option",children:[d.jsx("label",{htmlFor:"quality",children:"画面质量"}),d.jsxs("select",{id:"quality",value:l.quality,onChange:s=>o({quality:s.target.value}),children:[d.jsx("option",{value:"auto",children:"自动"}),d.jsx("option",{value:"full",children:"高精度牌面"}),d.jsx("option",{value:"lite",children:"轻量 · 预渲染动作"})]})]}),matchMedia("(prefers-reduced-motion:reduce)").matches&&d.jsx("p",{children:"已跟随系统减少动态效果。"}),d.jsx("h3",{children:"隐私与存储"}),d.jsxs("div",{className:"option",children:[d.jsx("span",{children:"刷新后继续本次牌局"}),d.jsx(oe,{checked:l.recover,onChange:s=>o({recover:s}),children:"暂存进度"})]}),d.jsx("p",{children:"开启后，牌局和问题暂存在当前标签页，结束占卜时清除。只有你选择保存的手记会长期留在此浏览器。共用设备上请谨慎记录个人信息。"}),d.jsx("p",{children:"解读由本地牌义和牌阵规则生成，供自我探索。录音之外的文字使用设备上的普通话音色，缺少音色时可直接阅读。"}),d.jsx("a",{className:"credits",href:"./credits.txt",target:"_blank",rel:"noreferrer",children:"作品与开源许可 ↗"})]})}function r7({r:l,open:o,session:c}){const[s,u]=Q.useState(!1);return d.jsxs("article",{className:"report",children:[d.jsxs("div",{className:"overline",children:[Ts[l.mode],"　·　",gn(l.created)]}),d.jsx("h1",{children:l.title}),(l.question||l.topic)&&d.jsx("p",{className:"question-line",children:l.question||l.topic+" · 心中默想"}),l.sign!==void 0&&d.jsxs("p",{className:"question-line",children:["指示牌　",Ha[l.sign].name," · 朝",l.right?"右":"左"]}),d.jsx("div",{className:"spread-row",children:l.details.map(h=>d.jsxs("button",{onClick:()=>o(h.id),children:[d.jsx("img",{className:h.rev?"upside":"",alt:Ha[h.id].name,src:Gt(h.id)}),d.jsx("span",{children:h.pos})]},h.pos))}),c&&l.details.length>1&&d.jsx("button",{className:"textbutton subtle",onClick:()=>u(!s),children:s?"收起牌阵":"查看完整布阵"}),s&&c&&d.jsx("div",{className:"report-map",children:d.jsx(F0,{form:c,drawn:c.selected,seen:V0(c),choose:h=>o(c.selected.find(f=>f.pos===h).id)})}),d.jsx("h3",{children:"综合解读"}),d.jsx("p",{children:l.summary}),!c&&l.insight&&d.jsxs("div",{className:"insight",children:[d.jsx("h3",{children:"AI 补充解读"}),d.jsx("p",{children:l.insight})]}),l.extra&&d.jsxs("section",{className:"extra-response",children:[d.jsxs("h3",{children:[l.extra.card?"补牌":"追问","　·　",l.extra.label]}),l.extra.card&&d.jsxs("button",{className:"extra-card",onClick:()=>o(l.extra.card.id),children:[d.jsx("img",{src:Gt(l.extra.card.id),className:l.extra.card.rev?"upside":"",alt:""}),Ha[l.extra.card.id].name," · ",p0(l.extra.card)]}),l.extra.question&&d.jsx("p",{className:"question-line",children:l.extra.question}),d.jsx("p",{children:l.extra.response})]}),d.jsxs("div",{className:"takeaway",children:[d.jsx("h3",{children:"再想一想"}),d.jsx("p",{children:l.reflection}),d.jsx("h3",{children:"可以试试"}),d.jsx("p",{children:l.action})]}),d.jsxs("details",{className:"all-readings",children:[d.jsxs("summary",{children:["逐张解读　·　",l.details.length," 张"]}),l.details.map(h=>d.jsxs("div",{className:"detail-row",children:[d.jsx("button",{onClick:()=>o(h.id),children:d.jsx("img",{src:Gt(h.id),alt:Ha[h.id].name,className:h.rev?"upside":""})}),d.jsxs("div",{children:[d.jsxs("small",{children:[h.pos,"　",h.label]}),d.jsxs("h3",{children:[Ha[h.id].name," · ",p0(h)]}),d.jsxs("p",{children:[h.meaning,h.focus]})]})]},h.pos))]})]})}function K9({s:l,send:o}){const[c,s]=Q.useState(V0(l)[0]),[u,h]=Q.useState(""),f=yt(l.spreadId),y=l.selected.find(m=>m.pos===c),g=["我能先做什么？","哪里容易被忽略？",l.selected.length>1?"和其他牌有什么联系？":"这幅画里有什么线索？"];return d.jsxs("div",{className:"form-copy clarification",children:[d.jsx("p",{className:"spoken-line",children:ha("more")}),d.jsxs("div",{className:"clarify-card",children:[d.jsx("img",{src:Gt(y.id),className:y.rev?"upside":"",alt:""}),d.jsxs("div",{children:[d.jsxs("label",{children:["想进一步了解哪张牌？",d.jsx("select",{value:c,onChange:m=>{s(Number(m.target.value)),Qa("look",m.currentTarget)},children:l.selected.map(m=>d.jsxs("option",{value:m.pos,children:[Te(l,m.pos).label," · ",Ha[m.id].name," ",p0(m)]},m.pos))})]}),d.jsxs("small",{children:["刚才我们谈到了「",qs(y),"」"]})]})]}),d.jsxs("label",{children:["想问月见什么？",d.jsx("textarea",{value:u,onChange:m=>h(m.target.value),maxLength:180,rows:3,placeholder:"这张牌与我现在的困境有什么联系？"})]}),!u&&d.jsx("div",{className:"question-hints",children:g.map(m=>d.jsx("button",{type:"button",onClick:()=>h(m),children:m},m))}),d.jsxs("div",{className:"actions",children:[d.jsx("button",{className:"btn primary",disabled:!u.trim(),onClick:()=>o({type:"ask",question:u,target:c}),children:"提交追问"}),f.allowClarifier&&d.jsx("button",{className:"btn",onClick:()=>o({type:"supplement",question:u,target:c}),children:"补一张牌"})]}),d.jsx("p",{className:"hint",children:f.allowClarifier?"每局可追问或补牌一次。补牌从未选的牌中抽取，可以留空问题。":"这套牌阵保留原有结构，可以选择一个牌位追问一次。"})]})}function J9({r:l,prior:o,save:c}){const[s,u]=Q.useState(o?.note||""),[h,f]=Q.useState(o?.withQuestion||!1);return d.jsxs("div",{className:"form-copy",children:[d.jsx("h3",{children:l.title}),d.jsx("p",{children:"已选的牌和完整解读会保存在这台设备上。"}),d.jsxs("label",{children:["我的感悟",d.jsx("textarea",{placeholder:"哪一句话让你停了一下？",rows:5,maxLength:3e3,value:s,onChange:y=>u(y.target.value)})]}),(l.question||l.extra?.question||l.a||l.b)&&d.jsx(oe,{checked:h,onChange:f,children:"一并保存问题、选项及追问原文"}),l.privateInsight&&!h&&d.jsx("p",{className:"hint",children:"这段 AI 解读参考了问题原文。未勾选时，它也会从手记中省略。"}),d.jsx("div",{className:"actions",children:d.jsxs("button",{className:"btn primary",onClick:()=>c(s,h),children:[d.jsx(Hc,{}),o?"更新这篇手记":"确认保存"]})})]})}function F9({entries:l,view:o,setView:c,open:s,write:u,notify:h,available:f}){const[y,g]=Q.useState(""),[m,k]=Q.useState(!1),[v,w]=Q.useState(""),[S,b]=Q.useState(!1),p=Q.useRef(null),E=l.find(T=>T.key===o);Q.useEffect(()=>{w(E?.note||""),b(!1)},[o]);const A=l.filter(T=>(!m||T.star)&&[T.title,T.question,T.a,T.b,T.note,T.topic,gn(T.created),T.extra?.question||"",T.extra?.card?Ha[T.extra.card.id].name:"",T.sign===void 0?"":Ha[T.sign].name,...T.details.map(q=>Ha[q.id].name)].some(q=>q.includes(y.trim())));async function M(T){if(T)try{const q=await m8(T,l);if(!q.length){h("没有可新增的手记");return}await u(q)&&h("已导入 "+q.length+" 篇手记")}catch(q){h(q instanceof SyntaxError?"文件不是有效的手记备份":q.message)}}return E?d.jsxs("div",{className:"journal-detail",children:[d.jsx(r7,{r:E,open:s}),d.jsxs("label",{className:"journal-note",children:["我的感悟",d.jsx("textarea",{rows:4,maxLength:3e3,value:v,placeholder:"写下回看时的想法",onChange:T=>w(T.target.value)})]}),d.jsxs("div",{className:"actions",children:[d.jsx("button",{className:"btn primary",disabled:v===E.note,onClick:async()=>{await u([{...E,note:v,updated:Date.now()}])&&h("感悟已保存")},children:"保存感悟"}),d.jsxs("button",{className:"textbutton",onClick:()=>u([{...E,star:!E.star}]),children:[d.jsx(Ic,{fill:E.star?"currentColor":"none"}),E.star?"已收藏":"收藏"]}),d.jsxs("button",{className:"textbutton",onClick:()=>p8({...E,note:v}),children:[d.jsx(Xc,{}),"导出文字"]}),d.jsxs("button",{className:"textbutton danger",onClick:()=>b(!S),children:[d.jsx(J1,{}),"删除"]})]}),S&&d.jsxs("div",{className:"actions warning",children:["删除后无法恢复。",d.jsx("button",{className:"btn",onClick:async()=>{await u([],E.key)&&(c(""),h("已删除手记"))},children:"确认删除"}),d.jsx("button",{className:"textbutton",onClick:()=>b(!1),children:"取消"})]})]}):d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"toolbar",children:[d.jsxs("label",{className:"search",children:[d.jsx(Es,{}),d.jsx("input",{type:"search",placeholder:"搜索手记、牌名、日期",value:y,onChange:T=>g(T.target.value)})]}),d.jsxs("button",{className:"textbutton",onClick:()=>k(!m),"aria-pressed":m,children:[d.jsx(Ic,{fill:m?"currentColor":"none"}),m?"只看收藏":"全部手记"," · ",A.length]}),d.jsxs("div",{className:"actions",children:[d.jsxs("button",{disabled:!f,className:"textbutton",onClick:()=>p.current?.click(),children:[d.jsx(F1,{}),"导入"]}),d.jsxs("button",{className:"textbutton",disabled:!l.length,onClick:()=>fu("月见手记-"+gn(Date.now())+".json",JSON.stringify({format:"moonseer-1",entries:l}),"application/json"),children:[d.jsx(Xc,{}),"备份"]}),d.jsx("input",{type:"file",hidden:!0,ref:p,accept:".json",onChange:T=>{M(T.target.files?.[0]),T.target.value=""}})]})]}),A.length?d.jsx("div",{className:"journal-list",children:A.map(T=>d.jsxs("button",{onClick:()=>c(T.key),children:[d.jsx("img",{src:Gt(T.details[0].id),className:T.details[0].rev?"upside":"",alt:""}),d.jsxs("div",{children:[d.jsxs("small",{children:[gn(T.created,!0),"　",T.topic]}),d.jsxs("h3",{children:[T.title," ",T.star?"✦":""]}),d.jsx("p",{children:T.note||T.question||T.summary})]}),d.jsx(h0,{})]},T.key))}):d.jsxs("div",{className:"empty",children:[d.jsx(Bc,{}),d.jsx("h2",{children:f?l.length?"没有符合条件的手记":"这里会收好你的每次回望":"无法读取手记"}),d.jsx("p",{children:f?l.length?"换个关键词，或查看全部手记。":"占卜结束后选择「保存手记」，就可以在这里回看。":"请允许浏览器使用本地存储。"})]})]})}function c7(l){return{clip:l,text:Bi[l].lines.map(o=>o.text).join("")}}function W9({voice:l,part:o,choose:c,back:s}){return d.jsxs("section",{className:"meeting rise",children:[d.jsxs("div",{className:"overline",children:["月见的声音　·　",o+1," / 4"]}),d.jsx("h1",{children:o===0?"初次相遇":Bi[o].name}),d.jsx("p",{className:"script-line","aria-live":"polite",children:l.status==="idle"?c7(o).text:l.caption||"✦"}),d.jsx(Ul,{voice:l,caption:"再听一遍"}),d.jsx("div",{className:"chapters",children:[-1,17,2,0].map((u,h)=>d.jsxs("button",{type:"button","aria-pressed":o===h,onClick:()=>{h===o?l.play():c(h)},children:[d.jsx("img",{src:Gt(u),alt:""}),d.jsx("span",{children:Bi[h].name})]},u))}),d.jsxs("button",{className:"textbutton",onClick:s,children:[d.jsx(qi,{}),"返回占卜室"]})]})}const Bl=document.querySelector('meta[name="moon-reader"]'),I9=Bl?.content&&Bl.dataset.token&&/^https?:$/.test(location.protocol),i6=l=>l.key+(l.extra?"-follow":"-original");function P9({s:l,answer:o,onAnswer:c}){const[s,u]=Q.useState(!1),[h,f]=Q.useState(!1),[y,g]=Q.useState(!1),[m,k]=Q.useState(!1),v=Q.useRef(null);if(Q.useEffect(()=>()=>{v.current?.abort(),v.current=null},[]),!I9||!Bl)return null;const w=l.extra,S=!!(l.question||l.a||l.b||w?.question);async function b(){if(v.current)return;const p=new AbortController;v.current=p;const E=window.setTimeout(()=>p.abort(),35e3);g(!0),k(!1);const A=S&&h,M=l.selected.map(q=>[q.pos,q.id,q.rev]),T={spread:l.spreadId,selected:l.selected.map(({pos:q,id:O,rev:_})=>({pos:q,id:O,rev:_})),topic:l.topic,question:A?l.question:"",options:A?[l.a,l.b]:[],sign:l.spreadId==="waite"?l.sign:void 0,follow:w?{target:w.target,question:A?w.question:"",id:w.card?.id,rev:w.card?.rev}:void 0};try{const q=await fetch("/api/readings",{method:"POST",body:JSON.stringify(T),headers:{"Content-Type":"application/json","X-Moon-Reader":Bl?.dataset.token||""},credentials:"omit",signal:p.signal,redirect:"error",cache:"no-store"});if(!q.ok)throw Error();const O=await q.json();if(typeof O.text!="string"||!O.text.trim()||O.text.length>1400||JSON.stringify(O.positions)!==JSON.stringify(M))throw Error();v.current===p&&c({text:O.text,scope:i6(l),private:A})}catch{v.current===p&&k(!0)}finally{clearTimeout(E),v.current===p&&(v.current=null,g(!1))}}return o?d.jsxs("div",{className:"insight",children:[d.jsx("h3",{children:"AI 补充解读"}),d.jsx("p",{children:o.text})]}):s?d.jsxs("section",{className:"insight",children:[d.jsx("h3",{children:"AI 补充解读"}),d.jsxs("p",{children:["确认后将本次主题、牌阵和已翻开的牌发送至 ",Bl.content,"。不会发送整副牌、手记或本机历史。"]}),S&&d.jsx(oe,{checked:h,onChange:f,disabled:y,children:"附上本次问题、选项和追问原文"}),d.jsxs("div",{className:"actions",children:[d.jsx("button",{className:"btn",disabled:y,onClick:b,children:y?"正在解读…":m?"重试":"确认发送"}),d.jsx("button",{className:"textbutton",onClick:()=>{v.current?.abort(),v.current=null,g(!1),u(!1),f(!1)},children:"取消"})]}),m&&d.jsx("p",{role:"status",children:"未收到有效的补充解读，原牌面和本地解读仍保留。"})]}):d.jsxs("button",{className:"textbutton",onClick:()=>u(!0),children:[d.jsx(Wc,{}),"请求 AI 补充解读"]})}const u7=ha("waveBack");function ah({home:l,voice:o,chat:c,readAloud:s}){const u=Q.useRef(null),h=Q.useRef(-1e4),f=Q.useRef(!1),y=Q.useRef(0),g=l?"和月见聊聊":"和月见对视",m=l?"轻点闲谈，来回滑动向她挥手":"轻点对视，来回滑动向她挥手";function k(){const b=performance.now();return!(C.hidden||C.still||C.quiet||document.hidden||C.voice||o.status!=="idle"||b-C.kittyTouch<1800||b-h.current<Ds*1e3||!l&&document.querySelector('.thinking,.ask-chat,.parlor[data-kind="safety"],.parlor[data-kind="listening"]'))}function v(b){if(k())if(h.current=C.lastInput=performance.now(),b)Qa("speak",void 0,2),Xe("wave"),l&&(s?o.play({text:u7},!0):o.mime(u7,!0));else{const p=y.current++%3;Qa(p===1?"listen":"idle"),Xe(p===0?"wink":p===1?"gaze":"smile")}}function w(b){u.current={id:b.pointerId,x:b.clientX,y:b.clientY,extreme:b.clientX,sign:0,count:0,start:performance.now()}}function S(b){if(!b.isPrimary||C.hidden||C.still||b.pointerType==="mouse"&&b.buttons>1)return;const p=u.current;if(!p||p.id!==b.pointerId){w(b);return}const E=b.currentTarget.clientWidth,A=b.clientX,M=performance.now()-p.start;if(b.buttons&&Math.hypot(A-p.x,b.clientY-p.y)>14&&(f.current=!0),M>1850||Math.abs(b.clientY-p.y)>Math.max(28,E*.37)){w(b);return}const T=A-p.extreme;if(T*p.sign>0){p.extreme=A;return}Math.abs(T)<Math.max(20,Math.min(55,E*.2))||(p.sign=Math.sign(T),p.extreme=A,++p.count===3&&(u.current=null,M>=125&&v(!0)))}return d.jsx("button",{type:"button",className:"portrait-hit "+(l?"say-hello":"eye-contact"),"aria-label":g,"aria-description":m+"。也可按 Shift 和回车键挥手。","aria-keyshortcuts":"Shift+Enter",onPointerDown:b=>{!b.isPrimary||b.button!==0||(f.current=!1,C.still||(w(b),b.currentTarget.setPointerCapture(b.pointerId)))},onPointerEnter:b=>{b.isPrimary&&!b.buttons&&w(b)},onPointerMove:S,onPointerLeave:b=>{b.currentTarget.hasPointerCapture(b.pointerId)||(u.current=null)},onPointerUp:()=>{u.current=null},onPointerCancel:()=>{u.current=null,f.current=!1},onKeyDown:b=>{b.shiftKey&&b.key==="Enter"&&(b.preventDefault(),b.repeat||v(!0))},onClick:b=>{b.detail&&f.current||C.hidden||(l?c():v(!1))},children:d.jsx("span",{"aria-hidden":"true",children:m})})}function th(l){return new Z.ShaderMaterial({uniforms:{fur:{value:l}},vertexShader:`
    varying vec3 normalV;
    varying vec2 st;
    varying float height;
    void main(){
      st=uv;
      normalV=normalMatrix*normal;
      height=(modelMatrix*vec4(position,1.)).y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform sampler2D fur;
    varying vec3 normalV;
    varying vec2 st;
    varying float height;
    float hash(vec2 p){
      return fract(sin(dot(p,vec2(93.43,31.65)))*43165.25);
    }
    void main(){
      vec3 n=normalize(normalV);
      vec2 strand=vec2(st.y*47.,(st.x+.019*sin(15.*st.y+st.x*31.))*315.);
      float grain=(hash(floor(strand))-.5)*.27;
      vec2 uv=abs(fract(st.yx*vec2(2.35,4.))-.5)*2.;
      vec3 hairs=texture2D(fur,vec2(705.+uv.x*198.,1024.-623.-uv.y*132.)/vec2(1536.,1024.)).rgb;
      float gloss=clamp(8.*sqrt(hairs.g),.35,1.6)+grain;
      float rim=pow(1.-clamp(n.z,0.,1.),1.68);
      float warm=max(0.,dot(n,normalize(vec3(-1.,.54,-.18))));
      float blue=max(0.,dot(n,normalize(vec3(.88,.85,-.18))));
      float sheen=pow(max(0.,dot(n,normalize(vec3(-.34,.75,.56)))),8.);
      float bounce=pow(max(0.,dot(n,normalize(vec3(.62,.38,.71)))),11.);
      vec3 c=vec3(.057,.052,.069)+vec3(.045,.047,.06)*(.46+.54*n.y);
      c+=vec3(.085,.063,.05)*warm+vec3(.036,.056,.071)*blue;
      c+=vec3(.17,.158,.19)*sheen+vec3(.105,.106,.142)*bounce;
      c+=pow(warm,2.)*(.09+1.12*rim)*vec3(1.,.73,.38);
      c+=pow(blue,2.)*(.06+.94*rim)*vec3(.07,.69,.77);
      c*=.55+.49*gloss;
      c*=mix(.47,1.,smoothstep(0.,106.,height));
      gl_FragColor=vec4(pow(c,vec3(2.2)),1.);
      #include <colorspace_fragment>
    }`})}function eh(l,o,c,s,u=20){const f=(s-1)*4,y=u+1,g=new Z.BufferGeometry,m=(f+1)*y,k=new Z.BufferAttribute(new Float32Array(m*3),3).setUsage(Z.DynamicDrawUsage),v=new Z.BufferAttribute(new Float32Array(m*2),2),w=[],S=[],b=[];for(let _=0;_<y;_++){const H=_*Xa*2/u;S[_]=Ta(H),b[_]=ca(H)}for(let _=0;_<=f;_++)for(let H=0;H<y;H++){const U=_*y+H;v.setXY(U,H/u,_/f),_<f&&H<u&&w.push(U,U+1,U+y,U+1,U+y+1,U+y)}g.setIndex(w),g.setAttribute("position",k),g.setAttribute("uv",v);const p=new Z.Mesh(g,c);p.frustumCulled=!1,p.name=o,l.add(p);const E=Array.from({length:f+1},()=>new Float32Array(5)),A=oa(),M=oa(),T=oa(),q=oa(),O=oa();return _=>{for(let U=0;U<=f;U++){const Y=Math.floor(U/4),I=U/4-Y,J=_[Ua(0,Y-1)],G=_[Y],F=_[_a(s-1,Y+1)],K=_[_a(s-1,Y+2)];for(let L=0;L<5;L++)E[U][L]=G[L]+.5*I*(F[L]-J[L]+I*(2*J[L]-5*G[L]+4*F[L]-K[L]+I*(3*(G[L]-F[L])+K[L]-J[L])))}for(let U=0;U<=f;U++){const Y=E[U],I=E[Ua(0,U-1)],J=E[_a(f,U+1)];A.set(J[0]-I[0],J[1]-I[1],J[2]-I[2]).normalize(),M.set(-A.y,A.x,0).normalize(),M.lengthSq()||M.set(1,0,0),T.crossVectors(A,M);for(let G=0;G<y;G++){const F=Ua(0,Y[3])*S[G],K=Ua(0,Y[4])*b[G];k.setXYZ(U*y+G,Y[0]+F*M.x+K*T.x,Y[1]+F*M.y+K*T.y,Y[2]+K*T.z)}}k.needsUpdate=!0,g.computeVertexNormals();const H=g.getAttribute("normal");for(let U=0;U<m;U+=y)q.fromBufferAttribute(H,U).add(O.fromBufferAttribute(H,U+u)).normalize(),H.setXYZ(U,q.x,q.y,q.z),H.setXYZ(U+u,q.x,q.y,q.z)}}function f7(l,o,c){const s=Li();return s.rotation.x=-Xa*.5,s.scale.set(o,c,1),l.add(s),s}function nh(l,o){const c=new Z.Group;l.add(c);const s=new Z.SphereGeometry(1,16,12),u=new Z.MeshStandardMaterial({color:3548972,roughness:.68});function h(g,m,k,v,w,S,b){const p=new Z.Mesh(s,g);return p.scale.set(w,S,b),p.position.set(m,k,v),c.add(p),p}h(o,7,2,0,51,35,44),h(u,2,-29,0,29,6,30);const f=Array.from({length:4},(g,m)=>{const k=m===0||m===3?-27:-43,v=h(o,k,-7,0,29,27,15),w=h(u,k,-29,0,14,6,11);return{toe:v,bean:w,x:k}}),y=f7(l,142,96);return({paw:g,twist:m,curl:k,spread:v})=>{const{x:w,y:S,z:b}=g;c.position.copy(g),c.rotation.set(0,m,k,"YXZ");for(let p=0;p<4;p++){const{toe:E,bean:A,x:M}=f[p];E.position.z=A.position.z=(p-1.5)*(21+5*v),E.position.x=A.position.x=M-6*v}y.position.set(w-7,1,b),y.material.opacity=.96-.83*ga((S-35)/130)}}const o6=l=>Array.from({length:l},()=>oa());function lh(){return{head:oa(),rotation:new Z.Quaternion,chest:oa(),hip:oa(),spine:o6(30),tail:o6(23),legs:[1,-1,1,-1].map((l,o)=>({fore:o<2,side:l,blade:oa(),root:oa(),joint:oa(),ankle:oa(),paw:oa(),toes:o6(4),twist:0,curl:0,spread:0,load:1}))}}function ih(l){const{root:o,ankle:c,fore:s,side:u}=l,h=s?239:270,f=s?231:280,y=c.clone().sub(o),g=y.length(),m=ga(g,Math.abs(h-f)+.1,h+f-.1);y.normalize(),g>m&&(o.addScaledVector(y,g-m),l.blade.addScaledVector(y,g-m));const k=(h*h-f*f+m*m)/(2*m),v=Math.sqrt(Ua(0,h*h-k*k)),w=l.joint.copy(o).addScaledVector(y,k),S=oa(-y.y,y.x,0).normalize().multiplyScalar(s?1:-1),b=y.clone().cross(S).normalize();b.z*u<0&&b.negate();const p=s?57:76,E=M=>w.y+v*(S.y*Ta(M)+b.y*ca(M));let A=.076;if(E(A)<p){let M=Xa*.58;for(let T=0;T<10;T++){const q=(A+M)/2;E(q)<p?A=q:M=q}A=M}w.addScaledVector(S,v*Ta(A)).addScaledVector(b,v*ca(A))}function oh(l,o,c){const{side:s,fore:u,blade:h,root:f,paw:y,ankle:g}=l,{stride:m,stand:k,hips:v,press:w,bow:S,knead:b,bat:p}=c,E=s>0,A=n9(c.walk,u,s),M=Ma(u?-365:314,A.x,m),T=Ma(s*(u?99:106),A.z,m),q=A.lift*m,O=E?c.frontReach:c.farReach,_=E?c.stepIn:c.farStepIn,H=Ua(0,w*s),U=Ua(0,-w*s),Y=u&&c.stretchTime>=0?E?ba(c.stretchTime,4.83,5.6):ba(c.stretchTime,4.1,4.79):u?k:v,I=u?E?-741-180*O-38*p+123*c.reach:-561-280*O:E?208:237,J=Ma(I,M,Y)+(u?48*H-29*U-45*b:0),G=u?E?184+89*c.reach:-105:s*145,F=Ma(G,T,Y)+s*(u?15*O:0),K=q*(u?83:65)+(u?(E?158*c.lift:0)+77*H+65*_:0);l.curl=A.flex*.71*m+(u?(E?c.lift*.34:0)+.29*H+.28*_:0),l.twist=(u?(1-Y)*(E?.29:-.07):0)+m*A.twist,l.spread=O+U,l.load=ba(K,53,0),y.set(J,K+35,F);for(let L=0;L<4;L++){const $=(L===0||L===3?51:65)+5*l.spread,N=(L-1.5)*(21+5*l.spread);l.toes[L].set(-$*Ta(l.curl),-7-$*ca(l.curl),N).applyAxisAngle(oa(0,1,0),l.twist).add(y)}if(u){const L=ga((M+317)/237,-1,1)*m;f.copy(o.chest),f.x+=-101+22*k+20*S-24*p+73*L-41*O,f.y+=72-114*k+13*S+29*H-10*L+17*q+23*_,f.z+=s*(95+10*(1-k));const $=.46-.33*L+.43*(1-k)+.53*S+.09*c.arch-.18*_;h.copy(f).add(oa(195*ca($),195*Ta($),s*10));const N=Ma(.31,1.24,Y)-.6*q-.16*O;g.copy(y).add(oa(99*Ta(N)*Ta(l.twist),99*ca(N),-99*Ta(N)*ca(l.twist)))}else{f.copy(o.hip).add(oa(0,-4,s*88)),h.copy(f).add(oa(-117,91,-s*27));const L=Ma(.218,1.11,v)+.27*q;g.copy(y).add(oa(187*Ta(L),187*ca(L),s*2))}ih(l)}const sh=new Z.Euler,se=40,W0=new Float64Array(se+1),I0=new Float64Array(se+1);function rh(l,o){const{spine:c,chest:s,hip:u}=l,{stretchTime:h,bow:f,stand:y,stride:g,arch:m,sink:k}=o,v=ba(h,.15,1.35)*ba(h,7.8,6.8);let w=0;for(let M=0;M<=se;M++){const T=M/se,q=.92*T,O=qa(h-q,4.02,5.19,5.32,6.83),_=qa(h-q*.53,.93,2.23,3.28,4.47),H=ca(Xa*T),U=Ma(T,ba(T,.115,1.085),_);W0[M]=Ma(s.y,u.y,U)+127+H*((y-1)*19+168*O-13*k+10*g*Ta(o.beat-2*T))}const S=657+53*f;let b=310,p=S;for(let M=0;M<10;M++){const T=(b+p)*.5/se;w=0;for(let q=1;q<=se;q++){const O=W0[q]-W0[q-1];w+=Math.sqrt(T*T+O*O)}w>S?p=T*se:b=T*se}u.x=Ma(u.x,s.x+(b+p)*.5,v);const E=(u.x-s.x)/se;for(let M=1;M<=se;M++)I0[M]=I0[M-1]+Math.hypot(E,W0[M]-W0[M-1]);let A=1;for(let M=7;M<30;M++){const T=M<20?Ma(-.12,.48,(M-7)/12):M<27?Ma(.55,.97,(M-20)/6):1+.05*(M-27),q=ga(T)*I0[se];for(;A<se&&I0[A]<q;)A++;const O=(q-I0[A-1])/(I0[A]-I0[A-1]),_=T<0||T>1?T:(A-1+O)/se,H=Ma(W0[A-1],W0[A],O)+_a(T,0)*236*m;c[M].set(Ma(s.x,u.x,_),H-16*ba(T,.91,1.1),Ma(s.z,u.z,ga(_))+ca(Xa*ga(_))*(16*ca(o.beat-3*_)*g+13*m))}}function ch(l,o,c){const{chest:s,hip:u,head:h,rotation:f,spine:y,tail:g}=l,{stand:m,hips:k,bow:v,asleep:w,bat:S,pet:b,knead:p,press:E,footfall:A,stride:M,tailUp:T}=o,{arch:q,chin:O,sink:_,stretchTime:H}=o,U=ca(c*1.74)*5.1,Y=qa(H,.34,1.57,1.58,3.38),I=qa(H,5.91,6.84,6.89,7.8);s.set(-327-65*Y-88*O+47*q-29*S+20*o.gather-32*p,211+337*m-19*v-18*_+20*o.gather-14*w+28*q+U+10*A+12*E,18*ca(o.beat+1.6)*M-19*E+17*(o.stepIn-o.farStepIn)),u.set(330,226+329*k+12*o.gather-10*A+U*.48+17*_+16*q,20*ca(o.beat-.7)*M),rh(l,o),h.set(-433-201*m-205*v-55*Y-86*O+92*q-78*w-52*S-43*o.curious-21*p+20*o.gather,585+162*m-302*v-49*_+59*O-182*q+25*I-324*w+33*o.gather+10*A+U+12*o.alert-30*S+16*b-64*p-12*Math.abs(E)-23*o.curious,53+54*w+17*b+s.z-50*m+11*M*ca(o.beat-.3)),f.setFromEuler(sh.set(.015+o.pitch+.18*v+.35*q-.29*O-.15*I+.16*w+.13*p+.07*m+.034*A,Ma(-.22,-Xa/2+.63*Ta(o.yaw),m)+o.glance-.79*v-.25*w-.18*S-.2*q,o.tilt+.11*v+.27*w+.062*E-.04*ca(o.beat+1.6)*M,"YXZ"));const J=oa(0,-19,-67).applyQuaternion(f).add(h);for(let F=0;F<7;F++){const K=F/7,L=y[F].copy(J).lerp(y[7],K);L.x+=(-46+32*m)*ca(Xa*K),L.y+=(-24+43*v+27*m+48*q)*ca(Xa*K)}for(const F of l.legs)oh(F,l,o);g[0].copy(y[29]);const G=[-.56,-.14,.27,.77,1.25,1.66,2.11,2.63,3.21,3.88,4.61];for(let F=1;F<g.length;F++){const K=F/22,L=.83+.99*K+.16*ca(c*1.4-K*3)+2.22*K**5,$=ga((F-1.5)*.5,0,10),N=Math.floor($),D=Ma(G[N],G[_a(10,N+1)],$-N),P=qa(o.stretchTime-.71*K,4.27,5.41,5.57,6.96),ia=Ma(D,L,T)+o.wag*K+.108*ca(2.23*c-3.6*K)*K+.21*v*K-.58*w-.74*P*(1-.65*K),j=(.23*ca(1.61*c-2*K)+M*.19*Ta(o.beat-2*K))*K,R=F>20?16:F<=12?34:27;g[F].copy(g[F-1]).addScaledVector(oa(Ta(ia)*Ta(j),ca(ia)*Ta(j),ca(j)),R)}return l}function uh({blade:l,root:o,joint:c,ankle:s,paw:u,fore:h}){const f=(v,w,S)=>{const b=v.distanceTo(w),p=w.distanceTo(S);return ga((v.distanceToSquared(S)-(b-p)**2)/Math.max(1,4*b*p))},y=f(o,c,s),g=f(l,o,c),m=f(c,s,u),k=ba(u.y,128,36);return{flex:ga((1-y)*.94+.1*(1-k)),extend:ga(y*.77+k*.23),sling:ga((h?1-g:g)*.72+.28*k),calf:ga(m*.73+.27*k)}}new Z.Color(15980982),oa(0,0,1);function fh(l,o,c=18){const f=Math.ceil(1720/c),y=Math.ceil(1040/c),g=Math.ceil(1020/c),m=f*y,k=m*g,v=new Float32Array(k),w=new Int32Array(k),S=[0,1,f,f+1,m,m+1,m+f,m+f+1],b=[];for(let F=0;F<8;F++)for(const K of[1,2,4])F&K||b.push(F,F|K);const p=[1,f,m,1,f],E=new Float32Array(8),A=Math.ceil(68e5/(c*c)),M=new Float32Array(3*A),T=new Float32Array(3*A),q=new Float32Array(2*A),O=new Uint32Array(9*A),_=new Z.BufferGeometry,H=new Z.Mesh(_,o);H.frustumCulled=!1,H.name="coat",l.add(H),_.setAttribute("position",new Z.BufferAttribute(M,3).setUsage(Z.DynamicDrawUsage)),_.setAttribute("normal",new Z.BufferAttribute(T,3).setUsage(Z.DynamicDrawUsage)),_.setAttribute("uv",new Z.BufferAttribute(q,2).setUsage(Z.DynamicDrawUsage)),_.setIndex(new Z.BufferAttribute(O,1).setUsage(Z.DynamicDrawUsage));function U(F,K,L,$,N,D=1){const P=K.x-F.x,ia=K.y-F.y,j=(K.z-F.z)/D,R=$-L,V=1/Ua(.001,P*P+ia*ia+j*j),ea=N+c*1.6,da=Ua(1,Math.floor((_a(F.x-L,K.x-$)-ea- -1050)/c)),ya=_a(f-2,Math.ceil((Ua(F.x+L,K.x+$)+ea- -1050)/c)),ma=Ua(1,Math.floor((_a(F.y-L,K.y-$)-ea- -95)/c)),ka=_a(y-2,Math.ceil((Ua(F.y+L,K.y+$)+ea- -95)/c)),wa=Ua(1,Math.floor((_a(F.z-L*D,K.z-$*D)-ea- -510)/c)),Aa=_a(g-2,Math.ceil((Ua(F.z+L*D,K.z+$*D)+ea- -510)/c));for(let za=wa;za<=Aa;za++){const $a=(-510+za*c-F.z)/D;for(let va=ma;va<=ka;va++){const na=-95+va*c-F.y;let xa=za*m+va*f+da,ja=-1050+da*c-F.x;const Ca=na*ia+$a*j;for(let pa=da;pa<=ya;pa++,xa++,ja+=c){const Oa=Ua(0,_a(1,(ja*P+Ca)*V)),Ja=ja-Oa*P,at=na-Oa*ia,dt=$a-Oa*j,ht=Math.sqrt(Ja*Ja+at*at+dt*dt)-(L+R*Oa),Fa=v[xa],Et=Ua(0,N-Math.abs(ht-Fa));v[xa]=_a(ht,Fa)-Et*Et/(4*N)}}}}function Y(){let F=0,K=0;for(let L=0;L<g-1;L++)for(let $=0;$<y-1;$++){let N=L*m+$*f;for(let D=0;D<f-1;D++,N++){if(v[N]>c*3)continue;let P=0;for(let va=0;va<8;va++){const na=v[N+S[va]];E[va]=na,na<0&&(P|=1<<va)}if(!P||P===255)continue;let ia=0,j=0,R=0,V=0;for(let va=0;va<24;va+=2){const na=b[va],xa=b[va+1];if((P>>na^P>>xa)&1){const ja=E[na]/(E[na]-E[xa]),Ca=xa-na;ia+=Ca===1?ja:na&1,j+=Ca===2?ja:na>>1&1,R+=Ca===4?ja:na>>2,V++}}const ea=3*F;M[ea]=-1050+c*(D+ia/V),M[ea+1]=Ua(1,-95+c*($+j/V)),M[ea+2]=-510+c*(L+R/V),q[2*F]=(M[ea+1]+M[ea+2]*.38)/1120,q[2*F+1]=M[ea]/1220;const da=E[7]-E[0],ya=E[6]-E[1],ma=E[5]-E[2],ka=E[4]-E[3],wa=da-ya+ma-ka,Aa=da+ya-ma-ka,za=da+ya+ma+ka,$a=1/Math.max(.001,Math.hypot(wa,Aa,za));T[ea]=wa*$a,T[ea+1]=Aa*$a,T[ea+2]=za*$a,w[N]=F;for(let va=0;va<3;va++){if(!((P^P>>(1<<va))&1))continue;const na=p[va+1],xa=p[va+2],ja=w[N-na],Ca=w[N-na-xa],pa=w[N-xa];O[K++]=F,O[K++]=P&1?ja:pa,O[K++]=Ca,O[K++]=F,O[K++]=Ca,O[K++]=P&1?pa:ja}F++}}if(F>A||K>O.length)throw Error("Coat mesh exceeded its allocated workspace");_.setDrawRange(0,K);for(const L of["position","normal","uv"]){const $=_.getAttribute(L);$.clearUpdateRanges(),$.addUpdateRange(0,F*$.itemSize),$.needsUpdate=!0}_.index.clearUpdateRanges(),_.index.addUpdateRange(0,K),_.index.needsUpdate=!0}const I=(F,K,L,$=0,N=0,D=0)=>F.clone().lerp(K,L).add(oa($,N,D));function J(F,K){v.fill(1e4);const{chest:L,hip:$,head:N,spine:D}=F,P=ga(($.y-225)/330),ia=Math.sin(K*1.74),j=I(L,D[12],.05,-11,-6),R=I(D[15],D[16],.5,0,-135),V=I(D[21],D[22],.5,0,-91-27*P);U(j,R,169+3*ia,161+4*ia,39,.84),U(R,V,154,124,56,.87),U(V,$,120,150,64,.88),U($,I($,D[29],.68,38,-47),151,115,36,.9);const ea=I(N,D[0],.45);U(j,I(L,ea,.42),148,122,55,.91),U(I(L,ea,.31),ea,119,98,36,.96),U(D[1],D[6],77,87,39,.92);for(const da of[-1,1])for(let ya=7;ya<27;ya+=2){const ma=D[ya].clone().add(oa(0,-35,41*da)),ka=D[ya+2].clone().add(oa(0,-35,41*da));U(ma,ka,56,56,36,1.06)}for(const da of F.legs){const{side:ya,fore:ma,blade:ka,root:wa,joint:Aa,ankle:za,paw:$a}=da,va=uh(da);if(ma){const na=I(wa,ka,.85,15,0,-13*ya);U(wa,na,69,43+va.sling*7,43,.76),U(I(wa,ka,.2),I(wa,ka,.76,-22,0,9*ya),58,42,21,.8),U(I(wa,ka,.16,32),I(wa,Aa,.7,35),71+8*va.extend,57,37,.91),U(wa,Aa,69+6*va.flex,48,24,.92),U(Aa,za,48+va.calf*4,32,19,.93),U(I(Aa,za,.16,-9),I(Aa,za,.54,-6),44,38,16)}else{const na=I(wa,ka,0,64,9,8*ya);U(I(ka,wa,.17),na,71,113+va.sling*7,55,.89),U(wa,Aa,113+va.flex*8,68,36,.83),U(I(wa,Aa,.26,-29),I(wa,Aa,.73,-13),86+va.extend*7,79,30,.89),U(na,I(Aa,za,.25,21),100,66,37,.86),U(Aa,za,65,34,21,.92),U(I(Aa,za,.18,27,15*P),I(Aa,za,.56,15),67+6*va.calf,50,24,.85)}U(za,$a,ma?33:31,35,16)}Y()}function G(F){const K=(F.x- -1050)/c,L=(F.y- -95)/c,$=(F.z- -510)/c,N=Math.floor(K),D=Math.floor(L),P=Math.floor($);if(N<0||N>=f-1||D<0||D>=y-1||P<0||P>=g-1)return 1e4;const ia=P*m+D*f+N,j=R=>Ma(v[R],v[R+1],K-N);return Ma(Ma(j(ia),j(ia+f),L-D),Ma(j(ia+m),j(ia+m+f),L-D),$-P)}return{update:J,distance:G}}function d7(l,o,c){const s=new Z.BufferGeometry,u=[],h=[],f=[],y=[],g=(l.length-1)*4,m=l[0].map((v,w)=>new Z.SplineCurve(l.map((S,b)=>new Z.Vector2(b,S[w]))));for(let v=0;v<=g;v++){const w=m.map(S=>S.getPoint(v/g).y);for(let S=0;S<=o;S++){const b=Xa*(2*S/o-1),[p,E,A,M,T,q]=c(w,ca(b),Ta(b));if(u.push(p,E,A),h.push(S/o,v/g),f.push(M,T,q),S===o||v===g)continue;const O=v*(o+1)+S,_=O+o+1;y.push(O,_,O+1,O+1,_,_+1)}}s.setAttribute("position",new Z.Float32BufferAttribute(u,3)),s.setAttribute("uv",new Z.Float32BufferAttribute(h,2)),s.setAttribute("portrait",new Z.Float32BufferAttribute(f,3)),s.setIndex(y),s.computeVertexNormals();const k=s.attributes.normal;for(let v=0;v<=g;v++){const w=v*(o+1),S=w+o,b=oa().fromBufferAttribute(k,w).add(oa().fromBufferAttribute(k,S)).normalize();for(const p of[w,S])k.setXYZ(p,b.x,b.y,b.z)}return s}function dh(){return d7([[139,0,-6,-6,-6,389,401,410],[142,41,-54,-7,37,354,397,455],[151,77,-87,-8,69,331,395,485],[172,110,-121,-10,103,302,393,511],[205,132,-139,-10,131,279,391,535],[232,140,-146,-6,143,268,389,549],[255,139,-146,1,146,272,387,548],[269,136,-141,5,145,275,386,544],[293,131,-128,13,148,284,382,535],[316,118,-111,26,156,297,377,520],[338,100,-83,40,171,316,371,495],[354,88,-57,52,179,322,368,475],[372,79,-20,69,184,326,368,457],[390,65,23,93,184,337,371,439],[405,48,60,113,172,348,373,421],[418,28,98,128,157,358,378,408],[425,0,138,138,138,378,381,384]],64,([l,o,c,s,u,h,f,y],g,m)=>{const k=g*o,v=275-l,w=Math.abs(k),S=k<0?h:y,b=Math.abs(S-f),p=Math.min(.53,b*.51/Math.max(.1,o)),E=f+k+(b-o)*Math.sign(k)*Math.max(0,Math.abs(g)-p)/(1-p),A=(U,Y,I,J)=>Math.exp(-(((w-U)/I)**2+((v-Y)/J)**2)),M=13*A(65,41,45,20)-13*A(66,9,41,24)+11*A(66,9,24,15),T=23*A(0,-54,29,60)+12*A(0,-80,22,15)+21*A(32,-91,28,24)+12*A(78,-34,45,26)-7*A(0,-119,55,7),q=m>0?Ma(s,u+M+T,m):Ma(s,c,-m),O=ba(l,273,340),_=(k<0?.15:.05)+O*.26,H=ba(m,.18+_,.67+_*.77)*ba(l,139,161)*ba(l,426,409);return[k,v,q,E,l,H]})}function h7(l){const o=new Z.Group;o.position.set(108*l,96,-21);const c=d7([[17,190,0,-58,0,0,232,232,602,602],[23,185,16,-55,7,2,220,257,588,614],[40,178,34,-48,14,7,216,282,564,617],[77,159,50,-29,26,18,221,319,526,611],[120,133,64,-10,40,29,233,361,485,598],[155,115,72,6,53,35,243,381,455,589],[185,102,63,14,62,28,249,378,448,585],[211,89,46,10,51,17,260,361,464,573],[234,77,29,-4,38,9,270,341,485,558],[251,70,0,-4,0,0,294,294,523,523]],36,([s,u,h,f,y,g,m,k,v,w],S,b)=>{const p=l<0?Ma(m,k,(S+1)*.5):Ma(v,w,(S+1)*.5),E=f+y*b-g*Math.max(0,b)**4+l*S*h*.21;return[l*u+h*S-o.position.x,275-s-o.position.y,E-o.position.z,p,s,ba(b,.04,.48)*ba(s,230,164)]});return{root:o,plate:c}}function hh(l){return new Z.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{atlas:{value:l},blink:{value:0},look:{value:0}},vertexShader:`
   attribute vec3 portrait;
   varying vec3 sampleAt,faceNormal;
   void main(){
    sampleAt=portrait;
    faceNormal=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D atlas;
   uniform float blink,look;
   varying vec3 sampleAt,faceNormal;
   vec4 paint(vec2 pt){return texture2D(atlas,vec2(pt.x/1536.,1.-pt.y/1024.));}
   void main(){
    if(sampleAt.z<.001)discard;
    vec2 p=sampleAt.xy;
    vec4 coat=paint(p);
    float side=step(389.,p.x);
    vec2 local=p-mix(vec2(321.,266.),vec2(451.,267.),side);
    float theta=mix(.602,-.515,side);
    vec2 eye=mat2(cos(theta),-sin(theta),sin(theta),cos(theta))*local;
    float width=mix(31.,35.,side);
    float r=length(eye/vec2(width,19.));
    if(r<1.23){
      // Keep both canthi fixed while the pupil follows the viewer.
      float iris=1.-smoothstep(.51,.91,r);
      vec3 moved=paint(p-vec2(look*4.*iris,0.)).rgb;
      float green=smoothstep(.01,.12,moved.g-moved.r);
      coat.rgb=moved*(1.+.27*green);
      float arch=clamp(1.-pow(abs(eye.x)/width,2.),0.,1.);
      float line=eye.y-6.*arch*blink;
      float lid=smoothstep(-1.3,1.3,abs(line)-22.+24.*blink);
      vec3 hair=paint(p+vec2(8.,-41.)).rgb*.64;
      vec3 fold=mix(vec3(.0007),hair,smoothstep(1.4,4.8,abs(line)));
      fold+=vec3(.032,.024,.018)*exp(-abs(line-3.)*.86);
      coat.rgb=mix(coat.rgb,fold,lid*(1.-smoothstep(.92,1.22,r)));
    }
    vec3 n=normalize(faceNormal);
    coat.rgb*=.8+.23*max(n.z,0.);
    gl_FragColor=vec4(coat.rgb,coat.a*sampleAt.z);
    #include <colorspace_fragment>
   }`})}function mh(){const l=[],o=[],c=[];for(const h of[-1,1])for(let f=0;f<6;f++){const y=5.4*f,g=195-7*f+8*ca(f*3+h),m=5*ca(7*f+h),k=new Z.CatmullRomCurve3([oa(h*(28+2*f),-76-y,186),oa(h*63,-72-y*1.13,204-2*f),oa(h*117,-68-y*1.82,225-4*f),oa(h*g,-72-y*3.45+m,230-7*f)]);for(let v=0;v<=14;v++){const w=v/14,S=k.getPoint(w),b=l.length/3;for(const p of[-1,1])l.push(S.x,S.y+p*(1.12-1.07*w),S.z),o.push(.89,.76,.51,.54*ba(w,0,.23)*(1-w*w));v<14&&c.push(b,b+2,b+1,b+1,b+2,b+3)}}const s=new Z.BufferGeometry;s.setAttribute("position",new Z.Float32BufferAttribute(l,3)),s.setAttribute("color",new Z.Float32BufferAttribute(o,4)),s.setIndex(c);const u=new Z.Mesh(s,new Z.MeshBasicMaterial({vertexColors:!0,transparent:!0,side:Z.DoubleSide,depthWrite:!1}));return u.renderOrder=2,u}function ph(l,o){const c=new Z.Group,s=hh(l);function u(m,k){m.add(new Z.Mesh(k,o),new Z.Mesh(k,s))}u(c,dh());const h=h7(-1),f=h7(1),y=mh();for(const m of[h,f])c.add(m.root),u(m.root,m.plate);c.add(y);function g(m,k){s.uniforms.blink.value=ga(k.blink),s.uniforms.look.value=ga(k.look,-1,1);const v=ga(k.ear);h.root.rotation.set(-.13*v,-.21*v,.19*v+.018*ca(2.68*m)),f.root.rotation.set(-.17*v,.34*v,-.24*v+.021*Ta(2.2*m)),y.rotation.x=.021*ca(m*2.7)+.04*k.blink}return{root:c,animate:g}}function yh(){const l=new Z.OrthographicCamera(-1024,1024,1312,-288,1,6500);return l.position.set(0,725,3550),l.lookAt(0,0,0),l}function vh(l,o){const c=new Z.Group,s=new Z.Group;l.add(c),c.add(s);const u=new Z.MeshStandardMaterial({color:16174722,emissive:5715473,metalness:.39,roughness:.25}),h=56,f=new Z.InstancedMesh(new Z.TorusGeometry(1,.28,6,14),u,h);f.frustumCulled=!1;const y=Array.from({length:h},()=>oa()),g=new Z.Object3D,m=oa(),k=oa(),v=oa(1,0,0);c.add(f);const w=new Z.Shape;w.moveTo(12,0),w.bezierCurveTo(-26,-7,-23,-48,16,-43),w.bezierCurveTo(5,-62,-34,-56,-33,-26),w.bezierCurveTo(-32,-3,-10,9,12,0);const S=new Z.Mesh(new Z.ExtrudeGeometry(w,{depth:4,bevelSize:1.8,bevelThickness:1.9,bevelSegments:3}),u),b=new Z.Mesh(new Z.TorusGeometry(10,2,8,22),u);b.position.set(2,-24,4),b.scale.y=1.33;const p=new Z.Mesh(new Z.SphereGeometry(1,20,16),new Z.MeshPhysicalMaterial({color:1414233,clearcoat:1,roughness:.17}));p.position.copy(b.position),p.scale.set(9,12,7);const E=new Z.Mesh(new Z.TorusGeometry(5,2,6,16),u);E.position.y=3,s.add(S,b,p,E),s.position.set(0,-3,125);const A=oa(0,1,0),M=oa();return(T,q,O,_)=>{c.position.copy(T).lerp(q,.59),M.copy(q).sub(T).normalize(),c.quaternion.setFromUnitVectors(A,M),c.rotateY(-.29-1.01*O.stand),c.rotateX(.18-.12*O.bow);for(let H=0;H<h;H++){const U=2*Xa*H/h;k.set(ca(U),0,Ta(U)).applyQuaternion(c.quaternion);let Y=50,I=218;for(let J=0;J<8;J++){const G=(Y+I)*.5;o(m.copy(c.position).addScaledVector(k,G))<3.2?Y=G:I=G}y[H].set(I*ca(U),0,I*Ta(U))}for(let H=0;H<h;H++){const U=y[H],Y=y[(H+1)%h];g.position.copy(U).lerp(Y,.5),g.quaternion.setFromUnitVectors(v,k.copy(Y).sub(U).normalize()),g.rotateX(H%2?.9:-.25),g.scale.set(.6*U.distanceTo(Y),4.8,5.4),g.updateMatrix(),f.setMatrixAt(H,g.matrix)}f.instanceMatrix.needsUpdate=!0,s.position.copy(y[0]),s.position.y-=4,s.rotation.z=.045*ca(2*_)+.19*O.stride*ca(O.beat-.6)+.12*O.bow,s.rotation.x=-.3;for(let H=0;H<11&&(m.set(-4,-35,0).applyQuaternion(s.quaternion).add(s.position),m.applyQuaternion(c.quaternion).add(c.position),!(o(m)>7));H++)s.rotation.x-=.087}}function xh(l,o,c=18){const s=new Z.Group,u=new Z.Group;s.name="墨影",l.add(s),s.add(u),hu(l);const h=th(o),f=lh(),y=fh(u,h,c),g=ph(o,h);g.root.name="head",u.add(g.root);const m=vh(u,y.distance),k=f.legs.map(()=>nh(u,h)),v=eh(u,"tail",h,f.tail.length,20),w=f7(s,750,331);function S(b,p){if(ch(f,p,b),s.rotation.y=p.yaw,w.position.set(-25,0,0),w.material.opacity=.93-.49*p.hips,!!u.visible){y.update(f,b),g.root.position.copy(f.head),g.root.quaternion.copy(f.rotation),g.animate(b,p),m(f.chest,f.head,p,b);for(let E=0;E<4;E++)k[E](f.legs[E]);v(f.tail.map((E,A)=>{const M=A===0||A===22?0:43-22*(A/22)**1.6;return[E.x,E.y,E.z,M,M]}))}}return{body:s,outside:u,rig:f,animate:S}}const io=new WeakMap;function gh(l,o){const c=l.querySelector(".kitty-hit");let s=-1,u=0,h=0,f=0,y=0,g=!1,m=-1e4;const k={stamp:-1e4,start:-1e4,x:0,y:0,speed:0,amount:0,tilt:0};io.set(l,k);const v=()=>!C.hidden&&!C.still&&!l.dataset.roaming&&!document.hidden,w=E=>{E.button!==0||!E.isPrimary||!v()||(s=E.pointerId,u=f=E.clientX,h=E.clientY,y=performance.now(),g=!1,m=-1e4,c.setPointerCapture(s))},S=E=>{if(E.pointerId!==s||!v())return;const A=c.getBoundingClientRect(),M=performance.now();if(!g){if(Math.hypot(E.clientX-u,E.clientY-h)<Ua(8,A.width*.078))return;g=!0,k.start=M,l.dataset.stroking="1",o()}E.preventDefault(),k.stamp=C.kittyTouch=M,k.x=ga((E.clientX-A.left)/Ua(1,A.width)),k.y=ga((E.clientY-A.top)/Ua(1,A.height));const T=(E.clientX-f)*1e3/(Ua(60,A.width)*Ua(6,M-y));k.speed=.7*k.speed+.3*ga(T,-3,3),y=M,f=E.clientX},b=E=>{E.pointerId===s&&(g&&(m=performance.now()),s=-1,g=!1,l.removeAttribute("data-stroking"))},p=E=>{!E.detail||performance.now()-m>540||(E.preventDefault(),E.stopImmediatePropagation(),m=-1e4)};return c.addEventListener("pointerdown",w),c.addEventListener("pointermove",S),c.addEventListener("pointerup",b),c.addEventListener("lostpointercapture",b),c.addEventListener("pointercancel",b),c.addEventListener("click",p,!0),()=>{c.removeEventListener("pointerdown",w),c.removeEventListener("pointermove",S),c.removeEventListener("pointerup",b),c.removeEventListener("lostpointercapture",b),c.removeEventListener("pointercancel",b),c.removeEventListener("click",p,!0),s!==-1&&c.hasPointerCapture(s)&&c.releasePointerCapture(s),io.delete(l),l.removeAttribute("data-stroking")}}function bh(l,o){const c=io.get(l);return!!c&&o-c.stamp<335}function wh(l,o,c,s){const u=io.get(l);if(!u||c-u.stamp>1650)return;const h=ba(c-u.stamp,1040,175);u.amount=Vt(u.amount,h,s,9),u.tilt=Vt(u.tilt,(.54-u.x)*.41-u.speed*.024,s,8);const f=u.amount,y=ba(u.x,.66,.14),g=ca((c-u.start)*.009);o.blink=Ua(o.blink,.95*f),o.tilt+=f*u.tilt,o.pitch-=f*(.061+.125*y-.062*u.y),o.glance+=f*(u.x-.5)*.23,o.ear=_a(1,o.ear+f*y*(.23+.174*g)),o.wag+=f*(.083+.245*(1-y))*ca((c-u.start)*.0058-.75)}const Sh=()=>({state:"watch",since:performance.now(),n:0,seen:-1,next:0,sleepAfter:0,notice:0,trip:0,cycle:0}),Nn=l=>l==="home"||l==="talk";function Hl(l,o){const c=innerWidth,s=innerHeight;let u=0,h=0,f=0;if(o&&l.classList.contains("in-parlor")){const y=c<=850&&s<=560&&c>s,g=c<=850&&!y,m=y?_a(s*.728,c*.411):g?_a(s*.408,c*1.015):_a(s*.704,c*.44),k=s*(y?.156:g?.084:.146)+m,v=c*(y?.202:g?.5:.263);f=g?_a(c*.365,m*.547):_a(c*(y?.179:.193),m*.498),u=g?_a(c-f-2,v+m*.402):_a(c*(y?.396:.513)-f,v+m*.357),h=k-f*(g?.736:.498),C.kittyX=(u+.252*f)/c,C.kittyY=(h+.24*f)/s,C.handX=(c*C.kittyX-v)*800/m,C.handY=(k-h-f*.102)*800/m-46}else if(o){const y=c<=850,g=y&&c/s<.77,m=y?s<640?s*.477:_a(s*.501,c*1.017):s*.565,k=s*(y?s<640?.105:.113:.118),v=k+m,w=k+m*.902;if(y)f=_a(c*(g?.432:.329),s*.326),g&&(f=_a(f,c*.5-m*.146-2)),u=_a(c-f-(g?2:c*.032),c*.5+m*.51);else{f=_a(c*.286,s*.383,(c*.475-178)/1.24);const b=s<=385?223:178;u=_a(c*.975-f,c*.5+Ua(m*.51,b+f*.23))}const S=m*(g?ga(.072+(s/c-1.87)*.13,.063,.13):s<=560?.053:.092);h=w+S-f*.569,C.kittyX=(u+.252*f)/c,C.kittyY=(h+.24*f)/s,C.handX=(c*C.kittyX-c*.5)*800/m,C.handY=(v-h-f*.102)*800/m-46}else{const y=document.querySelector(".fan"),g=y?.querySelectorAll(".fan-card");if(!g?.length)return;const m=g.item(g.length-1),k=y.getBoundingClientRect(),v=+(m.style.getPropertyValue("--pos")||0),w=+(m.style.getPropertyValue("--shift")||.5),S=Math.abs(v)*14*Math.PI/180,b=m.offsetWidth,p=m.offsetHeight,E=b*Math.cos(S)+p*Math.sin(S),A=p*Math.cos(S)+b*Math.sin(S),M={width:E,height:A,right:k.left+b*.5+(k.width-b)*w+E*.5,top:k.top+k.height*(.49+v*v*.15)-A*.5};if(f=_a(c*.231,s*.338,404),u=_a(c-f*.795,M.right-.63*M.width),h=M.top-f*.616+_a(M.height*.06,f*.045),c<740){f=_a(c*.305,s*.211),u=_a(c-f*.54,M.right-.31*M.width),h=M.top-f*.602+4;const T=document.querySelector(".board .scheme-inner")?.getBoundingClientRect();T&&T.right>u+f*.19&&T.bottom>h+f*.1&&(u=_a(c-f*.544,T.right-f*.16),h=_a(M.top-f*.632+6,T.bottom-f*.38))}C.kittyX=(u+.25*f)/c,C.kittyY=(h+.23*f)/s}!Number.isFinite(u+h+f)||!f||(l.style.left=u.toFixed(2)+"px",l.style.top=h.toFixed(2)+"px",l.style.width=f.toFixed(2)+"px")}function kh(l,o,c){const s=Nn(o),u=performance.now();c.seen=u,c.since=u,c.state="watch",c.next=u+(o==="talk"?10500:s?5050:3800),c.sleepAfter=u+25500,c.cycle=o==="talk"?1:0,c.trip=0,c.request=void 0,l.removeAttribute("data-roaming"),l.removeAttribute("data-request"),l.style.removeProperty("--prowl"),l.removeAttribute("data-walking"),l.dataset.state=c.state,Hl(l,s)}function Ht(l,o,c,s=performance.now()){o.state==="paw"&&c!=="paw"&&_e(l),o.state=c,o.since=s,o.next=s+1e3*Ce[c],l.dataset.state=c,c==="stretch"&&(o.trip=s+Ce.stretch*1e3,l.dataset.roaming="true",o.cycle=1,o.sleepAfter=o.trip+(Ce.walk+25)*1e3),(c==="pet"||c==="wake")&&(o.sleepAfter=Ua(o.sleepAfter,s+13600)),c==="paw"&&(C.kittyPaw=s),Nn(C.phase)&&(c==="pet"&&Qa(o.trip?"cat":"pet"),(c==="paw"||c==="stretch")&&(s>=C.quietUntil||C.action==="idle")&&!C.voice&&!C.quiet&&Qa("cat"))}function jh(l,o,c,s){if(o.trip&&c>=o.trip+Ce.walk*1e3&&(o.trip=0,l.removeAttribute("data-roaming"),C.quiet&&o.request&&(o.request=void 0,l.removeAttribute("data-request")),o.request)){const u=o.request;o.request=void 0,l.removeAttribute("data-request"),Hl(l,s),Ht(l,o,u,c),u==="pet"&&l.dispatchEvent(new CustomEvent("purring"));return}if(!(c<o.next&&!(C.quiet&&!o.trip&&o.state==="watch"))){if(!o.trip&&C.quiet&&s){o.state!=="sleep"&&Ht(l,o,"sleep",c),o.next=c+1e3;return}if(o.trip){const u=c>=o.trip;Ht(l,o,u?"walk":"stretch",u?o.trip:o.trip-Ce.stretch*1e3)}else o.state==="sleep"?Ht(l,o,"wake",c):o.state==="wake"&&C.phase==="home"?Ht(l,o,"stretch",c):o.state!=="watch"?Ht(l,o,"watch",c):s&&!o.cycle?C.action==="pet"||C.voice||c-C.kittyTouch<4200?Ht(l,o,"curious",c):Ht(l,o,"stretch",c):c>=o.sleepAfter?Ht(l,o,"sleep",c):s&&o.cycle++===2?Ht(l,o,"knead",c):c-C.kittyPaw>(s?19e3:14500)||C.kittyPaw<0?Ht(l,o,"paw",c):Ht(l,o,"curious",c)}}let Ve=null;function _e(l){Ve&&(Ve.style.removeProperty("translate"),Ve.style.removeProperty("rotate"),Ve.removeAttribute("data-tapped"),Ve=null),l.style.removeProperty("--nudge")}function Mh(l,o){const c=ba(o,.43,.68)*ba(o,1.51,1.035);if(!c){_e(l);return}if(Nn(C.phase)){l.style.setProperty("--nudge",String(c));return}const s=document.querySelectorAll(".fan-card:not(:disabled) span"),u=s[s.length-1];if(!u||Ve&&!Ve.isConnected||u.parentElement?.matches(":disabled")){_e(l);return}const h=l.offsetLeft+l.offsetWidth*.11;if($l(u.getBoundingClientRect().right-h)>l.offsetWidth*.62){_e(l);return}Ve!==u&&(_e(l),Ve=u,u.dataset.tapped="1"),u.style.translate=`${-16*c}% ${12*c}%`,u.style.rotate=-8*c+"deg"}function zh(l,o){const c=l.querySelector("canvas"),s=l.querySelector(".familiar-reel");let u=!1,h=0,f=1.8,y=0,g=0,m=0,k=0,v=null,w,S,b=null,p=!1,E;function A(){if(p||C.still||C.lite||(p=!0,b=du(c),!b))return;(window.MoonFur?Promise.resolve():K0("./room/familiar.js")).then(()=>Hi(window.MoonFur)).then(L=>{if(u){L.dispose();return}E=L,w=new Z.Scene,S=yh(),b.setSize(832,650,!1),v=xh(w,L)}).catch(()=>{l.removeAttribute("data-live")})}const M=()=>["home","talk","draw","extra"].includes(C.phase)&&l.dataset.active==="true",T=()=>{M()&&Hl(l,Nn(C.phase))};let q=0,O=0;const _=()=>{T(),cancelAnimationFrame(q),clearTimeout(O),q=requestAnimationFrame(()=>{q=requestAnimationFrame(T)}),O=window.setTimeout(T,155)},H=new ResizeObserver(_);H.observe(document.getElementById("room"));const U=K=>{K.preventDefault(),l.removeAttribute("data-live"),v=null};addEventListener("resize",_),c.addEventListener("webglcontextlost",U);let Y=0,I=0,J=!1;const G=()=>{u||(I=requestAnimationFrame(F))};function F(K){if(u)return;if(document.hidden){document.addEventListener("visibilitychange",G,{once:!0});return}if(!M()||C.hidden||C.still){C.still&&l.dataset.live&&(l.removeAttribute("data-live"),l.removeAttribute("data-walking"),l.style.removeProperty("--prowl"),_e(l)),!J&&(C.still||!M())&&(Ki("cat-"),J=!0),Y=window.setTimeout(G,130);return}if(J=!1,I=requestAnimationFrame(F),K-h<(C.lite?48:o.state==="sleep"?60:27))return;const L=ga((K-h)/1e3,0,.125);h=K,A();const $=Nn(C.phase);!$&&(o.seen>y||K-C.entered<1e3&&K-y>160)&&(y=K,T());const N=K/1e3;K-C.kittyWake<175&&o.state==="sleep"&&Ht(l,o,"wake",K),o.state==="pet"&&bh(l,K)&&K-o.since>1780&&(o.since=K-1780,o.next=o.since+Ce.pet*1e3),jh(l,o,K,$);const D=Ua(0,(K-o.since)*.001);o.state==="paw"&&(Mh(l,D),D>.43&&g!==o.since&&(g=o.since,Zt("pick")));const P=o.trip?K<o.trip?"stretch":"walk":o.state,ia=o.trip?(K-o.trip)*.001+(P==="stretch"?Ce.stretch:0):D,j=!!(b&&v&&!C.lite);if(j){const V=ba(K-C.moveAt,3900,1350);m=Vt(m,ga((C.pointerX/innerWidth-C.kittyX)*2.4,-1,1)*V,L,6.1),k=Vt(k,ga((C.pointerY/innerHeight-C.kittyY)*2.4,-1,1)*V,L,6.3),N>f+.32&&(f=N+2.45+Math.random()*3.2)}const R=j||P==="walk"?l9(P,ia,N,m,k,qa(N-f,0,.09,.152,.29),ba(K-C.kittyWake,2100,400)):null;if(P==="walk"&&R){R.x?l.style.setProperty("--prowl",(R.x*100/1536).toFixed(4)+"%"):l.style.removeProperty("--prowl");const V=Ta(R.yaw)<0?"right":"left";l.dataset.walking!==V&&(l.dataset.walking=V);const ea=parseFloat(l.style.left),da=parseFloat(l.style.width);C.kittyX=(ea+da*(800+R.x-(433+201*R.stand)*Ta(R.yaw))/1536)/innerWidth,!C.quiet&&!C.voice&&K>C.quietUntil&&K-C.kittyAt>4700&&K-C.lastInput>2100&&(C.kittyAt=K,Qa("cat"))}else l.hasAttribute("data-walking")&&(l.removeAttribute("data-walking"),l.style.removeProperty("--prowl"),T());b&&v&&j&&R?(P==="pet"&&wh(l,R,K,L),v.animate(N,R),b.render(w,S),l.dataset.live!=="1"&&(l.dataset.live="1")):r9(s,P,ia)&&l.dataset.live!=="frames"&&(l.dataset.live="frames")}return I=requestAnimationFrame(F),()=>{u=!0,clearTimeout(Y),cancelAnimationFrame(I),_e(l),document.removeEventListener("visibilitychange",G),removeEventListener("resize",_),cancelAnimationFrame(q),clearTimeout(O),H.disconnect(),c.removeEventListener("webglcontextlost",U),w&&w.traverse(K=>{K instanceof Z.Mesh&&(K.geometry.dispose(),K.material.map?.dispose(),K.material.dispose(),K instanceof Z.InstancedMesh&&K.dispose())}),E?.dispose(),b?.dispose()}}function Ah({phase:l,show:o,music:c,voice:s,speak:u}){const h=Q.useRef(null),f=Q.useRef(Sh()),y=Q.useRef(null),g=Nn(l),m=o&&(g||l==="draw"||l==="extra");Q.useEffect(()=>zh(h.current,f.current),[]),Q.useEffect(()=>{const S=()=>y.current?.pause(),b=()=>{document.hidden&&S()};return document.addEventListener("visibilitychange",b),(!c||!m||!g)&&S(),()=>{S(),document.removeEventListener("visibilitychange",b)}},[m,c,g]),Q.useEffect(()=>{const S=h.current;if(_e(S),S.removeAttribute("data-answer"),!m)return;if(kh(S,l,f.current),g)return()=>_e(S);const b=window.setTimeout(()=>Hl(S,g),1130),p=()=>Hl(S,g),E=new ResizeObserver(p),A=new MutationObserver(p),M=document.querySelector(".deck-chooser");return M&&(E.observe(M),A.observe(M,{childList:!0,subtree:!0})),()=>{clearTimeout(b),_e(S),E.disconnect(),A.disconnect()}},[l,m]),Q.useEffect(()=>()=>{clearTimeout(f.current.notice)},[]),Q.useEffect(()=>{if(!g||!m)return;const S=h.current;return gh(S,()=>{const b=performance.now(),p=f.current.state==="pet"&&b-C.kittyTouch<2800;if(C.kittyTouch=b,p||(Ht(S,f.current,"pet",b),C.quiet)||(k(),C.voice))return;const E=c?"purr":"close";u(E,!0),v(ha(E))})},[g,m,c,l]),Q.useEffect(()=>{const S=h.current,b=()=>{f.current.request=void 0,clearTimeout(f.current.notice),S.querySelector(".reply").textContent="",S.removeAttribute("data-request"),S.removeAttribute("data-answer"),y.current?.pause()},p=A=>{if(!m||!g||C.hidden)return;const M=A.detail,T=typeof M=="string"&&["paw","curious","sleep","stretch","wake"].includes(M)?M:"pet";if(T==="pet"&&(C.kittyTouch=performance.now()),f.current.trip&&!C.still){T!=="stretch"&&(f.current.request=T,S.dataset.request=T),Qa("cat");return}T==="sleep"&&(C.kittyWake=-15e3),C.still||Ht(S,f.current,T),T==="pet"&&k()},E=()=>{k(),!C.quiet&&!C.voice&&!document.hidden&&performance.now()-C.kittyTouch<21e3&&(C.phase!=="talk"||document.querySelector(".parlor[data-kind=pet]"))&&(u("backCat",!0),v(ha("backCat")))};return S.addEventListener("settle",b),S.addEventListener("visit",p),S.addEventListener("purring",E),()=>{S.removeEventListener("settle",b),S.removeEventListener("visit",p),S.removeEventListener("purring",E)}},[m,g,c]);function k(){if(!c)return;const S=y.current??=new Audio("./room/purr.mp3");S.volume=.66,S.currentTime=0,S.play().catch(()=>{})}function v(S){const b=h.current,p=f.current;clearTimeout(p.notice),b.dataset.answer="1",b.querySelector(".reply").textContent=S,p.notice=window.setTimeout(()=>{b.removeAttribute("data-answer"),b.querySelector(".reply").textContent=""},3050)}function w(S=!1){const b=f.current,p=performance.now();if(p-C.kittyTouch<460)return;if(C.kittyTouch=C.kittyWake=p,b.trip&&g&&!C.still){const q=S?"paw":"pet";h.current.dispatchEvent(new CustomEvent("visit",{detail:q}));const O=S?"returnPaw":"returnCat";C.quiet||(u(O,!0),v(ha(O)));return}const E=b.state==="sleep",A=S||!g||!b.trip&&!E&&b.n++%3===1,M=A?"paw":!E&&!C.still&&!b.trip&&b.n%3===0?"stretch":"pet";if(Ht(h.current,b,M),C.quiet)return;M==="pet"&&k();const T=E?"woke":A?g?["paw","gold","slip","tail"][b.n%4]:"choice":b.n===1?"name":c?"purr":b.n%2?"stayclose":"close";M==="stretch"?(u("stretch",!0),v(ha("stretch"))):((s.status==="idle"||g)&&u(T,!0),g&&M==="pet"&&Qa(b.trip?"cat":"pet"),v(ha(T))),C.still&&Zt("pick")}return d.jsxs("div",{className:"kitty"+(g?" by-reader":" by-deck")+(l==="talk"?" in-parlor":""),ref:h,hidden:!m,"data-active":m,children:[g&&d.jsxs("button",{type:"button",className:"kitten-cards",title:"让墨影拨一拨牌","aria-label":"让墨影拨一拨牌",onClick:()=>w(!0),children:[d.jsx("i",{}),d.jsx("i",{}),d.jsx("i",{})]}),d.jsxs("div",{className:"kitty-body",children:[d.jsx("img",{alt:"",src:"./room/familiar.webp",className:"fur"}),d.jsx("canvas",{"aria-hidden":"true"}),d.jsx("canvas",{className:"familiar-reel","aria-hidden":"true"}),d.jsx("button",{type:"button",className:"kitty-hit",title:g?"点一下，或按住轻轻抚摸墨影":"让墨影拨一拨牌","aria-label":g?"摸摸黑猫墨影":"让黑猫墨影拨牌",onPointerEnter:()=>{C.kittyWake=performance.now()},onClick:()=>w(),children:d.jsx("span",{children:"墨影"})}),d.jsx("output",{className:"reply",hidden:l==="home","aria-live":"polite"})]})]})}const $h=[["脚边有只白狗，急得不得了。那个人的眼睛却只看着天。","包袱很轻，路到悬崖边就断了。",9],["一只手指着天，另一只指着地。你猜，桌上摆的是什么？","四个花色的信物都在他面前。",5],["两根柱子中间，坐着一个守秘密的人。","她膝上有一卷书，身后的帘子挡着月光。",3],["这个人手里有一颗熟到裂开的石榴。","再往脚边看，是沉甸甸的麦子。",2],["我看见一座坚固的王座。远处有水，山脚下还有一座城。","坐在这里的人，得替一座城的人做决定。",5],["两个人安静地听着。他们和老师之间，放着两把钥匙。","这堂课讲的是一代代传下来的信念。",4],["树下的两只手握在一起。再往下看，路却分开了。","他们面前有个必须一起做的选择。",15],["两只狮子一黑一白，一起往前冲。","仔细看它们的身后。有人握着缰绳。",8],["一头狮子，乖得跟我们家墨影似的。你猜谁能让它这么听话？","她只是用双手轻轻托住了狮子的下巴。",7],["有人在雪地里赶路，手里那点亮光，只够照亮脚下。","灯里有一颗六芒星。这个人一直独自走着。",17],["一边在落叶，另一边却开着花。这张牌上的季节很奇怪吧？","你把它转上半圈，上下就互换了位置。",21],["一边是把剑，一边是两个一样高的盘子。","坐在中间的人，正衡量每件事的分量。",14],["湖里那张脸是正的，岸上那个人却颠倒了。","他挂在树上，神情倒是很平静。",0],["旧王冠被落叶盖住了。你要找的那个人，骑着白马。","前面有一朵破雪而出的小花。有件事要结束了。",19],["水从一只杯子流向另一只，怎么也倒不完。","一只脚踩在岸上，另一只脚浸在水里。",17],["有两个人被金链子牵着。奇怪的是，锁已经开了。","再仔细看一眼，钥匙并不在那个长角的家伙手里。",6],["一道闪电过后，最高处的金冠飞了出去。","两个人正往下坠，还在向彼此伸手。",13],["有个姑娘在倒水。一半回到池子里，一半浇给岸上的花。","抬头看，夜空里有一道格外亮的光。",14],["我看见一只狗和一头狼。它们正望着同一个地方。","从水边出发，那条路一直通向两座塔。",19],["白马上的骑手仰起脸，红绸在风里扬起来了。","身后那一排向日葵，和他朝着同一个方向。",13],["先听见一声号角，接着，很多人站了起来。","有种声音在召唤他们。该醒来了。",11],["有个人在跳舞，四周是一圈绿叶。","这趟旅行到终点了。花环上还留着出发时的那朵白花。",10]],m7=[8,18,9,17,0,14,2,10,12,19,7,20,3,21,6,5,15,4,16,1,11,13];function Eh(l,o){const c=/猜张牌|猜一张牌|猜牌|猜个谜|猜谜|玩.{0,2}游戏|玩点什么|考考我|再猜一张|来猜一张|下一道|再来一道/.test(l);if(c){const b=o.history.guess||0;o.puzzle=m7[b%m7.length],o.history.guess=b+1}if(o.puzzle==null)return;const s=o.puzzle,[u,h,f]=$h[s],y=Ha[s],g=b=>"我猜是"+Ha[b].name,m=o.history.guess%3===1?[g(f),g(s)]:[g(s),g(f)],k=/提示|线索|再说一点|没猜到|不知道|猜不出来|猜不到/.test(l);if(c)return{text:(o.history.guess===1?"我描述一个画面，你猜猜是哪张牌。":"")+u,next:m.concat("给个提示"),expression:"curious",motion:"think",...s===8?{pet:"curious"}:{}};if(k)return{text:"再告诉你一处细节。"+h,next:m.concat("翻开看看"),motion:"explain"};if(/不玩|不猜了|算啦/.test(l))return o.puzzle=void 0,{text:"好，我把它放回去。想聊点别的吗？",next:["讲讲墨影吧","我想问个问题"],motion:"idle"};const v=l.replace(/^(我猜是?|是不是|难道是|会不会是|应该是|是|选|我选|大概是)/,"").replace(/[啊吧嘛呀吗呢牌]+$/,"").replace("隐者","隐士"),w=Ha.find(b=>b.name===v),S=/翻开看看|公布答案|告诉我答案|是哪张|揭晓|认输/.test(l);if(!w&&!S){o.puzzle=void 0;return}return w&&w.id!==s?{text:"你猜的是“"+w.name+"”呀。再看看这里。"+h,next:[g(s),"翻开看看","不猜了"],motion:"idle",expression:"shake"}:(o.puzzle=void 0,o.lastCard=s,o.reversed=!1,{text:(w?"猜对啦。":"来，翻给你看。")+"是“"+y.name+"”。"+y.note,quote:qe(s),card:s,next:["再猜一张","逆位呢？","换个话题"],motion:"present",expression:w?"nod":"warm"})}const s6=[{match:/复合|分手|前任|失恋|断联|放不下他|放不下她|挽回/,index:0,focus:"这段分开的日子",open:["想念一个人时，好的画面总先回来。等那些画面过去，你还希望两个人一起改变什么？","要是明天真的收到对方的消息，你希望看到的第一句话是什么？"],next:["那句话里，你在等的是道歉、解释，还是一个重新开始的机会？","先把当时没来得及说完的话写下来，留给自己看就好。"],example:"如果重新联系，我最希望改变什么，又要守住什么？"},{match:/暗恋|表白|告白|暧昧|心动|喜不喜欢我|爱不爱我|爱我吗|喜欢我吗|对我有意思|喜欢的[人男女]|喜欢[他她]/,index:0,focus:"这份喜欢",open:["我没法替对方回答。最近有哪个具体的瞬间，让你觉得两个人靠近了一点？","有些喜欢藏在很小的事里。你是从哪一刻开始在意这个人的？"],next:["想试探一下的话，或许可以发出一个容易拒绝的小邀请。你会约对方去做什么？","先把对方真的做过的事，和你猜想的意思分开。哪个细节最可靠？"],example:"面对这份好感，我可以怎样自然地靠近，也尊重彼此的节奏？"},{match:/婚姻|相处|对象|结婚|感情|恋爱|约会|情侣|爱人|男友|女友|男朋友|女朋友|老公|老婆|老是吵|冷战|桃花|单身|脱单|另一半|伴侣/,index:0,focus:"你期待的关系",open:["如果这段关系里有一件事能变轻松一点，你想先改变什么？","说到感情，你更想被好好听见，还是想弄明白下一步怎么走？","想象一段让你觉得舒服的关系。最普通的一个晚上，你们会怎么度过？"],next:["试着用“我希望……”开个头。那句话里最难说出口的部分是什么？","把注意力放回自己。什么样的回应会让你觉得被尊重？"],example:"我在关系里最需要的是什么，可以如何表达？"},{match:/辞职|离职|跳槽|转行|换工作|换个工作|裸辞|留在|去留/,index:1,focus:"工作的去留",open:["你更想离开现在的环境，还是已经被某个新方向吸引了？这两种心情都说得通。","如果暂时不用做决定，你最想弄清新机会的哪件事？"],next:["我会把想摆脱的和想争取的各写一列。两列里排在最前面的，会是同一件事吗？","试着想象半年后的一个普通工作日。怎样的早晨，值得你为它换一次方向？"],example:"考虑换工作时，哪些真实需求和现实条件值得先弄清？"},{match:/考试|考研|成绩|上岸|备考|学业|课业|学习|高考|专业|学校|毕业|读书|功课|论文|老师|作业|考公|考上/,index:1,focus:"学业和准备",open:["最近最难的是开始，还是已经很用力了，却看不出进步？","如果今天只给自己留二十分钟，你最想弄懂哪一个小问题？"],next:["我会先找一道以前做错、现在能讲明白的题。小的变化也值得看见。","想把担心变得具体一点吗？可以说说你最怕发生的那个场景。"],example:"面对接下来的学习任务，我怎样安排精力更合适？"},{match:/面试|求职|招聘|简历|offer|找工作|失业|裁员|被裁|找不到工作|实习/i,index:1,focus:"眼前的工作机会",open:["等消息的时候，时间会过得特别慢。你现在是在准备机会，还是在等一个回复？","如果有机会再聊一次，你希望对方最记得你的哪一点？"],next:["不妨挑一件你亲手解决过的难题，讲讲当时做了什么。哪怕只有两句话。","等待的这段时间里，还有哪一件事是由你来决定的？"],example:"下一次工作机会到来时，我最值得展示的能力是什么？"},{match:/事业|加班|上班|工作|项目|职业|同事|老板|领导|薪资|创业|升职|职场|生意|公司|岗位|绩效|转正|工资/,index:1,focus:"工作这件事",open:["在工作里，你更缺一段不被打断的时间，还是一个能分担的人？","假如明天有一项任务可以先放下，你心里第一个想到的是哪件？","你愿意跟我说说，今天工作里最耗力的那一刻吗？"],next:["有些事很急，却不一定都得你一个人扛。哪一件可以先和别人确认一下？","你刚才说的那部分，换一份工作也会遇到吗？"],example:"现在的工作里，最消耗我的是什么，接下来可以改变哪一步？"},{match:/钱|财运|收入|存款|存钱|负债|欠款|理财|投资|财富|财务|预算|赚钱|花销|资源/,index:2,focus:"手里的资源",open:["想到钱的时候，你最在意的是日常的安全感，还是多一点选择的余地？","塔罗没法预测收益。倒是可以聊聊，有什么开销让你最近总是惦记？"],next:["先把已经知道的数字和还在猜的部分分开。有什么是你想再确认一下的？","除了钱，你手里有没有能争取来的时间、经验或帮助？"],example:"我需要看清哪些资源和限制，才能更从容地做安排？"},{match:/父母|母亲|父亲|爸爸|妈妈|爸妈|孩子|家里|家人|亲人|家庭|兄弟|姐妹/,index:3,focus:"家里的事",open:["家人之间，越熟悉越容易以为彼此都懂。你希望他们听懂哪一句话？","这件事里，有没有一部分是你想自己做主的？"],next:["如果当面说太难，先在这里试着说一遍也好。","你可以在意他们的感受，也可以给自己留一点空间。"],example:"在家人之间，我可以如何表达真实的需要和界限？"},{match:/人际|朋友|友谊|闺蜜|矛盾|争吵|吵架|误会|冷落|背叛|社交|相处|信任|沟通|被拒绝|室友/,index:3,focus:"这次相处",open:["是哪一句话，或者哪一次沉默，让你到现在还记得？","你想和对方把话说开，还是想先给自己一点距离？"],next:["假如你的朋友也碰到同样的事，你会怎么替他把那句话说完整？","这一次，你希望对方具体做出怎样的回应？"],example:"在这段人际关系里，我能怎样表达感受并保护自己的界限？"},{match:/选择|二选一|选哪个|纠结|取舍|抉择|犹豫|两难|决定|还是.+好|该不该/,index:5,focus:"面前的选择",open:["如果两个选项都没有人评价，你会往哪一边多看一眼？","先不用选。两条路各有一件什么东西，让你舍不得放下？"],next:["刚才心里冒出的答案，和你以为自己应该选的，一样吗？","再想一个月后的自己。到那时候，你最想感谢今天做的哪件事？"],example:"这两个选择各自吸引我的是什么，又有哪些代价？"},{match:/自我|自己|内心|成长|迷茫|意义|人生|梦想|理想|未来|方向|目标|生活|计划|改变|拖延|没用|自信|勇气|不知道.*做什么/,index:4,focus:"你自己想走的方向",open:["上一次做一件事，做到忘了时间，是什么时候？","如果今天不用向任何人证明什么，你会想怎么过？","最近，有没有一件很小的事让你觉得“这才像我”？"],next:["我会把那个瞬间留作线索。你想让其中的哪一部分，在生活里再多出现几次？","给自己一个很小的实验吧。明天醒来，有没有一件你愿意试十分钟的事？"],example:"我真正想要的变化是什么，眼下可以先尝试哪一步？"}],Th=l=>s6.find(o=>o.focus===l),Ch=()=>({name:"",prior:"",focus:"",next:"",kind:"",question:"",topic:"",turns:0,history:{},story:0,tea:"",quiet:!1,reversed:!1}),Nh=()=>({text:ha("hello"),motion:"greet",next:["今天有点累","讲讲墨影吧","冲我挥挥手","你会看哪些牌？"],take:"hello"}),r6=l=>l.replace(/[\x00-\x1f\x7f]/g," ").replace(/\s+/g," ").trim().slice(0,180),qn=["想听个故事","我想问个问题","陪我聊一会儿"],p7=["摸摸墨影","让它拨一次牌","后来呢？"],qh=["你刚才问到的那件事","你想聊的事"],oo=(l,o=22)=>l.length>o?l.slice(0,o)+"…":l;function c6(l,o,c=new Date().getHours()){const s=r6(l),u=o.readerName&&s.startsWith(o.readerName)&&/^[，,！!。？?\s]/.test(s.slice(o.readerName.length))?s.slice(o.readerName.length).replace(/^[，,！!。？?\s]+/,"")||"在吗":s,h=u.toLowerCase().replace(/[\s。！!？，,?~～…、．]/g,""),f={...o,history:{...o.history},turns:o.turns+1,quiet:!1},y=o.kind;y!=="guess"&&(f.puzzle=void 0);const g=Th(f.focus),m=s6.find(j=>j.match.test(h)),k=/(?:如何|怎样|什么|怎么|为什么|是否|该不该|要不要|还有.{0,6}可能|能不能|会不会|可不可以|吗$)/.test(h),v=f.name?f.name+"，":"",w=(j,R)=>{const V=f.history[j]||0;return f.history[j]=V+1,R[V%R.length]},S=(j,R,V="listen",ea=qn,da={})=>(f.kind=j,f.prior=s,{answer:{text:R,next:ea,motion:V,...da},memory:f}),b=(j,R,V,ea=qn,da={})=>S(j,ha(R),V,ea,{take:R,...da}),p=j=>j.test(h),E=p(/^(好[的啊呀吧哇]?|嗯+(?:好[的啊呀吧]?)?|行啊?|是[啊的]?|对[呀的啊]?|愿意|可以[啊呀的]?|来[吧啊]|想|当然|继续|你说|要[啊的]?|想听|yes|ok|ok呀)$/),A=p(/^(不|不了|不用了?|不想[了说听]?|没有|不要了?|暂时不|不要|算了|不是|no|别了)$/),M=p(/后来呢|再说一点|然后呢|继续|还[有能]呢|再说说|还想听|接着说|所以呢|接下来呢|再来一个|再讲一个/),T=["今天就到这里","换个话题","我想问个问题"],q=u.replace(/^(?:(?:月见|你好[啊呀]?|早上好|上午好|中午好|下午好|晚上好|嗨|哈喽|您好|hello|hi)[，,！!。.\s]*){1,3}/i,"").replace(/^(?:别|不要|不用)(?:再)?叫我[\p{L}\p{N}·]{1,12}?[，,\s]+(?:还是|以后|改成)?/u,""),O=q.match(/^(?:我叫|你(?:可以)?叫我|以后叫我|叫我|我的名字是|我的名字叫|请叫我)[ ：:]*([\p{L}\p{N}·]{1,12}?)(?:就好[啦了]?|就行[了啦]?|好啦|吧|吖|呀)?[。！!~～.]*$/u),_=q.match(/^(?:我|以后|那我)?(?:能不能|能|可以|可不可以|以后|就|想)?叫你([\p{L}\p{N}·]{1,8}?)(?:可以吗|好不好|好么|好吗|行吗|吗|吧|呀)?[。！!？?~～.]*$/u);if(p(/自杀|想死|不想活|伤害自己|结束生命|活不下去|要跳楼/))return S("safety","我很在意你现在的安全。我们先把牌放下。你此刻安全吗，身边有没有能马上来陪你的人？如果正处于危险中，请立即联系当地紧急服务，尽量和能信任的人待在一起。","listen",[]);const H=u.match(/^(?:先别|不用|别|不要)(?:再)?(?:挥手|眨眼|笑|击掌|抬手|点头|摇头|摸猫)(?:了)?[，,。\s]+(.{1,36})$/);if(H&&/挥.{0,2}手|眨.{0,2}眼|笑一个|击.{0,2}掌|点头|摇头|看着我|摸摸|摊开|转头/.test(H[1]))return c6(H[1],o,c);if(p(/(?:先别|别再?|不许|不想让你|不要再?|不用再?|停下|停止)(?:让|帮我|替我|去|你|再|给我|冲我|对我|它|墨影|小猫|猫咪|小黑|猫){0,4}(?:笑|眨|摸|抚|碰|拨|动牌|逗|挥|招手|摆手|摇头|点头|看我|看着我|举手|摊手|伸手|抬手|转头|击)|(?:不想|别再?|不要|不用|先不|不)(?:和我|跟我|跟你|和你|再)?(?:击.{0,3}掌|highfive|拍手)/)||p(/^(?:停|停一下|快停下?|先停(?:一下|下|下吧)?|好了够了|可以停了|停下(?:吧|来)?|别动了?)$/)||A&&/^(act|pet|paw)$/.test(y))return f.quiet=!0,f.puzzle=void 0,S("quiet",p(/猫|墨影|小黑|它|拨|摸/)?"嗯，让它自己待一会儿。":"好，我停下了。","idle",["我想说话了","陪我聊一会儿"]);if(p(/别催我|不要催|不用催|缓一缓|缓缓再|先缓缓|给我.{0,3}时间|让我缓口气|先让我静静/))return f.quiet=!0,f.puzzle=void 0,b("quiet","pace","idle",["我想说话了","讲讲墨影吧"]);if(f.puzzle!=null||p(/猜|谜|玩|考考我|下一道|再来一道/)){const j=Eh(h,f);if(j)return S("guess",j.text,j.motion,j.next,j)}if(y==="act"&&p(/再来一次|再来一遍|再来一下|再眨一次|再挥一次/)&&f.prior&&!/再来一次|再来一遍|再来一下|再眨一次|再挥一次/.test(f.prior))return c6(f.prior,o,c);if(p(/想再坐一会|想聊点别的|我先走吗/))return b("sit","waitHere","listen",["我想先聊聊","晚安"]);if(p(/不想说话|陪我安静|别说了|先别说|别出声|不要说话|别讲话|不要讲话|我想安静|静一静|安静一会|想静静|安静一下|安静地坐|不想聊了/))return f.quiet=!0,S("quiet","好，我把牌收好。我们安静坐一会儿。","idle",["我想说话了","摸摸墨影"]);if(p(/等一下|等等|我又回来|先别走|我想说话了/))return S("return",v+ha("again"),"greet",qn);if(p(/想记住这一刻|值得纪念|永远记住/))return S("moment","留三个小细节吧。那时在哪儿，听见了什么，还有，你说的第一句话是什么？","greet",["今天太开心了","你也会记得吗？","换个话题"]);if(p(/我叫什么|记得我吗|我是谁|知道我的名字|记得我的名字|你也会记得吗/))return S("memory",f.name?`你说过，叫你${f.name}。${f.focus?"我们还聊到了"+f.focus+"。":"我记得。"}`:"你还没有告诉我怎么称呼你。一个喜欢的昵称就好。","greet",["我该怎么称呼你？","刚才聊了什么？"]);if(p(/刚才.{0,4}(说|聊|提|问)|你记得什么|还记得吗|我们聊到哪|还记得我/))return S("memory",f.focus?`你刚才提到${f.focus}。${f.next?"你说过“"+oo(f.next,26)+"”。":""}想从这里继续吗？`:f.prior?`上一句你说的是“${oo(f.prior)}”。这扇窗关上之后，我就不会再保留这段闲谈。`:"我们才刚坐下。你想先聊什么？","listen",g?["接着说","整理成问题","换个话题"]:qn);if(p(/刷新|保存.*(对话|聊天)|留.*(记录|隐私)|你能看到|清除记录|保密|隐私|联网吗|上传吗/))return S("private","这间屋子的本地闲谈只留在当前页面。关掉或刷新，内容就会消失。只有你决定带去占卜的问题，才会进入牌局。","explain",["我想先聊聊","问牌怎么开始？"]);if(O&&!/什么|谁|名字|月见|墨影|^你|过来|叫醒|帮我|一下|起床|不要|挥手|抬手|击掌|眨眼|给我|怎么|干嘛/.test(O[1]))return f.name=O[1],S("name",`${f.name}，记住了。你可以叫我月见。今天有什么想同我说的？`,"greet",["你会记得我吗？","聊聊近况","我的名字好听吗？"]);if(_&&!/什么|谁|名字|过来|帮我|一下|帮忙|做什么|摸摸|挥手|眨眼|叫我|抬手/.test(_[1]))return f.readerName=_[1],b("nickname","nickname","greet",["我该怎么称呼你？","讲讲墨影吧","和我击个掌"],{expression:"warm"});if(p(/别记我的名字|忘掉我的名字|忘记我的名字|别叫我|别再叫我|不要叫我/))return f.name="",S("name","好，接下来就不叫名字了。","listen",qn,{expression:"nod"});if(p(/名字好听|喜欢我的名字/))return S("name",f.name?`${f.name}。嗯，念起来很顺口。这个名字是你自己选的吗？`:"还没听过呢。我该怎么叫你？","greet");if(p(/^(晚安|好梦|睡觉去啦?|我要去睡了|我去睡了)$/))return b("farewell","goodnight","finish",["等一下","叫醒墨影"],{expression:"warm"});if(!p(/墨影|猫|爪|它|小黑|使魔/)){const j=(R,V,ea,da)=>b("act",V,ea,da,{expression:R});if(p(/转(?:一?下|个|一?转)?头|头.{0,4}(?:往|向|朝|转到)[左右]|(?:往|向|朝)(?:我这边|[左右])(?:边)?(?:看|转)|看(?:一下|看)?[左右]边/)&&!p(/回头|转头就|他转|她转|我转头|转头走/)){const R=p(/右/)||!p(/左/)&&w("turnHead",["右","左"])==="右";return j(R?"right":"left","smile","idle",[R?"朝左边看":"朝右边看","看着我","对我眨眨眼"])}if(p(/比心|给你一颗心|给你送颗心|🫶/))return j("wink","kind","greet",["笑一个","跟我击掌","冲我挥挥手"]);if(p(/击(?:一?下|一?次|两次|一?个)?掌|击个手掌|拍个手|拍下手|high[-]?five|high5|🖐|🙌/)){const R=w("five",["five","fiveNear","fiveReady"]);return j("warm",R,"five",["再击一次掌","把手摊开","摸摸墨影"])}if(p(/打个招呼|打声招呼|跟我打招呼|挥.{0,3}手|招招手|招手|摆摆手|摇摇手|👋/))return j("wave",w("wave",["wave","waveBack"]),"speak",["对我眨眨眼","击个掌","把手摊开"]);if(p(/眨.{0,6}眼|抛媚眼|眨一下|单眼|wink|😉/))return j("wink","wink","idle",["笑一个","冲我挥挥手","让墨影看我"]);if(!p(/笑不|不想笑|不会笑|难以微笑|强颜|挤出|假笑|保持微笑|勉强/)&&p(/笑一笑|笑一个|笑起来|给我笑|笑一下|你会笑|微笑|可以笑|笑笑|对我笑|笑给我/))return j("smile","smile","idle",["点点头","眨个眼","冲我挥挥手"]);if(p(/点(?:点|一?下|个|两下)?头/)&&!p(/我点头|点头了|他点|她点|点头答应|低头/))return j("nod","nodYes","idle",["那摇摇头呢？","看着我","摸摸墨影"]);if(p(/摇(?:摇|一?下|个|两下)?头/)&&!p(/摇头了|我摇头|他摇头|她摇头/))return j("shake","shakeNo","idle",["点点头","笑一个","我想先聊聊"]);if(p(/看我|看看我|看着我|注视我|对视|直视我|看过来|抬头|看这边/)&&!p(/看我.*(工作|学业|事业|感情|运势|财运|关系|抽到)|看我的|看我和|看看我和|帮我看|想看看|他看我|她看我|怎么看我/))return j("gaze","lookme","idle",["就听我说","眨眨眼","我今天很累"]);if(p(/摊开|伸出.{0,3}手|手心|手掌|举.{0,3}手|抬.{0,3}手|手.{0,3}(举|抬|伸)起来|手抬高|看看你的手|动动手|手(可以|能|会)?动起来/))return j("palm","palm","invite",["和我击掌","冲我挥挥手","让墨影拨一次牌"]);if(p(/你能动|会动吗|有什么动作|会做什么动作|表演|动起来|动一下/))return b("act","tips","present",["冲我挥挥手","和我击掌","摸摸墨影"])}if(p(/^(再见|拜拜|回头见|晚安|明天见|先走了|告辞|下次见|今天[就先]*到这[里儿]?|聊到这[里儿]?)$/))return b("farewell",c>19||c<5?"finish":"bye","finish",["等一下","摸摸墨影"]);if(p(/换个话题|别聊这个|别说这[个些]|不提这个|重新聊|换一个话题|不聊这个了/))return f.focus="",f.topic="",f.question="",f.next="",f.lastCard=void 0,f.reversed=!1,f.story=0,S("switch",ha("forget"),"think",["说说你的故事","聊聊梦","玩个猜牌游戏"]);if(p(/^(我想|你能|请|可以|还是|你)?(只听我说|听我说|听我讲|别给建议|不想听建议|别给我建议|只想倾诉|想找个人听|只想说说|只想说|愿意听)(话|一会儿?|就好|好吗|可以吗|吗|吧|呀)?$/))return b("listening","listen","listen",["我还想说","我说完了","陪我安静一会儿"]);if(y==="listening"&&!p(/说完了|讲完了|说到这|建议|怎么办|怎么做|帮我|整理|占卜|想问|想看|猜|墨影|猫|换个|谢谢|够了|先不|听你|你呢|你觉得|安静|挥手|眨眼|笑一个|头|星星|正位|逆位|牌阵|抽牌/)){m&&(f.focus=m.focus,f.topic=Le[m.index],f.next=s,f.question=k?s:m.example);const j=w("listening",[ha("nod"),ha("company"),"嗯。中间想停一停也可以，我等你。",ha("hear")]);return S("listening",j,"listen",["我还想说","我说完了","帮我整理问题"],{expression:j===ha("nod")?"nod":"gentle"})}if(p(/是人吗|机器人|真人吗|人工智能|你是ai|程序吗|大模型|你真实吗/))return S("identity","我是这间占卜室里的虚拟塔罗师月见。现在是本地闲谈，我会沿着这次聊过的事回应你。碰到没听懂的地方，我会请你换个说法。","greet",["你和墨影怎么认识的？","你最喜欢哪张牌？"]);if(p(/你叫什么|你是谁|怎么称呼你|介绍一下你|介绍自己|你多大|你几岁|你是做什么|月见是谁/))return S("intro",w("intro",["我是月见。守着这张桌子，也负责劝墨影把它偷走的牌还回来。你呢，我怎么称呼你？",ha("friend")]),"greet",["讲讲墨影吧","你为什么叫月见？","陪我聊聊"]);if(p(/为什么.{0,4}月见|名字.{0,3}来|名字的意思|名字的故事/))return S("intro",ha("moonname"),"think",["你喜欢什么？","今晚有月亮吗？","说说墨影"]);if(y==="sit"&&E&&f.history.sit%3===0)return b("pet","close","pet",["摸摸墨影","找墨影玩"],{pet:"pet"});if(p(/来找你|想你了|陪我坐|坐一会|坐一坐|一起坐|不想占卜|暂时不抽/))return S("sit",w("sit",["嗯。我把桌上的牌挪开一点，你坐这里。",ha("rest"),ha("withyou")]),"welcome",["先喝杯茶","讲个故事","安静一会儿"]);if(p(/^(?:月见)?(?:你)?在(?:不在|这儿|这里)?(?:吗|么|嘛|呀)?$|^能听到我吗$|^听得见吗$/))return b("greeting","stillHere","listen",["我今天很累","讲讲墨影吧","击个掌"],{expression:"nod"});const Y=h.replace(/月见(?:姐姐|老师)?/g,"");if(/^(?:早安|早上好|早啊|早呀|早|上午好|中午好|午安|下午好|晚上好|晚好)[呀哇啊哦]?$/.test(Y)){const j=/^早|上午/.test(Y)?"earlyBird":/^(?:中午|午安)/.test(Y)?"noonTea":Y.startsWith("下午")?"windowSun":"lampGlow";return b("greeting",j,"greet",["你今天过得好吗？","先喝杯茶","和我击掌"],{expression:"warm"})}if(p(/今天.{0,5}(运势|运气|注意什么|留心什么)|今日.{0,5}(运势|运气|注意什么)|今天会怎么样/)&&!m)return b("spread","dayCard","present",["怎么提问？","你第一次抽到什么牌？","我想先聊聊"],{spread:"one"});if(p(/你.*(第一张牌|第一张.*什么|第一次.*(塔罗|抽|翻)|最初.*(牌|塔罗)|为什么.*(喜欢塔罗|学塔罗|当塔罗师|做塔罗师))|你为什么喜欢塔罗/))return f.lastCard=0,f.reversed=!1,b("firstCard","firstCard","explain",["后来呢？","讲讲愚者","你最喜欢哪张牌？"],{card:0});if(y==="firstCard"&&(E||M||p(/为什么|怎么了|然后|当时|感觉/)))return b("card","firstWhy","think",["讲讲愚者","你喜欢什么牌？","想猜一张牌"],{card:0});if(p(/你(好吗|今天|最近|过得|在干嘛|在做什么|心情|怎么样|累吗|会累吗|也会)|你呢$/)&&!p(/喜不喜欢|喜欢哪|喜欢的牌|喜欢什么牌|生日|墨影|猫|牌阵|怎么问|运势|运气|占卜|抽牌|失眠|睡不着/)){const j=w("me",[ha("myday"),ha("window"),"刚才在擦桌上的小铜钟。墨影听到它响，连耳朵都没抬一下。"]);return S("me",j,"cat",[j===ha("window")?"它为什么不赞成？":"摸摸墨影","我的一天有点累","你有喜欢的牌吗？"],j===ha("myday")?{pet:"paw"}:{})}if(p(/^[嗨哈喽你好呀啊在吗月见嘿早午晚上好安哇]+$|^(hello|hey|hi|来了|我来了|我回来[了啦]|我想说话了|很高兴认识你|又见面了)$/i)){const j=ha(x9(c));return S("greeting",w("greeting",[v+j,ha("tea"),ha("invite")]),"greet",["找墨影玩","对我挥挥手","先喝杯茶"])}if(p(/^(?:(?:月见|墨影|小黑|小猫|猫咪)?喵[呜嗷啊哦呀~]*)+$|^学.{0,2}猫叫/))return S("cat",w("meow",[ha("meow"),ha("oldCat")]),"cat",["让墨影看我","摸摸墨影","让它拨一次牌"],{pet:"curious"});if(p(/(猫|墨影|小黑|它|使魔)/)){if(p(/伸懒腰|伸个懒腰|伸展|走动|走两步|走一圈|跑起来|散步|走走|下地|遛弯|动起来|怎么不动|活动一下|动一动|动动看/))return S("cat",ha("stretch"),"cat",["让它休息一会儿","讲讲墨影吧","再摸摸它"],{pet:"stretch"});if(p(/睡吧|去睡|睡一会|睡会|趴好|休息|躺下|别吵醒|不要吵|别吵它/))return S("catnap",ha("nap"),"cat",["叫醒墨影","先喝杯茶","安静一会儿"],{pet:"sleep"});if(p(/叫醒|醒醒|起来了|别睡了|醒过来/))return S("cat",w("wake",[ha("wake"),ha("woke")]),"cat",["让它伸个懒腰","摸摸墨影","让它拨一次牌"],{pet:"wake"});if(p(/看我|看这|过来|你好|来这|喵|看一下|打招呼/))return S("cat",ha("ears"),"cat",["摸摸墨影","让它伸个懒腰","讲讲墨影吧"],{pet:"curious"});if(p(/绿眼|眼睛|瞳孔|为什么是绿|项链|吊坠|月牙|脖子|首饰/))return S("cat",w("eyes",[ha("moonstone"),"它眼睛的绿和桌布的绿不大一样。烛光一照，中间那一圈就像一汪浅水。"]),"cat",["让它看我","摸摸墨影","它怎么来的？"],{pet:"curious"});if(p(/性格|脾气|多大了|几岁|什么品种|公的|母的|温顺|凶吗|喜欢吃|爱吃/))return S("cat",w("nature",[ha("shy"),"它来的时候已经这么大了。多大年纪？有时看它追着光斑满屋跑，我觉得它还是只小猫。"]),"cat",["摸摸墨影","让它拨一次牌","让它伸个懒腰"],{pet:"curious"})}if(p(/拨.*牌|碰.*牌角|逗.*(猫|墨影)|[猫它].{0,4}玩|让它动|找墨影玩|让它来选/))return S("paw",w("paw",[ha("paw"),ha("tail"),ha("gold")]),"cat",["摸摸墨影","它怎么来的？","让它伸个懒腰"],{pet:"paw"});if(p(/(摸|撸|抱|亲亲|贴贴|亲近|喜欢).{0,5}(猫|它|墨影)|给它摸|摸一下|陪猫/)){const j=w("touch",[ha("purr"),ha("scritch"),ha("close")]);return S("pet",j,"pet",["再摸摸它","让它拨一次牌","让它睡一会儿"],{pet:"pet"})}if(p(/它为什么不赞成|桌布|讲.{0,2}笑话|有趣的事|逗我笑|好笑|好玩的|幽默/))return S("joke",w("joke",[ha("joke"),ha("zero"),"昨天它把“隐者”推到地毯底下。我找了一晚上，才懂什么叫隐者。"]),"cat",p7,{pet:"paw"});if(p(/黑猫.*使魔|使魔.*黑猫|(?:它|他|她|小家伙|小猫咪|小黑|墨影).{0,3}(?:是谁|叫什么|使魔)|它叫什么|猫叫什么|猫的名字|为什么叫墨影|使魔是谁|这是谁的猫/))return b("cat","name","pet",p7,{pet:"pet"});if(p(/睡觉|睡着|打盹/)&&p(/它|猫|墨影/))return S("cat",ha("lazy"),"cat",["让它睡吧","摸摸墨影"]);if(p(/让它睡|别吵醒|不要吵它|让猫睡/))return S("catnap","好，轻一点。咱们把声音放低。","idle",["喝杯茶","安静一会儿"]);if(y==="story"&&p(/哪里|哪儿|什么地方|在哪|什么位置/))return S("story","就在这张桌子的右边。那会儿牌盒还没盖上，墨影一只脚已经踩进去了。","cat",f.story%5===2?["是月亮吗？","猜不到","后来呢？"]:["后来呢？","摸摸墨影"],{pet:"curious"});if(p(/猫|墨影|使魔|讲个故事|想听个故事|说个故事|讲故事|秘密|它怎么来的|它是怎么|你们怎么|你的故事/)&&!p(/梦见|做梦/)||(E||M)&&["story","cat","pet","joke"].includes(y)||y==="story"&&f.story===2&&p(/月亮|太阳|猜不到|不(知|清楚)|什么牌|哪张牌|星星|不知道/)){const j=["story","rain","mooncard","seventh","stay"],R=f.story%j.length;f.story++,R===2&&(f.lastCard=18,f.reversed=!1);const V=R===2&&p(/月亮|月光/)&&!M;return S("story",ha(j[R]),"cat",R===4?["摸摸墨影","让它拨一次牌","换个话题"]:R===1?["是月亮吗？","猜不到","后来呢？"]:["后来呢？","摸摸墨影","它会拨牌吗？"],R===0?{pet:"pet"}:R===2?{pet:"paw",card:18,expression:V?"nod":"warm"}:R===3?{pet:"sleep"}:{})}if(y==="drink"&&f.tea==="咖啡"&&(E||A||p(/糖|黑咖啡|不加|原味/)))return b("sip",A||p(/不加|不要|黑咖啡|无糖|原味/)?"milk":"sugar","welcome",["谢谢你","有个好消息","我有点累"]);if(p(/记得.{0,6}喝|我.{0,3}点的什么|我喝的什么|杯子里是/)&&f.tea)return S("memory","给你留的是"+f.tea+"。还热着呢。","greet");if(p(/手(?:有点|很|好|太|特别|有些|冰)?(?:冷|凉)|手都冻|手冻僵/))return b("tea","coldHands","welcome",["给我一杯","想喝水","摸摸墨影"]);if(p(/喝什么|喝茶|咖啡|乌龙|红茶|花茶|杯茶|泡茶|倒一杯|给我一杯|想喝水|我也要一杯|我口渴|茶香|温水|热水|喝一杯水/)||y==="tea"&&E)return y==="tea"&&E||p(/倒一杯|我也要|给我一杯|想喝|来一杯|咖啡|温水|热水|喝一杯水/)?(f.tea=p(/咖啡/)?"咖啡":p(/水/)?"温水":"桂花乌龙",b("drink",f.tea==="咖啡"?"coffee":f.tea==="温水"?"cozy":"onecup","welcome",f.tea==="咖啡"?["一小块糖","不加糖","谢谢你"]:["谢谢你","今天有点累","你今天过得好吗？"])):b("tea","tea","welcome",["好啊，给我一杯","不用了","你喜欢什么？"]);if(p(/杯子|茶|喝|咖啡/)&&p(/谢谢|挺好|好喝|香|喜欢/)&&f.tea)return b("drink","doneTea","greet",qn);if(p(/心情好|开心|太好了|好高兴|快乐|有个好消息|成功了|很顺利|好棒|拿到.{0,6}offer|录取了|考上了|很幸福|不错|还不错|挺好/)&&!p(/生日|还不错吗|心情好差|心情好糟|心情好烦|没有那么开心|开心不|不(太|怎么|很)?开心|不快乐|一点也不|不高兴|开心不起来/))return S("happy",w("happy",[ha("happy"),"真好。给这个瞬间起个名字吧，以后想起来就知道是哪一天。","今晚的好消息，我和墨影都听见了。"]),"greet",["想记住这一刻","你呢？","再摸摸墨影"]);if(p(/谢谢|多谢|辛苦你|你辛苦|有你真好|谢啦|谢谢啦|感激|你.{0,4}温柔|好漂亮|你好美|^我?喜欢你|^我?爱你/))return S("thanks",w("thanks",[v+ha("kind"),ha("thank"),"去做自己的事吧。什么时候想聊了，再过来。"]),"greet",T);if(p(/最近|这几天|这两天|连着|天天|每晚|一直|又|总是|经常|老是/)&&p(/失眠|睡不着|睡不好|没睡好|睡不踏实|很晚才睡/))return b("sleep","badnight","listen",["只听我说就好","想听个故事","陪我安静一会儿"],{expression:"gentle"});if(p(/我想先聊聊|聊聊近况|陪我聊聊|闲聊|闲谈|^(?:来|我们|想)?聊聊天$|^聊天$|随便聊|无聊|陪陪我|陪我聊|不知道说什么|先不占卜|只想聊天/))return S("chat",w("chat",[ha("chat"),ha("spark"),ha("paint")]),"welcome",["我今天很累","想猜一张牌","说说你的故事"]);if(p(/(帮我|想|怎么|如何|能否|能不能|可以)?(整理|组织|梳理|想|改|写|变|换|提).{0,4}问题|怎么提问|怎么问|怎样问|如何问|不知道问|带去占卜|这个问题|这件事占卜|问个问题|问一个问题/)){const j=m||g;if(j||f.question){if(j){const R=f.focus===j.focus&&f.question&&!m;f.focus=j.focus,f.topic=Le[j.index],R||(f.question=j.example)}return S("prompt",`可以这样问：“${f.question}” 这句话像你想说的吗？你可以带着它去占卜，也可以先改几个字。`,"explain",["就问这个","再换个问法","我再想想"])}return S("prompt",ha("asktime"),"think",["有段感情放不下","在考虑换工作","面临两个选择"])}if(y==="prompt"&&(p(/就问这个|就这样|带我去/)||E))return S("prompt","好，我替你把这句话留在下面。点“带着问题占卜”，还可以再改。","welcome",["我想换个问法","陪我聊一会儿"]);if(p(/换个问法|换一种提问|换一种问法/)&&g)return f.question=w("rephrase",["关于"+g.focus+"，我最容易忽略的是什么？","如果只走一小步，面对"+g.focus+"我可以先做什么？",g.example]),S("prompt",`试试这句：“${f.question}”`,"explain",["就问这个","再换个问法"]);if(p(/不用逆位|不启用逆位|不要逆位|关掉逆位|取消逆位|关闭逆位|只看正位|全是正位/))return f.upright=!0,S("rules","好，从这里开始的这一次占卜先不启用逆位。想改回来，选阵时还可以调整。","explain",["讲讲星星","我想问个问题","还是启用逆位吧"],{quote:ha("straight")});if(p(/启用逆位|开启逆位|打开逆位|要正逆位|正逆位都看|还是看逆位/))return f.upright=!1,S("rules","好，这次正逆位都看。如果牌阵本身只读正位，就按它的规矩来。","greet",["去看一张牌","关系三张","我想问个问题"],{expression:"nod"});const I=j=>j.toLowerCase().replace(/[\s·，。、.,・/—-]/g,""),J=I(h),G={waite:/韦特十字|韦特经典|韦特版凯尔特/,celtic:/凯尔特十字|塞尔特十字/,one:/抽一张牌|去看一张牌|每日一牌|单张牌阵|今天的指引/,timeline:/时间牌阵|过去现在未来|时间三张/,three:/三张牌阵|现状阻碍建议/,relation3:/关系牌阵|感情三张/,branches:/二择一|二选一牌阵/,season:/四季阵/,wheel:/年轮牌阵/,houses:/十二宫牌阵/},F=Object.keys(G).find(j=>G[j].test(J)),K=xn.filter(j=>J.includes(I(j.name))).sort((j,R)=>R.name.length-j.name.length)[0]||xn.find(j=>j.id===F);if(K){const j=K.extraCount?"，另有一张指示牌":"";return S("spread",`“${K.name}”会用到${K.count}张牌${j}。${K.cue} 第一个位置是“${K.positions[0].label}”。`,"explain",["怎么提问？","想了解逆位","能补牌吗？"],{spread:K.id,quote:Ps(K.id)})}const L=h.replace(/金币|钱币/g,"星币").replace(/女教皇/g,"女祭司").replace(/倒吊人|吊人|倒挂人/g,"倒吊人").replace(/隐者/g,"隐士").replace(/钱杖/g,"权杖").replace(/(权杖|宝剑|圣杯|星币)(10|[1-9]|王牌|首牌)/g,(j,R,V)=>R+("一二三四五六七八九十"[Number(V)-1]||"一")).replace(/审判牌/g,"审判"),$=Ha.filter(j=>L.includes(j.name)||L===j.english.toLowerCase().replace(/\s/g,"")).sort((j,R)=>R.name.length-j.name.length)[0],N=p(/塔罗|牌|讲讲|了解|想听|聊聊|寓意|解释|正位|逆位|代表|象征|什么意|怎么解|什么意思|怎么看/)||!!($&&(L===$.name||L===I($.english)));if(f.lastCard!=null&&p(/我想追问这张|能多说说吗|想再问问这张/))return b("card","moreTalk","listen",["跟我的事有什么关系？","逆位呢？","再讲一张"],{card:f.lastCard});if(f.lastCard!=null&&p(/跟.{0,5}有什么关系|跟我|放在.{0,4}里|用在我身上|对我来说|联系到|跟这件事/)){const j=Ha[f.lastCard];return S("card",`我们把“${j.name}”放回${f.focus||"你现在的处境"}里。${f.reversed?j.down:j.up}`,"think",["逆位呢？","看下一张牌","换个话题"],{card:j.id})}if(f.lastCard===17&&f.history.favorite&&(p(/为什么喜欢|为什么是星星|为什么选星星|喜欢它的理由/)||y==="card"&&p(/^为什么[呀呢啊]?$/)))return b("card","whyStar","think",["逆位呢？","你第一次抽到什么牌？","再讲一张"],{card:17});if(p(/喜欢的牌|喜欢.{0,3}张牌|喜欢什么牌|最喜欢.{0,3}牌|最爱的牌/))return f.lastCard=17,f.reversed=!1,S("card",w("favorite",[ha("favorite"),ha("whyStar")]),"explain",["为什么是星星？","逆位呢？","我想了解月亮"],{card:17});const D=p(/看下一张牌|再讲一张|换一张|另一张|再介绍一张/),P=f.lastCard!==void 0&&(p(/逆位|正位|这张牌|它的含义|这张呢/)||M&&y==="card");if($&&N||D||P){const j=D?((f.lastCard??16)+1)%78:$?.id??f.lastCard;f.lastCard=j;const R=Ha[j],V=p(/逆位|倒着|反过来/)||!D&&!$&&!p(/正位|转正/)&&o.reversed;f.reversed=V;const ea=V?R.down:R.up,da=[V?"那正位呢？":"逆位呢？",g?"跟我的事有什么关系？":"再讲一张","想了解牌阵"],ya=M&&y==="card"?ea:`${R.name}${V?"逆位":"正位"}。${R.note}${zl({id:j,rev:V})}`;return S("card",ya,"explain",da,{card:j,quote:M&&y==="card"?void 0:qe(j,V)})}if(p(/能补牌|补张|加牌|追问|澄清|补牌/))return S("rules",w("extra",[ha("extraRule"),"看完本局的牌，你可以挑一个牌位。要继续问，还是补一张牌，两种只能选一种。"]),"explain",["怎样问比较好？","你会看哪些牌？","想了解牌阵"]);if(p(/逆位|正位|反过来|倒着/))return S("rules","拿“星星”来说，正位像是看见希望，逆位时可以看看自己为什么很难相信这份希望。方向改变了观察的角度，未必是坏消息。","explain",["讲讲星星","可以不用逆位吗？","想了解牌阵"]);if(p(/牌阵|用.{0,3}张|摆牌|几张牌|抽几张|选哪套/))return S("spread",ha("about"),"explain",["重要抉择怎么问？","感情怎么问？","能补牌吗？"]);if(p(/能预测|准吗|准确吗|命运|相信塔罗|真的会|一定会|算命|未来可以|能看见未来|会不会发生/))return S("rules",w("why",[ha("why"),"看到一张牌时，你是松了口气，还是希望重抽？这一瞬间的反应也很有用。"]),"listen",["你最喜欢哪张牌？","今天我有点迷茫"]);if(p(/问牌|塔罗|读牌|会看哪些牌|你能做什么|玩法|怎么开始|想占卜|算一卦|抽一张|给我抽|占卜|想抽牌|看牌|牌有多少/))return S("rules",w("rules",[ha("rule"),"比如告诉我“月亮逆位”或“讲讲愚者”，我会从画面里的小细节说起。","如果只是好奇，可以从每日一牌开始。有具体困惑，就带着问题来。"]),"explain",["讲讲愚者","月亮逆位","想了解牌阵"]);if(p(/做梦|梦见|噩梦|梦到|解梦|聊聊梦|梦境|奇怪的梦|好奇怪的梦/))return S("dream",w("dream",[ha("dream"),"如果这个梦是一张画，你觉得哪个地方最亮？",ha("interpret")]),"think",["醒来很难过","很奇怪的梦","我想换个话题"]);if(p(/你.{0,4}(想起谁|想念谁|想谁|会想念|会想家)/))return S("room","有时会想起教我看牌的人。她总把茶泡得很浓，一杯能从午后喝到天黑。你呢，刚才想到谁了？","think",["你第一次抽到什么牌？","我想喝茶","我想静一静"]);if(p(/音乐|听琴|想听歌|什么歌|唱歌|听歌|曲子/))return b("room","listenSong","think",["我喜欢雨声","说说墨影","想听个故事"]);if(p(/花香|花朵|干花|书房|花瓣|你读什么书/))return b("room","turn","think",["你和墨影的故事","你喜欢什么？"]);if(p(/喜欢什么|兴趣|爱好|喜欢做什么|天气|月亮吗|窗外|下雨|星空|夜空|今晚|雨声|桂花|书房|占卜室|蜡烛/))return S("room",w("room",[ha("garden"),"我最爱屋里这面星盘。看得久了，总觉得自己烦恼的事也可以离远一点看。",ha("turn"),ha("listenSong")]),"think",["我想喝茶","你和墨影的故事","聊聊近况"]);if(y==="birthday"&&(E||p(/愿|许好了/)))return b("moment","quietly","greet",["谢谢你","摸摸墨影","我想问个问题"],{expression:"warm"});if(p(/birthday|生日/))return S("birthday",v+ha("wish"),"greet",["我想许个愿","谢谢你","我想问个问题"]);if(p(/想说说发生的事|心里有点乱|心里很乱|有点乱|一团乱|乱七八糟/))return S("tangle",w("tangle",[ha("hear"),"如果现在先拿起一根线，你想从哪一头理起？","慢一点。我们先只看今天发生的事，好吗？"]),"listen",["只听我说就好","帮我整理问题","安静一会儿"]);if(p(/不被尊重|不尊重我|太过分了|不在乎我|越界/))return S("hurt","听着很不好受。如果让对方再来一次，你希望他换成怎样的说法或做法？","listen",["只听我说就好","想换个话题"]);if(p(/说完了|讲完了|说到这吧/))return S("thanks",v+ha("done"),"greet",["整理成问题","先不想了","换个话题"]);if(p(/先不想了|先不提了/))return S("pause",ha("now"),"idle",["喝杯茶","安静一会儿"]);if(p(/孤单|孤独|想家|寂寞|没有人陪|没人理解|没人懂|没人理|想念/))return S("alone",w("alone",[v+"我在这里。今天什么时候最希望身边能坐着一个人？",ha("pocket"),"你想有人听你把话讲完，还是更想听一句“我明白”？"]),"listen",["只听我说就好","陪我安静一会儿","摸摸墨影"]);if(p(/别给建议|听我说|只想倾诉|不想听建议|只想说|愿意听/))return b("listening","listen","listen",["陪我安静一会儿","我还想说"]);if(p(/睡不着|失眠|熬夜|很困|凌晨|不想睡|困了/))return S("sleep",w("sleep",[...c>20||c<5?[ha("sleepy")]:[],"夜里安静下来，白天没来得及想的事，有时会一起跑出来。现在最吵的那个念头是什么？",ha("wait")]),"listen",["我有点焦虑","想听个故事","晚安"]);if(p(/不舒服|难过|伤心|哭|不[太怎么]*开心|低落|心情不好|心情很差|失落|心碎|好痛苦|委屈|伤心|沮丧|心烦|心里堵|不快乐|糟糕|过得不好|很差|心情差|心情糟|心情好差|心情好糟/))return f.focus||(f.focus="最近的心情",f.topic=Le[4],f.question="我眼下最需要被照顾的感受是什么？"),S("hurt",w("hurt",[ha("hurt"),v+"我还在。你愿意从今天心里最堵的那一刻讲起吗？","今天不用急着开心起来。把没说完的那句话留在这里也可以。"]),"listen",["想说说发生的事","听我说就好","摸摸墨影"]);if(p(/焦虑|压力|害怕|紧张|担心|恐惧|心慌|不安|发愁|想太多|慌|很怕|怕失败|心乱/)&&!s6.some(j=>j.match.test(h)))return S("fear",w("fear",["我们先把最担心的结果说出来。它已经发生了，还是你在脑子里反复预演？","我会把已经确定的事，和“万一……”后面那串念头分开。哪边占得多一点？",ha("cloud")]),"think",["怕自己做不好","最近工作压力大","我想静一静"]);if(p(/累|疲惫|疲倦|辛苦|不想动|倦怠|没劲|没力气|耗尽|忙死|好忙|撑不住/)&&!m)return S("tired",w("tired",[ha("sigh"),"今天已经花了这么多力气，晚上就不必再给自己布置任务了。","如果可以把一件事推到明天，你想先放下哪件？"]),"listen",["工作让我很累","心里有点乱","陪我坐一会儿"]);if(p(/生气|气死|愤怒|抓狂|气愤|好烦|讨厌|烦死|烦躁/))return S("angry",w("angry",[ha("cross"),"如果把对方做的事和碰到的底线分开，你最想让对方知道哪一条？"]),"topic",["就是觉得不被尊重","想换个话题","让我静一静"]);if(m&&!E&&!M){const j=m.focus===f.focus;return f.focus=m.focus,f.topic=Le[m.index],f.next=s,f.question=k?s:m.example,S("subject",w("open"+f.focus,j?m.next:m.open),j?"think":"listen",["再说一点","帮我整理问题","我只想说说"])}if(g&&(E||M||["subject","memory","next"].includes(y))&&!A){const j=!M&&!E&&s.length>2&&s.length<=40?"“"+oo(s)+"”。":"";return j&&(f.next=s,k&&(f.question=s)),S("next",j+w("next"+g.focus,g.next.concat([g.example])),"think",["整理成问题","我再想想","换个话题"])}if(y==="listening")return S("listening",w("listening",[ha("nod"),"你可以接着讲，我不急着给你出主意。",ha("company")]),"listen",["我说完了","安静一会儿"]);if(A)return S("no",w("no",["嗯，不勉强。换个话题，还是在这里歇一会儿？",ha("answerNo")]),"listen",["换个话题","安静一会儿"]);if(E||M||p(/怎么办|然后|我不知道|不知道|不确定|我想想|再想想|慢慢想/)){const j=y==="tired"?"刚才说的那份累":y==="hurt"?"让你难过的事":y==="dream"?"这个梦":f.focus||qh[f.turns%2];return S("reflect",w("reflect",[`关于${j}，你更想有人听你说，还是想一起理一理？`,ha("daylight"),ha("shade")]),"listen",["听我说就好","帮我整理问题","讲个故事"])}const ia=s.replace(/^(我觉得|我想说|我想知道|就是|最近|其实|我想聊聊|我想聊|我今天)/,"").replace(/[!！。？，~～]+$/g,"");return p(/^(不对|你没听懂|不是这个意思|你说错了|答非所问|什么意思|没看懂|听不懂|我不是这个意思)/)?S("wrong","可能是我理解偏了。你想让我多听一点的是哪一部分？","listen",["换个话题","只听我说就好"]):S("open",w("fallback",[`${v}你提到“${oo(ia||s,19)}”。这件事里，你最想先聊哪个部分？`,"我还不太清楚前面发生了什么。你愿意从一个具体的场景讲起吗？",ha("wonder"),"这句话我没有完全听懂。你可以换个说法，或者我们聊点别的。"]),"listen",["只听我说就好","帮我整理问题","换个话题"])}const Ll=document.querySelector('meta[name="moon-reader"]'),u6=Ll?.content&&Ll.dataset.token&&/^https?:$/.test(location.protocol)?Ll.content:"";async function _h(l,o){if(!u6||!Ll)throw Error("Not configured");const c=l.slice(-7).map(h=>({role:h.who==="you"?"user":"assistant",text:h.line.slice(0,300)}));c[0]?.role!=="user"&&c.shift();const s=await fetch("/api/chat",{method:"POST",body:JSON.stringify({messages:c}),headers:{"Content-Type":"application/json","X-Moon-Reader":Ll.dataset.token||""},credentials:"omit",redirect:"error",signal:o,cache:"no-store"});if(!s.ok)throw Error("Unavailable");const u=await s.json();if(typeof u.text!="string"||!u.text.trim()||u.text.length>300)throw Error("Empty response");return u.text.trim()}var Oh=qc();function Dh({began:l,music:o,done:c}){const s=Q.useRef(null),u=Q.useRef(null),h=document.getElementById("room");return Q.useLayoutEffect(()=>{const f=s.current;if(!f||!h)return;const y=document.getElementById("breathe");let g=0,m=-1e3,k=-1e3,v=0;o&&(u.current??=new Audio("./room/palm.mp3"));const w=S=>{if(C.began!==l||C.action!=="five"||C.still||C.hidden||S>C.quietUntil||S>vt.hitAt+640){f.hidden=!0;return}const b=Number.isFinite(vt.hitAt),p=b||Us(S)&&!h.hasAttribute("data-typing")&&!!y&&getComputedStyle(y).opacity==="1";p&&!b&&(Math.abs(vt.x-m)>4||Math.abs(vt.y-k)>4||Math.abs(vt.size-v)>1)&&(m=vt.x,k=vt.y,v=vt.size,f.style.left=m.toFixed(2)+"px",f.style.top=k.toFixed(2)+"px",f.style.width=f.style.height=v.toFixed(1)+"px"),f.hidden===p&&(f.hidden=!p),g=requestAnimationFrame(w)};return f.hidden=!0,g=requestAnimationFrame(w),()=>cancelAnimationFrame(g)},[l,h,o]),h?Oh.createPortal(d.jsxs("button",{type:"button",className:"palm-contact",ref:s,"aria-label":"和月见击掌","aria-description":"点掌心，或直接按回车键","aria-keyshortcuts":"Enter",onClick:f=>{if(C.began!==l||!k8())return;const y=f.currentTarget;y.disabled=!0,y.dataset.landed="1";const g=u.current;o&&g&&(g.volume=.61,g.currentTime=0,g.play().catch(()=>{})),c()},children:[d.jsx("i",{"aria-hidden":"true"}),d.jsx("span",{"aria-hidden":"true",children:"击掌"})]}),h):null}function Rh(l,o){if(!l.turns)return o&&["watch","curious","knead"].includes(o)?{take:"withyou",motion:"cat",label:"替我摸摸",answer:"好呀，替我摸摸墨影"}:{take:"tea",motion:"greet",label:"来一杯",answer:"好呀，给我一杯茶"};if(l.kind==="story"&&l.story%5===3)return{take:"lamp",motion:"cat",label:"后来呢？",answer:"后来呢？"};if(l.kind==="card"&&l.lastCard!=null)return{take:"more",motion:"listen",label:"联系到我的事",answer:"跟我的事有什么关系？"};if(l.kind==="subject"||l.kind==="next")return{take:"softly",motion:"think",label:"一起整理问题",answer:"帮我整理问题"};if(l.kind==="chat"||l.kind==="greeting"||l.kind==="name"||l.kind==="sip")return{take:"paint",motion:"present",label:"想猜一张牌",answer:"想猜一张牌"}}function Uh(l,o,c,s,u){const[h,f]=Q.useState(),y=Q.useRef({at:-1e5,count:0,turn:-1}),g=Q.useRef({voice:c,show:u,p:o});g.current={voice:c,show:u,p:o};const m=o.asides&&!s&&!l.quiet;Q.useEffect(()=>{(!o.asides||l.quiet)&&f(void 0)},[o.asides,l.quiet]),Q.useEffect(()=>{if(!m||h||c.status!=="idle"||l.turns===y.current.turn||y.current.count>=2)return;const v=Math.max(l.turns?24200:17800,63e3-(performance.now()-y.current.at)),w=window.setTimeout(()=>{const S=performance.now(),b=g.current;if(document.hidden||C.hidden||C.quiet||C.phase!=="talk"||b.voice.status!=="idle")return;const p=document.querySelector("#talk-message");if(!p||p.value.trim()||document.activeElement===p||window.getSelection()?.toString()||S-C.kittyTouch<9700||S-C.lastInput<4200)return;const E=document.querySelector(".kitty[data-active=true]"),A=Rh(l,E?.dataset.state);A&&(y.current={at:S,count:y.current.count+1,turn:l.turns},f(A),Xe(A.motion==="cat"?void 0:"curious"),Qa(A.motion),b.p.voice?b.voice.play({text:ha(A.take)},!0):b.voice.mime(ha(A.take)),requestAnimationFrame(b.show))},v);return()=>clearTimeout(w)},[l,m,h,c.status]);function k(v){const w=/^(?:好[的呀啊吧哇]?|是[啊的]?|行啊?|可以[呀啊]?|嗯+|想|麻烦你了|来吧|要)[.。！!，,～~]*$/.test(v);return f(void 0),w&&h?h.answer:v}return{line:h,interpret:k}}const Bh=/^(name|nickname|act|guess|listening|safety|quiet|private|card|spread|rules|story|joke|cat|catnap|paw|pet|prompt|identity|memory|farewell)$/,Hh={happy:"warm",intro:"warm",greeting:"warm",thanks:"warm",birthday:"warm",joke:"warm",me:"warm",listening:"gentle",alone:"gentle",tired:"gentle",tangle:"gentle",hurt:"gentle",fear:"gentle",sleep:"gentle",angry:"gentle",dream:"curious",room:"curious",subject:"curious",open:"curious",memory:"warm",drink:"warm"},so=Nh();function Lh({voice:l,prefs:o,modal:c,back:s,openCard:u,ask:h,begin:f,update:y}){const[g,m]=Q.useState(Ch),[k,v]=Q.useState(so),[w,S]=Q.useState([{who:"moon",line:so.text}]),[b,p]=Q.useState(""),[E,A]=Q.useState(!1),[M,T]=Q.useState(!1),[q,O]=Q.useState(!1),[_,H]=Q.useState(!1),[U,Y]=Q.useState(!1),[I,J]=Q.useState(0),[G,F]=Q.useState(0),K=Q.useRef(0),L=Q.useRef(null),$=Q.useRef(null),N=Q.useRef(null),D=Q.useRef([]),P=Q.useRef({voice:l,prefs:o,modal:c}),ia=Q.useRef(!0),j=Q.useRef(!0);P.current={voice:l,prefs:o,modal:c};const R=w.length===1&&!E,V=g.kind==="safety",ea=g.upright===void 0?void 0:!g.upright,da=!!g.question&&!V,ya=l.status!=="idle"&&l.saying===(w[I]?.quote||w[I]?.line);function ma(){L.current&&(L.current.scrollTop=L.current.scrollHeight),T(!1)}const ka=Uh(g,o,l,!!b.trim()||c||E||q||M||_,()=>{j.current&&(J(-1),ma())});Q.useLayoutEffect(()=>{j.current&&ma()},[w,E,_,q]),Q.useEffect(()=>{const na=$.current;na&&(na.style.height="auto",na.style.height=Math.min(na.scrollHeight,Math.max(55,innerHeight*.147))+"px")},[b]),Q.useEffect(()=>{const na=window.setTimeout(()=>{document.hidden||N.current||P.current.modal||!ia.current||(P.current.prefs.voice?P.current.voice.play({text:so.text}):P.current.voice.mime(so.text))},410);return()=>{clearTimeout(na),N.current?.abort(),N.current=null,D.current=[]}},[]),Q.useEffect(()=>{const na=window.visualViewport,xa=document.getElementById("room"),ja=()=>{if(!na||na.scale>1.1)return;const Ca=Math.max(0,innerHeight-na.height-na.offsetTop);xa.style.setProperty("--keyboard",Math.round(Ca)+"px"),xa.toggleAttribute("data-typing",Ca>90),!M&&L.current&&ma()};return ja(),na?.addEventListener("resize",ja),na?.addEventListener("scroll",ja),()=>{na?.removeEventListener("resize",ja),na?.removeEventListener("scroll",ja),xa.style.removeProperty("--keyboard"),xa.removeAttribute("data-typing")}},[M]),Q.useEffect(()=>{if(!(c||!g.quiet||E))return C.quiet=!0,C.quietUntil=performance.now()+36e5,document.querySelector(".kitty[data-active=true]")?.dispatchEvent(new Event("settle")),()=>{C.quiet=!1,C.quietUntil=performance.now()}},[g.quiet,c,E]);function wa(na,xa=!0,ja=""){const{voice:Ca,prefs:pa,modal:Oa}=P.current;if(document.hidden||Oa)return;const Ja=na.pet&&pa.familiar,at=Ja&&document.querySelector(".kitty[data-active=true][data-roaming=true]"),dt=na.expression||Hh[ja];Xe(dt),Qa(Ja?na.pet==="pet"&&!at?"pet":"cat":na.motion==="pet"||na.motion==="cat"?"greet":na.motion,void 0,dt==="wave"?2:0),na.motion==="five"&&!C.still&&F(C.began),!Ja&&(na.card!==void 0||na.spread)&&requestAnimationFrame(()=>{const Fa=document.querySelector(".line-moon:last-child .talk-card,.line-moon:last-child .talk-spread");Fa&&!C.hidden&&Qa("present",Fa)}),Ja&&document.querySelector(".kitty[data-active=true]")?.dispatchEvent(new CustomEvent("visit",{detail:na.pet}));const ht=na.quote||na.text;xa&&pa.voice?Ca.play({text:ht},!0):xa&&Ca.mime(ht)}function Aa(){const{prefs:na,voice:xa}=P.current,ja=K.current++,Ca=ja%3===2&&na.familiar?"fiveCat":ja%2?"fiveAgain":"fiveDone",pa=ha(Ca);xa.stop();const Oa=w.concat({who:"you",line:"击掌！"},{who:"moon",line:pa});j.current=!0,S(Oa),J(Oa.length-1),v({text:pa,take:Ca,motion:"greet",expression:"smile",next:["再击一次掌","对我眨眨眼","摸摸墨影"]}),na.voice?xa.play({text:pa},!0):xa.mime(pa)}async function za(na,xa=!1){const ja=r6(na);if(!ja||N.current||c)return;F(0),l.stop(),Xe(),ia.current=!1,O(!1),Y(!1),xa&&(p(""),(document.getElementById("room")?.hasAttribute("data-typing")||innerWidth<=850&&navigator.maxTouchPoints>0)&&$.current?.blur()),j.current=!0;const Ca={who:"you",line:ja},{answer:pa,memory:Oa}=c6(ka.interpret(ja),g);Oa.quiet&&document.querySelector(".kitty[data-active=true]")?.dispatchEvent(new Event("settle")),Oa.kind==="act"&&C.still&&(pa.text=matchMedia("(prefers-reduced-motion:reduce)").matches?"现在跟随设备设置减少了动作。想看我动起来，可以在系统里恢复动画。":"画面现在静止着。打开体验设置里的“动态效果”，再试试吧。",pa.expression=void 0,pa.motion="idle",pa.take=void 0,pa.next=["想听个故事","想猜一张牌","我想问个问题"]),pa.pet==="pet"&&pa.text.includes("打呼噜")&&!o.music&&(pa.text=ha("close")),pa.pet&&document.querySelector(".kitty[data-active=true][data-roaming=true]")&&(pa.pet==="pet"&&Oa.kind==="pet"&&(pa.text=ha("returnCat")),pa.pet==="paw"&&Oa.kind==="paw"&&(pa.text=ha("returnPaw")),pa.pet==="stretch"&&(pa.text="它已经站起来啦，瞧那条尾巴。"));const Ja=w.concat(Ca),at=new AbortController;N.current=at,S(Ja),A(!0),Qa("listen");const dt=_&&!Bh.test(Oa.kind);let ht=!1;const Fa=window.setTimeout(()=>at.abort(),24e3),Et=new Promise(Kt=>window.setTimeout(Kt,C.still?30:Math.min(870,340+ja.length*13)));if(dt)try{const Kt=await _h([...D.current,Ca],at.signal);pa.text=Kt,ht=!0,D.current=[...D.current,Ca,{who:"moon",line:Kt}].slice(-6)}catch{N.current===at&&(Y(!0),H(!1),D.current=[])}if(clearTimeout(Fa),await Et,N.current!==at)return;N.current=null;const qt={who:"moon",line:pa.text,card:pa.card,rev:Oa.reversed,spread:pa.spread,live:ht,quote:pa.quote},Qe=Ja.concat(qt);m(Oa),v(pa),A(!1),S(Qe),J(Qe.length-1),wa(pa,!Oa.quiet,Oa.kind)}function $a(na,xa){if(ia.current=!1,I===xa&&ya){l.stop();return}J(xa),xa===w.length-1?wa(k,!1,g.kind):Qa(na.card==null?"speak":"explain"),l.play({text:na.quote||na.line})}function va(na){D.current=[],O(!1),H(na),Y(!1)}return d.jsxs("section",{"aria-label":"与月见闲谈",className:"parlor rise"+(R?" first-line":""),"data-kind":g.kind||"greeting",children:[!!G&&!E&&!c&&o.motion&&d.jsx(Dh,{began:G,music:o.music,done:Aa},G),d.jsxs("div",{className:"parlor-head",children:[d.jsxs("button",{className:"textbutton",onClick:s,children:[d.jsx(qi,{}),"结束闲谈"]}),u6?d.jsxs("button",{className:"textbutton",disabled:E,onClick:()=>_?va(!1):O(!q),children:[d.jsx(Wc,{}),_?"关掉 AI 闲谈":"开启 AI 闲谈"]}):d.jsx("small",{children:"本地闲谈 · 结束即清空"})]}),q&&d.jsxs("div",{className:"ask-chat",children:[d.jsxs("p",{children:["开启后，你发送的闲聊内容和最近三轮 AI 闲聊将交给 ",u6," 回应。不会补发之前的本地对话。摸猫、查牌和整理问题仍在本地完成。"]}),d.jsxs("div",{className:"actions",children:[d.jsx("button",{className:"btn",onClick:()=>va(!0),children:"同意开启"}),d.jsx("button",{className:"textbutton",onClick:()=>O(!1),children:"只在本地聊"})]})]}),U&&d.jsx("small",{role:"status",children:"没有收到 AI 回应，已切回本地闲谈。"}),d.jsxs("div",{className:"conversation",children:[d.jsxs("div",{className:"talk-log",ref:L,role:"log","aria-relevant":"additions","aria-label":"闲谈内容",tabIndex:0,onScroll:na=>{const xa=na.currentTarget,ja=xa.scrollTop+xa.clientHeight<xa.scrollHeight-42;j.current=!ja,T(ja)},children:[w.map((na,xa)=>d.jsxs("div",{className:"line-"+na.who,children:[na.who==="moon"&&d.jsxs("div",{className:"speaker",children:[d.jsx(Qc,{size:17,strokeWidth:1.25}),"月见",na.live&&d.jsx("small",{children:"AI"}),d.jsx("button",{className:"line-voice",disabled:E,type:"button",title:ya&&I===xa?"停止朗读":na.quote||Wi(na.line)?"听月见说":"用设备朗读","aria-label":ya&&I===xa?"停止朗读":"朗读第"+(xa/2+1)+"句",onClick:()=>$a(na,xa),children:ya&&I===xa?d.jsx(Zc,{size:16}):d.jsx(_i,{size:17})})]}),d.jsxs("div",{className:"line-content",children:[na.card!==void 0&&d.jsxs("button",{onClick:()=>u(na.card,na.rev),className:"talk-card",title:"查看动态牌面与牌义",children:[xa===w.length-1?d.jsx(lo,{id:na.card,rev:na.rev,prefs:o,enabled:!c}):d.jsx("img",{src:Gt(na.card),alt:Ha[na.card].name+(na.rev?"逆位":"正位"),style:{transform:na.rev?"rotate(180deg)":void 0}}),d.jsx(Rc,{size:14})]}),d.jsxs("p",{children:[na.who==="you"&&d.jsx("span",{className:"you",children:"你"}),na.line,na.quote&&d.jsxs("span",{className:"talk-verse","data-reading":ya&&I===xa,children:["“",na.quote,"”"]})]})]}),na.spread&&d.jsxs("button",{className:"talk-spread",type:"button",onClick:()=>h(g.topic,g.question,na.spread,ea),children:[d.jsx(F0,{form:{...bn("free",o.reverse),spreadId:na.spread},tiny:!0}),d.jsxs("span",{children:["选用",yt(na.spread).name,g.question&&d.jsx("small",{children:"带上刚才整理的问题"})]}),d.jsx(h0,{size:16})]})]},xa)),ka.line&&!E&&o.asides&&d.jsxs("div",{className:"afterthought",role:"status",children:[d.jsxs("div",{children:[d.jsx(Qc,{size:15,"aria-hidden":"true"}),d.jsx("span",{children:ha(ka.line.take)})]}),d.jsxs("button",{type:"button",className:"textbutton",onClick:()=>za(ka.line.answer),children:[ka.line.label,d.jsx(h0,{size:14})]})]}),E&&d.jsxs("div",{className:"thinking",role:"status","aria-label":"月见在听",children:[d.jsx("i",{}),d.jsx("i",{}),d.jsx("i",{})]})]}),M&&d.jsxs("button",{type:"button",className:"newest",onClick:()=>{j.current=!0,ma()},children:["回到最新 ",d.jsx(Uc,{size:15})]})]}),d.jsxs("div",{className:"talk-controls",children:[k.next.length>0&&d.jsx("div",{className:"quick-replies","aria-label":"接着聊",children:k.next.map(na=>d.jsx("button",{type:"button",disabled:E,onClick:()=>za(na),children:na},na))}),!o.familiar&&k.pet&&d.jsxs("button",{type:"button",className:"textbutton recall-cat",onClick:()=>{y({familiar:!0}),requestAnimationFrame(()=>wa(k,!1))},children:["请墨影过来 ",d.jsx(h0,{})]}),d.jsxs("div",{className:"talk-input",children:[d.jsx("textarea",{id:"talk-message",name:"talk-message",rows:1,enterKeyHint:"send",autoComplete:"off",maxLength:180,placeholder:g.quiet?"想说话时，我就在这里。":_?"写给月见 · AI 闲谈已开启":"和月见说点什么…",ref:$,"aria-label":"和月见说点什么",value:b,onChange:na=>p(na.target.value),onKeyDown:na=>{na.nativeEvent.isComposing||na.keyCode===229||(na.key==="Enter"&&!na.shiftKey&&(na.preventDefault(),!b.trim()&&G?document.querySelector(".palm-contact:not([hidden]):enabled")?.click():za(b,!0)),na.key==="Escape"&&$.current?.blur())}}),b.length>=150&&d.jsxs("small",{children:[b.length,"/180"]}),d.jsx("button",{"aria-label":"发送",title:"发送",disabled:E||!r6(b),onClick:()=>za(b,!0),children:d.jsx(Fc,{size:19})})]}),!V&&d.jsxs("div",{className:"parlor-foot",children:[d.jsx("button",{type:"button",className:"textbutton",onClick:()=>f("daily",ea),children:"每日一牌"}),d.jsx("i",{}),d.jsxs("button",{type:"button",className:"textbutton ask-from-chat",disabled:E,title:da?g.question:void 0,onClick:()=>h(g.topic,g.question,void 0,ea),children:[da?"带着问题占卜":"去问一个问题",d.jsx(Rc,{})]})]})]})]})}const Yh={library:"塔罗牌典",atlas:"牌阵图谱",journal:"占卜手记",settings:"体验设置",menu:"月见塔罗",leave:"离开本次占卜？",save:"保存手记",extra:"澄清一次",swap:"改用新的牌阵？",restart:"重新占卜？",card:"牌义与象征"},f6=["相遇","提问","选阵","洗牌","抽牌","解读","回望"];function Xh(l,o,c){if(!o&&l==="talk")return{text:""};if(!o)return l==="home"?{text:_9,clip:0}:l==="question"?{text:ha("question")}:{text:Ps(c.spreadId)};switch(o.phase){case"shuffle":return{text:ha("shuffle")};case"cut":return{text:ha("cut")};case"draw":return{text:ha("draw")};case"extra":return{text:ha("extra")};case"reveal":return{text:ha("reveal")};case"read":{const s=V0(o)[o.shown-1],u=o.selected.find(h=>h.pos===s);return{text:qe(u.id,u.rev)}}case"summary":{const s=_s(o);return{text:s.extra?.response||s.summary+s.action}}}}function Gh(){const[l,o]=Q.useState(r8),[c,s]=Q.useState(()=>l.recover?u8():null),[u,h]=Q.useState("home"),[f,y]=Q.useState(""),[g,m]=Q.useState(0),[k,v]=Q.useState(()=>c||bn("free",l.reverse)),[w,S]=Q.useState(null),[b,p]=Q.useState(""),[E,A]=Q.useState(""),[M,T]=Q.useState(null),[q,O]=Q.useState(!1),[_,H]=Q.useState(""),[U,Y]=Q.useState([]),[I,J]=Q.useState(!0),[G,F]=Q.useState(""),K=Q.useRef(0),L=Q.useCallback(Sa=>{clearTimeout(K.current),F(Sa),K.current=window.setTimeout(()=>F(""),3200)},[]),$=c,N=$?.phase||u,D={home:0,meeting:0,talk:7,question:1,spread:2,shuffle:3,cut:3,draw:4,extra:4,reveal:5,read:5,summary:6}[N],P=N+"-"+($?.key||"")+"-"+($?.shown||0)+"-"+($?.extra?1:0)+"-"+k.spreadId,ia=!!w,j=w==="extra"||w==="save";S9(D,l,ia&&!j),Q.useEffect(()=>S8(N),[N]);const R=Q.useMemo(()=>N==="meeting"?c7(g):Xh(u,$,k),[P,g]),V=k9(R,P+(N==="meeting"?g:""),l.voice&&!(N==="home"&&f)||N==="meeting",l.rate,ia,L);Q.useEffect(()=>{if(N!=="home"){y("");return}if(!f||f==="quiet"||document.hidden||(Qa("finish"),Xe("warm"),!l.asides))return;const Sa=ha(f);l.voice?V.play({text:Sa},!0):V.mime(Sa,!0)},[N,f]);const[ea,da]=Q.useState(),ya=$&&ea?.scope===i6($)?ea:void 0,ma=Q.useMemo(()=>$?.phase==="summary"?{..._s($),insight:ya?.text,privateInsight:ya?.private}:null,[$,ya]),ka=U.find(Sa=>$?.key===Sa.key),wa=!!(ka&&ma&&(!!ka.extra!=!!ma.extra||(!ya?.private||ka.withQuestion)&&ma.insight&&ka.insight!==ma.insight)),Aa=ka&&!wa,{offer:za,remark:$a}=T9(N,l,V,ia,$,!!Aa);Q.useEffect(()=>{if(!j)return;const Sa=window.setTimeout(()=>{if(!document.hidden&&(Qa(w==="extra"?"listen":"greet"),w==="extra"&&l.asides)){const La=ha("more");l.voice?V.play({text:La},!0):V.mime(La)}},240);return()=>clearTimeout(Sa)},[w,l.asides,l.voice]);const va=Sa=>s(La=>La&&Oi(La,Sa)),na=Q.useCallback(async()=>{try{Y(await d8()),J(!0)}catch{J(!1)}},[]);Q.useEffect(()=>(na(),$&&L("已接着上次的进度继续"),addEventListener("focus",na),()=>removeEventListener("focus",na)),[]),Q.useEffect(()=>{if(!l.music)return;const Sa=()=>{document.hidden||window.SalonSound?.set(!0)};Sa();const La=["touchend","click","keydown"];for(const mt of La)window.addEventListener(mt,Sa,!0);return()=>{for(const mt of La)window.removeEventListener(mt,Sa,!0);window.SalonSound?.set(!1)}},[l.music]),Q.useEffect(()=>{!ru(l.recover?$:null)&&$&&l.recover&&L("浏览器不允许暂存，刷新将结束牌局")},[$,l.recover]),Q.useEffect(()=>{document.querySelector(".stage")?.scrollTo(0,0),document.querySelector(".side")?.scrollTo(0,0),document.querySelector(".reveal-screen")?.scrollTo(0,0)},[N,$?.shown,$?.extra]),Q.useEffect(()=>{if(!$?.extra)return;document.querySelector(".extra-response")?.scrollIntoView({block:"center"})},[$?.extra]);const xa=Sa=>{if(Sa.music!==void 0&&!window.SalonSound?.set(Sa.music)&&Sa.music){L("此设备暂时无法播放音乐");return}const La={...l,...Sa};o(La),!$&&Sa.reverse!==void 0&&v(mt=>({...mt,reverse:La.reverse})),c8(La)||L("偏好仅本次打开时生效")};async function ja(Sa,La){try{return await h8(Sa,La),await na(),!0}catch{return L("手记未能保存，请检查浏览器存储空间和权限。"),!1}}function Ca(){V.stop(),S(null),T(null),O(!1),A(""),p("")}function pa(Sa){Ca(),S(Sa),Sa==="journal"&&na()}function Oa(Sa){T(Sa),w||S("card")}function Ja(Sa=!1){if(N==="talk"){const La=document.querySelector(".parlor")?.dataset.kind;y(La&&["quiet","safety","farewell"].includes(La)?"quiet":"bye")}else Sa||w==="restart"?y("quiet"):N==="summary"&&y("finish");Ca(),s(null),da(void 0),h("home"),v(bn("free",l.reverse)),ru(null)}function at(){$?$.phase==="summary"&&Aa?Ja():S("leave"):u!=="home"?Ja():Ca()}function dt(){if($?.phase==="extra"){va({type:"cancelExtra"});return}if($?.phase==="shuffle"&&!$.round){s(null),h($.mode==="daily"?"home":"spread");return}if($){at();return}u==="spread"&&k.mode==="topic"?h("question"):Ja()}Q.useEffect(()=>{const Sa=La=>{w||La.isComposing||La.target instanceof HTMLInputElement||La.target instanceof HTMLTextAreaElement||La.target instanceof HTMLSelectElement||La.key==="Escape"&&N!=="home"&&!document.fullscreenElement&&dt()};return addEventListener("keydown",Sa),()=>removeEventListener("keydown",Sa)});function ht(Sa,La=l.reverse){const mt=bn(Sa,La);Zt("step"),v(mt),Sa==="daily"&&s(lu(mt)),Sa==="topic"&&h("question"),Sa==="free"&&(h("spread"),pa("atlas"))}function Fa(){Zt("step"),h("talk")}function Et(Sa,La,mt,kt=l.reverse){const Jt=bn(mt&&!Sa?"free":"topic",kt);v({...Jt,spreadId:mt||Jt.spreadId,topic:Sa,question:La.slice(0,180)}),h(mt?"spread":"question"),Zt("step")}function qt(Sa){const La=!$&&(u==="spread"||u==="question"&&k.topic)?k:bn("free",l.reverse);Ca(),s(null),da(void 0),v({...La,spreadId:Sa}),h("spread")}async function Qe(Sa,La){if(!$||!ma)return;const mt=f8($,ka,La,Sa,ya);await ja([mt])&&(Zt("save"),Ca(),L(ka?"手记已更新":"已保存到占卜手记"))}const Kt=w==="library"&&M!==null?()=>T(null):w==="atlas"&&E?()=>A(""):w==="journal"&&M!==null?()=>T(null):w==="journal"&&b?()=>p(""):void 0;Q.useEffect(()=>{if(window.MoonseerAndroid)return window.moonseerBack=()=>w?((Kt||Ca)(),!0):N==="home"?!1:(dt(),!0),()=>{delete window.moonseerBack}});const Ze=M!==null&&(w==="card"||w==="journal")?(w==="journal"?U.find(Sa=>Sa.key===b)?.details:$?.selected)?.find(Sa=>Sa.id===M)?.rev||(w==="journal"?U.find(Sa=>Sa.key===b):$)?.extra?.card?.id===M&&(w==="journal"?U.find(Sa=>Sa.key===b):$)?.extra?.card?.rev:!1,_n=w&&(["library","atlas","card","journal"].includes(w)?"wide":w==="settings"?"medium":j?"consult":"small");return d.jsxs("div",{id:"room","data-phase":N,"data-view":D,children:[d.jsx(j9,{dress:!eo||N==="meeting"}),d.jsx(z9,{}),d.jsx("div",{id:"dealer","aria-hidden":"true"}),d.jsx(Ah,{phase:N,show:l.familiar,music:l.music&&!ia,voice:V,speak:za}),(N==="home"||N==="talk")&&!ia&&d.jsx(ah,{home:N==="home",readAloud:l.voice,voice:V,chat:Fa},N),d.jsx($9,{home:at,prefs:l,toggle:Sa=>xa({[Sa]:!l[Sa]}),go:pa,notify:L}),d.jsxs("main",{className:"stage","aria-label":u==="talk"&&!$?"与月见闲谈":f6[D],children:[!$&&u==="home"&&d.jsx(D9,{voice:V,remark:$a,chat:Fa,choose:ht,meet:()=>{m(0),h("meeting")}}),!$&&u==="talk"&&d.jsx(Lh,{voice:V,prefs:l,modal:ia,openCard:(Sa,La)=>{O(!!La),Oa(Sa)},back:()=>Ja(),ask:Et,begin:ht,update:xa}),!$&&u==="meeting"&&d.jsx(W9,{voice:V,part:g,choose:m,back:()=>Ja()}),!$&&u==="question"&&d.jsx(R9,{form:k,set:v,offer:za,next:Sa=>{v(Sa),h("spread"),Zt("step")}}),!$&&u==="spread"&&d.jsx(U9,{form:k,set:v,all:()=>pa("atlas"),confirm:()=>{Zt("step"),s(lu(k))}},k.spreadId),$&&($.phase==="shuffle"||$.phase==="cut")&&d.jsx(Y9,{s:$,prefs:l,paused:ia,quick:Sa=>xa({quick:Sa}),update:s}),$&&($.phase==="draw"||$.phase==="extra")&&d.jsx(X9,{s:$,send:va,prefs:l,paused:ia,offer:za}),$&&($.phase==="reveal"||$.phase==="read")&&d.jsx(G9,{s:$,send:va,prefs:l,voice:V,openCard:Oa,overlay:ia}),$&&ma&&d.jsxs("section",{className:"side final-reading rise",children:[d.jsxs("div",{className:"report-scroll",children:[d.jsx(r7,{r:ma,open:Oa,session:$}),d.jsx(P9,{s:$,answer:ya,onAnswer:da},i6($))]},$.extra?"clarified":"original"),l.asides&&d.jsx(C9,{s:$,voice:V,clean:!!Aa,open:()=>S($.extra?"save":"extra")}),d.jsxs("div",{className:"final-actions",children:[d.jsxs("button",{className:"btn primary",onClick:()=>S("save"),children:[Aa?d.jsx(Lc,{}):d.jsx(Hc,{}),Aa?"已保存 · 编辑":wa?"更新手记":"保存手记"]}),!$.extra&&d.jsxs("button",{className:"btn",onClick:()=>S("extra"),children:[d.jsx(Vc,{}),yt($.spreadId).allowClarifier?"追问或补牌":"追问一次"]}),d.jsxs("button",{className:"textbutton",onClick:()=>Aa?Ja(!0):S("restart"),children:[d.jsx(Kc,{}),"重新占卜"]})]})]})]}),D>0&&D!==7&&d.jsxs("footer",{className:"stepbar",children:[d.jsxs("button",{type:"button",className:"textbutton",onClick:dt,children:[D<=2||N==="shuffle"?d.jsx(qi,{}):d.jsx(T1,{}),D<=2||N==="shuffle"&&!$?.round?"上一步":D===6?"结束占卜":N==="extra"?"返回总结":"离开牌局"]}),d.jsx("div",{className:"route","aria-label":"当前步骤 "+f6[D],children:f6.map((Sa,La)=>d.jsx("span",{title:Sa,className:La===D?"here":La<D?"done":"",children:La===D&&d.jsx("b",{children:Sa})},Sa))}),D===5?d.jsx("div",{className:"small-label",children:$&&yt($.spreadId).name}):d.jsx(Ul,{voice:V,caption:"听引导"})]}),D>0&&D!==7&&!ia&&(V.caption||$a)&&d.jsx("div",{className:"subtitle",children:V.caption||$a}),w&&d.jsxs(E9,{title:M!==null?"牌义与象征":Yh[w],close:Ca,back:Kt,size:_n||"",children:[w==="library"&&d.jsx(Q9,{open:Oa,active:M,prefs:l,voice:V}),w==="atlas"&&d.jsx(B9,{form:k,show:E,select:A,choose:Sa=>{$?(H(Sa),S("swap")):qt(Sa)},blocked:!!$}),w==="menu"&&d.jsx("div",{className:"mobile-nav",children:a7.map(Sa=>d.jsxs("button",{onClick:()=>{Sa.id==="home"?Ca():pa(Sa.id)},children:[d.jsx(Sa.icon,{}),Sa.label,d.jsx(jl,{})]},Sa.id))}),w==="settings"&&d.jsx(Z9,{prefs:l,update:xa,voice:V}),w==="journal"&&d.jsx("div",{hidden:M!==null,children:d.jsx(F9,{entries:U,view:b,setView:p,open:Oa,write:ja,notify:L,available:I})}),(w==="card"||w==="journal")&&M!==null&&d.jsx(s7,{id:M,change:Oa,prefs:l,voice:V,initialReverse:q||Ze}),w==="save"&&ma&&d.jsx(J9,{r:ma,prior:ka,save:Qe}),w==="extra"&&$&&d.jsx(K9,{s:$,send:Sa=>{va(Sa),Ca(),Sa.type==="ask"&&Qa("explain")}}),(w==="leave"||w==="swap"||w==="restart")&&d.jsxs("div",{className:"form-copy",children:[d.jsxs("p",{children:[w==="swap"?"改用「"+yt(_).name+"」会结束当前牌局。":"",Aa?"手记已保存，可以随时回看。":"结束后，未保存的牌局和问题会被清除。"]}),d.jsxs("div",{className:"actions",children:[ma&&!Aa&&d.jsx("button",{className:"btn primary",onClick:()=>S("save"),children:"先保存手记"}),d.jsx("button",{className:"btn "+(!ma||Aa?"primary":""),onClick:()=>w==="swap"?qt(_):Ja(),children:w==="swap"?"使用新牌阵":w==="restart"?"重新开始":"确认离开"}),d.jsx("button",{className:"textbutton",onClick:Ca,children:"继续当前牌局"})]})]}),G&&d.jsx("div",{className:"toast",role:"status",children:G})]},w),G&&!w&&d.jsx("div",{className:"toast",role:"status",children:G})]})}b1.createRoot(document.getElementById("root")).render(d.jsx(Gh,{}))})();

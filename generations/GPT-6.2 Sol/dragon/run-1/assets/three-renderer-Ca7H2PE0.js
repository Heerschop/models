import{U as Ut,c as ra,N as Ot,S as aa,C as je,M as Zt,R as oa,e as Je,w as Ve,V as _t,l as ri,F as sa,a as hr,W as ai,b as It,d as et,L as cn,H as Ft,D as yt,B as St,f as fn,g as ke,p as la,h as oi,i as ca,j as fa,A as an,O as da,k as ua,m as pa,n as ha,o as ma,q as _a,r as ga,s as va,t as Sa,u as Ea,v as Ma,x as xa,y as Ta,z as Ra,Z as Aa,E as ba,G as Fn,I as Ca,J as La,K as Lt,P as si,Q as Ln,T as Rt,X as Pa,Y as wa,_ as mr,$ as Da,a0 as _r,a1 as Ua,a2 as gr,a3 as Na,a4 as Fe,a5 as Ia,a6 as ya,a7 as Oa,a8 as $t,a9 as gt,aa as kn,ab as vr,ac as zt,ad as _n,ae as Fa,af as Yt,ag as sn,ah as Qt,ai as dn,aj as Nt,ak as Jt,al as Sr,am as Xt,an as li,ao as Ba,ap as Ga,aq as Gt,ar as jt,as as Xe,at as Ha,au as Pn,av as Va,aw as wn,ax as Ht,ay as Wa,az as ka,aA as Er,aB as Kt,aC as Mr,aD as xr,aE as Tr,aF as Mn,aG as Rr,aH as Ar,aI as za,aJ as Xa,aK as qa,aL as Ka,aM as Ya,aN as Za,aO as $a,aP as Qa,aQ as ci,aR as Ja,aS as gn,aT as ja,aU as fi,aV as di,aW as ui,aX as eo,aY as pi,aZ as to,a_ as zn,a$ as Bn,b0 as br,b1 as Cr,b2 as Lr,b3 as Xn,b4 as Pr,b5 as no,b6 as io,b7 as ro,b8 as ao,b9 as wr,ba as oo,bb as so,bc as lo,bd as Dn,be as Un,bf as Nn,bg as In,bh as hi,bi as mi,bj as _i,bk as gi,bl as vi,bm as Si,bn as Ei,bo as Mi,bp as xi,bq as Gn,br as Ti,bs as Ri,bt as Ai,bu as bi,bv as Ci,bw as Li,bx as Pi,by as wi,bz as Di,bA as Ui,bB as Ni,bC as Ii,bD as yi,bE as Oi,bF as Fi,bG as Bi,bH as Gi,bI as Hi,bJ as Vi,bK as Wi,bL as Hn,bM as ki,bN as Dr,bO as zi,bP as Ur,bQ as co,bR as fo,bS as Xi,bT as mt,bU as uo,bV as Nr,bW as Ir,bX as yr,bY as Or,bZ as Fr,b_ as Br,b$ as Gr,c0 as vn,c1 as Sn,c2 as Hr,c3 as en,c4 as qt,c5 as Vn,c6 as po,c7 as ho,c8 as mo,c9 as _o,ca as go,cb as vo,cc as So,cd as Eo,ce as Mo}from"./three-core-blgmZj9f.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vr(){let e=null,n=!1,t=null,i=null;function l(s,d){i=e.requestAnimationFrame(l),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function xo(e){const n=new WeakMap;function t(x,b){const R=x.array,w=x.usage,_=R.byteLength,M=e.createBuffer();e.bindBuffer(b,M),e.bufferData(b,R,w),x.onUploadCallback();let v;if(R instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&R instanceof Float16Array)v=e.HALF_FLOAT;else if(R instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(R instanceof Int16Array)v=e.SHORT;else if(R instanceof Uint32Array)v=e.UNSIGNED_INT;else if(R instanceof Int32Array)v=e.INT;else if(R instanceof Int8Array)v=e.BYTE;else if(R instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(R instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+R);return{buffer:M,type:v,bytesPerElement:R.BYTES_PER_ELEMENT,version:x.version,size:_}}function i(x,b,R){const w=b.array,_=b.updateRanges;if(e.bindBuffer(R,x),_.length===0)e.bufferSubData(R,0,w);else{_.sort(l);let M=0;for(let v=1;v<_.length;v++){const O=_[M],f=_[v];f.start<=O.start+O.count+1?O.count=Math.max(O.count,f.start+f.count-O.start):(++M,_[M]=f)}_.length=M+1;for(let v=0,O=_.length;v<O;v++){const f=_[v];e.bufferSubData(R,f.start*w.BYTES_PER_ELEMENT,w,f.start,f.count)}b.clearUpdateRanges()}b.onUploadCallback()}function l(x,b){return x.start-b.start}function s(x){return x.isInterleavedBufferAttribute&&(x=x.data),n.get(x)}function d(x){x.isInterleavedBufferAttribute&&(x=x.data);const b=n.get(x);b&&(e.deleteBuffer(b.buffer),n.delete(x))}function T(x,b){if(x.isInterleavedBufferAttribute&&(x=x.data),x.isGLBufferAttribute){const w=n.get(x);(!w||w.version<x.version)&&n.set(x,{buffer:x.buffer,type:x.type,bytesPerElement:x.elementSize,version:x.version});return}const R=n.get(x);if(R===void 0)n.set(x,t(x,b));else if(R.version<x.version){if(R.size!==x.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(R.buffer,x,b),R.version=x.version}}return{get:s,remove:d,update:T}}var To=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ro=`#ifdef USE_ALPHAHASH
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
#endif`,Ao=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Co=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lo=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Po=`#ifdef USE_AOMAP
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
#endif`,wo=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Do=`#ifdef USE_BATCHING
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
#endif`,Uo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,No=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Io=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yo=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Oo=`#ifdef USE_IRIDESCENCE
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
#endif`,Fo=`#ifdef USE_BUMPMAP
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
#endif`,Bo=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Go=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ho=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vo=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ko=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xo=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qo=`#define PI 3.141592653589793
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
} // validated`,Ko=`vec3 transformedNormal = objectNormal;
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
#endif`,Yo=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zo=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$o=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qo=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jo="gl_FragColor = linearToOutputTexel( gl_FragColor );",jo=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,es=`#ifdef USE_ENVMAP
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
#endif`,ts=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ns=`#ifdef USE_ENVMAP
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
#endif`,is=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rs=`#ifdef USE_ENVMAP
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
#endif`,as=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,os=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ss=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ls=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cs=`#ifdef USE_GRADIENTMAP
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
}`,fs=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ds=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,us=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ps=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hs=`#ifdef USE_ANISOTROPY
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
#endif`,ms=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_s=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vs=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ss=`PhysicalMaterial material;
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
#endif`,Es=`uniform sampler2D dfgLUT;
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
}`,Ms=`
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
#endif`,xs=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ts=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rs=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,As=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ls=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ps=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ws=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ds=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Us=`#if defined( USE_POINTS_UV )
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
#endif`,Ns=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Is=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ys=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Os=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fs=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bs=`#ifdef USE_MORPHTARGETS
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
#endif`,Gs=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hs=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vs=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ws=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ks=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zs=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xs=`#ifdef USE_NORMALMAP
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
#endif`,qs=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ks=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ys=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zs=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$s=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qs=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Js=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,js=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,el=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,il=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,al=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ol=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sl=`float getShadowMask() {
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
}`,ll=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cl=`#ifdef USE_SKINNING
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
#endif`,fl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dl=`#ifdef USE_SKINNING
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
#endif`,ul=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ml=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_l=`#ifdef USE_TRANSMISSION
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
#endif`,gl=`#ifdef USE_TRANSMISSION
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
#endif`,vl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,El=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ml=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tl=`uniform sampler2D t2D;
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
}`,Rl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Al=`uniform float backgroundBlurriness;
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
}`,bl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cl=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ll=`#include <common>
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
}`,Pl=`#if DEPTH_PACKING == 3200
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
}`,wl=`#define DISTANCE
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
}`,Dl=`#define DISTANCE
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
}`,Ul=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Il=`uniform float scale;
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
}`,yl=`uniform vec3 diffuse;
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
}`,Ol=`#include <common>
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
}`,Fl=`uniform vec3 diffuse;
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
}`,Bl=`#define LAMBERT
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
}`,Gl=`#define LAMBERT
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
}`,Hl=`#define MATCAP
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
}`,Vl=`#define MATCAP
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
}`,Wl=`#define NORMAL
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
}`,kl=`#define NORMAL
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
}`,zl=`#define PHONG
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
}`,Xl=`#define PHONG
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
}`,ql=`#define STANDARD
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
}`,Kl=`#define STANDARD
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
}`,Yl=`#define TOON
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
}`,Zl=`#define TOON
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
}`,$l=`uniform float size;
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
}`,Ql=`uniform vec3 diffuse;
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
}`,Jl=`#include <common>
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
}`,jl=`uniform vec3 color;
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
}`,ec=`uniform float rotation;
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
}`,tc=`uniform vec3 diffuse;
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
}`,Ue={alphahash_fragment:To,alphahash_pars_fragment:Ro,alphamap_fragment:Ao,alphamap_pars_fragment:bo,alphatest_fragment:Co,alphatest_pars_fragment:Lo,aomap_fragment:Po,aomap_pars_fragment:wo,batching_pars_vertex:Do,batching_vertex:Uo,begin_vertex:No,beginnormal_vertex:Io,bsdfs:yo,iridescence_fragment:Oo,bumpmap_pars_fragment:Fo,clipping_planes_fragment:Bo,clipping_planes_pars_fragment:Go,clipping_planes_pars_vertex:Ho,clipping_planes_vertex:Vo,color_fragment:Wo,color_pars_fragment:ko,color_pars_vertex:zo,color_vertex:Xo,common:qo,defaultnormal_vertex:Ko,displacementmap_pars_vertex:Yo,displacementmap_vertex:Zo,emissivemap_fragment:$o,emissivemap_pars_fragment:Qo,colorspace_fragment:Jo,colorspace_pars_fragment:jo,envmap_fragment:es,envmap_common_pars_fragment:ts,envmap_pars_fragment:ns,envmap_pars_vertex:is,envmap_physical_pars_fragment:hs,envmap_vertex:rs,fog_vertex:as,fog_pars_vertex:os,fog_fragment:ss,fog_pars_fragment:ls,gradientmap_pars_fragment:cs,lightmap_pars_fragment:fs,lights_lambert_fragment:ds,lights_lambert_pars_fragment:us,lights_pars_begin:ps,lights_toon_fragment:ms,lights_toon_pars_fragment:_s,lights_phong_fragment:gs,lights_phong_pars_fragment:vs,lights_physical_fragment:Ss,lights_physical_pars_fragment:Es,lights_fragment_begin:Ms,lights_fragment_maps:xs,lights_fragment_end:Ts,lightprobes_pars_fragment:Rs,logdepthbuf_fragment:As,logdepthbuf_pars_fragment:bs,logdepthbuf_pars_vertex:Cs,logdepthbuf_vertex:Ls,map_fragment:Ps,map_pars_fragment:ws,map_particle_fragment:Ds,map_particle_pars_fragment:Us,metalnessmap_fragment:Ns,metalnessmap_pars_fragment:Is,morphinstance_vertex:ys,morphcolor_vertex:Os,morphnormal_vertex:Fs,morphtarget_pars_vertex:Bs,morphtarget_vertex:Gs,normal_fragment_begin:Hs,normal_fragment_maps:Vs,normal_pars_fragment:Ws,normal_pars_vertex:ks,normal_vertex:zs,normalmap_pars_fragment:Xs,clearcoat_normal_fragment_begin:qs,clearcoat_normal_fragment_maps:Ks,clearcoat_pars_fragment:Ys,iridescence_pars_fragment:Zs,opaque_fragment:$s,packing:Qs,premultiplied_alpha_fragment:Js,project_vertex:js,dithering_fragment:el,dithering_pars_fragment:tl,roughnessmap_fragment:nl,roughnessmap_pars_fragment:il,shadowmap_pars_fragment:rl,shadowmap_pars_vertex:al,shadowmap_vertex:ol,shadowmask_pars_fragment:sl,skinbase_vertex:ll,skinning_pars_vertex:cl,skinning_vertex:fl,skinnormal_vertex:dl,specularmap_fragment:ul,specularmap_pars_fragment:pl,tonemapping_fragment:hl,tonemapping_pars_fragment:ml,transmission_fragment:_l,transmission_pars_fragment:gl,uv_pars_fragment:vl,uv_pars_vertex:Sl,uv_vertex:El,worldpos_vertex:Ml,background_vert:xl,background_frag:Tl,backgroundCube_vert:Rl,backgroundCube_frag:Al,cube_vert:bl,cube_frag:Cl,depth_vert:Ll,depth_frag:Pl,distance_vert:wl,distance_frag:Dl,equirect_vert:Ul,equirect_frag:Nl,linedashed_vert:Il,linedashed_frag:yl,meshbasic_vert:Ol,meshbasic_frag:Fl,meshlambert_vert:Bl,meshlambert_frag:Gl,meshmatcap_vert:Hl,meshmatcap_frag:Vl,meshnormal_vert:Wl,meshnormal_frag:kl,meshphong_vert:zl,meshphong_frag:Xl,meshphysical_vert:ql,meshphysical_frag:Kl,meshtoon_vert:Yl,meshtoon_frag:Zl,points_vert:$l,points_frag:Ql,shadow_vert:Jl,shadow_frag:jl,sprite_vert:ec,sprite_frag:tc};class qn extends It{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Lr(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new zn(5,5,5),s=new $t({name:"CubemapFromEquirect",uniforms:Bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:St,blending:Yt});s.uniforms.tEquirect.value=t;const d=new zt(l,s),T=t.minFilter;return t.minFilter===cn&&(t.minFilter=Lt),new Xn(1,10,this).update(n,d),t.minFilter=T,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,l);n.setRenderTarget(s)}}class Wr{constructor(n,t){this._renderer=n,this._name=t,this._cubeCamera=new Xn(1,10,null),this._boxMesh=new zt(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(n,t){let i;return n.mapping===en||n.mapping===qt?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ki(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qi(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=n,this.render(t,0,i),t}render(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ki(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qi(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function xn(e,n,t){return new qn(e,{minFilter:cn,generateMipmaps:n,type:Ft,colorSpace:Hr,depthBuffer:t})}function tn(e,n,t){return new $t({name:e,uniforms:n,vertexShader:Ue.cube_vert,fragmentShader:t,side:St,blending:Yt,depthTest:!1,depthWrite:!1})}function qi(e){return tn(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ki(e){return tn(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const nc=256,Yi=256,ic=512;class rc{constructor(n){this._cubeMapGenerator=new Wr(n,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(n,t,i=null){const l=t*9-1,s=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,d=Math.min(Math.max(Vn(6/s),16),nc),T=Math.min(2*d,Yi),x=2/T,b=2/d,R=Math.max(Math.sqrt(Math.max(s*s-b*b/3-x*x/6,0)),.25*b);i!==null&&i.width!==d&&(i.dispose(),i=null),i===null&&(i=xn(d,!1,!1),i.texture.minFilter=Lt);const w=this._getSourceTarget(n);this._blurMaterial===null&&(this._blurMaterial=ac());const _=this._blurMaterial.uniforms;return _.envMap.value=w.texture,_.falloff.value=-.5/(R*R),_.level.value=Math.log2(w.width/T),_.sourceSize.value=T,_.radius.value=d>16?Math.ceil(4*R/x):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(n){const t=n.image,l=n.mapping===en||n.mapping===qt?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Vn(l),Yi),ic);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xn(s,!0,!1)),this._cubeMapGenerator.fromTexture(n,this._sourceTarget),this._sourceTarget}}function ac(){return tn("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const de={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Dt={basic:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ue.meshbasic_vert,fragmentShader:Ue.meshbasic_frag},lambert:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ue.meshlambert_vert,fragmentShader:Ue.meshlambert_frag},phong:{uniforms:mt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphong_vert,fragmentShader:Ue.meshphong_frag},standard:{uniforms:mt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag},toon:{uniforms:mt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new je(0)}}]),vertexShader:Ue.meshtoon_vert,fragmentShader:Ue.meshtoon_frag},matcap:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ue.meshmatcap_vert,fragmentShader:Ue.meshmatcap_frag},points:{uniforms:mt([de.points,de.fog]),vertexShader:Ue.points_vert,fragmentShader:Ue.points_frag},dashed:{uniforms:mt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ue.linedashed_vert,fragmentShader:Ue.linedashed_frag},depth:{uniforms:mt([de.common,de.displacementmap]),vertexShader:Ue.depth_vert,fragmentShader:Ue.depth_frag},normal:{uniforms:mt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ue.meshnormal_vert,fragmentShader:Ue.meshnormal_frag},sprite:{uniforms:mt([de.sprite,de.fog]),vertexShader:Ue.sprite_vert,fragmentShader:Ue.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ue.background_vert,fragmentShader:Ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:Ue.backgroundCube_vert,fragmentShader:Ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ue.cube_vert,fragmentShader:Ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ue.equirect_vert,fragmentShader:Ue.equirect_frag},distance:{uniforms:mt([de.common,de.displacementmap,{referencePosition:{value:new ke},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ue.distance_vert,fragmentShader:Ue.distance_frag},shadow:{uniforms:mt([de.lights,de.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ue.shadow_vert,fragmentShader:Ue.shadow_frag}};Dt.physical={uniforms:mt([Dt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:Ue.meshphysical_vert,fragmentShader:Ue.meshphysical_frag};const hn={r:0,b:0,g:0},oc=new Zt,kr=new Fe;kr.set(-1,0,0,0,1,0,0,0,1);function sc(e,n,t,i,l,s){const d=new je(0);let T=l===!0?0:1,x,b,R=null,w=0,_=null,M=new WeakMap,v=null;function O(D){let m=D.isScene===!0?D.background:null;if(m&&m.isTexture){const r=m.mapping;(r===en||r===qt||r===vn||r===Sn)&&D.backgroundBlurriness>0&&m.isPMREMTexture===!1?m=f(D):m=n.get(m)}return m}function f(D){const m=D.background;let r=M.get(D);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener("dispose",r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},M.set(D,r));const p=D.backgroundBlurriness;if(r.texture!==m||r.version!==m.pmremVersion||r.blurriness!==p){const k=m.image;if(!(k&&(m.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;v===null&&(v=new rc(e)),r.renderTarget=v.fromTexture(m,p,r.renderTarget),r.texture!==m&&(r.texture!==null&&r.texture.removeEventListener("dispose",r.onTextureDispose),m.addEventListener("dispose",r.onTextureDispose),r.texture=m),r.version=m.pmremVersion,r.blurriness=p}return r.renderTarget.texture}function c(D){let m=!1;const r=O(D);r===null?y(d,T):r&&r.isColor&&(y(r,1),m=!0);const p=e.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function E(D,m){const r=O(m);r&&r.isCubeTexture?(b===void 0&&(b=new zt(new zn(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Bn(Dt.backgroundCube.uniforms),vertexShader:Dt.backgroundCube.vertexShader,fragmentShader:Dt.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),b.geometry.deleteAttribute("normal"),b.geometry.deleteAttribute("uv"),b.onBeforeRender=function(p,k,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(b.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(b)),b.material.uniforms.envMap.value=r,b.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,b.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,b.material.uniforms.backgroundRotation.value.setFromMatrix4(oc.makeRotationFromEuler(m.backgroundRotation)).transpose(),r.isRenderTargetTexture===!1&&b.material.uniforms.backgroundRotation.value.premultiply(kr),b.material.toneMapped=et.getTransfer(r.colorSpace)!==Xe,(R!==r||w!==r.version||_!==e.toneMapping)&&(b.material.needsUpdate=!0,R=r,w=r.version,_=e.toneMapping),b.layers.enableAll(),D.unshift(b,b.geometry,b.material,0,0,null)):r&&r.isTexture&&(x===void 0&&(x=new zt(new br(2,2),new $t({name:"BackgroundMaterial",uniforms:Bn(Dt.background.uniforms),vertexShader:Dt.background.vertexShader,fragmentShader:Dt.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),Object.defineProperty(x.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(x)),x.material.uniforms.t2D.value=r,x.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,x.material.toneMapped=et.getTransfer(r.colorSpace)!==Xe,r.matrixAutoUpdate===!0&&r.updateMatrix(),x.material.uniforms.uvTransform.value.copy(r.matrix),(R!==r||w!==r.version||_!==e.toneMapping)&&(x.material.needsUpdate=!0,R=r,w=r.version,_=e.toneMapping),x.layers.enableAll(),D.unshift(x,x.geometry,x.material,0,0,null))}function y(D,m){D.getRGB(hn,Cr(e)),t.buffers.color.setClear(hn.r,hn.g,hn.b,m,s)}function C(){b!==void 0&&(b.geometry.dispose(),b.material.dispose(),b=void 0),x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),M=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return d},setClearColor:function(D,m=1){d.set(D),T=m,y(d,T)},getClearAlpha:function(){return T},setClearAlpha:function(D){T=D,y(d,T)},render:c,addToRenderList:E,dispose:C}}function lc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=_(null);let s=l,d=!1;function T(F,q,U,W,J){let Q=!1;const G=w(F,W,U,q);s!==G&&(s=G,b(s.object)),Q=M(F,W,U,J),Q&&v(F,W,U,J),J!==null&&n.update(J,e.ELEMENT_ARRAY_BUFFER),(Q||d)&&(d=!1,C(F,q,U,W),J!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(J).buffer))}function x(){return e.createVertexArray()}function b(F){return e.bindVertexArray(F)}function R(F){return e.deleteVertexArray(F)}function w(F,q,U,W){const J=W.wireframe===!0;let Q=i[q.id];Q===void 0&&(Q={},i[q.id]=Q);const G=F.isInstancedMesh===!0?F.id:0;let j=Q[G];j===void 0&&(j={},Q[G]=j);let K=j[U.id];K===void 0&&(K={},j[U.id]=K);let te=K[J];return te===void 0&&(te=_(x()),K[J]=te),te}function _(F){const q=[],U=[],W=[];for(let J=0;J<t;J++)q[J]=0,U[J]=0,W[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:U,attributeDivisors:W,object:F,attributes:{},index:null}}function M(F,q,U,W){const J=s.attributes,Q=q.attributes;let G=0;const j=U.getAttributes();for(const K in j)if(j[K].location>=0){const Me=J[K];let xe=Q[K];if(xe===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(xe=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(xe=F.instanceColor)),Me===void 0||Me.attribute!==xe||xe&&Me.data!==xe.data)return!0;G++}return s.attributesNum!==G||s.index!==W}function v(F,q,U,W){const J={},Q=q.attributes;let G=0;const j=U.getAttributes();for(const K in j)if(j[K].location>=0){let Me=Q[K];Me===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Me=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Me=F.instanceColor));const xe={};xe.attribute=Me,Me&&Me.data&&(xe.data=Me.data),J[K]=xe,G++}s.attributes=J,s.attributesNum=G,s.index=W}function O(){const F=s.newAttributes;for(let q=0,U=F.length;q<U;q++)F[q]=0}function f(F){c(F,0)}function c(F,q){const U=s.newAttributes,W=s.enabledAttributes,J=s.attributeDivisors;U[F]=1,W[F]===0&&(e.enableVertexAttribArray(F),W[F]=1),J[F]!==q&&(e.vertexAttribDivisor(F,q),J[F]=q)}function E(){const F=s.newAttributes,q=s.enabledAttributes;for(let U=0,W=q.length;U<W;U++)q[U]!==F[U]&&(e.disableVertexAttribArray(U),q[U]=0)}function y(F,q,U,W,J,Q,G){G===!0?e.vertexAttribIPointer(F,q,U,J,Q):e.vertexAttribPointer(F,q,U,W,J,Q)}function C(F,q,U,W){O();const J=W.attributes,Q=U.getAttributes(),G=q.defaultAttributeValues;for(const j in Q){const K=Q[j];if(K.location>=0){let te=J[j];if(te===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),te!==void 0){const Me=te.normalized,xe=te.itemSize,He=n.get(te);if(He===void 0)continue;const X=He.buffer,pe=He.type,ve=He.bytesPerElement,be=pe===e.INT||pe===e.UNSIGNED_INT||te.gpuType===wr;if(te.isInterleavedBufferAttribute){const he=te.data,Ie=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ht=te.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Le=0;Le<K.locationSize;Le++)c(K.location+Le,he.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<K.locationSize;Le++)f(K.location+Le);e.bindBuffer(e.ARRAY_BUFFER,X);for(let Le=0;Le<K.locationSize;Le++)y(K.location+Le,xe/K.locationSize,pe,Me,Ie*ve,(ht+xe/K.locationSize*Le)*ve,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<K.locationSize;he++)c(K.location+he,te.meshPerAttribute);F.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<K.locationSize;he++)f(K.location+he);e.bindBuffer(e.ARRAY_BUFFER,X);for(let he=0;he<K.locationSize;he++)y(K.location+he,xe/K.locationSize,pe,Me,xe*ve,xe/K.locationSize*he*ve,be)}}else if(G!==void 0){const Me=G[j];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(K.location,Me);break;case 3:e.vertexAttrib3fv(K.location,Me);break;case 4:e.vertexAttrib4fv(K.location,Me);break;default:e.vertexAttrib1fv(K.location,Me)}}}}E()}function D(){k();for(const F in i){const q=i[F];for(const U in q){const W=q[U];for(const J in W){const Q=W[J];for(const G in Q)R(Q[G].object),delete Q[G];delete W[J]}}delete i[F]}}function m(F){if(i[F.id]===void 0)return;const q=i[F.id];for(const U in q){const W=q[U];for(const J in W){const Q=W[J];for(const G in Q)R(Q[G].object),delete Q[G];delete W[J]}}delete i[F.id]}function r(F){for(const q in i){const U=i[q];for(const W in U){const J=U[W];if(J[F.id]===void 0)continue;const Q=J[F.id];for(const G in Q)R(Q[G].object),delete Q[G];delete J[F.id]}}}function p(F){for(const q in i){const U=i[q],W=F.isInstancedMesh===!0?F.id:0,J=U[W];if(J!==void 0){for(const Q in J){const G=J[Q];for(const j in G)R(G[j].object),delete G[j];delete J[Q]}delete U[W],Object.keys(U).length===0&&delete i[q]}}}function k(){A(),d=!0,s!==l&&(s=l,b(s.object))}function A(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:T,reset:k,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:m,releaseStatesOfObject:p,releaseStatesOfProgram:r,initAttributes:O,enableAttribute:f,disableUnusedAttributes:E}}function cc(e,n,t){let i;function l(x){i=x}function s(x,b){e.drawArrays(i,x,b),t.update(b,i,1)}function d(x,b,R){R!==0&&(e.drawArraysInstanced(i,x,b,R),t.update(b,i,R))}function T(x,b,R){if(R===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,x,0,b,0,R);let _=0;for(let M=0;M<R;M++)_+=b[M];t.update(_,i,1)}this.setMode=l,this.render=s,this.renderInstances=d,this.renderMultiDraw=T}function fc(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const r=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(r.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(r){return!(r!==Ht&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function T(r){const p=r===Ft&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(r!==Ut&&r!==Nt&&!p&&i.convert(r)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function x(r){if(r==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";r="mediump"}return r==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let b=t.precision!==void 0?t.precision:"highp";const R=x(b);R!==b&&(Ve("WebGLRenderer:",b,"not supported, using",R,"instead."),b=R);const w=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&w===!1;t.reversedDepthBuffer===!0&&w===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&w===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),O=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),C=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),D=e.getParameter(e.MAX_SAMPLES),m=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:x,textureFormatReadable:d,textureTypeReadable:T,precision:b,logarithmicDepthBuffer:_,reversedDepthBuffer:w,maxTextures:M,maxVertexTextures:v,maxTextureSize:O,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:C,maxSamples:D,samples:m}}function dc(e){const n=this;let t=null,i=0,l=!1,s=!1;const d=new Ia,T=new Fe,x={value:null,needsUpdate:!1};this.uniform=x,this.numPlanes=0,this.numIntersection=0,this.init=function(w,_){const M=w.length!==0||_||i!==0||l;return l=_,i=w.length,M},this.beginShadows=function(){s=!0,R(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(w,_){t=R(w,_,0)},this.setState=function(w,_,M){const v=w.clippingPlanes,O=w.clipIntersection,f=w.clipShadows,c=e.get(w);if(!l||v===null||v.length===0||s&&!f)s?R(null):b();else{const E=s?0:i,y=E*4;let C=c.clippingState||null;x.value=C,C=R(v,_,y,M);for(let D=0;D!==y;++D)C[D]=t[D];c.clippingState=C,this.numIntersection=O?this.numPlanes:0,this.numPlanes+=E}};function b(){x.value!==t&&(x.value=t,x.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function R(w,_,M,v){const O=w!==null?w.length:0;let f=null;if(O!==0){if(f=x.value,v!==!0||f===null){const c=M+O*4,E=_.matrixWorldInverse;T.getNormalMatrix(E),(f===null||f.length<c)&&(f=new Float32Array(c));for(let y=0,C=M;y!==O;++y,C+=4)d.copy(w[y]).applyMatrix4(E,T),d.normal.toArray(f,C),f[C+3]=d.constant}x.value=f,x.needsUpdate=!0}return n.numPlanes=O,n.numIntersection=0,f}}const Zi=256,uc=3,pc=20,zr=256,Xr=16,hc=3,mc=new ke,_c=new je;class Tn{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wr(n,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:d=256,position:T=mc}=s,x=this._renderer;this._setSize(d);const b=this._allocateTarget(),R=this._getSourceTarget(!0);t>0&&(R.texture.mipmapsAutoUpdate=!1);const w=x.autoClear,_=x.autoClearColor,M=x.autoClearDepth,v=x.autoClearStencil,O=n.background;x.autoClear=!0,x.autoClearColor=!0,x.autoClearDepth=!0,x.autoClearStencil=!0,O===null&&(n.background=x.getClearColor(_c));const f=new Xn(i,l,R);return f.position.copy(T),f.update(x,n),x.autoClear=w,x.autoClearColor=_,x.autoClearDepth=M,x.autoClearStencil=v,n.background=O,t>0&&(R.texture.mipmapsAutoUpdate=!0,this._blur(b,t)),this._applyPMREM(b),b}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Zi,Vn(n))}_fromTexture(n,t){n.mapping===en||n.mapping===qt?this._setSize(n.image.length===0?Zi:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(n,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=xn(n,!1,!1),i=Math.log2(n)-uc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xn(t,!0,n)),this._sourceTarget}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=gc(),this._integrationMaterial=vc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Xr);for(let d=0;d<=i;d++){const T=Tn.lodToRoughness(d,i);if(d>i-hc)s.roughness.value=T,this._cubeMapGenerator.render(n,d,this._integrationMaterial);else{const x=T>0?Math.log2(t)+.5*Math.log2(6/(zr*Math.pow(T,4)))+.5:0;l.roughness.value=T,l.lodBias.value=x,this._cubeMapGenerator.render(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Sc());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._cubeMapGenerator.render(n,0,i),l.envMap.value=n.texture,this._cubeMapGenerator.render(s,0,i)}}function gc(){return tn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zr}u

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
	`)}function vc(){return tn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xr}},`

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
	`)}function Sc(){return tn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pc}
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
	`)}function Ec(e){let n=new WeakMap,t=new WeakMap,i=null;function l(_,M=!1){return _==null?null:M?d(_):s(_)}function s(_){if(_&&_.isTexture){const M=_.mapping;if(M===vn||M===Sn)if(n.has(_)){const v=n.get(_).texture;return T(v,_.mapping)}else{const v=_.image;if(v&&v.height>0){const O=new qn(v.height);return O.fromEquirectangularTexture(e,_),n.set(_,O),_.addEventListener("dispose",b),T(O.texture,_.mapping)}else return null}}return _}function d(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,v=M===vn||M===Sn,O=M===en||M===qt;if(v||O){let f=t.get(_);const c=f!==void 0?f.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==c)return i===null&&(i=new Tn(e)),f=v?i.fromEquirectangular(_,f):i.fromCubemap(_,f),f.texture.pmremVersion=_.pmremVersion,t.set(_,f),f.texture;if(f!==void 0)return f.texture;{const E=_.image;return v&&E&&E.height>0||O&&E&&x(E)?(i===null&&(i=new Tn(e)),f=v?i.fromEquirectangular(_):i.fromCubemap(_),f.texture.pmremVersion=_.pmremVersion,t.set(_,f),_.addEventListener("dispose",R),f.texture):null}}}return _}function T(_,M){return M===vn?_.mapping=en:M===Sn&&(_.mapping=qt),_}function x(_){let M=0;const v=6;for(let O=0;O<v;O++)_[O]!==void 0&&M++;return M===v}function b(_){const M=_.target;M.removeEventListener("dispose",b);const v=n.get(M);v!==void 0&&(n.delete(M),v.dispose())}function R(_){const M=_.target;M.removeEventListener("dispose",R);const v=t.get(M);v!==void 0&&(t.delete(M),v.dispose())}function w(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:w}}function Mc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&Er("WebGLRenderer: "+i+" extension not supported."),l}}}function xc(e,n,t,i){const l={},s=new WeakMap,d=new FinalizationRegistry(v=>delete l[v]);function T(v){x(v.target)}function x(v){v.index!==null&&n.remove(v.index);for(const f in v.attributes)n.remove(v.attributes[f]);v.removeEventListener("dispose",T),delete l[v.id],d.unregister(v);const O=s.get(v);O&&(n.remove(O),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function b(v,O){return l[O.id]!==void 0||(O.addEventListener("dispose",T),l[O.id]=new WeakRef(O),d.register(O,O.id,O),t.memory.geometries++),O}function R(v){const O=v.attributes;for(const f in O)n.update(O[f],e.ARRAY_BUFFER)}function w(v){const O=v.index,f=v.attributes.position;let c=0;if(f===void 0)return;const E=O!==null?O.count:f.count-1,y=f.count>=65535?co:fo,C=new y(Math.ceil(E/3)*6,1),D=C.array;if(O!==null){const r=O.array;c=O.version;for(let p=0,k=0;p<E;p+=3){const A=r[p+0],F=r[p+1],q=r[p+2];D[k++]=A,D[k++]=F,D[k++]=F,D[k++]=q,D[k++]=q,D[k++]=A}}else{c=f.version;for(let r=0,p=0;r<E;r+=3){const k=r+0,A=r+1,F=r+2;D[p++]=k,D[p++]=A,D[p++]=A,D[p++]=F,D[p++]=F,D[p++]=k}}C.version=c;const m=s.get(v);m&&n.remove(m),s.set(v,C)}function _(v){const O=s.get(v);if(O){const f=v.index;f!==null&&O.version<f.version&&w(v)}else w(v);return s.get(v)}function M(){for(const v in l){const O=l[v].deref();O!==void 0&&x(O)}}return{get:b,update:R,getWireframeAttribute:_,dispose:M}}function Tc(e,n,t){let i;function l(w){i=w}let s,d;function T(w){s=w.type,d=w.bytesPerElement}function x(w,_){e.drawElements(i,_,s,w*d),t.update(_,i,1)}function b(w,_,M){M!==0&&(e.drawElementsInstanced(i,_,s,w*d,M),t.update(_,i,M))}function R(w,_,M){if(M===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,s,w,0,M);let O=0;for(let f=0;f<M;f++)O+=_[f];t.update(O,i,1)}this.setMode=l,this.setIndex=T,this.render=x,this.renderInstances=b,this.renderMultiDraw=R}function Rc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,T){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=T*(s/3);break;case e.LINES:t.lines+=T*(s/2);break;case e.LINE_STRIP:t.lines+=T*(s-1);break;case e.LINE_LOOP:t.lines+=T*s;break;case e.POINTS:t.points+=T*s;break;default:Je("WebGLInfo: Unknown draw mode:",d);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Ac(e,n,t){const i=new WeakMap,l=new _t;function s(d,T,x){const b=d.morphTargetInfluences,R=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,w=R!==void 0?R.length:0;let _=i.get(T);if(_===void 0||_.count!==w){let k=function(){r.dispose(),i.delete(T),T.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();const M=T.morphAttributes.position!==void 0,v=T.morphAttributes.normal!==void 0,O=T.morphAttributes.color!==void 0,f=T.morphAttributes.position||[],c=T.morphAttributes.normal||[],E=T.morphAttributes.color||[];let y=0;M===!0&&(y=1),v===!0&&(y=2),O===!0&&(y=3);let C=T.attributes.position.count*y,D=1;C>n.maxTextureSize&&(D=Math.ceil(C/n.maxTextureSize),C=n.maxTextureSize);const m=new Float32Array(C*D*4*w),r=new Dr(m,C,D,w);r.type=Nt,r.needsUpdate=!0;const p=y*4;for(let A=0;A<w;A++){const F=f[A],q=c[A],U=E[A],W=C*D*4*A;for(let J=0;J<F.count;J++){const Q=J*p;M===!0&&(l.fromBufferAttribute(F,J),m[W+Q+0]=l.x,m[W+Q+1]=l.y,m[W+Q+2]=l.z,m[W+Q+3]=0),v===!0&&(l.fromBufferAttribute(q,J),m[W+Q+4]=l.x,m[W+Q+5]=l.y,m[W+Q+6]=l.z,m[W+Q+7]=0),O===!0&&(l.fromBufferAttribute(U,J),m[W+Q+8]=l.x,m[W+Q+9]=l.y,m[W+Q+10]=l.z,m[W+Q+11]=U.itemSize===4?l.w:1)}}_={count:w,texture:r,size:new gt(C,D)},i.set(T,_),T.addEventListener("dispose",k)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)x.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let M=0;for(let O=0;O<b.length;O++)M+=b[O];const v=T.morphTargetsRelative?1:1-M;x.getUniforms().setValue(e,"morphTargetBaseInfluence",v),x.getUniforms().setValue(e,"morphTargetInfluences",b)}x.getUniforms().setValue(e,"morphTargetsTexture",_.texture,t),x.getUniforms().setValue(e,"morphTargetsTextureSize",_.size)}return{update:s}}function bc(e,n,t,i,l){let s=new WeakMap;function d(b){const R=l.render.frame,w=b.geometry,_=n.get(b,w);if(s.get(_)!==R&&(n.update(_),s.set(_,R)),b.isInstancedMesh&&(b.hasEventListener("dispose",x)===!1&&b.addEventListener("dispose",x),s.get(b)!==R&&(t.update(b.instanceMatrix,e.ARRAY_BUFFER),b.instanceColor!==null&&t.update(b.instanceColor,e.ARRAY_BUFFER),s.set(b,R))),b.isSkinnedMesh){const M=b.skeleton;s.get(M)!==R&&(M.update(),s.set(M,R))}return _}function T(){s=new WeakMap}function x(b){const R=b.target;R.removeEventListener("dispose",x),i.releaseStatesOfObject(R),t.remove(R.instanceMatrix),R.instanceColor!==null&&t.remove(R.instanceColor)}return{update:d,dispose:T}}const Cc={[Gr]:"LINEAR_TONE_MAPPING",[Br]:"REINHARD_TONE_MAPPING",[Fr]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[yr]:"AGX_TONE_MAPPING",[Ir]:"NEUTRAL_TONE_MAPPING",[Nr]:"CUSTOM_TONE_MAPPING"};function Lc(e,n,t,i,l,s){const d=new It(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let T=null,x=null,b=null;const R=new kn;R.setAttribute("position",new li([-1,3,0,-1,-1,0,3,-1,0],3)),R.setAttribute("uv",new li([0,2,0,0,2,0],2));const w=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new zt(R,w),M=new Ga(-1,1,1,-1,0,1);let v=null,O=null,f=!1,c,E=null,y=[],C=!1,D=performance.now();this.setSize=function(m,r){d.setSize(m,r),T!==null&&T.setSize(m,r),x!==null&&x.setSize(m,r);for(let p=0;p<y.length;p++){const k=y[p];k.setSize&&k.setSize(m,r)}},this.setEffects=function(m){y=m,C=y.length>0&&y[0].isRenderPass===!0;const r=d.width,p=d.height;y.length>0&&T===null&&(T=new It(r,p,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),x=new It(r,p,{type:Ft,depthBuffer:!1,stencilBuffer:!1}));const k=l===!0&&y.some(A=>A.needsDepthTexture===!0);k!==(d.depthTexture!==null)&&(k===!0&&b===null&&(b=new dn(r,p),s===!0&&(b.format=Gt,b.type=jt)),d.dispose(),d.depthTexture=k?b:null,d.resolveDepthBuffer=k,d.storeMultisampledDepthBuffer=k);for(let A=0;A<y.length;A++){const F=y[A];F.setSize&&F.setSize(r,p),k&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(b)}},this.begin=function(m,r){if(f||m.toneMapping===Ot&&y.length===0)return!1;if(E=r,r!==null){const p=r.width,k=r.height;(d.width!==p||d.height!==k)&&this.setSize(p,k)}return C===!1&&m.setRenderTarget(d),c=m.toneMapping,m.toneMapping=Ot,!0},this.hasRenderPass=function(){return C},this.end=function(m){m.toneMapping=c,f=!0;const r=performance.now(),p=(r-D)/1e3;D=r;let k=d,A=T;for(let F=0;F<y.length;F++){const q=y[F];q.enabled!==!1&&(q.render(m,A,k,p),q.needsSwap!==!1&&(k=A,A=A===T?x:T))}if(v!==m.outputColorSpace||O!==m.toneMapping){v=m.outputColorSpace,O=m.toneMapping,w.defines={},et.getTransfer(v)===Xe&&(w.defines.SRGB_TRANSFER="");const F=Cc[O];F&&(w.defines[F]=""),w.needsUpdate=!0}w.uniforms.tDiffuse.value=k.texture,m.setRenderTarget(E),m.render(_,M),E=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){d.dispose(),T!==null&&T.dispose(),x!==null&&x.dispose(),b!==null&&b.dispose(),R.dispose(),w.dispose()}}const qr=new vo,Kr=new dn(1,1),Yr=new Sr(1),Zr=new Dr,$r=new go,Qr=new Lr,$i=[],Qi=[],Ji=new Float32Array(16),ji=new Float32Array(9),er=new Float32Array(4);function nn(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=$i[l];if(s===void 0&&(s=new Float32Array(l),$i[l]=s),n!==0){i.toArray(s,0);for(let d=1,T=0;d!==n;++d)T+=t,e[d].toArray(s,T)}return s}function ot(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function st(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function Rn(e,n){let t=Qi[n];t===void 0&&(t=new Int32Array(n),Qi[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function Pc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2fv(this.addr,n),st(t,n)}}function Dc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(ot(t,n))return;e.uniform3fv(this.addr,n),st(t,n)}}function Uc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4fv(this.addr,n),st(t,n)}}function Nc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;er.set(i),e.uniformMatrix2fv(this.addr,!1,er),st(t,i)}}function Ic(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;ji.set(i),e.uniformMatrix3fv(this.addr,!1,ji),st(t,i)}}function yc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(ot(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),st(t,n)}else{if(ot(t,i))return;Ji.set(i),e.uniformMatrix4fv(this.addr,!1,Ji),st(t,i)}}function Oc(e,n){const t=this.cache;n=Number(n),t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Fc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2iv(this.addr,n),st(t,n)}}function Bc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3iv(this.addr,n),st(t,n)}}function Gc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4iv(this.addr,n),st(t,n)}}function Hc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function Vc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(ot(t,n))return;e.uniform2uiv(this.addr,n),st(t,n)}}function Wc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(ot(t,n))return;e.uniform3uiv(this.addr,n),st(t,n)}}function kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(ot(t,n))return;e.uniform4uiv(this.addr,n),st(t,n)}}function An(e){return e.version===0&&(e.compareFunction=gr,e.needsUpdate=!0),e}function zc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=An(Kr):s=qr,t.setTexture2D(n||s,l)}function Xc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||$r,l)}function qc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=An(Yr):s=Qr,t.setTextureCube(n||s,l)}function Kc(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||Zr,l)}function Yc(e){switch(e){case 5126:return Pc;case 35664:return wc;case 35665:return Dc;case 35666:return Uc;case 35674:return Nc;case 35675:return Ic;case 35676:return yc;case 5124:case 35670:return Oc;case 35667:case 35671:return Fc;case 35668:case 35672:return Bc;case 35669:case 35673:return Gc;case 5125:return Hc;case 36294:return Vc;case 36295:return Wc;case 36296:return kc;case 35678:case 36198:case 36298:case 36306:case 35682:return zc;case 35679:case 36299:case 36307:return Xc;case 35680:case 36300:case 36308:case 36293:return qc;case 36289:case 36303:case 36311:case 36292:return Kc}}function Zc(e,n){e.uniform1fv(this.addr,n)}function $c(e,n){const t=nn(n,this.size,2);e.uniform2fv(this.addr,t)}function Qc(e,n){const t=nn(n,this.size,3);e.uniform3fv(this.addr,t)}function Jc(e,n){const t=nn(n,this.size,4);e.uniform4fv(this.addr,t)}function jc(e,n){const t=nn(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function ef(e,n){const t=nn(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function tf(e,n){const t=nn(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function nf(e,n){e.uniform1iv(this.addr,n)}function rf(e,n){e.uniform2iv(this.addr,n)}function af(e,n){e.uniform3iv(this.addr,n)}function of(e,n){e.uniform4iv(this.addr,n)}function sf(e,n){e.uniform1uiv(this.addr,n)}function lf(e,n){e.uniform2uiv(this.addr,n)}function cf(e,n){e.uniform3uiv(this.addr,n)}function ff(e,n){e.uniform4uiv(this.addr,n)}function df(e,n,t){const i=this.cache,l=n.length,s=Rn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=An(Kr):d=qr;for(let T=0;T!==l;++T)t.setTexture2D(n[T]||d,s[T])}function uf(e,n,t){const i=this.cache,l=n.length,s=Rn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let d=0;d!==l;++d)t.setTexture3D(n[d]||$r,s[d])}function pf(e,n,t){const i=this.cache,l=n.length,s=Rn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=An(Yr):d=Qr;for(let T=0;T!==l;++T)t.setTextureCube(n[T]||d,s[T])}function hf(e,n,t){const i=this.cache,l=n.length,s=Rn(t,l);ot(i,s)||(e.uniform1iv(this.addr,s),st(i,s));for(let d=0;d!==l;++d)t.setTexture2DArray(n[d]||Zr,s[d])}function mf(e){switch(e){case 5126:return Zc;case 35664:return $c;case 35665:return Qc;case 35666:return Jc;case 35674:return jc;case 35675:return ef;case 35676:return tf;case 5124:case 35670:return nf;case 35667:case 35671:return rf;case 35668:case 35672:return af;case 35669:case 35673:return of;case 5125:return sf;case 36294:return lf;case 36295:return cf;case 36296:return ff;case 35678:case 36198:case 36298:case 36306:case 35682:return df;case 35679:case 36299:case 36307:return uf;case 35680:case 36300:case 36308:case 36293:return pf;case 36289:case 36303:case 36311:case 36292:return hf}}class _f{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Yc(t.type)}}class gf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mf(t.type)}}class vf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,d=l.length;s!==d;++s){const T=l[s];T.setValue(n,t[T.id],i)}}}const yn=/(\w+)(\])?(\[|\.)?/g;function tr(e,n){e.seq.push(n),e.map[n.id]=n}function Sf(e,n,t){const i=e.name,l=i.length;for(yn.lastIndex=0;;){const s=yn.exec(i),d=yn.lastIndex;let T=s[1];const x=s[2]==="]",b=s[3];if(x&&(T=T|0),b===void 0||b==="["&&d+2===l){tr(t,b===void 0?new _f(T,e,n):new gf(T,e,n));break}else{let w=t.map[T];w===void 0&&(w=new vf(T),tr(t,w)),t=w}}}class En{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const T=n.getActiveUniform(t,d),x=n.getUniformLocation(t,T.name);Sf(T,x,this)}const l=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(d):s.push(d);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,d=t.length;s!==d;++s){const T=t[s],x=i[T.id];x.needsUpdate!==!1&&T.setValue(n,x.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const d=n[l];d.id in t&&i.push(d)}return i}}function nr(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const Ef=37297;let Mf=0;function xf(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=l;d<s;d++){const T=d+1;i.push(`${T===n?">":" "} ${T}: ${t[d]}`)}return i.join(`
`)}const ir=new Fe;function Tf(e){et._getMatrix(ir,et.workingColorSpace,e);const n=`mat3( ${ir.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(e)){case Ur:return[n,"LinearTransferOETF"];case Xe:return[n,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function rr(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const T=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+xf(e.getShaderSource(n),T)}else return s}function Rf(e,n){const t=Tf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Af={[Gr]:"Linear",[Br]:"Reinhard",[Fr]:"Cineon",[Or]:"ACESFilmic",[yr]:"AgX",[Ir]:"Neutral",[Nr]:"Custom"};function bf(e,n){const t=Af[n];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mn=new ke;function Cf(){et.getLuminanceCoefficients(mn);const e=mn.x.toFixed(4),n=mn.y.toFixed(4),t=mn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ln).join(`
`)}function Pf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function wf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),d=s.name;let T=1;s.type===e.FLOAT_MAT2&&(T=2),s.type===e.FLOAT_MAT3&&(T=3),s.type===e.FLOAT_MAT4&&(T=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:T}}return t}function ln(e){return e!==""}function ar(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function or(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const Df=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wn(e){return e.replace(Df,Uf)}function Uf(e,n){const t=Ue[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return Wn(t)}const Nf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sr(e){return e.replace(Nf,If)}function If(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function lr(e){let n=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?n+=`
#define HIGH_PRECISION`:e.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}const yf={[_n]:"SHADOWMAP_TYPE_PCF",[sn]:"SHADOWMAP_TYPE_VSM"};function Of(e){return yf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ff={[qt]:"ENVMAP_MODE_REFRACTION"};function Bf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Ff[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Gf={[_o]:"ENVMAP_BLENDING_MULTIPLY",[mo]:"ENVMAP_BLENDING_MIX",[ho]:"ENVMAP_BLENDING_ADD"};function Hf(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Gf[e.combine]||"ENVMAP_BLENDING_NONE"}function Vf(e,n,t,i){const l=e.getContext(),s=t.defines;let d=t.vertexShader,T=t.fragmentShader;const x=Of(t),b=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",R=Bf(t),w=Hf(t),_=Lf(t),M=Pf(s),v=l.createProgram();let O,f,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(O=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ln).join(`
`),O.length>0&&(O+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ln).join(`
`),f.length>0&&(f+=`
`)):(O=[lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+R:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ln).join(`
`),f=[lr(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+b:"",t.envMap?"#define "+R:"",t.envMap?"#define "+w:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+x:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ot?"#define TONE_MAPPING":"",t.toneMapping!==Ot?Ue.tonemapping_pars_fragment:"",t.toneMapping!==Ot?bf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ue.colorspace_pars_fragment,Rf("linearToOutputTexel",t.outputColorSpace),Cf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ln).join(`
`)),d=Wn(d),d=ar(d,t),d=or(d,t),T=Wn(T),T=ar(T,t),T=or(T,t),d=sr(d),T=sr(T),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,O=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+O,f=["#define varying in",t.glslVersion===Xi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=c+O+d,y=c+f+T,C=nr(l,l.VERTEX_SHADER,E),D=nr(l,l.FRAGMENT_SHADER,y);l.attachShader(v,C),l.attachShader(v,D),t.index0AttributeName!==void 0?l.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(v,0,"position"),l.linkProgram(v);function m(A){if(e.debug.checkShaderErrors){const F=l.getProgramInfoLog(v)||"",q=l.getShaderInfoLog(C)||"",U=l.getShaderInfoLog(D)||"",W=F.trim(),J=q.trim(),Q=U.trim();let G=!0,j=!0;if(l.getProgramParameter(v,l.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,v,C,D);else{const K=rr(l,C,"vertex"),te=rr(l,D,"fragment");Je("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(v,l.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+K+`
`+te)}else W!==""?Ve("WebGLProgram: Program Info Log:",W):(J===""||Q==="")&&(j=!1);j&&(A.diagnostics={runnable:G,programLog:W,vertexShader:{log:J,prefix:O},fragmentShader:{log:Q,prefix:f}})}l.deleteShader(C),l.deleteShader(D),r=new En(l,v),p=wf(l,v)}let r;this.getUniforms=function(){return r===void 0&&m(this),r};let p;this.getAttributes=function(){return p===void 0&&m(this),p};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=l.getProgramParameter(v,Ef)),k},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mf++,this.cacheKey=n,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=D,this}let Wf=0;class kf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new zf(n),t.set(n,i)),i}}class zf{constructor(n){this.id=Wf++,this.code=n,this.usedTimes=0}}function Xf(e){return e===Qt||e===Gn||e===Hn}function qf(e,n,t,i,l,s){const d=new uo,T=new kf,x=new Set,b=[],R=new Map,w=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(r){return x.add(r),r===0?"uv":`uv${r}`}function v(r,p,k,A,F,q){const U=A.fog,W=F.geometry,J=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?A.environment:null,Q=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,G=n.get(r.envMap||J,Q),j=_[r.type];let K=i.precision;r.precision!==null&&(K=i.getMaxPrecision(r.precision),K!==r.precision&&Ve("WebGLProgram.getParameters:",r.precision,"not supported, using",K,"instead."));const te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=te!==void 0?te.length:0;let xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let He,X,pe,ve;if(j){const fe=Dt[j];He=fe.vertexShader,X=fe.fragmentShader}else{He=r.vertexShader,X=r.fragmentShader;const fe=T.getVertexShaderStage(r),De=T.getFragmentShaderStage(r);T.update(r,fe,De),pe=fe.id,ve=De.id}const be=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ie=F.isInstancedMesh===!0,ht=F.isBatchedMesh===!0,Le=!!r.map,qe=!!r.matcap,Ye=!!G,ye=Ye&&G.isPMREMTexture===!0,ct=!!r.aoMap,tt=!!r.lightMap,Et=!!r.bumpMap&&r.wireframe===!1,Ze=!!r.normalMap,At=!!r.displacementMap,ft=!!r.emissiveMap,vt=!!r.metalnessMap,Mt=!!r.roughnessMap,xt=r.anisotropy>0,S=r.clearcoat>0,Tt=r.diffuseRoughness>0,$e=r.dispersion>0,Qe=r.retroreflectivity>0,re=r.iridescence>0,rt=r.sheen>0,Re=r.transmission>0,Pe=xt&&!!r.anisotropyMap,u=S&&!!r.clearcoatMap,a=S&&!!r.clearcoatNormalMap,L=S&&!!r.clearcoatRoughnessMap,Y=Tt&&!!r.diffuseRoughnessMap,z=re&&!!r.iridescenceMap,ne=re&&!!r.iridescenceThicknessMap,ae=rt&&!!r.sheenColorMap,H=rt&&!!r.sheenRoughnessMap,V=!!r.specularMap,ie=!!r.specularColorMap,me=!!r.specularIntensityMap,h=Re&&!!r.transmissionMap,B=Re&&!!r.thicknessMap,Z=!!r.gradientMap,ee=!!r.alphaMap,le=r.alphaTest>0,ce=!!r.alphaHash,Ae=!!r.extensions;let $=Ot;r.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&($=e.toneMapping);const we=ye?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ee={shaderID:j,shaderType:r.type,shaderName:r.name,vertexShader:He,fragmentShader:X,defines:r.defines,customVertexShaderID:pe,customFragmentShaderID:ve,isRawShaderMaterial:r.isRawShaderMaterial===!0,glslVersion:r.glslVersion,precision:K,batching:ht,batchingColor:ht&&F._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&F.instanceColor!==null,instancingMorph:Ie&&F.morphTexture!==null,outputColorSpace:be===null?e.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!r.alphaToCoverage,map:Le,matcap:qe,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:ye,envMapMaxLod:ye?we.length-1:null,envMapSize:ye?we[0].width:null,aoMap:ct,lightMap:tt,bumpMap:Et,normalMap:Ze,displacementMap:At,emissiveMap:ft,normalMapObjectSpace:Ze&&r.normalMapType===to,normalMapTangentSpace:Ze&&r.normalMapType===pi,packedNormalMap:Ze&&r.normalMapType===pi&&Xf(r.normalMap.format),metalnessMap:vt,roughnessMap:Mt,anisotropy:xt,anisotropyMap:Pe,clearcoat:S,clearcoatMap:u,clearcoatNormalMap:a,clearcoatRoughnessMap:L,diffuseRoughness:Tt,diffuseRoughnessMap:Y,dispersion:$e,retroreflection:Qe,iridescence:re,iridescenceMap:z,iridescenceThicknessMap:ne,sheen:rt,sheenColorMap:ae,sheenRoughnessMap:H,specularMap:V,specularColorMap:ie,specularIntensityMap:me,transmission:Re,transmissionMap:h,thicknessMap:B,gradientMap:Z,opaque:r.transparent===!1&&r.blending===gn&&r.alphaToCoverage===!1,alphaMap:ee,alphaTest:le,alphaHash:ce,combine:r.combine,mapUv:Le&&M(r.map.channel),aoMapUv:ct&&M(r.aoMap.channel),lightMapUv:tt&&M(r.lightMap.channel),bumpMapUv:Et&&M(r.bumpMap.channel),normalMapUv:Ze&&M(r.normalMap.channel),displacementMapUv:At&&M(r.displacementMap.channel),emissiveMapUv:ft&&M(r.emissiveMap.channel),metalnessMapUv:vt&&M(r.metalnessMap.channel),roughnessMapUv:Mt&&M(r.roughnessMap.channel),anisotropyMapUv:Pe&&M(r.anisotropyMap.channel),clearcoatMapUv:u&&M(r.clearcoatMap.channel),clearcoatNormalMapUv:a&&M(r.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&M(r.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&M(r.diffuseRoughnessMap.channel),iridescenceMapUv:z&&M(r.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&M(r.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&M(r.sheenColorMap.channel),sheenRoughnessMapUv:H&&M(r.sheenRoughnessMap.channel),specularMapUv:V&&M(r.specularMap.channel),specularColorMapUv:ie&&M(r.specularColorMap.channel),specularIntensityMapUv:me&&M(r.specularIntensityMap.channel),transmissionMapUv:h&&M(r.transmissionMap.channel),thicknessMapUv:B&&M(r.thicknessMap.channel),alphaMapUv:ee&&M(r.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ze||xt),vertexNormals:!!W.attributes.normal,vertexColors:r.vertexColors,vertexAlphas:r.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(Le||ee),fog:!!U,useFog:r.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:r.wireframe===!1&&(r.flatShading===!0||W.attributes.normal===void 0&&Ze===!1&&(r.isMeshLambertMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isMeshPhysicalMaterial)),sizeAttenuation:r.sizeAttenuation===!0,logarithmicDepthBuffer:w,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:xe,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(fe=>fe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:r.dithering,shadowMapEnabled:e.shadowMap.enabled&&k.length>0,shadowMapType:e.shadowMap.type,toneMapping:$,decodeVideoTexture:Le&&r.map.isVideoTexture===!0&&et.getTransfer(r.map.colorSpace)===Xe,decodeVideoTextureEmissive:ft&&r.emissiveMap.isVideoTexture===!0&&et.getTransfer(r.emissiveMap.colorSpace)===Xe,premultipliedAlpha:r.premultipliedAlpha,doubleSided:r.side===yt,flipSided:r.side===St,useDepthPacking:r.depthPacking>=0,depthPacking:r.depthPacking||0,index0AttributeName:r.index0AttributeName,extensionClipCullDistance:Ae&&r.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&r.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:r.customProgramCacheKey()};return Ee.vertexUv1s=x.has(1),Ee.vertexUv2s=x.has(2),Ee.vertexUv3s=x.has(3),x.clear(),Ee}function O(r){const p=[];if(r.shaderID?p.push(r.shaderID):(p.push(r.customVertexShaderID),p.push(r.customFragmentShaderID)),r.defines!==void 0)for(const k in r.defines)p.push(k),p.push(r.defines[k]);return r.isRawShaderMaterial===!1&&(f(p,r),c(p,r)),p.push(r.customProgramCacheKey),p.join()}function f(r,p){r.push(p.precision),r.push(p.outputColorSpace),r.push(p.envMapMode),r.push(p.envMapPMREM),r.push(p.envMapMaxLod),r.push(p.envMapSize),r.push(p.mapUv),r.push(p.alphaMapUv),r.push(p.lightMapUv),r.push(p.aoMapUv),r.push(p.bumpMapUv),r.push(p.normalMapUv),r.push(p.displacementMapUv),r.push(p.emissiveMapUv),r.push(p.metalnessMapUv),r.push(p.roughnessMapUv),r.push(p.anisotropyMapUv),r.push(p.clearcoatMapUv),r.push(p.clearcoatNormalMapUv),r.push(p.clearcoatRoughnessMapUv),r.push(p.diffuseRoughnessMapUv),r.push(p.iridescenceMapUv),r.push(p.iridescenceThicknessMapUv),r.push(p.sheenColorMapUv),r.push(p.sheenRoughnessMapUv),r.push(p.specularMapUv),r.push(p.specularColorMapUv),r.push(p.specularIntensityMapUv),r.push(p.transmissionMapUv),r.push(p.thicknessMapUv),r.push(p.combine),r.push(p.fogExp2),r.push(p.sizeAttenuation),r.push(p.morphTargetsCount),r.push(p.numSunLights),r.push(p.numDirLights),r.push(p.numPointLights),r.push(p.numSpotLights),r.push(p.numSpotLightMaps),r.push(p.numHemiLights),r.push(p.numRectAreaLights),r.push(p.numSunLightShadows),r.push(p.numDirLightShadows),r.push(p.numPointLightShadows),r.push(p.numSpotLightShadows),r.push(p.numSpotLightShadowsWithMaps),r.push(p.numLightProbeGrids),r.push(p.shadowMapType),r.push(p.toneMapping),r.push(p.numClippingPlanes),r.push(p.numClipIntersection),r.push(p.depthPacking)}function c(r,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),r.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),r.push(d.mask)}function E(r){const p=_[r.type];let k;if(p){const A=Dt[p];k=eo.clone(A.uniforms)}else k=r.uniforms;return k}function y(r,p){let k=R.get(p);return k!==void 0?++k.usedTimes:(k=new Vf(e,p,r,l),b.push(k),R.set(p,k)),k}function C(r){if(--r.usedTimes===0){const p=b.indexOf(r);b[p]=b[b.length-1],b.pop(),R.delete(r.cacheKey),r.destroy()}}function D(r){T.remove(r)}function m(){T.dispose()}return{getParameters:v,getProgramCacheKey:O,getUniforms:E,acquireProgram:y,releaseProgram:C,releaseShaderCache:D,programs:b,dispose:m}}function Kf(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let T=e.get(d);return T===void 0&&(T={},e.set(d,T)),T}function i(d){e.delete(d)}function l(d,T,x){e.get(d)[T]=x}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function Yf(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function cr(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function fr(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function d(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function T(_,M,v,O,f,c){let E=e[n];return E===void 0?(E={id:_.id,object:_,geometry:M,material:v,materialVariant:d(_),groupOrder:O,renderOrder:_.renderOrder,z:f,group:c},e[n]=E):(E.id=_.id,E.object=_,E.geometry=M,E.material=v,E.materialVariant=d(_),E.groupOrder=O,E.renderOrder=_.renderOrder,E.z=f,E.group=c),n++,E}function x(_,M,v,O,f,c,E){E.reversedDepth===!0&&(f=-f);const y=T(_,M,v,O,f,c);v.transmission>0?i.push(y):v.transparent===!0?l.push(y):t.push(y)}function b(_,M,v,O,f,c){const E=T(_,M,v,O,f,c);v.transmission>0?i.unshift(E):v.transparent===!0?l.unshift(E):t.unshift(E)}function R(_,M){t.length>1&&t.sort(_||Yf),i.length>1&&i.sort(M||cr),l.length>1&&l.sort(M||cr)}function w(){for(let _=n,M=e.length;_<M;_++){const v=e[_];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:x,unshift:b,finish:w,sort:R}}function Zf(){let e=new WeakMap;function n(i,l){const s=e.get(i);let d;return s===void 0?(d=new fr,e.set(i,[d])):l>=s.length?(d=new fr,s.push(d)):d=s[l],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function $f(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new ke,color:new je};break;case"SpotLight":t={position:new ke,direction:new ke,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ke,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ke,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new ke,halfWidth:new ke,halfHeight:new ke};break}return e[n.id]=t,t}}}function Qf(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let Jf=0;function jf(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function ed(e){const n=new $f,t=Qf(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new ke,s=new Zt,d=new Zt;function T(b){let R=0,w=0,_=0,M=0,v=0,O=0,f=0,c=0,E=0,y=0,C=0,D=0,m=0,r=0,p=0,k=0;b.sort(jf);for(let F=0,q=b.length;F<q;F++){const U=b[F],W=U.color,J=U.intensity,Q=U.distance;let G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qt?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)R+=W.r*J,w+=W.g*J,_+=W.b*J;else if(U.isSunLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[v]=te,i.sunShadowMap[v]=G;const Me=K.getViewportCount();for(let xe=0;xe<Me;xe++)i.sunShadowMatrix[O+xe]=K.getMatrix(xe),i.sunShadowCascade[O+xe]=K._cascadeData[xe];O+=Me,v++}i.sun[M]=j,M++}else if(U.isDirectionalLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=G,i.directionalShadowMatrix[f]=U.shadow.matrix,D++}i.directional[f]=j,f++}else if(U.isSpotLight){const j=n.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(W).multiplyScalar(J),j.distance=Q,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[E]=j;const K=U.shadow;if(U.map&&(i.spotLightMap[p]=U.map,p++,K.updateMatrices(U),U.castShadow&&k++),i.spotLightMatrix[E]=K.matrix,U.castShadow){const te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,i.spotShadow[E]=te,i.spotShadowMap[E]=G,r++}E++}else if(U.isRectAreaLight){const j=n.get(U);j.color.copy(W).multiplyScalar(J),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=j,y++}else if(U.isPointLight){const j=n.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const K=U.shadow,te=t.get(U);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=G,i.pointShadowMatrix[c]=U.shadow.matrix,m++}i.point[c]=j,c++}else if(U.isHemisphereLight){const j=n.get(U);j.skyColor.copy(U.color).multiplyScalar(J),j.groundColor.copy(U.groundColor).multiplyScalar(J),i.hemi[C]=j,C++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=R,i.ambient[1]=w,i.ambient[2]=_;const A=i.hash;(A.sunLength!==M||A.directionalLength!==f||A.pointLength!==c||A.spotLength!==E||A.rectAreaLength!==y||A.hemiLength!==C||A.numSunShadows!==v||A.numDirectionalShadows!==D||A.numPointShadows!==m||A.numSpotShadows!==r||A.numSpotMaps!==p)&&(i.sun.length=M,i.directional.length=f,i.spot.length=E,i.rectArea.length=y,i.point.length=c,i.hemi.length=C,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=O,i.sunShadowCascade.length=O,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=m,i.pointShadowMap.length=m,i.pointShadowMatrix.length=m,i.spotShadow.length=r,i.spotShadowMap.length=r,i.spotLightMatrix.length=r+p-k,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=k,A.sunLength=M,A.directionalLength=f,A.pointLength=c,A.spotLength=E,A.rectAreaLength=y,A.hemiLength=C,A.numSunShadows=v,A.numDirectionalShadows=D,A.numPointShadows=m,A.numSpotShadows=r,A.numSpotMaps=p,i.version=Jf++)}function x(b,R){let w=0,_=0,M=0,v=0,O=0,f=0;const c=R.matrixWorldInverse;for(let E=0,y=b.length;E<y;E++){const C=b[E];if(C.isSunLight){const D=i.sun[w];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(c),w++}else if(C.isDirectionalLight){const D=i.directional[_];D.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(c),_++}else if(C.isSpotLight){const D=i.spot[v];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(c),D.direction.setFromMatrixPosition(C.matrixWorld),l.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(c),v++}else if(C.isRectAreaLight){const D=i.rectArea[O];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(c),d.identity(),s.copy(C.matrixWorld),s.premultiply(c),d.extractRotation(s),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),O++}else if(C.isPointLight){const D=i.point[M];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(c),M++}else if(C.isHemisphereLight){const D=i.hemi[f];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(c),f++}}}return{setup:T,setupView:x,state:i}}function dr(e){const n=new ed(e),t=[],i=[],l=[];function s(w){R.camera=w,t.length=0,i.length=0,l.length=0}function d(w){w.isLightProbeGrid?l.push(w):t.push(w)}function T(w){i.push(w)}function x(){n.setup(t),l.sort((w,_)=>w.priority-_.priority||w.id-_.id)}function b(w){n.setupView(t,w)}const R={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:R,setupLights:x,setupLightsView:b,pushLight:d,pushShadow:T}}function td(e){let n=new WeakMap;function t(l,s=0){const d=n.get(l);let T;return d===void 0?(T=new dr(e),n.set(l,[T])):s>=d.length?(T=new dr(e),d.push(T)):T=d[s],T}function i(){n=new WeakMap}return{get:t,dispose:i}}const nd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,id=`uniform sampler2D shadow_pass;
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
}`,rd=[new ke(1,0,0),new ke(-1,0,0),new ke(0,1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1)],ad=[new ke(0,-1,0),new ke(0,-1,0),new ke(0,0,1),new ke(0,0,-1),new ke(0,-1,0),new ke(0,-1,0)],ur=new Zt,on=new ke,On=new ke;function od(e,n,t){let i=new hr;const l=new gt,s=new gt,d=new _t,T=new ya,x=new Oa,b={},R=t.maxTextureSize,w={[fn]:St,[St]:fn,[yt]:yt},_=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:nd,fragmentShader:id}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const v=new kn;v.setAttribute("position",new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const O=new zt(v,_),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_n;let c=this.type;this.render=function(m,r,p){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||m.length===0)return;this.type===Fa&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_n);const k=e.getRenderTarget(),A=e.getActiveCubeFace(),F=e.getActiveMipmapLevel(),q=e.state;q.setBlending(Yt),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const U=c!==this.type;U&&r.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(J=>J.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,J=m.length;W<J;W++){const Q=m[W],G=Q.shadow;if(G===void 0){Ve("WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const j=G.getFrameExtents();l.multiply(j),s.copy(G.mapSize),(l.x>R||l.y>R)&&(l.x>R&&(s.x=Math.floor(R/j.x),l.x=s.x*j.x,G.mapSize.x=s.x),l.y>R&&(s.y=Math.floor(R/j.y),l.y=s.y*j.y,G.mapSize.y=s.y));const K=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===sn){if(Q.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new It(l.x,l.y,{format:Qt,type:Ft,minFilter:Lt,magFilter:Lt,generateMipmaps:!1}),G.map.texture.name=Q.name+".shadowMap",G.map.depthTexture=new dn(l.x,l.y,Nt),G.map.depthTexture.name=Q.name+".shadowMapDepth",G.map.depthTexture.format=Jt,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt}else Q.isPointLight?(G.map=new qn(l.x),G.map.depthTexture=new Sr(l.x,Xt)):(G.map=new It(l.x,l.y),G.map.depthTexture=new dn(l.x,l.y,Xt)),G.map.depthTexture.name=Q.name+".shadowMap",G.map.depthTexture.format=Jt,this.type===_n?(G.map.depthTexture.compareFunction=K?mr:_r,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Rt,G.map.depthTexture.magFilter=Rt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const te=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Q.isPointLight!==!0&&G.updateMatrices(Q,p);const Me=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:p.layers;for(let xe=0;xe<te;xe++){const He=G.getCamera(xe);if(Q.isPointLight){const X=G.camera,pe=G.matrix,ve=Q.distance||X.far;ve!==X.far&&(X.far=ve,X.updateProjectionMatrix()),on.setFromMatrixPosition(Q.matrixWorld),X.position.copy(on),On.copy(X.position),On.add(rd[xe]),X.up.copy(ad[xe]),X.lookAt(On),X.updateMatrixWorld(),pe.makeTranslation(-on.x,-on.y,-on.z),ur.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ur,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(G.map),e.clear());const X=G.getViewport(xe);d.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),q.viewport(d)}i=G.getFrustum(xe),C(r,p,He,Q,Me,this.type)}G.isPointLightShadow!==!0&&this.type===sn&&E(G,p),G.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(k,A,F)};function E(m,r){const p=n.update(O);_.defines.VSM_SAMPLES!==m.blurSamples&&(_.defines.VSM_SAMPLES=m.blurSamples,M.defines.VSM_SAMPLES=m.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),m.mapPass===null?m.mapPass=new It(l.x,l.y,{format:Qt,type:Ft}):(m.mapPass.width!==m.map.width||m.mapPass.height!==m.map.height)&&m.mapPass.setSize(m.map.width,m.map.height),_.uniforms.shadow_pass.value=m.map.depthTexture,_.uniforms.resolution.value.set(m.map.width,m.map.height),_.uniforms.radius.value=m.radius,e.setRenderTarget(m.mapPass),e.clear(),e.renderBufferDirect(r,null,p,_,O,null),M.uniforms.shadow_pass.value=m.mapPass.texture,M.uniforms.resolution.value.set(m.map.width,m.map.height),M.uniforms.radius.value=m.radius,e.setRenderTarget(m.map),e.clear(),e.renderBufferDirect(r,null,p,M,O,null)}function y(m,r,p,k){let A=null;const F=p.isPointLight===!0?m.customDistanceMaterial:m.customDepthMaterial;if(F!==void 0)A=F;else if(A=p.isPointLight===!0?x:T,e.localClippingEnabled&&r.clipShadows===!0&&Array.isArray(r.clippingPlanes)&&r.clippingPlanes.length!==0||r.displacementMap&&r.displacementScale!==0||r.alphaMap&&r.alphaTest>0||r.map&&r.alphaTest>0||r.alphaToCoverage===!0){const q=A.uuid,U=r.uuid;let W=b[q];W===void 0&&(W={},b[q]=W);let J=W[U];J===void 0&&(J=A.clone(),W[U]=J,r.addEventListener("dispose",D)),A=J}if(A.visible=r.visible,A.wireframe=r.wireframe,k===sn?A.side=r.shadowSide!==null?r.shadowSide:r.side:A.side=r.shadowSide!==null?r.shadowSide:w[r.side],A.alphaMap=r.alphaMap,A.alphaTest=r.alphaToCoverage===!0?.5:r.alphaTest,A.map=r.map,A.clipShadows=r.clipShadows,A.clippingPlanes=r.clippingPlanes,A.clipIntersection=r.clipIntersection,A.displacementMap=r.displacementMap,A.displacementScale=r.displacementScale,A.displacementBias=r.displacementBias,A.wireframeLinewidth=r.wireframeLinewidth,A.linewidth=r.linewidth,p.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const q=e.properties.get(A);q.light=p}return A}function C(m,r,p,k,A,F){if(m.visible===!1)return;if(m.layers.test(A)&&(m.isMesh||m.isLine||m.isPoints)&&(m.castShadow||m.receiveShadow&&F===sn)&&(!m.frustumCulled||m.intersectsFrustum(i))){m.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,m.matrixWorld);const W=n.update(m),J=m.material;if(Array.isArray(J)){const Q=W.groups;for(let G=0,j=Q.length;G<j;G++){const K=Q[G],te=J[K.materialIndex];if(te&&te.visible){const Me=y(m,te,k,F);m.onBeforeShadow(e,m,r,p,W,Me,K),e.renderBufferDirect(p,null,W,Me,m,K),m.onAfterShadow(e,m,r,p,W,Me,K)}}}else if(J.visible){const Q=y(m,J,k,F);m.onBeforeShadow(e,m,r,p,W,Q,null),e.renderBufferDirect(p,null,W,Q,m,null),m.onAfterShadow(e,m,r,p,W,Q,null)}}const U=m.children;for(let W=0,J=U.length;W<J;W++)C(U[W],r,p,k,A,F)}function D(m){m.target.removeEventListener("dispose",D);for(const p in b){const k=b[p],A=m.target.uuid;A in k&&(k[A].dispose(),delete k[A])}}}function sd(e,n){function t(){let h=!1;const B=new _t;let Z=null;const ee=new _t(0,0,0,0);return{setMask:function(le){Z!==le&&!h&&(e.colorMask(le,le,le,le),Z=le)},setLocked:function(le){h=le},setClear:function(le,ce,Ae,$,we){we===!0&&(le*=$,ce*=$,Ae*=$),B.set(le,ce,Ae,$),ee.equals(B)===!1&&(e.clearColor(le,ce,Ae,$),ee.copy(B))},reset:function(){h=!1,Z=null,ee.set(-1,0,0,0)}}}function i(){let h=!1,B=!1,Z=null,ee=null,le=null;return{setReversed:function(ce){if(B!==ce){const Ae=n.get("EXT_clip_control");ce?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),B=ce;const $=le;le=null,this.setClear($)}},getReversed:function(){return B},setTest:function(ce){ce?he(e.DEPTH_TEST):Ie(e.DEPTH_TEST)},setMask:function(ce){Z!==ce&&!h&&(e.depthMask(ce),Z=ce)},setFunc:function(ce){if(B&&(ce=So[ce]),ee!==ce){switch(ce){case $a:e.depthFunc(e.NEVER);break;case Za:e.depthFunc(e.ALWAYS);break;case Ya:e.depthFunc(e.LESS);break;case oi:e.depthFunc(e.LEQUAL);break;case Ka:e.depthFunc(e.EQUAL);break;case qa:e.depthFunc(e.GEQUAL);break;case Xa:e.depthFunc(e.GREATER);break;case za:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ee=ce}},setLocked:function(ce){h=ce},setClear:function(ce){le!==ce&&(le=ce,B&&(ce=1-ce),e.clearDepth(ce))},reset:function(){h=!1,Z=null,ee=null,le=null,B=!1}}}function l(){let h=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null;return{setTest:function(Ee){h||(Ee?he(e.STENCIL_TEST):Ie(e.STENCIL_TEST))},setMask:function(Ee){B!==Ee&&!h&&(e.stencilMask(Ee),B=Ee)},setFunc:function(Ee,fe,De){(Z!==Ee||ee!==fe||le!==De)&&(e.stencilFunc(Ee,fe,De),Z=Ee,ee=fe,le=De)},setOp:function(Ee,fe,De){(ce!==Ee||Ae!==fe||$!==De)&&(e.stencilOp(Ee,fe,De),ce=Ee,Ae=fe,$=De)},setLocked:function(Ee){h=Ee},setClear:function(Ee){we!==Ee&&(e.clearStencil(Ee),we=Ee)},reset:function(){h=!1,B=null,Z=null,ee=null,le=null,ce=null,Ae=null,$=null,we=null}}}const s=new t,d=new i,T=new l;let x={};const b=new WeakMap;let R={},w={},_={},M=new WeakMap,v=[],O=null,f=!1,c=null,E=null,y=null,C=null,D=null,m=null,r=null,p=new je(0,0,0),k=0,A=!1,F=null,q=null,U=null,W=null,J=null;const Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=j>=1):K.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=j>=2);let te=null,Me={};const xe=e.getParameter(e.SCISSOR_BOX),He=e.getParameter(e.VIEWPORT),X=new _t().fromArray(xe),pe=new _t().fromArray(He);function ve(h,B,Z,ee){const le=new Uint8Array(4),ce=e.createTexture();e.bindTexture(h,ce),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<Z;Ae++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(B,0,e.RGBA,1,1,ee,0,e.RGBA,e.UNSIGNED_BYTE,le):e.texImage2D(B+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,le);return ce}const be={};be[e.TEXTURE_2D]=ve(e.TEXTURE_2D,e.TEXTURE_2D,1),be[e.TEXTURE_CUBE_MAP]=ve(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[e.TEXTURE_2D_ARRAY]=ve(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),be[e.TEXTURE_3D]=ve(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),T.setClear(0),he(e.DEPTH_TEST),d.setFunc(oi),Ze(!1),At(ci),he(e.CULL_FACE),tt(Yt);function he(h){R[h]!==!0&&(e.enable(h),R[h]=!0)}function Ie(h){R[h]!==!1&&(e.disable(h),R[h]=!1)}function ht(h,B){return h===e.FRAMEBUFFER?_[e.DRAW_FRAMEBUFFER]===B&&_[e.READ_FRAMEBUFFER]===B?!1:(e.bindFramebuffer(e.FRAMEBUFFER,B),_[e.DRAW_FRAMEBUFFER]=B,_[e.READ_FRAMEBUFFER]=B,!0):_[h]===B?!1:(e.bindFramebuffer(h,B),_[h]=B,!0)}function Le(h){return h===e.FRAMEBUFFER&&(h=e.DRAW_FRAMEBUFFER),_[h]||null}function qe(h,B){let Z=v,ee=!1;if(h){Z=M.get(B),Z===void 0&&(Z=[],M.set(B,Z));const le=h.textures;if(Z.length!==le.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ce=0,Ae=le.length;ce<Ae;ce++)Z[ce]=e.COLOR_ATTACHMENT0+ce;Z.length=le.length,ee=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ee=!0);ee&&e.drawBuffers(Z)}function Ye(h){return O!==h?(e.useProgram(h),O=h,!0):!1}const ye={[an]:e.FUNC_ADD,[fa]:e.FUNC_SUBTRACT,[ca]:e.FUNC_REVERSE_SUBTRACT};ye[Eo]=e.MIN,ye[Mo]=e.MAX;const ct={[Aa]:e.ZERO,[Ra]:e.ONE,[Ta]:e.SRC_COLOR,[xa]:e.SRC_ALPHA,[Ma]:e.SRC_ALPHA_SATURATE,[Ea]:e.DST_COLOR,[Sa]:e.DST_ALPHA,[va]:e.ONE_MINUS_SRC_COLOR,[ga]:e.ONE_MINUS_SRC_ALPHA,[_a]:e.ONE_MINUS_DST_COLOR,[ma]:e.ONE_MINUS_DST_ALPHA,[ha]:e.CONSTANT_COLOR,[pa]:e.ONE_MINUS_CONSTANT_COLOR,[ua]:e.CONSTANT_ALPHA,[da]:e.ONE_MINUS_CONSTANT_ALPHA};function tt(h,B,Z,ee,le,ce,Ae,$,we,Ee){if(h===Yt){f===!0&&(Ie(e.BLEND),f=!1);return}if(f===!1&&(he(e.BLEND),f=!0),h!==ja){if(h!==c||Ee!==A){if((E!==an||D!==an)&&(e.blendEquation(e.FUNC_ADD),E=an,D=an),Ee)switch(h){case gn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ui:e.blendFunc(e.ONE,e.ONE);break;case di:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fi:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Je("WebGLState: Invalid blending: ",h);break}else switch(h){case gn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ui:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case di:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fi:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",h);break}y=null,C=null,m=null,r=null,p.set(0,0,0),k=0,c=h,A=Ee}return}le=le||B,ce=ce||Z,Ae=Ae||ee,(B!==E||le!==D)&&(e.blendEquationSeparate(ye[B],ye[le]),E=B,D=le),(Z!==y||ee!==C||ce!==m||Ae!==r)&&(e.blendFuncSeparate(ct[Z],ct[ee],ct[ce],ct[Ae]),y=Z,C=ee,m=ce,r=Ae),($.equals(p)===!1||we!==k)&&(e.blendColor($.r,$.g,$.b,we),p.copy($),k=we),c=h,A=!1}function Et(h,B){h.side===yt?Ie(e.CULL_FACE):he(e.CULL_FACE);let Z=h.side===St;B&&(Z=!Z),Ze(Z),h.blending===gn&&h.transparent===!1?tt(Yt):tt(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),d.setFunc(h.depthFunc),d.setTest(h.depthTest),d.setMask(h.depthWrite),s.setMask(h.colorWrite);const ee=h.stencilWrite;T.setTest(ee),ee&&(T.setMask(h.stencilWriteMask),T.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),T.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),vt(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ie(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(h){F!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),F=h)}function At(h){h!==Qa?(he(e.CULL_FACE),h!==q&&(h===ci?e.cullFace(e.BACK):h===Ja?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ie(e.CULL_FACE),q=h}function ft(h){h!==U&&(G&&e.lineWidth(h),U=h)}function vt(h,B,Z){h?(he(e.POLYGON_OFFSET_FILL),(W!==B||J!==Z)&&(W=B,J=Z,d.getReversed()&&(B=-B,Z=-Z),e.polygonOffset(B,Z))):Ie(e.POLYGON_OFFSET_FILL)}function Mt(h){h?he(e.SCISSOR_TEST):Ie(e.SCISSOR_TEST)}function xt(h){h===void 0&&(h=e.TEXTURE0+Q-1),te!==h&&(e.activeTexture(h),te=h)}function S(h,B,Z){Z===void 0&&(te===null?Z=e.TEXTURE0+Q-1:Z=te);let ee=Me[Z];ee===void 0&&(ee={type:void 0,texture:void 0},Me[Z]=ee),(ee.type!==h||ee.texture!==B)&&(te!==Z&&(e.activeTexture(Z),te=Z),e.bindTexture(h,B||be[h]),ee.type=h,ee.texture=B)}function Tt(){const h=Me[te];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function $e(){try{e.compressedTexImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Qe(){try{e.compressedTexImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function re(){try{e.texSubImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function rt(){try{e.texSubImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function Re(){try{e.compressedTexSubImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Pe(){try{e.compressedTexSubImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function u(){try{e.texStorage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function a(){try{e.texStorage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function L(){try{e.texImage2D(...arguments)}catch(h){Je("WebGLState:",h)}}function Y(){try{e.texImage3D(...arguments)}catch(h){Je("WebGLState:",h)}}function z(h){return w[h]!==void 0?w[h]:e.getParameter(h)}function ne(h,B){w[h]!==B&&(e.pixelStorei(h,B),w[h]=B)}function ae(h){X.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),X.copy(h))}function H(h){pe.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),pe.copy(h))}function V(h,B){let Z=b.get(B);Z===void 0&&(Z=new WeakMap,b.set(B,Z));let ee=Z.get(h);ee===void 0&&(ee=e.getUniformBlockIndex(B,h.name),e.uniformBlockBinding(B,ee,ee),Z.set(h,ee))}function ie(h,B,Z){const le=b.get(B).get(h);x[le]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,Z),x[le]=Z)}function me(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),R={},w={},te=null,Me={},_={},x={},M=new WeakMap,v=[],O=null,f=!1,c=null,E=null,y=null,C=null,D=null,m=null,r=null,p=new je(0,0,0),k=0,A=!1,F=null,q=null,U=null,W=null,J=null,X.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),T.reset()}return{buffers:{color:s,depth:d,stencil:T},enable:he,disable:Ie,bindFramebuffer:ht,getBoundFramebuffer:Le,drawBuffers:qe,useProgram:Ye,setBlending:tt,setMaterial:Et,setFlipSided:Ze,setCullFace:At,setLineWidth:ft,setPolygonOffset:vt,setScissorTest:Mt,activeTexture:xt,bindTexture:S,unbindTexture:Tt,compressedTexImage2D:$e,compressedTexImage3D:Qe,texImage2D:L,texImage3D:Y,pixelStorei:ne,getParameter:z,updateUBOMapping:V,uniformBlockBinding:ie,texStorage2D:u,texStorage3D:a,texSubImage2D:re,texSubImage3D:rt,compressedTexSubImage2D:Re,compressedTexSubImage3D:Pe,scissor:ae,viewport:H,reset:me}}function ld(e,n,t,i,l,s,d){const T=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,x=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),b=new gt,R=new WeakMap,w=new Set;let _;const M=new WeakMap,v=new Set,O=new FinalizationRegistry(u=>v.delete(u));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,a){return f?new OffscreenCanvas(u,a):po("canvas")}function E(u,a,L){let Y=1;const z=Pe(u);if((z.width>L||z.height>L)&&(Y=L/Math.max(z.width,z.height)),Y<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ne=Math.floor(Y*z.width),ae=Math.floor(Y*z.height);_===void 0&&(_=c(ne,ae));const H=a?c(ne,ae):_;return H.width=ne,H.height=ae,H.getContext("2d").drawImage(u,0,0,ne,ae),Ve("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ne+"x"+ae+")."),H}else return"data"in u&&Ve("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),u;return u}function y(u){return u.type===Nt&&(n.has("OES_texture_float_linear")===!1||n.has("EXT_color_buffer_float")===!1)?!1:u.generateMipmaps}function C(u){e.generateMipmap(u)}function D(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function m(u,a,L,Y,z,ne=!1){if(u!==null){if(e[u]!==void 0)return e[u];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let ae;Y&&(ae=n.get("EXT_texture_norm16"),ae||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=a;if(a===e.RED&&(L===e.FLOAT&&(H=e.R32F),L===e.HALF_FLOAT&&(H=e.R16F),L===e.UNSIGNED_BYTE&&(H=e.R8),L===e.UNSIGNED_SHORT&&ae&&(H=ae.R16_EXT),L===e.SHORT&&ae&&(H=ae.R16_SNORM_EXT)),a===e.RED_INTEGER&&(L===e.UNSIGNED_BYTE&&(H=e.R8UI),L===e.UNSIGNED_SHORT&&(H=e.R16UI),L===e.UNSIGNED_INT&&(H=e.R32UI),L===e.BYTE&&(H=e.R8I),L===e.SHORT&&(H=e.R16I),L===e.INT&&(H=e.R32I)),a===e.RG&&(L===e.FLOAT&&(H=e.RG32F),L===e.HALF_FLOAT&&(H=e.RG16F),L===e.UNSIGNED_BYTE&&(H=e.RG8),L===e.UNSIGNED_SHORT&&ae&&(H=ae.RG16_EXT),L===e.SHORT&&ae&&(H=ae.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(L===e.UNSIGNED_BYTE&&(H=e.RG8UI),L===e.UNSIGNED_SHORT&&(H=e.RG16UI),L===e.UNSIGNED_INT&&(H=e.RG32UI),L===e.BYTE&&(H=e.RG8I),L===e.SHORT&&(H=e.RG16I),L===e.INT&&(H=e.RG32I)),a===e.RGB_INTEGER&&(L===e.UNSIGNED_BYTE&&(H=e.RGB8UI),L===e.UNSIGNED_SHORT&&(H=e.RGB16UI),L===e.UNSIGNED_INT&&(H=e.RGB32UI),L===e.BYTE&&(H=e.RGB8I),L===e.SHORT&&(H=e.RGB16I),L===e.INT&&(H=e.RGB32I)),a===e.RGBA_INTEGER&&(L===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),L===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),L===e.UNSIGNED_INT&&(H=e.RGBA32UI),L===e.BYTE&&(H=e.RGBA8I),L===e.SHORT&&(H=e.RGBA16I),L===e.INT&&(H=e.RGBA32I)),a===e.RGB&&(L===e.UNSIGNED_SHORT&&ae&&(H=ae.RGB16_EXT),L===e.SHORT&&ae&&(H=ae.RGB16_SNORM_EXT),L===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),L===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),a===e.RGBA){const V=ne?Ur:et.getTransfer(z);L===e.FLOAT&&(H=e.RGBA32F),L===e.HALF_FLOAT&&(H=e.RGBA16F),L===e.UNSIGNED_BYTE&&(H=V===Xe?e.SRGB8_ALPHA8:e.RGBA8),L===e.UNSIGNED_SHORT&&ae&&(H=ae.RGBA16_EXT),L===e.SHORT&&ae&&(H=ae.RGBA16_SNORM_EXT),L===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),L===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function r(u,a){let L;return u?a===null||a===Xt||a===jt?L=e.DEPTH24_STENCIL8:a===Nt?L=e.DEPTH32F_STENCIL8:a===Mn&&(L=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Xt||a===jt?L=e.DEPTH_COMPONENT24:a===Nt?L=e.DEPTH_COMPONENT32F:a===Mn&&(L=e.DEPTH_COMPONENT16),L}function p(u,a){return y(u)===!0||u.isFramebufferTexture&&u.minFilter!==Rt&&u.minFilter!==Lt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function k(u){const a=new WeakRef(u);i.get(u).__ref=a,v.add(a),O.register(u,a,a)}function A(u){const a=i.get(u).__ref;a!==void 0&&(v.delete(a),O.unregister(a))}function F(u){U(u.target)}function q(u){W(u.target)}function U(u){u.removeEventListener("dispose",F),A(u),Q(u),u.isVideoTexture&&R.delete(u),u.isHTMLTexture&&w.delete(u)}function W(u){u.removeEventListener("dispose",q),A(u),j(u)}function J(){for(const u of v){const a=u.deref();a!==void 0&&(a.isRenderTarget===!0?W(a):U(a))}v.clear(),w.clear()}function Q(u){const a=i.get(u);if(a.__webglInit===void 0)return;const L=u.source,Y=M.get(L);if(Y){const z=Y[a.__cacheKey];z.usedTimes--,z.usedTimes===0&&G(u),Object.keys(Y).length===0&&M.delete(L)}i.remove(u)}function G(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const L=u.source,Y=M.get(L);delete Y[a.__cacheKey],d.memory.textures--}function j(u){const a=i.get(u);a.__depthDisposeCallback&&a.__depthDisposeCallback();const L=u.depthTexture;if(L&&L.renderTarget===u&&U(L),u.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(a.__webglFramebuffer[z]))for(let ne=0;ne<a.__webglFramebuffer[z].length;ne++)e.deleteFramebuffer(a.__webglFramebuffer[z][ne]);else e.deleteFramebuffer(a.__webglFramebuffer[z]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[z])}else{if(Array.isArray(a.__webglFramebuffer))for(let z=0;z<a.__webglFramebuffer.length;z++)e.deleteFramebuffer(a.__webglFramebuffer[z]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let z=0;z<a.__webglColorRenderbuffer.length;z++)a.__webglColorRenderbuffer[z]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[z]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const Y=u.textures;for(let z=0,ne=Y.length;z<ne;z++){const ae=i.get(Y[z]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),d.memory.textures--),i.remove(Y[z])}i.remove(u)}let K=0;function te(){K=0}function Me(){return K}function xe(u){K=u}function He(){const u=K;return u>=l.maxTextures&&Ve("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),K+=1,u}function X(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.mipmapsAutoUpdate),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function pe(u,a){const L=i.get(u);if(u.isVideoTexture&&rt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&L.__version!==u.version){const Y=u.image;if(Y===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(L,u,a);return}}else u.isExternalTexture&&(L.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,L.__webglTexture,e.TEXTURE0+a)}function ve(u,a){const L=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&L.__version!==u.version){tt(L,u,a);return}else u.isExternalTexture&&(L.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,L.__webglTexture,e.TEXTURE0+a)}function be(u,a){const L=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&L.__version!==u.version){tt(L,u,a);return}t.bindTexture(e.TEXTURE_3D,L.__webglTexture,e.TEXTURE0+a)}function he(u,a){const L=i.get(u);if(u.version>0&&L.__version!==u.version){Et(L,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,L.__webglTexture,e.TEXTURE0+a)}const Ie={[Ca]:e.REPEAT,[Fn]:e.CLAMP_TO_EDGE,[ba]:e.MIRRORED_REPEAT},ht={[Rt]:e.NEAREST,[Ln]:e.NEAREST_MIPMAP_NEAREST,[si]:e.NEAREST_MIPMAP_LINEAR,[Lt]:e.LINEAR,[La]:e.LINEAR_MIPMAP_NEAREST,[cn]:e.LINEAR_MIPMAP_LINEAR},Le={[Na]:e.NEVER,[gr]:e.ALWAYS,[Ua]:e.LESS,[_r]:e.LEQUAL,[Da]:e.EQUAL,[mr]:e.GEQUAL,[wa]:e.GREATER,[Pa]:e.NOTEQUAL};function qe(u,a){let L=a.magFilter,Y=a.minFilter;if(a.type===Nt&&a.format!==Jt&&a.format!==Gt&&n.has("OES_texture_float_linear")===!1&&((L!==Rt||Y!==Rt&&Y!==Ln)&&Er("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Rt,Y=Y!==Rt&&Y!==Lt&&a.mipmaps.length>0?Ln:Rt),e.texParameteri(u,e.TEXTURE_WRAP_S,Ie[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,Ie[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,Ie[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,ht[L]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,ht[Y]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Le[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===Rt||a.minFilter!==si&&a.minFilter!==cn||a.type===Nt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const z=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function Ye(u,a){let L=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",F),k(a));const Y=a.source;let z=M.get(Y);z===void 0&&(z={},M.set(Y,z));const ne=X(a);if(ne!==u.__cacheKey){z[ne]===void 0&&(z[ne]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,L=!0),z[ne].usedTimes++;const ae=z[u.__cacheKey];ae!==void 0&&(z[u.__cacheKey].usedTimes--,ae.usedTimes===0&&G(a)),u.__cacheKey=ne,u.__webglTexture=z[ne].texture}return L}function ye(u,a,L){return Math.floor(Math.floor(u/L)/a)}function ct(u,a,L,Y){const ne=u.updateRanges;if(ne.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,L,Y,a.data);else{ne.sort((me,h)=>me.start-h.start);let ae=0;for(let me=1;me<ne.length;me++){const h=ne[ae],B=ne[me],Z=h.start+h.count,ee=ye(B.start,a.width,4),le=ye(h.start,a.width,4);B.start<=Z+1&&ee===le&&ye(B.start+B.count-1,a.width,4)===ee?h.count=Math.max(h.count,B.start+B.count-h.start):(++ae,ne[ae]=B)}ne.length=ae+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),ie=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let me=0,h=ne.length;me<h;me++){const B=ne[me],Z=Math.floor(B.start/4),ee=Math.ceil(B.count/4),le=Z%a.width,ce=Math.floor(Z/a.width),Ae=ee,$=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,le),t.pixelStorei(e.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(e.TEXTURE_2D,0,le,ce,Ae,$,L,Y,a.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,ie)}}function tt(u,a,L){let Y=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(Y=e.TEXTURE_3D);const z=Ye(u,a),ne=a.source;t.bindTexture(Y,u.__webglTexture,e.TEXTURE0+L);const ae=i.get(ne);if(ne.version!==ae.__version||z===!0){if(t.activeTexture(e.TEXTURE0+L),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){const $=et.getPrimaries(et.workingColorSpace),we=a.colorSpace===Kt?null:et.getPrimaries(a.colorSpace),Ee=a.colorSpace===Kt||$===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let V=E(a.image,!1,l.maxTextureSize);V=Re(a,V);const ie=s.convert(a.format,a.colorSpace),me=s.convert(a.type);let h=m(a.internalFormat,ie,me,a.normalized,a.colorSpace,a.isVideoTexture);qe(Y,a);let B;const Z=a.mipmaps,ee=a.isVideoTexture!==!0,le=ae.__version===void 0||z===!0,ce=ne.dataReady,Ae=p(a,V);if(a.isDepthTexture)h=r(a.format===Gt,a.type),le&&(ee?t.texStorage2D(e.TEXTURE_2D,1,h,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,null));else if(a.isDataTexture)if(Z.length>0){ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,ie,me,B.data);a.generateMipmaps=!1}else ee?(le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height),ce&&ct(a,V,ie,me)):t.texImage2D(e.TEXTURE_2D,0,h,V.width,V.height,0,ie,me,V.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){ee&&le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,Z[0].width,Z[0].height,V.depth);for(let $=0,we=Z.length;$<we;$++)if(B=Z[$],a.format!==Ht)if(ie!==null)if(ee){if(ce)if(a.layerUpdates.size>0){const Ee=zi(B.width,B.height,a.format,a.type);for(const fe of a.layerUpdates){const De=B.data.subarray(fe*Ee/B.data.BYTES_PER_ELEMENT,(fe+1)*Ee/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,fe,B.width,B.height,1,ie,De)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,V.depth,ie,B.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,$,h,B.width,B.height,V.depth,0,B.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?ce&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,$,0,0,0,B.width,B.height,V.depth,ie,me,B.data):t.texImage3D(e.TEXTURE_2D_ARRAY,$,h,B.width,B.height,V.depth,0,ie,me,B.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{ee&&le&&t.texStorage2D(e.TEXTURE_2D,Ae,h,Z[0].width,Z[0].height);for(let $=0,we=Z.length;$<we;$++)B=Z[$],a.format!==Ht?ie!==null?ee?ce&&t.compressedTexSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,B.data):t.compressedTexImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,B.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,B.width,B.height,ie,me,B.data):t.texImage2D(e.TEXTURE_2D,$,h,B.width,B.height,0,ie,me,B.data)}else if(a.isDataArrayTexture)if(ee){if(le&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ae,h,V.width,V.height,V.depth),ce)if(a.layerUpdates.size>0){const $=zi(V.width,V.height,a.format,a.type);for(const we of a.layerUpdates){const Ee=V.data.subarray(we*$/V.data.BYTES_PER_ELEMENT,(we+1)*$/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,we,V.width,V.height,1,ie,me,Ee)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(a.isData3DTexture)ee?(le&&t.texStorage3D(e.TEXTURE_3D,Ae,h,V.width,V.height,V.depth),ce&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,me,V.data)):t.texImage3D(e.TEXTURE_3D,0,h,V.width,V.height,V.depth,0,ie,me,V.data);else if(a.isFramebufferTexture){if(le)if(ee)t.texStorage2D(e.TEXTURE_2D,Ae,h,V.width,V.height);else{let $=V.width,we=V.height;for(let Ee=0;Ee<Ae;Ee++)t.texImage2D(e.TEXTURE_2D,Ee,h,$,we,0,ie,me,null),$>>=1,we>>=1}}else if(a.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){const $=e.canvas;if($.getAttribute("content")!=="drawable"&&$.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==$){$.appendChild(V),w.add(a),$.onpaint=De=>{const it=De.changedElements;for(const bt of w)it.includes(bt.image)&&(bt.needsUpdate=!0)},$.requestPaint();return}let we;try{we=$.getElementImageDefaultSize(V)}catch(De){if(De.name!=="InvalidStateError")throw De;$.requestPaint();return}const Ee=Math.ceil(we.width),fe=Math.ceil(we.height);if(Ee===0||fe===0)return;(le||u.__width!==Ee||u.__height!==fe)&&(t.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ee,fe,0,e.RGBA,e.UNSIGNED_BYTE,null),u.__width=Ee,u.__height=fe),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:Ee,height:fe}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Z.length>0){if(ee&&le){const $=Pe(Z[0]);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}for(let $=0,we=Z.length;$<we;$++)B=Z[$],ee?ce&&t.texSubImage2D(e.TEXTURE_2D,$,0,0,ie,me,B):t.texImage2D(e.TEXTURE_2D,$,h,ie,me,B);a.generateMipmaps=!1}else if(ee){if(le){const $=Pe(V);t.texStorage2D(e.TEXTURE_2D,Ae,h,$.width,$.height)}ce&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,ie,me,V)}else t.texImage2D(e.TEXTURE_2D,0,h,ie,me,V);y(a)&&a.mipmapsAutoUpdate===!0&&C(Y),ae.__version=ne.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Et(u,a,L){if(a.image.length!==6)return;const Y=Ye(u,a),z=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+L);const ne=i.get(z);if(z.version!==ne.__version||Y===!0){t.activeTexture(e.TEXTURE0+L);const ae=et.getPrimaries(et.workingColorSpace),H=a.colorSpace===Kt?null:et.getPrimaries(a.colorSpace),V=a.colorSpace===Kt||ae===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ie=a.isCompressedTexture||a.image[0].isCompressedTexture,me=a.image[0]&&a.image[0].isDataTexture,h=[];for(let fe=0;fe<6;fe++)!ie&&!me?h[fe]=E(a.image[fe],!0,l.maxCubemapSize):h[fe]=me?a.image[fe].image:a.image[fe],h[fe]=Re(a,h[fe]);const B=h[0],Z=s.convert(a.format,a.colorSpace),ee=s.convert(a.type);let le=m(a.internalFormat,Z,ee,a.normalized,a.colorSpace);const ce=a.isVideoTexture!==!0,Ae=ne.__version===void 0||Y===!0,$=z.dataReady;let we=p(a,B);qe(e.TEXTURE_CUBE_MAP,a);let Ee;if(a.isDepthTexture){if(le=r(a.format===Gt,a.type),Ae)if(ce)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,le,B.width,B.height);else for(let fe=0;fe<6;fe++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,B.width,B.height,0,Z,ee,null)}else if(ie){ce&&Ae&&t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,B.width,B.height);for(let fe=0;fe<6;fe++){Ee=h[fe].mipmaps;for(let De=0;De<Ee.length;De++){const it=Ee[De];a.format!==Ht?Z!==null?ce?$&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,Z,it.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,it.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,0,0,it.width,it.height,Z,ee,it.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De,le,it.width,it.height,0,Z,ee,it.data)}}}else{if(Ee=a.mipmaps,ce&&Ae){Ee.length>0&&we++;const fe=Pe(h[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,we,le,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(me){ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,h[fe].width,h[fe].height,Z,ee,h[fe].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,h[fe].width,h[fe].height,0,Z,ee,h[fe].data);for(let De=0;De<Ee.length;De++){const bt=Ee[De].image[fe].image;ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,bt.width,bt.height,Z,ee,bt.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,bt.width,bt.height,0,Z,ee,bt.data)}}else{ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Z,ee,h[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,le,Z,ee,h[fe]);for(let De=0;De<Ee.length;De++){const it=Ee[De];ce?$&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,0,0,Z,ee,it.image[fe]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De+1,le,Z,ee,it.image[fe])}}}y(a)&&a.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),ne.__version=z.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function Ze(u,a,L,Y,z,ne){const ae=s.convert(L.format,L.colorSpace),H=s.convert(L.type),V=m(L.internalFormat,ae,H,L.normalized,L.colorSpace),ie=i.get(a),me=i.get(L);if(me.__renderTarget=a,!ie.__hasExternalTextures){const h=Math.max(1,a.width>>ne),B=Math.max(1,a.height>>ne);z===e.TEXTURE_3D||z===e.TEXTURE_2D_ARRAY?t.texImage3D(z,ne,V,h,B,a.depth,0,ae,H,null):t.texImage2D(z,ne,V,h,B,0,ae,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,z,me.__webglTexture,0,Qe(a)):(z===e.TEXTURE_2D||z>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,z,me.__webglTexture,ne),t.bindFramebuffer(e.FRAMEBUFFER,null)}function At(u,a,L){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const Y=a.depthTexture,z=Y&&Y.isDepthTexture?Y.type:null,ne=r(a.stencilBuffer,z),ae=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;re(a)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(a),ne,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(a),ne,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,ne,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,u)}else{const Y=a.textures;for(let z=0;z<Y.length;z++){const ne=Y[z],ae=s.convert(ne.format,ne.colorSpace),H=s.convert(ne.type),V=m(ne.internalFormat,ae,H,ne.normalized,ne.colorSpace);re(a)?T.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Qe(a),V,a.width,a.height):L?e.renderbufferStorageMultisample(e.RENDERBUFFER,Qe(a),V,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,V,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ft(u,a,L){const Y=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(a.depthTexture);z.__renderTarget=a;const ne=Y?a.depthTexture.image[0]:a.depthTexture.image;(!z.__webglTexture||ne.width!==a.width||ne.height!==a.height)&&(ne.width=a.width,ne.height=a.height,a.depthTexture.needsUpdate=!0),Y?he(a.depthTexture,0):pe(a.depthTexture,0);const ae=z.__webglTexture,H=Qe(a),V=Y?e.TEXTURE_CUBE_MAP_POSITIVE_X+L:e.TEXTURE_2D,ie=a.depthTexture.format===Gt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===Jt)re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,ae,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,ae,0);else if(a.depthTexture.format===Gt)re(a)?T.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ie,V,ae,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,ie,V,ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(u){const a=i.get(u),L=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const Y=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),Y){const z=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,Y.removeEventListener("dispose",z)};Y.addEventListener("dispose",z),a.__depthDisposeCallback=z}a.__boundDepthTexture=Y}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(L)for(let Y=0;Y<6;Y++)ft(a.__webglFramebuffer[Y],u,Y);else u.texture.mipmaps.length>0?ft(a.__webglFramebuffer[0],u,0):ft(a.__webglFramebuffer,u,0);else if(L){a.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[Y]),a.__webglDepthbuffer[Y]===void 0)a.__webglDepthbuffer[Y]=e.createRenderbuffer(),At(a.__webglDepthbuffer[Y],u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=a.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),At(a.__webglDepthbuffer,u,!1);else{const z=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,ne)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function Mt(u,a,L){const Y=i.get(u);a!==void 0&&Ze(Y.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),L!==void 0&&vt(u)}function xt(u){const a=u.texture,L=i.get(u),Y=i.get(a);u.addEventListener("dispose",q),k(u);const z=u.textures,ne=u.isWebGLCubeRenderTarget===!0,ae=z.length>1;if(ae||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=a.version,d.memory.textures++),ne){L.__webglFramebuffer=[];for(let H=0;H<6;H++)if(a.mipmaps.length>0){L.__webglFramebuffer[H]=[];for(let V=0;V<a.mipmaps.length;V++)L.__webglFramebuffer[H][V]=e.createFramebuffer()}else L.__webglFramebuffer[H]=e.createFramebuffer()}else{if(a.mipmaps.length>0){L.__webglFramebuffer=[];for(let H=0;H<a.mipmaps.length;H++)L.__webglFramebuffer[H]=e.createFramebuffer()}else L.__webglFramebuffer=e.createFramebuffer();if(ae)for(let H=0,V=z.length;H<V;H++){const ie=i.get(z[H]);ie.__webglTexture===void 0&&(ie.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&re(u)===!1){L.__webglMultisampledFramebuffer=e.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let H=0;H<z.length;H++){const V=z[H];L.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,L.__webglColorRenderbuffer[H]);const ie=s.convert(V.format,V.colorSpace),me=s.convert(V.type),h=m(V.internalFormat,ie,me,V.normalized,V.colorSpace,u.isXRRenderTarget===!0),B=Qe(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,B,h,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,L.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(L.__webglDepthRenderbuffer=e.createRenderbuffer(),At(L.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){t.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),qe(e.TEXTURE_CUBE_MAP,a);for(let H=0;H<6;H++)if(a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)Ze(L.__webglFramebuffer[H][V],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,V);else Ze(L.__webglFramebuffer[H],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);y(a)?C(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(ae){for(let H=0,V=z.length;H<V;H++){const ie=z[H],me=i.get(ie);let h=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(h=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(h,me.__webglTexture),qe(h,ie),Ze(L.__webglFramebuffer,u,ie,e.COLOR_ATTACHMENT0+H,h,0),y(ie)&&C(h)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(H=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,Y.__webglTexture),qe(H,a),a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)Ze(L.__webglFramebuffer[V],u,a,e.COLOR_ATTACHMENT0,H,V);else Ze(L.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,H,0);y(a)?C(H):a.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&vt(u)}function S(u){const a=u.textures;for(let L=0,Y=a.length;L<Y;L++){const z=a[L];if(y(z)&&z.mipmapsAutoUpdate===!0){const ne=D(u),ae=i.get(z).__webglTexture;t.bindTexture(ne,ae),C(ne),t.unbindTexture()}}}const Tt=[];function $e(u){if(u.samples>0){if(re(u)===!1){const a=u.textures,L=u.width,Y=u.height;let z=e.COLOR_BUFFER_BIT;const ne=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=i.get(u),H=a.length>1;if(H)for(let ie=0;ie<a.length;ie++)t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ie=0;ie<a.length;ie++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(z|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(z|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(a[ie]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,me,0)}e.blitFramebuffer(0,0,L,Y,0,0,L,Y,z,e.NEAREST),x===!0&&(Tt.length=0,Tt.push(e.COLOR_ATTACHMENT0+ie),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Tt.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let ie=0;ie<a.length;ie++){t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.RENDERBUFFER,ae.__webglColorRenderbuffer[ie]);const me=i.get(a[ie]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,ae.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ie,e.TEXTURE_2D,me,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&x){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function Qe(u){return Math.min(l.maxSamples,u.samples)}function re(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function rt(u){const a=d.render.frame;R.get(u)!==a&&(R.set(u,a),u.update())}function Re(u,a){const L=u.colorSpace,Y=u.format,z=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||L!==Hr&&L!==Kt&&(et.getTransfer(L)===Xe?(Y!==Ht||z!==Ut)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",L)),a}function Pe(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(b.width=u.naturalWidth||u.width,b.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(b.width=u.displayWidth,b.height=u.displayHeight):(b.width=u.width,b.height=u.height),b}this.allocateTextureUnit=He,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=ve,this.setTexture3D=be,this.setTextureCube=he,this.rebindTextures=Mt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=S,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=re,this.dispose=J}function cd(e,n){function t(i,l=Kt){let s;const d=et.getTransfer(l);if(i===Ut)return e.UNSIGNED_BYTE;if(i===Rr)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ar)return e.UNSIGNED_SHORT_5_5_5_1;if(i===no)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===io)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ro)return e.BYTE;if(i===ao)return e.SHORT;if(i===Mn)return e.UNSIGNED_SHORT;if(i===wr)return e.INT;if(i===Xt)return e.UNSIGNED_INT;if(i===Nt)return e.FLOAT;if(i===Ft)return e.HALF_FLOAT;if(i===oo)return e.ALPHA;if(i===so)return e.RGB;if(i===Ht)return e.RGBA;if(i===Jt)return e.DEPTH_COMPONENT;if(i===Gt)return e.DEPTH_STENCIL;if(i===lo)return e.RED;if(i===Tr)return e.RED_INTEGER;if(i===Qt)return e.RG;if(i===xr)return e.RG_INTEGER;if(i===Mr)return e.RGBA_INTEGER;if(i===Dn||i===Un||i===Nn||i===In)if(d===Xe)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Un)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===In)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Un)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===In)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hi||i===mi||i===_i||i===gi)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hi)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mi)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_i)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gi)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vi||i===Si||i===Ei||i===Mi||i===xi||i===Gn||i===Ti)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vi||i===Si)return d===Xe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ei)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mi)return s.COMPRESSED_R11_EAC;if(i===xi)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Gn)return s.COMPRESSED_RG11_EAC;if(i===Ti)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ri||i===Ai||i===bi||i===Ci||i===Li||i===Pi||i===wi||i===Di||i===Ui||i===Ni||i===Ii||i===yi||i===Oi||i===Fi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ri)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ai)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ci)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Li)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Di)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ui)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ni)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ii)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fi)return d===Xe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bi||i===Gi||i===Hi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===Bi)return d===Xe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vi||i===Wi||i===Hn||i===ki)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===Vi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wi)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ki)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const fd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dd=`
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

}`;class ud{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Pr(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new $t({vertexShader:fd,fragmentShader:dd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pd extends Ha{constructor(n,t){super();const i=this;let l=null,s=1,d=null,T="local-floor",x=1,b=null,R=null,w=null,_=null,M=null,v=null;const O=typeof XRWebGLBinding<"u",f=new ud,c={},E=t.getContextAttributes();let y=null,C=null;const D=[],m=[],r=new gt;let p=null,k=null;const A=new Pn;A.viewport=new _t;const F=new Pn;F.viewport=new _t;const q=[A,F],U=new Va;let W=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pe=D[X];return pe===void 0&&(pe=new wn,D[X]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(X){let pe=D[X];return pe===void 0&&(pe=new wn,D[X]=pe),pe.getGripSpace()},this.getHand=function(X){let pe=D[X];return pe===void 0&&(pe=new wn,D[X]=pe),pe.getHandSpace()};function Q(X){const pe=m.indexOf(X.inputSource);if(pe===-1)return;const ve=D[pe];ve!==void 0&&(ve.update(X.inputSource,X.frame,b||d),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){l.removeEventListener("select",Q),l.removeEventListener("selectstart",Q),l.removeEventListener("selectend",Q),l.removeEventListener("squeeze",Q),l.removeEventListener("squeezestart",Q),l.removeEventListener("squeezeend",Q),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",j);for(let X=0;X<D.length;X++){const pe=m[X];pe!==null&&(m[X]=null,D[X].disconnect(pe))}W=null,J=null,f.reset();for(const X in c)delete c[X];if(n.setRenderTarget(y),M=null,_=null,w=null,l=null,C=null,He.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(r.width,r.height,!1),k!==null){const X=k.camera;X.fov=k.fov,X.zoom=k.zoom,X.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){T=X,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return b||d},this.setReferenceSpace=function(X){b=X},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return w===null&&O&&(w=new XRWebGLBinding(l,t)),w},this.getFrame=function(){return v},this.getSession=function(){return l},this.setSession=async function(X){if(l=X,l!==null){if(y=n.getRenderTarget(),l.addEventListener("select",Q),l.addEventListener("selectstart",Q),l.addEventListener("selectend",Q),l.addEventListener("squeeze",Q),l.addEventListener("squeezestart",Q),l.addEventListener("squeezeend",Q),l.addEventListener("end",G),l.addEventListener("inputsourceschange",j),E.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(r),O&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,be=null,he=null;E.depth&&(he=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=E.stencil?Gt:Jt,be=E.stencil?jt:Xt);const Ie={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};w=this.getBinding(),_=w.createProjectionLayer(Ie),l.updateRenderState({layers:[_]}),n.setPixelRatio(1),n.setSize(_.textureWidth,_.textureHeight,!1),C=new It(_.textureWidth,_.textureHeight,{format:Ht,type:Ut,depthTexture:new dn(_.textureWidth,_.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:E.stencil,colorSpace:n.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ve={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};M=new XRWebGLLayer(l,t,ve),l.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),C=new It(M.framebufferWidth,M.framebufferHeight,{format:Ht,type:Ut,colorSpace:n.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(x),b=null,d=await l.requestReferenceSpace(T),He.setContext(l),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function j(X){for(let pe=0;pe<X.removed.length;pe++){const ve=X.removed[pe],be=m.indexOf(ve);be>=0&&(m[be]=null,D[be].disconnect(ve))}for(let pe=0;pe<X.added.length;pe++){const ve=X.added[pe];let be=m.indexOf(ve);if(be===-1){for(let Ie=0;Ie<D.length;Ie++)if(Ie>=m.length){m.push(ve),be=Ie;break}else if(m[Ie]===null){m[Ie]=ve,be=Ie;break}if(be===-1)break}const he=D[be];he&&he.connect(ve)}}function K(X,pe){pe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(l===null)return;let pe=X.near,ve=X.far;f.texture!==null&&(f.depthNear>0&&(pe=f.depthNear),f.depthFar>0&&(ve=f.depthFar)),U.near=F.near=A.near=pe,U.far=F.far=A.far=ve,(W!==U.near||J!==U.far)&&(l.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,J=U.far),U.layers.mask=X.layers.mask|6,A.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;const be=X.parent,he=U.cameras;K(U,be);for(let Ie=0;Ie<he.length;Ie++)K(he[Ie],be);U.projectionMatrix.copy(A.projectionMatrix),U.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&X.isPerspectiveCamera&&(k={camera:X,fov:X.fov,zoom:X.zoom}),te(X,U,be)};function te(X,pe,ve){ve===null?X.matrix.copy(pe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(pe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pe.projectionMatrix),X.projectionMatrixInverse.copy(pe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Wa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&M===null))return x},this.setFoveation=function(X){x=X,_!==null&&(_.fixedFoveation=X),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=X)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(U)},this.getCameraTexture=function(X){return c[X]};let Me=null;function xe(X,pe){if(R=pe.getViewerPose(b||d),v=pe,R!==null){const ve=R.views;M!==null&&(n.setRenderTargetFramebuffer(C,M.framebuffer),n.setRenderTarget(C));let be=!1;ve.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let Le=0;Le<ve.length;Le++){const qe=ve[Le];let Ye=null;if(M!==null)Ye=M.getViewport(qe);else{const ct=w.getViewSubImage(_,qe);Ye=ct.viewport,Le===0&&(n.setRenderTargetTextures(C,ct.colorTexture,ct.depthStencilTexture),n.setRenderTarget(C))}let ye=q[Le];ye===void 0&&(ye=new Pn,ye.layers.enable(Le),ye.viewport=new _t,q[Le]=ye),ye.matrix.fromArray(qe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(qe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Le===0&&(U.matrix.copy(ye.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(ye)}const he=l.enabledFeatures;if(he&&he.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&O){w=i.getBinding();const Le=w.getDepthInformation(ve[0]);Le&&Le.isValid&&Le.texture&&f.init(Le,l.renderState)}if(he&&he.includes("camera-access")&&O){n.state.unbindTexture(),w=i.getBinding();for(let Le=0;Le<ve.length;Le++){const qe=ve[Le].camera;if(qe){let Ye=c[qe];Ye||(Ye=new Pr,c[qe]=Ye);const ye=w.getCameraImage(qe);Ye.sourceTexture=ye}}}}for(let ve=0;ve<D.length;ve++){const be=m[ve],he=D[ve];be!==null&&he!==void 0&&he.update(be,pe,b||d)}Me&&Me(X,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),v=null}const He=new Vr;He.setAnimationLoop(xe),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}}const hd=new Zt,Jr=new Fe;Jr.set(-1,0,0,0,1,0,0,0,1);function md(e,n){function t(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function i(f,c){c.color.getRGB(f.fogColor.value,Cr(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function l(f,c,E,y,C){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(f,c):c.isMeshLambertMaterial?(s(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(f,c),w(f,c)):c.isMeshPhongMaterial?(s(f,c),R(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(f,c),_(f,c),c.isMeshPhysicalMaterial&&M(f,c,C)):c.isMeshMatcapMaterial?(s(f,c),v(f,c)):c.isMeshDepthMaterial?s(f,c):c.isMeshDistanceMaterial?(s(f,c),O(f,c)):c.isMeshNormalMaterial?s(f,c):c.isLineBasicMaterial?(d(f,c),c.isLineDashedMaterial&&T(f,c)):c.isPointsMaterial?x(f,c,E,y):c.isSpriteMaterial?b(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,t(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===St&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,t(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===St&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,t(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,t(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const E=n.get(c),y=E.envMap,C=E.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(hd.makeRotationFromEuler(C)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Jr),f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,f.aoMapTransform))}function d(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform))}function T(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function x(f,c,E,y){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*E,f.scale.value=y*.5,c.map&&(f.map.value=c.map,t(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function b(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function R(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function w(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function _(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function M(f,c,E){f.ior.value=c.ior,c.diffuseRoughness>0&&(f.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===St&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.retroreflectivity>0&&(f.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,c){c.matcap&&(f.matcap.value=c.matcap)}function O(f,c){const E=n.get(c).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function _d(e,n,t,i){let l={},s={};function d(E,y){const C=y.program;i.uniformBlockBinding(E,C,l[E.id])}function T(E,y){let C=l[E.id];C===void 0&&(v(E),C=x(E),l[E.id]=C,E.addEventListener("dispose",f));const D=y.program;i.updateUBOMapping(E,D);const m=n.render.frame;s[E.id]!==m&&(b(E),s[E.id]=m)}function x(E){const y=e.createBuffer(),C=E.__size,D=E.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,C,D),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function b(E){const y=l[E.id],C=E.uniforms,D=E.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let m=0,r=C.length;m<r;m++){const p=C[m];if(Array.isArray(p))for(let k=0,A=p.length;k<A;k++)R(p[k],m,k,D);else R(p,m,0,D)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function R(E,y,C,D){if(_(E,y,C,D)===!0){const m=E.__offset,r=E.value;if(Array.isArray(r)){let p=0;for(let k=0;k<r.length;k++){const A=r[k],F=O(A,!0);w(A,E.__data,p),p+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else w(r,E.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,E.__data)}}function w(E,y,C){typeof E=="number"||typeof E=="boolean"?y[C]=E:E.isMatrix3?(y[C]=E.elements[0],y[C+1]=E.elements[1],y[C+2]=E.elements[2],y[C+3]=0,y[C+4]=E.elements[3],y[C+5]=E.elements[4],y[C+6]=E.elements[5],y[C+7]=0,y[C+8]=E.elements[6],y[C+9]=E.elements[7],y[C+10]=E.elements[8],y[C+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-C),C):E.toArray(y,C)}function _(E,y,C,D){const m=E.value,r=y+"_"+C;if(Array.isArray(m)){D[r]===void 0&&(D[r]=[]);const p=D[r];let k=!1;for(let A=0;A<m.length;A++)M(m[A],p,A)===!0&&(k=!0);return k}return M(m,D,r)}function M(E,y,C){if(y[C]===void 0)return typeof E=="number"||typeof E=="boolean"?y[C]=E:ArrayBuffer.isView(E)?y[C]=E.slice():y[C]=E.clone(),!0;{const D=y[C];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return y[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(D.equals(E)===!1)return D.copy(E),!0}}return!1}function v(E){const y=E.uniforms;let C=0;const D=16;for(let r=0,p=y.length;r<p;r++){const k=Array.isArray(y[r])?y[r]:[y[r]];for(let A=0,F=k.length;A<F;A++){const q=k[A],U=Array.isArray(q.value)?q.value:[q.value],W=Array.isArray(y[r])||Array.isArray(q.value);let J=C;for(let G=0,j=U.length;G<j;G++){const K=U[G],te=O(K,W),Me=C%D,xe=Me%te.boundary,He=Me+xe;C+=xe,He!==0&&D-He<te.storage&&(C+=D-He),G===0&&(J=C),C+=te.storage}const Q=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new Q((C-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}const m=C%D;return m>0&&(C+=D-m),E.__size=C,E.__cache={},this}function O(E,y){const C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function f(E){const y=E.target;y.removeEventListener("dispose",f),e.deleteBuffer(l[y.id]),delete l[y.id],delete s[y.id]}function c(){for(const E in l)e.deleteBuffer(l[E]);l={},s={}}return{bind:d,update:T,dispose:c}}const gd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wt=null;function vd(){return wt===null&&(wt=new ka(gd,16,16,Qt,Ft),wt.name="DFG_LUT",wt.minFilter=Lt,wt.magFilter=Lt,wt.wrapS=Fn,wt.wrapT=Fn,wt.generateMipmaps=!1,wt.needsUpdate=!0),wt}class Md{constructor(n={}){const{canvas:t=ra(),context:i=null,depth:l=!0,stencil:s=!1,alpha:d=!1,antialias:T=!1,premultipliedAlpha:x=!0,preserveDrawingBuffer:b=!1,powerPreference:R="default",failIfMajorPerformanceCaveat:w=!1,reversedDepthBuffer:_=!1,outputBufferType:M=Ut}=n;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=d;const O=M,f=new Set([Mr,xr,Tr]),c=new Set([Ut,Xt,Mn,jt,Rr,Ar]),E=new Uint32Array(4),y=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]};let D=null,m=null;const r=[],p=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ot,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let F=!1,q=null,U=null,W=null,J=null;this._outputColorSpace=aa;let Q=0,G=0,j=null,K=-1,te=null;const Me=new _t,xe=new _t;let He=null;const X=new je(0);let pe=0,ve=t.width,be=t.height,he=1,Ie=null,ht=null;const Le=new _t(0,0,ve,be),qe=new _t(0,0,ve,be);let Ye=!1;const ye=new hr,ct=new sa;let tt=!1,Et=!1;const Ze=new Zt,At=new ke,ft=new _t,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function xt(){return j===null?he:1}let S=i;function Tt(o,g){return t.getContext(o,g)}let $e,Qe,re,rt,Re,Pe,u,a,L,Y,z,ne,ae,H,V,ie,me,h,B,Z,ee,le,ce;try{const o={alpha:!0,depth:l,stencil:s,antialias:T,premultipliedAlpha:x,preserveDrawingBuffer:b,powerPreference:R,failIfMajorPerformanceCaveat:w};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${oa}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",fe,!1),S===null){const g="webgl2";if(S=Tt(g,o),S===null)throw Tt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(o){throw t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Je("WebGLRenderer: "+o.message),o}function Ae(){$e=new Mc(S),$e.init(),ee=new cd(S,$e),Qe=new fc(S,$e,n,ee),re=new sd(S,$e),Qe.reversedDepthBuffer&&_&&re.buffers.depth.setReversed(!0),U=S.createFramebuffer(),W=S.createFramebuffer(),J=S.createFramebuffer(),rt=new Rc(S),Re=new Kf,Pe=new ld(S,$e,re,Re,Qe,ee,rt),u=new Ec(A),a=new xo(S),le=new lc(S,a),L=new xc(S,a,rt,le),Y=new bc(S,L,a,le,rt),h=new Ac(S,Qe,Pe),V=new dc(Re),z=new qf(A,u,$e,Qe,le,V),ne=new md(A,Re),ae=new Zf,H=new td($e),me=new sc(A,u,re,Y,v,x),ie=new od(A,Y,Qe),ce=new _d(S,rt,Qe,re),B=new cc(S,$e,rt),Z=new Tc(S,$e,rt),rt.programs=z.programs,A.capabilities=Qe,A.extensions=$e,A.properties=Re,A.renderLists=ae,A.shadowMap=ie,A.state=re,A.info=rt}O!==Ut&&(k=new Lc(O,t.width,t.height,T,l,s));const $=new pd(A,S);this.xr=$,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const o=$e.get("WEBGL_lose_context");o&&o.loseContext()},this.forceContextRestore=function(){const o=$e.get("WEBGL_lose_context");o&&o.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(o){o===void 0||o===he||(he=o,this.setSize(ve,be,!1))},this.getSize=function(o){return o.set(ve,be)},this.setSize=function(o,g,I=!0){if($.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=o,be=g,t.width=Math.floor(o*he),t.height=Math.floor(g*he),I===!0&&(t.style.width=o+"px",t.style.height=g+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.getDrawingBufferSize=function(o){return o.set(ve*he,be*he).floor()},this.setDrawingBufferSize=function(o,g,I){ve=o,be=g,he=I,t.width=Math.floor(o*I),t.height=Math.floor(g*I),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,o,g)},this.setEffects=function(o){if(O===Ut){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(o){for(let g=0;g<o.length;g++)if(o[g].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(o||[])},this.getCurrentViewport=function(o){return o.copy(Me)},this.getViewport=function(o){return o.copy(Le)},this.setViewport=function(o,g,I,P){o.isVector4?Le.set(o.x,o.y,o.z,o.w):Le.set(o,g,I,P),re.viewport(Me.copy(Le).multiplyScalar(xt()).round())},this.getScissor=function(o){return o.copy(qe)},this.setScissor=function(o,g,I,P){o.isVector4?qe.set(o.x,o.y,o.z,o.w):qe.set(o,g,I,P),re.scissor(xe.copy(qe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(o){re.setScissorTest(Ye=o)},this.setOpaqueSort=function(o){Ie=o},this.setTransparentSort=function(o){ht=o},this.getClearColor=function(o){return o.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(o=!0,g=!0,I=!0){let P=0;if(o){let N=!1;if(j!==null){const oe=j.texture.format;N=f.has(oe)}if(N){const oe=j.texture.type,_e=c.has(oe),se=me.getClearColor(),ue=me.getClearAlpha(),Te=se.r,Ce=se.g,Oe=se.b;_e?(E[0]=Te,E[1]=Ce,E[2]=Oe,E[3]=ue,S.clearBufferuiv(S.COLOR,0,E)):(y[0]=Te,y[1]=Ce,y[2]=Oe,y[3]=ue,S.clearBufferiv(S.COLOR,0,y))}else P|=S.COLOR_BUFFER_BIT}g&&(P|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(P|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P!==0&&S.clear(P)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(o){o.setRenderer(this),q=o},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),k!==null&&k.dispose(),me.dispose(),ae.dispose(),H.dispose(),Pe.dispose(),Re.dispose(),u.dispose(),Y.dispose(),L.dispose(),le.dispose(),ce.dispose(),z.dispose(),$.dispose(),$.removeEventListener("sessionstart",Yn),$.removeEventListener("sessionend",Zn),Vt.stop()};function we(o){o.preventDefault(),ri("WebGLRenderer: Context Lost."),F=!0}function Ee(){ri("WebGLRenderer: Context Restored."),F=!1;const o=rt.autoReset,g=ie.enabled,I=ie.autoUpdate,P=ie.needsUpdate,N=ie.type;Ae(),rt.autoReset=o,ie.enabled=g,ie.autoUpdate=I,ie.needsUpdate=P,ie.type=N}function fe(o){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",o.statusMessage)}function De(o){const g=o.target;g.removeEventListener("dispose",De),it(g)}function it(o){bt(o),Re.remove(o)}function bt(o){const g=Re.get(o).programs;g!==void 0&&(g.forEach(function(I){z.releaseProgram(I)}),(o.isShaderMaterial||o.isNodeMaterial)&&z.releaseShaderCache(o))}this.renderBufferDirect=function(o,g,I,P,N,oe){g===null&&(g=vt);const _e=N.isMesh&&N.matrixWorld.determinantAffine()<0,se=ta(o,g,I,P,N);re.setMaterial(P,_e);let ue=I.index,Te=1;if(P.wireframe===!0){if(ue=L.getWireframeAttribute(I),ue===void 0)return;Te=2}const Ce=I.drawRange,Oe=I.attributes.position;let Se=Ce.start*Te,Ne=(Ce.start+Ce.count)*Te;oe!==null&&(Se=Math.max(Se,oe.start*Te),Ne=Math.min(Ne,(oe.start+oe.count)*Te)),ue!==null?(Se=Math.max(Se,0),Ne=Math.min(Ne,ue.count)):Oe!=null&&(Se=Math.max(Se,0),Ne=Math.min(Ne,Oe.count));const nt=Ne-Se;if(nt<0||nt===1/0)return;le.setup(N,P,se,I,ue);let ze,We=B;if(ue!==null&&(ze=a.get(ue),We=Z,We.setIndex(ze)),N.isMesh)P.wireframe===!0?(re.setLineWidth(P.wireframeLinewidth*xt()),We.setMode(S.LINES)):We.setMode(S.TRIANGLES);else if(N.isLine){let dt=P.linewidth;dt===void 0&&(dt=1),re.setLineWidth(dt*xt()),N.isLineSegments?We.setMode(S.LINES):N.isLineLoop?We.setMode(S.LINE_LOOP):We.setMode(S.LINE_STRIP)}else N.isPoints?We.setMode(S.POINTS):N.isSprite&&We.setMode(S.TRIANGLES);if(N.isBatchedMesh)if($e.get("WEBGL_multi_draw"))We.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const dt=N._multiDrawStarts,ge=N._multiDrawCounts,pt=N._multiDrawCount,Ge=ue?a.get(ue).bytesPerElement:1,Wt=Re.get(P).currentProgram.getUniforms();for(let ut=0;ut<pt;ut++)Wt.setValue(S,"_gl_DrawID",ut),We.render(dt[ut]/Ge,ge[ut])}else if(N.isInstancedMesh)We.renderInstances(Se,nt,N.count);else if(I.isInstancedBufferGeometry){const dt=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,ge=Math.min(I.instanceCount,dt);We.renderInstances(Se,nt,ge)}else We.render(Se,nt)};function Kn(o,g,I,P){q!==null&&o.isNodeMaterial&&q.setObject(P,o),tt===!0&&V.setState(o,I,!1),o.transparent===!0&&o.side===yt&&o.forceSinglePass===!1?(o.side=St,o.needsUpdate=!0,rn(o,g,P),o.side=fn,o.needsUpdate=!0,rn(o,g,P),o.side=yt):rn(o,g,P)}this.compile=function(o,g,I=null){I===null&&(I=o),q!==null&&q.renderStart(o,g,I),m=H.get(I),m.init(g),p.push(m),I.traverseVisible(function(N){N.isLight&&N.layers.test(g.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),o!==I&&o.traverseVisible(function(N){N.isLight&&N.layers.test(g.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights(),q!==null&&q.updateLights(m.state.lightsArray),Et=this.localClippingEnabled,tt=V.init(this.clippingPlanes,Et),tt===!0&&V.setGlobalState(this.clippingPlanes,g),q!==null&&ie.render(m.state.shadowsArray,I,g);const P=new Set;return o.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const oe=N.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const se=oe[_e];Kn(se,I,g,N),P.add(se)}else Kn(oe,I,g,N),P.add(oe)}),m=p.pop(),q!==null&&q.renderEnd(),P},this.compileAsync=function(o,g,I=null){const P=this.compile(o,g,I);return new Promise(N=>{function oe(){if(P.forEach(function(_e){const ue=Re.get(_e).currentProgram;(ue===void 0||ue.isReady())&&P.delete(_e)}),P.size===0){N(o);return}setTimeout(oe,10)}$e.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let bn=null;function jr(o){bn&&bn(o)}function Yn(){Vt.stop()}function Zn(){Vt.start()}const Vt=new Vr;Vt.setAnimationLoop(jr),typeof self<"u"&&Vt.setContext(self),this.setAnimationLoop=function(o){bn=o,$.setAnimationLoop(o),o===null?Vt.stop():Vt.start()},$.addEventListener("sessionstart",Yn),$.addEventListener("sessionend",Zn),this.render=function(o,g){if(g!==void 0&&g.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;q!==null&&q.renderStart(o,g);const I=$.enabled===!0&&$.isPresenting===!0,P=k!==null&&(j===null||I)&&k.begin(A,j);if(o.matrixWorldAutoUpdate===!0&&o.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(g),g=$.getCamera()),o.isScene===!0&&o.onBeforeRender(A,o,g,j),m=H.get(o,p.length),m.init(g),m.state.textureUnits=Pe.getTextureUnits(),p.push(m),Ze.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?ct.setFromArrayCamera(g):ye.setFromProjectionMatrix(Ze,ai,g.reversedDepth),Et=this.localClippingEnabled,tt=V.init(this.clippingPlanes,Et),D=ae.get(o,r.length),D.init(),r.push(D),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const _e=A.xr.getDepthSensingMesh();_e!==null&&Cn(_e,g,-1/0,A.sortObjects)}Cn(o,g,0,A.sortObjects),D.finish(),q!==null&&q.updateLights(m.state.lightsArray),A.sortObjects===!0&&D.sort(Ie,ht),Mt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Mt&&me.addToRenderList(D,o),this.info.autoReset===!0&&this.info.reset(),tt===!0&&V.beginShadows();const N=m.state.shadowsArray;if(ie.render(N,o,g),tt===!0&&V.endShadows(),(P&&k.hasRenderPass())===!1){const _e=D.opaque,se=D.transmissive;if(m.setupLights(),g.isArrayCamera){const ue=g.cameras;if(se.length>0)for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Oe=ue[Te];Qn(_e,se,o,Oe)}Mt&&me.render(o);for(let Te=0,Ce=ue.length;Te<Ce;Te++){const Oe=ue[Te];$n(D,o,Oe,Oe.viewport)}}else se.length>0&&Qn(_e,se,o,g),Mt&&me.render(o),$n(D,o,g)}j!==null&&G===0&&(Pe.updateMultisampleRenderTarget(j),Pe.updateRenderTargetMipmap(j)),P&&k.end(A),o.isScene===!0&&o.onAfterRender(A,o,g),le.resetDefaultState(),K=-1,te=null,p.pop(),p.length>0?(m=p[p.length-1],Pe.setTextureUnits(m.state.textureUnits),tt===!0&&V.setGlobalState(A.clippingPlanes,m.state.camera)):m=null,r.pop(),r.length>0?D=r[r.length-1]:D=null,q!==null&&q.renderEnd()};function Cn(o,g,I,P){if(o.visible===!1)return;if(o.layers.test(g.layers)){if(o.isGroup)I=o.renderOrder;else if(o.isLOD)o.autoUpdate===!0&&o.update(g);else if(o.isLight)m.pushLight(o),o.castShadow&&m.pushShadow(o);else if(o.isSprite){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){P&&ft.setFromMatrixPosition(o.matrixWorld).applyMatrix4(Ze);const se=Y.update(o),ue=o.material;ue.visible&&D.push(o,se,ue,I,ft.z,null,g)}}else if(o.isMesh||o.isLine||o.isPoints){const _e=g.isArrayCamera?ct:ye;if(!o.frustumCulled||o.intersectsFrustum(_e)){const se=Y.update(o),ue=o.material;if(P&&(o.boundingSphere!==void 0?(o.boundingSphere===null&&o.computeBoundingSphere(),ft.copy(o.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),ft.copy(se.boundingSphere.center)),ft.applyMatrix4(o.matrixWorld).applyMatrix4(Ze)),Array.isArray(ue)){const Te=se.groups;for(let Ce=0,Oe=Te.length;Ce<Oe;Ce++){const Se=Te[Ce],Ne=ue[Se.materialIndex];Ne&&Ne.visible&&D.push(o,se,Ne,I,ft.z,Se,g)}}else ue.visible&&D.push(o,se,ue,I,ft.z,null,g)}}}const oe=o.children;for(let _e=0,se=oe.length;_e<se;_e++)Cn(oe[_e],g,I,P)}function $n(o,g,I,P){const{opaque:N,transmissive:oe,transparent:_e}=o;m.setupLightsView(I),tt===!0&&V.setGlobalState(A.clippingPlanes,I),P&&re.viewport(Me.copy(P)),N.length>0&&un(N,g,I),oe.length>0&&un(oe,g,I),_e.length>0&&un(_e,g,I),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Qn(o,g,I,P){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(m.state.transmissionRenderTarget[P.id]===void 0){const Se=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");m.state.transmissionRenderTarget[P.id]=new It(1,1,{generateMipmaps:!0,type:Se?Ft:Ut,minFilter:cn,samples:Math.max(4,Qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}const oe=m.state.transmissionRenderTarget[P.id],_e=P.viewport||Me;oe.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);const se=A.getRenderTarget(),ue=A.getActiveCubeFace(),Te=A.getActiveMipmapLevel();A.setRenderTarget(oe),A.getClearColor(X),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),Mt&&me.render(I);const Ce=A.toneMapping;A.toneMapping=Ot;const Oe=P.viewport;if(P.viewport!==void 0&&(P.viewport=void 0),m.setupLightsView(P),tt===!0&&V.setGlobalState(A.clippingPlanes,P),un(o,I,P),Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ne=0,nt=g.length;Ne<nt;Ne++){const ze=g[Ne],{object:We,geometry:dt,material:ge,group:pt}=ze;if(ge.side===yt&&We.layers.test(P.layers)){const Ge=ge.side;ge.side=St,ge.needsUpdate=!0,Jn(We,I,P,dt,ge,pt),ge.side=Ge,ge.needsUpdate=!0,Se=!0}}Se===!0&&(Pe.updateMultisampleRenderTarget(oe),Pe.updateRenderTargetMipmap(oe))}A.setRenderTarget(se,ue,Te),A.setClearColor(X,pe),Oe!==void 0&&(P.viewport=Oe),A.toneMapping=Ce}function un(o,g,I){const P=g.isScene===!0?g.overrideMaterial:null;for(let N=0,oe=o.length;N<oe;N++){const _e=o[N],{object:se,geometry:ue,group:Te}=_e;let Ce=_e.material;Ce.allowOverride===!0&&P!==null&&(Ce=P),se.layers.test(I.layers)&&Jn(se,g,I,ue,Ce,Te)}}function Jn(o,g,I,P,N,oe){q!==null&&N.isNodeMaterial&&q.setObject(o,N),o.onBeforeRender(A,g,I,P,N,oe),o.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,o.matrixWorld),o.normalMatrix.getNormalMatrix(o.modelViewMatrix),N.onBeforeRender(A,g,I,P,o,oe),N.transparent===!0&&N.side===yt&&N.forceSinglePass===!1?(N.side=St,N.needsUpdate=!0,A.renderBufferDirect(I,g,P,N,o,oe),N.side=fn,N.needsUpdate=!0,A.renderBufferDirect(I,g,P,N,o,oe),N.side=yt):A.renderBufferDirect(I,g,P,N,o,oe),o.onAfterRender(A,g,I,P,N,oe)}function jn(o){let g=0;for(const I of o)I.texture!==null&&g++;return g}function rn(o,g,I){g.isScene!==!0&&(g=vt);const P=Re.get(o),N=m.state.lights,oe=m.state.shadowsArray,_e=N.state.version,se=z.getParameters(o,N.state,oe,g,I,m.state.lightProbeGridArray),ue=z.getProgramCacheKey(se);let Te=P.programs;P.environment=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?g.environment:null,P.fog=g.fog;const Ce=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap;P.envMap=u.get(o.envMap||P.environment,Ce),P.envMapRotation=P.environment!==null&&o.envMap===null?g.environmentRotation:o.envMapRotation,Te===void 0&&(o.addEventListener("dispose",De),Te=new Map,P.programs=Te,P.programVariants=new Map);let Oe=Te.get(ue);if(Oe!==void 0){if(P.currentProgram===Oe&&P.lightsStateVersion===_e)return ti(o,se),Oe}else se.uniforms=z.getUniforms(o),q!==null&&o.isNodeMaterial&&q.build(o,I,se),o.onBeforeCompile(se,A),Oe=z.acquireProgram(se,ue),Te.set(ue,Oe),P.uniforms=se.uniforms;const Se=P.uniforms;return(!o.isShaderMaterial&&!o.isRawShaderMaterial||o.clipping===!0)&&(Se.clippingPlanes=V.uniform),ti(o,se),P.needsLights=ia(o),P.lightsStateVersion=_e,P.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.sunLights.value=N.state.sun,Se.sunLightShadows.value=N.state.sunShadow,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.sunShadowMatrix.value=N.state.sunShadowMatrix,Se.sunShadowCascade.value=N.state.sunShadowCascade,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),P.numLightProbeGrids=jn(m.state.lightProbeGridArray),P.currentProgram=Oe,P.uniformsList=null,Oe}function ea(o,g,I,P,N){const oe=Re.get(o),_e=oe.currentProgram.id+","+P+","+N;let se=oe.programVariants.get(_e);return se===void 0?(se=rn(o,g,I),oe.programVariants.set(_e,se)):(oe.currentProgram=se,oe.uniformsList=null,oe.outputColorSpace=P,oe.toneMapping=N),se}function ei(o){if(o.uniformsList===null){const g=o.currentProgram.getUniforms();o.uniformsList=En.seqWithValue(g.seq,o.uniforms)}return o.uniformsList}function ti(o,g){const I=Re.get(o);I.outputColorSpace=g.outputColorSpace,I.batching=g.batching,I.batchingColor=g.batchingColor,I.instancing=g.instancing,I.instancingColor=g.instancingColor,I.instancingMorph=g.instancingMorph,I.skinning=g.skinning,I.morphTargets=g.morphTargets,I.morphNormals=g.morphNormals,I.morphColors=g.morphColors,I.morphTargetsCount=g.morphTargetsCount,I.numClippingPlanes=g.numClippingPlanes,I.numIntersection=g.numClipIntersection,I.vertexAlphas=g.vertexAlphas,I.vertexTangents=g.vertexTangents,I.toneMapping=g.toneMapping}function ta(o,g,I,P,N){g.isScene!==!0&&(g=vt),Pe.resetTextureUnits();const oe=g.fog,_e=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?g.environment:null,se=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:et.workingColorSpace,ue=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap,Te=u.get(P.envMap||_e,ue),Ce=P.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Oe=!!I.attributes.tangent&&(!!P.normalMap||P.anisotropy>0),Se=!!I.morphAttributes.position,Ne=!!I.morphAttributes.normal,nt=!!I.morphAttributes.color;let ze=Ot;P.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ze=A.toneMapping);const We=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,dt=We!==void 0?We.length:0,ge=Re.get(P),pt=m.state.lights;if(tt===!0&&(Et===!0||o!==te)){const Ke=o===te&&P.id===K;V.setState(P,o,Ke)}let Ge=!1,Wt=!1;P.version===ge.__version?ge.needsLights&&ge.lightsStateVersion!==pt.state.version||N.isBatchedMesh&&ge.batching===!1||!N.isBatchedMesh&&ge.batching===!0||N.isBatchedMesh&&ge.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&ge.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&ge.instancing===!1||!N.isInstancedMesh&&ge.instancing===!0||N.isSkinnedMesh&&ge.skinning===!1||!N.isSkinnedMesh&&ge.skinning===!0||N.isInstancedMesh&&ge.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&ge.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&ge.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&ge.instancingMorph===!1&&N.morphTexture!==null||ge.envMap!==Te||P.fog===!0&&ge.fog!==oe||ge.numClippingPlanes!==void 0&&(ge.numClippingPlanes!==V.numPlanes||ge.numIntersection!==V.numIntersection)||ge.vertexAlphas!==Ce||ge.vertexTangents!==Oe||ge.morphTargets!==Se||ge.morphNormals!==Ne||ge.morphColors!==nt||ge.morphTargetsCount!==dt||ge.numLightProbeGrids!==jn(m.state.lightProbeGridArray)?Ge=!0:(ge.outputColorSpace!==se||ge.toneMapping!==ze)&&(Wt=!0):(Ge=!0,ge.__version=P.version);let ut=ge.currentProgram;(Ge===!0||Wt===!0)&&(ut=Wt===!0?ea(P,g,N,se,ze):rn(P,g,N),q&&P.isNodeMaterial&&q.onUpdateProgram(P,ut,ge));let pn=!1,Bt=!1,kt=!1;const Be=ut.getUniforms(),lt=ge.uniforms;if(re.useProgram(ut.program)&&(pn=!0,Bt=!0,kt=!0),P.id!==K&&(K=P.id,Bt=!0),pn||te!==o){re.buffers.depth.getReversed()&&o.reversedDepth!==!0&&(o._reversedDepth=!0,o.updateProjectionMatrix()),Be.setValue(S,"projectionMatrix",o.projectionMatrix),Be.setValue(S,"viewMatrix",o.matrixWorldInverse);const at=Be.map.cameraPosition;at!==void 0&&at.setValue(S,At.setFromMatrixPosition(o.matrixWorld)),Qe.logarithmicDepthBuffer&&Be.setValue(S,"logDepthBufFC",2/(Math.log(o.far+1)/Math.LN2)),(P.isMeshPhongMaterial||P.isMeshToonMaterial||P.isMeshLambertMaterial||P.isMeshBasicMaterial||P.isMeshStandardMaterial||P.isShaderMaterial)&&Be.setValue(S,"isOrthographic",o.isOrthographicCamera===!0),te!==o&&(te=o,Bt=!0,kt=!0)}if(ge.needsLights&&(pt.state.sunShadowMap.length>0&&Be.setValue(S,"sunShadowMap",pt.state.sunShadowMap,Pe),pt.state.directionalShadowMap.length>0&&Be.setValue(S,"directionalShadowMap",pt.state.directionalShadowMap,Pe),pt.state.spotShadowMap.length>0&&Be.setValue(S,"spotShadowMap",pt.state.spotShadowMap,Pe),pt.state.pointShadowMap.length>0&&Be.setValue(S,"pointShadowMap",pt.state.pointShadowMap,Pe)),N.isSkinnedMesh){Be.setOptional(S,N,"bindMatrix"),Be.setOptional(S,N,"bindMatrixInverse");const Ke=N.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Be.setValue(S,"boneTexture",Ke.boneTexture,Pe))}N.isBatchedMesh&&(Be.setOptional(S,N,"batchingTexture"),Be.setValue(S,"batchingTexture",N._matricesTexture,Pe),Be.setOptional(S,N,"batchingIdTexture"),Be.setValue(S,"batchingIdTexture",N._indirectTexture,Pe),Be.setOptional(S,N,"batchingColorTexture"),N._colorsTexture!==null&&Be.setValue(S,"batchingColorTexture",N._colorsTexture,Pe));const Ct=I.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&h.update(N,I,ut),(Bt||ge.receiveShadow!==N.receiveShadow)&&(ge.receiveShadow=N.receiveShadow,Be.setValue(S,"receiveShadow",N.receiveShadow)),(P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial)&&P.envMap===null&&g.environment!==null&&(lt.envMapIntensity.value=g.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=vd()),Bt){if(Be.setValue(S,"toneMappingExposure",A.toneMappingExposure),ge.needsLights&&na(lt,kt),oe&&P.fog===!0&&ne.refreshFogUniforms(lt,oe),ne.refreshMaterialUniforms(lt,P,he,be,m.state.transmissionRenderTarget[o.id]),ge.needsLights&&ge.numLightProbeGrids>0){const Ke=C;let at=0;for(const Pt of m.state.lightProbeGridArray)Pt.texture!==null&&(Ke.textures[at]=Pt.texture,Ke.min[at]=Pt.boundingBox.min,Ke.max[at]=Pt.boundingBox.max,Ke.resolution[at]=Pt.resolution,Ke.intensity[at]=Pt.intensity,at++);for(const Pt in Ke)Ke[Pt].length=at;lt.probesSH.value=Ke.textures,lt.probesMin.value=Ke.min,lt.probesMax.value=Ke.max,lt.probesResolution.value=Ke.resolution,lt.probesIntensity.value=Ke.intensity}En.upload(S,ei(ge),lt,Pe)}if(P.isShaderMaterial&&P.uniformsNeedUpdate===!0&&(En.upload(S,ei(ge),lt,Pe),P.uniformsNeedUpdate=!1),P.isSpriteMaterial&&Be.setValue(S,"center",N.center),Be.setValue(S,"modelViewMatrix",N.modelViewMatrix),Be.setValue(S,"normalMatrix",N.normalMatrix),Be.setValue(S,"modelMatrix",N.matrixWorld),P.uniformsGroups!==void 0){const Ke=P.uniformsGroups;for(let at=0,Pt=Ke.length;at<Pt;at++){const ii=Ke[at];ce.update(ii,ut),ce.bind(ii,ut)}}return ut}function na(o,g){o.ambientLightColor.needsUpdate=g,o.sunLights.needsUpdate=g,o.sunLightShadows.needsUpdate=g,o.directionalLights.needsUpdate=g,o.directionalLightShadows.needsUpdate=g,o.pointLights.needsUpdate=g,o.pointLightShadows.needsUpdate=g,o.spotLights.needsUpdate=g,o.spotLightShadows.needsUpdate=g,o.rectAreaLights.needsUpdate=g,o.hemisphereLights.needsUpdate=g}function ia(o){return o.isMeshLambertMaterial||o.isMeshToonMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isShadowMaterial||o.isShaderMaterial&&o.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(o,g,I){const P=Re.get(o);P.__autoAllocateDepthBuffer=o.resolveDepthBuffer===!1,P.__autoAllocateDepthBuffer===!1&&(P.__useRenderToTexture=!1),Re.get(o.texture).__webglTexture=g,Re.get(o.depthTexture).__webglTexture=P.__autoAllocateDepthBuffer?void 0:I,P.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(o,g){const I=Re.get(o);I.__webglFramebuffer=g,I.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(o,g=0,I=0){j=o,Q=g,G=I;let P=null,N=!1,oe=!1;if(o){const se=Re.get(o);if(se.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(S.FRAMEBUFFER,se.__webglFramebuffer),Me.copy(o.viewport),xe.copy(o.scissor),He=o.scissorTest,re.viewport(Me),re.scissor(xe),re.setScissorTest(He),K=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(o);else if(se.__hasExternalTextures)Pe.rebindTextures(o,Re.get(o.texture).__webglTexture,Re.get(o.depthTexture).__webglTexture);else if(o.depthBuffer){const Ce=o.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Re.has(Ce)&&(o.width!==Ce.image.width||o.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(o)}}const ue=o.texture;(ue.isData3DTexture||ue.isDataArrayTexture||ue.isCompressedArrayTexture)&&(oe=!0);const Te=Re.get(o).__webglFramebuffer;o.isWebGLCubeRenderTarget?(Array.isArray(Te[g])?P=Te[g][I]:P=Te[g],N=!0):o.samples>0&&Pe.useMultisampledRTT(o)===!1?P=Re.get(o).__webglMultisampledFramebuffer:Array.isArray(Te)?P=Te[I]:P=Te,Me.copy(o.viewport),xe.copy(o.scissor),He=o.scissorTest}else Me.copy(Le).multiplyScalar(he).round(),xe.copy(qe).multiplyScalar(he).round(),He=Ye;if(I!==0&&(P=U),re.bindFramebuffer(S.FRAMEBUFFER,P)&&re.drawBuffers(o,P),re.viewport(Me),re.scissor(xe),re.setScissorTest(He),N){const se=Re.get(o.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+g,se.__webglTexture,I)}else if(oe){const se=g;for(let ue=0;ue<o.textures.length;ue++){const Te=Re.get(o.textures[ue]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+ue,Te.__webglTexture,I,se)}}else if(o!==null&&I!==0){const se=Re.get(o.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,se.__webglTexture,I)}K=-1};function ni(o){const g=Re.get(o);return(g.__readFormat!==o.format||g.__readType!==o.type)&&(g.__readFormat=o.format,g.__readType=o.type,g.__formatReadable=Qe.textureFormatReadable(o.format),g.__typeReadable=Qe.textureTypeReadable(o.type)),g}this.readRenderTargetPixels=function(o,g,I,P,N,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue){const Te=re.getBoundFramebuffer(S.READ_FRAMEBUFFER);re.bindFramebuffer(S.READ_FRAMEBUFFER,ue);try{const Ce=o.textures[se],Oe=Ce.format,Se=Ce.type;o.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+se);const Ne=ni(Ce);if(Ne.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=o.width-P&&I>=0&&I<=o.height-N&&S.readPixels(g,I,P,N,ee.convert(Oe),ee.convert(Se),oe)}finally{re.bindFramebuffer(S.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(o,g,I,P,N,oe,_e,se=0){if(!(o&&o.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=Re.get(o).__webglFramebuffer;if(o.isWebGLCubeRenderTarget&&_e!==void 0&&(ue=ue[_e]),Array.isArray(ue)&&(ue=ue[0]),ue)if(g>=0&&g<=o.width-P&&I>=0&&I<=o.height-N){const Te=re.getBoundFramebuffer(S.READ_FRAMEBUFFER);re.bindFramebuffer(S.READ_FRAMEBUFFER,ue);const Ce=o.textures[se],Oe=Ce.format,Se=Ce.type;o.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+se);const Ne=ni(Ce);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,nt),S.bufferData(S.PIXEL_PACK_BUFFER,oe.byteLength,S.STREAM_READ),S.readPixels(g,I,P,N,ee.convert(Oe),ee.convert(Se),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(S.READ_FRAMEBUFFER,Te);const ze=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await la(S,ze,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,nt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,oe),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(nt),S.deleteSync(ze),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(o,g=null,I=0){const P=Math.pow(2,-I),N=Math.floor(o.image.width*P),oe=Math.floor(o.image.height*P),_e=g!==null?g.x:0,se=g!==null?g.y:0;Pe.setTexture2D(o,0),re.activeTexture(S.TEXTURE0),S.copyTexSubImage2D(S.TEXTURE_2D,I,0,0,_e,se,N,oe),re.unbindTexture()},this.copyTextureToTexture=function(o,g,I=null,P=null,N=0,oe=0){let _e,se,ue,Te,Ce,Oe,Se,Ne,nt;const ze=o.isCompressedTexture?o.mipmaps[oe]:o.image;if(I!==null)_e=I.max.x-I.min.x,se=I.max.y-I.min.y,ue=I.isBox3?I.max.z-I.min.z:1,Te=I.min.x,Ce=I.min.y,Oe=I.isBox3?I.min.z:0;else{const Be=Math.pow(2,-N);_e=Math.floor(o.width*Be),se=Math.floor(o.height*Be),o.isDataArrayTexture?ue=ze.depth:o.isData3DTexture?ue=Math.floor(ze.depth*Be):ue=1,Te=0,Ce=0,Oe=0}P!==null?(Se=P.x,Ne=P.y,nt=P.z):(Se=0,Ne=0,nt=0);const We=ee.convert(g.format),dt=ee.convert(g.type);let ge;g.isData3DTexture?(Pe.setTexture3D(g,0),ge=S.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Pe.setTexture2DArray(g,0),ge=S.TEXTURE_2D_ARRAY):(Pe.setTexture2D(g,0),ge=S.TEXTURE_2D),re.activeTexture(S.TEXTURE0),re.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,g.flipY),re.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),re.pixelStorei(S.UNPACK_ALIGNMENT,g.unpackAlignment);const pt=re.getParameter(S.UNPACK_ROW_LENGTH),Ge=re.getParameter(S.UNPACK_IMAGE_HEIGHT),Wt=re.getParameter(S.UNPACK_SKIP_PIXELS),ut=re.getParameter(S.UNPACK_SKIP_ROWS),pn=re.getParameter(S.UNPACK_SKIP_IMAGES);re.pixelStorei(S.UNPACK_ROW_LENGTH,ze.width),re.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ze.height),re.pixelStorei(S.UNPACK_SKIP_PIXELS,Te),re.pixelStorei(S.UNPACK_SKIP_ROWS,Ce),re.pixelStorei(S.UNPACK_SKIP_IMAGES,Oe);const Bt=o.isDataArrayTexture||o.isData3DTexture,kt=g.isDataArrayTexture||g.isData3DTexture;if(o.isDepthTexture){const Be=Re.get(o),lt=Re.get(g),Ct=Re.get(Be.__renderTarget),Ke=Re.get(lt.__renderTarget);re.bindFramebuffer(S.READ_FRAMEBUFFER,Ct.__webglFramebuffer),re.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let at=0;at<ue;at++)Bt&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Re.get(o).__webglTexture,N,Oe+at),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Re.get(g).__webglTexture,oe,nt+at)),S.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,S.DEPTH_BUFFER_BIT,S.NEAREST);re.bindFramebuffer(S.READ_FRAMEBUFFER,null),re.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(N!==0||o.isRenderTargetTexture||Re.has(o)){const Be=Re.get(o),lt=Re.get(g);re.bindFramebuffer(S.READ_FRAMEBUFFER,W),re.bindFramebuffer(S.DRAW_FRAMEBUFFER,J);for(let Ct=0;Ct<ue;Ct++)Bt?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Be.__webglTexture,N,Oe+Ct):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Be.__webglTexture,N),kt?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,lt.__webglTexture,oe,nt+Ct):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,lt.__webglTexture,oe),N!==0?S.blitFramebuffer(Te,Ce,Te+_e,Ce+se,Se,Ne,Se+_e,Ne+se,S.COLOR_BUFFER_BIT,S.NEAREST):kt?S.copyTexSubImage3D(ge,oe,Se,Ne,nt+Ct,Te,Ce,_e,se):S.copyTexSubImage2D(ge,oe,Se,Ne,Te,Ce,_e,se);re.bindFramebuffer(S.READ_FRAMEBUFFER,null),re.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else kt?o.isDataTexture||o.isData3DTexture?S.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,We,dt,ze.data):g.isCompressedArrayTexture?S.compressedTexSubImage3D(ge,oe,Se,Ne,nt,ze.width,ze.height,ue,We,ze.data):S.texSubImage3D(ge,oe,Se,Ne,nt,_e,se,ue,We,dt,ze):o.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,oe,Se,Ne,_e,se,We,dt,ze.data):o.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,oe,Se,Ne,ze.width,ze.height,We,ze.data):S.texSubImage2D(S.TEXTURE_2D,oe,Se,Ne,_e,se,We,dt,ze);re.pixelStorei(S.UNPACK_ROW_LENGTH,pt),re.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Ge),re.pixelStorei(S.UNPACK_SKIP_PIXELS,Wt),re.pixelStorei(S.UNPACK_SKIP_ROWS,ut),re.pixelStorei(S.UNPACK_SKIP_IMAGES,pn),oe===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&S.generateMipmap(ge),re.unbindTexture()},this.initRenderTarget=function(o){Re.get(o).__webglFramebuffer===void 0&&Pe.setupRenderTarget(o)},this.initTexture=function(o){o.isCubeTexture?Pe.setTextureCube(o,0):o.isData3DTexture?Pe.setTexture3D(o,0):o.isDataArrayTexture||o.isCompressedArrayTexture?Pe.setTexture2DArray(o,0):Pe.setTexture2D(o,0),re.unbindTexture()},this.resetState=function(){Q=0,G=0,j=null,re.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(n),t.unpackColorSpace=et._getUnpackColorSpace()}}function xd(e,n=!1){const t=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),l=new Set(Object.keys(e[0].morphAttributes)),s={},d={},T=e[0].morphTargetsRelative,x=new kn;x.morphTargetsRelative=T;let b=0;for(let R=0;R<e.length;++R){const w=e[R];let _=0,M=0;if(t!==(w.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in w.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(w.attributes[v]),_++}if(_!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+". Make sure all geometries have the same number of attributes."),null;if(T!==w.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in w.morphAttributes){if(!l.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+".  .morphAttributes must be consistent throughout all geometries."),null;if(w.morphAttributes[v].length!==e[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;d[v]===void 0&&(d[v]=[]),d[v].push(w.morphAttributes[v]),M++}if(M!==l.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+". Make sure all geometries have the same number of morph attributes."),null;if(n){let v;if(t)v=w.index.count;else if(w.attributes.position!==void 0)v=w.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+R+". The geometry must have either an index or a position attribute"),null;x.addGroup(b,v,R),b+=v}}if(t){let R=0;const w=[];for(let _=0;_<e.length;++_){const M=e[_].index;for(let v=0;v<M.count;++v)w.push(M.getX(v)+R);R+=e[_].attributes.position.count}x.setIndex(w)}for(const R in s){const w=pr(s[R]);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+R+" attribute."),null;x.setAttribute(R,w)}for(const R in d){const w=d[R][0].length;if(w!==0){x.morphAttributes=x.morphAttributes||{},x.morphAttributes[R]=[];for(let _=0;_<w;++_){const M=[];for(let O=0;O<d[R].length;++O)M.push(d[R][O][_]);const v=pr(M);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+R+" morphAttribute."),null;x.morphAttributes[R].push(v)}}}return x}function pr(e){let n,t,i,l=-1,s=0;for(let b=0;b<e.length;++b){const R=e[b];if(n===void 0&&(n=R.array.constructor),n!==R.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=R.itemSize),t!==R.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=R.normalized),i!==R.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const w=R.isInterleavedBufferAttribute?Nt:R.gpuType;if(l===-1&&(l=w),l!==w)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=R.count*t}const d=new n(s),T=new vr(d,t,i);let x=0;for(let b=0;b<e.length;++b){const R=e[b];if(R.isInterleavedBufferAttribute){const w=x/t;for(let _=0,M=R.count;_<M;_++)for(let v=0;v<t;v++){const O=R.getComponent(_,v);T.setComponent(_+w,v,O)}}else d.set(R.array,x);x+=R.count*t}return l!==void 0&&(T.gpuType=l),T}const Sd=new Float64Array(1);new Int32Array(Sd.buffer);export{Md as W,xd as m};

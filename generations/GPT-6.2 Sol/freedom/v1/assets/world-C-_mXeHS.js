import{U as Pt,c as dr,N as yt,S as xa,C as tt,R as ur,e as et,w as qe,V as Mt,l as di,M as Qt,F as pr,a as Ma,W as ui,b as Lt,d as it,L as kt,H as Ut,D as It,B as At,f as ln,g as Ge,p as hr,h as pi,i as mr,j as _r,A as nn,O as gr,k as vr,m as Sr,n as Er,o as xr,q as Mr,r as Tr,s as Ar,t as Rr,u as br,v as Cr,x as Pr,y as Lr,z as wr,Z as Dr,E as Ur,G as zn,I as Nr,J as In,K as Tt,P as gn,Q as Ir,T as zt,X as yr,Y as Fr,_ as Ta,$ as Or,a0 as Aa,a1 as Br,a2 as Ra,a3 as Gr,a4 as Hr,a5 as Vr,a6 as qt,a7 as dt,a8 as Zn,a9 as Rn,aa as bt,ab as xn,ac as Wr,ad as Zt,ae as on,af as Jt,ag as cn,ah as Bt,ai as fn,aj as ba,ak as Kt,al as hi,am as kr,an as zr,ao as Xt,ap as jt,aq as Ze,ar as Xr,as as Mn,at as qr,au as yn,av as Gt,aw as Kr,ax as Yr,ay as $r,az as Yt,aA as Be,aB as Zr,aC as Ca,aD as Pa,aE as La,aF as bn,aG as wa,aH as Da,aI as Qr,aJ as Jr,aK as jr,aL as eo,aM as to,aN as no,aO as io,aP as ao,aQ as mi,aR as ro,aS as Tn,aT as oo,aU as _i,aV as gi,aW as dn,aX as so,aY as vi,aZ as lo,a_ as Qn,a$ as Xn,b0 as Cn,b1 as Ua,b2 as Na,b3 as qn,b4 as Ia,b5 as co,b6 as fo,b7 as uo,b8 as po,b9 as ya,ba as ho,bb as mo,bc as _o,bd as Fn,be as On,bf as Bn,bg as Gn,bh as Si,bi as Ei,bj as xi,bk as Mi,bl as Ti,bm as Ai,bn as Ri,bo as bi,bp as Ci,bq as Kn,br as Pi,bs as Li,bt as wi,bu as Di,bv as Ui,bw as Ni,bx as Ii,by as yi,bz as Fi,bA as Oi,bB as Bi,bC as Gi,bD as Hi,bE as Vi,bF as Wi,bG as ki,bH as zi,bI as Xi,bJ as qi,bK as Ki,bL as Yn,bM as Yi,bN as Fa,bO as $i,bP as Oa,bQ as go,bR as vo,bS as Zi,bT as xt,bU as So,bV as Ba,bW as Ga,bX as Ha,bY as Va,bZ as Wa,b_ as ka,b$ as za,c0 as Hn,c1 as Vn,c2 as Xa,c3 as Pn,c4 as un,c5 as Eo,c6 as xo,c7 as Mo,c8 as To,c9 as Ao,ca as Ro,cb as bo,cc as Co,cd as Po,ce as Lo,cf as Qi,cg as wo,ch as Do,ci as Uo,cj as No,ck as Io,cl as yo,cm as Fo,cn as Oo,co as Bo,cp as Go,cq as Ho,cr as Jn}from"./three-core-BZOUV9Cc.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qa(){let e=null,n=!1,t=null,i=null;function l(s,d){i=e.requestAnimationFrame(l),t(s,d)}return{start:function(){n!==!0&&t!==null&&e!==null&&(i=e.requestAnimationFrame(l),n=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),n=!1},setAnimationLoop:function(s){t=s},setContext:function(s){e=s}}}function Vo(e){const n=new WeakMap;function t(m,N){const A=m.array,B=m.usage,U=A.byteLength,S=e.createBuffer();e.bindBuffer(N,S),e.bufferData(N,A,B),m.onUploadCallback();let _;if(A instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)_=e.HALF_FLOAT;else if(A instanceof Uint16Array)m.isFloat16BufferAttribute?_=e.HALF_FLOAT:_=e.UNSIGNED_SHORT;else if(A instanceof Int16Array)_=e.SHORT;else if(A instanceof Uint32Array)_=e.UNSIGNED_INT;else if(A instanceof Int32Array)_=e.INT;else if(A instanceof Int8Array)_=e.BYTE;else if(A instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:S,type:_,bytesPerElement:A.BYTES_PER_ELEMENT,version:m.version,size:U}}function i(m,N,A){const B=N.array,U=N.updateRanges;if(e.bindBuffer(A,m),U.length===0)e.bufferSubData(A,0,B);else{U.sort((_,R)=>_.start-R.start);let S=0;for(let _=1;_<U.length;_++){const R=U[S],F=U[_];F.start<=R.start+R.count+1?R.count=Math.max(R.count,F.start+F.count-R.start):(++S,U[S]=F)}U.length=S+1;for(let _=0,R=U.length;_<R;_++){const F=U[_];e.bufferSubData(A,F.start*B.BYTES_PER_ELEMENT,B,F.start,F.count)}N.clearUpdateRanges()}N.onUploadCallback()}function l(m){return m.isInterleavedBufferAttribute&&(m=m.data),n.get(m)}function s(m){m.isInterleavedBufferAttribute&&(m=m.data);const N=n.get(m);N&&(e.deleteBuffer(N.buffer),n.delete(m))}function d(m,N){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){const B=n.get(m);(!B||B.version<m.version)&&n.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}const A=n.get(m);if(A===void 0)n.set(m,t(m,N));else if(A.version<m.version){if(A.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,m,N),A.version=m.version}}return{get:l,remove:s,update:d}}var Wo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ko=`#ifdef USE_ALPHAHASH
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
#endif`,zo=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xo=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qo=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ko=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yo=`#ifdef USE_AOMAP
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
#endif`,$o=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zo=`#ifdef USE_BATCHING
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
#endif`,Qo=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jo=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jo=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,es=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ts=`#ifdef USE_IRIDESCENCE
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
#endif`,ns=`#ifdef USE_BUMPMAP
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
#endif`,is=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,as=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rs=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,os=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ss=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ls=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fs=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ds=`#define PI 3.141592653589793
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
} // validated`,us=`vec3 transformedNormal = objectNormal;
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
#endif`,ps=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hs=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ms=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_s=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gs="gl_FragColor = linearToOutputTexel( gl_FragColor );",vs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ss=`#ifdef USE_ENVMAP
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
#endif`,Es=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xs=`#ifdef USE_ENVMAP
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
#endif`,Ms=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ts=`#ifdef USE_ENVMAP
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
#endif`,As=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rs=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bs=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ps=`#ifdef USE_GRADIENTMAP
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
}`,Ls=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ws=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ds=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Us=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ns=`#ifdef USE_ENVMAP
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
#endif`,Is=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ys=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Os=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bs=`PhysicalMaterial material;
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
#endif`,Gs=`uniform sampler2D dfgLUT;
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
}`,Hs=`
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
#endif`,Vs=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ws=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ks=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xs=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qs=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ks=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ys=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$s=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qs=`#if defined( USE_POINTS_UV )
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
#endif`,Js=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,js=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,el=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tl=`#if defined( USE_MORPHCOLORS )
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
#endif`,nl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,il=`#ifdef USE_MORPHTARGETS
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
#endif`,al=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ol=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ll=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fl=`#ifdef USE_NORMALMAP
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
#endif`,dl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ul=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hl=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ml=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_l=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,El=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ml=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Al=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bl=`float getShadowMask() {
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
}`,Cl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pl=`#ifdef USE_SKINNING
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
#endif`,Ll=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wl=`#ifdef USE_SKINNING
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
#endif`,Dl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ul=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Il=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yl=`#ifdef USE_TRANSMISSION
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
#endif`,Fl=`#ifdef USE_TRANSMISSION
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
#endif`,Ol=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Vl=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wl=`uniform sampler2D t2D;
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
}`,kl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zl=`uniform float backgroundBlurriness;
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
}`,Xl=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ql=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kl=`#include <common>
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
}`,Yl=`#if DEPTH_PACKING == 3200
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
}`,$l=`#define DISTANCE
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
}`,Zl=`#define DISTANCE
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
}`,Ql=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jl=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jl=`uniform float scale;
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
}`,ec=`uniform vec3 diffuse;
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
}`,tc=`#include <common>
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
}`,nc=`uniform vec3 diffuse;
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
}`,ic=`#define LAMBERT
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
}`,ac=`#define LAMBERT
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
}`,rc=`#define MATCAP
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
}`,oc=`#define MATCAP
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
}`,sc=`#define NORMAL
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
}`,lc=`#define NORMAL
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
}`,cc=`#define PHONG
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
}`,fc=`#define PHONG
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
}`,dc=`#define STANDARD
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
}`,uc=`#define STANDARD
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
}`,pc=`#define TOON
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
}`,hc=`#define TOON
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
}`,mc=`uniform float size;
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
}`,_c=`uniform vec3 diffuse;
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
}`,gc=`#include <common>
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
}`,vc=`uniform vec3 color;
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
}`,Sc=`uniform float rotation;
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
}`,Ec=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Wo,alphahash_pars_fragment:ko,alphamap_fragment:zo,alphamap_pars_fragment:Xo,alphatest_fragment:qo,alphatest_pars_fragment:Ko,aomap_fragment:Yo,aomap_pars_fragment:$o,batching_pars_vertex:Zo,batching_vertex:Qo,begin_vertex:Jo,beginnormal_vertex:jo,bsdfs:es,iridescence_fragment:ts,bumpmap_pars_fragment:ns,clipping_planes_fragment:is,clipping_planes_pars_fragment:as,clipping_planes_pars_vertex:rs,clipping_planes_vertex:os,color_fragment:ss,color_pars_fragment:ls,color_pars_vertex:cs,color_vertex:fs,common:ds,defaultnormal_vertex:us,displacementmap_pars_vertex:ps,displacementmap_vertex:hs,emissivemap_fragment:ms,emissivemap_pars_fragment:_s,colorspace_fragment:gs,colorspace_pars_fragment:vs,envmap_fragment:Ss,envmap_common_pars_fragment:Es,envmap_pars_fragment:xs,envmap_pars_vertex:Ms,envmap_physical_pars_fragment:Ns,envmap_vertex:Ts,fog_vertex:As,fog_pars_vertex:Rs,fog_fragment:bs,fog_pars_fragment:Cs,gradientmap_pars_fragment:Ps,lightmap_pars_fragment:Ls,lights_lambert_fragment:ws,lights_lambert_pars_fragment:Ds,lights_pars_begin:Us,lights_toon_fragment:Is,lights_toon_pars_fragment:ys,lights_phong_fragment:Fs,lights_phong_pars_fragment:Os,lights_physical_fragment:Bs,lights_physical_pars_fragment:Gs,lights_fragment_begin:Hs,lights_fragment_maps:Vs,lights_fragment_end:Ws,lightprobes_pars_fragment:ks,logdepthbuf_fragment:zs,logdepthbuf_pars_fragment:Xs,logdepthbuf_pars_vertex:qs,logdepthbuf_vertex:Ks,map_fragment:Ys,map_pars_fragment:$s,map_particle_fragment:Zs,map_particle_pars_fragment:Qs,metalnessmap_fragment:Js,metalnessmap_pars_fragment:js,morphinstance_vertex:el,morphcolor_vertex:tl,morphnormal_vertex:nl,morphtarget_pars_vertex:il,morphtarget_vertex:al,normal_fragment_begin:rl,normal_fragment_maps:ol,normal_pars_fragment:sl,normal_pars_vertex:ll,normal_vertex:cl,normalmap_pars_fragment:fl,clearcoat_normal_fragment_begin:dl,clearcoat_normal_fragment_maps:ul,clearcoat_pars_fragment:pl,iridescence_pars_fragment:hl,opaque_fragment:ml,packing:_l,premultiplied_alpha_fragment:gl,project_vertex:vl,dithering_fragment:Sl,dithering_pars_fragment:El,roughnessmap_fragment:xl,roughnessmap_pars_fragment:Ml,shadowmap_pars_fragment:Tl,shadowmap_pars_vertex:Al,shadowmap_vertex:Rl,shadowmask_pars_fragment:bl,skinbase_vertex:Cl,skinning_pars_vertex:Pl,skinning_vertex:Ll,skinnormal_vertex:wl,specularmap_fragment:Dl,specularmap_pars_fragment:Ul,tonemapping_fragment:Nl,tonemapping_pars_fragment:Il,transmission_fragment:yl,transmission_pars_fragment:Fl,uv_pars_fragment:Ol,uv_pars_vertex:Bl,uv_vertex:Gl,worldpos_vertex:Hl,background_vert:Vl,background_frag:Wl,backgroundCube_vert:kl,backgroundCube_frag:zl,cube_vert:Xl,cube_frag:ql,depth_vert:Kl,depth_frag:Yl,distance_vert:$l,distance_frag:Zl,equirect_vert:Ql,equirect_frag:Jl,linedashed_vert:jl,linedashed_frag:ec,meshbasic_vert:tc,meshbasic_frag:nc,meshlambert_vert:ic,meshlambert_frag:ac,meshmatcap_vert:rc,meshmatcap_frag:oc,meshnormal_vert:sc,meshnormal_frag:lc,meshphong_vert:cc,meshphong_frag:fc,meshphysical_vert:dc,meshphysical_frag:uc,meshtoon_vert:pc,meshtoon_frag:hc,points_vert:mc,points_frag:_c,shadow_vert:gc,shadow_frag:vc,sprite_vert:Sc,sprite_frag:Ec},ue={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Dt={basic:{uniforms:xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:xt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:xt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new tt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:xt([ue.points,ue.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:xt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:xt([ue.common,ue.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:xt([ue.sprite,ue.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:xt([ue.common,ue.displacementmap,{referencePosition:{value:new Ge},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:xt([ue.lights,ue.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Dt.physical={uniforms:xt([Dt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};const vn={r:0,b:0,g:0},xc=new Qt,Ka=new Be;Ka.set(-1,0,0,0,1,0,0,0,1);function Mc(e,n,t,i,l,s){const d=new tt(0);let m=l===!0?0:1,N,A,B=null,U=0,S=null;function _(v){let L=v.isScene===!0?v.background:null;if(L&&L.isTexture){const E=v.backgroundBlurriness>0;L=n.get(L,E)}return L}function R(v){let L=!1;const E=_(v);E===null?f(d,m):E&&E.isColor&&(f(E,1),L=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(e.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function F(v,L){const E=_(L);E&&E.isCubeTexture?(A===void 0&&(A=new bt(new Qn(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Xn(Dt.backgroundCube.uniforms),vertexShader:Dt.backgroundCube.vertexShader,fragmentShader:Dt.backgroundCube.fragmentShader,side:At,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),A.geometry.deleteAttribute("uv"),A.onBeforeRender=function(b,x,o){this.matrixWorld.copyPosition(o.matrixWorld)},Object.defineProperty(A.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(A)),A.material.uniforms.envMap.value=E,A.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,A.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,A.material.uniforms.backgroundRotation.value.setFromMatrix4(xc.makeRotationFromEuler(L.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&A.material.uniforms.backgroundRotation.value.premultiply(Ka),A.material.toneMapped=it.getTransfer(E.colorSpace)!==Ze,(B!==E||U!==E.version||S!==e.toneMapping)&&(A.material.needsUpdate=!0,B=E,U=E.version,S=e.toneMapping),A.layers.enableAll(),v.unshift(A,A.geometry,A.material,0,0,null)):E&&E.isTexture&&(N===void 0&&(N=new bt(new Cn(2,2),new qt({name:"BackgroundMaterial",uniforms:Xn(Dt.background.uniforms),vertexShader:Dt.background.vertexShader,fragmentShader:Dt.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),N.geometry.deleteAttribute("normal"),Object.defineProperty(N.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(N)),N.material.uniforms.t2D.value=E,N.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,N.material.toneMapped=it.getTransfer(E.colorSpace)!==Ze,E.matrixAutoUpdate===!0&&E.updateMatrix(),N.material.uniforms.uvTransform.value.copy(E.matrix),(B!==E||U!==E.version||S!==e.toneMapping)&&(N.material.needsUpdate=!0,B=E,U=E.version,S=e.toneMapping),N.layers.enableAll(),v.unshift(N,N.geometry,N.material,0,0,null))}function f(v,L){v.getRGB(vn,Ua(e)),t.buffers.color.setClear(vn.r,vn.g,vn.b,L,s)}function c(){A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0),N!==void 0&&(N.geometry.dispose(),N.material.dispose(),N=void 0)}return{getClearColor:function(){return d},setClearColor:function(v,L=1){d.set(v),m=L,f(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(v){m=v,f(d,m)},render:R,addToRenderList:F,dispose:c}}function Tc(e,n){const t=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},l=S(null);let s=l,d=!1;function m(y,q,$,T,Z){let K=!1;const G=U(y,T,$,q);s!==G&&(s=G,A(s.object)),K=_(y,T,$,Z),K&&R(y,T,$,Z),Z!==null&&n.update(Z,e.ELEMENT_ARRAY_BUFFER),(K||d)&&(d=!1,E(y,q,$,T),Z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer))}function N(){return e.createVertexArray()}function A(y){return e.bindVertexArray(y)}function B(y){return e.deleteVertexArray(y)}function U(y,q,$,T){const Z=T.wireframe===!0;let K=i[q.id];K===void 0&&(K={},i[q.id]=K);const G=y.isInstancedMesh===!0?y.id:0;let ne=K[G];ne===void 0&&(ne={},K[G]=ne);let k=ne[$.id];k===void 0&&(k={},ne[$.id]=k);let J=k[Z];return J===void 0&&(J=S(N()),k[Z]=J),J}function S(y){const q=[],$=[],T=[];for(let Z=0;Z<t;Z++)q[Z]=0,$[Z]=0,T[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:$,attributeDivisors:T,object:y,attributes:{},index:null}}function _(y,q,$,T){const Z=s.attributes,K=q.attributes;let G=0;const ne=$.getAttributes();for(const k in ne)if(ne[k].location>=0){const te=Z[k];let Te=K[k];if(Te===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(Te=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(Te=y.instanceColor)),te===void 0||te.attribute!==Te||Te&&te.data!==Te.data)return!0;G++}return s.attributesNum!==G||s.index!==T}function R(y,q,$,T){const Z={},K=q.attributes;let G=0;const ne=$.getAttributes();for(const k in ne)if(ne[k].location>=0){let te=K[k];te===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));const Te={};Te.attribute=te,te&&te.data&&(Te.data=te.data),Z[k]=Te,G++}s.attributes=Z,s.attributesNum=G,s.index=T}function F(){const y=s.newAttributes;for(let q=0,$=y.length;q<$;q++)y[q]=0}function f(y){c(y,0)}function c(y,q){const $=s.newAttributes,T=s.enabledAttributes,Z=s.attributeDivisors;$[y]=1,T[y]===0&&(e.enableVertexAttribArray(y),T[y]=1),Z[y]!==q&&(e.vertexAttribDivisor(y,q),Z[y]=q)}function v(){const y=s.newAttributes,q=s.enabledAttributes;for(let $=0,T=q.length;$<T;$++)q[$]!==y[$]&&(e.disableVertexAttribArray($),q[$]=0)}function L(y,q,$,T,Z,K,G){G===!0?e.vertexAttribIPointer(y,q,$,Z,K):e.vertexAttribPointer(y,q,$,T,Z,K)}function E(y,q,$,T){F();const Z=T.attributes,K=$.getAttributes(),G=q.defaultAttributeValues;for(const ne in K){const k=K[ne];if(k.location>=0){let J=Z[ne];if(J===void 0&&(ne==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),ne==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),J!==void 0){const te=J.normalized,Te=J.itemSize,we=n.get(J);if(we===void 0)continue;const z=we.buffer,he=we.type,_e=we.bytesPerElement,Me=he===e.INT||he===e.UNSIGNED_INT||J.gpuType===ya;if(J.isInterleavedBufferAttribute){const me=J.data,ye=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ut=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ce=0;Ce<k.locationSize;Ce++)c(k.location+Ce,me.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)f(k.location+Ce);e.bindBuffer(e.ARRAY_BUFFER,z);for(let Ce=0;Ce<k.locationSize;Ce++)L(k.location+Ce,Te/k.locationSize,he,te,ye*_e,(ut+Te/k.locationSize*Ce)*_e,Me)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<k.locationSize;me++)c(k.location+me,J.meshPerAttribute);y.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<k.locationSize;me++)f(k.location+me);e.bindBuffer(e.ARRAY_BUFFER,z);for(let me=0;me<k.locationSize;me++)L(k.location+me,Te/k.locationSize,he,te,Te*_e,Te/k.locationSize*me*_e,Me)}}else if(G!==void 0){const te=G[ne];if(te!==void 0)switch(te.length){case 2:e.vertexAttrib2fv(k.location,te);break;case 3:e.vertexAttrib3fv(k.location,te);break;case 4:e.vertexAttrib4fv(k.location,te);break;default:e.vertexAttrib1fv(k.location,te)}}}}v()}function b(){Y();for(const y in i){const q=i[y];for(const $ in q){const T=q[$];for(const Z in T){const K=T[Z];for(const G in K)B(K[G].object),delete K[G];delete T[Z]}}delete i[y]}}function x(y){if(i[y.id]===void 0)return;const q=i[y.id];for(const $ in q){const T=q[$];for(const Z in T){const K=T[Z];for(const G in K)B(K[G].object),delete K[G];delete T[Z]}}delete i[y.id]}function o(y){for(const q in i){const $=i[q];for(const T in $){const Z=$[T];if(Z[y.id]===void 0)continue;const K=Z[y.id];for(const G in K)B(K[G].object),delete K[G];delete Z[y.id]}}}function p(y){for(const q in i){const $=i[q],T=y.isInstancedMesh===!0?y.id:0,Z=$[T];if(Z!==void 0){for(const K in Z){const G=Z[K];for(const ne in G)B(G[ne].object),delete G[ne];delete Z[K]}delete $[T],Object.keys($).length===0&&delete i[q]}}}function Y(){D(),d=!0,s!==l&&(s=l,A(s.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:m,reset:Y,resetDefaultState:D,dispose:b,releaseStatesOfGeometry:x,releaseStatesOfObject:p,releaseStatesOfProgram:o,initAttributes:F,enableAttribute:f,disableUnusedAttributes:v}}function Ac(e,n,t){let i;function l(N){i=N}function s(N,A){e.drawArrays(i,N,A),t.update(A,i,1)}function d(N,A,B){B!==0&&(e.drawArraysInstanced(i,N,A,B),t.update(A,i,B))}function m(N,A,B){if(B===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,N,0,A,0,B);let S=0;for(let _=0;_<B;_++)S+=A[_];t.update(S,i,1)}this.setMode=l,this.render=s,this.renderInstances=d,this.renderMultiDraw=m}function Rc(e,n,t,i){let l;function s(){if(l!==void 0)return l;if(n.has("EXT_texture_filter_anisotropic")===!0){const o=n.get("EXT_texture_filter_anisotropic");l=e.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(o){return!(o!==Gt&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function m(o){const p=o===Ut&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(o!==Pt&&o!==Bt&&!p&&i.convert(o)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function N(o){if(o==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let A=t.precision!==void 0?t.precision:"highp";const B=N(A);B!==A&&(qe("WebGLRenderer:",A,"not supported, using",B,"instead."),A=B);const U=t.reversedDepthBuffer===!0&&n.has("EXT_clip_control"),S=t.logarithmicDepthBuffer===!0&&U===!1;t.reversedDepthBuffer===!0&&U===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&U===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),R=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),L=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),x=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:N,textureFormatReadable:d,textureTypeReadable:m,precision:A,logarithmicDepthBuffer:S,reversedDepthBuffer:U,maxTextures:_,maxVertexTextures:R,maxTextureSize:F,maxCubemapSize:f,maxAttributes:c,maxVertexUniforms:v,maxVaryings:L,maxFragmentUniforms:E,maxSamples:b,samples:x}}function bc(e){const n=this;let t=null,i=0,l=!1,s=!1;const d=new Zr,m=new Be,N={value:null,needsUpdate:!1};this.uniform=N,this.numPlanes=0,this.numIntersection=0,this.init=function(U,S){const _=U.length!==0||S||i!==0||l;return l=S,i=U.length,_},this.beginShadows=function(){s=!0,B(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(U,S){t=B(U,S,0)},this.setState=function(U,S,_){const R=U.clippingPlanes,F=U.clipIntersection,f=U.clipShadows,c=e.get(U);if(!l||R===null||R.length===0||s&&!f)s?B(null):A();else{const v=s?0:i,L=v*4;let E=c.clippingState||null;N.value=E,E=B(R,S,L,_);for(let b=0;b!==L;++b)E[b]=t[b];c.clippingState=E,this.numIntersection=F?this.numPlanes:0,this.numPlanes+=v}};function A(){N.value!==t&&(N.value=t,N.needsUpdate=i>0),n.numPlanes=i,n.numIntersection=0}function B(U,S,_,R){const F=U!==null?U.length:0;let f=null;if(F!==0){if(f=N.value,R!==!0||f===null){const c=_+F*4,v=S.matrixWorldInverse;m.getNormalMatrix(v),(f===null||f.length<c)&&(f=new Float32Array(c));for(let L=0,E=_;L!==F;++L,E+=4)d.copy(U[L]).applyMatrix4(v,m),d.normal.toArray(f,E),f[E+3]=d.constant}N.value=f,N.needsUpdate=!0}return n.numPlanes=F,n.numIntersection=0,f}}class jn extends Lt{constructor(n=1,t={}){super(n,n,t),this.isWebGLCubeRenderTarget=!0;const i={width:n,height:n,depth:1},l=[i,i,i,i,i,i];this.texture=new Na(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(n,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Qn(5,5,5),s=new qt({name:"CubemapFromEquirect",uniforms:Xn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:At,blending:Zt});s.uniforms.tEquirect.value=t;const d=new bt(l,s),m=t.minFilter;return t.minFilter===kt&&(t.minFilter=Tt),new qn(1,10,this).update(n,d),t.minFilter=m,d.geometry.dispose(),d.material.dispose(),this}clear(n,t=!0,i=!0,l=!0){const s=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(t,i,l);n.setRenderTarget(s)}}const Ji=256,Cc=3,Pc=20,Ya=256,$a=16,Lc=3,wc=new Ge,Dc=new tt;class Ln{constructor(n){this._renderer=n,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qn(1,10,null),this._boxMesh=new bt(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(n,t=0,i=.1,l=100,s={}){const{size:d=256,position:m=wc}=s,N=this._renderer;this._setSize(d);const A=this._allocateTarget(),B=this._getSourceTarget(!0);t>0&&(B.texture.mipmapsAutoUpdate=!1);const U=N.autoClear,S=N.autoClearColor,_=N.autoClearDepth,R=N.autoClearStencil,F=n.background;N.autoClear=!0,N.autoClearColor=!0,N.autoClearDepth=!0,N.autoClearStencil=!0,F===null&&(n.background=N.getClearColor(Dc));const f=new qn(i,l,B);return f.position.copy(m),f.update(N,n),N.autoClear=U,N.autoClearColor=S,N.autoClearDepth=_,N.autoClearStencil=R,n.background=F,t>0&&(B.texture.mipmapsAutoUpdate=!0,this._blur(A,t)),this._applyPMREM(A),A}fromEquirectangular(n,t=null){return this._fromTexture(n,t)}fromCubemap(n,t=null){return this._fromTexture(n,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ta(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ea(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(n,t){return t>0?1-Math.sqrt(1-n/t):0}_setSize(n){this._cubeSize=Math.max(Ji,Eo(n))}_fromTexture(n,t){n.mapping===Pn||n.mapping===un?this._setSize(n.image.length===0?Ji:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(n),this._applyPMREM(i),i}_allocateTarget(){const n=this._cubeSize,t=ji(n,!1,!1),i=Math.log2(n)-Cc;for(let l=0;l<=i;l++)t.texture.mipmaps.push({width:n>>l,height:n>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(n=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||n&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ji(t,!0,n)),this._sourceTarget}_compileMaterial(n){this._boxMesh.material=n,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(n,t,i){const l=this._boxMesh,s=this._cubeCamera;l.material=i,s.renderTarget=n,s.activeMipmapLevel=t;const d=n.width>>t;n.viewport.set(0,0,d,d),s.update(this._renderer,l),n.viewport.set(0,0,n.width,n.height)}_textureToCubemap(n){let t;n.mapping===Pn||n.mapping===un?(this._cubemapMaterial===null&&(this._cubemapMaterial=ta()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ea()),t=this._equirectMaterial),t.uniforms.envMap.value=n,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(n){this._ggxMaterial===null&&(this._ggxMaterial=Uc(),this._integrationMaterial=Nc());const t=this._cubeSize,i=n.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/$a);for(let d=0;d<=i;d++){const m=Ln.lodToRoughness(d,i);if(d>i-Lc)s.roughness.value=m,this._renderCube(n,d,this._integrationMaterial);else{const N=m>0?Math.log2(t)+.5*Math.log2(6/(Ya*Math.pow(m,4)))+.5:0;l.roughness.value=m,l.lodBias.value=N,this._renderCube(n,d,this._ggxMaterial)}}}_blur(n,t){this._blurMaterial===null&&(this._blurMaterial=Ic());const i=this._blurMaterial,l=i.uniforms,s=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=s.texture,this._renderCube(n,0,i),l.envMap.value=n.texture,this._renderCube(s,0,i)}}function ji(e,n,t){return new jn(e,{minFilter:kt,generateMipmaps:n,type:Ut,colorSpace:Xa,depthBuffer:t})}function pn(e,n,t){return new qt({name:e,uniforms:n,vertexShader:Ie.cube_vert,fragmentShader:t,side:At,blending:Zt,depthTest:!1,depthWrite:!1})}function Uc(){return pn("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ya}u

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
	`)}function Nc(){return pn("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$a}},`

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
	`)}function Ic(){return pn("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pc}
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
	`)}function ea(){return pn("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ta(){return pn("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yc(e){let n=new WeakMap,t=new WeakMap,i=null;function l(S,_=!1){return S==null?null:_?d(S):s(S)}function s(S){if(S&&S.isTexture){const _=S.mapping;if(_===Hn||_===Vn)if(n.has(S)){const R=n.get(S).texture;return m(R,S.mapping)}else{const R=S.image;if(R&&R.height>0){const F=new jn(R.height);return F.fromEquirectangularTexture(e,S),n.set(S,F),S.addEventListener("dispose",A),m(F.texture,S.mapping)}else return null}}return S}function d(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){const _=S.mapping,R=_===Hn||_===Vn,F=_===Pn||_===un;if(R||F){let f=t.get(S);const c=f!==void 0?f.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==c)return i===null&&(i=new Ln(e)),f=R?i.fromEquirectangular(S,f):i.fromCubemap(S,f),f.texture.pmremVersion=S.pmremVersion,t.set(S,f),f.texture;if(f!==void 0)return f.texture;{const v=S.image;return R&&v&&v.height>0||F&&v&&N(v)?(i===null&&(i=new Ln(e)),f=R?i.fromEquirectangular(S):i.fromCubemap(S),f.texture.pmremVersion=S.pmremVersion,t.set(S,f),S.addEventListener("dispose",B),f.texture):null}}}return S}function m(S,_){return _===Hn?S.mapping=Pn:_===Vn&&(S.mapping=un),S}function N(S){let _=0;const R=6;for(let F=0;F<R;F++)S[F]!==void 0&&_++;return _===R}function A(S){const _=S.target;_.removeEventListener("dispose",A);const R=n.get(_);R!==void 0&&(n.delete(_),R.dispose())}function B(S){const _=S.target;_.removeEventListener("dispose",B);const R=t.get(_);R!==void 0&&(t.delete(_),R.dispose())}function U(){n=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:l,dispose:U}}function Fc(e){const n={};function t(i){if(n[i]!==void 0)return n[i];const l=e.getExtension(i);return n[i]=l,l}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const l=t(i);return l===null&&$r("WebGLRenderer: "+i+" extension not supported."),l}}}function Oc(e,n,t,i){const l={},s=new WeakMap,d=new FinalizationRegistry(R=>delete l[R]);function m(R){N(R.target)}function N(R){R.index!==null&&n.remove(R.index);for(const f in R.attributes)n.remove(R.attributes[f]);R.removeEventListener("dispose",m),delete l[R.id],d.unregister(R);const F=s.get(R);F&&(n.remove(F),s.delete(R)),i.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,t.memory.geometries--}function A(R,F){return l[F.id]!==void 0||(F.addEventListener("dispose",m),l[F.id]=new WeakRef(F),d.register(F,F.id,F),t.memory.geometries++),F}function B(R){const F=R.attributes;for(const f in F)n.update(F[f],e.ARRAY_BUFFER)}function U(R){const F=R.index,f=R.attributes.position;let c=0;if(f===void 0)return;const v=F!==null?F.array.length:f.array.length/3-1,L=f.count>=65535?go:vo,E=new L(Math.ceil(v/3)*6,1),b=E.array;if(F!==null){const o=F.array;c=F.version;for(let p=0,Y=0;p<v;p+=3){const D=o[p+0],y=o[p+1],q=o[p+2];b[Y++]=D,b[Y++]=y,b[Y++]=y,b[Y++]=q,b[Y++]=q,b[Y++]=D}}else{c=f.version;for(let o=0,p=0;o<v;o+=3){const Y=o+0,D=o+1,y=o+2;b[p++]=Y,b[p++]=D,b[p++]=D,b[p++]=y,b[p++]=y,b[p++]=Y}}E.version=c;const x=s.get(R);x&&n.remove(x),s.set(R,E)}function S(R){const F=s.get(R);if(F){const f=R.index;f!==null&&F.version<f.version&&U(R)}else U(R);return s.get(R)}function _(){for(const R in l){const F=l[R].deref();F!==void 0&&N(F)}}return{get:A,update:B,getWireframeAttribute:S,dispose:_}}function Bc(e,n,t){let i;function l(U){i=U}let s,d;function m(U){s=U.type,d=U.bytesPerElement}function N(U,S){e.drawElements(i,S,s,U*d),t.update(S,i,1)}function A(U,S,_){_!==0&&(e.drawElementsInstanced(i,S,s,U*d,_),t.update(S,i,_))}function B(U,S,_){if(_===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,S,0,s,U,0,_);let F=0;for(let f=0;f<_;f++)F+=S[f];t.update(F,i,1)}this.setMode=l,this.setIndex=m,this.render=N,this.renderInstances=A,this.renderMultiDraw=B}function Gc(e){const n={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,d,m){switch(t.calls++,d){case e.TRIANGLES:t.triangles+=m*(s/3);break;case e.LINES:t.lines+=m*(s/2);break;case e.LINE_STRIP:t.lines+=m*(s-1);break;case e.LINE_LOOP:t.lines+=m*s;break;case e.POINTS:t.points+=m*s;break;default:et("WebGLInfo: Unknown draw mode:",d);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:n,render:t,programs:null,autoReset:!0,reset:l,update:i}}function Hc(e,n,t){const i=new WeakMap,l=new Mt;function s(d,m,N){const A=d.morphTargetInfluences,B=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,U=B!==void 0?B.length:0;let S=i.get(m);if(S===void 0||S.count!==U){let Y=function(){o.dispose(),i.delete(m),m.removeEventListener("dispose",Y)};S!==void 0&&S.texture.dispose();const _=m.morphAttributes.position!==void 0,R=m.morphAttributes.normal!==void 0,F=m.morphAttributes.color!==void 0,f=m.morphAttributes.position||[],c=m.morphAttributes.normal||[],v=m.morphAttributes.color||[];let L=0;_===!0&&(L=1),R===!0&&(L=2),F===!0&&(L=3);let E=m.attributes.position.count*L,b=1;E>n.maxTextureSize&&(b=Math.ceil(E/n.maxTextureSize),E=n.maxTextureSize);const x=new Float32Array(E*b*4*U),o=new Fa(x,E,b,U);o.type=Bt,o.needsUpdate=!0;const p=L*4;for(let D=0;D<U;D++){const y=f[D],q=c[D],$=v[D],T=E*b*4*D;for(let Z=0;Z<y.count;Z++){const K=Z*p;_===!0&&(l.fromBufferAttribute(y,Z),x[T+K+0]=l.x,x[T+K+1]=l.y,x[T+K+2]=l.z,x[T+K+3]=0),R===!0&&(l.fromBufferAttribute(q,Z),x[T+K+4]=l.x,x[T+K+5]=l.y,x[T+K+6]=l.z,x[T+K+7]=0),F===!0&&(l.fromBufferAttribute($,Z),x[T+K+8]=l.x,x[T+K+9]=l.y,x[T+K+10]=l.z,x[T+K+11]=$.itemSize===4?l.w:1)}}S={count:U,texture:o,size:new dt(E,b)},i.set(m,S),m.addEventListener("dispose",Y)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)N.getUniforms().setValue(e,"morphTexture",d.morphTexture,t);else{let _=0;for(let F=0;F<A.length;F++)_+=A[F];const R=m.morphTargetsRelative?1:1-_;N.getUniforms().setValue(e,"morphTargetBaseInfluence",R),N.getUniforms().setValue(e,"morphTargetInfluences",A)}N.getUniforms().setValue(e,"morphTargetsTexture",S.texture,t),N.getUniforms().setValue(e,"morphTargetsTextureSize",S.size)}return{update:s}}function Vc(e,n,t,i,l){let s=new WeakMap;function d(A){const B=l.render.frame,U=A.geometry,S=n.get(A,U);if(s.get(S)!==B&&(n.update(S),s.set(S,B)),A.isInstancedMesh&&(A.hasEventListener("dispose",N)===!1&&A.addEventListener("dispose",N),s.get(A)!==B&&(t.update(A.instanceMatrix,e.ARRAY_BUFFER),A.instanceColor!==null&&t.update(A.instanceColor,e.ARRAY_BUFFER),s.set(A,B))),A.isSkinnedMesh){const _=A.skeleton;s.get(_)!==B&&(_.update(),s.set(_,B))}return S}function m(){s=new WeakMap}function N(A){const B=A.target;B.removeEventListener("dispose",N),i.releaseStatesOfObject(B),t.remove(B.instanceMatrix),B.instanceColor!==null&&t.remove(B.instanceColor)}return{update:d,dispose:m}}const Wc={[za]:"LINEAR_TONE_MAPPING",[ka]:"REINHARD_TONE_MAPPING",[Wa]:"CINEON_TONE_MAPPING",[Va]:"ACES_FILMIC_TONE_MAPPING",[Ha]:"AGX_TONE_MAPPING",[Ga]:"NEUTRAL_TONE_MAPPING",[Ba]:"CUSTOM_TONE_MAPPING"};function kc(e,n,t,i,l,s){const d=new Lt(n,t,{type:e,depthBuffer:l,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let m=null,N=null,A=null;const B=new Zn;B.setAttribute("position",new hi([-1,3,0,-1,-1,0,3,-1,0],3)),B.setAttribute("uv",new hi([0,2,0,0,2,0],2));const U=new kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),S=new bt(B,U),_=new zr(-1,1,1,-1,0,1);let R=null,F=null,f=!1,c,v=null,L=[],E=!1;this.setSize=function(b,x){d.setSize(b,x),m!==null&&m.setSize(b,x),N!==null&&N.setSize(b,x);for(let o=0;o<L.length;o++){const p=L[o];p.setSize&&p.setSize(b,x)}},this.setEffects=function(b){L=b,E=L.length>0&&L[0].isRenderPass===!0;const x=d.width,o=d.height;L.length>0&&m===null&&(m=new Lt(x,o,{type:Ut,depthBuffer:!1,stencilBuffer:!1}),N=new Lt(x,o,{type:Ut,depthBuffer:!1,stencilBuffer:!1}));const p=l===!0&&L.some(Y=>Y.needsDepthTexture===!0);p!==(d.depthTexture!==null)&&(p===!0&&A===null&&(A=new cn(x,o),s===!0&&(A.format=Xt,A.type=jt)),d.dispose(),d.depthTexture=p?A:null,d.resolveDepthBuffer=p,d.storeMultisampledDepthBuffer=p);for(let Y=0;Y<L.length;Y++){const D=L[Y];D.setSize&&D.setSize(x,o),p&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(A)}},this.begin=function(b,x){if(f||b.toneMapping===yt&&L.length===0)return!1;if(v=x,x!==null){const o=x.width,p=x.height;(d.width!==o||d.height!==p)&&this.setSize(o,p)}return E===!1&&b.setRenderTarget(d),c=b.toneMapping,b.toneMapping=yt,!0},this.hasRenderPass=function(){return E},this.end=function(b,x){b.toneMapping=c,f=!0;let o=d,p=m;for(let Y=0;Y<L.length;Y++){const D=L[Y];D.enabled!==!1&&(D.render(b,p,o,x),D.needsSwap!==!1&&(o=p,p=p===m?N:m))}if(R!==b.outputColorSpace||F!==b.toneMapping){R=b.outputColorSpace,F=b.toneMapping,U.defines={},it.getTransfer(R)===Ze&&(U.defines.SRGB_TRANSFER="");const Y=Wc[F];Y&&(U.defines[Y]=""),U.needsUpdate=!0}U.uniforms.tDiffuse.value=o.texture,b.setRenderTarget(v),b.render(S,_),v=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){d.dispose(),m!==null&&m.dispose(),N!==null&&N.dispose(),B.dispose(),U.dispose()}}const Za=new bo,Qa=new cn(1,1),Ja=new ba(1),ja=new Fa,er=new Ro,tr=new Na,na=[],ia=[],aa=new Float32Array(16),ra=new Float32Array(9),oa=new Float32Array(4);function en(e,n,t){const i=e[0];if(i<=0||i>0)return e;const l=n*t;let s=na[l];if(s===void 0&&(s=new Float32Array(l),na[l]=s),n!==0){i.toArray(s,0);for(let d=1,m=0;d!==n;++d)m+=t,e[d].toArray(s,m)}return s}function st(e,n){if(e.length!==n.length)return!1;for(let t=0,i=e.length;t<i;t++)if(e[t]!==n[t])return!1;return!0}function lt(e,n){for(let t=0,i=n.length;t<i;t++)e[t]=n[t]}function wn(e,n){let t=ia[n];t===void 0&&(t=new Int32Array(n),ia[n]=t);for(let i=0;i!==n;++i)t[i]=e.allocateTextureUnit();return t}function zc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1f(this.addr,n),t[0]=n)}function Xc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2f(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2fv(this.addr,n),lt(t,n)}}function qc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3f(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else if(n.r!==void 0)(t[0]!==n.r||t[1]!==n.g||t[2]!==n.b)&&(e.uniform3f(this.addr,n.r,n.g,n.b),t[0]=n.r,t[1]=n.g,t[2]=n.b);else{if(st(t,n))return;e.uniform3fv(this.addr,n),lt(t,n)}}function Kc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4f(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4fv(this.addr,n),lt(t,n)}}function Yc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix2fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;oa.set(i),e.uniformMatrix2fv(this.addr,!1,oa),lt(t,i)}}function $c(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix3fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;ra.set(i),e.uniformMatrix3fv(this.addr,!1,ra),lt(t,i)}}function Zc(e,n){const t=this.cache,i=n.elements;if(i===void 0){if(st(t,n))return;e.uniformMatrix4fv(this.addr,!1,n),lt(t,n)}else{if(st(t,i))return;aa.set(i),e.uniformMatrix4fv(this.addr,!1,aa),lt(t,i)}}function Qc(e,n){const t=this.cache;t[0]!==n&&(e.uniform1i(this.addr,n),t[0]=n)}function Jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2i(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2iv(this.addr,n),lt(t,n)}}function jc(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3i(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3iv(this.addr,n),lt(t,n)}}function ef(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4i(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4iv(this.addr,n),lt(t,n)}}function tf(e,n){const t=this.cache;t[0]!==n&&(e.uniform1ui(this.addr,n),t[0]=n)}function nf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y)&&(e.uniform2ui(this.addr,n.x,n.y),t[0]=n.x,t[1]=n.y);else{if(st(t,n))return;e.uniform2uiv(this.addr,n),lt(t,n)}}function af(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z)&&(e.uniform3ui(this.addr,n.x,n.y,n.z),t[0]=n.x,t[1]=n.y,t[2]=n.z);else{if(st(t,n))return;e.uniform3uiv(this.addr,n),lt(t,n)}}function rf(e,n){const t=this.cache;if(n.x!==void 0)(t[0]!==n.x||t[1]!==n.y||t[2]!==n.z||t[3]!==n.w)&&(e.uniform4ui(this.addr,n.x,n.y,n.z,n.w),t[0]=n.x,t[1]=n.y,t[2]=n.z,t[3]=n.w);else{if(st(t,n))return;e.uniform4uiv(this.addr,n),lt(t,n)}}function Dn(e){return e.version===0&&(e.compareFunction=Ra,e.needsUpdate=!0),e}function of(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_2D_SHADOW?s=Dn(Qa):s=Za,t.setTexture2D(n||s,l)}function sf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture3D(n||er,l)}function lf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Dn(Ja):s=tr,t.setTextureCube(n||s,l)}function cf(e,n,t){const i=this.cache,l=t.allocateTextureUnit();i[0]!==l&&(e.uniform1i(this.addr,l),i[0]=l),t.setTexture2DArray(n||ja,l)}function ff(e){switch(e){case 5126:return zc;case 35664:return Xc;case 35665:return qc;case 35666:return Kc;case 35674:return Yc;case 35675:return $c;case 35676:return Zc;case 5124:case 35670:return Qc;case 35667:case 35671:return Jc;case 35668:case 35672:return jc;case 35669:case 35673:return ef;case 5125:return tf;case 36294:return nf;case 36295:return af;case 36296:return rf;case 35678:case 36198:case 36298:case 36306:case 35682:return of;case 35679:case 36299:case 36307:return sf;case 35680:case 36300:case 36308:case 36293:return lf;case 36289:case 36303:case 36311:case 36292:return cf}}function df(e,n){e.uniform1fv(this.addr,n)}function uf(e,n){const t=en(n,this.size,2);e.uniform2fv(this.addr,t)}function pf(e,n){const t=en(n,this.size,3);e.uniform3fv(this.addr,t)}function hf(e,n){const t=en(n,this.size,4);e.uniform4fv(this.addr,t)}function mf(e,n){const t=en(n,this.size,4);e.uniformMatrix2fv(this.addr,!1,t)}function _f(e,n){const t=en(n,this.size,9);e.uniformMatrix3fv(this.addr,!1,t)}function gf(e,n){const t=en(n,this.size,16);e.uniformMatrix4fv(this.addr,!1,t)}function vf(e,n){e.uniform1iv(this.addr,n)}function Sf(e,n){e.uniform2iv(this.addr,n)}function Ef(e,n){e.uniform3iv(this.addr,n)}function xf(e,n){e.uniform4iv(this.addr,n)}function Mf(e,n){e.uniform1uiv(this.addr,n)}function Tf(e,n){e.uniform2uiv(this.addr,n)}function Af(e,n){e.uniform3uiv(this.addr,n)}function Rf(e,n){e.uniform4uiv(this.addr,n)}function bf(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));let d;this.type===e.SAMPLER_2D_SHADOW?d=Dn(Qa):d=Za;for(let m=0;m!==l;++m)t.setTexture2D(n[m]||d,s[m])}function Cf(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));for(let d=0;d!==l;++d)t.setTexture3D(n[d]||er,s[d])}function Pf(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));let d;this.type===e.SAMPLER_CUBE_SHADOW?d=Dn(Ja):d=tr;for(let m=0;m!==l;++m)t.setTextureCube(n[m]||d,s[m])}function Lf(e,n,t){const i=this.cache,l=n.length,s=wn(t,l);st(i,s)||(e.uniform1iv(this.addr,s),lt(i,s));for(let d=0;d!==l;++d)t.setTexture2DArray(n[d]||ja,s[d])}function wf(e){switch(e){case 5126:return df;case 35664:return uf;case 35665:return pf;case 35666:return hf;case 35674:return mf;case 35675:return _f;case 35676:return gf;case 5124:case 35670:return vf;case 35667:case 35671:return Sf;case 35668:case 35672:return Ef;case 35669:case 35673:return xf;case 5125:return Mf;case 36294:return Tf;case 36295:return Af;case 36296:return Rf;case 35678:case 36198:case 36298:case 36306:case 35682:return bf;case 35679:case 36299:case 36307:return Cf;case 35680:case 36300:case 36308:case 36293:return Pf;case 36289:case 36303:case 36311:case 36292:return Lf}}class Df{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ff(t.type)}}class Uf{constructor(n,t,i){this.id=n,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wf(t.type)}}class Nf{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,t,i){const l=this.seq;for(let s=0,d=l.length;s!==d;++s){const m=l[s];m.setValue(n,t[m.id],i)}}}const Wn=/(\w+)(\])?(\[|\.)?/g;function sa(e,n){e.seq.push(n),e.map[n.id]=n}function If(e,n,t){const i=e.name,l=i.length;for(Wn.lastIndex=0;;){const s=Wn.exec(i),d=Wn.lastIndex;let m=s[1];const N=s[2]==="]",A=s[3];if(N&&(m=m|0),A===void 0||A==="["&&d+2===l){sa(t,A===void 0?new Df(m,e,n):new Uf(m,e,n));break}else{let U=t.map[m];U===void 0&&(U=new Nf(m),sa(t,U)),t=U}}}class An{constructor(n,t){this.seq=[],this.map={};const i=n.getProgramParameter(t,n.ACTIVE_UNIFORMS);for(let d=0;d<i;++d){const m=n.getActiveUniform(t,d),N=n.getUniformLocation(t,m.name);If(m,N,this)}const l=[],s=[];for(const d of this.seq)d.type===n.SAMPLER_2D_SHADOW||d.type===n.SAMPLER_CUBE_SHADOW||d.type===n.SAMPLER_2D_ARRAY_SHADOW?l.push(d):s.push(d);l.length>0&&(this.seq=l.concat(s))}setValue(n,t,i,l){const s=this.map[t];s!==void 0&&s.setValue(n,i,l)}setOptional(n,t,i){const l=t[i];l!==void 0&&this.setValue(n,i,l)}static upload(n,t,i,l){for(let s=0,d=t.length;s!==d;++s){const m=t[s],N=i[m.id];N.needsUpdate!==!1&&m.setValue(n,N.value,l)}}static seqWithValue(n,t){const i=[];for(let l=0,s=n.length;l!==s;++l){const d=n[l];d.id in t&&i.push(d)}return i}}function la(e,n,t){const i=e.createShader(n);return e.shaderSource(i,t),e.compileShader(i),i}const yf=37297;let Ff=0;function Of(e,n){const t=e.split(`
`),i=[],l=Math.max(n-6,0),s=Math.min(n+6,t.length);for(let d=l;d<s;d++){const m=d+1;i.push(`${m===n?">":" "} ${m}: ${t[d]}`)}return i.join(`
`)}const ca=new Be;function Bf(e){it._getMatrix(ca,it.workingColorSpace,e);const n=`mat3( ${ca.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(e)){case Oa:return[n,"LinearTransferOETF"];case Ze:return[n,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",e),[n,"LinearTransferOETF"]}}function fa(e,n,t){const i=e.getShaderParameter(n,e.COMPILE_STATUS),s=(e.getShaderInfoLog(n)||"").trim();if(i&&s==="")return"";const d=/ERROR: 0:(\d+)/.exec(s);if(d){const m=parseInt(d[1]);return t.toUpperCase()+`

`+s+`

`+Of(e.getShaderSource(n),m)}else return s}function Gf(e,n){const t=Bf(n);return[`vec4 ${e}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hf={[za]:"Linear",[ka]:"Reinhard",[Wa]:"Cineon",[Va]:"ACESFilmic",[Ha]:"AgX",[Ga]:"Neutral",[Ba]:"Custom"};function Vf(e,n){const t=Hf[n];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",n),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sn=new Ge;function Wf(){it.getLuminanceCoefficients(Sn);const e=Sn.x.toFixed(4),n=Sn.y.toFixed(4),t=Sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${n}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kf(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sn).join(`
`)}function zf(e){const n=[];for(const t in e){const i=e[t];i!==!1&&n.push("#define "+t+" "+i)}return n.join(`
`)}function Xf(e,n){const t={},i=e.getProgramParameter(n,e.ACTIVE_ATTRIBUTES);for(let l=0;l<i;l++){const s=e.getActiveAttrib(n,l),d=s.name;let m=1;s.type===e.FLOAT_MAT2&&(m=2),s.type===e.FLOAT_MAT3&&(m=3),s.type===e.FLOAT_MAT4&&(m=4),t[d]={type:s.type,location:e.getAttribLocation(n,d),locationSize:m}}return t}function sn(e){return e!==""}function da(e,n){const t=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,n.numSunLights).replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,n.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,n.numLightProbeGrids)}function ua(e,n){return e.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function $n(e){return e.replace(qf,Kf)}function Kf(e,n){const t=Ie[n];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+n+">");return $n(t)}const Yf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pa(e){return e.replace(Yf,$f)}function $f(e,n,t,i){let l="";for(let s=parseInt(n);s<parseInt(t);s++)l+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return l}function ha(e){let n=`precision ${e.precision} float;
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
#define LOW_PRECISION`),n}const Zf={[xn]:"SHADOWMAP_TYPE_PCF",[on]:"SHADOWMAP_TYPE_VSM"};function Qf(e){return Zf[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jf={[un]:"ENVMAP_MODE_REFRACTION"};function jf(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Jf[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ed={[Ao]:"ENVMAP_BLENDING_MULTIPLY",[To]:"ENVMAP_BLENDING_MIX",[Mo]:"ENVMAP_BLENDING_ADD"};function td(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ed[e.combine]||"ENVMAP_BLENDING_NONE"}function nd(e,n,t,i){const l=e.getContext(),s=t.defines;let d=t.vertexShader,m=t.fragmentShader;const N=Qf(t),A=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",B=jf(t),U=td(t),S=kf(t),_=zf(s),R=l.createProgram();let F,f,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(F=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sn).join(`
`),F.length>0&&(F+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(sn).join(`
`),f.length>0&&(f+=`
`)):(F=[ha(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+B:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sn).join(`
`),f=[ha(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+A:"",t.envMap?"#define "+B:"",t.envMap?"#define "+U:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+N:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yt?"#define TONE_MAPPING":"",t.toneMapping!==yt?Ie.tonemapping_pars_fragment:"",t.toneMapping!==yt?Vf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Gf("linearToOutputTexel",t.outputColorSpace),Wf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sn).join(`
`)),d=$n(d),d=da(d,t),d=ua(d,t),m=$n(m),m=da(m,t),m=ua(m,t),d=pa(d),m=pa(m),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,F=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+F,f=["#define varying in",t.glslVersion===Zi?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zi?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=c+F+d,L=c+f+m,E=la(l,l.VERTEX_SHADER,v),b=la(l,l.FRAGMENT_SHADER,L);l.attachShader(R,E),l.attachShader(R,b),t.index0AttributeName!==void 0?l.bindAttribLocation(R,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function x(D){if(e.debug.checkShaderErrors){const y=l.getProgramInfoLog(R)||"",q=l.getShaderInfoLog(E)||"",$=l.getShaderInfoLog(b)||"",T=y.trim(),Z=q.trim(),K=$.trim();let G=!0,ne=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(l,R,E,b);else{const k=fa(l,E,"vertex"),J=fa(l,b,"fragment");et("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+T+`
`+k+`
`+J)}else T!==""?qe("WebGLProgram: Program Info Log:",T):(Z===""||K==="")&&(ne=!1);ne&&(D.diagnostics={runnable:G,programLog:T,vertexShader:{log:Z,prefix:F},fragmentShader:{log:K,prefix:f}})}l.deleteShader(E),l.deleteShader(b),o=new An(l,R),p=Xf(l,R)}let o;this.getUniforms=function(){return o===void 0&&x(this),o};let p;this.getAttributes=function(){return p===void 0&&x(this),p};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=l.getProgramParameter(R,yf)),Y},this.destroy=function(){i.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ff++,this.cacheKey=n,this.usedTimes=1,this.program=R,this.vertexShader=E,this.fragmentShader=b,this}let id=0;class ad{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n,t,i){const l=this._getShaderCacheForMaterial(n);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(i)===!1&&(l.add(i),i.usedTimes++),this}remove(n){const t=this.materialCache.get(n);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(n),this}getVertexShaderStage(n){return this._getShaderStage(n.vertexShader)}getFragmentShaderStage(n){return this._getShaderStage(n.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const t=this.materialCache;let i=t.get(n);return i===void 0&&(i=new Set,t.set(n,i)),i}_getShaderStage(n){const t=this.shaderCache;let i=t.get(n);return i===void 0&&(i=new rd(n),t.set(n,i)),i}}class rd{constructor(n){this.id=id++,this.code=n,this.usedTimes=0}}function od(e){return e===Jt||e===Kn||e===Yn}function sd(e,n,t,i,l,s){const d=new So,m=new ad,N=new Set,A=[],B=new Map,U=i.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(o){return N.add(o),o===0?"uv":`uv${o}`}function R(o,p,Y,D,y,q){const $=D.fog,T=y.geometry,Z=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?D.environment:null,K=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,G=n.get(o.envMap||Z,K),ne=S[o.type];let k=i.precision;o.precision!==null&&(k=i.getMaxPrecision(o.precision),k!==o.precision&&qe("WebGLProgram.getParameters:",o.precision,"not supported, using",k,"instead."));const J=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,te=J!==void 0?J.length:0;let Te=0;T.morphAttributes.position!==void 0&&(Te=1),T.morphAttributes.normal!==void 0&&(Te=2),T.morphAttributes.color!==void 0&&(Te=3);let we,z,he,_e;if(ne){const de=Dt[ne];we=de.vertexShader,z=de.fragmentShader}else{we=o.vertexShader,z=o.fragmentShader;const de=m.getVertexShaderStage(o),Xe=m.getFragmentShaderStage(o);m.update(o,de,Xe),he=de.id,_e=Xe.id}const Me=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),ye=y.isInstancedMesh===!0,ut=y.isBatchedMesh===!0,Ce=!!o.map,Ke=!!o.matcap,ze=!!G,Ue=ze&&G.isPMREMTexture===!0,Re=!!o.aoMap,He=!!o.lightMap,at=!!o.bumpMap&&o.wireframe===!1,ke=!!o.normalMap,ht=!!o.displacementMap,Qe=!!o.emissiveMap,mt=!!o.metalnessMap,St=!!o.roughnessMap,Et=o.anisotropy>0,M=o.clearcoat>0,Rt=o.diffuseRoughness>0,Je=o.dispersion>0,je=o.retroreflectivity>0,fe=o.iridescence>0,ot=o.sheen>0,be=o.transmission>0,Pe=Et&&!!o.anisotropyMap,u=M&&!!o.clearcoatMap,a=M&&!!o.clearcoatNormalMap,P=M&&!!o.clearcoatRoughnessMap,Q=Rt&&!!o.diffuseRoughnessMap,X=fe&&!!o.iridescenceMap,ie=fe&&!!o.iridescenceThicknessMap,le=ot&&!!o.sheenColorMap,H=ot&&!!o.sheenRoughnessMap,V=!!o.specularMap,re=!!o.specularColorMap,h=!!o.specularIntensityMap,W=be&&!!o.transmissionMap,O=be&&!!o.thicknessMap,oe=!!o.gradientMap,ee=!!o.alphaMap,ae=o.alphaTest>0,xe=!!o.alphaHash,Ne=!!o.extensions;let j=yt;o.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(j=e.toneMapping);const Ae=Ue?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,De={shaderID:ne,shaderType:o.type,shaderName:o.name,vertexShader:we,fragmentShader:z,defines:o.defines,customVertexShaderID:he,customFragmentShaderID:_e,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:k,batching:ut,batchingColor:ut&&y._colorsTexture!==null,instancing:ye,instancingColor:ye&&y.instanceColor!==null,instancingMorph:ye&&y.morphTexture!==null,outputColorSpace:Me===null?e.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:Ce,matcap:Ke,envMap:ze,envMapMode:ze&&G.mapping,envMapPMREM:Ue,envMapMaxLod:Ue?Ae.length-1:null,envMapSize:Ue?Ae[0].width:null,aoMap:Re,lightMap:He,bumpMap:at,normalMap:ke,displacementMap:ht,emissiveMap:Qe,normalMapObjectSpace:ke&&o.normalMapType===lo,normalMapTangentSpace:ke&&o.normalMapType===vi,packedNormalMap:ke&&o.normalMapType===vi&&od(o.normalMap.format),metalnessMap:mt,roughnessMap:St,anisotropy:Et,anisotropyMap:Pe,clearcoat:M,clearcoatMap:u,clearcoatNormalMap:a,clearcoatRoughnessMap:P,diffuseRoughness:Rt,diffuseRoughnessMap:Q,dispersion:Je,retroreflection:je,iridescence:fe,iridescenceMap:X,iridescenceThicknessMap:ie,sheen:ot,sheenColorMap:le,sheenRoughnessMap:H,specularMap:V,specularColorMap:re,specularIntensityMap:h,transmission:be,transmissionMap:W,thicknessMap:O,gradientMap:oe,opaque:o.transparent===!1&&o.blending===Tn&&o.alphaToCoverage===!1,alphaMap:ee,alphaTest:ae,alphaHash:xe,combine:o.combine,mapUv:Ce&&_(o.map.channel),aoMapUv:Re&&_(o.aoMap.channel),lightMapUv:He&&_(o.lightMap.channel),bumpMapUv:at&&_(o.bumpMap.channel),normalMapUv:ke&&_(o.normalMap.channel),displacementMapUv:ht&&_(o.displacementMap.channel),emissiveMapUv:Qe&&_(o.emissiveMap.channel),metalnessMapUv:mt&&_(o.metalnessMap.channel),roughnessMapUv:St&&_(o.roughnessMap.channel),anisotropyMapUv:Pe&&_(o.anisotropyMap.channel),clearcoatMapUv:u&&_(o.clearcoatMap.channel),clearcoatNormalMapUv:a&&_(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&_(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&_(o.diffuseRoughnessMap.channel),iridescenceMapUv:X&&_(o.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(o.iridescenceThicknessMap.channel),sheenColorMapUv:le&&_(o.sheenColorMap.channel),sheenRoughnessMapUv:H&&_(o.sheenRoughnessMap.channel),specularMapUv:V&&_(o.specularMap.channel),specularColorMapUv:re&&_(o.specularColorMap.channel),specularIntensityMapUv:h&&_(o.specularIntensityMap.channel),transmissionMapUv:W&&_(o.transmissionMap.channel),thicknessMapUv:O&&_(o.thicknessMap.channel),alphaMapUv:ee&&_(o.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(ke||Et),vertexNormals:!!T.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(Ce||ee),fog:!!$,useFog:o.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||T.attributes.normal===void 0&&ke===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:U,reversedDepthBuffer:me,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Te,numSunLights:p.sun.length,numDirLights:p.directional.length,numPointLights:p.point.length,numSpotLights:p.spot.length,numSpotLightMaps:p.spotLightMap.length,numRectAreaLights:p.rectArea.length,numHemiLights:p.hemi.length,numSunLightShadows:p.sunShadowMap.length,numDirLightShadows:p.directionalShadowMap.length,numPointLightShadows:p.pointShadowMap.length,numSpotLightShadows:p.spotShadowMap.length,numSpotLightShadowsWithMaps:p.numSpotLightShadowsWithMaps,numLightProbes:p.numLightProbes,numLightProbeGrids:q.filter(de=>de.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:o.dithering,shadowMapEnabled:e.shadowMap.enabled&&Y.length>0,shadowMapType:e.shadowMap.type,toneMapping:j,decodeVideoTexture:Ce&&o.map.isVideoTexture===!0&&it.getTransfer(o.map.colorSpace)===Ze,decodeVideoTextureEmissive:Qe&&o.emissiveMap.isVideoTexture===!0&&it.getTransfer(o.emissiveMap.colorSpace)===Ze,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===It,flipSided:o.side===At,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:Ne&&o.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&o.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return De.vertexUv1s=N.has(1),De.vertexUv2s=N.has(2),De.vertexUv3s=N.has(3),N.clear(),De}function F(o){const p=[];if(o.shaderID?p.push(o.shaderID):(p.push(o.customVertexShaderID),p.push(o.customFragmentShaderID)),o.defines!==void 0)for(const Y in o.defines)p.push(Y),p.push(o.defines[Y]);return o.isRawShaderMaterial===!1&&(f(p,o),c(p,o),p.push(e.outputColorSpace)),p.push(o.customProgramCacheKey),p.join()}function f(o,p){o.push(p.precision),o.push(p.outputColorSpace),o.push(p.envMapMode),o.push(p.envMapPMREM),o.push(p.envMapMaxLod),o.push(p.envMapSize),o.push(p.mapUv),o.push(p.alphaMapUv),o.push(p.lightMapUv),o.push(p.aoMapUv),o.push(p.bumpMapUv),o.push(p.normalMapUv),o.push(p.displacementMapUv),o.push(p.emissiveMapUv),o.push(p.metalnessMapUv),o.push(p.roughnessMapUv),o.push(p.anisotropyMapUv),o.push(p.clearcoatMapUv),o.push(p.clearcoatNormalMapUv),o.push(p.clearcoatRoughnessMapUv),o.push(p.diffuseRoughnessMapUv),o.push(p.iridescenceMapUv),o.push(p.iridescenceThicknessMapUv),o.push(p.sheenColorMapUv),o.push(p.sheenRoughnessMapUv),o.push(p.specularMapUv),o.push(p.specularColorMapUv),o.push(p.specularIntensityMapUv),o.push(p.transmissionMapUv),o.push(p.thicknessMapUv),o.push(p.combine),o.push(p.fogExp2),o.push(p.sizeAttenuation),o.push(p.morphTargetsCount),o.push(p.numSunLights),o.push(p.numDirLights),o.push(p.numPointLights),o.push(p.numSpotLights),o.push(p.numSpotLightMaps),o.push(p.numHemiLights),o.push(p.numRectAreaLights),o.push(p.numSunLightShadows),o.push(p.numDirLightShadows),o.push(p.numPointLightShadows),o.push(p.numSpotLightShadows),o.push(p.numSpotLightShadowsWithMaps),o.push(p.numLightProbes),o.push(p.numLightProbeGrids),o.push(p.shadowMapType),o.push(p.toneMapping),o.push(p.numClippingPlanes),o.push(p.numClipIntersection),o.push(p.depthPacking)}function c(o,p){d.disableAll(),p.instancing&&d.enable(0),p.instancingColor&&d.enable(1),p.instancingMorph&&d.enable(2),p.matcap&&d.enable(3),p.envMap&&d.enable(4),p.normalMapObjectSpace&&d.enable(5),p.normalMapTangentSpace&&d.enable(6),p.clearcoat&&d.enable(7),p.iridescence&&d.enable(8),p.alphaTest&&d.enable(9),p.vertexColors&&d.enable(10),p.vertexAlphas&&d.enable(11),p.vertexUv1s&&d.enable(12),p.vertexUv2s&&d.enable(13),p.vertexUv3s&&d.enable(14),p.vertexTangents&&d.enable(15),p.anisotropy&&d.enable(16),p.alphaHash&&d.enable(17),p.batching&&d.enable(18),p.dispersion&&d.enable(19),p.retroreflection&&d.enable(24),p.diffuseRoughness&&d.enable(25),p.batchingColor&&d.enable(20),p.gradientMap&&d.enable(21),p.packedNormalMap&&d.enable(22),p.vertexNormals&&d.enable(23),o.push(d.mask),d.disableAll(),p.fog&&d.enable(0),p.useFog&&d.enable(1),p.flatShading&&d.enable(2),p.logarithmicDepthBuffer&&d.enable(3),p.reversedDepthBuffer&&d.enable(4),p.skinning&&d.enable(5),p.morphTargets&&d.enable(6),p.morphNormals&&d.enable(7),p.morphColors&&d.enable(8),p.premultipliedAlpha&&d.enable(9),p.shadowMapEnabled&&d.enable(10),p.doubleSided&&d.enable(11),p.flipSided&&d.enable(12),p.useDepthPacking&&d.enable(13),p.dithering&&d.enable(14),p.transmission&&d.enable(15),p.sheen&&d.enable(16),p.opaque&&d.enable(17),p.pointsUvs&&d.enable(18),p.decodeVideoTexture&&d.enable(19),p.decodeVideoTextureEmissive&&d.enable(20),p.alphaToCoverage&&d.enable(21),p.numLightProbeGrids>0&&d.enable(22),p.hasPositionAttribute&&d.enable(23),o.push(d.mask)}function v(o){const p=S[o.type];let Y;if(p){const D=Dt[p];Y=so.clone(D.uniforms)}else Y=o.uniforms;return Y}function L(o,p){let Y=B.get(p);return Y!==void 0?++Y.usedTimes:(Y=new nd(e,p,o,l),A.push(Y),B.set(p,Y)),Y}function E(o){if(--o.usedTimes===0){const p=A.indexOf(o);A[p]=A[A.length-1],A.pop(),B.delete(o.cacheKey),o.destroy()}}function b(o){m.remove(o)}function x(){m.dispose()}return{getParameters:R,getProgramCacheKey:F,getUniforms:v,acquireProgram:L,releaseProgram:E,releaseShaderCache:b,programs:A,dispose:x}}function ld(){let e=new WeakMap;function n(d){return e.has(d)}function t(d){let m=e.get(d);return m===void 0&&(m={},e.set(d,m)),m}function i(d){e.delete(d)}function l(d,m,N){e.get(d)[m]=N}function s(){e=new WeakMap}return{has:n,get:t,remove:i,update:l,dispose:s}}function cd(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.material.id!==n.material.id?e.material.id-n.material.id:e.materialVariant!==n.materialVariant?e.materialVariant-n.materialVariant:e.z!==n.z?e.z-n.z:e.id-n.id}function ma(e,n){return e.groupOrder!==n.groupOrder?e.groupOrder-n.groupOrder:e.renderOrder!==n.renderOrder?e.renderOrder-n.renderOrder:e.z!==n.z?n.z-e.z:e.id-n.id}function _a(){const e=[];let n=0;const t=[],i=[],l=[];function s(){n=0,t.length=0,i.length=0,l.length=0}function d(S){let _=0;return S.isInstancedMesh&&(_+=2),S.isSkinnedMesh&&(_+=1),_}function m(S,_,R,F,f,c){let v=e[n];return v===void 0?(v={id:S.id,object:S,geometry:_,material:R,materialVariant:d(S),groupOrder:F,renderOrder:S.renderOrder,z:f,group:c},e[n]=v):(v.id=S.id,v.object=S,v.geometry=_,v.material=R,v.materialVariant=d(S),v.groupOrder=F,v.renderOrder=S.renderOrder,v.z=f,v.group=c),n++,v}function N(S,_,R,F,f,c,v){v.reversedDepth===!0&&(f=-f);const L=m(S,_,R,F,f,c);R.transmission>0?i.push(L):R.transparent===!0?l.push(L):t.push(L)}function A(S,_,R,F,f,c){const v=m(S,_,R,F,f,c);R.transmission>0?i.unshift(v):R.transparent===!0?l.unshift(v):t.unshift(v)}function B(S,_){t.length>1&&t.sort(S||cd),i.length>1&&i.sort(_||ma),l.length>1&&l.sort(_||ma)}function U(){for(let S=n,_=e.length;S<_;S++){const R=e[S];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:t,transmissive:i,transparent:l,init:s,push:N,unshift:A,finish:U,sort:B}}function fd(){let e=new WeakMap;function n(i,l){const s=e.get(i);let d;return s===void 0?(d=new _a,e.set(i,[d])):l>=s.length?(d=new _a,s.push(d)):d=s[l],d}function t(){e=new WeakMap}return{get:n,dispose:t}}function dd(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={direction:new Ge,color:new tt};break;case"SpotLight":t={position:new Ge,direction:new Ge,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Ge,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Ge,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Ge,halfWidth:new Ge,halfHeight:new Ge};break}return e[n.id]=t,t}}}function ud(){const e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let t;switch(n.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[n.id]=t,t}}}let pd=0;function hd(e,n){return(n.castShadow?2:0)-(e.castShadow?2:0)+(n.map?1:0)-(e.map?1:0)}function md(e){const n=new dd,t=ud(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let A=0;A<9;A++)i.probe.push(new Ge);const l=new Ge,s=new Qt,d=new Qt;function m(A){let B=0,U=0,S=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let _=0,R=0,F=0,f=0,c=0,v=0,L=0,E=0,b=0,x=0,o=0,p=0,Y=0,D=0;A.sort(hd);for(let q=0,$=A.length;q<$;q++){const T=A[q],Z=T.color,K=T.intensity,G=T.distance;let ne=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Jt?ne=T.shadow.map.texture:ne=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)B+=Z.r*K,U+=Z.g*K,S+=Z.b*K;else if(T.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(T.sh.coefficients[k],K);D++}else if(T.isSunLight){const k=n.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,te=t.get(T);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[R]=te,i.sunShadowMap[R]=ne;const Te=J.getViewportCount();for(let we=0;we<Te;we++)i.sunShadowMatrix[F+we]=J.getMatrix(we),i.sunShadowCascade[F+we]=J._cascadeData[we];F+=Te,R++}i.sun[_]=k,_++}else if(T.isDirectionalLight){const k=n.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const J=T.shadow,te=t.get(T);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=ne,i.directionalShadowMatrix[f]=T.shadow.matrix,b++}i.directional[f]=k,f++}else if(T.isSpotLight){const k=n.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(Z).multiplyScalar(K),k.distance=G,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,i.spot[v]=k;const J=T.shadow;if(T.map&&(i.spotLightMap[p]=T.map,p++,J.updateMatrices(T),T.castShadow&&Y++),i.spotLightMatrix[v]=J.matrix,T.castShadow){const te=t.get(T);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,i.spotShadow[v]=te,i.spotShadowMap[v]=ne,o++}v++}else if(T.isRectAreaLight){const k=n.get(T);k.color.copy(Z).multiplyScalar(K),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),i.rectArea[L]=k,L++}else if(T.isPointLight){const k=n.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){const J=T.shadow,te=t.get(T);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,i.pointShadow[c]=te,i.pointShadowMap[c]=ne,i.pointShadowMatrix[c]=T.shadow.matrix,x++}i.point[c]=k,c++}else if(T.isHemisphereLight){const k=n.get(T);k.skyColor.copy(T.color).multiplyScalar(K),k.groundColor.copy(T.groundColor).multiplyScalar(K),i.hemi[E]=k,E++}}L>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=B,i.ambient[1]=U,i.ambient[2]=S;const y=i.hash;(y.sunLength!==_||y.directionalLength!==f||y.pointLength!==c||y.spotLength!==v||y.rectAreaLength!==L||y.hemiLength!==E||y.numSunShadows!==R||y.numDirectionalShadows!==b||y.numPointShadows!==x||y.numSpotShadows!==o||y.numSpotMaps!==p||y.numLightProbes!==D)&&(i.sun.length=_,i.directional.length=f,i.spot.length=v,i.rectArea.length=L,i.point.length=c,i.hemi.length=E,i.sunShadow.length=R,i.sunShadowMap.length=R,i.sunShadowMatrix.length=F,i.sunShadowCascade.length=F,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=o,i.spotShadowMap.length=o,i.spotLightMatrix.length=o+p-Y,i.spotLightMap.length=p,i.numSpotLightShadowsWithMaps=Y,i.numLightProbes=D,y.sunLength=_,y.directionalLength=f,y.pointLength=c,y.spotLength=v,y.rectAreaLength=L,y.hemiLength=E,y.numSunShadows=R,y.numDirectionalShadows=b,y.numPointShadows=x,y.numSpotShadows=o,y.numSpotMaps=p,y.numLightProbes=D,i.version=pd++)}function N(A,B){let U=0,S=0,_=0,R=0,F=0,f=0;const c=B.matrixWorldInverse;for(let v=0,L=A.length;v<L;v++){const E=A[v];if(E.isSunLight){const b=i.sun[U];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(c),U++}else if(E.isDirectionalLight){const b=i.directional[S];b.direction.setFromMatrixPosition(E.matrixWorld),l.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(c),S++}else if(E.isSpotLight){const b=i.spot[R];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(c),b.direction.setFromMatrixPosition(E.matrixWorld),l.setFromMatrixPosition(E.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(c),R++}else if(E.isRectAreaLight){const b=i.rectArea[F];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(c),d.identity(),s.copy(E.matrixWorld),s.premultiply(c),d.extractRotation(s),b.halfWidth.set(E.width*.5,0,0),b.halfHeight.set(0,E.height*.5,0),b.halfWidth.applyMatrix4(d),b.halfHeight.applyMatrix4(d),F++}else if(E.isPointLight){const b=i.point[_];b.position.setFromMatrixPosition(E.matrixWorld),b.position.applyMatrix4(c),_++}else if(E.isHemisphereLight){const b=i.hemi[f];b.direction.setFromMatrixPosition(E.matrixWorld),b.direction.transformDirection(c),f++}}}return{setup:m,setupView:N,state:i}}function ga(e){const n=new md(e),t=[],i=[],l=[];function s(U){B.camera=U,t.length=0,i.length=0,l.length=0}function d(U){U.isLightProbeGrid?l.push(U):t.push(U)}function m(U){i.push(U)}function N(){n.setup(t),l.sort((U,S)=>U.priority-S.priority||U.id-S.id)}function A(U){n.setupView(t,U)}const B={lightsArray:t,shadowsArray:i,lightProbeGridArray:l,camera:null,lights:n,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:B,setupLights:N,setupLightsView:A,pushLight:d,pushShadow:m}}function _d(e){let n=new WeakMap;function t(l,s=0){const d=n.get(l);let m;return d===void 0?(m=new ga(e),n.set(l,[m])):s>=d.length?(m=new ga(e),d.push(m)):m=d[s],m}function i(){n=new WeakMap}return{get:t,dispose:i}}const gd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vd=`uniform sampler2D shadow_pass;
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
}`,Sd=[new Ge(1,0,0),new Ge(-1,0,0),new Ge(0,1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1)],Ed=[new Ge(0,-1,0),new Ge(0,-1,0),new Ge(0,0,1),new Ge(0,0,-1),new Ge(0,-1,0),new Ge(0,-1,0)],va=new Qt,an=new Ge,kn=new Ge;function xd(e,n,t){let i=new Ma;const l=new dt,s=new dt,d=new Mt,m=new Hr,N=new Vr,A={},B=t.maxTextureSize,U={[ln]:At,[At]:ln,[It]:It},S=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:gd,fragmentShader:vd}),_=S.clone();_.defines.HORIZONTAL_PASS=1;const R=new Zn;R.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const F=new bt(R,S),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xn;let c=this.type;this.render=function(x,o,p){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||x.length===0)return;this.type===Wr&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xn);const Y=e.getRenderTarget(),D=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),q=e.state;q.setBlending(Zt),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const $=c!==this.type;$&&o.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(Z=>Z.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,Z=x.length;T<Z;T++){const K=x[T],G=K.shadow;if(G===void 0){qe("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const ne=G.getFrameExtents();l.multiply(ne),s.copy(G.mapSize),(l.x>B||l.y>B)&&(l.x>B&&(s.x=Math.floor(B/ne.x),l.x=s.x*ne.x,G.mapSize.x=s.x),l.y>B&&(s.y=Math.floor(B/ne.y),l.y=s.y*ne.y,G.mapSize.y=s.y));const k=e.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||$===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===on){if(K.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Lt(l.x,l.y,{format:Jt,type:Ut,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new cn(l.x,l.y,Bt),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=fn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt}else K.isPointLight?(G.map=new jn(l.x),G.map.depthTexture=new ba(l.x,Kt)):(G.map=new Lt(l.x,l.y),G.map.depthTexture=new cn(l.x,l.y,Kt)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=fn,this.type===xn?(G.map.depthTexture.compareFunction=k?Ta:Aa,G.map.depthTexture.minFilter=Tt,G.map.depthTexture.magFilter=Tt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zt,G.map.depthTexture.magFilter=zt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==l.x||G.map.height!==l.y)&&G.map.setSize(l.x,l.y);const J=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();K.isPointLight!==!0&&G.updateMatrices(K,p);const te=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:p.layers;for(let Te=0;Te<J;Te++){const we=G.getCamera(Te);if(K.isPointLight){const z=G.camera,he=G.matrix,_e=K.distance||z.far;_e!==z.far&&(z.far=_e,z.updateProjectionMatrix()),an.setFromMatrixPosition(K.matrixWorld),z.position.copy(an),kn.copy(z.position),kn.add(Sd[Te]),z.up.copy(Ed[Te]),z.lookAt(kn),z.updateMatrixWorld(),he.makeTranslation(-an.x,-an.y,-an.z),va.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(va,z.coordinateSystem,z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)e.setRenderTarget(G.map,Te),e.clear();else{Te===0&&(e.setRenderTarget(G.map),e.clear());const z=G.getViewport(Te);d.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),q.viewport(d)}i=G.getFrustum(Te),E(o,p,we,K,te,this.type)}G.isPointLightShadow!==!0&&this.type===on&&v(G,p),G.needsUpdate=!1}c=this.type,f.needsUpdate=!1,e.setRenderTarget(Y,D,y)};function v(x,o){const p=n.update(F);S.defines.VSM_SAMPLES!==x.blurSamples&&(S.defines.VSM_SAMPLES=x.blurSamples,_.defines.VSM_SAMPLES=x.blurSamples,S.needsUpdate=!0,_.needsUpdate=!0),x.mapPass===null?x.mapPass=new Lt(l.x,l.y,{format:Jt,type:Ut}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),S.uniforms.shadow_pass.value=x.map.depthTexture,S.uniforms.resolution.value.set(x.map.width,x.map.height),S.uniforms.radius.value=x.radius,e.setRenderTarget(x.mapPass),e.clear(),e.renderBufferDirect(o,null,p,S,F,null),_.uniforms.shadow_pass.value=x.mapPass.texture,_.uniforms.resolution.value.set(x.map.width,x.map.height),_.uniforms.radius.value=x.radius,e.setRenderTarget(x.map),e.clear(),e.renderBufferDirect(o,null,p,_,F,null)}function L(x,o,p,Y){let D=null;const y=p.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(y!==void 0)D=y;else if(D=p.isPointLight===!0?N:m,e.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){const q=D.uuid,$=o.uuid;let T=A[q];T===void 0&&(T={},A[q]=T);let Z=T[$];Z===void 0&&(Z=D.clone(),T[$]=Z,o.addEventListener("dispose",b)),D=Z}if(D.visible=o.visible,D.wireframe=o.wireframe,Y===on?D.side=o.shadowSide!==null?o.shadowSide:o.side:D.side=o.shadowSide!==null?o.shadowSide:U[o.side],D.alphaMap=o.alphaMap,D.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,D.map=o.map,D.clipShadows=o.clipShadows,D.clippingPlanes=o.clippingPlanes,D.clipIntersection=o.clipIntersection,D.displacementMap=o.displacementMap,D.displacementScale=o.displacementScale,D.displacementBias=o.displacementBias,D.wireframeLinewidth=o.wireframeLinewidth,D.linewidth=o.linewidth,p.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const q=e.properties.get(D);q.light=p}return D}function E(x,o,p,Y,D,y){if(x.visible===!1)return;if(x.layers.test(D)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&y===on)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(p.matrixWorldInverse,x.matrixWorld);const T=n.update(x),Z=x.material;if(Array.isArray(Z)){const K=T.groups;for(let G=0,ne=K.length;G<ne;G++){const k=K[G],J=Z[k.materialIndex];if(J&&J.visible){const te=L(x,J,Y,y);x.onBeforeShadow(e,x,o,p,T,te,k),e.renderBufferDirect(p,null,T,te,x,k),x.onAfterShadow(e,x,o,p,T,te,k)}}}else if(Z.visible){const K=L(x,Z,Y,y);x.onBeforeShadow(e,x,o,p,T,K,null),e.renderBufferDirect(p,null,T,K,x,null),x.onAfterShadow(e,x,o,p,T,K,null)}}const $=x.children;for(let T=0,Z=$.length;T<Z;T++)E($[T],o,p,Y,D,y)}function b(x){x.target.removeEventListener("dispose",b);for(const p in A){const Y=A[p],D=x.target.uuid;D in Y&&(Y[D].dispose(),delete Y[D])}}}function Md(e,n){function t(){let h=!1;const W=new Mt;let O=null;const oe=new Mt(0,0,0,0);return{setMask:function(ee){O!==ee&&!h&&(e.colorMask(ee,ee,ee,ee),O=ee)},setLocked:function(ee){h=ee},setClear:function(ee,ae,xe,Ne,j){j===!0&&(ee*=Ne,ae*=Ne,xe*=Ne),W.set(ee,ae,xe,Ne),oe.equals(W)===!1&&(e.clearColor(ee,ae,xe,Ne),oe.copy(W))},reset:function(){h=!1,O=null,oe.set(-1,0,0,0)}}}function i(){let h=!1,W=!1,O=null,oe=null,ee=null;return{setReversed:function(ae){if(W!==ae){const xe=n.get("EXT_clip_control");ae?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),W=ae;const Ne=ee;ee=null,this.setClear(Ne)}},getReversed:function(){return W},setTest:function(ae){ae?me(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(ae){O!==ae&&!h&&(e.depthMask(ae),O=ae)},setFunc:function(ae){if(W&&(ae=Co[ae]),oe!==ae){switch(ae){case io:e.depthFunc(e.NEVER);break;case no:e.depthFunc(e.ALWAYS);break;case to:e.depthFunc(e.LESS);break;case pi:e.depthFunc(e.LEQUAL);break;case eo:e.depthFunc(e.EQUAL);break;case jr:e.depthFunc(e.GEQUAL);break;case Jr:e.depthFunc(e.GREATER);break;case Qr:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=ae}},setLocked:function(ae){h=ae},setClear:function(ae){ee!==ae&&(ee=ae,W&&(ae=1-ae),e.clearDepth(ae))},reset:function(){h=!1,O=null,oe=null,ee=null,W=!1}}}function l(){let h=!1,W=null,O=null,oe=null,ee=null,ae=null,xe=null,Ne=null,j=null;return{setTest:function(Ae){h||(Ae?me(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(Ae){W!==Ae&&!h&&(e.stencilMask(Ae),W=Ae)},setFunc:function(Ae,De,de){(O!==Ae||oe!==De||ee!==de)&&(e.stencilFunc(Ae,De,de),O=Ae,oe=De,ee=de)},setOp:function(Ae,De,de){(ae!==Ae||xe!==De||Ne!==de)&&(e.stencilOp(Ae,De,de),ae=Ae,xe=De,Ne=de)},setLocked:function(Ae){h=Ae},setClear:function(Ae){j!==Ae&&(e.clearStencil(Ae),j=Ae)},reset:function(){h=!1,W=null,O=null,oe=null,ee=null,ae=null,xe=null,Ne=null,j=null}}}const s=new t,d=new i,m=new l;let N={};const A=new WeakMap;let B={},U={},S={},_=new WeakMap,R=[],F=null,f=!1,c=null,v=null,L=null,E=null,b=null,x=null,o=null,p=new tt(0,0,0),Y=0,D=!1,y=null,q=null,$=null,T=null,Z=null;const K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ne=0;const k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=ne>=1):k.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=ne>=2);let J=null,te={};const Te=e.getParameter(e.SCISSOR_BOX),we=e.getParameter(e.VIEWPORT),z=new Mt().fromArray(Te),he=new Mt().fromArray(we);function _e(h,W,O,oe){const ee=new Uint8Array(4),ae=e.createTexture();e.bindTexture(h,ae),e.texParameteri(h,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(h,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let xe=0;xe<O;xe++)h===e.TEXTURE_3D||h===e.TEXTURE_2D_ARRAY?e.texImage3D(W,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ee):e.texImage2D(W+xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ee);return ae}const Me={};Me[e.TEXTURE_2D]=_e(e.TEXTURE_2D,e.TEXTURE_2D,1),Me[e.TEXTURE_CUBE_MAP]=_e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[e.TEXTURE_2D_ARRAY]=_e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Me[e.TEXTURE_3D]=_e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),d.setClear(1),m.setClear(0),me(e.DEPTH_TEST),d.setFunc(pi),at(!1),ke(mi),me(e.CULL_FACE),Re(Zt);function me(h){B[h]!==!0&&(e.enable(h),B[h]=!0)}function ye(h){B[h]!==!1&&(e.disable(h),B[h]=!1)}function ut(h,W){return S[h]!==W?(e.bindFramebuffer(h,W),S[h]=W,h===e.DRAW_FRAMEBUFFER&&(S[e.FRAMEBUFFER]=W),h===e.FRAMEBUFFER&&(S[e.DRAW_FRAMEBUFFER]=W),!0):!1}function Ce(h,W){let O=R,oe=!1;if(h){O=_.get(W),O===void 0&&(O=[],_.set(W,O));const ee=h.textures;if(O.length!==ee.length||O[0]!==e.COLOR_ATTACHMENT0){for(let ae=0,xe=ee.length;ae<xe;ae++)O[ae]=e.COLOR_ATTACHMENT0+ae;O.length=ee.length,oe=!0}}else O[0]!==e.BACK&&(O[0]=e.BACK,oe=!0);oe&&e.drawBuffers(O)}function Ke(h){return F!==h?(e.useProgram(h),F=h,!0):!1}const ze={[nn]:e.FUNC_ADD,[_r]:e.FUNC_SUBTRACT,[mr]:e.FUNC_REVERSE_SUBTRACT};ze[Po]=e.MIN,ze[Lo]=e.MAX;const Ue={[Dr]:e.ZERO,[wr]:e.ONE,[Lr]:e.SRC_COLOR,[Pr]:e.SRC_ALPHA,[Cr]:e.SRC_ALPHA_SATURATE,[br]:e.DST_COLOR,[Rr]:e.DST_ALPHA,[Ar]:e.ONE_MINUS_SRC_COLOR,[Tr]:e.ONE_MINUS_SRC_ALPHA,[Mr]:e.ONE_MINUS_DST_COLOR,[xr]:e.ONE_MINUS_DST_ALPHA,[Er]:e.CONSTANT_COLOR,[Sr]:e.ONE_MINUS_CONSTANT_COLOR,[vr]:e.CONSTANT_ALPHA,[gr]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(h,W,O,oe,ee,ae,xe,Ne,j,Ae){if(h===Zt){f===!0&&(ye(e.BLEND),f=!1);return}if(f===!1&&(me(e.BLEND),f=!0),h!==oo){if(h!==c||Ae!==D){if((v!==nn||b!==nn)&&(e.blendEquation(e.FUNC_ADD),v=nn,b=nn),Ae)switch(h){case Tn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFunc(e.ONE,e.ONE);break;case gi:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case _i:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:et("WebGLState: Invalid blending: ",h);break}else switch(h){case Tn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case gi:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _i:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",h);break}L=null,E=null,x=null,o=null,p.set(0,0,0),Y=0,c=h,D=Ae}return}ee=ee||W,ae=ae||O,xe=xe||oe,(W!==v||ee!==b)&&(e.blendEquationSeparate(ze[W],ze[ee]),v=W,b=ee),(O!==L||oe!==E||ae!==x||xe!==o)&&(e.blendFuncSeparate(Ue[O],Ue[oe],Ue[ae],Ue[xe]),L=O,E=oe,x=ae,o=xe),(Ne.equals(p)===!1||j!==Y)&&(e.blendColor(Ne.r,Ne.g,Ne.b,j),p.copy(Ne),Y=j),c=h,D=!1}function He(h,W){h.side===It?ye(e.CULL_FACE):me(e.CULL_FACE);let O=h.side===At;W&&(O=!O),at(O),h.blending===Tn&&h.transparent===!1?Re(Zt):Re(h.blending,h.blendEquation,h.blendSrc,h.blendDst,h.blendEquationAlpha,h.blendSrcAlpha,h.blendDstAlpha,h.blendColor,h.blendAlpha,h.premultipliedAlpha),d.setFunc(h.depthFunc),d.setTest(h.depthTest),d.setMask(h.depthWrite),s.setMask(h.colorWrite);const oe=h.stencilWrite;m.setTest(oe),oe&&(m.setMask(h.stencilWriteMask),m.setFunc(h.stencilFunc,h.stencilRef,h.stencilFuncMask),m.setOp(h.stencilFail,h.stencilZFail,h.stencilZPass)),Qe(h.polygonOffset,h.polygonOffsetFactor,h.polygonOffsetUnits),h.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function at(h){y!==h&&(h?e.frontFace(e.CW):e.frontFace(e.CCW),y=h)}function ke(h){h!==ao?(me(e.CULL_FACE),h!==q&&(h===mi?e.cullFace(e.BACK):h===ro?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),q=h}function ht(h){h!==$&&(G&&e.lineWidth(h),$=h)}function Qe(h,W,O){h?(me(e.POLYGON_OFFSET_FILL),(T!==W||Z!==O)&&(T=W,Z=O,d.getReversed()&&(W=-W,O=-O),e.polygonOffset(W,O))):ye(e.POLYGON_OFFSET_FILL)}function mt(h){h?me(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function St(h){h===void 0&&(h=e.TEXTURE0+K-1),J!==h&&(e.activeTexture(h),J=h)}function Et(h,W,O){O===void 0&&(J===null?O=e.TEXTURE0+K-1:O=J);let oe=te[O];oe===void 0&&(oe={type:void 0,texture:void 0},te[O]=oe),(oe.type!==h||oe.texture!==W)&&(J!==O&&(e.activeTexture(O),J=O),e.bindTexture(h,W||Me[h]),oe.type=h,oe.texture=W)}function M(){const h=te[J];h!==void 0&&h.type!==void 0&&(e.bindTexture(h.type,null),h.type=void 0,h.texture=void 0)}function Rt(){try{e.compressedTexImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function Je(){try{e.compressedTexImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function je(){try{e.texSubImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function fe(){try{e.texSubImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function ot(){try{e.compressedTexSubImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function Pe(){try{e.texStorage2D(...arguments)}catch(h){et("WebGLState:",h)}}function u(){try{e.texStorage3D(...arguments)}catch(h){et("WebGLState:",h)}}function a(){try{e.texImage2D(...arguments)}catch(h){et("WebGLState:",h)}}function P(){try{e.texImage3D(...arguments)}catch(h){et("WebGLState:",h)}}function Q(h){return U[h]!==void 0?U[h]:e.getParameter(h)}function X(h,W){U[h]!==W&&(e.pixelStorei(h,W),U[h]=W)}function ie(h){z.equals(h)===!1&&(e.scissor(h.x,h.y,h.z,h.w),z.copy(h))}function le(h){he.equals(h)===!1&&(e.viewport(h.x,h.y,h.z,h.w),he.copy(h))}function H(h,W){let O=A.get(W);O===void 0&&(O=new WeakMap,A.set(W,O));let oe=O.get(h);oe===void 0&&(oe=e.getUniformBlockIndex(W,h.name),e.uniformBlockBinding(W,oe,oe),O.set(h,oe))}function V(h,W,O){const ee=A.get(W).get(h);N[ee]!==O&&(e.bindBufferBase(e.UNIFORM_BUFFER,ee,O),N[ee]=O)}function re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),d.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),B={},U={},J=null,te={},S={},N={},_=new WeakMap,R=[],F=null,f=!1,c=null,v=null,L=null,E=null,b=null,x=null,o=null,p=new tt(0,0,0),Y=0,D=!1,y=null,q=null,$=null,T=null,Z=null,z.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),s.reset(),d.reset(),m.reset()}return{buffers:{color:s,depth:d,stencil:m},enable:me,disable:ye,bindFramebuffer:ut,drawBuffers:Ce,useProgram:Ke,setBlending:Re,setMaterial:He,setFlipSided:at,setCullFace:ke,setLineWidth:ht,setPolygonOffset:Qe,setScissorTest:mt,activeTexture:St,bindTexture:Et,unbindTexture:M,compressedTexImage2D:Rt,compressedTexImage3D:Je,texImage2D:a,texImage3D:P,pixelStorei:X,getParameter:Q,updateUBOMapping:H,uniformBlockBinding:V,texStorage2D:Pe,texStorage3D:u,texSubImage2D:je,texSubImage3D:fe,compressedTexSubImage2D:ot,compressedTexSubImage3D:be,scissor:ie,viewport:le,reset:re}}function Td(e,n,t,i,l,s,d){const m=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,N=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),A=new dt,B=new WeakMap,U=new Set;let S;const _=new WeakMap,R=new Set,F=new FinalizationRegistry(u=>R.delete(u));let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(u,a){return f?new OffscreenCanvas(u,a):xo("canvas")}function v(u,a,P){let Q=1;const X=Pe(u);if((X.width>P||X.height>P)&&(Q=P/Math.max(X.width,X.height)),Q<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){const ie=Math.floor(Q*X.width),le=Math.floor(Q*X.height);S===void 0&&(S=c(ie,le));const H=a?c(ie,le):S;return H.width=ie,H.height=le,H.getContext("2d").drawImage(u,0,0,ie,le),qe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ie+"x"+le+")."),H}else return"data"in u&&qe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),u;return u}function L(u){return u.generateMipmaps}function E(u){e.generateMipmap(u)}function b(u){return u.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?e.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function x(u,a,P,Q,X,ie=!1){if(u!==null){if(e[u]!==void 0)return e[u];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let le;Q&&(le=n.get("EXT_texture_norm16"),le||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=a;if(a===e.RED&&(P===e.FLOAT&&(H=e.R32F),P===e.HALF_FLOAT&&(H=e.R16F),P===e.UNSIGNED_BYTE&&(H=e.R8),P===e.UNSIGNED_SHORT&&le&&(H=le.R16_EXT),P===e.SHORT&&le&&(H=le.R16_SNORM_EXT)),a===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.R8UI),P===e.UNSIGNED_SHORT&&(H=e.R16UI),P===e.UNSIGNED_INT&&(H=e.R32UI),P===e.BYTE&&(H=e.R8I),P===e.SHORT&&(H=e.R16I),P===e.INT&&(H=e.R32I)),a===e.RG&&(P===e.FLOAT&&(H=e.RG32F),P===e.HALF_FLOAT&&(H=e.RG16F),P===e.UNSIGNED_BYTE&&(H=e.RG8),P===e.UNSIGNED_SHORT&&le&&(H=le.RG16_EXT),P===e.SHORT&&le&&(H=le.RG16_SNORM_EXT)),a===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RG8UI),P===e.UNSIGNED_SHORT&&(H=e.RG16UI),P===e.UNSIGNED_INT&&(H=e.RG32UI),P===e.BYTE&&(H=e.RG8I),P===e.SHORT&&(H=e.RG16I),P===e.INT&&(H=e.RG32I)),a===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGB8UI),P===e.UNSIGNED_SHORT&&(H=e.RGB16UI),P===e.UNSIGNED_INT&&(H=e.RGB32UI),P===e.BYTE&&(H=e.RGB8I),P===e.SHORT&&(H=e.RGB16I),P===e.INT&&(H=e.RGB32I)),a===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),P===e.UNSIGNED_INT&&(H=e.RGBA32UI),P===e.BYTE&&(H=e.RGBA8I),P===e.SHORT&&(H=e.RGBA16I),P===e.INT&&(H=e.RGBA32I)),a===e.RGB&&(P===e.UNSIGNED_SHORT&&le&&(H=le.RGB16_EXT),P===e.SHORT&&le&&(H=le.RGB16_SNORM_EXT),P===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),P===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),a===e.RGBA){const V=ie?Oa:it.getTransfer(X);P===e.FLOAT&&(H=e.RGBA32F),P===e.HALF_FLOAT&&(H=e.RGBA16F),P===e.UNSIGNED_BYTE&&(H=V===Ze?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT&&le&&(H=le.RGBA16_EXT),P===e.SHORT&&le&&(H=le.RGBA16_SNORM_EXT),P===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&n.get("EXT_color_buffer_float"),H}function o(u,a){let P;return u?a===null||a===Kt||a===jt?P=e.DEPTH24_STENCIL8:a===Bt?P=e.DEPTH32F_STENCIL8:a===bn&&(P=e.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):a===null||a===Kt||a===jt?P=e.DEPTH_COMPONENT24:a===Bt?P=e.DEPTH_COMPONENT32F:a===bn&&(P=e.DEPTH_COMPONENT16),P}function p(u,a){return L(u)===!0||u.isFramebufferTexture&&u.minFilter!==zt&&u.minFilter!==Tt?Math.log2(Math.max(a.width,a.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?a.mipmaps.length:1}function Y(u){const a=new WeakRef(u);i.get(u).__ref=a,R.add(a),F.register(u,a,a)}function D(u){const a=i.get(u).__ref;a!==void 0&&(R.delete(a),F.unregister(a))}function y(u){$(u.target)}function q(u){T(u.target)}function $(u){u.removeEventListener("dispose",y),D(u),K(u),u.isVideoTexture&&B.delete(u),u.isHTMLTexture&&U.delete(u)}function T(u){u.removeEventListener("dispose",q),D(u),ne(u)}function Z(){for(const u of R){const a=u.deref();a!==void 0&&(a.isRenderTarget===!0?T(a):$(a))}R.clear(),U.clear()}function K(u){const a=i.get(u);if(a.__webglInit===void 0)return;const P=u.source,Q=_.get(P);if(Q){const X=Q[a.__cacheKey];X.usedTimes--,X.usedTimes===0&&G(u),Object.keys(Q).length===0&&_.delete(P)}i.remove(u)}function G(u){const a=i.get(u);e.deleteTexture(a.__webglTexture);const P=u.source,Q=_.get(P);delete Q[a.__cacheKey],d.memory.textures--}function ne(u){const a=i.get(u);a.__depthDisposeCallback&&a.__depthDisposeCallback();const P=u.depthTexture;if(P&&P.renderTarget===u&&$(P),u.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(a.__webglFramebuffer[X]))for(let ie=0;ie<a.__webglFramebuffer[X].length;ie++)e.deleteFramebuffer(a.__webglFramebuffer[X][ie]);else e.deleteFramebuffer(a.__webglFramebuffer[X]);a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer[X])}else{if(Array.isArray(a.__webglFramebuffer))for(let X=0;X<a.__webglFramebuffer.length;X++)e.deleteFramebuffer(a.__webglFramebuffer[X]);else e.deleteFramebuffer(a.__webglFramebuffer);if(a.__webglDepthbuffer&&e.deleteRenderbuffer(a.__webglDepthbuffer),a.__webglMultisampledFramebuffer&&e.deleteFramebuffer(a.__webglMultisampledFramebuffer),a.__webglColorRenderbuffer)for(let X=0;X<a.__webglColorRenderbuffer.length;X++)a.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(a.__webglColorRenderbuffer[X]);a.__webglDepthRenderbuffer&&e.deleteRenderbuffer(a.__webglDepthRenderbuffer)}const Q=u.textures;for(let X=0,ie=Q.length;X<ie;X++){const le=i.get(Q[X]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),d.memory.textures--),i.remove(Q[X])}i.remove(u)}let k=0;function J(){k=0}function te(){return k}function Te(u){k=u}function we(){const u=k;return u>=l.maxTextures&&qe("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+l.maxTextures),k+=1,u}function z(u){const a=[];return a.push(u.wrapS),a.push(u.wrapT),a.push(u.wrapR||0),a.push(u.magFilter),a.push(u.minFilter),a.push(u.anisotropy),a.push(u.internalFormat),a.push(u.format),a.push(u.type),a.push(u.generateMipmaps),a.push(u.mipmapsAutoUpdate),a.push(u.premultiplyAlpha),a.push(u.flipY),a.push(u.unpackAlignment),a.push(u.colorSpace),a.join()}function he(u,a){const P=i.get(u);if(u.isVideoTexture&&ot(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&P.__version!==u.version){const Q=u.image;if(Q===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{He(P,u,a);return}}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+a)}function _e(u,a){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){He(P,u,a);return}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+a)}function Me(u,a){const P=i.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){He(P,u,a);return}t.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+a)}function me(u,a){const P=i.get(u);if(u.version>0&&P.__version!==u.version){at(P,u,a);return}t.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+a)}const ye={[Nr]:e.REPEAT,[zn]:e.CLAMP_TO_EDGE,[Ur]:e.MIRRORED_REPEAT},ut={[zt]:e.NEAREST,[Ir]:e.NEAREST_MIPMAP_NEAREST,[gn]:e.NEAREST_MIPMAP_LINEAR,[Tt]:e.LINEAR,[In]:e.LINEAR_MIPMAP_NEAREST,[kt]:e.LINEAR_MIPMAP_LINEAR},Ce={[Gr]:e.NEVER,[Ra]:e.ALWAYS,[Br]:e.LESS,[Aa]:e.LEQUAL,[Or]:e.EQUAL,[Ta]:e.GEQUAL,[Fr]:e.GREATER,[yr]:e.NOTEQUAL};function Ke(u,a){if(a.type===Bt&&n.has("OES_texture_float_linear")===!1&&(a.magFilter===Tt||a.magFilter===In||a.magFilter===gn||a.magFilter===kt||a.minFilter===Tt||a.minFilter===In||a.minFilter===gn||a.minFilter===kt)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(u,e.TEXTURE_WRAP_S,ye[a.wrapS]),e.texParameteri(u,e.TEXTURE_WRAP_T,ye[a.wrapT]),(u===e.TEXTURE_3D||u===e.TEXTURE_2D_ARRAY)&&e.texParameteri(u,e.TEXTURE_WRAP_R,ye[a.wrapR]),e.texParameteri(u,e.TEXTURE_MAG_FILTER,ut[a.magFilter]),e.texParameteri(u,e.TEXTURE_MIN_FILTER,ut[a.minFilter]),a.compareFunction&&(e.texParameteri(u,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(u,e.TEXTURE_COMPARE_FUNC,Ce[a.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(a.magFilter===zt||a.minFilter!==gn&&a.minFilter!==kt||a.type===Bt&&n.has("OES_texture_float_linear")===!1)return;if(a.anisotropy>1||i.get(a).__currentAnisotropy){const P=n.get("EXT_texture_filter_anisotropic");e.texParameterf(u,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),i.get(a).__currentAnisotropy=a.anisotropy}}}function ze(u,a){let P=!1;u.__webglInit===void 0&&(u.__webglInit=!0,a.addEventListener("dispose",y),Y(a));const Q=a.source;let X=_.get(Q);X===void 0&&(X={},_.set(Q,X));const ie=z(a);if(ie!==u.__cacheKey){X[ie]===void 0&&(X[ie]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,P=!0),X[ie].usedTimes++;const le=X[u.__cacheKey];le!==void 0&&(X[u.__cacheKey].usedTimes--,le.usedTimes===0&&G(a)),u.__cacheKey=ie,u.__webglTexture=X[ie].texture}return P}function Ue(u,a,P){return Math.floor(Math.floor(u/P)/a)}function Re(u,a,P,Q){const ie=u.updateRanges;if(ie.length===0)t.texSubImage2D(e.TEXTURE_2D,0,0,0,a.width,a.height,P,Q,a.data);else{ie.sort((h,W)=>h.start-W.start);let le=0;for(let h=1;h<ie.length;h++){const W=ie[le],O=ie[h],oe=W.start+W.count,ee=Ue(O.start,a.width,4),ae=Ue(W.start,a.width,4);O.start<=oe+1&&ee===ae&&Ue(O.start+O.count-1,a.width,4)===ee?W.count=Math.max(W.count,O.start+O.count-W.start):(++le,ie[le]=O)}ie.length=le+1;const H=t.getParameter(e.UNPACK_ROW_LENGTH),V=t.getParameter(e.UNPACK_SKIP_PIXELS),re=t.getParameter(e.UNPACK_SKIP_ROWS);t.pixelStorei(e.UNPACK_ROW_LENGTH,a.width);for(let h=0,W=ie.length;h<W;h++){const O=ie[h],oe=Math.floor(O.start/4),ee=Math.ceil(O.count/4),ae=oe%a.width,xe=Math.floor(oe/a.width),Ne=ee,j=1;t.pixelStorei(e.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(e.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(e.TEXTURE_2D,0,ae,xe,Ne,j,P,Q,a.data)}u.clearUpdateRanges(),t.pixelStorei(e.UNPACK_ROW_LENGTH,H),t.pixelStorei(e.UNPACK_SKIP_PIXELS,V),t.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function He(u,a,P){let Q=e.TEXTURE_2D;(a.isDataArrayTexture||a.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),a.isData3DTexture&&(Q=e.TEXTURE_3D);const X=ze(u,a),ie=a.source;t.bindTexture(Q,u.__webglTexture,e.TEXTURE0+P);const le=i.get(ie);if(ie.version!==le.__version||X===!0){if(t.activeTexture(e.TEXTURE0+P),(typeof ImageBitmap<"u"&&a.image instanceof ImageBitmap)===!1){const j=it.getPrimaries(it.workingColorSpace),Ae=a.colorSpace===Yt?null:it.getPrimaries(a.colorSpace),De=a.colorSpace===Yt||j===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment);let V=v(a.image,!1,l.maxTextureSize);V=be(a,V);const re=s.convert(a.format,a.colorSpace),h=s.convert(a.type);let W=x(a.internalFormat,re,h,a.normalized,a.colorSpace,a.isVideoTexture);Ke(Q,a);let O;const oe=a.mipmaps,ee=a.isVideoTexture!==!0,ae=le.__version===void 0||X===!0,xe=ie.dataReady,Ne=p(a,V);if(a.isDepthTexture)W=o(a.format===Xt,a.type),ae&&(ee?t.texStorage2D(e.TEXTURE_2D,1,W,V.width,V.height):t.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,re,h,null));else if(a.isDataTexture)if(oe.length>0){ee&&ae&&t.texStorage2D(e.TEXTURE_2D,Ne,W,oe[0].width,oe[0].height);for(let j=0,Ae=oe.length;j<Ae;j++)O=oe[j],ee?xe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,O.width,O.height,re,h,O.data):t.texImage2D(e.TEXTURE_2D,j,W,O.width,O.height,0,re,h,O.data);a.generateMipmaps=!1}else ee?(ae&&t.texStorage2D(e.TEXTURE_2D,Ne,W,V.width,V.height),xe&&Re(a,V,re,h)):t.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,re,h,V.data);else if(a.isCompressedTexture)if(a.isCompressedArrayTexture){ee&&ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,W,oe[0].width,oe[0].height,V.depth);for(let j=0,Ae=oe.length;j<Ae;j++)if(O=oe[j],a.format!==Gt)if(re!==null)if(ee){if(xe)if(a.layerUpdates.size>0){const De=$i(O.width,O.height,a.format,a.type);for(const de of a.layerUpdates){const Xe=O.data.subarray(de*De/O.data.BYTES_PER_ELEMENT,(de+1)*De/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,de,O.width,O.height,1,re,Xe)}}else t.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,O.width,O.height,V.depth,re,O.data)}else t.compressedTexImage3D(e.TEXTURE_2D_ARRAY,j,W,O.width,O.height,V.depth,0,O.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?xe&&t.texSubImage3D(e.TEXTURE_2D_ARRAY,j,0,0,0,O.width,O.height,V.depth,re,h,O.data):t.texImage3D(e.TEXTURE_2D_ARRAY,j,W,O.width,O.height,V.depth,0,re,h,O.data);a.layerUpdates.size>0&&a.clearLayerUpdates()}else{ee&&ae&&t.texStorage2D(e.TEXTURE_2D,Ne,W,oe[0].width,oe[0].height);for(let j=0,Ae=oe.length;j<Ae;j++)O=oe[j],a.format!==Gt?re!==null?ee?xe&&t.compressedTexSubImage2D(e.TEXTURE_2D,j,0,0,O.width,O.height,re,O.data):t.compressedTexImage2D(e.TEXTURE_2D,j,W,O.width,O.height,0,O.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?xe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,O.width,O.height,re,h,O.data):t.texImage2D(e.TEXTURE_2D,j,W,O.width,O.height,0,re,h,O.data)}else if(a.isDataArrayTexture)if(ee){if(ae&&t.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,W,V.width,V.height,V.depth),xe)if(a.layerUpdates.size>0){const j=$i(V.width,V.height,a.format,a.type);for(const Ae of a.layerUpdates){const De=V.data.subarray(Ae*j/V.data.BYTES_PER_ELEMENT,(Ae+1)*j/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ae,V.width,V.height,1,re,h,De)}a.clearLayerUpdates()}else t.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,re,h,V.data)}else t.texImage3D(e.TEXTURE_2D_ARRAY,0,W,V.width,V.height,V.depth,0,re,h,V.data);else if(a.isData3DTexture)ee?(ae&&t.texStorage3D(e.TEXTURE_3D,Ne,W,V.width,V.height,V.depth),xe&&t.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,re,h,V.data)):t.texImage3D(e.TEXTURE_3D,0,W,V.width,V.height,V.depth,0,re,h,V.data);else if(a.isFramebufferTexture){if(ae)if(ee)t.texStorage2D(e.TEXTURE_2D,Ne,W,V.width,V.height);else{let j=V.width,Ae=V.height;for(let De=0;De<Ne;De++)t.texImage2D(e.TEXTURE_2D,De,W,j,Ae,0,re,h,null),j>>=1,Ae>>=1}}else if(a.isHTMLTexture){if("texElementImage2D"in e){const j=e.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),V.parentNode!==j){j.appendChild(V),U.add(a),j.onpaint=Ae=>{const De=Ae.changedElements;for(const de of U)De.includes(de.image)&&(de.needsUpdate=!0)},j.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,V);else{const De=e.RGBA,de=e.RGBA,Xe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,De,de,Xe,V)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ee&&ae){const j=Pe(oe[0]);t.texStorage2D(e.TEXTURE_2D,Ne,W,j.width,j.height)}for(let j=0,Ae=oe.length;j<Ae;j++)O=oe[j],ee?xe&&t.texSubImage2D(e.TEXTURE_2D,j,0,0,re,h,O):t.texImage2D(e.TEXTURE_2D,j,W,re,h,O);a.generateMipmaps=!1}else if(ee){if(ae){const j=Pe(V);t.texStorage2D(e.TEXTURE_2D,Ne,W,j.width,j.height)}xe&&t.texSubImage2D(e.TEXTURE_2D,0,0,0,re,h,V)}else t.texImage2D(e.TEXTURE_2D,0,W,re,h,V);L(a)&&a.mipmapsAutoUpdate===!0&&E(Q),le.__version=ie.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function at(u,a,P){if(a.image.length!==6)return;const Q=ze(u,a),X=a.source;t.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture,e.TEXTURE0+P);const ie=i.get(X);if(X.version!==ie.__version||Q===!0){t.activeTexture(e.TEXTURE0+P);const le=it.getPrimaries(it.workingColorSpace),H=a.colorSpace===Yt?null:it.getPrimaries(a.colorSpace),V=a.colorSpace===Yt||le===H?e.NONE:e.BROWSER_DEFAULT_WEBGL;t.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,a.flipY),t.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,a.premultiplyAlpha),t.pixelStorei(e.UNPACK_ALIGNMENT,a.unpackAlignment),t.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const re=a.isCompressedTexture||a.image[0].isCompressedTexture,h=a.image[0]&&a.image[0].isDataTexture,W=[];for(let de=0;de<6;de++)!re&&!h?W[de]=v(a.image[de],!0,l.maxCubemapSize):W[de]=h?a.image[de].image:a.image[de],W[de]=be(a,W[de]);const O=W[0],oe=s.convert(a.format,a.colorSpace),ee=s.convert(a.type);let ae=x(a.internalFormat,oe,ee,a.normalized,a.colorSpace);const xe=a.isVideoTexture!==!0,Ne=ie.__version===void 0||Q===!0,j=X.dataReady;let Ae=p(a,O);Ke(e.TEXTURE_CUBE_MAP,a);let De;if(a.isDepthTexture){if(ae=o(a.format===Xt,a.type),Ne)if(xe)t.texStorage2D(e.TEXTURE_CUBE_MAP,1,ae,O.width,O.height);else for(let de=0;de<6;de++)t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,O.width,O.height,0,oe,ee,null)}else if(re){xe&&Ne&&t.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,ae,O.width,O.height);for(let de=0;de<6;de++){De=W[de].mipmaps;for(let Xe=0;Xe<De.length;Xe++){const ct=De[Xe];a.format!==Gt?oe!==null?xe?j&&t.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,ct.width,ct.height,oe,ct.data):t.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,ae,ct.width,ct.height,0,ct.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,ct.width,ct.height,oe,ee,ct.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,ae,ct.width,ct.height,0,oe,ee,ct.data)}}}else{if(De=a.mipmaps,xe&&Ne){De.length>0&&Ae++;const de=Pe(W[0]);t.texStorage2D(e.TEXTURE_CUBE_MAP,Ae,ae,de.width,de.height)}for(let de=0;de<6;de++)if(h){xe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,W[de].width,W[de].height,oe,ee,W[de].data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,W[de].width,W[de].height,0,oe,ee,W[de].data);for(let Xe=0;Xe<De.length;Xe++){const Ft=De[Xe].image[de].image;xe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,Ft.width,Ft.height,oe,ee,Ft.data):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,ae,Ft.width,Ft.height,0,oe,ee,Ft.data)}}else{xe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,oe,ee,W[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ae,oe,ee,W[de]);for(let Xe=0;Xe<De.length;Xe++){const ct=De[Xe];xe?j&&t.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,oe,ee,ct.image[de]):t.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,ae,oe,ee,ct.image[de])}}}L(a)&&a.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),ie.__version=X.version,a.onUpdate&&a.onUpdate(a)}u.__version=a.version}function ke(u,a,P,Q,X,ie){const le=s.convert(P.format,P.colorSpace),H=s.convert(P.type),V=x(P.internalFormat,le,H,P.normalized,P.colorSpace),re=i.get(a),h=i.get(P);if(h.__renderTarget=a,!re.__hasExternalTextures){const W=Math.max(1,a.width>>ie),O=Math.max(1,a.height>>ie);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?t.texImage3D(X,ie,V,W,O,a.depth,0,le,H,null):t.texImage2D(X,ie,V,W,O,0,le,H,null)}t.bindFramebuffer(e.FRAMEBUFFER,u),fe(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,X,h.__webglTexture,0,je(a)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,X,h.__webglTexture,ie),t.bindFramebuffer(e.FRAMEBUFFER,null)}function ht(u,a,P){if(e.bindRenderbuffer(e.RENDERBUFFER,u),a.depthBuffer){const Q=a.depthTexture,X=Q&&Q.isDepthTexture?Q.type:null,ie=o(a.stencilBuffer,X),le=a.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(a),ie,a.width,a.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(a),ie,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,ie,a.width,a.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,u)}else{const Q=a.textures;for(let X=0;X<Q.length;X++){const ie=Q[X],le=s.convert(ie.format,ie.colorSpace),H=s.convert(ie.type),V=x(ie.internalFormat,le,H,ie.normalized,ie.colorSpace);fe(a)?m.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(a),V,a.width,a.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(a),V,a.width,a.height):e.renderbufferStorage(e.RENDERBUFFER,V,a.width,a.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Qe(u,a,P){const Q=a.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(e.FRAMEBUFFER,u),!(a.depthTexture&&a.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const X=i.get(a.depthTexture);X.__renderTarget=a;const ie=Q?a.depthTexture.image[0]:a.depthTexture.image;(!X.__webglTexture||ie.width!==a.width||ie.height!==a.height)&&(ie.width=a.width,ie.height=a.height,a.depthTexture.needsUpdate=!0),Q?me(a.depthTexture,0):he(a.depthTexture,0);const le=X.__webglTexture,H=je(a),V=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+P:e.TEXTURE_2D,re=a.depthTexture.format===Xt?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(a.depthTexture.format===fn)fe(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,V,le,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,re,V,le,0);else if(a.depthTexture.format===Xt)fe(a)?m.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,V,le,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,re,V,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(u){const a=i.get(u),P=u.isWebGLCubeRenderTarget===!0;if(a.__boundDepthTexture!==u.depthTexture){const Q=u.depthTexture;if(a.__depthDisposeCallback&&a.__depthDisposeCallback(),Q){const X=()=>{delete a.__boundDepthTexture,delete a.__depthDisposeCallback,Q.removeEventListener("dispose",X)};Q.addEventListener("dispose",X),a.__depthDisposeCallback=X}a.__boundDepthTexture=Q}if(u.depthTexture&&!a.__autoAllocateDepthBuffer)if(P)for(let Q=0;Q<6;Q++)Qe(a.__webglFramebuffer[Q],u,Q);else u.texture.mipmaps.length>0?Qe(a.__webglFramebuffer[0],u,0):Qe(a.__webglFramebuffer,u,0);else if(P){a.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[Q]),a.__webglDepthbuffer[Q]===void 0)a.__webglDepthbuffer[Q]=e.createRenderbuffer(),ht(a.__webglDepthbuffer[Q],u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=a.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ie)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer[0]):t.bindFramebuffer(e.FRAMEBUFFER,a.__webglFramebuffer),a.__webglDepthbuffer===void 0)a.__webglDepthbuffer=e.createRenderbuffer(),ht(a.__webglDepthbuffer,u,!1);else{const X=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ie=a.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ie)}t.bindFramebuffer(e.FRAMEBUFFER,null)}function St(u,a,P){const Q=i.get(u);a!==void 0&&ke(Q.__webglFramebuffer,u,u.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&mt(u)}function Et(u){const a=u.texture,P=i.get(u),Q=i.get(a);u.addEventListener("dispose",q),Y(u);const X=u.textures,ie=u.isWebGLCubeRenderTarget===!0,le=X.length>1;if(le||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=a.version,d.memory.textures++),ie){P.__webglFramebuffer=[];for(let H=0;H<6;H++)if(a.mipmaps.length>0){P.__webglFramebuffer[H]=[];for(let V=0;V<a.mipmaps.length;V++)P.__webglFramebuffer[H][V]=e.createFramebuffer()}else P.__webglFramebuffer[H]=e.createFramebuffer()}else{if(a.mipmaps.length>0){P.__webglFramebuffer=[];for(let H=0;H<a.mipmaps.length;H++)P.__webglFramebuffer[H]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(le)for(let H=0,V=X.length;H<V;H++){const re=i.get(X[H]);re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture(),d.memory.textures++)}if(u.samples>0&&fe(u)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let H=0;H<X.length;H++){const V=X[H];P.__webglColorRenderbuffer[H]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[H]);const re=s.convert(V.format,V.colorSpace),h=s.convert(V.type),W=x(V.internalFormat,re,h,V.normalized,V.colorSpace,u.isXRRenderTarget===!0),O=je(u);e.renderbufferStorageMultisample(e.RENDERBUFFER,O,W,u.width,u.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+H,e.RENDERBUFFER,P.__webglColorRenderbuffer[H])}e.bindRenderbuffer(e.RENDERBUFFER,null),u.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),ht(P.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ie){t.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,a);for(let H=0;H<6;H++)if(a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)ke(P.__webglFramebuffer[H][V],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,V);else ke(P.__webglFramebuffer[H],u,a,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);L(a)?E(e.TEXTURE_CUBE_MAP):a.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}else if(le){for(let H=0,V=X.length;H<V;H++){const re=X[H],h=i.get(re);let W=e.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(W=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(W,h.__webglTexture),Ke(W,re),ke(P.__webglFramebuffer,u,re,e.COLOR_ATTACHMENT0+H,W,0),L(re)&&E(W)}t.unbindTexture()}else{let H=e.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(H=u.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),t.bindTexture(H,Q.__webglTexture),Ke(H,a),a.mipmaps.length>0)for(let V=0;V<a.mipmaps.length;V++)ke(P.__webglFramebuffer[V],u,a,e.COLOR_ATTACHMENT0,H,V);else ke(P.__webglFramebuffer,u,a,e.COLOR_ATTACHMENT0,H,0);L(a)?E(H):a.mipmaps.length>0&&e.texParameteri(H,e.TEXTURE_MAX_LEVEL,a.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&mt(u)}function M(u){const a=u.textures;for(let P=0,Q=a.length;P<Q;P++){const X=a[P];if(L(X)&&X.mipmapsAutoUpdate===!0){const ie=b(u),le=i.get(X).__webglTexture;t.bindTexture(ie,le),E(ie),t.unbindTexture()}}}const Rt=[];function Je(u){if(u.samples>0){if(fe(u)===!1){const a=u.textures,P=u.width,Q=u.height;let X=e.COLOR_BUFFER_BIT;const ie=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(u),H=a.length>1;if(H)for(let re=0;re<a.length;re++)t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);t.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let re=0;re<a.length;re++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),H){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const h=i.get(a[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,h,0)}e.blitFramebuffer(0,0,P,Q,0,0,P,Q,X,e.NEAREST),N===!0&&(Rt.length=0,Rt.push(e.COLOR_ATTACHMENT0+re),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Rt.push(ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(e.READ_FRAMEBUFFER,null),t.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),H)for(let re=0;re<a.length;re++){t.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,le.__webglColorRenderbuffer[re]);const h=i.get(a[re]).__webglTexture;t.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,h,0)}t.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&N){const a=u.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[a])}}}function je(u){return Math.min(l.maxSamples,u.samples)}function fe(u){const a=i.get(u);return u.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&a.__useRenderToTexture!==!1}function ot(u){const a=d.render.frame;B.get(u)!==a&&(B.set(u,a),u.update())}function be(u,a){const P=u.colorSpace,Q=u.format,X=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||P!==Xa&&P!==Yt&&(it.getTransfer(P)===Ze?(Q!==Gt||X!==Pt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",P)),a}function Pe(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(A.width=u.naturalWidth||u.width,A.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(A.width=u.displayWidth,A.height=u.displayHeight):(A.width=u.width,A.height=u.height),A}this.allocateTextureUnit=we,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=Te,this.setTexture2D=he,this.setTexture2DArray=_e,this.setTexture3D=Me,this.setTextureCube=me,this.rebindTextures=St,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=fe,this.dispose=Z}function Ad(e,n){function t(i,l=Yt){let s;const d=it.getTransfer(l);if(i===Pt)return e.UNSIGNED_BYTE;if(i===wa)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Da)return e.UNSIGNED_SHORT_5_5_5_1;if(i===co)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===fo)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===uo)return e.BYTE;if(i===po)return e.SHORT;if(i===bn)return e.UNSIGNED_SHORT;if(i===ya)return e.INT;if(i===Kt)return e.UNSIGNED_INT;if(i===Bt)return e.FLOAT;if(i===Ut)return e.HALF_FLOAT;if(i===ho)return e.ALPHA;if(i===mo)return e.RGB;if(i===Gt)return e.RGBA;if(i===fn)return e.DEPTH_COMPONENT;if(i===Xt)return e.DEPTH_STENCIL;if(i===_o)return e.RED;if(i===La)return e.RED_INTEGER;if(i===Jt)return e.RG;if(i===Pa)return e.RG_INTEGER;if(i===Ca)return e.RGBA_INTEGER;if(i===Fn||i===On||i===Bn||i===Gn)if(d===Ze)if(s=n.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=n.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===On)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Si||i===Ei||i===xi||i===Mi)if(s=n.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Si)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ei)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mi)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ti||i===Ai||i===Ri||i===bi||i===Ci||i===Kn||i===Pi)if(s=n.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ti||i===Ai)return d===Ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ri)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bi)return s.COMPRESSED_R11_EAC;if(i===Ci)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kn)return s.COMPRESSED_RG11_EAC;if(i===Pi)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Li||i===wi||i===Di||i===Ui||i===Ni||i===Ii||i===yi||i===Fi||i===Oi||i===Bi||i===Gi||i===Hi||i===Vi||i===Wi)if(s=n.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Li)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Di)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ui)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ni)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ii)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wi)return d===Ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ki||i===zi||i===Xi)if(s=n.get("EXT_texture_compression_bptc"),s!==null){if(i===ki)return d===Ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xi)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qi||i===Ki||i===Yn||i===Yi)if(s=n.get("EXT_texture_compression_rgtc"),s!==null){if(i===qi)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ki)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yn)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===jt?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:t}}const Rd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bd=`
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

}`;class Cd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,t){if(this.texture===null){const i=new Ia(n.texture);(n.depthNear!==t.depthNear||n.depthFar!==t.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=i}}getMesh(n){if(this.texture!==null&&this.mesh===null){const t=n.cameras[0].viewport,i=new qt({vertexShader:Rd,fragmentShader:bd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pd extends Xr{constructor(n,t){super();const i=this;let l=null,s=1,d=null,m="local-floor",N=1,A=null,B=null,U=null,S=null,_=null,R=null;const F=typeof XRWebGLBinding<"u",f=new Cd,c={},v=t.getContextAttributes();let L=null,E=null;const b=[],x=[],o=new dt;let p=null,Y=null;const D=new Mn;D.viewport=new Mt;const y=new Mn;y.viewport=new Mt;const q=[D,y],$=new qr;let T=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let he=b[z];return he===void 0&&(he=new yn,b[z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(z){let he=b[z];return he===void 0&&(he=new yn,b[z]=he),he.getGripSpace()},this.getHand=function(z){let he=b[z];return he===void 0&&(he=new yn,b[z]=he),he.getHandSpace()};function K(z){const he=x.indexOf(z.inputSource);if(he===-1)return;const _e=b[he];_e!==void 0&&(_e.update(z.inputSource,z.frame,A||d),_e.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){l.removeEventListener("select",K),l.removeEventListener("selectstart",K),l.removeEventListener("selectend",K),l.removeEventListener("squeeze",K),l.removeEventListener("squeezestart",K),l.removeEventListener("squeezeend",K),l.removeEventListener("end",G),l.removeEventListener("inputsourceschange",ne);for(let z=0;z<b.length;z++){const he=x[z];he!==null&&(x[z]=null,b[z].disconnect(he))}T=null,Z=null,f.reset();for(const z in c)delete c[z];if(n.setRenderTarget(L),_=null,S=null,U=null,l=null,E=null,we.stop(),i.isPresenting=!1,n.setPixelRatio(p),n.setSize(o.width,o.height,!1),Y!==null){const z=Y.camera;z.fov=Y.fov,z.zoom=Y.zoom,z.updateProjectionMatrix(),Y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){m=z,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return A||d},this.setReferenceSpace=function(z){A=z},this.getBaseLayer=function(){return S!==null?S:_},this.getBinding=function(){return U===null&&F&&(U=new XRWebGLBinding(l,t)),U},this.getFrame=function(){return R},this.getSession=function(){return l},this.setSession=async function(z){if(l=z,l!==null){if(L=n.getRenderTarget(),l.addEventListener("select",K),l.addEventListener("selectstart",K),l.addEventListener("selectend",K),l.addEventListener("squeeze",K),l.addEventListener("squeezestart",K),l.addEventListener("squeezeend",K),l.addEventListener("end",G),l.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),p=n.getPixelRatio(),n.getSize(o),F&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Me=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=v.stencil?Xt:fn,Me=v.stencil?jt:Kt);const ye={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};U=this.getBinding(),S=U.createProjectionLayer(ye),l.updateRenderState({layers:[S]}),n.setPixelRatio(1),n.setSize(S.textureWidth,S.textureHeight,!1),E=new Lt(S.textureWidth,S.textureHeight,{format:Gt,type:Pt,depthTexture:new cn(S.textureWidth,S.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:v.stencil,colorSpace:n.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{const _e={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(l,t,_e),l.updateRenderState({baseLayer:_}),n.setPixelRatio(1),n.setSize(_.framebufferWidth,_.framebufferHeight,!1),E=new Lt(_.framebufferWidth,_.framebufferHeight,{format:Gt,type:Pt,colorSpace:n.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(N),A=null,d=await l.requestReferenceSpace(m),we.setContext(l),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ne(z){for(let he=0;he<z.removed.length;he++){const _e=z.removed[he],Me=x.indexOf(_e);Me>=0&&(x[Me]=null,b[Me].disconnect(_e))}for(let he=0;he<z.added.length;he++){const _e=z.added[he];let Me=x.indexOf(_e);if(Me===-1){for(let ye=0;ye<b.length;ye++)if(ye>=x.length){x.push(_e),Me=ye;break}else if(x[ye]===null){x[ye]=_e,Me=ye;break}if(Me===-1)break}const me=b[Me];me&&me.connect(_e)}}function k(z,he){he===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(he.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(l===null)return;let he=z.near,_e=z.far;f.texture!==null&&(f.depthNear>0&&(he=f.depthNear),f.depthFar>0&&(_e=f.depthFar)),$.near=y.near=D.near=he,$.far=y.far=D.far=_e,(T!==$.near||Z!==$.far)&&(l.updateRenderState({depthNear:$.near,depthFar:$.far}),T=$.near,Z=$.far),$.layers.mask=z.layers.mask|6,D.layers.mask=$.layers.mask&-5,y.layers.mask=$.layers.mask&-3;const Me=z.parent,me=$.cameras;k($,Me);for(let ye=0;ye<me.length;ye++)k(me[ye],Me);$.projectionMatrix.copy(D.projectionMatrix),$.projectionMatrixInverse.copy(D.projectionMatrixInverse),Y===null&&z.isPerspectiveCamera&&(Y={camera:z,fov:z.fov,zoom:z.zoom}),J(z,$,Me)};function J(z,he,_e){_e===null?z.matrix.copy(he.matrixWorld):(z.matrix.copy(_e.matrixWorld),z.matrix.invert(),z.matrix.multiply(he.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(he.projectionMatrix),z.projectionMatrixInverse.copy(he.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Kr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(S===null&&_===null))return N},this.setFoveation=function(z){N=z,S!==null&&(S.fixedFoveation=z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh($)},this.getCameraTexture=function(z){return c[z]};let te=null;function Te(z,he){if(B=he.getViewerPose(A||d),R=he,B!==null){const _e=B.views;_!==null&&(n.setRenderTargetFramebuffer(E,_.framebuffer),n.setRenderTarget(E));let Me=!1;_e.length!==$.cameras.length&&($.cameras.length=0,Me=!0);for(let Ce=0;Ce<_e.length;Ce++){const Ke=_e[Ce];let ze=null;if(_!==null)ze=_.getViewport(Ke);else{const Re=U.getViewSubImage(S,Ke);ze=Re.viewport,Ce===0&&(n.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),n.setRenderTarget(E))}let Ue=q[Ce];Ue===void 0&&(Ue=new Mn,Ue.layers.enable(Ce),Ue.viewport=new Mt,q[Ce]=Ue),Ue.matrix.fromArray(Ke.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(Ke.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ze.x,ze.y,ze.width,ze.height),Ce===0&&($.matrix.copy(Ue.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Me===!0&&$.cameras.push(Ue)}const me=l.enabledFeatures;if(me&&me.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&F){U=i.getBinding();const Ce=U.getDepthInformation(_e[0]);Ce&&Ce.isValid&&Ce.texture&&f.init(Ce,l.renderState)}if(me&&me.includes("camera-access")&&F){n.state.unbindTexture(),U=i.getBinding();for(let Ce=0;Ce<_e.length;Ce++){const Ke=_e[Ce].camera;if(Ke){let ze=c[Ke];ze||(ze=new Ia,c[Ke]=ze);const Ue=U.getCameraImage(Ke);ze.sourceTexture=Ue}}}}for(let _e=0;_e<b.length;_e++){const Me=x[_e],me=b[_e];Me!==null&&me!==void 0&&me.update(Me,he,A||d)}te&&te(z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),R=null}const we=new qa;we.setAnimationLoop(Te),this.setAnimationLoop=function(z){te=z},this.dispose=function(){}}}const Ld=new Qt,nr=new Be;nr.set(-1,0,0,0,1,0,0,0,1);function wd(e,n){function t(f,c){f.matrixAutoUpdate===!0&&f.updateMatrix(),c.value.copy(f.matrix)}function i(f,c){c.color.getRGB(f.fogColor.value,Ua(e)),c.isFog?(f.fogNear.value=c.near,f.fogFar.value=c.far):c.isFogExp2&&(f.fogDensity.value=c.density)}function l(f,c,v,L,E){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(f,c):c.isMeshLambertMaterial?(s(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(f,c),U(f,c)):c.isMeshPhongMaterial?(s(f,c),B(f,c),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(f,c),S(f,c),c.isMeshPhysicalMaterial&&_(f,c,E)):c.isMeshMatcapMaterial?(s(f,c),R(f,c)):c.isMeshDepthMaterial?s(f,c):c.isMeshDistanceMaterial?(s(f,c),F(f,c)):c.isMeshNormalMaterial?s(f,c):c.isLineBasicMaterial?(d(f,c),c.isLineDashedMaterial&&m(f,c)):c.isPointsMaterial?N(f,c,v,L):c.isSpriteMaterial?A(f,c):c.isShadowMaterial?(f.color.value.copy(c.color),f.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(f,c){f.opacity.value=c.opacity,c.color&&f.diffuse.value.copy(c.color),c.emissive&&f.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.bumpMap&&(f.bumpMap.value=c.bumpMap,t(c.bumpMap,f.bumpMapTransform),f.bumpScale.value=c.bumpScale,c.side===At&&(f.bumpScale.value*=-1)),c.normalMap&&(f.normalMap.value=c.normalMap,t(c.normalMap,f.normalMapTransform),f.normalScale.value.copy(c.normalScale),c.side===At&&f.normalScale.value.negate()),c.displacementMap&&(f.displacementMap.value=c.displacementMap,t(c.displacementMap,f.displacementMapTransform),f.displacementScale.value=c.displacementScale,f.displacementBias.value=c.displacementBias),c.emissiveMap&&(f.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,f.emissiveMapTransform)),c.specularMap&&(f.specularMap.value=c.specularMap,t(c.specularMap,f.specularMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest);const v=n.get(c),L=v.envMap,E=v.envMapRotation;L&&(f.envMap.value=L,f.envMapRotation.value.setFromMatrix4(Ld.makeRotationFromEuler(E)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(nr),f.reflectivity.value=c.reflectivity,f.ior.value=c.ior,f.refractionRatio.value=c.refractionRatio),c.lightMap&&(f.lightMap.value=c.lightMap,f.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,f.lightMapTransform)),c.aoMap&&(f.aoMap.value=c.aoMap,f.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,f.aoMapTransform))}function d(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform))}function m(f,c){f.dashSize.value=c.dashSize,f.totalSize.value=c.dashSize+c.gapSize,f.scale.value=c.scale}function N(f,c,v,L){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.size.value=c.size*v,f.scale.value=L*.5,c.map&&(f.map.value=c.map,t(c.map,f.uvTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function A(f,c){f.diffuse.value.copy(c.color),f.opacity.value=c.opacity,f.rotation.value=c.rotation,c.map&&(f.map.value=c.map,t(c.map,f.mapTransform)),c.alphaMap&&(f.alphaMap.value=c.alphaMap,t(c.alphaMap,f.alphaMapTransform)),c.alphaTest>0&&(f.alphaTest.value=c.alphaTest)}function B(f,c){f.specular.value.copy(c.specular),f.shininess.value=Math.max(c.shininess,1e-4)}function U(f,c){c.gradientMap&&(f.gradientMap.value=c.gradientMap)}function S(f,c){f.metalness.value=c.metalness,c.metalnessMap&&(f.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,f.metalnessMapTransform)),f.roughness.value=c.roughness,c.roughnessMap&&(f.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,f.roughnessMapTransform)),c.envMap&&(f.envMapIntensity.value=c.envMapIntensity)}function _(f,c,v){f.ior.value=c.ior,c.diffuseRoughness>0&&(f.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),c.sheen>0&&(f.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),f.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(f.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,f.sheenColorMapTransform)),c.sheenRoughnessMap&&(f.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,f.sheenRoughnessMapTransform))),c.clearcoat>0&&(f.clearcoat.value=c.clearcoat,f.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(f.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,f.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(f.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===At&&f.clearcoatNormalScale.value.negate())),c.dispersion>0&&(f.dispersion.value=c.dispersion),c.retroreflectivity>0&&(f.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(f.iridescence.value=c.iridescence,f.iridescenceIOR.value=c.iridescenceIOR,f.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(f.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,f.iridescenceMapTransform)),c.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),c.transmission>0&&(f.transmission.value=c.transmission,f.transmissionSamplerMap.value=v.texture,f.transmissionSamplerSize.value.set(v.width,v.height),c.transmissionMap&&(f.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,f.transmissionMapTransform)),f.thickness.value=c.thickness,c.thicknessMap&&(f.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=c.attenuationDistance,f.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(f.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(f.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=c.specularIntensity,f.specularColor.value.copy(c.specularColor),c.specularColorMap&&(f.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,f.specularColorMapTransform)),c.specularIntensityMap&&(f.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,f.specularIntensityMapTransform))}function R(f,c){c.matcap&&(f.matcap.value=c.matcap)}function F(f,c){const v=n.get(c).light;f.referencePosition.value.setFromMatrixPosition(v.matrixWorld),f.nearDistance.value=v.shadow.camera.near,f.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:l}}function Dd(e,n,t,i){let l={},s={};function d(v,L){const E=L.program;i.uniformBlockBinding(v,E,l[v.id])}function m(v,L){let E=l[v.id];E===void 0&&(R(v),E=N(v),l[v.id]=E,v.addEventListener("dispose",f));const b=L.program;i.updateUBOMapping(v,b);const x=n.render.frame;s[v.id]!==x&&(A(v),s[v.id]=x)}function N(v){const L=e.createBuffer(),E=v.__size,b=v.usage;return e.bindBuffer(e.UNIFORM_BUFFER,L),e.bufferData(e.UNIFORM_BUFFER,E,b),e.bindBuffer(e.UNIFORM_BUFFER,null),L}function A(v){const L=l[v.id],E=v.uniforms,b=v.__cache;e.bindBuffer(e.UNIFORM_BUFFER,L);for(let x=0,o=E.length;x<o;x++){const p=E[x];if(Array.isArray(p))for(let Y=0,D=p.length;Y<D;Y++)B(p[Y],x,Y,b);else B(p,x,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function B(v,L,E,b){if(S(v,L,E,b)===!0){const x=v.__offset,o=v.value;if(Array.isArray(o)){let p=0;for(let Y=0;Y<o.length;Y++){const D=o[Y],y=F(D,!0);U(D,v.__data,p),p+=y.storage/Float32Array.BYTES_PER_ELEMENT}}else U(o,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,x,v.__data)}}function U(v,L,E){typeof v=="number"||typeof v=="boolean"?L[E]=v:v.isMatrix3?(L[E]=v.elements[0],L[E+1]=v.elements[1],L[E+2]=v.elements[2],L[E+3]=0,L[E+4]=v.elements[3],L[E+5]=v.elements[4],L[E+6]=v.elements[5],L[E+7]=0,L[E+8]=v.elements[6],L[E+9]=v.elements[7],L[E+10]=v.elements[8],L[E+11]=0):ArrayBuffer.isView(v)?L.set(v.subarray(0,L.length-E),E):v.toArray(L,E)}function S(v,L,E,b){const x=v.value,o=L+"_"+E;if(Array.isArray(x)){b[o]===void 0&&(b[o]=[]);const p=b[o];let Y=!1;for(let D=0;D<x.length;D++)_(x[D],p,D)===!0&&(Y=!0);return Y}return _(x,b,o)}function _(v,L,E){if(L[E]===void 0)return typeof v=="number"||typeof v=="boolean"?L[E]=v:ArrayBuffer.isView(v)?L[E]=v.slice():L[E]=v.clone(),!0;{const b=L[E];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return L[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function R(v){const L=v.uniforms;let E=0;const b=16;for(let o=0,p=L.length;o<p;o++){const Y=Array.isArray(L[o])?L[o]:[L[o]];for(let D=0,y=Y.length;D<y;D++){const q=Y[D],$=Array.isArray(q.value)?q.value:[q.value],T=Array.isArray(L[o])||Array.isArray(q.value);let Z=E;for(let G=0,ne=$.length;G<ne;G++){const k=$[G],J=F(k,T),te=E%b,Te=te%J.boundary,we=te+Te;E+=Te,we!==0&&b-we<J.storage&&(E+=b-we),G===0&&(Z=E),E+=J.storage}const K=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new K((E-Z)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Z}}const x=E%b;return x>0&&(E+=b-x),v.__size=E,v.__cache={},this}function F(v,L){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",v),L===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function f(v){const L=v.target;L.removeEventListener("dispose",f),e.deleteBuffer(l[L.id]),delete l[L.id],delete s[L.id]}function c(){for(const v in l)e.deleteBuffer(l[v]);l={},s={}}return{bind:d,update:m,dispose:c}}const Ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let wt=null;function Nd(){return wt===null&&(wt=new Yr(Ud,16,16,Jt,Ut),wt.name="DFG_LUT",wt.minFilter=Tt,wt.magFilter=Tt,wt.wrapS=zn,wt.wrapT=zn,wt.generateMipmaps=!1,wt.needsUpdate=!0),wt}class Id{constructor(n={}){const{canvas:t=dr(),context:i=null,depth:l=!0,stencil:s=!1,alpha:d=!1,antialias:m=!1,premultipliedAlpha:N=!0,preserveDrawingBuffer:A=!1,powerPreference:B="default",failIfMajorPerformanceCaveat:U=!1,reversedDepthBuffer:S=!1,outputBufferType:_=Pt}=n;this.isWebGLRenderer=!0;let R;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=i.getContextAttributes().alpha}else R=d;const F=_,f=new Set([Ca,Pa,La]),c=new Set([Pt,Kt,bn,jt,wa,Da]),v=new Uint32Array(4),L=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let b=null,x=null;const o=[],p=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yt,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let y=!1,q=null,$=null,T=null,Z=null;this._outputColorSpace=xa;let K=0,G=0,ne=null,k=-1,J=null;const te=new Mt,Te=new Mt;let we=null;const z=new tt(0);let he=0,_e=t.width,Me=t.height,me=1,ye=null,ut=null;const Ce=new Mt(0,0,_e,Me),Ke=new Mt(0,0,_e,Me);let ze=!1;const Ue=new Ma,Re=new pr;let He=!1,at=!1;const ke=new Qt,ht=new Ge,Qe=new Mt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Et(){return ne===null?me:1}let M=i;function Rt(r,g){return t.getContext(r,g)}let Je,je,fe,ot,be,Pe,u,a,P,Q,X,ie,le,H,V,re,h,W,O,oe,ee,ae,xe;try{const r={alpha:!0,depth:l,stencil:s,antialias:m,premultipliedAlpha:N,preserveDrawingBuffer:A,powerPreference:B,failIfMajorPerformanceCaveat:U};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ur}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",de,!1),M===null){const g="webgl2";if(M=Rt(g,r),M===null)throw Rt(g)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(r){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",de,!1),et("WebGLRenderer: "+r.message),r}function Ne(){Je=new Fc(M),Je.init(),ee=new Ad(M,Je),je=new Rc(M,Je,n,ee),fe=new Md(M,Je),je.reversedDepthBuffer&&S&&fe.buffers.depth.setReversed(!0),$=M.createFramebuffer(),T=M.createFramebuffer(),Z=M.createFramebuffer(),ot=new Gc(M),be=new ld,Pe=new Td(M,Je,fe,be,je,ee,ot),u=new yc(D),a=new Vo(M),ae=new Tc(M,a),P=new Oc(M,a,ot,ae),Q=new Vc(M,P,a,ae,ot),W=new Hc(M,je,Pe),V=new bc(be),X=new sd(D,u,Je,je,ae,V),ie=new wd(D,be),le=new fd,H=new _d(Je),h=new Mc(D,u,fe,Q,R,N),re=new xd(D,Q,je),xe=new Dd(M,ot,je,fe),O=new Ac(M,Je,ot),oe=new Bc(M,Je,ot),ot.programs=X.programs,D.capabilities=je,D.extensions=Je,D.properties=be,D.renderLists=le,D.shadowMap=re,D.state=fe,D.info=ot}F!==Pt&&(Y=new kc(F,t.width,t.height,m,l,s));const j=new Pd(D,M);this.xr=j,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){const r=Je.get("WEBGL_lose_context");r&&r.loseContext()},this.forceContextRestore=function(){const r=Je.get("WEBGL_lose_context");r&&r.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(r){r!==void 0&&(me=r,this.setSize(_e,Me,!1))},this.getSize=function(r){return r.set(_e,Me)},this.setSize=function(r,g,I=!0){if(j.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=r,Me=g,t.width=Math.floor(r*me),t.height=Math.floor(g*me),I===!0&&(t.style.width=r+"px",t.style.height=g+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,r,g)},this.getDrawingBufferSize=function(r){return r.set(_e*me,Me*me).floor()},this.setDrawingBufferSize=function(r,g,I){_e=r,Me=g,me=I,t.width=Math.floor(r*I),t.height=Math.floor(g*I),this.setViewport(0,0,r,g)},this.setEffects=function(r){if(F===Pt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(r){for(let g=0;g<r.length;g++)if(r[g].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(r||[])},this.getCurrentViewport=function(r){return r.copy(te)},this.getViewport=function(r){return r.copy(Ce)},this.setViewport=function(r,g,I,C){r.isVector4?Ce.set(r.x,r.y,r.z,r.w):Ce.set(r,g,I,C),fe.viewport(te.copy(Ce).multiplyScalar(Et()).round())},this.getScissor=function(r){return r.copy(Ke)},this.setScissor=function(r,g,I,C){r.isVector4?Ke.set(r.x,r.y,r.z,r.w):Ke.set(r,g,I,C),fe.scissor(Te.copy(Ke).multiplyScalar(Et()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(r){fe.setScissorTest(ze=r)},this.setOpaqueSort=function(r){ye=r},this.setTransparentSort=function(r){ut=r},this.getClearColor=function(r){return r.copy(h.getClearColor())},this.setClearColor=function(){h.setClearColor(...arguments)},this.getClearAlpha=function(){return h.getClearAlpha()},this.setClearAlpha=function(){h.setClearAlpha(...arguments)},this.clear=function(r=!0,g=!0,I=!0){let C=0;if(r){let w=!1;if(ne!==null){const ce=ne.texture.format;w=f.has(ce)}if(w){const ce=ne.texture.type,ge=c.has(ce),se=h.getClearColor(),pe=h.getClearAlpha(),Ee=se.r,Le=se.g,Fe=se.b;ge?(v[0]=Ee,v[1]=Le,v[2]=Fe,v[3]=pe,M.clearBufferuiv(M.COLOR,0,v)):(L[0]=Ee,L[1]=Le,L[2]=Fe,L[3]=pe,M.clearBufferiv(M.COLOR,0,L))}else C|=M.COLOR_BUFFER_BIT}g&&(C|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(C|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&M.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(r){r.setRenderer(this),q=r},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",de,!1),h.dispose(),le.dispose(),H.dispose(),Pe.dispose(),be.dispose(),u.dispose(),Q.dispose(),P.dispose(),ae.dispose(),xe.dispose(),X.dispose(),j.dispose(),j.removeEventListener("sessionstart",ti),j.removeEventListener("sessionend",ni),Ht.stop()};function Ae(r){r.preventDefault(),di("WebGLRenderer: Context Lost."),y=!0}function De(){di("WebGLRenderer: Context Restored."),y=!1;const r=ot.autoReset,g=re.enabled,I=re.autoUpdate,C=re.needsUpdate,w=re.type;Ne(),ot.autoReset=r,re.enabled=g,re.autoUpdate=I,re.needsUpdate=C,re.type=w}function de(r){et("WebGLRenderer: A WebGL context could not be created. Reason: ",r.statusMessage)}function Xe(r){const g=r.target;g.removeEventListener("dispose",Xe),ct(g)}function ct(r){Ft(r),be.remove(r)}function Ft(r){const g=be.get(r).programs;g!==void 0&&(g.forEach(function(I){X.releaseProgram(I)}),r.isShaderMaterial&&X.releaseShaderCache(r))}this.renderBufferDirect=function(r,g,I,C,w,ce){g===null&&(g=mt);const ge=w.isMesh&&w.matrixWorld.determinantAffine()<0,se=lr(r,g,I,C,w);fe.setMaterial(C,ge);let pe=I.index,Ee=1;if(C.wireframe===!0){if(pe=P.getWireframeAttribute(I),pe===void 0)return;Ee=2}const Le=I.drawRange,Fe=I.attributes.position;let ve=Le.start*Ee,Oe=(Le.start+Le.count)*Ee;ce!==null&&(ve=Math.max(ve,ce.start*Ee),Oe=Math.min(Oe,(ce.start+ce.count)*Ee)),pe!==null?(ve=Math.max(ve,0),Oe=Math.min(Oe,pe.count)):Fe!=null&&(ve=Math.max(ve,0),Oe=Math.min(Oe,Fe.count));const rt=Oe-ve;if(rt<0||rt===1/0)return;ae.setup(w,C,se,I,pe);let $e,Ye=O;if(pe!==null&&($e=a.get(pe),Ye=oe,Ye.setIndex($e)),w.isMesh)C.wireframe===!0?(fe.setLineWidth(C.wireframeLinewidth*Et()),Ye.setMode(M.LINES)):Ye.setMode(M.TRIANGLES);else if(w.isLine){let _t=C.linewidth;_t===void 0&&(_t=1),fe.setLineWidth(_t*Et()),w.isLineSegments?Ye.setMode(M.LINES):w.isLineLoop?Ye.setMode(M.LINE_LOOP):Ye.setMode(M.LINE_STRIP)}else w.isPoints?Ye.setMode(M.POINTS):w.isSprite&&Ye.setMode(M.TRIANGLES);if(w.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Ye.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else{const _t=w._multiDrawStarts,Se=w._multiDrawCounts,vt=w._multiDrawCount,We=pe?a.get(pe).bytesPerElement:1,Vt=be.get(C).currentProgram.getUniforms();for(let gt=0;gt<vt;gt++)Vt.setValue(M,"_gl_DrawID",gt),Ye.render(_t[gt]/We,Se[gt])}else if(w.isInstancedMesh)Ye.renderInstances(ve,rt,w.count);else if(I.isInstancedBufferGeometry){const _t=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Se=Math.min(I.instanceCount,_t);Ye.renderInstances(ve,rt,Se)}else Ye.render(ve,rt)};function ei(r,g,I,C){q!==null&&r.isNodeMaterial&&q.setObject(C,r),He===!0&&V.setState(r,I,!1),r.transparent===!0&&r.side===It&&r.forceSinglePass===!1?(r.side=At,r.needsUpdate=!0,tn(r,g,C),r.side=ln,r.needsUpdate=!0,tn(r,g,C),r.side=It):tn(r,g,C)}this.compile=function(r,g,I=null){I===null&&(I=r),q!==null&&q.renderStart(r,g,I),x=H.get(I),x.init(g),p.push(x),I.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(x.pushLight(w),w.castShadow&&x.pushShadow(w))}),r!==I&&r.traverseVisible(function(w){w.isLight&&w.layers.test(g.layers)&&(x.pushLight(w),w.castShadow&&x.pushShadow(w))}),x.setupLights(),q!==null&&q.updateLights(x.state.lightsArray),at=this.localClippingEnabled,He=V.init(this.clippingPlanes,at),He===!0&&V.setGlobalState(this.clippingPlanes,g),q!==null&&re.render(x.state.shadowsArray,I,g);const C=new Set;return r.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;const ce=w.material;if(ce)if(Array.isArray(ce))for(let ge=0;ge<ce.length;ge++){const se=ce[ge];ei(se,I,g,w),C.add(se)}else ei(ce,I,g,w),C.add(ce)}),x=p.pop(),q!==null&&q.renderEnd(),C},this.compileAsync=function(r,g,I=null){const C=this.compile(r,g,I);return new Promise(w=>{function ce(){if(C.forEach(function(ge){const pe=be.get(ge).currentProgram;(pe===void 0||pe.isReady())&&C.delete(ge)}),C.size===0){w(r);return}setTimeout(ce,10)}Je.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Un=null;function or(r){Un&&Un(r)}function ti(){Ht.stop()}function ni(){Ht.start()}const Ht=new qa;Ht.setAnimationLoop(or),typeof self<"u"&&Ht.setContext(self),this.setAnimationLoop=function(r){Un=r,j.setAnimationLoop(r),r===null?Ht.stop():Ht.start()},j.addEventListener("sessionstart",ti),j.addEventListener("sessionend",ni),this.render=function(r,g){if(g!==void 0&&g.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;q!==null&&q.renderStart(r,g);const I=j.enabled===!0&&j.isPresenting===!0,C=Y!==null&&(ne===null||I)&&Y.begin(D,ne);if(r.matrixWorldAutoUpdate===!0&&r.updateMatrixWorld(),g.parent===null&&g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(g),g=j.getCamera()),r.isScene===!0&&r.onBeforeRender(D,r,g,ne),x=H.get(r,p.length),x.init(g),x.state.textureUnits=Pe.getTextureUnits(),p.push(x),ke.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),g.isArrayCamera?Re.setFromArrayCamera(g):Ue.setFromProjectionMatrix(ke,ui,g.reversedDepth),at=this.localClippingEnabled,He=V.init(this.clippingPlanes,at),b=le.get(r,o.length),b.init(),o.push(b),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const ge=D.xr.getDepthSensingMesh();ge!==null&&Nn(ge,g,-1/0,D.sortObjects)}Nn(r,g,0,D.sortObjects),b.finish(),q!==null&&q.updateLights(x.state.lightsArray),D.sortObjects===!0&&b.sort(ye,ut),St=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,St&&h.addToRenderList(b,r),this.info.autoReset===!0&&this.info.reset(),He===!0&&V.beginShadows();const w=x.state.shadowsArray;if(re.render(w,r,g),He===!0&&V.endShadows(),(C&&Y.hasRenderPass())===!1){const ge=b.opaque,se=b.transmissive;if(x.setupLights(),g.isArrayCamera){const pe=g.cameras;if(se.length>0)for(let Ee=0,Le=pe.length;Ee<Le;Ee++){const Fe=pe[Ee];ai(ge,se,r,Fe)}St&&h.render(r);for(let Ee=0,Le=pe.length;Ee<Le;Ee++){const Fe=pe[Ee];ii(b,r,Fe,Fe.viewport)}}else se.length>0&&ai(ge,se,r,g),St&&h.render(r),ii(b,r,g)}ne!==null&&G===0&&(Pe.updateMultisampleRenderTarget(ne),Pe.updateRenderTargetMipmap(ne)),C&&Y.end(D),r.isScene===!0&&r.onAfterRender(D,r,g),ae.resetDefaultState(),k=-1,J=null,p.pop(),p.length>0?(x=p[p.length-1],Pe.setTextureUnits(x.state.textureUnits),He===!0&&V.setGlobalState(D.clippingPlanes,x.state.camera)):x=null,o.pop(),o.length>0?b=o[o.length-1]:b=null,q!==null&&q.renderEnd()};function Nn(r,g,I,C){if(r.visible===!1)return;if(r.layers.test(g.layers)){if(r.isGroup)I=r.renderOrder;else if(r.isLOD)r.autoUpdate===!0&&r.update(g);else if(r.isLight)x.pushLight(r),r.castShadow&&x.pushShadow(r);else if(r.isSprite){const ge=g.isArrayCamera?Re:Ue;if(!r.frustumCulled||r.intersectsFrustum(ge)){C&&Qe.setFromMatrixPosition(r.matrixWorld).applyMatrix4(ke);const se=Q.update(r),pe=r.material;pe.visible&&b.push(r,se,pe,I,Qe.z,null,g)}}else if(r.isMesh||r.isLine||r.isPoints){const ge=g.isArrayCamera?Re:Ue;if(!r.frustumCulled||r.intersectsFrustum(ge)){const se=Q.update(r),pe=r.material;if(C&&(r.boundingSphere!==void 0?(r.boundingSphere===null&&r.computeBoundingSphere(),Qe.copy(r.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),Qe.copy(se.boundingSphere.center)),Qe.applyMatrix4(r.matrixWorld).applyMatrix4(ke)),Array.isArray(pe)){const Ee=se.groups;for(let Le=0,Fe=Ee.length;Le<Fe;Le++){const ve=Ee[Le],Oe=pe[ve.materialIndex];Oe&&Oe.visible&&b.push(r,se,Oe,I,Qe.z,ve,g)}}else pe.visible&&b.push(r,se,pe,I,Qe.z,null,g)}}}const ce=r.children;for(let ge=0,se=ce.length;ge<se;ge++)Nn(ce[ge],g,I,C)}function ii(r,g,I,C){const{opaque:w,transmissive:ce,transparent:ge}=r;x.setupLightsView(I),He===!0&&V.setGlobalState(D.clippingPlanes,I),C&&fe.viewport(te.copy(C)),w.length>0&&mn(w,g,I),ce.length>0&&mn(ce,g,I),ge.length>0&&mn(ge,g,I),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ai(r,g,I,C){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[C.id]===void 0){const ve=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[C.id]=new Lt(1,1,{generateMipmaps:!0,type:ve?Ut:Pt,minFilter:kt,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ce=x.state.transmissionRenderTarget[C.id],ge=C.viewport||te;ce.setSize(ge.z*D.transmissionResolutionScale,ge.w*D.transmissionResolutionScale);const se=D.getRenderTarget(),pe=D.getActiveCubeFace(),Ee=D.getActiveMipmapLevel();D.setRenderTarget(ce),D.getClearColor(z),he=D.getClearAlpha(),he<1&&D.setClearColor(16777215,.5),D.clear(),St&&h.render(I);const Le=D.toneMapping;D.toneMapping=yt;const Fe=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),x.setupLightsView(C),He===!0&&V.setGlobalState(D.clippingPlanes,C),mn(r,I,C),Pe.updateMultisampleRenderTarget(ce),Pe.updateRenderTargetMipmap(ce),Je.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Oe=0,rt=g.length;Oe<rt;Oe++){const $e=g[Oe],{object:Ye,geometry:_t,material:Se,group:vt}=$e;if(Se.side===It&&Ye.layers.test(C.layers)){const We=Se.side;Se.side=At,Se.needsUpdate=!0,ri(Ye,I,C,_t,Se,vt),Se.side=We,Se.needsUpdate=!0,ve=!0}}ve===!0&&(Pe.updateMultisampleRenderTarget(ce),Pe.updateRenderTargetMipmap(ce))}D.setRenderTarget(se,pe,Ee),D.setClearColor(z,he),Fe!==void 0&&(C.viewport=Fe),D.toneMapping=Le}function mn(r,g,I){const C=g.isScene===!0?g.overrideMaterial:null;for(let w=0,ce=r.length;w<ce;w++){const ge=r[w],{object:se,geometry:pe,group:Ee}=ge;let Le=ge.material;Le.allowOverride===!0&&C!==null&&(Le=C),se.layers.test(I.layers)&&ri(se,g,I,pe,Le,Ee)}}function ri(r,g,I,C,w,ce){q!==null&&w.isNodeMaterial&&q.setObject(r,w),r.onBeforeRender(D,g,I,C,w,ce),r.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,r.matrixWorld),r.normalMatrix.getNormalMatrix(r.modelViewMatrix),w.onBeforeRender(D,g,I,C,r,ce),w.transparent===!0&&w.side===It&&w.forceSinglePass===!1?(w.side=At,w.needsUpdate=!0,D.renderBufferDirect(I,g,C,w,r,ce),w.side=ln,w.needsUpdate=!0,D.renderBufferDirect(I,g,C,w,r,ce),w.side=It):D.renderBufferDirect(I,g,C,w,r,ce),r.onAfterRender(D,g,I,C,w,ce)}function oi(r){let g=0;for(const I of r)I.texture!==null&&g++;return g}function tn(r,g,I){g.isScene!==!0&&(g=mt);const C=be.get(r),w=x.state.lights,ce=x.state.shadowsArray,ge=w.state.version,se=X.getParameters(r,w.state,ce,g,I,x.state.lightProbeGridArray),pe=X.getProgramCacheKey(se);let Ee=C.programs;C.environment=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?g.environment:null,C.fog=g.fog;const Le=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap;C.envMap=u.get(r.envMap||C.environment,Le),C.envMapRotation=C.environment!==null&&r.envMap===null?g.environmentRotation:r.envMapRotation,Ee===void 0&&(r.addEventListener("dispose",Xe),Ee=new Map,C.programs=Ee,C.programVariants=new Map);let Fe=Ee.get(pe);if(Fe!==void 0){if(C.currentProgram===Fe&&C.lightsStateVersion===ge)return li(r,se),Fe}else se.uniforms=X.getUniforms(r),q!==null&&r.isNodeMaterial&&q.build(r,I,se),r.onBeforeCompile(se,D),Fe=X.acquireProgram(se,pe),Ee.set(pe,Fe),C.uniforms=se.uniforms;const ve=C.uniforms;return(!r.isShaderMaterial&&!r.isRawShaderMaterial||r.clipping===!0)&&(ve.clippingPlanes=V.uniform),li(r,se),C.needsLights=fr(r),C.lightsStateVersion=ge,C.needsLights&&(ve.ambientLightColor.value=w.state.ambient,ve.lightProbe.value=w.state.probe,ve.sunLights.value=w.state.sun,ve.sunLightShadows.value=w.state.sunShadow,ve.directionalLights.value=w.state.directional,ve.directionalLightShadows.value=w.state.directionalShadow,ve.spotLights.value=w.state.spot,ve.spotLightShadows.value=w.state.spotShadow,ve.rectAreaLights.value=w.state.rectArea,ve.ltc_1.value=w.state.rectAreaLTC1,ve.ltc_2.value=w.state.rectAreaLTC2,ve.pointLights.value=w.state.point,ve.pointLightShadows.value=w.state.pointShadow,ve.hemisphereLights.value=w.state.hemi,ve.sunShadowMatrix.value=w.state.sunShadowMatrix,ve.sunShadowCascade.value=w.state.sunShadowCascade,ve.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ve.spotLightMatrix.value=w.state.spotLightMatrix,ve.spotLightMap.value=w.state.spotLightMap,ve.pointShadowMatrix.value=w.state.pointShadowMatrix),C.numLightProbeGrids=oi(x.state.lightProbeGridArray),C.currentProgram=Fe,C.uniformsList=null,Fe}function sr(r,g,I,C,w){const ce=be.get(r),ge=ce.currentProgram.id+","+C+","+w;let se=ce.programVariants.get(ge);return se===void 0?(se=tn(r,g,I),ce.programVariants.set(ge,se)):(ce.currentProgram=se,ce.uniformsList=null,ce.outputColorSpace=C,ce.toneMapping=w),se}function si(r){if(r.uniformsList===null){const g=r.currentProgram.getUniforms();r.uniformsList=An.seqWithValue(g.seq,r.uniforms)}return r.uniformsList}function li(r,g){const I=be.get(r);I.outputColorSpace=g.outputColorSpace,I.batching=g.batching,I.batchingColor=g.batchingColor,I.instancing=g.instancing,I.instancingColor=g.instancingColor,I.instancingMorph=g.instancingMorph,I.skinning=g.skinning,I.morphTargets=g.morphTargets,I.morphNormals=g.morphNormals,I.morphColors=g.morphColors,I.morphTargetsCount=g.morphTargetsCount,I.numClippingPlanes=g.numClippingPlanes,I.numIntersection=g.numClipIntersection,I.vertexAlphas=g.vertexAlphas,I.vertexTangents=g.vertexTangents,I.toneMapping=g.toneMapping}function lr(r,g,I,C,w){g.isScene!==!0&&(g=mt),Pe.resetTextureUnits();const ce=g.fog,ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?g.environment:null,se=ne===null?D.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:it.workingColorSpace,pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,Ee=u.get(C.envMap||ge,pe),Le=C.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Fe=!!I.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),ve=!!I.morphAttributes.position,Oe=!!I.morphAttributes.normal,rt=!!I.morphAttributes.color;let $e=yt;C.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&($e=D.toneMapping);const Ye=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,_t=Ye!==void 0?Ye.length:0,Se=be.get(C),vt=x.state.lights;if(He===!0&&(at===!0||r!==J)){const nt=r===J&&C.id===k;V.setState(C,r,nt)}let We=!1,Vt=!1;C.version===Se.__version?Se.needsLights&&Se.lightsStateVersion!==vt.state.version||w.isBatchedMesh&&Se.batching===!1||!w.isBatchedMesh&&Se.batching===!0||w.isBatchedMesh&&Se.batchingColor===!0&&w._colorsTexture===null||w.isBatchedMesh&&Se.batchingColor===!1&&w._colorsTexture!==null||w.isInstancedMesh&&Se.instancing===!1||!w.isInstancedMesh&&Se.instancing===!0||w.isSkinnedMesh&&Se.skinning===!1||!w.isSkinnedMesh&&Se.skinning===!0||w.isInstancedMesh&&Se.instancingColor===!0&&w.instanceColor===null||w.isInstancedMesh&&Se.instancingColor===!1&&w.instanceColor!==null||w.isInstancedMesh&&Se.instancingMorph===!0&&w.morphTexture===null||w.isInstancedMesh&&Se.instancingMorph===!1&&w.morphTexture!==null||Se.envMap!==Ee||C.fog===!0&&Se.fog!==ce||Se.numClippingPlanes!==void 0&&(Se.numClippingPlanes!==V.numPlanes||Se.numIntersection!==V.numIntersection)||Se.vertexAlphas!==Le||Se.vertexTangents!==Fe||Se.morphTargets!==ve||Se.morphNormals!==Oe||Se.morphColors!==rt||Se.morphTargetsCount!==_t||Se.numLightProbeGrids!==oi(x.state.lightProbeGridArray)?We=!0:(Se.outputColorSpace!==se||Se.toneMapping!==$e)&&(Vt=!0):(We=!0,Se.__version=C.version);let gt=Se.currentProgram;(We===!0||Vt===!0)&&(gt=Vt===!0?sr(C,g,w,se,$e):tn(C,g,w),q&&C.isNodeMaterial&&q.onUpdateProgram(C,gt,Se));let _n=!1,Ot=!1,Wt=!1;const Ve=gt.getUniforms(),pt=Se.uniforms;if(fe.useProgram(gt.program)&&(_n=!0,Ot=!0,Wt=!0),C.id!==k&&(k=C.id,Ot=!0),_n||J!==r){fe.buffers.depth.getReversed()&&r.reversedDepth!==!0&&(r._reversedDepth=!0,r.updateProjectionMatrix()),Ve.setValue(M,"projectionMatrix",r.projectionMatrix),Ve.setValue(M,"viewMatrix",r.matrixWorldInverse);const ft=Ve.map.cameraPosition;ft!==void 0&&ft.setValue(M,ht.setFromMatrixPosition(r.matrixWorld)),je.logarithmicDepthBuffer&&Ve.setValue(M,"logDepthBufFC",2/(Math.log(r.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ve.setValue(M,"isOrthographic",r.isOrthographicCamera===!0),J!==r&&(J=r,Ot=!0,Wt=!0)}if(Se.needsLights&&(vt.state.sunShadowMap.length>0&&Ve.setValue(M,"sunShadowMap",vt.state.sunShadowMap,Pe),vt.state.directionalShadowMap.length>0&&Ve.setValue(M,"directionalShadowMap",vt.state.directionalShadowMap,Pe),vt.state.spotShadowMap.length>0&&Ve.setValue(M,"spotShadowMap",vt.state.spotShadowMap,Pe),vt.state.pointShadowMap.length>0&&Ve.setValue(M,"pointShadowMap",vt.state.pointShadowMap,Pe)),w.isSkinnedMesh){Ve.setOptional(M,w,"bindMatrix"),Ve.setOptional(M,w,"bindMatrixInverse");const nt=w.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),Ve.setValue(M,"boneTexture",nt.boneTexture,Pe))}w.isBatchedMesh&&(Ve.setOptional(M,w,"batchingTexture"),Ve.setValue(M,"batchingTexture",w._matricesTexture,Pe),Ve.setOptional(M,w,"batchingIdTexture"),Ve.setValue(M,"batchingIdTexture",w._indirectTexture,Pe),Ve.setOptional(M,w,"batchingColorTexture"),w._colorsTexture!==null&&Ve.setValue(M,"batchingColorTexture",w._colorsTexture,Pe));const Ct=I.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&W.update(w,I,gt),(Ot||Se.receiveShadow!==w.receiveShadow)&&(Se.receiveShadow=w.receiveShadow,Ve.setValue(M,"receiveShadow",w.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&g.environment!==null&&(pt.envMapIntensity.value=g.environmentIntensity),pt.dfgLUT!==void 0&&(pt.dfgLUT.value=Nd()),Ot){if(Ve.setValue(M,"toneMappingExposure",D.toneMappingExposure),Se.needsLights&&cr(pt,Wt),ce&&C.fog===!0&&ie.refreshFogUniforms(pt,ce),ie.refreshMaterialUniforms(pt,C,me,Me,x.state.transmissionRenderTarget[r.id]),Se.needsLights&&Se.numLightProbeGrids>0){const nt=E;let ft=0;for(const Nt of x.state.lightProbeGridArray)Nt.texture!==null&&(nt.textures[ft]=Nt.texture,nt.min[ft]=Nt.boundingBox.min,nt.max[ft]=Nt.boundingBox.max,nt.resolution[ft]=Nt.resolution,ft++);for(const Nt in nt)nt[Nt].length=ft;pt.probesSH.value=nt.textures,pt.probesMin.value=nt.min,pt.probesMax.value=nt.max,pt.probesResolution.value=nt.resolution}An.upload(M,si(Se),pt,Pe)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(An.upload(M,si(Se),pt,Pe),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ve.setValue(M,"center",w.center),Ve.setValue(M,"modelViewMatrix",w.modelViewMatrix),Ve.setValue(M,"normalMatrix",w.normalMatrix),Ve.setValue(M,"modelMatrix",w.matrixWorld),C.uniformsGroups!==void 0){const nt=C.uniformsGroups;for(let ft=0,Nt=nt.length;ft<Nt;ft++){const fi=nt[ft];xe.update(fi,gt),xe.bind(fi,gt)}}return gt}function cr(r,g){r.ambientLightColor.needsUpdate=g,r.lightProbe.needsUpdate=g,r.sunLights.needsUpdate=g,r.sunLightShadows.needsUpdate=g,r.directionalLights.needsUpdate=g,r.directionalLightShadows.needsUpdate=g,r.pointLights.needsUpdate=g,r.pointLightShadows.needsUpdate=g,r.spotLights.needsUpdate=g,r.spotLightShadows.needsUpdate=g,r.rectAreaLights.needsUpdate=g,r.hemisphereLights.needsUpdate=g}function fr(r){return r.isMeshLambertMaterial||r.isMeshToonMaterial||r.isMeshPhongMaterial||r.isMeshStandardMaterial||r.isShadowMaterial||r.isShaderMaterial&&r.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(r,g,I){const C=be.get(r);C.__autoAllocateDepthBuffer=r.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),be.get(r.texture).__webglTexture=g,be.get(r.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:I,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(r,g){const I=be.get(r);I.__webglFramebuffer=g,I.__useDefaultFramebuffer=g===void 0},this.setRenderTarget=function(r,g=0,I=0){ne=r,K=g,G=I;let C=null,w=!1,ce=!1;if(r){const se=be.get(r);if(se.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(M.FRAMEBUFFER,se.__webglFramebuffer),te.copy(r.viewport),Te.copy(r.scissor),we=r.scissorTest,fe.viewport(te),fe.scissor(Te),fe.setScissorTest(we),k=-1;return}else if(se.__webglFramebuffer===void 0)Pe.setupRenderTarget(r);else if(se.__hasExternalTextures)Pe.rebindTextures(r,be.get(r.texture).__webglTexture,be.get(r.depthTexture).__webglTexture);else if(r.depthBuffer){const Le=r.depthTexture;if(se.__boundDepthTexture!==Le){if(Le!==null&&be.has(Le)&&(r.width!==Le.image.width||r.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(r)}}const pe=r.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(ce=!0);const Ee=be.get(r).__webglFramebuffer;r.isWebGLCubeRenderTarget?(Array.isArray(Ee[g])?C=Ee[g][I]:C=Ee[g],w=!0):r.samples>0&&Pe.useMultisampledRTT(r)===!1?C=be.get(r).__webglMultisampledFramebuffer:Array.isArray(Ee)?C=Ee[I]:C=Ee,te.copy(r.viewport),Te.copy(r.scissor),we=r.scissorTest}else te.copy(Ce).multiplyScalar(me).floor(),Te.copy(Ke).multiplyScalar(me).floor(),we=ze;if(I!==0&&(C=$),fe.bindFramebuffer(M.FRAMEBUFFER,C)&&fe.drawBuffers(r,C),fe.viewport(te),fe.scissor(Te),fe.setScissorTest(we),w){const se=be.get(r.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+g,se.__webglTexture,I)}else if(ce){const se=g;for(let pe=0;pe<r.textures.length;pe++){const Ee=be.get(r.textures[pe]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+pe,Ee.__webglTexture,I,se)}}else if(r!==null&&I!==0){const se=be.get(r.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,se.__webglTexture,I)}k=-1};function ci(r){const g=be.get(r);return(g.__readFormat!==r.format||g.__readType!==r.type)&&(g.__readFormat=r.format,g.__readType=r.type,g.__formatReadable=je.textureFormatReadable(r.format),g.__typeReadable=je.textureTypeReadable(r.type)),g}this.readRenderTargetPixels=function(r,g,I,C,w,ce,ge,se=0){if(!(r&&r.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=be.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&ge!==void 0&&(pe=pe[ge],Array.isArray(pe)&&(pe=pe[0])),pe){fe.bindFramebuffer(M.FRAMEBUFFER,pe);try{const Ee=r.textures[se],Le=Ee.format,Fe=Ee.type;r.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+se);const ve=ci(Ee);if(ve.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}g>=0&&g<=r.width-C&&I>=0&&I<=r.height-w&&M.readPixels(g,I,C,w,ee.convert(Le),ee.convert(Fe),ce)}finally{const Ee=ne!==null?be.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(M.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(r,g,I,C,w,ce,ge,se=0){if(!(r&&r.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=be.get(r).__webglFramebuffer;if(r.isWebGLCubeRenderTarget&&ge!==void 0&&(pe=pe[ge],Array.isArray(pe)&&(pe=pe[0])),pe)if(g>=0&&g<=r.width-C&&I>=0&&I<=r.height-w){fe.bindFramebuffer(M.FRAMEBUFFER,pe);const Ee=r.textures[se],Le=Ee.format,Fe=Ee.type;r.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+se);const ve=ci(Ee);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,Oe),M.bufferData(M.PIXEL_PACK_BUFFER,ce.byteLength,M.STREAM_READ),M.readPixels(g,I,C,w,ee.convert(Le),ee.convert(Fe),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null);const rt=ne!==null?be.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(M.FRAMEBUFFER,rt);const $e=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await hr(M,$e,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,Oe),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,ce),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(Oe),M.deleteSync($e),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(r,g=null,I=0){const C=Math.pow(2,-I),w=Math.floor(r.image.width*C),ce=Math.floor(r.image.height*C),ge=g!==null?g.x:0,se=g!==null?g.y:0;Pe.setTexture2D(r,0),M.copyTexSubImage2D(M.TEXTURE_2D,I,0,0,ge,se,w,ce),fe.unbindTexture()},this.copyTextureToTexture=function(r,g,I=null,C=null,w=0,ce=0){let ge,se,pe,Ee,Le,Fe,ve,Oe,rt;const $e=r.isCompressedTexture?r.mipmaps[ce]:r.image;if(I!==null)ge=I.max.x-I.min.x,se=I.max.y-I.min.y,pe=I.isBox3?I.max.z-I.min.z:1,Ee=I.min.x,Le=I.min.y,Fe=I.isBox3?I.min.z:0;else{const Ve=Math.pow(2,-w);ge=Math.floor($e.width*Ve),se=Math.floor($e.height*Ve),r.isDataArrayTexture?pe=$e.depth:r.isData3DTexture?pe=Math.floor($e.depth*Ve):pe=1,Ee=0,Le=0,Fe=0}C!==null?(ve=C.x,Oe=C.y,rt=C.z):(ve=0,Oe=0,rt=0);const Ye=ee.convert(g.format),_t=ee.convert(g.type);let Se;g.isData3DTexture?(Pe.setTexture3D(g,0),Se=M.TEXTURE_3D):g.isDataArrayTexture||g.isCompressedArrayTexture?(Pe.setTexture2DArray(g,0),Se=M.TEXTURE_2D_ARRAY):(Pe.setTexture2D(g,0),Se=M.TEXTURE_2D),fe.activeTexture(M.TEXTURE0),fe.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,g.flipY),fe.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),fe.pixelStorei(M.UNPACK_ALIGNMENT,g.unpackAlignment);const vt=fe.getParameter(M.UNPACK_ROW_LENGTH),We=fe.getParameter(M.UNPACK_IMAGE_HEIGHT),Vt=fe.getParameter(M.UNPACK_SKIP_PIXELS),gt=fe.getParameter(M.UNPACK_SKIP_ROWS),_n=fe.getParameter(M.UNPACK_SKIP_IMAGES);fe.pixelStorei(M.UNPACK_ROW_LENGTH,$e.width),fe.pixelStorei(M.UNPACK_IMAGE_HEIGHT,$e.height),fe.pixelStorei(M.UNPACK_SKIP_PIXELS,Ee),fe.pixelStorei(M.UNPACK_SKIP_ROWS,Le),fe.pixelStorei(M.UNPACK_SKIP_IMAGES,Fe);const Ot=r.isDataArrayTexture||r.isData3DTexture,Wt=g.isDataArrayTexture||g.isData3DTexture;if(r.isDepthTexture){const Ve=be.get(r),pt=be.get(g),Ct=be.get(Ve.__renderTarget),nt=be.get(pt.__renderTarget);fe.bindFramebuffer(M.READ_FRAMEBUFFER,Ct.__webglFramebuffer),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let ft=0;ft<pe;ft++)Ot&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,be.get(r).__webglTexture,w,Fe+ft),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,be.get(g).__webglTexture,ce,rt+ft)),M.blitFramebuffer(Ee,Le,Ee+ge,Le+se,ve,Oe,ve+ge,Oe+se,M.DEPTH_BUFFER_BIT,M.NEAREST);fe.bindFramebuffer(M.READ_FRAMEBUFFER,null),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(w!==0||r.isRenderTargetTexture||be.has(r)){const Ve=be.get(r),pt=be.get(g);fe.bindFramebuffer(M.READ_FRAMEBUFFER,T),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,Z);for(let Ct=0;Ct<pe;Ct++)Ot?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Ve.__webglTexture,w,Fe+Ct):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ve.__webglTexture,w),Wt?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,pt.__webglTexture,ce,rt+Ct):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,pt.__webglTexture,ce),w!==0?M.blitFramebuffer(Ee,Le,Ee+ge,Le+se,ve,Oe,ve+ge,Oe+se,M.COLOR_BUFFER_BIT,M.NEAREST):Wt?M.copyTexSubImage3D(Se,ce,ve,Oe,rt+Ct,Ee,Le,ge,se):M.copyTexSubImage2D(Se,ce,ve,Oe,Ee,Le,ge,se);fe.bindFramebuffer(M.READ_FRAMEBUFFER,null),fe.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else Wt?r.isDataTexture||r.isData3DTexture?M.texSubImage3D(Se,ce,ve,Oe,rt,ge,se,pe,Ye,_t,$e.data):g.isCompressedArrayTexture?M.compressedTexSubImage3D(Se,ce,ve,Oe,rt,ge,se,pe,Ye,$e.data):M.texSubImage3D(Se,ce,ve,Oe,rt,ge,se,pe,Ye,_t,$e):r.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,ce,ve,Oe,ge,se,Ye,_t,$e.data):r.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,ce,ve,Oe,$e.width,$e.height,Ye,$e.data):M.texSubImage2D(M.TEXTURE_2D,ce,ve,Oe,ge,se,Ye,_t,$e);fe.pixelStorei(M.UNPACK_ROW_LENGTH,vt),fe.pixelStorei(M.UNPACK_IMAGE_HEIGHT,We),fe.pixelStorei(M.UNPACK_SKIP_PIXELS,Vt),fe.pixelStorei(M.UNPACK_SKIP_ROWS,gt),fe.pixelStorei(M.UNPACK_SKIP_IMAGES,_n),ce===0&&g.generateMipmaps===!0&&g.mipmapsAutoUpdate===!0&&M.generateMipmap(Se),fe.unbindTexture()},this.initRenderTarget=function(r){be.get(r).__webglFramebuffer===void 0&&Pe.setupRenderTarget(r)},this.initTexture=function(r){r.isCubeTexture?Pe.setTextureCube(r,0):r.isData3DTexture?Pe.setTexture3D(r,0):r.isDataArrayTexture||r.isCompressedArrayTexture?Pe.setTexture2DArray(r,0):Pe.setTexture2D(r,0),fe.unbindTexture()},this.resetState=function(){K=0,G=0,ne=null,fe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(n),t.unpackColorSpace=it._getUnpackColorSpace()}}const hn=`
  float hash(vec2 p) {
    vec3 h = fract(vec3(p.xyx) * .1031);
    h += dot(h, h.yzx + 33.33);
    return fract((h.x + h.y) * h.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 s = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), s.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), s.x), s.y);
  }

  float fbm(vec2 p) {
    mat2 swirl = mat2(.8, -.6, .6, .8);
    float sum = noise(p) * .56;
    p = swirl * p * 2.03 + 9.1;
    sum += noise(p) * .28;
    p = swirl * p * 2.07 + 13.6;
    sum += noise(p) * .11;
    return sum + noise(swirl * p * 2.1 + 3.8) * .05;
  }
`,ir=`
  uniform float uMatteWidth;

  // A fixed photographic projection in world space.
  vec2 matteUv(vec3 dir) {
    vec3 forward = normalize(vec3(0., .102, -1.));
    vec3 up = vec3(0., -forward.z, forward.y);
    float depth = max(dot(forward, dir), .15);
    return vec2(.5, .435) + vec2(dir.x / uMatteWidth, dot(up, dir) * 1.12) / depth;
  }

  vec2 softenMatteEdges(vec2 p) {
    vec2 d = p - .5;
    vec2 inner = vec2(.37, .392);
    vec2 room = .498 - inner;
    vec2 tail = max(abs(d) - inner, 0.);
    return .5 + sign(d) * (min(abs(d), inner) + room * (1. - exp(-tail / room)));
  }

  float seaMask(vec2 p) {
    float leftBank = .215 * (1. - smoothstep(-.03, .4, p.x));
    float rightBank = .055 + .19 * smoothstep(.60, 1.04, p.x);
    float shore = .320 - .027 * smoothstep(.60, .98, p.x);
    return smoothstep(max(leftBank, rightBank), max(leftBank, rightBank) + .061, p.y)
         * (1. - smoothstep(shore - .022, shore + .004, p.y));
  }
`,Sa=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,yd=`
  uniform float uTime;
  uniform float uAct;
  uniform sampler2D uPlate;
  uniform mat4 uCamera;
  uniform mat4 uProjectionInverse;
  uniform vec3 uSun;
  varying vec2 vUv;
  ${hn}
  ${ir}

  void main() {
    vec4 projected = uProjectionInverse * vec4(vUv * 2. - 1., 1., 1.);
    vec3 dir = normalize((uCamera * vec4(projected.xyz, 0.)).xyz);
    vec2 p = softenMatteEdges(matteUv(dir));
    float water = seaMask(p);
    float ripple = noise(vec2(p.x * 32., p.y * 220.) + vec2(uTime * .13, -uTime * 2.1));
    vec2 vibration = vec2((ripple - .5) * .0036, sin(p.y * 200. + p.x * 29. + uTime * 1.6) * .0016);
    vec3 plate = texture2D(uPlate, clamp(p + vibration * water, .001, .999)).rgb;

    float facing = max(dot(normalize(uSun - cameraPosition), dir), 0.);
    float warmth = pow(facing, 13.) * smoothstep(.27, .7, p.y);
    float breath = .87 + .13 * sin(uTime * .37 + 1.5);
    float mist = fbm(p * vec2(9., 25.) + vec2(-uTime * .039, uTime * .014));
    plate += vec3(.026, .008, .004) * warmth * mist * breath;
    plate += vec3(.032, .062, .068) * pow(mist, 2.) * exp(-abs(p.y - .322) * 27.) * smoothstep(.49, .88, p.x);
    plate *= mix(vec3(1.), vec3(.79, .94, 1.09), smoothstep(.05, 1.02, uAct) * .76);
    plate += vec3(.043, .020, .011) * pow(facing, 7.) * smoothstep(1., 2., uAct) * smoothstep(.30, .67, p.y);
    gl_FragColor = vec4(plate, 1.);
  }
`,Fd=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`,Od=`
  uniform float uTime;
  uniform float uAct;
  varying vec2 vUv;
  ${hn}

  float angularDistance(float a, float b) {
    return abs(atan(sin(a - b), cos(a - b)));
  }

  float ribbon(float angle, float radius, float center, float length, float height, float thread) {
    float a = angularDistance(angle + thread * .13, center);
    float phase = clamp(a / length, 0., 1.);
    // sin() dips just below zero at phase 1, and pow() of a negative is NaN on some GPUs.
    float arch = .012 + height * pow(max(sin(phase * 3.141593), 0.), 1.17);
    float width = .003 + phase * .009;
    return exp(-abs(radius - arch) / width) * (1. - smoothstep(.7, 1., phase)) * smoothstep(.01, .09, phase);
  }

  void main() {
    vec2 p = (vUv - .5) * 4.1;
    float radius = length(p);
    float emergence = smoothstep(1.03, 2., uAct);
    if (radius > 2.025 || radius < mix(.970, .81, emergence)) discard;

    vec2 dir = p / radius;
    float angle = atan(p.y, p.x);
    float tide = uTime * .13;
    float eddy = fbm(dir * 15. + vec2(tide * .7, -tide * .42));
    float distance = radius - 1.;
    float ragged = distance + (eddy - .48) * .019 + sin(angle * 61. + tide * 2.) * .0019;
    float delta = max(ragged, 0.);
    vec2 curl = vec2(cos(angle - delta * 1.9), sin(angle - delta * 1.9));
    float plume = fbm(curl * 11. + dir * delta * 17. + vec2(-tide, tide * .43));
    float fibers = fbm(curl * 43. + dir * delta * 26. + vec2(tide * 2.4, tide));
    float stream = fbm(curl * 106. + dir * vec2(delta * 70., delta * 43.) + vec2(0., -tide * 2.));
    float filament = pow(clamp(1. - abs(fibers - .53) * 2.9, 0., 1.), 4.);
    float k1 = exp(-angularDistance(angle, -2.40) * 5.8);
    float k2 = exp(-angularDistance(angle, .85) * 4.9);
    float k3 = exp(-angularDistance(angle, -.42) * 4.1);
    float detail = .37 + .63 * eddy;
    float activity = .8 + .34 * sin(angle * 3. + .55) + .16 * sin(angle * 7. + tide * .3);
    float crescent = .18 + 1.85 * pow(.5 + .5 * cos(angle - 1.62), 4.);
    activity *= mix(1., crescent, smoothstep(1.04, 2., uAct) * .65);
    float clearDisk = smoothstep(-.012, .012, distance);

    float rim = exp(-abs(ragged - .009) / (.006 + eddy * .006)) * activity;
    float flame = exp(-delta / (.027 + .052 * pow(plume, 2.) + .025 * k1)) * clearDisk;
    float streak = exp(-delta / (.045 + .23 * pow(plume, 2.) + .11 * k2)) * clearDisk;
    float cloud = exp(-delta / (.10 + .14 * plume + .060 * k1)) * clearDisk;
    float cloudTexture = pow(plume * .66 + stream * .34, 3.);
    float lobes = .36 + 1.3 * k1 + .68 * k2 + .76 * k3;
    float arch = ribbon(angle, delta, -2.34, .39, .142, sin(tide + .6))
               + ribbon(angle, delta, -2.25, .48, .091, cos(tide * .72))
               + ribbon(angle, delta, .75, .41, .105, cos(tide) * .63)
               + ribbon(angle, delta, -.48, .27, .060, cos(tide) * .33);
    arch *= pow(eddy * .5 + stream * .5, 1.7) * clearDisk;

    vec3 color = vec3(1.72, .81, .39) * rim * detail * .94;
    color += vec3(1.12, .238, .059) * flame * (filament * .9 + .6 * plume) * activity * .84;
    color += vec3(.75, .103, .023) * streak * filament * (stream * .38 + .24) * lobes * activity;
    color += vec3(.45, .067, .034) * cloud * cloudTexture * lobes * 1.35;
    color += vec3(1.21, .22, .051) * arch * .59;
    color += vec3(.027, .0076, .006) * exp(-delta * 2.8) * clearDisk * activity;
    float flare = exp(-pow(angularDistance(angle, -2.34) * 38., 2.) - pow((delta - .021) * 65., 2.));
    color += vec3(1.5, .65, .25) * flare * (.59 + .23 * sin(tide * 2. + 2.));
    float photosphere = (1. - smoothstep(.994, 1.004, radius)) * emergence;
    float granules = fbm(p * 190. + vec2(tide * 2.6, -tide));
    float surface = smoothstep(.80, 1.01, radius) * (.66 + .54 * granules);
    color += vec3(2.5, 1.06, .43) * photosphere * surface;
    color *= (1. - smoothstep(1.66, 2.02, radius)) * (.96 + .04 * sin(tide * 2.6 + 1.2));
    gl_FragColor = vec4(color, 1.);
  }
`,Bd=`
  varying vec3 vSurface;
  varying vec3 vWorld;
  varying vec3 vNormalWorld;
  void main() {
    vSurface = position;
    vWorld = (modelMatrix * vec4(position, 1.)).xyz;
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.);
  }
`,Gd=`
  uniform float uTime;
  uniform float uAct;
  varying vec3 vSurface;
  varying vec3 vWorld;
  varying vec3 vNormalWorld;
  ${hn}
  void main() {
    vec3 surface = normalize(vSurface);
    vec2 p = surface.xy * 5.5 + surface.z * vec2(1.7, -2.2);
    float ground = fbm(p + vec2(fbm(p * 2.1), fbm(p * 1.6 - 2.5)) * 1.9);
    float faults = pow(1. - abs(fbm(p * 1.68 + ground) - .48) * 1.75, 12.);
    float distanceToLimb = abs(dot(normalize(cameraPosition - vWorld), normalize(vNormalWorld)));
    float rim = pow(max(1. - distanceToLimb, 0.), 6.);
    float bounce = smoothstep(-.75, .6, surface.y * .8 - surface.x * .3 + (ground - .5) * 1.3);
    vec3 color = vec3(.0038, .0043, .0057) + vec3(.0076, .0043, .0041) * ground * (rim + bounce * .62);
    color += vec3(.002, .0027, .0048) * faults * (.7 - ground * .5);
    color += vec3(.018, .006, .004) * rim * bounce * (.65 + uAct * .08);
    gl_FragColor = vec4(color, 1.);
  }
`,ar=`
  float waves(vec2 p, float t) {
    return .115 * sin(dot(p, vec2(.49, .89)) + t * 1.05)
         + .059 * sin(dot(p, vec2(-.76, 1.62)) + t * 1.39)
         + .027 * sin(dot(p, vec2(.35, 3.43)) + t * 1.91)
         + .014 * sin(dot(p, vec2(-2.22, 4.32)) - t * 2.31);
  }
`,Hd=`
  uniform float uTime;
  varying vec3 vWorld;
  ${ar}
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.);
    world.y += waves(world.xz, uTime);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Vd=`
  uniform float uTime;
  uniform float uAct;
  uniform vec3 uSun;
  varying vec3 vWorld;
  ${hn}
  ${ir}
  ${ar}

  void main() {
    vec3 ray = normalize(vWorld - cameraPosition);
    float water = seaMask(softenMatteEdges(matteUv(ray)));
    if (water < .004) discard;
    vec2 p = vWorld.xz;
    float height = waves(p, uTime);
    vec2 g = vec2(waves(p + vec2(.079, 0.), uTime), waves(p + vec2(0., .079), uTime)) - height;
    float raster = smoothstep(.0, .51, length(fwidth(p)));
    float chop = noise(p * vec2(1.8, 8.) + vec2(0., uTime * 2.2));
    float chop2 = noise(p * vec2(3.3, 5.) + vec2(uTime * .53, uTime * 1.3));
    float distanceScale = 1. - .76 * raster;
    vec3 n = normalize(vec3(-g.x * 6. - (chop - .5) * .12 * distanceScale,
                            1., -g.y * 6. - (chop2 - .5) * .19 * distanceScale));
    vec3 source = normalize(vec3(uSun.x - vWorld.x, 6.9, uSun.z - vWorld.z));
    vec3 halfVector = normalize(source - ray);
    float reflection = pow(max(dot(n, halfVector), 0.), 170.);
    float caustic = pow(max(dot(n, halfVector), 0.), 36.);
    float crest = smoothstep(.25, .9, chop * .62 + chop2 * .38);
    float glint = mix(crest, .38, raster) * (1. - smoothstep(125., 203., length(p)));
    vec3 color = vec3(.50, .119, .038) * reflection * glint * (.61 + .22 * uAct);
    color += vec3(.103, .034, .020) * caustic * (.2 + glint * .55);
    float mirroredSky = pow(max(dot(n, normalize(vec3(-.2, 1., .18))), 0.), 28.);
    color += vec3(.024, .053, .074) * mirroredSky * glint * (.7 + .30 * uAct);
    gl_FragColor = vec4(color, water * .88);
  }
`,Wd=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute vec4 aData;
  varying vec2 vStyle;

  void main() {
    vec3 p = position;
    float drift = uTime * (.14 + aData.z * .16);
    p.x += sin(drift + aData.y) * 1.46;
    p.y += sin(drift * .62 + aData.y * 2.) * .95;
    p.z += cos(drift * .55 + aData.y) * .6;
    vec4 viewPos = modelViewMatrix * vec4(p, 1.);
    float viewDepth = max(-viewPos.z, .1);
    gl_Position = projectionMatrix * viewPos;
    gl_PointSize = clamp((48. * aData.x) / viewDepth, .9, 7.2) * uPixelRatio;
    vStyle = vec2(aData.z, aData.w * (.69 + .31 * sin(aData.y * 4. + uTime * (1.2 + aData.z))) * smoothstep(1., 4.5, viewDepth));
  }
`,kd=`
  varying vec2 vStyle;
  void main() {
    vec2 p = gl_PointCoord * 2. - 1.;
    float d = dot(p * vec2(1., .95), p * vec2(1., .95));
    if (d > 1.) discard;
    float glow = (exp(-d * 4.2) * .40 + exp(-d * 12.) * .6) * (1. - smoothstep(.72, 1., d));
    vec3 tint = mix(vec3(.25, .38, .44), vec3(1.15, .29, .096), step(.31, vStyle.x));
    gl_FragColor = vec4(tint, glow * vStyle.y);
  }
`,zd=`
  uniform sampler2D uScene;
  uniform vec2 uTexel;
  uniform float uTime;
  varying vec2 vUv;
  ${hn}

  void main() {
    vec3 color = texture2D(uScene, vUv).rgb;
    vec3 spread = vec3(0.);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * .785398;
      vec2 offset = vec2(cos(a), sin(a)) * uTexel;
      spread += max(texture2D(uScene, vUv + offset * 4.).rgb - .32, 0.) * .018;
      spread += max(texture2D(uScene, vUv + offset * 13.).rgb - .49, 0.) * .014;
    }
    color += spread;
    float highlight = max(max(color.r, color.g), color.b);
    color /= 1. + max(0., highlight - .65) * .46;
    vec2 edge = abs(vUv - .5) * vec2(1.38, 1.19);
    color *= 1. - smoothstep(.36, 1., length(edge)) * .39;
    float grain = hash(gl_FragCoord.xy + floor(uTime * 17.) * 51.27) - .5;
    color = max(vec3(0.), color + grain * (.0023 + .009 * sqrt(max(highlight, 0.))));
    gl_FragColor = vec4(color, 1.);
    #include <colorspace_fragment>
  }
`,rn=[{camera:[0,3.13,21],look:[0,5.28,0],sun:[11.7,10.1,-28],radius:8.15},{camera:[-1.6,1.74,16],look:[1,3.25,0],sun:[12.1,9.5,-28],radius:8.35},{camera:[.55,5.13,20],look:[2.4,8.3,0],sun:[13.1,13.2,-28],radius:8.9}],En=Jn.clamp,Ea=Jn.lerp,Xd="./art/";function rr(e){return()=>(e=1664525*e+1013904223>>>0,e/4294967296)}function $t(e,n,t,i={}){return new qt({vertexShader:e,fragmentShader:n,uniforms:t,...i})}function qd(e){const t=new Float32Array(1800),i=new Float32Array(600*4),l=rr(1809);for(let m=0;m<600;m++){const N=m<174,A=m*3,B=m*4;t[A]=(l()-.5)*(N?42:87)+(N?7:12),t[A+1]=N?.15+l()**1.7*10:l()*29-.2,t[A+2]=N?-14+l()*33:-47+l()*30,i[B]=.25+l()**3.1*1.4,i[B+1]=l()*Math.PI*2,i[B+2]=l(),i[B+3]=(N?.45:.65)*(.17+l()**1.6*.68)}const s=new Zn;s.setAttribute("position",new Rn(t,3)),s.setAttribute("aData",new Rn(i,4));const d=new Ho(s,$t(Wd,kd,e,{transparent:!0,blending:dn,depthWrite:!1}));return d.renderOrder=5,d}function Kd(){const n=rr(49172),t=new yo(1,1),i=t.attributes.position,l=new Float32Array(i.count*3);for(let A=0;A<i.count;A++){const B=i.getX(A),U=i.getY(A),S=i.getZ(A),_=1+.24*Math.sin(17.7*B+7.1*U+10.8*S);i.setXYZ(A,B*_+.16*U,U*_,S*_);const R=.045+.088*Math.abs(Math.sin(Math.floor(A/3)*.793));l.set([R*.89,R*.87,R],A*3)}t.computeVertexNormals(),t.setAttribute("color",new Rn(l,3));const s=new Fo(t,new Oo({vertexColors:!0,flatShading:!0,roughness:.78,metalness:.23}),74);s.instanceMatrix.setUsage(Bo),s.frustumCulled=!1;const d=Array.from({length:74},(A,B)=>{const U=B<8,S=U?[2.56,1.02,.38,-1.97,-.82,2.7,-1.13,.52][B]:n()*Math.PI*2,_=(U?12.7:9.9)+n()**.66*12.5,R=U?.12+n()*.22:.013+n()**3.8*.16;return{x:_*Math.cos(S),y:_*Math.sin(S)*.56-1.3,z:8+n()*21-(U?8:0),scale:new Ge(R*(1.1+n()*.7),R*(.39+n()*1.1),R),angle:S,drift:.14+n()*.33}}),m=new Go;function N(A,B,U){for(let S=0;S<d.length;S++){const _=d[S],R=B*_.drift+_.angle;m.position.set(A.x+_.x+Math.cos(R*.53)*(.5+U*.18),Math.max(.18,A.y+_.y+Math.sin(R)*(.42+U*.09)),A.z+_.z+Math.sin(R*.72)*.63),m.rotation.set(R*.45,R*.31,_.angle+R*.29),m.scale.copy(_.scale),m.updateMatrix(),s.setMatrixAt(S,m.matrix)}s.instanceMatrix.needsUpdate=!0}return{debris:s,update:N}}async function $d(e,{reducedMotion:n,onError:t}){const i=new Id({canvas:e,antialias:!1,alpha:!1,powerPreference:"high-performance"}),l=new Qi,s=new Mn(43,1,.08,360),d=new Cn(2,2),m=new Qi,N=new wo,A=i.extensions.has("EXT_color_buffer_float"),B=new Lt(1,1,{type:A?Ut:Pt,minFilter:Tt,magFilter:Tt}),U=new bt(d,$t(Sa,zd,{uScene:{value:B.texture},uTexel:{value:new dt(1,1)},uTime:{value:0}},{depthTest:!1,depthWrite:!1}));U.frustumCulled=!1,m.add(U);let S;try{S=await new Do().loadAsync(Xd+"volcanic-coast.webp")}catch(Re){throw i.dispose(),B.dispose(),d.dispose(),U.material.dispose(),Re}S.colorSpace=xa,S.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy());const _={value:0},R={value:0},F={value:new Ge(...rn[0].sun)},f={value:1.61},c={value:1},v=new bt(d,$t(Sa,yd,{uPlate:{value:S},uCamera:{value:s.matrixWorld},uProjectionInverse:{value:s.projectionMatrixInverse},uTime:_,uAct:R,uSun:F,uMatteWidth:f},{depthTest:!1,depthWrite:!1}));v.frustumCulled=!1,v.renderOrder=-10,l.add(v);const L=new bt(d,$t(Fd,Od,{uTime:_,uAct:R},{transparent:!0,blending:dn,depthWrite:!1}));L.renderOrder=1,l.add(L);const E=new bt(new Uo(1,112,80),$t(Bd,Gd,{uTime:_,uAct:R}));l.add(E);const b=new bt(new Cn(405,245,180,125),$t(Hd,Vd,{uTime:_,uAct:R,uSun:F,uMatteWidth:f},{transparent:!0,blending:dn,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.set(0,0,-89),b.renderOrder=2,l.add(b);const x=Kd(),o=new No(16746597,335,95,1.8);l.add(x.debris,o,new Io(8952750,3547170,1.12)),l.add(qd({uTime:_,uPixelRatio:c}));const p=new Ge,Y=new Ge,D=new Ge,y=new Ge(...rn[0].look),q=new Ge,$=new dt,T=new dt,Z=new dt;let K=null,G=0,ne=rn[0].radius,k=!n,J=0,te=0,Te=!1,we=1,z=!1,he=!1;s.position.set(...rn[0].camera);function _e(){const{clientWidth:Re,clientHeight:He}=e;if(Re<1||He<1)return;we=Re/He,s.aspect=we,s.updateProjectionMatrix(),f.value=1.61*Math.max(1,we/1.83),c.value=Math.min(window.devicePixelRatio||1,1.65,Math.sqrt(22e5/(Re*He))),i.setPixelRatio(c.value),i.setSize(Re,He,!1);const at=Math.max(1,Math.floor(Re*c.value)),ke=Math.max(1,Math.floor(He*c.value));B.setSize(at,ke),U.material.uniforms.uTexel.value.set(1/at,1/ke),z=!0}function Me(Re,He=!1){if(!z||Te)return;const at=rn[G],ke=En((1.29-we)/.64,0,1),ht=He||!k?1:1-Math.exp(-Re*1.58),Qe=_.value,mt=k?1:0;R.value=Ea(R.value,G,ht),$.lerp(T,He||!k?1:1-Math.exp(-Re*5)),p.set(...at.camera),p.x+=Math.sin(Qe*.17)*.18*mt+$.x*2.8,p.y+=(Math.cos(Qe*.27)-1)*.14*mt+$.y*1.5,s.position.lerp(p,ht),Y.set(...at.look),Y.x+=ke*(5.1-G*.63)-$.x*2.4,Y.y-=ke*2.85-$.y*1.62,y.lerp(Y,ht),s.lookAt(y),s.updateMatrixWorld(),D.set(...at.sun),D.y+=Math.sin(Qe*.24)*.12*mt,F.value.lerp(D,ht),ne=Ea(ne,at.radius*(1-ke*.14),ht);const St=s.position.distanceTo(F.value),Et=ne/Math.sqrt(1-(ne/St)**2);L.position.copy(F.value),L.scale.setScalar(Et*2.05),L.lookAt(s.position);const M=Jn.smoothstep(R.value,1.03,2);q.set(-.043,-.108,0).multiplyScalar(ne*M).applyQuaternion(L.quaternion),E.position.copy(F.value).add(q),E.rotation.y=Qe*.023,E.scale.setScalar(ne*(1+M*.027)),x.update(F.value,Qe,R.value),o.position.copy(F.value),o.position.x+=2,o.position.y-=3,o.position.z+=8,U.material.uniforms.uTime.value=k?Qe:0,i.setRenderTarget(B),i.render(l,s),i.setRenderTarget(null),i.render(m,N)}function me(Re){const He=J?En((Re-J)/1e3,0,.05):0;J=Re,k&&(_.value+=He),Me(He),te=requestAnimationFrame(me)}function ye(Re){G=Re,T.set(0,0),k||Me(0,!0)}function ut(Re,He){T.x=En(T.x+Re,-.85,.85),T.y=En(T.y+He,-.68,.68),k||Me(0,!0)}function Ce(Re){K!==null||Re.button>0||(K=Re.pointerId,Z.set(Re.clientX,Re.clientY),e.setPointerCapture(Re.pointerId),he=!0,e.classList.add("is-dragging"))}function Ke(Re){!he||Re.pointerId!==K||(ut((Re.clientX-Z.x)/240,-(Re.clientY-Z.y)/210),Z.set(Re.clientX,Re.clientY))}function ze(Re){Re.pointerId===K&&(K=null,he=!1,e.classList.remove("is-dragging"))}e.addEventListener("pointerdown",Ce),e.addEventListener("pointermove",Ke),e.addEventListener("lostpointercapture",ze),e.addEventListener("webglcontextlost",Re=>{Re.preventDefault(),Te=!0,e.classList.remove("is-live"),t("The 3D renderer paused.")}),e.addEventListener("webglcontextrestored",()=>{Te=!1,_e(),Me(0,!0),e.classList.add("is-live"),t("")}),new ResizeObserver(()=>{_e(),Me(0,!0)}).observe(e);function Ue(){cancelAnimationFrame(te),J=0,!document.hidden&&k&&(te=requestAnimationFrame(me))}return document.addEventListener("visibilitychange",Ue),_e(),Me(0,!0),e.classList.add("is-live"),Ue(),{setChapter:ye,nudge:ut,setMotionPreference(Re){k=!Re,Me(0,!0),Ue()}}}export{$d as createWorld};

// lake.js: the sky and its dead moon, the black mirror beneath it, and the antlers that grow until they hold it.
(function (M) {
  'use strict';
  const { clamp, lerp, smooth, V3, U } = M, TAU = Math.PI * 2;

  // ---------- sky ----------
  M.skyU = { uMoonFill: { value: 0 }, uMoonR: { value: 0.105 }, uHills: { value: 0 }, uStars: { value: 1 }, uMoonAt: { value: V3(0, 0.25, -1).normalize() } };
  M.buildSky = () => {
    const m = M.mesh(new THREE.SphereGeometry(900, 48, 32), M.mat({
      side: THREE.BackSide, depthWrite: false, uniforms: M.skyU,
      vs: /* glsl */ `varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.); gl_Position=p.xyww*vec4(1.,1.,.999999,1.); }`,
      fs: /* glsl */ `uniform float uMoonFill,uMoonR,uHills,uStars; uniform vec3 uMoonAt; varying vec3 vD;
      float stars(vec3 d,float f,float keep){ vec3 q=d*f; float w=max(.045,length(fwidth(q))*.6); vec3 i=floor(q), r=hash33(i); if(r.x>keep) return 0.; vec3 c=fract(q)-.5-(r.yzx-.5)*.6; float l=length(c); float tw=.7+.3*sin(uClock*(1.+r.y*3.)+r.z*50.); return smoothstep(w,0.,l)*tw*(.25+r.z*r.z*1.6); }
      float craters(vec3 n){ float maria=smoothstep(.40,.64,texture(uNoise,n*.21+.13).r*.6+texture(uNoise,n*.47).g*.28+texture(uNoise,n*1.1).a*.12), c=texture(uNoise,n*.85+.31).b, d=texture(uNoise,n*2.3).b; float rim=smoothstep(.10,.17,c)*smoothstep(.27,.17,c), pit=smoothstep(.15,.05,c); float rays=0.; vec3 rc=normalize(vec3(-.22,-.62,.75)); float rd=length(n-vec3(3.7,1.2,.4)-rc); rays=exp(-rd*2.6)*(.55+.45*sin(atan(n.y-1.2-rc.y,n.x-3.7-rc.x)*11.+texture(uNoise,n).r*9.)); return .90-.36*maria+(.07*rim-.07*pit)*(1.-.6*maria)+.05*(d-.4)+.13*(texture(uNoise,n*1.7).a-.5)+.16*rays; }
      void main(){
        vec3 d=normalize(vD); float up=max(d.y,0.), lit=uMoonFill;
        vec3 c=mix(vec3(.0105,.021,.030),vec3(.0018,.0032,.0085),pow(up,.42)); c+=vec3(.004,.010,.012)*exp(-up*7.);
        // milky way
        vec3 ax=normalize(vec3(.55,.62,-.42)); float b=dot(d,ax), mw=exp(-b*b*11.); float cl=texture(uNoise,d*1.1).r*.6+texture(uNoise,d*2.7).g*.4; mw*=smoothstep(.32,.72,cl); 
        float dim=1.-.6*lit; c+=lit*mix(vec3(.013,.021,.031),vec3(.004,.007,.014),pow(up,.5)); c+=vec3(.0125,.0135,.021)*mw*uStars*dim*1.4;
        float st=stars(d,95.,.10+mw*.12)*1.0+stars(d,190.,.09+mw*.22)*.34+stars(d,38.,.035)*2.2; c+=mix(vec3(1.,.86,.7),vec3(.72,.84,1.),hash12(floor(d.xy*95.)))*st*.5*uStars*dim*smoothstep(0.,.12,d.y);
        // the moon: a dead disc with a cold ring, until the branches reach it
        vec3 R=normalize(cross(uMoonAt,vec3(0.,1.,0.))),T=cross(R,uMoonAt); float mz=dot(d,uMoonAt); vec2 q=vec2(dot(d,R),dot(d,T))/sin(uMoonR); float r=length(q);
        float ang=acos(clamp(mz,-1.,1.))/uMoonR;
        if(mz>0.){
          float disc=1.-smoothstep(.992,1.004,r); vec3 n=vec3(q,sqrt(max(0.,1.-r*r))); float k=craters(n+vec3(3.7,1.2,.4));
          float edge=(1.-r)+(texture(uNoise,vec3(q*.33,.2)).r-.5)*.62; float f=smoothstep(edge-.05,edge+.09,lit*1.42-.12)*step(.001,lit), hot=exp(-pow((edge-(lit*1.42-.12))*8.,2.))*step(.001,lit)*(1.-smoothstep(.85,1.,lit));
          vec3 dead=vec3(.0035,.0052,.0085)*k*(.35+.65*n.z), alive=vec3(1.,.93,.80)*pow(k,2.6)*(.9+.35*n.z)*1.55; vec3 mc=mix(dead,alive,f)+vec3(1.,.72,.38)*hot*3.5;
          c=mix(c*(1.-smoothstep(1.6,.95,ang)*.35),mc,disc);
          float corona=exp(-max(0.,r-1.)*30.)*(1.-disc)*(.75+.5*texture(uNoise,vec3(normalize(q+1e-5)*1.3,uClock*.01)).r); c+=vec3(.085,.125,.16)*corona*(1.-lit)*.9;
          c+=vec3(1.,.82,.58)*lit*(1.-disc)*(.30*exp(-(ang-1.)*3.2)+.055*exp(-(ang-1.)*.8)+.012*exp(-(ang-1.)*.25));
        }
        // high thin cloud
        float hz=1./(max(d.y,.02)+.16); vec2 cu=d.xz*hz; float cn=texture(uNoise,vec3(cu*.09+uClock*.0011,.1)).r*.62+texture(uNoise,vec3(cu*.31+uClock*.002,.5)).g*.38; float cv=smoothstep(.52,.78,cn)*smoothstep(.02,.2,d.y);
        float disc2=mz>0.?1.-smoothstep(.98,1.02,r):0.; float near=exp(-max(ang-1.,0.)*.5);
        c=mix(c,vec3(.0045,.0075,.0115)+vec3(1.,.84,.62)*lit*(.015+.16*near),cv*.5*(1.-disc2*(.25+.6*lit)));
        // far hills, only seen across the lake
        if(uHills>0.){ float az=atan(d.x,-d.z); for(int i=0;i<2;i++){ float fi=float(i), h=(.085-.03*fi)+.055*(texture(uNoise,vec3(az*.42+fi*.4,.3+fi*.21,.6)).r-.5)*2.+.012*(texture(uNoise,vec3(az*2.6,fi*.3,.2)).a-.5); float a=smoothstep(h+.0015,h-.0015,d.y); vec3 hc=mix(vec3(.0062,.0125,.0175),vec3(.0045,.0092,.0125),fi)+vec3(1.,.8,.58)*lit*(.020-.006*fi)*exp(-abs(az)*1.1); hc+=vec3(.010,.018,.021)*smoothstep(h,0.,d.y)*(1.+2.*lit); c=mix(c,hc,a*uHills); } }
        gl_FragColor=vec4(c,1.);
      }`,
    }), -10);
    return m;
  };

  // ---------- water ----------
  M.waterU = { tRefl: { value: null }, uReflM: { value: new THREE.Matrix4() } };
  const waterMat = () => M.mat({
    uniforms: { ...M.waterU, uHoof: U.uHoof },
    vs: /* glsl */ `varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,
    fs: /* glsl */ `uniform sampler2D tRefl; uniform mat4 uReflM; uniform vec4 uHoof[14]; varying vec3 vP;
    void main(){
      vec3 V=cameraPosition-vP; float dist=length(V); V/=dist; vec2 g=vec2(0.); vec3 glow=vec3(0.);
      float near=1./(1.+dist*.045);
      for(int i=0;i<2;i++){ float f=i==0?.23:.71; vec3 q=vec3(vP.xz*f+uClock*(i==0?.018:-.03),uClock*.02+float(i)*.4); g+=(vec2(texture(uNoise,q).r,texture(uNoise,q+.37).g)-.5)*(i==0?.010:.0065); }
      for(int i=0;i<14;i++){ vec2 e=vP.xz-uHoof[i].xy; float a=uT-uHoof[i].z; if(a<0.||a>9.) continue; float d=length(e)+1e-4, R=a*.95+.05, amp=uHoof[i].w*exp(-a*.55)/(1.+d*.5); vec2 n=e/d; float k=d-R;
        g+=n*cos(k*26.)*exp(-k*k*14.)*amp*.13; float k2=d-R*.62; g+=n*cos(k2*34.)*exp(-k2*k2*22.)*amp*.06;
        glow+=(exp(-k*k*190.)*.55+exp(-k2*k2*260.)*.25+exp(-k*k*9.)*.05)*exp(-a*.85)*uHoof[i].w*vec3(1.,.77,.48)+exp(-d*d*9.)*exp(-a*1.6)*.35*uHoof[i].w*vec3(1.,.8,.55); }
      { vec2 e=vP.xz-uWave.xy; float d=length(e)+1e-4,k=d-uWave.z; g+=e/d*sin(k*1.5)*exp(-k*k*.02)*uWave.w*.035; glow+=uWaveC*uWave.w*(exp(-k*k*.35)*.55+exp(-k*k*.01)*.05); }
      g*=near*1.0+.12;
      vec4 c=uReflM*vec4(vP,1.); vec2 uv=c.xy/c.w; vec2 off=g*vec2(1.3,2.2)*(.35+.65*sat(V.y*2.+.2));
      vec3 r=texture2D(tRefl,uv+off).rgb; r=mix(r,(texture2D(tRefl,uv+off*1.35+vec2(0.,.0012)).rgb+texture2D(tRefl,uv+off*.7-vec2(0.,.0012)).rgb)*.5,.5);
      float F=mix(.30,.94,pow(1.-sat(V.y),2.2)); vec3 col=r*F*vec3(.90,.97,1.)+vec3(.0006,.0016,.0024);
      vec3 L=uAntP-vP; col+=antlerLight(dot(L,L))*.0045; col+=glow*.85;
      if(uMoonC.x>.001){ float gl=0.; for(int i=0;i<3;i++){ float f=.9*pow(2.3,float(i)); vec3 q=vec3(vP.x*f,vP.z*f*.55,uClock*.10*(1.+float(i))); vec2 s=(vec2(texture(uNoise,q*.5).a,texture(uNoise,q*.5+.41).a)-.5)*vec2(.30,.62)*(.35+.65*sat(dist*.03)); vec3 n=normalize(vec3(s.x,1.,s.y)); gl+=pow(sat(dot(reflect(-V,n),uMoonD)),420.); } col+=uMoonC*gl*.95*(.4+.6*sat(dist*.05)); }
      gl_FragColor=vec4(aerial(col,vP),1.);
    }`,
  });

  M.petalShape = (g) => { // rounded, cupped, notched at the lip
    const p = [0, 0, 0], ix = [], n = 14; for (let i = 0; i < n; i++) { const a = (i / n) * TAU, s = Math.sin(a), c = Math.cos(a), w = 0.66 * (1 - 0.38 * Math.max(0, -c)), z = c * (1 - 0.16 * Math.exp(-s * s * 30) * (c > 0 ? 1 : 0)); p.push(s * w, 0.34 * s * s * w + 0.16 * z * z, z); ix.push(0, 1 + i, 1 + ((i + 1) % n)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  };

  // ---------- the tree of light ----------
  // Grows out of the antlers' own tines (tips: world-space, at the pose where growth begins) and closes around the
  // moon as seen from `eye`. Every vertex knows how far along the growth it is.
  M.buildSkyTree = (tips, eye, moonDir, moonR) => {
    const r = M.rng(4242), sink = new M.TubeSink(), leaves = [], zP = -2.5;
    const D = eye.z - zP, cy = eye.y + (D * moonDir.y) / -moonDir.z, R = (D / Math.cos(Math.asin(moonDir.y))) * Math.tan(moonR), C = V3(0, cy, zP);
    const j = (k) => (r() - 0.5) * 2 * k;
    const rim = (a, q, z) => V3(C.x + Math.sin(a) * R * q, C.y - Math.cos(a) * R * q, zP + z); // angle from the bottom of the disc
    const at = (c, t) => { const f = clamp(t, 0, 0.9999) * (c.length - 1), i = Math.floor(f); return c[i].clone().lerp(c[i + 1], f - i); };
    const tangent = (c, t) => at(c, t + 0.03).sub(at(c, t - 0.03)).normalize();
    let maxG = 0;
    // the great beams (g0 = 0) start as fine as the tine they grow from
    const branch = (pts, n, r0, r1, g0, sides) => { const c = M.curve(pts, n); let g = g0; const G = c.map((p, i) => (i ? (g += p.distanceTo(c[i - 1])) : g)); sink.add(c, c.map((_, i) => lerp(r0, r1, Math.pow(i / n, 0.8)) * (g0 === 0 ? lerp(0.05, 1, smooth(0, 4.5, G[i])) : 1)), G, sides); maxG = Math.max(maxG, g); return { c, G, r0, r1 }; };
    const leaf = (p, g) => leaves.push([p.x, p.y, p.z, g]);
    const grow = (b, level, count, len, from = 0.18) => {
      for (let i = 0; i < count; i++) {
        const t = lerp(from, 0.985, (i + r() * 0.8) / count), o = at(b.c, t), tg = tangent(b.c, t), g0 = at2(b.G, t), rad = lerp(b.r0, b.r1, Math.pow(t, 0.8)) * 0.62;
        const out = o.clone().sub(C); out.z *= 0.3; const dC = Math.hypot(out.x, out.y); out.normalize();
        const side = V3(-tg.y, tg.x, 0).multiplyScalar(i % 2 ? 1 : -1), inward = side.dot(out) < 0;
        const d = tg.clone().multiplyScalar(0.75).addScaledVector(side, 0.85).add(V3(0, 0.32, j(0.75))).normalize();
        let L = len * (0.55 + r() * 0.75) * (1 - 0.35 * t);
        if (inward) { const room = dC - R * 0.985; L = Math.min(L, Math.max(0.2, room * (1.25 + r() * 0.35))); } // inner twigs just reach the rim
        const e = o.clone().addScaledVector(d, L), bend = V3(j(0.18), 0.16 + j(0.1), j(0.2)).multiplyScalar(L);
        const pts = [o, o.clone().addScaledVector(d, L * 0.35).add(V3(j(0.06) * L, -0.03 * L, j(0.08) * L)), o.clone().addScaledVector(d, L * 0.7).addScaledVector(bend, 0.4), e.add(bend)];
        const q = branch(pts, level === 1 ? 14 : level === 2 ? 7 : 4, Math.max(rad, 0.008), level === 1 ? 0.014 : 0.006, g0, level === 1 ? 6 : level === 2 ? 5 : 3);
        if (level === 1) grow(q, 2, Math.round(4 + L * 1.35), len * 0.38, 0.16);
        else if (level === 2) { grow(q, 3, Math.round(3 + r() * 3), len * 0.42, 0.25); leaf(q.c[7], q.G[7]); }
        else { leaf(q.c[4], q.G[4]); if (r() < 0.75) leaf(q.c[2], q.G[2]); if (r() < 0.5) leaf(q.c[4].clone().add(V3(j(0.12), j(0.12), j(0.12))), q.G[4] + 0.4); }
      }
    };
    const at2 = (A, t) => { const f = clamp(t, 0, 0.9999) * (A.length - 1), i = Math.floor(f); return lerp(A[i], A[i + 1], f - i); };
    for (const s of [1, -1]) {
      const mine = tips.filter((t) => t.s === s).sort((a, b) => b.p.y - a.p.y), side = Math.sign(mine[0].p.x) || s, X = (x, y, z) => V3(x * side, y, z);
      // two great beams close around the moon like cupped hands
      const cradle = [[1.05, 1.62], [1.5, 1.3], [1.98, 1.17], [2.45, 1.15], [2.86, 1.19]].map(([a, q], i) => rim(a * side, q, 0.6 - i * 0.4 + j(0.4)));
      const T0 = mine[0], T1 = mine[1], T2 = mine[2], T3 = mine[3];
      const b1 = branch([T0.p, T0.p.clone().addScaledVector(T0.d, 0.7).add(X(0.1, 0.35, 0)), X(2.3, lerp(T0.p.y, cy - R, 0.42), zP + 1.6), ...cradle], 74, 0.2, 0.035, 0, 9);
      const b2 = branch([T1.p, T1.p.clone().addScaledVector(T1.d, 0.6).add(X(0.2, 0.25, 0)), X(3.6, cy - R * 1.75, zP + 0.4), X(9.5, cy - R * 1.05, zP - 2), X(14.6, cy - R * 0.1, zP - 3.4), X(17.2, cy + R * 1.0, zP - 3.2), X(17.6, cy + R * 1.65, zP - 2)], 66, 0.17, 0.03, 0, 8);
      const b3 = branch([T2.p, T2.p.clone().addScaledVector(T2.d, 0.6).add(X(0.3, 0.12, 0)), X(5.2, cy - R * 1.95, zP + 1.6), X(12.5, cy - R * 1.6, zP + 1), X(19.5, cy - R * 1.05, zP + 2.2), X(24.5, cy - R * 0.25, zP + 1), X(26.5, cy + R * 0.45, zP)], 66, 0.145, 0.026, 0, 8);
      const b4 = branch([T3.p, T3.p.clone().addScaledVector(T3.d, 0.5).add(X(0, 0.4, 0)), X(1.5, lerp(T3.p.y, cy - R, 0.6), zP + 0.3), rim(0.55 * side, 1.3, 0.3), rim(0.92 * side, 1.13, 0)], 34, 0.09, 0.02, 0, 7);
      grow(b1, 1, 18, 5.8, 0.3); grow(b2, 1, 15, 5.4, 0.26); grow(b3, 1, 15, 5.0, 0.27); grow(b4, 1, 5, 2.4, 0.5);
      for (const t of mine.slice(4, 8)) { const q = branch([t.p, t.p.clone().addScaledVector(t.d, 0.6 + r() * 0.5), t.p.clone().addScaledVector(t.d, 1.1 + r()).add(X(0.35, 0.8 + r(), j(0.4))), t.p.clone().addScaledVector(t.d, 1.7 + r()).add(X(0.8 + r(), 2 + r() * 1.5, j(0.7)))], 16, 0.032, 0.008, 0, 6); grow(q, 2, 4, 1.3, 0.45); }
    }
    const geo = sink.build(), uni = (M.treeU = { uGrow: { value: 0 }, uFade: { value: -10 }, uHeadD: { value: new THREE.Matrix4() }, uTreeC: { value: V3(1, 0.73, 0.39) }, uPower: { value: 1 } });
    const VSP = /* glsl */ `uniform mat4 uHeadD; vec3 rooted(vec3 p,float g){ p+=vec3(sin(uClock*.5+p.y*.13),0.,cos(uClock*.43+p.x*.11))*.012*g*smoothstep(0.,14.,g)*.35; return mix(p,(uHeadD*vec4(p,1.)).xyz,exp(-g*.55)); }`;
    const tree = M.mesh(geo, M.mat({
      uniforms: uni,
      vs: VSP + /* glsl */ `attribute vec2 aG; uniform float uGrow,uFade; varying vec3 vP,vN; varying vec2 vG; void main(){ float k=pow(smoothstep(0.,9.,uGrow-aG.x),.75)*smoothstep(-1.,5.,aG.x-uFade); float px=length(position-cameraPosition)*.00042; float rad=max(max(aG.y,px*.9)*k,px*.75*smoothstep(0.,.25,uGrow-aG.x)*smoothstep(-1.,2.,aG.x-uFade)); vec3 p=rooted(position-normal*aG.y,aG.x)+normal*rad; vP=p; vN=normal; vG=vec2(aG.x,aG.y/max(aG.y,px*.9)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fs: /* glsl */ `uniform float uGrow,uFade,uPower; uniform vec3 uTreeC; varying vec3 vP,vN; varying vec2 vG; void main(){ float a=uGrow-vG.x; if(a<0.) discard; vec3 N=normalize(vN),V=normalize(cameraPosition-vP); float nv=sat(dot(N,V));
        float tip=exp(-a*.55), flow=pow(.5+.5*sin(vG.x*.85-uClock*4.2),6.)*.9, vein=.7+.6*texture(uNoise,vP*vec3(.9,.25,.9)-vec3(0.,uClock*.1,0.)).a; vec3 c=mix(uTreeC*vec3(1.,.74,.5)*.75,mix(uTreeC,vec3(1.),.45)*1.7,pow(nv,1.4))*vein*(.85+flow); c+=vec3(1.,.95,.86)*tip*5.;
        c*=uPower*1.35*(.45+.55*vG.y)*smoothstep(-1.,4.,vG.x-uFade); gl_FragColor=vec4(aerial(c,vP),1.); }`,
    }));

    // blossoms: they open on the twigs, and once the light has gone up into the moon they let go
    const n = leaves.length, A = new Float32Array(n * 4), Bb = new Float32Array(n * 4); leaves.forEach((l, i) => { A.set(l, i * 4); Bb.set([r(), r(), r(), r()], i * 4); });
    const pet = new THREE.BufferGeometry(); // a small cupped petal
    M.petalShape(pet);
    M.petalU = { uLet: { value: 1e4 }, uPetC: { value: V3(1, 0.86, 0.68) }, uPetK: { value: 1 } };
    const petals = M.mesh(M.instanced(pet, n, { aA: A, aB: Bb }), M.mat({
      side: THREE.DoubleSide, uniforms: { ...uni, ...M.petalU },
      vs: VSP + /* glsl */ `attribute vec4 aA,aB; uniform float uGrow,uLet; varying vec3 vP,vN,vL; varying vec3 vK; mat3 spin(vec3 a,float t){ float c=cos(t),s=sin(t); vec3 k=normalize(a); return mat3(c)+mat3(0.,k.z*s,-k.y*s,-k.z*s,0.,k.x*s,k.y*s,-k.x*s,0.)+(1.-c)*mat3(k*k.x,k*k.y,k*k.z); }
      void main(){ float open=smoothstep(.5,5.,uGrow-aA.w); vec3 o=rooted(aA.xyz,aA.w); float tr=uLet+aA.w*.085+aB.x*aB.x*9., a=max(0.,uT-tr), v=.75+.7*aB.y; float fall=v*(a-1.2*(1.-exp(-a/1.2)));
        vec3 dr=vec3(sin(a*(.9+aB.z)+aB.w*6.)*.55+a*.10,-fall,cos(a*(.8+aB.y)+aB.z*6.)*.5+a*.16)+vec3((aB.y-.5)*a*.45,0.,(aB.z-.42)*a*1.5); dr*=vec3(smoothstep(0.,2.,a),1.,smoothstep(0.,2.,a)); vec3 p=o+dr; float rest=smoothstep(.12,.0,p.y); p.y=max(p.y,.012);
        float sz=(.019+.021*aB.w)*open*(1.-smoothstep(9.,15.,a-o.y/v)); float px=length(p-cameraPosition)*.00125; float big=max(sz,px*step(.001,open)*open); mat3 S=spin(vec3(aB.x-.5,.8,aB.z-.5),aB.w*40.+a*(1.6+2.*aB.y)*(1.-rest))*spin(vec3(1.,0.,.3),(aB.y*6.+sin(a*2.+aB.x*9.)*.9)*(1.-rest));
        vP=p+S*position*big; vL=position; vN=S*normalize(vec3(-position.x*.7,1.,-position.z*.3)); vK=vec3(sz/max(big,1e-5),a,aB.x); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`,
      fs: /* glsl */ `uniform vec3 uPetC; uniform float uPetK; varying vec3 vP,vN,vK,vL; void main(){ vec3 N=normalize(vN),V=normalize(cameraPosition-vP); if(dot(N,V)<0.) N=-N; vec3 al=mix(vec3(1.,.93,.85),vec3(1.,.78,.72),vK.z); vec3 c=al*uPetC*(1.1+.5*sin(vK.z*50.+uClock*2.))*uPetK*mix(1.,.5,smoothstep(0.,12.,vK.y))*(1.+1.6*(1.-vK.x)*(1.-smoothstep(0.,6.,vK.y)))*(.45+.75*smoothstep(1.,-.6,vL.z))+shade(vP,N,V,al*.8,.5,.9,1.); gl_FragColor=vec4(aerial(c*(.25+.75*vK.x),vP),1.); }`,
    }));
    return { tree, petals, maxG, C, R, count: n };
  };

  // ---------- the set ----------
  M.buildLake = () => {
    const root = new THREE.Group(), r = M.rng(808);
    const water = M.mesh(new THREE.CircleGeometry(420, 96).rotateX(-Math.PI / 2), waterMat(), 5); water.name = 'water'; root.add(water);
    const shoreR = (a) => 158 + 26 * M.noise(Math.cos(a) * 1.6 + 5, Math.sin(a) * 1.6, 2) + 9 * M.noise(Math.cos(a) * 6, Math.sin(a) * 6, 4);
    const landY = (d, a) => smooth(0, 60, d) * 9 + 0.35 * d * 0.06 + M.noise(Math.cos(a) * 14, Math.sin(a) * 14, d * 0.06) * 1.2 * smooth(0, 10, d);
    // land
    const NA = 260, NR = 14, P = [], I = []; for (let i = 0; i <= NA; i++) for (let k = 0; k <= NR; k++) { const a = (i / NA) * TAU, d = Math.pow(k / NR, 1.8) * 230 - 5, R = shoreR(a) + d; P.push(Math.cos(a) * R, d < 0 ? -1.2 : landY(d, a), Math.sin(a) * R); }
    for (let i = 0; i < NA; i++) for (let k = 0; k < NR; k++) { const a = i * (NR + 1) + k, b = a + NR + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); lg.setIndex(I); lg.computeVertexNormals();
    root.add(M.mesh(lg, M.mat({ side: THREE.DoubleSide, vs: `varying vec3 vP,vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`, fs: `varying vec3 vP,vN; void main(){ vec3 N=normalize(vN); if(N.y<0.) N=-N; vec3 V=normalize(cameraPosition-vP); vec3 c=shade(vP,N,V,vec3(.02,.03,.02)*(.6+.8*texture(uNoise,vP*.13).r),.3,.2,.6); gl_FragColor=vec4(aerial(c,vP),1.); }` })));
    // spruces crowd the shore
    const trees = []; for (let i = 0; i < 1050; i++) { const a = r() * TAU, d = 1.5 + Math.pow(r(), 1.6) * 75, R = shoreR(a) + d, h = 11 + r() * r() * 17 + d * 0.05; trees.push({ x: Math.cos(a) * R, z: Math.sin(a) * R, y: landY(d, a) - 0.2, r: h * 0.021, h, a: r() * TAU }); }
    const tg = new THREE.CylinderGeometry(0.12, 1, 1, 6, 1, true).translate(0, 0.5, 0), A = [], Bb = []; for (const t of trees) { A.push(t.x, t.y, t.z, t.a); Bb.push(t.r, t.h, 0, 0); }
    root.add(M.mesh(M.instanced(tg, trees.length, { aA: new Float32Array(A), aB: new Float32Array(Bb) }), M.mat({ vs: `attribute vec4 aA,aB; varying vec3 vP,vN; void main(){ vP=position*vec3(aB.x,aB.y,aB.x)+aA.xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`, fs: `varying vec3 vP,vN; void main(){ vec3 V=normalize(cameraPosition-vP); gl_FragColor=vec4(aerial(shade(vP,normalize(vN),V,vec3(.03,.025,.02),.3,0.,.6),vP),1.); }` })));
    const tex = M.boughTexture();
    root.add(M.makeBoughs(trees, { per: (t) => 30, y0: (t) => t.h * 0.1, y1: (t) => t.h * 1.0, len: (t, q) => t.h * lerp(0.25, 0.035, Math.pow(q, 0.85)), pitch: () => -0.3, bias: 0.9 }, 18, tex));
    const motes = M.motes(500, [30, 7, 30], 0.03, [0.05, 0.12, 0.13], 13); root.add(motes);
    return { root, water, motes };
  };

  // Mirror camera for the lake: the scene seen from beneath the surface, clipped at the waterline.
  const rc = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), cp = new THREE.Vector4(), qv = new THREE.Vector4();
  M.mirrorCamera = (cam) => {
    const p = cam.getWorldPosition(V3()), d = V3(0, 0, -1).applyQuaternion(cam.quaternion), up = V3(0, 1, 0).applyQuaternion(cam.quaternion);
    rc.position.set(p.x, -p.y, p.z); rc.up.set(-up.x, up.y, -up.z).negate(); rc.lookAt(p.x + d.x, -p.y - d.y, p.z + d.z); rc.updateMatrixWorld(); rc.projectionMatrix.copy(cam.projectionMatrix);
    M.waterU.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(rc.projectionMatrix).multiply(rc.matrixWorldInverse);
    pl.set(V3(0, 1, 0), 0.01).applyMatrix4(rc.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const m = rc.projectionMatrix, e = m.elements;
    qv.set((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); cp.multiplyScalar(2 / cp.dot(qv)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w; rc.projectionMatrixInverse.copy(m).invert(); return rc;
  };
})(window.MS);

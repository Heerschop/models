// ───────────────────────────── sky: gradient, stars, the moon, clouds that part ─────────────────────────────
function createSky(scene) {
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...U, uMoonDir: { value: MOON_DIR } },
    depthWrite: false, depthTest: true, side: THREE.BackSide, fog: false,
    vertexShader: /* glsl */`
      varying vec3 vDir;
      void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.); gl_Position = p.xyww; }`,
    fragmentShader: GLSL_COMMON + /* glsl */`
      uniform vec3 uMoonDir;
      varying vec3 vDir;
      float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
      void main(){
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(vec3(.05,.08,.14), vec3(.006,.011,.03), smoothstep(-.02,.55,h));
        col = mix(col, vec3(.018,.026,.045), smoothstep(0.,-.25,h));
        float md = dot(d, uMoonDir);
        float ang = acos(clamp(md,-1.,1.));

        // clouds: a layer projected on a dome, silver-lit by the moon, with a hole that opens
        vec2 cuv = d.xz/(max(h,.015)+.1)*.75 + vec2(uW*.012, uW*.004);
        float n = fbmS(cuv*1.25);
        float n2 = fbmS(cuv*3.1+5.);
        float cov = smoothstep(.36,.7, n*.8+n2*.3);
        float holeR = mix(0., .62, uReveal);
        cov *= 1. - smoothstep(holeR, holeR*.45, ang) * step(.001,uReveal);
        cov = max(cov, (1.-uReveal) * smoothstep(.34,.04,ang) * .97);
        cov *= mix(1., .7, uReveal);
        cov *= smoothstep(-.01,.1,h);
        float lit = pow(max(md,0.), 7.) * (1.2 - n);
        vec3 cloudC = vec3(.02,.03,.055) + vec3(.4,.47,.66)*lit*mix(.55,1.,uReveal) + vec3(.03,.05,.08)*(1.-n);
        cloudC += vec3(0.,.12,.14)*uBloom*smoothstep(.25,0.,h)*.6;

        // stars
        vec3 sp = d*260.; vec3 ci = floor(sp); vec3 cf = fract(sp)-.5;
        float sh = h13(ci);
        float st = smoothstep(.9962,1.,sh) * smoothstep(.36,.0,length(cf)) * (.55+.45*sin(uTime*1.7+sh*91.));
        col += st*vec3(.75,.85,1.)*1.6*smoothstep(0.,.2,h)*(1.-cov);

        // the moon
        float mr = .034;
        float disk = smoothstep(mr, mr-.0018, ang);
        vec3 mx = normalize(cross(uMoonDir, vec3(0,1,0))); vec3 my = cross(mx, uMoonDir);
        vec2 mp = vec2(dot(d,mx), dot(d,my))/mr;
        float maria = fbmS(mp*1.9+3.)*.6 + fbmS(mp*5.+9.)*.25;
        vec3 moonC = vec3(.86,.91,1.) * mix(.55,1.08, smoothstep(.25,.6,maria)) * (.8+.2*sqrt(max(0.,1.-dot(mp,mp))));
        float vis = 1. - cov*.94;
        float halo = pow(max(md,0.),1400.)*1.1 + pow(max(md,0.),90.)*.2 + pow(max(md,0.),9.)*.05;

        col = mix(col, cloudC, cov);
        col += moonC*disk*4.*vis;
        col += vec3(.55,.68,1.)*halo*mix(.35,1.,uReveal)*mix(.5,1.,vis);
        col += vec3(0.,.2,.22)*uBloom*exp(-max(h,0.)*16.)*.5;   // the forest's glow on the horizon haze
        gl_FragColor = vec4(col,1.);
      }`
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;
  scene.add(mesh);
  return mesh;
}

// ───────────────────────────── post: bloom → tone map → lens & film ─────────────────────────────
function createPost(renderer, scene, camera) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), .8, .52, .82);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const cine = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null }, uTime: { value: 0 }, uFlash: { value: 0 }, uFade: { value: 1 }, uBars: { value: 1 },
      uFlare: { value: new THREE.Vector2(.5, .5) }, uFlareI: { value: 0 }, uAspect: { value: 1.7 }, uCA: { value: .9 }, uRes: { value: size.clone() }
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: /* glsl */`
      uniform sampler2D tDiffuse; uniform float uTime, uFlash, uFade, uBars, uFlareI, uAspect, uCA; uniform vec2 uFlare, uRes;
      varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 uv = vUv, c = uv - .5;
        float r2 = dot(c, c);
        vec2 off = c * r2 * uCA * .02;
        vec3 col = vec3(texture2D(tDiffuse, uv - off).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv + off).b);
        // anamorphic streak and veil from the antlers
        vec2 d = uv - uFlare; d.x *= uAspect;
        float streak = exp(-abs(d.y)*260.) * exp(-abs(d.x)*1.3);
        float streak2 = exp(-abs(d.y)*60.) * exp(-abs(d.x)*3.);
        float veil = exp(-length(d)*6.);
        col += vec3(.32,.68,1.) * (streak*1.1 + streak2*.2 + veil*.1) * uFlareI;
        // grade: a little more saturation, cool shadows
        float l = dot(col, vec3(.2126,.7152,.0722));
        col = mix(vec3(l), col, 1.1);
        col += vec3(-.006, .002, .016) * (1. - smoothstep(0., .4, l));
        col = mix(col, vec3(.93,.98,1.), clamp(uFlash, 0., 1.));
        col *= 1. - smoothstep(.3, 1.0, length(c*vec2(1., .9))*1.25) * .6;
        float g = hash(floor(uv*uRes) + fract(uTime*7.31)*91.) - .5;
        col += g * .028;
        col *= 1. - uFade;
        float bar = max(0., (1. - uAspect/2.39) * .5) * uBars;
        col *= step(bar, uv.y) * step(uv.y, 1. - bar);
        gl_FragColor = vec4(max(col, 0.), 1.);
      }`
  });
  composer.addPass(cine);
  return {
    composer, bloom, cine,
    setSize(w, h) {
      composer.setSize(w, h);
      const s = renderer.getDrawingBufferSize(new THREE.Vector2());
      cine.uniforms.uRes.value.copy(s); cine.uniforms.uAspect.value = w / h;
    }
  };
}

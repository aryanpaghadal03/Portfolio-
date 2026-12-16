import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 uRes;
  uniform float uTime;
  uniform float uScroll;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += amp * noise(p);
      p = rot * p * 2.05;
      amp *= 0.5;
    }
    return v;
  }

  float starField(vec2 uv, float scale) {
    vec2 gv = fract(uv * scale) - 0.5;
    vec2 id = floor(uv * scale);
    float h = hash(id);
    if (h < 0.965) return 0.0;
    float d = length(gv - (vec2(h, fract(h * 17.3)) - 0.5) * 0.55);
    float sparkle = 0.7 + 0.3 * sin(uTime * 1.4 + h * 40.0);
    return smoothstep(0.08, 0.0, d) * sparkle * smoothstep(0.965, 1.0, h);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    float aspect = uRes.x / max(uRes.y, 1.0);

    // Center shifts smoothly toward center-right on wide screens and lifts subtly on scroll
    vec2 center = uRes.x >= 960.0
      ? vec2(0.62, 0.54 - clamp(uScroll, 0.0, 1.2) * 0.08)
      : vec2(0.50, 0.60 - clamp(uScroll, 0.0, 1.2) * 0.08);

    vec2 p = (uv - center) * vec2(aspect, 1.0);

    // Tilt whole black-hole system cleanly (-11 deg)
    float ca = cos(-0.19);
    float sa = sin(-0.19);
    vec2 tp = mat2(ca, -sa, sa, ca) * p;

    float r = length(tp);
    float shadowR = 0.165;

    // Gravitational lensing deflection near horizon
    float lensFactor = shadowR * shadowR / max(r * r, 0.008);
    vec2 lensedUv = p + normalize(p + 1e-5) * lensFactor * 0.12;

    // Background deep-space stars
    float stars = starField(lensedUv + vec2(uTime * 0.0012, 0.0), 22.0) * 0.55
                + starField(lensedUv - vec2(0.0, uTime * 0.0008), 38.0) * 0.35;
    stars *= smoothstep(shadowR * 0.98, shadowR + 0.08, r);

    // Tilted equatorial accretion disk coordinates
    vec2 dp = vec2(tp.x, tp.y * 5.6);
    float dr = length(dp);
    float dAngle = atan(dp.y, dp.x);

    // Swirling Keplerian rings on main equatorial disk
    float diskMask = smoothstep(shadowR * 1.02, shadowR * 1.28, dr)
                   * smoothstep(0.86, 0.28, dr);
    float rings = fbm(vec2(dr * 18.0 - uTime * 0.18, dAngle * 2.2 + 2.4 / max(dr, 0.14) - uTime * 0.28));
    float fineStreaks = noise(vec2(dr * 44.0, dAngle * 4.0 + 3.0 / max(dr, 0.14) - uTime * 0.45));
    float doppler = clamp(0.72 + 0.48 * (-tp.x / max(dr, 0.06)), 0.32, 1.28);

    float diskIntensity = diskMask * (0.35 + 0.85 * rings * 0.72 + fineStreaks * 0.32) * doppler;

    // Front half crosses over shadow (tp.y < 0); back half occluded inside shadowR
    float frontHalf = smoothstep(0.015, -0.025, tp.y);
    float visibleMainDisk = diskIntensity * mix(smoothstep(shadowR * 0.96, shadowR * 1.06, r), 1.0, frontHalf);

    // Gravitational bending: back of accretion disk wraps above & below event horizon shadow
    float haloR = abs(r - shadowR * 1.18);
    float haloMask = exp(-haloR * 16.0) * smoothstep(shadowR * 0.94, shadowR * 1.03, r);
    float haloAngle = atan(tp.y, tp.x);
    float haloFlow = fbm(vec2(r * 22.0, haloAngle * 3.0 - uTime * 0.32));
    // Stronger upper and lower Einstein arcs, fainter behind front crossing
    float poleBias = 0.55 + 0.45 * abs(sin(haloAngle));
    float lensedHalo = haloMask * (0.45 + 0.75 * haloFlow) * poleBias * doppler * 0.95;

    // Sharp glowing photon ring hugging the black sphere
    float photonRing = exp(-abs(r - shadowR * 1.025) * 95.0) * (0.85 + 0.35 * doppler);
    float innerEdge = exp(-abs(r - shadowR * 1.01) * 140.0) * 0.65;

    // Soft outer cosmic dust corona
    float corona = exp(-r * 3.6) * smoothstep(shadowR * 0.95, shadowR * 1.35, r) * 0.16;

    // Event horizon blackness (front accretion band smoothly illuminates in front of core)
    float horizonCut = mix(smoothstep(shadowR * 0.985, shadowR * 1.015, r), 1.0, frontHalf * smoothstep(0.06, 0.32, diskIntensity));

    float totalLum = (stars + corona + lensedHalo + photonRing + innerEdge) * horizonCut + visibleMainDisk;

    // Slight radial vignette while keeping black hole crisp behind scrolled content
    float radialFade = smoothstep(1.25, 0.25, length(p));
    totalLum = clamp(totalLum * (0.72 + 0.28 * radialFade), 0.0, 1.0);

    // Pure monochrome silver-obsidian shading
    vec3 col = vec3(totalLum) * vec3(0.95, 0.97, 1.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

/** Fixed WebGL black hole & gravitational lensing canvas inspired by SLX Management. */
function CosmicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    if (!gl) return;

    const compileShader = (type: number, src: string): WebGLShader | null => {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, src);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vert = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, 'aPos');
    const uRes = gl.getUniformLocation(program, 'uRes');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uScroll = gl.getUniformLocation(program, 'uScroll');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl!.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    let scrollRatio = 0;
    const onScroll = () => {
      scrollRatio = window.scrollY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      if (!gl) return;
      const elapsed = prefersReduced ? 0 : (now - start) * 0.001;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uScroll, scrollRatio);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      gl?.deleteBuffer(buffer);
      gl?.deleteProgram(program);
      gl?.deleteShader(vert);
      gl?.deleteShader(frag);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="slx-grid absolute inset-0 opacity-35" />
      <div className="bg-dots absolute inset-0 opacity-30" />
    </div>
  );
}

export default CosmicBackdrop;

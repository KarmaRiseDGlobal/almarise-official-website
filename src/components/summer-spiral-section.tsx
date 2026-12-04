"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";

import { COMING_SOON_COPY, type SiteLanguage } from "@/data/coming-soon";
import { OFFICIAL_SOCIALS } from "@/data/socials";

const VERTEX_SHADER_SOURCE = `
  attribute vec2 aLocal;
  uniform mat4 uProj;
  uniform float uCamZ;
  uniform float uCamPitch;
  uniform float uAngle;
  uniform float uY;
  uniform float uRadius;
  uniform float uArcSpan;
  uniform float uCardHeight;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    float theta = uAngle + aLocal.x * uArcSpan;
    vec3 world = vec3(
      uRadius * sin(theta),
      uY + aLocal.y * uCardHeight,
      uRadius * cos(theta)
    );

    float cp = cos(uCamPitch);
    float sp = sin(uCamPitch);
    vec3 view = vec3(
      world.x,
      world.y * cp - world.z * sp,
      world.y * sp + world.z * cp - uCamZ
    );

    gl_Position = uProj * vec4(view, 1.0);
    vUv = vec2(aLocal.x + 0.5, 0.5 - aLocal.y);
    vDepth = clamp((world.z + uRadius) / (2.0 * uRadius), 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;

  uniform sampler2D uTex;
  uniform float uLoaded;
  uniform vec3 uBgColor;

  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vec2 uv = vec2(gl_FrontFacing ? vUv.x : (1.0 - vUv.x), vUv.y);
    vec3 texColor = texture2D(uTex, uv).rgb;
    vec3 placeholder = mix(uBgColor, vec3(0.302, 0.141, 0.239), 0.55);
    vec3 baseColor = mix(placeholder, texColor, uLoaded);

    // Front cards stay vivid; rear-turn cards dim subtly into aubergine depth
    float depthShade = mix(0.46, 1.0, smoothstep(0.0, 0.82, vDepth));
    vec3 finalColor = mix(uBgColor, baseColor, depthShade);

    // Soft 1-pixel edge anti-aliasing along curved horizontal edges
    float edgeX = smoothstep(0.0, 0.01, vUv.x) * smoothstep(0.0, 0.01, 1.0 - vUv.x);
    float edgeY = smoothstep(0.0, 0.015, vUv.y) * smoothstep(0.0, 0.015, 1.0 - vUv.y);
    float alpha = edgeX * edgeY;

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

interface SpiralDrawSlot {
  slideIdx: number;
  theta: number;
  y: number;
  z: number;
  slotRadius: number;
}

function createPerspectiveMatrix(
  fovRadians: number,
  aspect: number,
  near: number,
  far: number
): Float32Array {
  const f = 1.0 / Math.tan(fovRadians / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect,
    0,
    0,
    0,
    0,
    f,
    0,
    0,
    0,
    0,
    (far + near) * nf,
    -1,
    0,
    0,
    2 * far * near * nf,
    0,
  ]);
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildCurvedStripGeometry(segments: number): {
  vertices: Float32Array;
  indices: Uint16Array;
} {
  const vertices = new Float32Array((segments + 1) * 2 * 2);
  const indices = new Uint16Array(segments * 6);

  for (let i = 0; i <= segments; i++) {
    const s = i / segments - 0.5;
    const base = i * 4;
    vertices[base] = s;
    vertices[base + 1] = 0.5;
    vertices[base + 2] = s;
    vertices[base + 3] = -0.5;
  }

  for (let i = 0; i < segments; i++) {
    const v0 = i * 2;
    const v1 = v0 + 1;
    const v2 = v0 + 2;
    const v3 = v0 + 3;
    const idx = i * 6;
    indices[idx] = v0;
    indices[idx + 1] = v1;
    indices[idx + 2] = v2;
    indices[idx + 3] = v2;
    indices[idx + 4] = v1;
    indices[idx + 5] = v3;
  }

  return { vertices, indices };
}

// Aubergine-gleam (#301728) normalized RGB
const BG_RGB: readonly [number, number, number] = [
  48 / 255,
  23 / 255,
  40 / 255,
];

const FOV_RADIANS = (42 * Math.PI) / 180;
const HALF_FOV_TAN = Math.tan(FOV_RADIANS / 2);

const SLIDE_COUNT = COMING_SOON_COPY.summer.slides.length; // 9 unique Maria shoot frames
const TOTAL_SLOTS = SLIDE_COUNT * 4; // 36 slots across 4 full turns so cards cover 100% height edge-to-edge

export function SummerSpiralSection({
  language,
}: {
  language: SiteLanguage;
}) {
  const summer = COMING_SOON_COPY.summer;
  const displayLines = summer.displayLines[language];

  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [useStaticFallback, setUseStaticFallback] = useState(false);

  const spiralStateRef = useRef({
    baseOffset: 0.65, // Idle + drag phase
    scrollOffset: 0, // Smooth scroll-driven phase across the sticky desktop track
    velocity: 0,
    isDragging: false,
    lastPointerX: 0,
    lastPointerY: 0,
    isVisible: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const enableStaticFallback = () => {
      queueMicrotask(() => setUseStaticFallback(true));
    };

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    if (reducedMotionQuery.matches) {
      enableStaticFallback();
      return;
    }

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!canvas || !stage || !track) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
      premultipliedAlpha: false,
    });

    if (!gl) {
      enableStaticFallback();
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      enableStaticFallback();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      enableStaticFallback();
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      enableStaticFallback();
      return;
    }

    gl.useProgram(program);

    const { vertices, indices } = buildCurvedStripGeometry(24);
    const vbo = gl.createBuffer();
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    const aLocal = gl.getAttribLocation(program, "aLocal");
    gl.enableVertexAttribArray(aLocal);
    gl.vertexAttribPointer(aLocal, 2, gl.FLOAT, false, 0, 0);

    const uProj = gl.getUniformLocation(program, "uProj");
    const uCamZ = gl.getUniformLocation(program, "uCamZ");
    const uCamPitch = gl.getUniformLocation(program, "uCamPitch");
    const uAngle = gl.getUniformLocation(program, "uAngle");
    const uY = gl.getUniformLocation(program, "uY");
    const uRadius = gl.getUniformLocation(program, "uRadius");
    const uArcSpan = gl.getUniformLocation(program, "uArcSpan");
    const uCardHeight = gl.getUniformLocation(program, "uCardHeight");
    const uTex = gl.getUniformLocation(program, "uTex");
    const uLoaded = gl.getUniformLocation(program, "uLoaded");
    const uBgColor = gl.getUniformLocation(program, "uBgColor");

    gl.uniform3f(uBgColor, BG_RGB[0], BG_RGB[1], BG_RGB[2]);
    gl.uniform1i(uTex, 0);

    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.CULL_FACE);

    let contextLost = false;
    let rafId = 0;

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      enableStaticFallback();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost);

    const textures: WebGLTexture[] = [];
    const loadedFlags: number[] = new Array(SLIDE_COUNT).fill(0);
    const imageCleanups: (() => void)[] = [];
    const pixelFallback = new Uint8Array([77, 36, 61, 255]);

    summer.slides.forEach((_slide, idx) => {
      const tex = gl.createTexture();
      if (!tex) return;
      textures[idx] = tex;

      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixelFallback
      );
    });

    // Defer downloading the 9 spiral textures until track approaches within 1000px of the viewport
    let texturesRequested = false;
    const startLoadingTextures = () => {
      if (texturesRequested || contextLost) return;
      texturesRequested = true;

      summer.slides.forEach((slide, idx) => {
        const tex = textures[idx];
        if (!tex) return;

        const img = new window.Image();
        img.decoding = "async";
        img.crossOrigin = "anonymous";
        let cancelled = false;

        img.onload = () => {
          if (cancelled || contextLost || gl.isContextLost()) return;
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            img
          );
          loadedFlags[idx] = 1;
        };
        img.src = slide.src;

        imageCleanups.push(() => {
          cancelled = true;
        });
      });
    };

    const preloadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadObserver.disconnect();
          startLoadingTextures();
        }
      },
      { rootMargin: "1000px 0px" }
    );
    preloadObserver.observe(track);

    let width = 1;
    let height = 1;
    let projMatrix = createPerspectiveMatrix(FOV_RADIANS, 1.6, 0.1, 45);

    const resize = () => {
      if (contextLost || gl.isContextLost()) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
      projMatrix = createPerspectiveMatrix(FOV_RADIANS, width / height, 0.1, 45);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Map track scroll progress smoothly into full-turn spiral rotation
    let targetScrollOffset = 0;
    const syncScroll = () => {
      const rect = track.getBoundingClientRect();
      const totalTravel = Math.max(1, rect.height + window.innerHeight);
      const progressed = (window.innerHeight - rect.top) / totalTravel;
      const clamped = Math.max(0, Math.min(1, progressed));
      targetScrollOffset = clamped * 8.5;
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopLoop();
        enableStaticFallback();
      }
    };
    reducedMotionQuery.addEventListener("change", handleMotionChange);

    let lastTime = performance.now();
    const angleStep = (Math.PI * 2) / SLIDE_COUNT;
    const halfSpan = TOTAL_SLOTS / 2;

    // Pre-allocate drawQueue once outside renderFrame to eliminate per-frame GC allocations
    const drawQueue: SpiralDrawSlot[] = Array.from(
      { length: TOTAL_SLOTS },
      () => ({
        slideIdx: 0,
        theta: 0,
        y: 0,
        z: 0,
        slotRadius: 0,
      })
    );

    const renderFrame = (now: number) => {
      const state = spiralStateRef.current;
      if (!state.isVisible || contextLost || gl.isContextLost()) {
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const idleSpeed = state.isDragging ? 0 : 0.22;
      state.baseOffset += (idleSpeed + state.velocity) * dt;
      state.velocity *= Math.pow(0.06, dt);
      if (Math.abs(state.velocity) < 0.0005) {
        state.velocity = 0;
      }

      // Smoothly damp scroll-driven offset so wheel steps glide without jitter
      state.scrollOffset +=
        (targetScrollOffset - state.scrollOffset) * Math.min(1, dt * 8.5);

      const totalOffset = state.baseOffset + state.scrollOffset;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // Exact projective tangent sizing so the curved 3D spiral spans ~94% of viewport width
      // and 100% of viewport height across portrait phones, laptops, and ultrawide monitors
      const aspect = width / height;
      const isPortrait = aspect < 1.0;
      const camZ = isPortrait ? 7.4 : 10.0;
      const targetNdcSpan = isPortrait ? 0.84 : 0.86;
      const tangentFactor = targetNdcSpan * HALF_FOV_TAN * aspect;
      const radiusRatio =
        tangentFactor / Math.sqrt(1 + tangentFactor * tangentFactor);
      const radius = Math.max(1.15, camZ * radiusRatio);

      const baseCardHeight = isPortrait
        ? 0.92
        : Math.min(1.85, 1.44 * Math.max(1, aspect / 1.65));
      const desiredCardWidth = baseCardHeight * 1.5;
      // Keep arcSpan strictly below angleStep (0.698 rad) so adjacent cards never intersect on the cylinder
      const arcSpan = Math.min(0.6, desiredCardWidth / radius);
      const actualCardWidth = radius * arcSpan;
      const cardHeight = actualCardWidth / 1.5;
      const verticalPitch = isPortrait ? 0.56 : 0.84;

      gl.uniformMatrix4fv(uProj, false, projMatrix);
      gl.uniform1f(uCamZ, camZ);
      gl.uniform1f(uCamPitch, 0.085);
      gl.uniform1f(uArcSpan, arcSpan);
      gl.uniform1f(uCardHeight, cardHeight);

      for (let slot = 0; slot < TOTAL_SLOTS; slot++) {
        let u = (slot - totalOffset) % TOTAL_SLOTS;
        if (u < -halfSpan) u += TOTAL_SLOTS;
        if (u >= halfSpan) u -= TOTAL_SLOTS;

        const slotRadius = radius - u * 0.0025;
        const theta = u * angleStep;
        const y = -u * verticalPitch;
        const z = slotRadius * Math.cos(theta);

        const item = drawQueue[slot];
        item.slideIdx = slot % SLIDE_COUNT;
        item.theta = theta;
        item.y = y;
        item.z = z;
        item.slotRadius = slotRadius;
      }

      drawQueue.sort((a, b) => a.z - b.z);

      gl.activeTexture(gl.TEXTURE0);

      for (let i = 0; i < TOTAL_SLOTS; i++) {
        const item = drawQueue[i];
        const tex = textures[item.slideIdx];
        if (!tex) continue;

        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.uniform1f(uLoaded, loadedFlags[item.slideIdx]);
        gl.uniform1f(uRadius, item.slotRadius);
        gl.uniform1f(uAngle, item.theta);
        gl.uniform1f(uY, item.y);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
      }
    };

    const startLoop = () => {
      if (rafId === 0 && !contextLost) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const nextVisible = Boolean(entries[0]?.isIntersecting);
        spiralStateRef.current.isVisible = nextVisible;
        if (nextVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: "160px 0px" }
    );
    intersectionObserver.observe(track);

    return () => {
      stopLoop();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      resizeObserver.disconnect();
      preloadObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", syncScroll);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      imageCleanups.forEach((cancel) => cancel());
      if (!contextLost && !gl.isContextLost()) {
        textures.forEach((tex) => gl.deleteTexture(tex));
        if (vbo) gl.deleteBuffer(vbo);
        if (ibo) gl.deleteBuffer(ibo);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, [summer.slides]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (
      (event.target as HTMLElement | null)?.closest("a, button") !== null
    ) {
      return;
    }
    const state = spiralStateRef.current;
    state.isDragging = true;
    state.lastPointerX = event.clientX;
    state.lastPointerY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = spiralStateRef.current;
    if (!state.isDragging) return;

    const dx = event.clientX - state.lastPointerX;
    const dy = event.clientY - state.lastPointerY;
    state.lastPointerX = event.clientX;
    state.lastPointerY = event.clientY;

    const dragDelta = -dx * 0.0068 + dy * 0.0022;
    state.baseOffset += dragDelta;
    state.velocity = Math.max(-4.5, Math.min(4.5, dragDelta * 26));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = spiralStateRef.current;
    if (state.isDragging) {
      state.isDragging = false;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      spiralStateRef.current.velocity += 2.2;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      spiralStateRef.current.velocity -= 2.2;
    }
  };

  const headlineFontSize =
    language === "es"
      ? "clamp(1.5rem, 4.0vw, 3.85rem)"
      : "clamp(1.7rem, 4.5vw, 4.25rem)";

  return (
    <section
      ref={trackRef}
      id="summer"
      data-surface="dark"
      data-nav-surface="dark-photo-summer"
      aria-labelledby="summer-heading"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative bg-aubergine-gleam text-warm-ivory focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-warm-ivory md:h-[210svh] motion-reduce:md:h-auto [@media(max-height:500px)]:md:h-auto"
    >
      {/* Full-viewport 100svh stage: sticky on desktop so the section occupies a complete screen cleanly */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          spiralStateRef.current.isDragging = false;
        }}
        style={{ height: "100svh" }}
        className="relative isolate flex h-[100svh] min-h-[600px] w-full cursor-grab select-none flex-col justify-between overflow-hidden bg-aubergine-gleam touch-pan-y active:cursor-grabbing md:sticky md:top-0 md:min-h-0 motion-reduce:md:relative [@media(max-height:500px)]:md:relative"
      >
        {/* Layer 0: Tactile deep aubergine backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_50%,color-mix(in_srgb,var(--pickled-beet)_38%,transparent)_0%,color-mix(in_srgb,var(--aubergine-gleam)_96%,transparent)_68%,var(--aubergine-gleam)_100%)]"
        />

        {/* Layer 1: Full-viewport curved 3D WebGL spiral (z-20) or calm reduced-motion photo grid (z-10) */}
        {!useStaticFallback ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              className="block h-full w-full"
              aria-label={summer.sliderAriaLabel[language]}
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 grid grid-cols-2 gap-3 p-4 opacity-32 sm:grid-cols-3 sm:gap-5 sm:p-8"
          >
            {summer.slides.slice(0, 6).map((slide) => (
              <div
                key={slide.id}
                className="relative aspect-[3/2] w-full overflow-hidden bg-pickled-beet/40"
              >
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        )}

        {/* Layer 2 (z-30, floating cleanly over the spiral & fallback grid): Feathered aubergine aura + display headline */}
        <div className="pointer-events-none absolute inset-x-0 top-[34%] z-30 flex -translate-y-1/2 justify-center sm:top-[36%]">
          <div className="max-w-full bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--aubergine-gleam)_82%,transparent)_0%,color-mix(in_srgb,var(--aubergine-gleam)_42%,transparent)_52%,transparent_78%)] px-8 py-6">
            <h2
              id="summer-heading"
              style={{ fontSize: headlineFontSize }}
              className="text-center font-display font-semibold leading-[1.15] tracking-[-0.02em] text-warm-ivory"
            >
              {displayLines.map((line, i) => (
                <Fragment key={line}>
                  {i > 0 ? " " : null}
                  <span className="block whitespace-nowrap">{line}</span>
                </Fragment>
              ))}
            </h2>
          </div>
        </div>

        {/* Screen-reader descriptions for the 9 Maria shoot photographs */}
        <ul className="sr-only" aria-label={summer.sliderAriaLabel[language]}>
          {summer.slides.map((slide) => (
            <li key={slide.id}>{slide.alt[language]}</li>
          ))}
        </ul>

        {/* Layer 3 (z-25): Strengthened bottom floor scrim behind z-30 bottom lead + CTA pills */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-52 bg-gradient-to-t from-aubergine-gleam via-aubergine-gleam/72 to-transparent"
        />

        <div className="pointer-events-none relative z-30 mt-auto mx-auto w-full max-w-4xl px-6 pb-8 text-center sm:px-8 sm:pb-10">
          <p className="mx-auto max-w-[46ch] text-pretty text-sm leading-relaxed text-warm-ivory/92 [text-shadow:0_2px_12px_color-mix(in_srgb,var(--aubergine-gleam)_90%,transparent)] sm:text-base">
            {summer.lead[language]}
          </p>
          <div className="pointer-events-auto mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#early-list"
              className="inline-flex min-h-[44px] items-center rounded-full bg-warm-ivory px-6 py-2.5 text-sm font-medium text-aubergine-gleam transition-colors hover:bg-soft-parchment"
            >
              {summer.ctaNotify[language]}
            </a>
            <a
              href={OFFICIAL_SOCIALS.almariseInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center rounded-full border border-warm-ivory/65 bg-aubergine-gleam/55 px-6 py-2.5 text-sm font-medium text-warm-ivory backdrop-blur-xs transition-colors hover:border-warm-ivory hover:bg-warm-ivory/15"
            >
              {summer.ctaInstagram[language]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

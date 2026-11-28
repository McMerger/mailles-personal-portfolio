import * as THREE from 'three';

/**
 * Position-welded averaged vertex normals so thin inverted-hull silhouettes
 * never crack open along sharp architectural box/cylinder corners.
 */
export function attachSmoothNormals(geometry: THREE.BufferGeometry): THREE.BufferGeometry {
  if (geometry.getAttribute('aSmoothNormal')) return geometry;

  const pos = geometry.getAttribute('position');
  const nrm = geometry.getAttribute('normal');
  if (!pos || !nrm) return geometry;

  const accum = new Map<string, THREE.Vector3>();
  const keyFor = (i: number) =>
    `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;

  for (let i = 0; i < pos.count; i++) {
    const k = keyFor(i);
    let v = accum.get(k);
    if (!v) {
      v = new THREE.Vector3();
      accum.set(k, v);
    }
    v.x += nrm.getX(i);
    v.y += nrm.getY(i);
    v.z += nrm.getZ(i);
  }
  accum.forEach((v) => v.normalize());

  const out = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const v = accum.get(keyFor(i))!;
    out[i * 3] = v.x;
    out[i * 3 + 1] = v.y;
    out[i * 3 + 2] = v.z;
  }

  geometry.setAttribute('aSmoothNormal', new THREE.BufferAttribute(out, 3));
  return geometry;
}

export interface DuskCelOptions {
  color: string;
  shadowTint?: string;
  rimColor?: string;
  fogColor?: string;
  bands?: number;
  halftone?: number;
  rimStrength?: number;
  emissive?: number;
  opacity?: number;
  transparent?: boolean;
  doubleSide?: boolean;
}

/**
 * Lifted Mid-Tone Nocturnal Film Cel Shader:
 *  - Readable dusky slate shadows (never muddy pitch-black!)
 *  - Warm golden-amber bounce key light + cool twilight sky fill
 *  - Fine 35-degree Risograph halftone dots in shadow troughs
 *  - Gentle atmospheric distance fog melting distant bays gracefully
 */
export function createCelMaterial(opts: DuskCelOptions): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(opts.color) },
      uShadowTint: { value: new THREE.Color(opts.shadowTint ?? '#162132') },
      uRimColor: { value: new THREE.Color(opts.rimColor ?? '#E8A54B') },
      uFogColor: { value: new THREE.Color(opts.fogColor ?? '#0E1520') },
      uLightDir: { value: new THREE.Vector3(0.45, 0.78, 0.55).normalize() },
      uBands: { value: opts.bands ?? 4.0 },
      uHalftone: { value: opts.halftone ?? 0.26 },
      uRimStrength: { value: opts.rimStrength ?? 0.44 },
      uEmissive: { value: opts.emissive ?? 0.0 },
      uOpacity: { value: opts.opacity ?? 1.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vNormalW;
      varying vec3 vPosW;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vPosW = world.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform vec3 uShadowTint;
      uniform vec3 uRimColor;
      uniform vec3 uFogColor;
      uniform vec3 uLightDir;
      uniform float uBands;
      uniform float uHalftone;
      uniform float uRimStrength;
      uniform float uEmissive;
      uniform float uOpacity;

      varying vec3 vNormalW;
      varying vec3 vPosW;

      void main() {
        vec3 N = normalize(vNormalW);
        vec3 L = normalize(uLightDir);
        vec3 V = normalize(cameraPosition - vPosW);

        float ndl = dot(N, L) * 0.5 + 0.5;
        float scaled = ndl * uBands;
        float stepped = (floor(scaled) + smoothstep(0.36, 0.64, fract(scaled))) / uBands;
        float lit = mix(ndl, stepped, 0.65);

        // Lifted readable shadow floor + warm key bounce
        float skyFill = clamp(N.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 shadowCol = mix(uColor * 0.52, uShadowTint, 0.45);
        vec3 warmLit = uColor * vec3(1.12, 1.08, 1.02);
        vec3 col = mix(shadowCol, warmLit, lit);
        col += vec3(0.055, 0.075, 0.115) * skyFill * (1.0 - lit * 0.5);

        // Subtle 35-degree Risograph halftone grain in shadows
        vec2 p = gl_FragCoord.xy;
        vec2 rot = vec2(p.x * 0.819 - p.y * 0.573, p.x * 0.573 + p.y * 0.819);
        float dist = length(fract(rot / 5.8) - 0.5);
        float shadowMask = 1.0 - smoothstep(0.14, 0.52, ndl);
        float radius = shadowMask * 0.34;
        float dotAlpha = 1.0 - smoothstep(radius - 0.08, radius + 0.08, dist);
        col = mix(col, vec3(0.035, 0.048, 0.075), dotAlpha * uHalftone * (1.0 - uEmissive));

        // Expressive warm rim highlight separating silhouettes cleanly
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);
        float rim = smoothstep(0.32, 0.58, fresnel) * smoothstep(0.1, 0.82, ndl + 0.25);
        col += uRimColor * rim * uRimStrength * (1.0 - uEmissive);

        col = mix(col, uColor, uEmissive);

        // Gentle atmospheric promenade depth fog (keeps distant bays softly visible)
        float camDist = length(cameraPosition - vPosW);
        float fogFactor = smoothstep(14.0, 42.0, camDist) * (1.0 - uEmissive * 0.5);
        col = mix(col, uFogColor, fogFactor * 0.82);

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
    transparent: opts.transparent ?? false,
    side: opts.doubleSide ? THREE.DoubleSide : THREE.FrontSide,
  });
}

export function createOutlineMaterial(thickness = 0.009, inkColor = '#070B12'): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uThickness: { value: thickness },
      uInkColor: { value: new THREE.Color(inkColor) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aSmoothNormal;
      uniform float uThickness;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vec3 nWorld = normalize(mat3(modelMatrix) * aSmoothNormal);
        world.xyz += nWorld * uThickness;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uInkColor;
      void main() {
        gl_FragColor = vec4(uInkColor, 1.0);
      }
    `,
    side: THREE.BackSide,
  });
}

/**
 * Continuous Two-Horizon Dusk Sky Dome shifting naturally from warm Maputo
 * sandstone-ember dusk at -X into cool Northern Ontario aurora blue-hour at +X.
 */
export function createTwoHorizonSkyMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uZenith: { value: new THREE.Color('#0B111C') },
      uMaputoHorizon: { value: new THREE.Color('#5A372A') },
      uOntarioHorizon: { value: new THREE.Color('#1B2D40') },
      uEmberGlow: { value: new THREE.Color('#D9914E') },
      uHazeTint: { value: new THREE.Color('#352B2B') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uMaputoHorizon;
      uniform vec3 uOntarioHorizon;
      uniform vec3 uEmberGlow;
      uniform vec3 uHazeTint;
      varying vec3 vDir;

      void main() {
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        // -X (left / start of promenade) = Maputo warm dusk; +X (right / end) = Northern Ontario twilight
        float eastToNorth = smoothstep(-0.65, 0.65, vDir.x);

        vec3 horizon = mix(uMaputoHorizon, uOntarioHorizon, eastToNorth);
        horizon = mix(horizon, uHazeTint, 0.25);

        vec3 col = mix(horizon, uZenith, smoothstep(0.46, 0.78, h));

        // Warm Maputo sunset glow toward -X / -Z
        float sunDist = length(vDir - normalize(vec3(-0.72, 0.08, -0.58)));
        col += uEmberGlow * exp(-sunDist * 3.5) * 0.48;

        // Subtle Northern Ontario aurora ribbon toward +X / -Z
        float aurora = exp(-abs(vDir.y - (0.26 + sin(vDir.x * 4.5) * 0.04)) * 14.0) * eastToNorth;
        col += vec3(0.28, 0.64, 0.66) * aurora * 0.22;

        // Fine risograph paper grain in upper night sky
        vec2 p = gl_FragCoord.xy;
        vec2 rot = vec2(p.x * 0.819 - p.y * 0.573, p.x * 0.573 + p.y * 0.819);
        float d = length(fract(rot / 7.5) - 0.5);
        float dotMask = 1.0 - smoothstep(0.12, 0.2, d);
        col -= vec3(0.012, 0.015, 0.022) * dotMask * smoothstep(0.55, 0.9, h);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
  });
}

export function createFloorPoolMaterial(color = '#E8A54B', opacity = 0.28): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float glow = pow(clamp(1.0 - d, 0.0, 1.0), 2.1);
        gl_FragColor = vec4(uColor, glow * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}

/**
 * Framed architectural gallery mural shader with soft edge integration & warm subtle sheen.
 */
export function createMuralPanelMaterial(tex: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTex: { value: tex },
      uFocus: { value: 0.94 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTex;
      uniform float uFocus;
      varying vec2 vUv;

      void main() {
        vec3 col = texture2D(uTex, vUv).rgb * uFocus;
        float vigX = smoothstep(0.0, 0.025, vUv.x) * smoothstep(1.0, 0.975, vUv.x);
        float vigY = smoothstep(0.0, 0.035, vUv.y) * smoothstep(1.0, 0.965, vUv.y);
        col = mix(vec3(0.055, 0.075, 0.105), col, 0.68 + 0.32 * vigX * vigY);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

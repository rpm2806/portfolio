"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { AdditiveBlending, Vector2, Vector3 } from "three";
import type { Group, LineBasicMaterial, ShaderMaterial } from "three";
import { PARTICLES, rig } from "./rig";

const vertexShader = `
  attribute vec3 netA; attribute vec3 netB; attribute float flow; attribute float size;
  uniform float uTime, uMix, uPixel; uniform vec2 uMouse;
  varying float vTone; varying float vGlow;
  void main() {
    float a = uTime * 0.7;
    vec3 rotor = position;
    rotor.yz = mat2(cos(a), -sin(a), sin(a), cos(a)) * rotor.yz;
    float t = flow < 0.0 ? 0.0 : fract(flow + uTime * 0.13);
    vec3 net = mix(netA, netB, t);
    net.y += sin(uTime * 0.6 + net.x * 1.4) * 0.05;
    float local = clamp(uMix * 1.5 - (position.x + 2.6) * 0.096, 0.0, 1.0);
    local = local * local * (3.0 - 2.0 * local);
    vec3 p = mix(rotor, net, local);
    p += normalize(p + 0.001) * sin(local * 3.1416) * 0.55;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vec2 d = mv.xy - uMouse; float r = length(d);
    mv.xy += normalize(d + 0.0001) * 0.32 * exp(-r * r * 2.2);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = size * uPixel * (12.0 / -mv.z);
    vTone = clamp((p.x + 2.6) / 5.2, 0.0, 1.0);
    vGlow = (flow < 0.0 ? 1.0 : mix(0.75, 0.55, local)) * smoothstep(-9.5, -4.0, mv.z);
  }`;

const fragmentShader = `
  uniform float uDim; varying float vTone; varying float vGlow;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vGlow * uDim;
    vec3 c = mix(vec3(0.13, 0.87, 0.98), vec3(0.56, 0.33, 1.0), vTone);
    c = mix(c, vec3(0.86, 0.9, 0.96), smoothstep(0.22, 0.0, d) * 0.6);
    gl_FragColor = vec4(c, a);
  }`;

/** Seeded so the shape is identical on every visit. */
function createRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

/** Every particle gets a place on the turbine and a place in the network. */
function buildParticles(count: number) {
  const random = createRandom(2806);
  const pos = new Float32Array(count * 3);
  const netA = new Float32Array(count * 3);
  const netB = new Float32Array(count * 3);
  const flow = new Float32Array(count);
  const size = new Float32Array(count);

  const layers = [6, 10, 13, 10, 5].map((nodes, layer, all) =>
    Array.from({ length: nodes }, (_, i) => {
      const angle = (i / nodes) * Math.PI * 2 + layer * 0.4;
      const radius = 0.75 + nodes * 0.095;
      return new Vector3(
        (layer / (all.length - 1) - 0.5) * 5,
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
      );
    }),
  );
  const nodes = layers.flat();
  const discs = [
    { x: -1.7, blades: 14, radius: 1.35 },
    { x: -0.55, blades: 18, radius: 1.75 },
    { x: 0.65, blades: 22, radius: 2.05 },
    { x: 1.8, blades: 14, radius: 1.4 },
  ];

  for (let i = 0; i < count; i++) {
    const o = i * 3;

    // Turbine: shaft, blades and rims
    const part = random();
    if (part < 0.16) {
      const angle = random() * Math.PI * 2;
      pos.set([(random() - 0.5) * 5.2, Math.cos(angle) * 0.17, Math.sin(angle) * 0.17], o);
    } else {
      const disc = discs[Math.floor(random() * discs.length)];
      const rim = part > 0.86;
      const along = rim ? 1 : random();
      const radius = 0.3 + along * (disc.radius - 0.3);
      const angle = rim
        ? random() * Math.PI * 2
        : (Math.floor(random() * disc.blades) / disc.blades) * Math.PI * 2 +
          along * 0.42 +
          (random() - 0.5) * 0.03;
      pos.set(
        [
          disc.x + (random() - 0.5) * (rim ? 0.03 : 0.3 * (1 - along * 0.6)),
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
        ],
        o,
      );
    }

    // Network: clustered on a node, or travelling between two nodes
    if (random() < 0.34) {
      const node = nodes[i % nodes.length];
      const jitter = new Vector3(random() - 0.5, random() - 0.5, random() - 0.5)
        .normalize()
        .multiplyScalar(0.085 * Math.cbrt(random()));
      const spot = [node.x + jitter.x, node.y + jitter.y, node.z + jitter.z];
      netA.set(spot, o);
      netB.set(spot, o);
      flow[i] = -1;
      size[i] = 2.4 + random() * 1.6;
    } else {
      const layer = Math.floor(random() * (layers.length - 1));
      const from = layers[layer][Math.floor(random() * layers[layer].length)];
      const to = [...layers[layer + 1]].sort((a, b) => a.distanceTo(from) - b.distanceTo(from))[
        Math.floor(random() * 4)
      ];
      netA.set(from.toArray(), o);
      netB.set(to.toArray(), o);
      flow[i] = random();
      size[i] = 1.3 + random() * 1.1;
    }
  }

  const wires: number[] = [];
  layers.slice(0, -1).forEach((layer, l) =>
    layer.forEach((node) => {
      [...layers[l + 1]]
        .sort((a, b) => a.distanceTo(node) - b.distanceTo(node))
        .slice(0, 4)
        .forEach((next) => wires.push(...node.toArray(), ...next.toArray()));
    }),
  );

  return { pos, netA, netB, flow, size, wires: new Float32Array(wires) };
}

function Particles({ count, still }: { count: number; still: boolean }) {
  const group = useRef<Group>(null);
  const points = useRef<ShaderMaterial>(null);
  const lines = useRef<LineBasicMaterial>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const data = useMemo(() => buildParticles(count), [count]);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMix: { value: 0 },
      uDim: { value: 0 },
      uPixel: { value: 1 },
      uMouse: { value: new Vector2(9, 9) },
    }),
    [],
  );

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: -(e.clientY / innerHeight) * 2 + 1 };
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  useFrame(({ viewport, gl }, delta) => {
    const g = group.current;
    if (!g || !points.current) return;
    const u = points.current.uniforms;
    const ease = still ? 1 : Math.min(1, delta * 4);

    g.visible = rig.dim > 0.015 || u.uDim.value > 0.015;
    if (!still) u.uTime.value += Math.min(delta, 0.05);
    u.uMix.value += ((still ? 1 : rig.mix) - u.uMix.value) * ease;
    u.uDim.value += ((still ? 0.6 : rig.dim) - u.uDim.value) * ease;
    if (lines.current) {
      lines.current.opacity = Math.max(0, u.uMix.value - 0.6) * 0.55 * u.uDim.value;
    }
    u.uPixel.value = gl.getPixelRatio();

    const wide = viewport.width > 7;
    g.scale.setScalar(wide ? 1 : 0.66);
    g.position.x += ((wide ? 1.9 * rig.side : 0) - g.position.x) * ease;
    g.position.y = wide ? 0 : 1.1;

    const p = pointer.current;
    u.uMouse.value.set((p.x * viewport.width) / 2, (p.y * viewport.height) / 2);
    if (still) {
      g.rotation.set(0.12, -0.55, 0);
    } else {
      g.rotation.y += (-0.55 + p.x * 0.22 - g.rotation.y) * ease;
      g.rotation.x += (0.12 - p.y * 0.14 - g.rotation.x) * ease;
    }
  });

  return (
    <group ref={group}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
          <bufferAttribute attach="attributes-netA" args={[data.netA, 3]} />
          <bufferAttribute attach="attributes-netB" args={[data.netB, 3]} />
          <bufferAttribute attach="attributes-flow" args={[data.flow, 1]} />
          <bufferAttribute attach="attributes-size" args={[data.size, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={points}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </points>
      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.wires, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          ref={lines}
          color="#7f8cff"
          transparent
          opacity={0}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/** Client only: Stage loads this lazily once WebGL2 is known to work. */
export default function Scene() {
  const light = innerWidth < 800 || (navigator.hardwareConcurrency ?? 8) <= 4;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 50 }}
      dpr={[1, light ? 1.25 : 1.6]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      frameloop={still ? "demand" : "always"}
    >
      <Particles count={light ? PARTICLES.small : PARTICLES.full} still={still} />
    </Canvas>
  );
}

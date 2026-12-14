import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Line, Edges } from '@react-three/drei';
import * as THREE from 'three';

// A small production line (supplier → 5 process steps → customer) built from plain shapes.
// The same scene changes state as the page scrolls, one "beat" per Value Stream Mapping benefit:
//   0 hidden waste · 1 real lead time · 2 bottleneck vs takt · 3 future state · 4 faster delivery
//   5 see the whole flow · 6 one shared language (folds flat into a 2D map) · 7 decide with data
// Beats 3 and 4 show the improved line; the beats after them go back to today's line.
// The parent writes the target beat (a float, 0–7) into beatRef; nothing here re-renders on scroll.

// Beat numbers, in the order of BENEFITS in WhyVsmSection.
const BEAT = { waste: 0, leadTime: 1, bottleneck: 2, future: 3, delivery: 4, flow: 5, language: 6, data: 7 };

const lerp = THREE.MathUtils.lerp;
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (a, b, v) => {
  const x = clamp01((v - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const ease = (w) => smooth(0, 1, w);

const GREEN = '#22c55e';
const RED = '#ef4444';
const AMBER = '#f59e0b';
const BLUE = '#3b82f6';

const STATION_X = [-4, -2, 0, 2, 4];
const SUPPLIER_X = -6.4;
const CUSTOMER_X = 6.4;
const GAP_X = [-5.2, -3, -1, 1, 3, 5.2];
const PILE_NOW = [4, 3, 6, 4, 3, 4];
const PILE_FUTURE = [1, 0, 1, 0, 1, 1]; // gap 1 becomes a FIFO lane, gap 3 a supermarket
const CT_NOW = [0.95, 1.1, 1.85, 1.05, 0.8]; // bar heights (cycle time); step 3 is the bottleneck
const CT_FUTURE = [1.2, 1.22, 1.28, 1.2, 1.15];
const TAKT = 1.45;
const STATION_H = 0.9;
const CONVEYOR_Z = 0.85;
const LADDER_Z = 2.1;
const DATA = [
  { ct: '38 s', co: '10 min', up: '92%' },
  { ct: '45 s', co: '25 min', up: '88%' },
  { ct: '71 s', co: '45 min', up: '74%' },
  { ct: '41 s', co: '15 min', up: '90%' },
  { ct: '32 s', co: '5 min', up: '95%' }
];

// Camera per beat: where it sits and what it looks at.
const CAMERAS = [
  { pos: [-1.2, 4.6, 10.5], look: [-0.4, 0.6, 0.6] }, // waste
  { pos: [0, 6.5, 11], look: [0, -0.1, 1.5] }, // leadTime
  { pos: [0, 3.4, 12.5], look: [0, 1.6, 0] }, // bottleneck
  { pos: [0, 7, 14.5], look: [0, 0.6, 0] }, // future
  { pos: [0, 6, 12.5], look: [0, 0.2, 1.0] }, // delivery
  { pos: [0, 7, 14.5], look: [0, 0.6, 0] }, // flow
  { pos: [0, 1.3, 16], look: [0, 1.3, 0] }, // language
  { pos: [0, 5, 12.5], look: [0, 1.3, 0] } // data
];

const THEMES = {
  dark: {
    station: '#26262a', edge: '#8a8a93', part: '#a1a1aa', conveyor: '#2c2c31', pile: '#7a7a83',
    bar: '#5b5b63', paper: '#18181b', grid1: '#2e2e33', grid2: '#1f1f23', ladder: '#7a7a83'
  },
  light: {
    station: '#ffffff', edge: '#3f3f46', part: '#71717a', conveyor: '#e4e4e7', pile: '#a1a1aa',
    bar: '#b4b4bb', paper: '#ffffff', grid1: '#dcdce0', grid2: '#ececef', ladder: '#a1a1aa'
  }
};

const LABEL_BASE =
  'whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold border shadow-sm backdrop-blur-sm';
const LABEL_TONES = {
  neutral: 'bg-white/90 text-neutral-800 border-neutral-200 dark:bg-neutral-900/90 dark:text-neutral-200 dark:border-neutral-700',
  red: 'bg-white/90 text-red-600 border-red-200 dark:bg-neutral-900/90 dark:text-red-400 dark:border-red-900/70',
  green: 'bg-white/90 text-emerald-700 border-emerald-200 dark:bg-neutral-900/90 dark:text-emerald-400 dark:border-emerald-900/70',
  amber: 'bg-white/90 text-amber-700 border-amber-200 dark:bg-neutral-900/90 dark:text-amber-400 dark:border-amber-900/70',
  blue: 'bg-white/90 text-blue-700 border-blue-200 dark:bg-neutral-900/90 dark:text-blue-400 dark:border-blue-900/70',
  plain: 'text-neutral-700 dark:text-neutral-300'
};

// A DOM label pinned to a 3D point, faded by weight(S) every frame.
function Label({ S, weight, position, tone = 'neutral', children }) {
  const ref = useRef();
  useFrame(() => {
    const el = ref.current;
    if (!el) return;
    const o = clamp01(weight(S));
    el.style.opacity = o;
    el.style.visibility = o < 0.02 ? 'hidden' : 'visible';
  });
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
      <div
        ref={ref}
        style={{ opacity: 0, visibility: 'hidden' }}
        className={tone === 'plain' ? `whitespace-nowrap text-[11px] font-semibold ${LABEL_TONES.plain}` : `${LABEL_BASE} ${LABEL_TONES[tone]}`}
      >
        {children}
      </div>
    </Html>
  );
}

// Advances the shared state S and drives the camera. Rendered first so it runs before the others.
function Controller({ S, beatRef }) {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(), []);
  const pos = useMemo(() => new THREE.Vector3(), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    S.t += dt;
    S.b = lerp(S.b, beatRef.current, 1 - Math.exp(-dt * 4.5));
    const b = Math.min(7, Math.max(0, S.b));
    for (let i = 0; i < 8; i++) S.w[i] = clamp01(1 - Math.abs(b - i));
    S.future = smooth(BEAT.future - 0.7, BEAT.future, b) * (1 - smooth(BEAT.delivery, BEAT.delivery + 0.7, b));
    S.flatten = ease(S.w[BEAT.language]);

    const i0 = Math.floor(b);
    const i1 = Math.min(7, i0 + 1);
    const f = smooth(0, 1, b - i0);
    const a = CAMERAS[i0];
    const c = CAMERAS[i1];
    look.set(lerp(a.look[0], c.look[0], f), lerp(a.look[1], c.look[1], f), lerp(a.look[2], c.look[2], f));
    pos.set(lerp(a.pos[0], c.pos[0], f), lerp(a.pos[1], c.pos[1], f), lerp(a.pos[2], c.pos[2], f));
    // Narrow canvases pull the camera back so the whole line still fits.
    const k = Math.max(1, 2 / (size.width / size.height));
    tmp.copy(pos).sub(look).multiplyScalar(k).add(look);
    camera.position.copy(tmp);
    camera.lookAt(look);
  });
  return null;
}

function Box({ size, position, color, edge, matRef, emissive = '#000000' }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial ref={matRef} color={color} emissive={emissive} emissiveIntensity={0} roughness={0.75} />
      <Edges color={edge} threshold={15} />
    </mesh>
  );
}

// Supplier / customer: the VSM factory icon (a box with a sawtooth roof).
function FactoryIcon({ x, th }) {
  return (
    <group position={[x, 0, 0]}>
      <Box size={[1.3, 0.8, 1.2]} position={[0, 0.4, 0]} color={th.station} edge={th.edge} />
      {[-0.42, 0, 0.42].map((dx) => (
        <mesh key={dx} position={[dx, 0.8 + 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.24, 1.2, 3]} />
          <meshStandardMaterial color={th.station} roughness={0.75} />
          <Edges color={th.edge} threshold={15} />
        </mesh>
      ))}
    </group>
  );
}

function Stations({ S, th }) {
  const bottleneckMat = useRef();
  useFrame(() => {
    if (bottleneckMat.current) {
      bottleneckMat.current.emissiveIntensity = ease(S.w[BEAT.bottleneck]) * (1 - S.future) * 0.55;
    }
  });
  return (
    <>
      {STATION_X.map((x, i) => (
        <Box
          key={x}
          size={[1.2, STATION_H, 1]}
          position={[x, STATION_H / 2, 0]}
          color={th.station}
          edge={th.edge}
          emissive={i === 2 ? AMBER : '#000000'}
          matRef={i === 2 ? bottleneckMat : undefined}
        />
      ))}
      <FactoryIcon x={SUPPLIER_X} th={th} />
      <FactoryIcon x={CUSTOMER_X} th={th} />
      <Box size={[1.9, 0.55, 0.5]} position={[0, 3.0, -0.3]} color={th.station} edge={th.edge} />
    </>
  );
}

// Inventory triangles between steps: big piles now, almost none in the future state.
const PILE_SLOTS = [[-0.26, 0], [0, 0], [0.26, 0], [-0.13, 1], [0.13, 1], [0, 2]];
function Piles({ S, th }) {
  // One material shared by every cone, so one colour update re-tints all piles.
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.6 }), []);
  const cones = useRef([]);
  const grey = useMemo(() => new THREE.Color(), []);
  const red = useMemo(() => new THREE.Color(RED), []);
  useFrame(() => {
    const glow = ease(S.w[BEAT.waste]) * (1 - S.future) * (0.8 + 0.2 * Math.sin(S.t * 4));
    mat.color.copy(grey.set(th.pile)).lerp(red, glow);
    mat.emissive.copy(red).multiplyScalar(glow * 0.25);
    GAP_X.forEach((_, g) => {
      const n = lerp(PILE_NOW[g], PILE_FUTURE[g], S.future);
      for (let i = 0; i < PILE_NOW[g]; i++) {
        const m = cones.current[g * 6 + i];
        if (m) m.scale.setScalar(Math.max(0.0001, clamp01(n - i)));
      }
    });
  });
  return GAP_X.map((gx, g) =>
    PILE_SLOTS.slice(0, PILE_NOW[g]).map(([dx, layer], i) => (
      <mesh
        key={`${g}-${i}`}
        ref={(m) => (cones.current[g * 6 + i] = m)}
        position={[gx + dx, 0.14 + layer * 0.27, 0]}
        rotation={[0, Math.PI, 0]}
        material={mat}
      >
        <coneGeometry args={[0.13, 0.28, 3]} />
      </mesh>
    ))
  );
}

// Parts riding the conveyor. They slow down and bunch up where inventory piles sit,
// and turn green while a step is working on them (value-add time).
const PART_COUNT = 18;
function Parts({ S, th }) {
  const ref = useRef();
  const xs = useMemo(() => Array.from({ length: PART_COUNT }, (_, i) => -6.4 + (i / PART_COUNT) * 12.8), []);
  const obj = useMemo(() => new THREE.Object3D(), []);
  const col = useMemo(() => new THREE.Color(), []);
  const neutral = useMemo(() => new THREE.Color(th.part), [th.part]);
  const green = useMemo(() => new THREE.Color(GREEN), []);
  useLayoutEffect(() => {
    for (let i = 0; i < PART_COUNT; i++) ref.current.setColorAt(i, neutral);
  }, [neutral]);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const show = Math.max(0.0001, 1 - S.flatten);
    const tint = 0.35 + 0.65 * Math.max(ease(S.w[BEAT.leadTime]), ease(S.w[BEAT.delivery]));
    for (let i = 0; i < PART_COUNT; i++) {
      let x = xs[i];
      let v = lerp(0.5, 1.3, S.future);
      for (let g = 0; g < GAP_X.length; g++) {
        if (Math.abs(x - GAP_X[g]) < 0.4) {
          v /= 1 + PILE_NOW[g] * 1.1 * (1 - S.future);
          break;
        }
      }
      x += v * dt;
      if (x > 6.6) x = -6.6;
      xs[i] = x;
      obj.position.set(x, 0.14, CONVEYOR_Z);
      obj.scale.setScalar(show);
      obj.updateMatrix();
      ref.current.setMatrixAt(i, obj.matrix);
      col.copy(neutral);
      if (STATION_X.some((sx) => Math.abs(x - sx) < 0.6)) col.lerp(green, tint);
      ref.current.setColorAt(i, col);
    }
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, PART_COUNT]}>
      <boxGeometry args={[0.17, 0.17, 0.17]} />
      <meshStandardMaterial color="#ffffff" roughness={0.6} />
    </instancedMesh>
  );
}

function Conveyor({ S, th }) {
  const ref = useRef();
  useFrame(() => {
    if (ref.current) ref.current.scale.y = Math.max(0.0001, 1 - S.flatten);
  });
  return (
    <mesh ref={ref} position={[0, 0.025, CONVEYOR_Z]}>
      <boxGeometry args={[13.6, 0.05, 0.42]} />
      <meshStandardMaterial color={th.conveyor} roughness={0.9} />
    </mesh>
  );
}

// Parts looping back from step 4 to step 2: rework.
function Rework({ S }) {
  const cubes = useRef([]);
  const line = useRef();
  const points = useMemo(
    () => new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(2, 0.25, CONVEYOR_Z),
      new THREE.Vector3(0, 3.1, CONVEYOR_Z),
      new THREE.Vector3(-2, 0.25, CONVEYOR_Z)
    ).getPoints(32),
    []
  );
  useFrame((_, delta) => {
    const vis = ease(S.w[BEAT.waste]) * (1 - S.future);
    cubes.current.forEach((m, i) => {
      if (!m) return;
      const s = (S.t * 0.3 + i / 3) % 1;
      m.position.set(lerp(2, -2, s), 0.25 + Math.sin(Math.PI * s) * 1.42, CONVEYOR_Z);
      m.scale.setScalar(Math.max(0.0001, vis));
    });
    if (line.current) {
      line.current.material.opacity = vis * 0.8;
      line.current.material.dashOffset -= Math.min(delta, 0.05) * 0.6;
      line.current.visible = vis > 0.01;
    }
  });
  return (
    <>
      <Line ref={line} points={points} color={RED} lineWidth={1.5} dashed dashSize={0.18} gapSize={0.12} transparent opacity={0} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(m) => (cubes.current[i] = m)}>
          <boxGeometry args={[0.17, 0.17, 0.17]} />
          <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </>
  );
}

// Information flow: customer orders → production control → schedules to the supplier and each step.
function InfoFlow({ S }) {
  const refs = useRef([]);
  const paths = useMemo(() => {
    const curve = (a, m, b) =>
      new THREE.QuadraticBezierCurve3(new THREE.Vector3(...a), new THREE.Vector3(...m), new THREE.Vector3(...b)).getPoints(28);
    return [
      curve([CUSTOMER_X, 1.15, 0], [4.6, 3.6, -0.25], [0.95, 3.0, -0.3]),
      curve([-0.95, 3.0, -0.3], [-4.6, 3.6, -0.25], [SUPPLIER_X, 1.15, 0]),
      ...STATION_X.map((x) => [new THREE.Vector3(x * 0.2, 2.72, -0.3), new THREE.Vector3(x, STATION_H + 0.02, -0.15)])
    ];
  }, []);
  useFrame((_, delta) => {
    const o = 0.16 + 0.84 * Math.max(ease(S.w[BEAT.flow]), S.flatten * 0.9, ease(S.w[BEAT.data]) * 0.5);
    refs.current.forEach((l) => {
      if (!l) return;
      l.material.opacity = o;
      l.material.dashOffset -= Math.min(delta, 0.05) * 0.5;
    });
  });
  return paths.map((pts, i) => (
    <Line
      key={i}
      ref={(l) => (refs.current[i] = l)}
      points={pts}
      color={BLUE}
      lineWidth={i < 2 ? 1.8 : 1.2}
      dashed
      dashSize={0.22}
      gapSize={0.14}
      transparent
      opacity={0.2}
    />
  ));
}

// The VSM timeline ("ladder"): long grey waiting segments, tiny green value-add slices.
// In the future state the waiting segments shrink, so the whole bar (the lead time) gets shorter.
function Ladder({ S, th }) {
  const group = useRef();
  const waits = useRef([]);
  const vas = useRef([]);
  const waitMat = useMemo(() => new THREE.MeshStandardMaterial({ transparent: true, opacity: 0 }), []);
  const vaMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: GREEN, emissive: GREEN, emissiveIntensity: 0.3, transparent: true, opacity: 0 }),
    []
  );
  const waitLabel = useRef();
  const vaLabel = useRef();
  const end = useRef();
  const vis = (s) => Math.max(ease(s.w[BEAT.leadTime]), ease(s.w[BEAT.delivery]), s.flatten * 0.8);
  useFrame(() => {
    const v = vis(S);
    if (group.current) group.current.visible = v > 0.01;
    waitMat.color.set(th.ladder);
    waitMat.opacity = v * 0.9;
    vaMat.opacity = v;
    const fl = S.flatten;
    let x = -6.2;
    for (let g = 0; g < GAP_X.length; g++) {
      const w = lerp(0.35 + PILE_NOW[g] * 0.38, 0.35 + PILE_FUTURE[g] * 0.38, S.future);
      const m = waits.current[g];
      if (m) {
        m.position.set(x + w / 2, 0.04 - fl * 0.25, LADDER_Z);
        m.scale.x = w;
      }
      if (g === 0 && waitLabel.current) waitLabel.current.position.set(x + w / 2, 0.5, LADDER_Z);
      x += w;
      if (g < STATION_X.length) {
        const va = vas.current[g];
        if (va) va.position.set(x + 0.06, 0.04 - fl * 0.55, LADDER_Z + 0.3 * (1 - fl));
        if (g === 0 && vaLabel.current) vaLabel.current.position.set(x + 0.06, 0.45, LADDER_Z + 0.75);
        x += 0.12;
      }
    }
    if (end.current) end.current.position.set(x + 0.2, 0.45, LADDER_Z);
  });
  return (
    <group ref={group}>
      {GAP_X.map((_, g) => (
        <mesh key={`w${g}`} ref={(m) => (waits.current[g] = m)} material={waitMat}>
          <boxGeometry args={[1, 0.08, 0.18]} />
        </mesh>
      ))}
      {STATION_X.map((_, g) => (
        <mesh key={`v${g}`} ref={(m) => (vas.current[g] = m)} material={vaMat}>
          <boxGeometry args={[0.12, 0.08, 0.18]} />
        </mesh>
      ))}
      <group ref={waitLabel}>
        <Label S={S} weight={(s) => Math.max(ease(s.w[BEAT.leadTime]), ease(s.w[BEAT.delivery])) * (1 - s.future * 0.4)} position={[0, 0, 0]}>Waiting time</Label>
      </group>
      <group ref={vaLabel}>
        <Label S={S} weight={(s) => Math.max(ease(s.w[BEAT.leadTime]), ease(s.w[BEAT.delivery]))} position={[0, 0, 0]} tone="green">Value-add time</Label>
      </group>
      <group ref={end}>
        <Label S={S} weight={(s) => ease(s.w[BEAT.leadTime]) * (1 - s.future)} position={[0.7, 0, 0]}>Total lead time</Label>
        <Label S={S} weight={(s) => ease(s.w[BEAT.delivery]) * s.future} position={[0.9, 0, 0]} tone="green">Shorter lead time</Label>
      </group>
    </group>
  );
}

// Cycle-time bars on top of each step against the takt-time plane.
function Bottleneck({ S, th }) {
  const group = useRef();
  const bars = useRef([]);
  const mats = useRef([]);
  const plane = useRef();
  const edge = useRef();
  const neutral = useMemo(() => new THREE.Color(), []);
  const amber = useMemo(() => new THREE.Color(AMBER), []);
  useFrame(() => {
    // Summed, not max: the two beats are neighbours, so the bars stay up while they rebalance.
    const grow = clamp01(ease(S.w[BEAT.bottleneck]) + ease(S.w[BEAT.future]));
    if (group.current) group.current.visible = grow > 0.01;
    neutral.set(th.bar);
    STATION_X.forEach((_, i) => {
      const full = lerp(CT_NOW[i], CT_FUTURE[i], S.future);
      const h = Math.max(0.001, full * grow);
      const m = bars.current[i];
      if (m) {
        m.scale.y = h;
        m.position.y = STATION_H + h / 2;
      }
      const mat = mats.current[i];
      if (mat) {
        mat.color.copy(neutral).lerp(amber, clamp01((full - TAKT) / 0.25));
        mat.opacity = grow;
      }
    });
    if (plane.current) plane.current.opacity = 0.16 * grow;
    if (edge.current) edge.current.opacity = 0.9 * grow;
  });
  const top = STATION_H + TAKT;
  return (
    <group ref={group}>
      {STATION_X.map((x, i) => (
        <mesh key={x} ref={(m) => (bars.current[i] = m)} position={[x, STATION_H, 0]}>
          <boxGeometry args={[0.45, 1, 0.35]} />
          <meshStandardMaterial ref={(m) => (mats.current[i] = m)} transparent opacity={0} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, top, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10.4, 1.1]} />
        <meshBasicMaterial ref={plane} color={AMBER} transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, top, 0.55]}>
        <boxGeometry args={[10.4, 0.018, 0.018]} />
        <meshBasicMaterial ref={edge} color={AMBER} transparent opacity={0} />
      </mesh>
      <Label S={S} weight={(s) => ease(s.w[BEAT.bottleneck]) + ease(s.w[BEAT.future])} position={[5.9, top, 0.4]} tone="amber">Takt time</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.bottleneck]) * (1 - s.future)} position={[0, STATION_H + CT_NOW[2] + 0.35, 0]} tone="amber">Bottleneck</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.future])} position={[0, top + 0.55, 0]} tone="green">Balanced to takt</Label>
    </group>
  );
}

// Future-state additions: a FIFO lane and a supermarket replace two inventory piles.
function FutureParts({ S }) {
  const fifo = useRef();
  const market = useRef();
  useFrame(() => {
    const s = Math.max(0.0001, S.future);
    fifo.current?.scale.setScalar(s);
    market.current?.scale.setScalar(s);
  });
  const mat = <meshStandardMaterial color={GREEN} roughness={0.6} />;
  return (
    <>
      <group ref={fifo} position={[GAP_X[1], 0, 0]}>
        {[-0.22, 0.22].map((z) => (
          <mesh key={z} position={[0, 0.05, z]}>
            <boxGeometry args={[0.72, 0.05, 0.05]} />
            {mat}
          </mesh>
        ))}
      </group>
      <group ref={market} position={[GAP_X[3], 0, 0]}>
        {[0.1, 0.38, 0.66].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <boxGeometry args={[0.6, 0.04, 0.45]} />
            {mat}
          </mesh>
        ))}
        {[-0.3, 0.3].map((x) => (
          <mesh key={x} position={[x, 0.38, 0]}>
            <boxGeometry args={[0.04, 0.76, 0.45]} />
            {mat}
          </mesh>
        ))}
      </group>
      <Label S={S} weight={(s) => s.future * Math.max(ease(s.w[BEAT.future]), ease(s.w[BEAT.delivery]) * 0.7)} position={[GAP_X[1], 0.55, 0]} tone="green">FIFO lane</Label>
      <Label S={S} weight={(s) => s.future * Math.max(ease(s.w[BEAT.future]), ease(s.w[BEAT.delivery]) * 0.7)} position={[GAP_X[3], 1.05, 0]} tone="green">Supermarket</Label>
    </>
  );
}

// A delivery truck shuttling to the customer; it runs more often in the future state.
function Truck({ S, th }) {
  const ref = useRef();
  const phase = useRef(0);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    phase.current = (phase.current + dt * lerp(0.22, 0.6, S.future)) % 1;
    const s = phase.current;
    const fade = smooth(0, 0.12, s) * (1 - smooth(0.88, 1, s)) * (1 - S.flatten);
    if (ref.current) {
      ref.current.position.set(lerp(4.7, 6.3, s), 0, 1.5);
      ref.current.scale.setScalar(Math.max(0.0001, fade));
    }
  });
  return (
    <group ref={ref}>
      <mesh position={[-0.12, 0.22, 0]}>
        <boxGeometry args={[0.55, 0.34, 0.36]} />
        <meshStandardMaterial color={th.station} roughness={0.7} />
        <Edges color={th.edge} threshold={15} />
      </mesh>
      <mesh position={[0.28, 0.17, 0]}>
        <boxGeometry args={[0.22, 0.24, 0.36]} />
        <meshStandardMaterial color={BLUE} roughness={0.6} />
      </mesh>
    </group>
  );
}

// Data cards floating above each step. The frame hook lives outside <Html>, whose children
// render in a separate React root where R3F hooks are not available.
function DataCards({ S }) {
  return STATION_X.map((x, i) => <DataCard key={x} S={S} index={i} x={x} />);
}
function DataCard({ S, index, x }) {
  const ref = useRef();
  useFrame(() => {
    const o = ease(S.w[BEAT.data]);
    if (!ref.current) return;
    ref.current.style.opacity = o;
    ref.current.style.visibility = o < 0.02 ? 'hidden' : 'visible';
    ref.current.style.transform = `translateY(${(1 - o) * 8}px)`;
  });
  const d = DATA[index];
  const slow = index === 2;
  return (
    <Html position={[x, 2.15, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
    <div
      ref={ref}
      style={{ opacity: 0, visibility: 'hidden' }}
      className={`rounded-lg border px-2 py-1.5 text-[10px] leading-[1.35] shadow-sm whitespace-nowrap bg-white/95 dark:bg-neutral-900/95 ${
        slow ? 'border-amber-300 dark:border-amber-700/80' : 'border-neutral-200 dark:border-neutral-700'
      }`}
    >
      <div className="font-bold text-neutral-900 dark:text-white mb-0.5">Step {index + 1}</div>
      <div className="text-neutral-600 dark:text-neutral-400">
        CT <span className={`font-semibold ${slow ? 'text-amber-600 dark:text-amber-400' : 'text-neutral-900 dark:text-neutral-100'}`}>{d.ct}</span>
      </div>
      <div className="text-neutral-600 dark:text-neutral-400">C/O <span className="font-semibold text-neutral-900 dark:text-neutral-100">{d.co}</span></div>
      <div className="text-neutral-600 dark:text-neutral-400">Uptime <span className="font-semibold text-neutral-900 dark:text-neutral-100">{d.up}</span></div>
    </div>
    </Html>
  );
}

// Paper sheet behind the line while it is folded flat into a 2D map.
function Paper({ S, th }) {
  const mat = useRef();
  const grid = useRef();
  useFrame(() => {
    if (mat.current) mat.current.opacity = S.flatten * 0.95;
    if (grid.current) {
      grid.current.visible = S.flatten < 0.98;
      grid.current.material.opacity = 0.6 * (1 - S.flatten);
    }
  });
  return (
    <>
      <mesh position={[0, 1.35, -0.6]}>
        <planeGeometry args={[15.6, 5.6]} />
        <meshBasicMaterial ref={mat} color={th.paper} transparent opacity={0} depthWrite={false} />
      </mesh>
      <gridHelper ref={grid} args={[18, 36, th.grid1, th.grid2]} position={[0, -0.001, 0.6]} material-transparent />
      <Label S={S} weight={(s) => s.flatten} position={[-6.2, 3.85, 0]} tone="plain">Current State Map</Label>
    </>
  );
}

function Line3D({ S, th }) {
  const group = useRef();
  useFrame(() => {
    if (group.current) group.current.scale.z = lerp(1, 0.04, S.flatten);
  });
  return (
    <group ref={group}>
      <Stations S={S} th={th} />
      <Conveyor S={S} th={th} />
      <Piles S={S} th={th} />
      <Parts S={S} th={th} />
      <Rework S={S} />
      <InfoFlow S={S} />
      <Ladder S={S} th={th} />
      <Bottleneck S={S} th={th} />
      <FutureParts S={S} />
      <Truck S={S} th={th} />
      <DataCards S={S} />
      <Label S={S} weight={(s) => Math.max(ease(s.w[BEAT.flow]), s.flatten)} position={[SUPPLIER_X, 1.55, 0]}>Supplier</Label>
      <Label S={S} weight={(s) => Math.max(ease(s.w[BEAT.flow]), s.flatten)} position={[CUSTOMER_X, 1.55, 0]}>Customer</Label>
      <Label S={S} weight={(s) => Math.max(ease(s.w[BEAT.flow]), s.flatten, ease(s.w[BEAT.data]) * 0.6)} position={[0, 3.0, 0]} tone="plain">Production control</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.flow])} position={[4.2, 3.55, 0]} tone="blue">Information flow</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.flow])} position={[-2.9, -0.05, CONVEYOR_Z + 0.55]}>Material flow</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.waste]) * (1 - s.future)} position={[0, 1.95, CONVEYOR_Z]} tone="red">Rework</Label>
      <Label S={S} weight={(s) => ease(s.w[BEAT.waste]) * (1 - s.future)} position={[GAP_X[2], 1.05, 0]} tone="red">Waiting inventory</Label>
      {STATION_X.map((x, i) => (
        <Label key={x} S={S} weight={(s) => s.flatten} position={[x, STATION_H / 2, 0]} tone="plain">Step {i + 1}</Label>
      ))}
    </group>
  );
}

export const FactoryScene = React.memo(function FactoryScene({ beatRef, dark, active }) {
  const S = useMemo(() => ({ t: 0, b: beatRef.current, w: new Array(8).fill(0), future: 0, flatten: 0 }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const th = dark ? THEMES.dark : THEMES.light;
  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: CAMERAS[0].pos, fov: 35 }}
      gl={{ alpha: true, antialias: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Controller S={S} beatRef={beatRef} />
      <ambientLight intensity={dark ? 0.75 : 1.0} />
      <directionalLight position={[5, 9, 7]} intensity={dark ? 1.1 : 1.3} />
      <directionalLight position={[-6, 4, -4]} intensity={0.35} />
      <Paper S={S} th={th} />
      <Line3D S={S} th={th} />
    </Canvas>
  );
});

export default FactoryScene;

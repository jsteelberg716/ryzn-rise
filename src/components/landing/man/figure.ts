import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Bone,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  InterleavedBuffer,
  InterleavedBufferAttribute,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshPhongMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  Quaternion,
  Scene,
  Skeleton,
  SkinnedMesh,
  SRGBColorSpace,
  Vector2,
  Vector4,
  WebGLRenderer,
  type Material,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

/* The app's own 3D man, drawn live. His body, how he moves in each lift and
   the way he is lit all come from the app (ExerciseFigure.swift), so there is
   no film here that could look blocky or stutter. */

export type Lift =
  | 'barbell-bench-press'
  | 'pull-up'
  | 'barbell-back-squat'
  | 'overhead-press'
  | 'romanian-deadlift';
export type What = 'man' | 'back' | Lift;

export interface Figure {
  resize(w: number, h: number): void;
  /** `t` in seconds. */
  draw(t: number): void;
  /** Another lift in the same picture. */
  show(what: What): Promise<void>;
  /** Out of sight: gives its memory back until the next `resize`. */
  rest(): void;
  /** Fewer pixels, for a phone that cannot keep up. */
  ease(): void;
  dispose(): void;
}

/* ---------- Files: a packed header, then plain numbers ---------- */

interface File {
  head: Record<string, unknown>;
  part(name: string): Uint8Array<ArrayBuffer>;
}
const files = new Map<string, Promise<File>>();
const load = (name: string) => {
  let f = files.get(name);
  if (!f) {
    f = fetch(`/man/${name}.bin`).then(async (r) => {
      if (!r.ok || !r.body) throw new Error(`${name}: ${r.status}`);
      const all = await new Response(r.body.pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
      const long = new DataView(all).getUint32(0, true);
      const head = JSON.parse(new TextDecoder().decode(new Uint8Array(all, 4, long)));
      return {
        head,
        part: (k: string) => new Uint8Array(all, 4 + long + head.at[k][0], head.at[k][1]),
      };
    });
    f.catch(() => files.delete(name));
    files.set(name, f);
  }
  return f;
};

/** Rows of numbers kept as steps from one to the next. */
const rows = (b: Uint8Array, n: number, unit: number) => {
  const all = b.length / 2;
  const out = new Float32Array(all);
  let last = 0;
  for (let i = 0; i < all; i++) {
    if (i % n === 0) last = 0;
    const u = b[i] | (b[all + i] << 8);
    last += (u >> 1) ^ -(u & 1);
    out[i] = last / unit;
  }
  return out;
};

/* ---------- Body ---------- */

interface Body {
  position: Float32Array;
  normal: Float32Array;
  geometry: BufferGeometry;
  inverses: Matrix4[];
}
let body: Promise<Body> | null = null;
const loadBody = () =>
  (body ??= load('body')
    .then((f) => {
      const n = f.head.n as number;
      const low = f.head.low as number[];
      const size = f.head.size as number[];
      const view = <T>(k: string, make: (b: ArrayBuffer, at: number, count: number) => T, bytes: number) => {
        const p = f.part(k);
        return make(p.buffer, p.byteOffset, p.byteLength / bytes);
      };
      const p = view('position', (b, a, c) => new Uint16Array(b, a, c), 2);
      const q = view('normal', (b, a, c) => new Int16Array(b, a, c), 2);
      const position = new Float32Array(n * 3);
      const normal = new Float32Array(n * 3);
      for (let v = 0; v < n; v++)
        for (let k = 0; k < 3; k++) {
          position[v * 3 + k] = low[k] + (p[v * 4 + k] / 65535) * size[k];
          normal[v * 3 + k] = q[v * 4 + k] / 32767;
        }
      const g = new BufferGeometry();
      g.setIndex(new BufferAttribute(view('index', (b, a, c) => new Uint16Array(b, a, c), 2), 1));
      g.setAttribute('position', new BufferAttribute(position, 3));
      g.setAttribute('normal', new BufferAttribute(normal, 3));
      g.setAttribute('skinIndex', new BufferAttribute(f.part('bone'), 4));
      g.setAttribute('skinWeight', new BufferAttribute(f.part('weight'), 4, true));
      g.setAttribute('look', new BufferAttribute(f.part('look'), 4, true));
      const m = new InterleavedBuffer(f.part('muscle'), 16);
      for (let i = 0; i < 4; i++) g.setAttribute(`muscle${i}`, new InterleavedBufferAttribute(m, 4, i * 4, true));
      const rest = view('rest', (b, a, c) => new Float32Array(b, a, c), 4);
      const inverses = Array.from({ length: f.head.bones as number }, (_, i) =>
        new Matrix4().fromArray(rest, i * 16).invert(),
      );
      return { position, normal, geometry: g, inverses };
    })
    .catch((e) => {
      body = null;
      throw e;
    }));

/* ---------- Look: the app's, line by line ---------- */

const srgb = (r: number, g: number, b: number) => new Color().setRGB(r, g, b, SRGBColorSpace);
/* three.js makes a small highlight far brighter than the app does. */
const shine = (x: number) => srgb(x, x, x).multiplyScalar(1 / 23.5);
const plain = (color: Color, x: number) => {
  const m = new MeshPhongMaterial({ color, specular: shine(x), shininess: 45 });
  m.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      '#include <opaque_fragment>',
      `outgoingLight += vec3(.13, .40, .82) * pow(1. - saturate(dot(normal, normalize(vViewPosition))), 3.) * .22;
      #include <opaque_fragment>`,
    );
  };
  return m;
};

const skin = (levels: Vector4[]) => {
  const m = new MeshPhongMaterial({ color: srgb(0.2, 0.235, 0.29), specular: shine(0.12), shininess: 45 });
  m.onBeforeCompile = (s) => {
    s.uniforms.levels = { value: levels };
    s.vertexShader = s.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec4 look, muscle0, muscle1, muscle2, muscle3;
        uniform vec4 levels[4];
        varying float vGlow;
        varying vec3 vLook;
        float most(vec4 share, vec4 level) {
          vec4 g = share * share * (3. - 2. * share) * level;
          return max(max(g.x, g.y), max(g.z, g.w));
        }`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vLook = look.xyz;
        vGlow = max(max(most(muscle0, levels[0]), most(muscle1, levels[1])), max(most(muscle2, levels[2]), most(vec4(muscle3.xyz, 0.), levels[3])));
        /* A working muscle shortens and stands out, most in the middle. */
        transformed += normal * vGlow * muscle3.w * (255. / 16000.);`,
      );
    s.fragmentShader = s.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vGlow;
        varying vec3 vLook;`,
      )
      .replace(
        '#include <color_fragment>',
        `float shade = mix(.30, 1., pow(vLook.z, 1. + 1.6 * vGlow));
        vec2 edge = vLook.xy - .5, soft = max(fwidth(edge), .0001);
        float shorts = smoothstep(-soft.x, soft.x, edge.x);
        float band = shorts * smoothstep(-soft.y, soft.y, .40 - edge.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.022, .026, .036), shorts);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.03, .20, .52), band);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.018, .105, .33), saturate(vGlow * 1.1)) * shade;`,
      )
      .replace(
        '#include <specularmap_fragment>',
        'float specularStrength = (1. - .6 * shorts) * shade;',
      )
      .replace(
        '#include <opaque_fragment>',
        `/* A thin bright line right at his edge, a little softer blue behind it. No light outside him. */
        float turned = dot(normal, normalize(vViewPosition)), facing = saturate(turned);
        float rim = pow(1. - facing, 3.), line = smoothstep(.7, .97, 1. - facing), dark = mix(.3, 1., vLook.z) * smoothstep(-.45, -.1, turned); /* not where skin folds away */
        outgoingLight += (vec3(.06, .30, .90) * rim * .45 + vec3(.10, .42, 1.) * line * .65) * dark;
        outgoingLight += vec3(.005, .06, .20) * vGlow * (.25 + .75 * facing) * dark * dark;
        #include <opaque_fragment>`,
      );
  };
  return m;
};

/* ---------- Gear, in metres ---------- */

const disc = (radius: number, width: number) => {
  const e = Math.min(width * 0.32, 0.014);
  const h = width / 2;
  const side = [new Vector2(0, -h)];
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * (Math.PI / 2);
    side.push(new Vector2(radius - e + e * Math.sin(a), -h + e - e * Math.cos(a)));
  }
  for (let i = 0; i <= 5; i++) {
    const a = (i / 5) * (Math.PI / 2);
    side.push(new Vector2(radius - e + e * Math.cos(a), h - e + e * Math.sin(a)));
  }
  side.push(new Vector2(0, h));
  return new LatheGeometry(side, 72);
};

const gear = (lift: Lift) => {
  const steel = plain(srgb(0.13, 0.15, 0.19), 0.4);
  const pad = plain(srgb(0.075, 0.085, 0.11), 0.25);
  const chrome = plain(srgb(0.42, 0.47, 0.55), 0.9);
  const blue = plain(srgb(0.172, 0.476, 0.78), 0.6);
  const still = new Group();
  const bar = new Group();
  const box = (size: number[], at: number[], round: number, m: Material) => {
    const b = new Mesh(new RoundedBoxGeometry(size[0], size[1], size[2], 4, round), m);
    b.position.fromArray(at);
    still.add(b);
  };
  const rod = (r: number, long: number, x: number, m: Material, plate = false) => {
    const b = new Mesh(plate ? disc(r, long) : new CylinderGeometry(r, r, long, 40), m);
    b.position.x = x;
    b.rotation.z = Math.PI / 2;
    bar.add(b);
  };
  const loadBar = (plates: number[]) => {
    rod(0.0145, 1.42, 0, chrome);
    for (const s of [1, -1]) {
      rod(0.025, 0.36, s * 0.855, chrome);
      rod(0.036, 0.03, s * 0.69, chrome);
      plates.forEach((r, i) => {
        const x = s * (0.733 + 0.052 * i);
        rod(r, 0.046, x, steel, true);
        rod(r * 0.6, 0.0475, x, blue, true);
        rod(r * 0.555, 0.049, x, steel, true);
      });
    }
  };
  if (lift === 'barbell-bench-press') {
    box([0.29, 0.065, 1.16], [0, 0.4075, -0.29], 0.03, pad);
    box([0.06, 0.045, 1.05], [0, 0.352, -0.29], 0.012, steel);
    for (const x of [-0.56, 0.56]) {
      box([0.055, 1.16, 0.055], [x, 0.58, -0.7], 0.012, steel);
      box([0.055, 0.045, 0.62], [x, 0.0225, -0.6], 0.012, steel);
      box([0.045, 0.022, 0.1], [x, 1.045, -0.645], 0.008, pad);
      box([0.045, 0.06, 0.016], [x, 1.07, -0.602], 0.006, pad);
    }
    box([1.12, 0.045, 0.045], [0, 0.2, -0.7], 0.012, steel);
    for (const z of [0.14, -0.74]) {
      box([0.05, 0.34, 0.05], [0, 0.18, z], 0.012, steel);
      box([0.46, 0.04, 0.055], [0, 0.02, z], 0.015, steel);
    }
    loadBar([0.205, 0.165]);
  } else if (lift === 'pull-up') {
    rod(0.0145, 1.36, 0, chrome);
    for (const s of [1, -1]) {
      rod(0.03, 0.1, s * 0.7, steel, true);
      rod(0.0305, 0.012, s * 0.665, blue);
      rod(0.022, 0.02, s * 0.635, chrome);
    }
  } else loadBar({ 'barbell-back-squat': [0.225, 0.225], 'overhead-press': [0.205], 'romanian-deadlift': [0.205, 0.165] }[lift]);
  for (const g of [still, bar])
    g.traverse((o) => {
      o.castShadow = o.receiveShadow = true;
    });
  return { still, bar };
};

/* ---------- What he does ---------- */

interface Act {
  root: Group;
  /** Puts everything where it is at `t` seconds. */
  move(t: number): void;
  aim(camera: PerspectiveCamera, aspect: number): void;
}
const DEG = Math.PI / 180;
const smooth = (x: number) => x * x * (3 - 2 * x);
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/* The order of the muscles in the file. */
const M = { chest: 0, frontDelt: 1, sideDelt: 2, rearDelt: 3, triceps: 4, biceps: 5, lats: 7, traps: 8, abs: 9, quads: 10, hamstrings: 11, lowerBack: 14 };

/* One turn: which muscles light up, when (0 to 1) and for how long. */
const TOUR: [number[], number, number][] = [
  [[M.chest], 0, 0.15],
  [[M.abs], 0.1, 0.11],
  [[M.sideDelt, M.frontDelt], 0.21, 0.12],
  [[M.triceps, M.biceps], 0.31, 0.12],
  [[M.lats], 0.44, 0.13],
  [[M.traps, M.rearDelt], 0.54, 0.13],
  [[M.lowerBack, M.hamstrings], 0.65, 0.13],
  [[M.triceps, M.sideDelt], 0.76, 0.11],
  [[M.biceps, M.quads], 0.86, 0.12],
];
const BACK: [number, number][] = [[M.lats, 0], [M.traps, 0.25], [M.rearDelt, 0.5], [M.triceps, 0.6], [M.lowerBack, 0.8]];

const standing = (b: Body, back: boolean, light: (muscle: number, x: number) => void): Omit<Act, 'root'> & { mesh: Mesh } => {
  const mesh = new Mesh(b.geometry);
  return {
    mesh,
    move(t) {
      if (back) {
        const k = (t / 6) % 1;
        mesh.rotation.y = (180 + 16 * Math.sin(2 * Math.PI * k)) * DEG;
        for (const [m, at] of BACK) light(m, 0.62 + 0.38 * Math.sin(2 * Math.PI * (k + at)));
        return;
      }
      const k = (t / 10) % 1;
      mesh.rotation.y = (-18 + 360 * k) * DEG;
      for (const [all, at, wide] of TOUR) {
        const off = Math.abs(((((k - at + 0.5) % 1) + 1) % 1) - 0.5);
        const x = smooth(clamp(1.35 * (1 - off / wide)));
        if (x > 0) all.forEach((m) => light(m, x));
      }
    },
    aim(camera) {
      const [y, far, look, tall] = back ? [1.18, 4.2, 1.36, 0.98] : [1.12, 5.6, 1.165, 1.42];
      camera.position.set(0, y, far);
      camera.lookAt(0, look, 0);
      camera.fov = (2 * Math.atan(tall / 2 / far)) / DEG;
    },
  };
};

const lifting = async (b: Body, name: Lift, light: (muscle: number, x: number) => void) => {
  const f = await load(name);
  const h = f.head as {
    frames: number;
    length: number;
    center: number[];
    size: number[];
    view: number;
    height: number;
    room: number;
    muscles: number[];
    steps: number;
    count: number;
  };
  const n = h.frames;
  const rot = rows(f.part('rot'), n, 16384);
  const loc = rows(f.part('loc'), n, 10000);
  const barAt = rows(f.part('bar'), n, 10000);
  const depth = rows(f.part('depth'), n, 16384);
  const effort = rows(f.part('effort'), n, 1024);

  /* Bent shoulders and hips stay round: the skin has five shapes for each lift. */
  const raw = f.part('shape');
  const count = h.count;
  const points = new Uint32Array(count);
  for (let i = 0, last = 0; i < count; i++) points[i] = last += raw[i] | (raw[count + i] << 8);
  const shapes = Array.from({ length: h.steps }, (_, step) => {
    const at = count * (2 + step * 9);
    const d = new Float32Array(count * 6);
    for (let i = 0; i < count; i++)
      for (let k = 0; k < 3; k++) {
        const u = raw[at + k * count + i] | (raw[at + (3 + k) * count + i] << 8);
        d[i * 6 + k] = ((u >> 1) ^ -(u & 1)) / 10000;
        /* One byte, so a big turn of the skin comes back round the other side. */
        const from = b.normal[points[i] * 3 + k] * 127;
        const turn = (raw[at + (6 + k) * count + i] << 24) >> 24;
        const to = from + turn;
        d[i * 6 + 3 + k] = (to > 140 ? turn - 256 : to < -140 ? turn + 256 : turn) / 127;
      }
    return d;
  });

  const g = new BufferGeometry();
  g.setIndex(b.geometry.index);
  for (const [k, a] of Object.entries(b.geometry.attributes)) g.setAttribute(k, a);
  const position = new BufferAttribute(b.position.slice(), 3);
  const normal = new BufferAttribute(b.normal.slice(), 3);
  g.setAttribute('position', position);
  g.setAttribute('normal', normal);

  const bones = b.inverses.map(() => new Bone());
  const mesh = new SkinnedMesh(g);
  mesh.add(...bones);
  mesh.bind(new Skeleton(bones, b.inverses), new Matrix4());
  const things = gear(name);
  const pivot = new Group();
  pivot.position.fromArray(h.center).negate();
  pivot.add(mesh, things.still, things.bar);
  const table = new Group();
  table.add(pivot);
  /* A deadlift works the back of him, so here he shows that side. */
  const view = name === 'romanian-deadlift' ? 2.35 : h.view;
  let shaped = -1;
  const q = new Quaternion();

  return {
    mesh,
    table,
    move(t: number) {
      const x = ((t / h.length) % 1) * n;
      const i = Math.floor(x) % n;
      const j = (i + 1) % n;
      const k = x - Math.floor(x);
      const at = (a: Float32Array, row: number) => a[row * n + i] + (a[row * n + j] - a[row * n + i]) * k;
      bones.forEach((bone, c) => {
        bone.position.set(at(loc, c * 3), at(loc, c * 3 + 1), at(loc, c * 3 + 2));
        const r = c * 4;
        bone.quaternion.set(rot[r * n + i], rot[(r + 1) * n + i], rot[(r + 2) * n + i], rot[(r + 3) * n + i]);
        q.set(rot[r * n + j], rot[(r + 1) * n + j], rot[(r + 2) * n + j], rot[(r + 3) * n + j]);
        bone.quaternion.normalize().slerp(q.normalize(), k);
      });
      things.bar.position.set(at(barAt, 0), at(barAt, 1), at(barAt, 2));
      h.muscles.forEach((m, e) => light(m, at(effort, e)));
      const d = clamp(at(depth, 0));
      if (Math.abs(d - shaped) > 0.0005) {
        shaped = d;
        const s = Math.min(Math.floor(d * (h.steps - 1)), h.steps - 2);
        const w = d * (h.steps - 1) - s;
        const [A, B] = [shapes[s], shapes[s + 1]];
        const P = position.array;
        const N = normal.array;
        for (let c = 0; c < count; c++) {
          const v = points[c] * 3;
          const o = c * 6;
          for (let e = 0; e < 3; e++) {
            P[v + e] = b.position[v + e] + A[o + e] + (B[o + e] - A[o + e]) * w;
            N[v + e] = b.normal[v + e] + A[o + 3 + e] + (B[o + 3 + e] - A[o + 3 + e]) * w;
          }
        }
        position.needsUpdate = normal.needsUpdate = true;
      }
      /* A slow look from side to side, so you see that he is really there. */
      table.rotation.y = view + 0.2 * Math.sin(t * 0.55);
    },
    aim(camera: PerspectiveCamera, aspect: number) {
      const far = 4.8;
      const wide = h.size[0] * (view === h.view ? 1 : 1.32);
      const tall = Math.max(h.size[1], wide / aspect) * 1.02;
      camera.position.set(0, far * Math.sin(h.height), far * Math.cos(h.height));
      camera.lookAt(0, 0, 0);
      camera.fov = (2 * Math.atan(tall / 2 / far)) / DEG;
    },
  };
};

/* ---------- The picture ---------- */

/* Sharp on every phone, without drawing more than it can handle. */
const MOST = 2_600_000;

export async function makeFigure(canvas: HTMLCanvasElement, first: What): Promise<Figure> {
  const b = await loadBody();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.5, 20);
  const sun = (color: Color, power: number, from: number[]) => {
    const l = new DirectionalLight(color, power * Math.PI);
    l.position.fromArray(from);
    scene.add(l, l.target);
    return l;
  };
  scene.add(new AmbientLight(srgb(0.75, 0.85, 1), 0.27 * Math.PI));
  const key = sun(srgb(1, 1, 1), 1.6, [-1.6, 3.2, 1.8]);
  sun(srgb(0.45, 0.7, 1), 0.42, [2.6, 0.8, 1.2]);
  sun(srgb(0.3, 0.6, 1), 0.7, [0.6, 1.4, -3]);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 3;
  key.shadow.intensity = 0.55;
  key.shadow.normalBias = 0.012;
  Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 8 });

  const levels = [0, 1, 2, 3].map(() => new Vector4());
  const light = (m: number, x: number) => {
    const v = levels[m >> 2];
    v.setComponent(m & 3, Math.max(v.getComponent(m & 3), x));
  };
  const material = skin(levels);
  const acts = new Map<What, Promise<Act>>();
  const act = (what: What) => {
    let a = acts.get(what);
    if (!a) {
      a = (async () => {
        const root = new Group();
        let made: Omit<Act, 'root'>;
        if (what === 'man' || what === 'back') {
          const s = standing(b, what === 'back', light);
          root.add(s.mesh);
          s.mesh.material = material;
          s.mesh.castShadow = s.mesh.receiveShadow = true;
          made = s;
        } else {
          const s = await lifting(b, what, light);
          root.add(s.table);
          s.mesh.material = material;
          s.mesh.castShadow = s.mesh.receiveShadow = true;
          s.mesh.frustumCulled = false;
          made = s;
        }
        return { root, move: made.move, aim: made.aim };
      })();
      a.catch(() => acts.delete(what));
      acts.set(what, a);
    }
    return a;
  };

  let now: Act | null = null;
  let w = 1;
  let h = 1;
  let ratio = 1;
  let less = 1;
  const measure = () => {
    ratio = Math.min(3, window.devicePixelRatio || 1, Math.sqrt(MOST / (w * h))) * less;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    now?.aim(camera, camera.aspect);
    camera.updateProjectionMatrix();
  };
  let wanted = first;
  const show = async (what: What) => {
    wanted = what;
    const next = await act(what);
    await renderer.compileAsync(next.root, camera, scene);
    if (wanted !== what) return;
    /* He stands with his feet at 0; a lift is built around its own middle. */
    const up = what === 'man' || what === 'back' ? 0.9 : 0;
    key.position.set(-1.6, 3.2 + up, 1.8);
    key.target.position.set(0, up, 0);
    if (now) scene.remove(now.root);
    now = next;
    scene.add(next.root);
    measure();
  };
  await show(first);

  return {
    resize(width, height) {
      w = width;
      h = height;
      measure();
    },
    draw(t) {
      levels.forEach((v) => v.set(0, 0, 0, 0));
      now?.move(t);
      renderer.render(scene, camera);
    },
    show,
    rest() {
      renderer.setPixelRatio(1);
      renderer.setSize(1, 1, false);
    },
    ease() {
      if (less < 0.6) return;
      less *= 0.8;
      measure();
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

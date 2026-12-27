import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  Group,
  LatheGeometry,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  RingGeometry,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Object3D,
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/* The model's own size: 15.95 tall, 7.73 wide, about 1 unit to the centimetre.
   Its display is a flat piece just in front of the glass. */
export const SCREEN = { w: 402, h: 869 };
const TALL = 15.95;
const GLASS = { w: 7.128, h: 15.403, z: 0.625 };
const FOV = 22;
/* A US quarter is 24.26 mm across. */
const QUARTER = 24.26 / 2 / 9.93;

/** Where the phone is. Lengths in model units, angles in degrees. */
export interface Pose {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
}
export interface TagPose {
  y: number;
  z: number;
  /** -1 to 1: the light behind it breathes. */
  glow: number;
  /** 0 to 1: pops in. */
  size: number;
  /** 0 to 1 for each ring that spreads from it. */
  rings: number[];
}
export interface Stage {
  resize(w: number, h: number): void;
  /** Draws, and answers with the CSS transform that lays a page of SCREEN size on the display. */
  draw(pose: Pose, tag?: TagPose): string;
  dispose(): void;
}

let model: Promise<Object3D> | null = null;
const loadPhone = () =>
  (model ??= new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .loadAsync('/phone/iphone.glb')
    .then((g) => {
      /* Its parts come in their own scale: make it TALL and put it in the middle. */
      const box = new Box3().setFromObject(g.scene);
      const size = box.getSize(new Vector3());
      const mid = box.getCenter(new Vector3());
      const k = TALL / size.y;
      g.scene.position.copy(mid).multiplyScalar(-k);
      g.scene.scale.setScalar(k);
      const turn = new Group(); // the model looks away from us
      turn.rotation.y = Math.PI;
      turn.add(g.scene);
      return turn as Object3D;
    })
    .catch((e) => {
      model = null;
      throw e;
    }));

function logo(): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#0c0c0e';
  g.fillRect(0, 0, 512, 512);
  /* The icon, from RyznIconLogo: 480 units wide around 480, 360. */
  g.translate(256, 256);
  g.scale(0.56, 0.56);
  g.translate(-480, -360);
  const part = (d: string, color: string) => {
    g.fillStyle = color;
    g.fill(new Path2D(d));
  };
  part('m595.13 595.99l-356.1 -349.39l0 -123.47l481.94 472.85z', '#ffffff');
  part('m239.03 123.12l481.94 0l0 89.48l-481.94 0z', '#ffffff');
  part('m720.97 123.14l0 275.72l-89.48 0l0 -275.72z', '#ffffff');
  part('m631.61 399l-88.85 -88.84l176.98 0.72z', '#ffffff');
  part('m351.5 596.88l-112.47 -110.86l0 -112.39l226.49 223.25z', '#2b7cc4');
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** A round black tag, as big as a quarter, with a soft edge and the logo on top. */
function makeTag() {
  const r = QUARTER;
  const thick = 0.22;
  const edge = 0.07;
  const side: Vector2[] = [new Vector2(0, 0)];
  for (let i = 0; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    side.push(new Vector2(r - edge + Math.sin(a) * edge, thick - edge + Math.cos(a) * edge));
  }
  side.push(new Vector2(r, 0));
  side[0].set(r - edge, thick);
  const tag = new Group();
  const body = new Mesh(
    new LatheGeometry(side, 72),
    new MeshStandardMaterial({ color: 0x141416, roughness: 0.45 }),
  );
  body.rotation.x = Math.PI / 2;
  const top = new Mesh(
    new CylinderGeometry(r - edge, r - edge, 0.002, 72),
    new MeshBasicMaterial({ map: logo(), toneMapped: false }),
  );
  top.rotation.set(Math.PI / 2, Math.PI / 2, 0);
  top.position.z = thick;
  tag.add(body, top);
  return tag;
}

/** The blue light behind the tag. */
function makeGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const f = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  f.addColorStop(0, 'rgba(70,160,255,1)');
  f.addColorStop(0.34, 'rgba(56,146,245,.75)');
  f.addColorStop(0.6, 'rgba(43,124,196,.24)');
  f.addColorStop(1, 'rgba(43,124,196,0)');
  g.fillStyle = f;
  g.fillRect(0, 0, 256, 256);
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  return new Mesh(
    new PlaneGeometry(QUARTER * 6, QUARTER * 6),
    new MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }),
  );
}

/** `tall` is how many model units fit between the top and bottom of the canvas. */
export async function makeStage(canvas: HTMLCanvasElement, tall: number): Promise<Stage> {
  const phone = (await loadPhone()).clone();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0, 0);

  const scene = new Scene();
  const light = new PMREMGenerator(renderer);
  scene.environment = light.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  light.dispose();
  const key = new DirectionalLight(0xffffff, 1.3);
  key.position.set(4, 7, 9);
  /* The page's blue light, on both edges. */
  const left = new DirectionalLight(0x5aa9ff, 5);
  left.position.set(-9, 3, -4);
  const right = new DirectionalLight(0x5aa9ff, 5);
  right.position.set(9, 4, -4);
  scene.add(key, left, right, new AmbientLight(0xffffff, 0.2));

  const camera = new PerspectiveCamera(FOV, 1, 1, 200);
  camera.position.z = tall / 2 / Math.tan((FOV / 2) * (Math.PI / 180));

  const rig = new Group();
  rig.add(phone);
  scene.add(rig);

  const tag = makeTag();
  const glow = makeGlow();
  const rings = [0, 1, 2].map(() => {
    const m = new Mesh(
      new RingGeometry(0.955, 1, 128),
      new MeshBasicMaterial({ color: 0x6cb6ff, transparent: true, depthWrite: false, toneMapped: false }),
    );
    m.visible = false;
    return m;
  });
  scene.add(glow, ...rings, tag);
  /* Get everything ready first, so scrolling never waits for it. */
  rings.forEach((r) => (r.visible = true));
  await renderer.compileAsync(scene, camera);
  rings.forEach((r) => (r.visible = false));
  tag.visible = glow.visible = false;

  let w = 1;
  let h = 1;
  const page = new Matrix4().makeScale(GLASS.w / SCREEN.w, -GLASS.h / SCREEN.h, 1);
  page.setPosition(-GLASS.w / 2, GLASS.h / 2, GLASS.z);
  const view = new Matrix4();
  const m = new Matrix4();
  const rad = Math.PI / 180;

  return {
    resize(width, height) {
      w = width;
      h = height;
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      /* Canvas pixels, y down, from the camera's -1 to 1. */
      view.set(w / 2, 0, 0, w / 2, 0, -h / 2, 0, h / 2, 0, 0, 1, 0, 0, 0, 0, 1);
    },
    draw({ x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0 }, at) {
      rig.position.set(x, y, z);
      rig.rotation.set(rx * rad, ry * rad, rz * rad);
      tag.visible = glow.visible = !!at && at.size > 0.001;
      if (at) {
        tag.position.set(0, at.y, at.z);
        tag.scale.setScalar(Math.max(at.size, 0.001));
        tag.rotation.y = (1 - at.size) * 1.4;
        const flash = at.rings[0] > 0 ? Math.pow(1 - at.rings[0], 2) : 0;
        glow.position.set(0, at.y, at.z - 0.05);
        glow.scale.setScalar(Math.max(at.size, 0.001) * (1 + flash * 0.45));
        glow.material.opacity = Math.min(1, 0.7 + at.glow * 0.12 + flash * 0.3);
        rings.forEach((r, i) => {
          const k = at.rings[i] ?? 0;
          r.visible = k > 0 && k < 1;
          r.position.set(0, at.y, at.z + 0.01);
          r.scale.setScalar(QUARTER * (1 + (1 - Math.pow(1 - k, 3)) * 2.6));
          r.material.opacity = (1 - k) * 0.95;
        });
      }
      camera.updateMatrixWorld();
      rig.updateMatrixWorld();
      renderer.render(scene, camera);
      m.copy(view)
        .multiply(camera.projectionMatrix)
        .multiply(camera.matrixWorldInverse)
        .multiply(rig.matrixWorld)
        .multiply(page);
      const e = m.elements;
      const s = e[15];
      const n = (i: number) => +(e[i] / s).toFixed(7);
      return `matrix3d(${n(0)},${n(1)},0,${n(3)},${n(4)},${n(5)},0,${n(7)},0,0,1,0,${n(12)},${n(13)},0,1)`;
    },
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

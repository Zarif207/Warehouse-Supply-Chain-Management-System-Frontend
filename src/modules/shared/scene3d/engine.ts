import * as THREE from "three";
import { scenes, type TSceneName } from "./scenes";

// Draws one scene into the canvas and returns the clean-up. Throws when WebGL is not available.
export function mountScene(canvas: HTMLCanvasElement, name: TSceneName) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const stage = new THREE.Scene();
  const root = new THREE.Group();
  const sun = new THREE.DirectionalLight(0xffffff, 1.8);
  sun.position.set(6, 10, 4);
  stage.add(root, sun, new THREE.AmbientLight(0xffffff, 1.6));
  const scene = scenes[name](root);

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  camera.position.set(20, 17, 20);
  camera.lookAt(0, 0.8, 0);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let frame = 0;
  let visible = false;

  const draw = (time: number) => {
    const bounds = canvas.getBoundingClientRect();
    const travel = window.innerHeight + bounds.height;
    const progress = Math.min(Math.max((window.innerHeight - bounds.top) / travel, 0), 1);
    scene.update(still ? 2 : time / 1000, still ? 0.5 : progress);
    renderer.render(stage, camera);
  };

  const tick = (time: number) => {
    draw(time);
    frame = visible && !still ? requestAnimationFrame(tick) : 0;
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    // Keep the whole floor in view on narrow screens.
    const aspect = width / height;
    const zoom = scene.zoom * Math.max(1, 1.5 / aspect);
    camera.left = -zoom * aspect;
    camera.right = zoom * aspect;
    camera.top = zoom;
    camera.bottom = -zoom;
    camera.updateProjectionMatrix();
    draw(performance.now());
  };

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(tick);
  });
  sight.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    sight.disconnect();
    stage.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      object.material.dispose();
    });
    renderer.dispose();
  };
}

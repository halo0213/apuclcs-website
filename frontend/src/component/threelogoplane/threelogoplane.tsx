import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./threelogoplane.css";

interface Props {
  src: string;
  /** Flips the auto-rotation direction so multiple instances don't spin in lockstep. */
  direction?: 1 | -1;
  /** Offsets the auto-rotation phase (radians) so multiple instances aren't synced. */
  phase?: number;
  /**
   * Fraction of the visible frustum height the plane should occupy.
   * >1 overscans, which is useful when the mount is clipped to a circle -
   * otherwise the untextured canvas margin (and the page behind it) shows
   * through as a ring, especially once the plane foreshortens mid-rotation.
   */
  fill?: number;
  /** When false the logo is drawn unlit - it still rotates, but with no lighting or glint. */
  shine?: boolean;
}

const ThreeLogoPlane = ({ src, direction = 1, phase = 0, fill = 0.8, shine = true }: Props) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Fall back to a square guess if the mount hasn't been laid out yet (e.g. its
    // size depends on aspect-ratio/flex that settles a tick after mount) - a real
    // 0 here would give the camera an Infinity aspect and warp the whole plane.
    // The ResizeObserver below corrects this as soon as the real size is known.
    const width = mount.clientWidth || 300;
    const height = mount.clientHeight || 300;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffe9b0, 0.8);
    rimLight.position.set(-4, -2, 2);
    scene.add(rimLight);

    // Extra light that flares up as the plane swings through facing the
    // viewer, so it visibly catches the light once per rotation cycle.
    const flareLight = new THREE.DirectionalLight(0xffffff, 0);
    flareLight.position.set(0, 0, 6);
    scene.add(flareLight);

    let mesh: THREE.Mesh | null = null;

    const loader = new THREE.TextureLoader();
    loader.load(src, (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      const imgAspect = texture.image.width / texture.image.height;
      const vFov = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      const planeHeight = visibleHeight * fill;
      const planeWidth = planeHeight * imgAspect;

      const geometry = new THREE.PlaneGeometry(planeWidth, planeHeight, 32, 32);
      // MeshBasicMaterial ignores the lights, so the texture shows its flat colors
      const material = shine
        ? new THREE.MeshStandardMaterial({
            map: texture,
            transparent: true,
            roughness: 0.35,
            metalness: 0.15,
            side: THREE.DoubleSide,
          })
        : new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true,
            side: THREE.DoubleSide,
          });

      mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);
    });

    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let autoRotate = true;

    const handlePointerMove = (e: PointerEvent) => {
      autoRotate = false;
      const rect = mount.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      targetRotY = (px - 0.5) * 1.2;
      targetRotX = (py - 0.5) * -1.2;
    };

    const handlePointerLeave = () => {
      autoRotate = true;
      targetRotX = 0;
      targetRotY = 0;
    };

    mount.addEventListener("pointermove", handlePointerMove);
    mount.addEventListener("pointerleave", handlePointerLeave);

    let frameId = 0;
    let running = false;
    let inView = false;
    let t = 0;
    const animate = () => {
      if (!running) return;
      frameId = requestAnimationFrame(animate);
      t += 0.01;

      if (mesh) {
        if (autoRotate) {
          targetRotY = Math.sin(t + phase) * 0.35 * direction;
          targetRotX = Math.cos(t * 0.8 + phase) * 0.12;
        }
        currentRotX += (targetRotX - currentRotX) * 0.08;
        currentRotY += (targetRotY - currentRotY) * 0.08;
        mesh.rotation.x = currentRotX;
        mesh.rotation.y = currentRotY;

        // Narrow gaussian centered on rotation.y = 0 (facing the viewer),
        // so the flare reads as a brief glint sweeping through rather
        // than a slow brightness wobble across the whole swing.
        const flareWidth = 0.12;
        flareLight.intensity = 0.9 * Math.exp(-(currentRotY * currentRotY) / (2 * flareWidth * flareWidth));
      }

      renderer.render(scene, camera);
    };
    const start = () => { if (running || document.hidden) return; running = true; animate(); };
    const pause = () => { running = false; cancelAnimationFrame(frameId); };
    const visibility = () => { if (document.hidden) pause(); else if (inView) start(); };
    const visible = new IntersectionObserver(entries => { inView = !!entries[0]?.isIntersecting; if (inView) start(); else pause(); });
    visible.observe(mount);
    document.addEventListener('visibilitychange', visibility);

    // Track the mount's actual rendered size (not just window resizes) so the
    // canvas stays correct through flex/aspect-ratio reflows that settle after
    // mount - e.g. once a sibling effect publishes --nav-h and the layout shifts.
    const handleResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(mount);

    return () => {
      pause();
      visible.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      ro.disconnect();
      mount.removeEventListener("pointermove", handlePointerMove);
      mount.removeEventListener("pointerleave", handlePointerLeave);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [src, direction, phase, fill, shine]);

  return <div ref={mountRef} className="three-logo-mount" />;
};

export default ThreeLogoPlane;

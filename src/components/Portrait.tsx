import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { content } from '../data/content';

export default function Portrait() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
    if (!gl) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;
    let cleanupListeners: (() => void) | undefined;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 20);
    camera.position.set(0, 0, 4.9);

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);

    const textureLoader = new THREE.TextureLoader();
    textureLoader.load(content.profile.photoPath, (texture) => {
      if (!container || !renderer) return;

      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.colorSpace = THREE.SRGBColorSpace;

      const img = texture.image as HTMLImageElement;
      const aspect = (img?.naturalWidth || 4) / (img?.naturalHeight || 3);
      const planeH = 2.35;
      const planeW = planeH * aspect;

      // 3D depth-displaced full-frame mesh (zero cropping!)
      const geometry = new THREE.PlaneGeometry(planeW, planeH, 160, 120);
      const material = new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        uniforms: {
          uTexture: { value: texture },
          uTime: { value: 0 },
          uHover: { value: 0 },
        },
        vertexShader: `
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform float uHover;
          varying vec2 vUv;
          varying float vRelief;

          void main() {
            vUv = uv;
            vec4 tex = texture2D(uTexture, uv);
            float luma = dot(tex.rgb, vec3(0.299, 0.587, 0.114));

            // Gentle 3D depth relief across the full image
            float centerDist = length(uv - vec2(0.5, 0.5));
            float dome = smoothstep(0.85, 0.0, centerDist) * 0.16;
            float relief = luma * 0.26 + dome;
            vRelief = relief;

            float ripple = sin(uv.y * 20.0 - uTime * 3.0) * 0.006 * (0.3 + uHover);

            vec3 pos = position;
            pos.z += relief * (1.0 + uHover * 0.45) + ripple;

            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform sampler2D uTexture;
          uniform float uTime;
          uniform float uHover;
          varying vec2 vUv;
          varying float vRelief;

          void main() {
            // Keep the full photo crystal clear
            vec3 photo = texture2D(uTexture, vUv).rgb;

            // Subtle holographic scan-sweep beam
            float sweepY = fract(uTime * 0.22);
            float sweep = smoothstep(0.05, 0.0, abs(vUv.y - sweepY));

            // Fine subtle scanlines (very light so face stays sharp)
            float scanline = 0.96 + 0.04 * sin(vUv.y * 260.0 + uTime * 3.0);

            // Clean fire-red laser border around the full 4:3 frame
            float edgeX = min(vUv.x, 1.0 - vUv.x);
            float edgeY = min(vUv.y, 1.0 - vUv.y);
            float edge = min(edgeX, edgeY);
            float borderGlow = smoothstep(0.025, 0.0, edge);

            vec3 fire = vec3(0.88, 0.13, 0.18);
            vec3 color = photo * scanline + fire * (sweep * 0.22 + borderGlow * 0.85 + uHover * 0.05);

            gl_FragColor = vec4(color, 0.96);
          }
        `,
      });

      const holoGroup = new THREE.Group();
      const holoMesh = new THREE.Mesh(geometry, material);
      holoGroup.add(holoMesh);

      // 3D wireframe hologram frame floating slightly in front & behind
      const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(planeW + 0.14, planeH + 0.14, 0.28));
      const frameMat = new THREE.LineBasicMaterial({
        color: '#E0222D',
        transparent: true,
        opacity: 0.55,
      });
      const wireFrame = new THREE.LineSegments(frameGeo, frameMat);
      wireFrame.position.z = 0.1;
      holoGroup.add(wireFrame);

      holoGroup.position.y = 0.18;
      scene.add(holoGroup);

      // 3D Hologram projector rings below the frame
      const ringGeo = new THREE.TorusGeometry(1.35, 0.007, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: '#E0222D',
        transparent: true,
        opacity: 0.5,
      });
      const outerRing = new THREE.Mesh(ringGeo, ringMat);
      outerRing.rotation.x = Math.PI * 0.45;
      outerRing.position.y = -1.38;
      scene.add(outerRing);

      const ringGeo2 = new THREE.TorusGeometry(1.05, 0.004, 8, 80);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: '#F2ECE1',
        transparent: true,
        opacity: 0.25,
      });
      const innerRing = new THREE.Mesh(ringGeo2, ringMat2);
      innerRing.rotation.x = Math.PI * 0.45;
      innerRing.position.y = -1.38;
      scene.add(innerRing);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const targetRot = { x: 0, y: 0, hover: 0 };
      const currentRot = { x: 0, y: 0, hover: 0 };

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRot.y = nx * 0.34;
        targetRot.x = ny * 0.22;
        targetRot.hover = 1;
      };

      const onPointerLeave = () => {
        targetRot.x = 0;
        targetRot.y = 0;
        targetRot.hover = 0;
      };

      container.addEventListener('pointermove', onPointerMove);
      container.addEventListener('pointerleave', onPointerLeave);

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(container);

      const onResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 420;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      let t = 0;
      const animate = () => {
        rafId = requestAnimationFrame(animate);
        if (!isVisible || !renderer) return;
        t += 0.016;

        currentRot.x += (targetRot.x - currentRot.x) * 0.08;
        currentRot.y += (targetRot.y - currentRot.y) * 0.08;
        currentRot.hover += (targetRot.hover - currentRot.hover) * 0.08;

        holoGroup.rotation.y = currentRot.y + Math.sin(t * 0.8) * 0.1;
        holoGroup.rotation.x = currentRot.x + Math.cos(t * 0.6) * 0.05;
        holoGroup.position.y = 0.18 + Math.sin(t * 1.4) * 0.04;

        outerRing.rotation.z = t * 0.5;
        innerRing.rotation.z = -t * 0.7;

        material.uniforms.uTime.value = t;
        material.uniforms.uHover.value = currentRot.hover;

        renderer.render(scene, camera);
      };
      animate();

      cleanupListeners = () => {
        cancelAnimationFrame(rafId);
        observer.disconnect();
        window.removeEventListener('resize', onResize);
        container.removeEventListener('pointermove', onPointerMove);
        container.removeEventListener('pointerleave', onPointerLeave);
        geometry.dispose();
        material.dispose();
        frameGeo.dispose();
        frameMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        ringGeo2.dispose();
        ringMat2.dispose();
        texture.dispose();
        renderer?.dispose();
      };
    });

    return () => {
      cancelAnimationFrame(rafId);
      cleanupListeners?.();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      id="portrait-slot"
      ref={containerRef}
      className="relative mx-auto flex h-[320px] w-full max-w-[420px] items-center justify-center sm:h-[380px] cursor-grab active:cursor-grabbing"
    >
      <img
        src={content.profile.photoPath}
        alt={content.profile.name}
        className="h-full w-full rounded-2xl object-contain ring-1 ring-fire/40"
      />
    </div>
  );
}

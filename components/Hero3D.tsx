"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const LAYER_COLORS = [0x7c9cff, 0xffb454, 0x7c9cff, 0xffb454];

export default function Hero3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = mount.clientWidth;
    const height = mount.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 1.1, 9);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const rig = new THREE.Group();
    scene.add(rig);

    // ---- Stacked "full stack" platform layers ----
    const layerCount = 4;
    const layerGap = 1.05;
    const layers: THREE.Group[] = [];

    for (let i = 0; i < layerCount; i++) {
      const layerGroup = new THREE.Group();
      const w = 3.6 - i * 0.18;
      const d = 2.2 - i * 0.1;

      const geo = new THREE.BoxGeometry(w, 0.18, d);
      const edges = new THREE.EdgesGeometry(geo);
      const lineMat = new THREE.LineBasicMaterial({
        color: LAYER_COLORS[i % LAYER_COLORS.length],
        transparent: true,
        opacity: 0.9,
      });
      const wireframe = new THREE.LineSegments(edges, lineMat);
      layerGroup.add(wireframe);

      const fillGeo = new THREE.PlaneGeometry(w, d);
      const fillMat = new THREE.MeshBasicMaterial({
        color: LAYER_COLORS[i % LAYER_COLORS.length],
        transparent: true,
        opacity: 0.045,
        side: THREE.DoubleSide,
      });
      const fill = new THREE.Mesh(fillGeo, fillMat);
      fill.rotation.x = Math.PI / 2;
      layerGroup.add(fill);

      layerGroup.position.y = i * layerGap - (layerCount * layerGap) / 2 + layerGap / 2;
      rig.add(layerGroup);
      layers.push(layerGroup);
    }

    // Connecting vertical struts at corners
    const strutMat = new THREE.LineBasicMaterial({
      color: 0x8b95a5,
      transparent: true,
      opacity: 0.35,
    });
    const corners = [
      [1.6, -1],
      [-1.6, -1],
      [1.6, 1],
      [-1.6, 1],
    ];
    corners.forEach(([x, z]) => {
      const points = [
        new THREE.Vector3(x * 0.5, -(layerCount * layerGap) / 2, z * 0.5),
        new THREE.Vector3(x * 0.5, (layerCount * layerGap) / 2, z * 0.5),
      ];
      const geom = new THREE.BufferGeometry().setFromPoints(points);
      rig.add(new THREE.Line(geom, strutMat));
    });

    // ---- Ambient particle field ----
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8b95a5,
      size: 0.035,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ---- Interaction state ----
    let targetRotX = 0;
    let targetRotY = 0;
    let mouseX = 0;
    let mouseY = 0;

    function handlePointerMove(e: PointerEvent) {
      const rect = mount!.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetRotY = mouseX * 0.35;
      targetRotX = mouseY * 0.18;
    }
    mount.addEventListener("pointermove", handlePointerMove);

    function handleResize() {
      if (!mount) return;
      const w = mount.clientWidth;
      const h = mount.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener("resize", handleResize);

    let raf = 0;
    let t = 0;
    function animate() {
      t += 0.008;
      if (!prefersReducedMotion) {
        rig.rotation.y += (targetRotY + Math.sin(t * 0.4) * 0.15 - rig.rotation.y) * 0.04;
        rig.rotation.x += (targetRotX * 0.6 - rig.rotation.x) * 0.04;
        layers.forEach((layer, i) => {
          layer.position.y +=
            (Math.sin(t * 0.9 + i * 1.3) * 0.05 +
              (i * layerGap - (layerCount * layerGap) / 2 + layerGap / 2) -
              layer.position.y) *
            0.06;
        });
        particles.rotation.y += 0.0006;
      }
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      mount?.removeEventListener("pointermove", handlePointerMove);
      renderer.dispose();
      if (mount && renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-[360px] w-full sm:h-[440px] lg:h-[560px]"
      aria-hidden="true"
    />
  );
}

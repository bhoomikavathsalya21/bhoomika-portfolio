import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Hero3DCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.2;
      container.appendChild(renderer.domElement);
    } catch {
      return;
    }

    // Dynamic Lighting System
    const ambientLight = new THREE.AmbientLight(0x191E24, 2.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xD8FF43, 3.2);
    dirLight1.position.set(5, 5, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x4765FF, 2.8);
    dirLight2.position.set(-5, -5, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xF4F1E8, 2, 10);
    pointLight.position.set(0, 0, 3);
    scene.add(pointLight);

    // Core Group for compound rotations
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Metallic Sculpture: Faceted Metallic Icosahedron
    const coreGeom = new THREE.IcosahedronGeometry(1.65, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x222834,
      metalness: 0.9,
      roughness: 0.18,
      wireframe: false,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    mainGroup.add(coreMesh);

    // Wireframe overlay for technical grid aesthetic
    const wireGeom = new THREE.IcosahedronGeometry(1.66, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x4765FF,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    mainGroup.add(wireMesh);

    // 2. Inner Glowing Core
    const innerGeom = new THREE.OctahedronGeometry(0.85, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0xD8FF43,
      emissive: 0xD8FF43,
      emissiveIntensity: 0.6,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: true,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    mainGroup.add(innerMesh);

    // 3. Orbital Metallic Gyroscopic Rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xD8FF43,
      metalness: 0.95,
      roughness: 0.1,
      wireframe: true,
      transparent: true,
      opacity: 0.4,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.02, 16, 80), ringMat1);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x4765FF,
      metalness: 0.9,
      roughness: 0.15,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.015, 16, 80), ringMat2);
    ring2.rotation.y = Math.PI / 4;
    mainGroup.add(ring2);

    // 4. Procedural Atmospheric Data Particle Cloud
    const particleCount = 260;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorLime = new THREE.Color(0xD8FF43);
    const colorCobalt = new THREE.Color(0x4765FF);
    const colorSilver = new THREE.Color(0xBFC4CC);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + Math.random() * 2.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);

      const chosenColor = Math.random() > 0.65 ? colorLime : (Math.random() > 0.4 ? colorCobalt : colorSilver);
      particleColors[i * 3] = chosenColor.r;
      particleColors[i * 3 + 1] = chosenColor.g;
      particleColors[i * 3 + 2] = chosenColor.b;
    }

    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
    });

    const particles = new THREE.Points(particleGeom, particleMat);
    mainGroup.add(particles);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 1.6;
      targetY = y * 1.6;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    // Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Compound metallic rotations
      coreMesh.rotation.x = elapsedTime * 0.12;
      coreMesh.rotation.y = elapsedTime * 0.18;
      wireMesh.rotation.x = coreMesh.rotation.x;
      wireMesh.rotation.y = coreMesh.rotation.y;

      innerMesh.rotation.x = -elapsedTime * 0.25;
      innerMesh.rotation.z = elapsedTime * 0.2;

      ring1.rotation.z = elapsedTime * 0.1;
      ring2.rotation.x = elapsedTime * 0.08;

      particles.rotation.y = elapsedTime * 0.04;

      // Mouse follow interpolation
      mainGroup.rotation.y += (targetX - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += (-targetY - mainGroup.rotation.x) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animId);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      coreGeom.dispose();
      coreMat.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      innerGeom.dispose();
      innerMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      particleGeom.dispose();
      particleMat.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="relative w-full h-full min-h-[420px] lg:min-h-[580px] pointer-events-auto cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive metallic 3D geometric procedural AI core"
    />
  );
}

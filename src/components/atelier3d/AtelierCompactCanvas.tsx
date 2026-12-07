import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { FinishMood } from '../../data/makeupCatalog';

interface AtelierCompactCanvasProps {
  readonly mood: FinishMood;
  readonly reducedMotion: boolean;
  readonly onWebGLError: () => void;
}

interface DynamicMaterialRefs {
  panMaterials: THREE.MeshPhysicalMaterial[];
  lipstickMaterial: THREE.MeshPhysicalMaterial;
  metalMaterial: THREE.MeshPhysicalMaterial;
  renderOnce: () => void;
}

function createStoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#ece4d7';
    ctx.fillRect(0, 0, 256, 256);

    for (let i = 0; i < 420; i += 1) {
      const x = (i * 73) % 256;
      const y = (i * 137) % 256;
      const w = 10 + (i % 34);
      const h = 1 + (i % 3);
      ctx.fillStyle = i % 2 === 0 ? 'rgba(182, 166, 146, 0.22)' : 'rgba(255, 251, 245, 0.25)';
      ctx.fillRect(x, y, w, h);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPressedPigmentBump(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#9a9a9a';
    ctx.lineWidth = 1.25;
    for (let r = 8; r < 60; r += 5) {
      ctx.beginPath();
      ctx.arc(64, 64, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function AtelierCompactCanvas({
  mood,
  reducedMotion,
  onWebGLError,
}: AtelierCompactCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const materialsRef = useRef<DynamicMaterialRefs | null>(null);
  const initialMoodRef = useRef<FinishMood>(mood);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) {
      return undefined;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onWebGLError();
      return undefined;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0.15, 2.38, 4.35);
    camera.lookAt(0, 0.34, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    const ambientLight = new THREE.AmbientLight('#fff7eb', 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff2dd', 2.15);
    keyLight.position.set(3.4, 5.2, 3.6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.6;
    keyLight.shadow.camera.right = 2.6;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#e8dcd0', 0.75);
    fillLight.position.set(-3.2, 2.2, 1.8);
    scene.add(fillLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const stoneTex = track(createStoneTexture());
    const pigmentBump = track(createPressedPigmentBump());

    const activeMood = initialMoodRef.current;

    const stoneMaterial = track(
      new THREE.MeshStandardMaterial({
        map: stoneTex,
        bumpMap: stoneTex,
        bumpScale: 0.014,
        roughness: 0.86,
        metalness: 0.02,
      }),
    );

    const metalMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(activeMood.metalTint),
        metalness: 0.86,
        roughness: 0.24,
        clearcoat: 0.2,
      }),
    );

    const darkTrayMaterial = track(
      new THREE.MeshStandardMaterial({
        color: '#251f1c',
        roughness: 0.55,
        metalness: 0.15,
      }),
    );

    const mirrorMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: '#c9c2ba',
        metalness: 0.96,
        roughness: 0.06,
        clearcoat: 0.9,
      }),
    );

    const stageGroup = new THREE.Group();
    stageGroup.position.set(0, -0.2, 0);
    scene.add(stageGroup);

    // Architectural travertine plinth & riser step
    const plinthGeo = track(new THREE.BoxGeometry(3.55, 0.34, 2.55));
    const plinthMesh = new THREE.Mesh(plinthGeo, stoneMaterial);
    plinthMesh.position.set(0, -0.17, 0);
    plinthMesh.receiveShadow = true;
    plinthMesh.castShadow = true;
    stageGroup.add(plinthMesh);

    const riserGeo = track(new THREE.BoxGeometry(1.75, 0.18, 1.55));
    const riserMesh = new THREE.Mesh(riserGeo, stoneMaterial);
    riserMesh.position.set(-0.2, 0.09, -0.1);
    riserMesh.receiveShadow = true;
    riserMesh.castShadow = true;
    stageGroup.add(riserMesh);

    // Compact assembly
    const compactGroup = new THREE.Group();
    compactGroup.position.set(-0.18, 0.22, 0.05);
    compactGroup.rotation.y = 0.14;
    stageGroup.add(compactGroup);

    const baseCaseGeo = track(new THREE.BoxGeometry(1.5, 0.14, 1.25));
    const baseCase = new THREE.Mesh(baseCaseGeo, metalMaterial);
    baseCase.castShadow = true;
    baseCase.receiveShadow = true;
    compactGroup.add(baseCase);

    const trayGeo = track(new THREE.BoxGeometry(1.36, 0.05, 1.1));
    const trayMesh = new THREE.Mesh(trayGeo, darkTrayMaterial);
    trayMesh.position.set(0, 0.055, 0);
    trayMesh.receiveShadow = true;
    compactGroup.add(trayMesh);

    // 4 sculpted pigment pans
    const panPositions: readonly [number, number][] = [
      [-0.31, -0.24],
      [0.31, -0.24],
      [-0.31, 0.25],
      [0.31, 0.25],
    ];
    const panGeo = track(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 36));
    const panRingGeo = track(new THREE.TorusGeometry(0.225, 0.012, 12, 36));
    const panMaterials: THREE.MeshPhysicalMaterial[] = [];

    panPositions.forEach(([px, pz], idx) => {
      const hex = activeMood.panColors[idx] ?? '#843e31';
      const panMat = track(
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(hex),
          roughness: activeMood.roughness,
          metalness: idx === 2 ? 0.22 : 0.04,
          clearcoat: activeMood.clearcoat,
          bumpMap: pigmentBump,
          bumpScale: 0.008,
        }),
      );
      panMaterials.push(panMat);

      const panMesh = new THREE.Mesh(panGeo, panMat);
      panMesh.position.set(px, 0.085, pz);
      panMesh.castShadow = true;
      panMesh.receiveShadow = true;
      compactGroup.add(panMesh);

      const ringMesh = new THREE.Mesh(panRingGeo, metalMaterial);
      ringMesh.rotation.x = Math.PI / 2;
      ringMesh.position.set(px, 0.088, pz);
      compactGroup.add(ringMesh);
    });

    // Hinged compact lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.07, -0.625);
    lidPivot.rotation.x = -1.98;
    compactGroup.add(lidPivot);

    const lidGeo = track(new THREE.BoxGeometry(1.5, 0.09, 1.25));
    const lidMesh = new THREE.Mesh(lidGeo, metalMaterial);
    lidMesh.position.set(0, 0.045, 0.625);
    lidMesh.castShadow = true;
    lidPivot.add(lidMesh);

    const mirrorGeo = track(new THREE.PlaneGeometry(1.3, 1.04));
    const mirrorMesh = new THREE.Mesh(mirrorGeo, mirrorMaterial);
    mirrorMesh.rotation.x = -Math.PI / 2;
    mirrorMesh.position.set(0, 0.092, 0.625);
    lidPivot.add(mirrorMesh);

    // Sculpted lipstick cylinder (left foreground)
    const lipstickGroup = new THREE.Group();
    lipstickGroup.position.set(-1.26, 0.01, 0.56);
    lipstickGroup.rotation.y = 0.35;
    stageGroup.add(lipstickGroup);

    const tubeMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#221c19',
        roughness: 0.25,
        metalness: 0.35,
        clearcoat: 0.55,
      }),
    );
    const tubeGeo = track(new THREE.CylinderGeometry(0.16, 0.16, 0.68, 28));
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    tubeMesh.position.y = 0.34;
    tubeMesh.castShadow = true;
    lipstickGroup.add(tubeMesh);

    const collarGeo = track(new THREE.CylinderGeometry(0.142, 0.145, 0.24, 28));
    const collarMesh = new THREE.Mesh(collarGeo, metalMaterial);
    collarMesh.position.y = 0.78;
    collarMesh.castShadow = true;
    lipstickGroup.add(collarMesh);

    const lipstickMaterial = track(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(activeMood.lipstickColor),
        roughness: 0.38,
        metalness: 0.02,
        clearcoat: 0.35,
      }),
    );
    const bulletGeo = track(new THREE.CylinderGeometry(0.088, 0.112, 0.34, 28));
    const bulletMesh = new THREE.Mesh(bulletGeo, lipstickMaterial);
    bulletMesh.position.y = 1.03;
    bulletMesh.castShadow = true;
    lipstickGroup.add(bulletMesh);

    // Frosted glass priming serum flacon (right pedestal)
    const flaconGroup = new THREE.Group();
    flaconGroup.position.set(1.18, 0.01, -0.18);
    stageGroup.add(flaconGroup);

    const serumCoreMat = track(
      new THREE.MeshStandardMaterial({
        color: '#d8aa6e',
        roughness: 0.35,
        metalness: 0.05,
      }),
    );
    const serumCoreGeo = track(new THREE.CylinderGeometry(0.22, 0.22, 0.72, 28));
    const serumCore = new THREE.Mesh(serumCoreGeo, serumCoreMat);
    serumCore.position.y = 0.42;
    flaconGroup.add(serumCore);

    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#f8f5ef',
        roughness: 0.28,
        metalness: 0.0,
        transmission: 0.55,
        thickness: 0.35,
        ior: 1.48,
        transparent: true,
        opacity: 0.88,
      }),
    );
    const bottleGeo = track(new THREE.CylinderGeometry(0.29, 0.31, 0.94, 32));
    const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
    bottleMesh.position.y = 0.47;
    bottleMesh.castShadow = true;
    flaconGroup.add(bottleMesh);

    const dropperCollarGeo = track(new THREE.CylinderGeometry(0.15, 0.17, 0.18, 24));
    const dropperCollar = new THREE.Mesh(dropperCollarGeo, metalMaterial);
    dropperCollar.position.y = 1.02;
    dropperCollar.castShadow = true;
    flaconGroup.add(dropperCollar);

    const dropperBulbGeo = track(new THREE.CapsuleGeometry(0.085, 0.16, 8, 16));
    const dropperBulb = new THREE.Mesh(dropperBulbGeo, darkTrayMaterial);
    dropperBulb.position.y = 1.24;
    dropperBulb.castShadow = true;
    flaconGroup.add(dropperBulb);

    // Sculpted angled sable brush on foreground edge
    const brushGroup = new THREE.Group();
    brushGroup.position.set(0.2, 0.06, 0.96);
    brushGroup.rotation.y = -0.18;
    stageGroup.add(brushGroup);

    const handleGeo = track(new THREE.CylinderGeometry(0.032, 0.05, 1.35, 20));
    const handleMesh = new THREE.Mesh(handleGeo, darkTrayMaterial);
    handleMesh.rotation.z = Math.PI / 2;
    handleMesh.position.x = -0.25;
    handleMesh.castShadow = true;
    brushGroup.add(handleMesh);

    const ferruleGeo = track(new THREE.CylinderGeometry(0.056, 0.05, 0.32, 20));
    const ferruleMesh = new THREE.Mesh(ferruleGeo, metalMaterial);
    ferruleMesh.rotation.z = Math.PI / 2;
    ferruleMesh.position.x = 0.56;
    ferruleMesh.castShadow = true;
    brushGroup.add(ferruleMesh);

    const bristleMat = track(
      new THREE.MeshStandardMaterial({
        color: '#4e3c34',
        roughness: 0.92,
      }),
    );
    const bristleGeo = track(new THREE.SphereGeometry(0.11, 20, 16));
    bristleGeo.scale(1.8, 0.72, 0.88);
    const bristleMesh = new THREE.Mesh(bristleGeo, bristleMat);
    bristleMesh.position.x = 0.85;
    bristleMesh.castShadow = true;
    brushGroup.add(bristleMesh);

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentRotY = 0;
    let currentRotX = 0;
    let animFrameId = 0;
    let isDisposed = false;

    const renderOnce = () => {
      if (!isDisposed) {
        renderer.render(scene, camera);
      }
    };

    materialsRef.current = {
      panMaterials,
      lipstickMaterial,
      metalMaterial,
      renderOnce,
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion) {
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      targetPointerX = THREE.MathUtils.clamp(nx, -1, 1) * 0.24;
      targetPointerY = THREE.MathUtils.clamp(ny, -1, 1) * 0.08;
    };

    const handlePointerLeave = () => {
      targetPointerX = 0;
      targetPointerY = 0;
    };

    const handleResize = () => {
      if (isDisposed) {
        return;
      }
      const nextWidth = Math.max(container.clientWidth, 280);
      const nextHeight = Math.max(container.clientHeight, 280);
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      renderOnce();
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', handleResize);

    if (reducedMotion) {
      stageGroup.rotation.y = 0.06;
      renderOnce();
    } else {
      const startTimeMs = performance.now();
      const animate = (nowMs: number) => {
        if (isDisposed) {
          return;
        }
        const elapsed = (nowMs - startTimeMs) * 0.001;
        const idleYaw = Math.sin(elapsed * 0.45) * 0.08;
        currentRotY += (targetPointerX + idleYaw - currentRotY) * 0.06;
        currentRotX += (targetPointerY - currentRotX) * 0.06;

        stageGroup.rotation.y = currentRotY;
        stageGroup.rotation.x = currentRotX;
        renderer.render(scene, camera);
        animFrameId = window.requestAnimationFrame(animate);
      };
      animFrameId = window.requestAnimationFrame(animate);
    }

    return () => {
      isDisposed = true;
      materialsRef.current = null;
      if (animFrameId) {
        window.cancelAnimationFrame(animFrameId);
      }
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [reducedMotion, onWebGLError]);

  useEffect(() => {
    const refs = materialsRef.current;
    if (!refs) {
      return;
    }
    refs.panMaterials.forEach((mat, index) => {
      const hex = mood.panColors[index];
      if (hex) {
        mat.color.set(hex);
      }
      mat.roughness = mood.roughness;
      mat.clearcoat = mood.clearcoat;
    });
    refs.lipstickMaterial.color.set(mood.lipstickColor);
    refs.metalMaterial.color.set(mood.metalTint);
    refs.renderOnce();
  }, [mood]);

  return (
    <div
      ref={mountRef}
      className="atelier-canvas-host"
      role="img"
      aria-label={`Interactive 3D compact sculpture displaying the ${mood.name} palette`}
    />
  );
}

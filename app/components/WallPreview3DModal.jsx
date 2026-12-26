'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RM, WL, LT, SZ } from '../data/constants';
import { dim, price, lab } from '../utils/formatters';
import { getArtwork } from '../utils/artGenerator';

export default function WallPreview3DModal({
  paintingIds,
  paintings,
  initialRoom = 'modern',
  onClose,
}) {
  const mountRef = useRef(null);
  const [currentRoom, setCurrentRoom] = useState(initialRoom);
  const [currentWall, setCurrentWall] = useState(RM[initialRoom]?.w || 'beige');
  const [customWallColor, setCustomWallColor] = useState('#d9c9b0');
  const [lightPresetIndex, setLightPresetIndex] = useState(0);
  const [selectedSizes, setSelectedSizes] = useState({});

  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const groupRef = useRef(null);
  const animFrameRef = useRef(null);
  const textureCacheRef = useRef({});

  // Wall texture generator for brick and wood
  const generateWallTexture = (wallKey) => {
    if (wallKey !== 'brick' && wallKey !== 'wood') return null;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const r = Math.random;

    if (wallKey === 'brick') {
      ctx.fillStyle = '#c9bfb5';
      ctx.fillRect(0, 0, 256, 256);
      for (let a = 0; a < 8; a++) {
        for (let b = -1; b < 4; b++) {
          ctx.fillStyle = `hsl(${12 + r() * 8}, ${45 + r() * 10}%, ${38 + r() * 10}%)`;
          ctx.fillRect(b * 64 + (a % 2) * 32 + 2, a * 32 + 2, 60, 28);
        }
      }
    } else {
      // Wood paneling
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = `hsl(26, ${40 + r() * 10}%, ${24 + r() * 8}%)`;
        ctx.fillRect(b * 32, 0, 30, 256);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(b * 32 + 30, 0, 2, 256);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  };

  // Crop & Repeat artwork texture for 3D canvas
  const getPaintingTexture = (p, w, h) => {
    const artCanvas = getArtwork(p);
    const id = p.id;
    let baseTex = textureCacheRef.current[id];
    if (!baseTex) {
      baseTex = new THREE.CanvasTexture(artCanvas);
      textureCacheRef.current[id] = baseTex;
    }
    const tex = baseTex.clone();
    tex.needsUpdate = true;
    const imgAspect = (artCanvas.width || 600) / (artCanvas.height || 600);
    const frameAspect = w / h;
    if (frameAspect > imgAspect) {
      tex.repeat.set(1, imgAspect / frameAspect);
      tex.offset.set(0, (1 - imgAspect / frameAspect) / 2);
    } else {
      tex.repeat.set(frameAspect / imgAspect, 1);
      tex.offset.set((1 - frameAspect / imgAspect) / 2, 0);
    }
    return tex;
  };

  // Build the 3D Room Scene
  const buildRoomScene = () => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (groupRef.current) {
      scene.remove(groupRef.current);
      groupRef.current.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }

    const grp = new THREE.Group();
    groupRef.current = grp;
    scene.add(grp);

    // List of active paintings
    const items = paintingIds.map((id) => {
      const p = paintings.find((x) => x.id === id);
      const szIdx = selectedSizes[id] ?? -1;
      const d = dim(p, szIdx);
      return { ...p, w: d[0], h: d[1], calculatedPrice: price(p, szIdx) };
    });

    const gap = 0.35;
    const totalArtWidth =
      items.reduce((sum, item) => sum + item.w / 100, 0) + gap * Math.max(0, items.length - 1);
    const roomWidth = Math.max(5.5, totalArtWidth + 2.0);
    const roomHeight = 3.4;
    const roomDepth = 6.0;

    const roomConfig = RM[currentRoom] || RM.modern;
    const lightConfig = LT[lightPresetIndex] || LT[0];

    const wallTex = generateWallTexture(currentWall);
    const wallColor =
      currentWall === 'custom'
        ? customWallColor
        : wallTex
        ? 0xffffff
        : WL[currentWall]?.[0] || '#d9c9b0';

    const createWallMaterial = (repX, repY) => {
      const mat = new THREE.MeshStandardMaterial({
        color: wallColor,
        roughness: 0.92,
      });
      if (wallTex) {
        mat.map = wallTex.clone();
        mat.map.repeat.set(repX, repY);
        mat.map.needsUpdate = true;
      }
      return mat;
    };

    const addPlane = (mat, w, h, x, y, z, rotY = 0, rotX = 0) => {
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rotX, rotY, 0);
      grp.add(mesh);
    };

    // Back wall
    addPlane(createWallMaterial(roomWidth, roomHeight), roomWidth, roomHeight, 0, roomHeight / 2, 0);
    // Left wall
    addPlane(
      createWallMaterial(roomDepth, roomHeight),
      roomDepth,
      roomHeight,
      -roomWidth / 2,
      roomHeight / 2,
      roomDepth / 2,
      Math.PI / 2
    );
    // Right wall
    addPlane(
      createWallMaterial(roomDepth, roomHeight),
      roomDepth,
      roomHeight,
      roomWidth / 2,
      roomHeight / 2,
      roomDepth / 2,
      -Math.PI / 2
    );
    // Floor
    addPlane(
      new THREE.MeshStandardMaterial({ color: roomConfig.f, roughness: 0.65 }),
      roomWidth,
      roomDepth,
      0,
      0,
      roomDepth / 2,
      0,
      -Math.PI / 2
    );
    // Ceiling
    addPlane(
      new THREE.MeshStandardMaterial({ color: 0xf5f5f5, roughness: 0.9 }),
      roomWidth,
      roomDepth,
      0,
      roomHeight,
      roomDepth / 2,
      0,
      Math.PI / 2
    );

    // Architectural Furniture
    roomConfig.fu.forEach(([w, h, d, x, z, col]) => {
      const furnitureMesh = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 })
      );
      furnitureMesh.position.set(x, h / 2, z);
      grp.add(furnitureMesh);
    });

    // Lights
    grp.add(new THREE.AmbientLight(lightConfig[0], lightConfig[1]));
    const dirLight = new THREE.DirectionalLight(lightConfig[2], lightConfig[3]);
    dirLight.position.set(2.5, 3.2, 4.5);
    grp.add(dirLight);

    // Position Artworks on the wall
    let startX = -totalArtWidth / 2;
    items.forEach((p) => {
      const w = p.w / 100;
      const h = p.h / 100;
      const isWater = /Water/.test(p.m);
      const frameMargin = isWater ? 0.05 : 0;
      const artY = Math.max(1.5, 0.9 + h / 2);
      const artCenterX = startX + w / 2;

      // Soft Wall Shadow
      const shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w + 2 * frameMargin + 0.08, h + 2 * frameMargin + 0.08),
        new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22 })
      );
      shadowMesh.position.set(artCenterX, artY - 0.02, 0.005);
      grp.add(shadowMesh);

      // Frame border
      const frameMesh = new THREE.Mesh(
        new THREE.BoxGeometry(w + 2 * frameMargin + 0.04, h + 2 * frameMargin + 0.04, 0.035),
        new THREE.MeshStandardMaterial({
          color: isWater ? 0xeee8e0 : 0x18181c,
          roughness: 0.8,
        })
      );
      frameMesh.position.set(artCenterX, artY, 0.02);
      grp.add(frameMesh);

      // Canvas Face
      const canvasFace = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial({
          map: getPaintingTexture(p, w, h),
          roughness: 0.85,
        })
      );
      canvasFace.position.set(artCenterX, artY, 0.038);
      grp.add(canvasFace);

      // Dedicated gallery spotlight
      if (lightConfig[4] > 0) {
        const spot = new THREE.SpotLight(0xfffaed, lightConfig[4], 0, 0.55, 0.6);
        spot.position.set(artCenterX, roomHeight - 0.1, 2.0);
        spot.target.position.set(artCenterX, artY, 0);
        grp.add(spot);
        grp.add(spot.target);
      }

      startX += w + gap;
    });

    // NOTE: Human figure ("scale against a person") is cleanly removed from here!
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Initialize Three.js scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x18191d);
    sceneRef.current = scene;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 50);
    camera.position.set(0, 1.6, 4.4);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.replaceChildren(renderer.domElement);
    rendererRef.current = renderer;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = 1.52;
    controls.minDistance = 0.8;
    controls.maxDistance = 8.5;
    controls.target.set(0, 1.5, 0);
    controlsRef.current = controls;

    buildRoomScene();

    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Re-build 3D scene whenever room, wall, light, or size changes
  useEffect(() => {
    buildRoomScene();
  }, [currentRoom, currentWall, customWallColor, lightPresetIndex, selectedSizes]);

  const handleRoomChange = (roomKey) => {
    setCurrentRoom(roomKey);
    setCurrentWall(RM[roomKey]?.w || 'beige');
  };

  const handleSizeChange = (paintingId, sizeIdx) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [paintingId]: sizeIdx,
    }));
  };

  return (
    <div className="studio-modal" role="dialog" aria-modal="true" id="modal-wall-preview-3d">
      <div className="studio-canvas-wrap" ref={mountRef} />

      <aside className="studio-panel">
        <div className="rw">
          <h2 style={{ fontSize: 20, margin: 0 }}>3D Wall Preview</h2>
          <button
            onClick={onClose}
            aria-label="Close 3D preview"
            style={{ padding: '4px 10px', fontSize: 16 }}
            id="btn-close-3d"
          >
            ✕
          </button>
        </div>

        <div>
          <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
            Room Architecture
          </label>
          <select
            value={currentRoom}
            onChange={(e) => handleRoomChange(e.target.value)}
            style={{ width: '100%' }}
            id="select-3d-room"
          >
            <option value="modern">Modern living room</option>
            <option value="gallery">Classic gallery</option>
            <option value="minimal">Minimalist space</option>
            <option value="luxury">Luxury home</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
            Wall Material
          </label>
          <select
            value={currentWall}
            onChange={(e) => setCurrentWall(e.target.value)}
            style={{ width: '100%' }}
            id="select-3d-wall"
          >
            {Object.entries(WL).map(([k, v]) => (
              <option key={k} value={k}>
                {v[1]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 4 }}>
            Wall Color
          </label>
          <input
            type="color"
            value={customWallColor}
            onChange={(e) => {
              setCustomWallColor(e.target.value);
              setCurrentWall('custom');
            }}
            style={{ width: '100%', height: 38, cursor: 'pointer' }}
            id="picker-3d-color"
          />
        </div>

        <div>
          <label style={{ fontSize: 13, color: '#666', display: 'block', marginBottom: 6 }}>
            Lighting Ambiance
          </label>
          <div style={{ display: 'flex', gap: 6 }}>
            {['Bright', 'Warm', 'Dim'].map((name, i) => (
              <button
                key={name}
                className={lightPresetIndex === i ? 'pb' : ''}
                style={{ flex: 1, padding: '6px 0', fontSize: 13 }}
                onClick={() => setLightPresetIndex(i)}
                id={`btn-light-${name.toLowerCase()}`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        {/* Artwork size selectors */}
        <div style={{ display: 'grid', gap: 8, marginTop: 4 }}>
          {paintingIds.map((id) => {
            const p = paintings.find((x) => x.id === id);
            if (!p) return null;
            return (
              <div key={id} style={{ fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>{p.t}</span>
                <select
                  style={{ width: '100%', marginTop: 2, fontSize: 13 }}
                  value={selectedSizes[id] ?? -1}
                  onChange={(e) => handleSizeChange(id, +e.target.value)}
                  id={`select-size-3d-${id}`}
                >
                  <option value="-1">{lab(-1)}</option>
                  {SZ.map((_, idx) => (
                    <option key={idx} value={idx}>
                      {lab(idx)}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>

        <p className="mu" style={{ fontSize: 12.5, marginTop: 'auto', lineHeight: 1.4 }}>
          ✦ Drag to rotate room, scroll or pinch to zoom, right-drag to pan camera.
        </p>
      </aside>
    </div>
  );
}

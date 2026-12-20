/* eslint-disable react/no-unknown-property */
'use client';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF, useTexture } from '@react-three/drei';
import {
  BallCollider,
  CuboidCollider,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
} from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

import cardGLB from './card.glb';

import * as THREE from 'three';

extend({ MeshLineGeometry, MeshLineMaterial });

const BLANK_PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

// Reference metrics matching the original 400x500 stage at camera z = 14, fov = 20
const BASE_STAGE_WIDTH = 400;
const BASE_STAGE_HEIGHT = 500;
const BASE_CAM_Z = 14;
const DEFAULT_FOV = 20;
const PX_PER_WORLD_UNIT =
  BASE_STAGE_HEIGHT / (2 * BASE_CAM_Z * Math.tan((DEFAULT_FOV * Math.PI) / 360));

function checkWebGLSupport() {
  if (typeof document === 'undefined') return false;
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function InteractiveFallbackCard({ frontImage, backImage }) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 18, y: nx * 22 });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="lanyard-fallback-root">
      <div className="lanyard-fallback-strap" aria-hidden="true" />
      <div className="lanyard-fallback-clip" aria-hidden="true" />
      <button
        type="button"
        className={`lanyard-fallback-card${flipped ? ' is-flipped' : ''}`}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x.toFixed(1)}deg) rotateY(${(
            tilt.y + (flipped ? 180 : 0)
          ).toFixed(1)}deg)`,
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => setFlipped((prev) => !prev)}
        aria-label="Flip ID card"
      >
        <div className="lanyard-fallback-face lanyard-fallback-front">
          {frontImage && <img src={frontImage} alt="Aayush ID card front" draggable={false} />}
        </div>
        <div className="lanyard-fallback-face lanyard-fallback-back">
          {backImage && <img src={backImage} alt="Aayush ID card back" draggable={false} />}
        </div>
      </button>
    </div>
  );
}

function computeLayoutMetrics(containerEl, anchorTargetEl) {
  if (!containerEl) {
    return {
      anchorX: 0,
      anchorY: 4,
      halfW: 2.2,
      halfH: 2.47,
      camZ: BASE_CAM_Z,
      cWidth: BASE_STAGE_WIDTH,
      cHeight: BASE_STAGE_HEIGHT,
    };
  }

  const cRect = containerEl.getBoundingClientRect();
  const cWidth = Math.max(320, cRect.width);
  const cHeight = Math.max(320, cRect.height);

  const halfW = cWidth / 2 / PX_PER_WORLD_UNIT;
  const halfH = cHeight / 2 / PX_PER_WORLD_UNIT;
  const camZ = BASE_CAM_Z * (cHeight / BASE_STAGE_HEIGHT);

  let anchorX = 0;
  let anchorY = halfH + 0.15;

  if (anchorTargetEl) {
    const aRect = anchorTargetEl.getBoundingClientRect();
    const aCenterX = aRect.left + aRect.width / 2;
    const cCenterX = cRect.left + cRect.width / 2;
    anchorX = (aCenterX - cCenterX) / PX_PER_WORLD_UNIT;

    const aCenterY = aRect.top + aRect.height / 2;
    const cCenterY = cRect.top + cRect.height / 2;
    const stageCenterY = (cCenterY - aCenterY) / PX_PER_WORLD_UNIT;
    anchorY = Math.max(halfH + 0.12, stageCenterY + 3.85);
  }

  return { anchorX, anchorY, halfW, halfH, camZ, cWidth, cHeight };
}

export default function Lanyard({
  position = [0, 0, BASE_CAM_Z],
  gravity = [0, -40, 0],
  fov = DEFAULT_FOV,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  lanyardWidth = 1,
  wrapperStyle = {},
  wrapperClassName = 'relative z-0 w-full h-screen flex justify-center items-center transform scale-100 origin-center',
  containerEl = null,
  anchorTargetEl = null,
}) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );
  const [contextFailed, setContextFailed] = useState(() => !checkWebGLSupport());
  const [isDraggingCard, setIsDraggingCard] = useState(false);

  const [mountMetrics] = useState(() => computeLayoutMetrics(containerEl, anchorTargetEl));
  const metricsRef = useRef(mountMetrics);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const updateMetrics = () => {
      metricsRef.current = computeLayoutMetrics(containerEl, anchorTargetEl);
    };

    updateMetrics();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateMetrics);
      return () => window.removeEventListener('resize', updateMetrics);
    }

    const ro = new ResizeObserver(updateMetrics);
    if (containerEl) ro.observe(containerEl);
    if (anchorTargetEl) ro.observe(anchorTargetEl);
    window.addEventListener('resize', updateMetrics);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [containerEl, anchorTargetEl]);

  useEffect(() => {
    if (!containerEl) return undefined;
    if (isDraggingCard) {
      containerEl.classList.add('is-dragging-lanyard');
    } else {
      containerEl.classList.remove('is-dragging-lanyard');
    }
    return () => containerEl.classList.remove('is-dragging-lanyard');
  }, [containerEl, isDraggingCard]);

  if (contextFailed) {
    return (
      <div className={wrapperClassName} style={wrapperStyle}>
        <InteractiveFallbackCard frontImage={frontImage} backImage={backImage} />
      </div>
    );
  }

  return (
    <div className={wrapperClassName} style={wrapperStyle}>
      <Canvas
        camera={{ position: [position[0], position[1], mountMetrics.camZ], fov }}
        dpr={[1, isMobile ? 1.25 : 1.5]}
        eventSource={containerEl || undefined}
        eventPrefix="client"
        gl={{
          alpha: transparent,
          antialias: true,
          powerPreference: 'default',
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1);
          const canvasEl = gl.domElement;
          if (containerEl) {
            canvasEl.style.pointerEvents = 'none';
          }
          const handleContextLost = (event) => {
            event.preventDefault();
            setContextFailed(true);
          };
          canvasEl.addEventListener('webglcontextlost', handleContextLost, false);
        }}
      >
        <ambientLight intensity={Math.PI} />
        <Suspense fallback={null}>
          <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
            <Band
              isMobile={isMobile}
              frontImage={frontImage}
              backImage={backImage}
              imageFit={imageFit}
              lanyardWidth={lanyardWidth}
              metricsRef={metricsRef}
              initialMetrics={mountMetrics}
              onDragChange={setIsDraggingCard}
            />
          </Physics>
          <Environment resolution={256} blur={0.75}>
            <Lightformer
              intensity={2}
              color="white"
              position={[0, -1, 5]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3}
              color="white"
              position={[-1, -1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={3}
              color="white"
              position={[1, 1, 1]}
              rotation={[0, 0, Math.PI / 3]}
              scale={[100, 0.1, 1]}
            />
            <Lightformer
              intensity={10}
              color="white"
              position={[-10, 0, 14]}
              rotation={[0, Math.PI / 2, Math.PI / 3]}
              scale={[100, 10, 1]}
            />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  lanyardWidth = 1,
  metricsRef,
  initialMetrics,
  onDragChange,
}) {
  const { camera } = useThree();
  const band = useRef();
  const fixed = useRef();
  const j1 = useRef();
  const j2 = useRef();
  const j3 = useRef();
  const card = useRef();

  const vec = useMemo(() => new THREE.Vector3(), []);
  const ang = useMemo(() => new THREE.Vector3(), []);
  const rot = useMemo(() => new THREE.Vector3(), []);
  const dir = useMemo(() => new THREE.Vector3(), []);

  const segmentProps = {
    type: 'dynamic',
    canSleep: true,
    colliders: false,
    angularDamping: 4,
    linearDamping: 4,
  };

  const { nodes, materials } = useGLTF(cardGLB);
  const frontTex = useTexture(frontImage || BLANK_PIXEL);
  const backTex = useTexture(backImage || BLANK_PIXEL);

  const cardMap = useMemo(() => {
    const baseMap = materials?.base?.map;
    if (!baseMap?.image || (!frontImage && !backImage)) return baseMap;

    const baseImg = baseMap.image;
    const W = baseImg.width;
    const H = baseImg.height;
    if (!W || !H) return baseMap;

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return baseMap;

    ctx.drawImage(baseImg, 0, 0, W, H);

    const drawFitted = (img, rect) => {
      const rx = rect.x * W;
      const ry = rect.y * H;
      const rw = rect.w * W;
      const rh = rect.h * H;
      const pick = imageFit === 'contain' ? Math.min : Math.max;
      const scale = pick(rw / img.width, rh / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = rx + (rw - dw) / 2;
      const dy = ry + (rh - dh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    if (frontImage && frontTex?.image) drawFitted(frontTex.image, FRONT_UV_RECT);
    if (backImage && backTex?.image) drawFitted(backTex.image, BACK_UV_RECT);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = baseMap.flipY;
    composite.anisotropy = 8;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, backImage, imageFit, frontTex, backTex, materials?.base?.map]);

  useEffect(() => {
    if (cardMap && cardMap !== materials?.base?.map) {
      return () => {
        cardMap.dispose();
      };
    }
    return undefined;
  }, [cardMap, materials?.base?.map]);

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    c.curveType = 'chordal';
    return c;
  }, []);

  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 1.5, 0],
  ]);

  useEffect(() => {
    onDragChange?.(Boolean(dragged));
  }, [dragged, onDragChange]);

  useEffect(() => {
    if (hovered || dragged) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => {
        document.body.style.cursor = 'auto';
      };
    }
    return undefined;
  }, [hovered, dragged]);

  // Always end drag cleanly even if the pointer releases outside the section or canvas
  useEffect(() => {
    if (!dragged) return undefined;
    const stopDrag = () => drag(false);
    window.addEventListener('pointerup', stopDrag);
    window.addEventListener('pointercancel', stopDrag);
    window.addEventListener('blur', stopDrag);
    return () => {
      window.removeEventListener('pointerup', stopDrag);
      window.removeEventListener('pointercancel', stopDrag);
      window.removeEventListener('blur', stopDrag);
    };
  }, [dragged]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const metrics = metricsRef.current;

    if (Math.abs(camera.position.z - metrics.camZ) > 0.01) {
      camera.position.set(camera.position.x, camera.position.y, metrics.camZ);
      camera.updateProjectionMatrix();
    }

    // Keep strap screen thickness equal to the natural narrow 400px-stage proportion
    if (band.current?.material) {
      const targetLineWidth =
        lanyardWidth * (BASE_STAGE_WIDTH / metrics.cWidth) * (metrics.camZ / BASE_CAM_Z);
      if (Math.abs(band.current.material.lineWidth - targetLineWidth) > 0.002) {
        band.current.material.lineWidth = targetLineWidth;
      }
    }

    if (fixed.current) {
      const fPos = fixed.current.translation();
      if (Math.abs(fPos.x - metrics.anchorX) > 0.005 || Math.abs(fPos.y - metrics.anchorY) > 0.005) {
        fixed.current.setTranslation({ x: metrics.anchorX, y: metrics.anchorY, z: 0 }, true);
      }
    }

    if (dragged && card.current) {
      // Intersect cursor ray directly with the z = 0 card plane for natural, undistorted 1:1 dragging
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      const tPlane = Math.abs(dir.z) > 1e-4 ? -state.camera.position.z / dir.z : state.camera.position.z;
      vec.copy(state.camera.position).addScaledVector(dir, tPlane);

      // Constrain dragged card within the Introduction section bounds (overlapping text freely, never leaving section)
      const minX = -metrics.halfW + 0.95;
      const maxX = metrics.halfW - 0.95;
      const minY = -metrics.halfH + 1.25;
      const maxY = metrics.halfH - 0.55;
      const targetX = Math.max(minX, Math.min(maxX, vec.x - dragged.x));
      const targetY = Math.max(minY, Math.min(maxY, vec.y - dragged.y));

      [card, j1, j2, j3, fixed].forEach((ref) => ref.current?.wakeUp());
      card.current.setNextKinematicTranslation({
        x: targetX,
        y: targetY,
        z: 0,
      });
    }

    if (
      fixed.current &&
      j1.current &&
      j2.current &&
      j3.current &&
      card.current &&
      band.current
    ) {
      [j1, j2].forEach((ref) => {
        if (!ref.current.lerped) {
          ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        }
        const clampedDistance = Math.max(
          0.1,
          Math.min(1, ref.current.lerped.distanceTo(ref.current.translation()))
        );
        const alpha = Math.min(1, dt * (minSpeed + clampedDistance * (maxSpeed - minSpeed)));
        ref.current.lerped.lerp(ref.current.translation(), alpha);
      });

      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));

      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  return (
    <>
      <group position={[initialMetrics.anchorX, initialMetrics.anchorY, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.45, -0.4, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[0.85, -0.8, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.2, -1.2, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[1.5, -1.8, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e) => {
              try {
                e.target?.releasePointerCapture?.(e.pointerId);
              } catch {
                // Ignore if eventSource differs from domElement
              }
              drag(false);
            }}
            onPointerDown={(e) => {
              e.stopPropagation();
              try {
                e.target?.setPointerCapture?.(e.pointerId);
              } catch {
                // Window pointerup handles release cleanly
              }
              drag(
                new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation()))
              );
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={8}
                clearcoat={isMobile ? 0 : 1}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}
              />
            </mesh>
            <mesh
              geometry={nodes.clip.geometry}
              material={materials.metal}
              material-roughness={0.3}
            />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="#000000"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          lineWidth={
            lanyardWidth *
            (BASE_STAGE_WIDTH / initialMetrics.cWidth) *
            (initialMetrics.camZ / BASE_CAM_Z)
          }
        />
      </mesh>
    </>
  );
}

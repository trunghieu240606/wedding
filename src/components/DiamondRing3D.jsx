import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { weddingData } from '../config/weddingData';

/**
 * Hàm giải phóng triệt để bộ nhớ GPU (Geometries, Materials, Textures) khi unmount
 */
function disposeObject3D(root) {
  if (!root) return;
  root.traverse((child) => {
    if (child.isMesh) {
      child.geometry?.dispose?.();
      const materials = Array.isArray(child.material)
        ? child.material
        : [child.material];
      materials.forEach((mat) => {
        if (!mat) return;
        Object.keys(mat).forEach((key) => {
          const val = mat[key];
          if (val && typeof val === 'object' && typeof val.dispose === 'function') {
            val.dispose();
          }
        });
        mat.dispose?.();
      });
    }
  });
}

/**
 * Nhẫn Vàng Kim 18K + Viên Kim Cương Đa Giác Cắt Brilliant bằng Three.js thuần
 * (Tự động hiển thị sắc nét 60fps khi thư mục public/models/ chưa có file ring.glb)
 */
function ProceduralLuxuryRing() {
  const goldMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#D8B243'),
        metalness: 1.0,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
        envMapIntensity: 2.1,
      }),
    []
  );

  const roseGoldAccentMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#F3E5AB'),
        metalness: 1.0,
        roughness: 0.12,
        clearcoat: 1.0,
        envMapIntensity: 2.3,
      }),
    []
  );

  // Vật liệu Kim Cương khúc xạ ánh sáng thực (IOR = 2.417 của kim cương tự nhiên + tán sắc cầu vồng)
  const diamondMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#FFFFFF'),
        metalness: 0.02,
        roughness: 0.0,
        transmission: 0.96,
        ior: 2.417,
        thickness: 1.1,
        attenuationColor: new THREE.Color('#FFF8E7'),
        attenuationDistance: 1.8,
        iridescence: 1.0,
        iridescenceIOR: 1.85,
        iridescenceThicknessRange: [120, 460],
        clearcoat: 1.0,
        clearcoatRoughness: 0.0,
        specularIntensity: 2.2,
        specularColor: new THREE.Color('#FFFFFF'),
        envMapIntensity: 3.2,
        flatShading: true,
      }),
    []
  );

  useEffect(() => {
    return () => {
      goldMaterial.dispose();
      roseGoldAccentMaterial.dispose();
      diamondMaterial.dispose();
    };
  }, [goldMaterial, roseGoldAccentMaterial, diamondMaterial]);

  // 6 chấu vàng ôm quanh viên kim cương chủ
  const prongs = useMemo(() => {
    return Array.from({ length: 6 }, (_, idx) => {
      const angle = (idx / 6) * Math.PI * 2;
      return {
        x: Math.cos(angle) * 0.36,
        z: Math.sin(angle) * 0.36,
        rotY: -angle,
      };
    });
  }, []);

  // Các viên tấm kim cương nhỏ đính dọc hai vai nhẫn (Pavé shoulders)
  const paveStones = useMemo(() => {
    const angles = [-0.55, -0.42, -0.29, 0.29, 0.42, 0.55];
    return angles.map((a) => {
      const theta = Math.PI / 2 + a;
      const r = 1.08;
      return {
        x: Math.cos(theta) * r,
        y: Math.sin(theta) * r,
        rotZ: theta - Math.PI / 2,
      };
    });
  }, []);

  return (
    <group scale={1.08} position={[0, -0.14, 0]}>
      {/* Thân nhẫn Vàng 18K vát cạnh sang trọng */}
      <mesh material={goldMaterial} castShadow receiveShadow>
        <torusGeometry args={[1.02, 0.1, 48, 128]} />
      </mesh>

      {/* Viền chỉ vàng mảnh ánh Champagne chạy dọc lòng nhẫn */}
      <mesh material={roseGoldAccentMaterial}>
        <torusGeometry args={[1.02, 0.104, 24, 128]} />
      </mesh>

      {/* Đá tấm Pavé đính dọc hai bên vai nhẫn */}
      {paveStones.map((s, i) => (
        <mesh
          key={i}
          position={[s.x, s.y, 0]}
          rotation={[0, 0, s.rotZ]}
          material={diamondMaterial}
        >
          <octahedronGeometry args={[0.048, 0]} />
        </mesh>
      ))}

      {/* Đài nhẫn & Viên Kim Cương Chủ (Solitaire Brilliant Cut) trên đỉnh nhẫn */}
      <group position={[0, 1.27, 0]}>
        {/* Vòng cổ đài hoa (Gallery bezel) */}
        <mesh
          position={[0, -0.12, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={goldMaterial}
        >
          <torusGeometry args={[0.25, 0.028, 20, 48]} />
        </mesh>
        <mesh
          position={[0, 0.04, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={roseGoldAccentMaterial}
        >
          <torusGeometry args={[0.35, 0.022, 20, 48]} />
        </mesh>

        {/* 6 Chấu Vàng 18K nâng đỡ viên kim cương */}
        {prongs.map((p, idx) => (
          <group key={idx} position={[p.x, 0.02, p.z]} rotation={[0, p.rotY, 0]}>
            <mesh rotation={[0, 0, 0.24]} material={goldMaterial}>
              <cylinderGeometry args={[0.022, 0.032, 0.36, 12]} />
            </mesh>
            <mesh position={[-0.04, 0.17, 0]} material={roseGoldAccentMaterial}>
              <sphereGeometry args={[0.028, 12, 12]} />
            </mesh>
          </group>
        ))}

        {/* Viên Kim Cương Chủ Đa Giác (Crown + Pavilion + Lõi phản quang đa diện) */}
        <group position={[0, 0.12, 0]}>
          {/* Mặt bàn & Tầng trên (Crown 12 giác cắt) */}
          <mesh position={[0, 0.085, 0]} material={diamondMaterial}>
            <cylinderGeometry args={[0.24, 0.42, 0.15, 12, 1]} />
          </mesh>

          {/* Đáy nhọn khúc xạ ánh sáng (Pavilion 12 giác cắt) */}
          <mesh
            position={[0, -0.145, 0]}
            rotation={[Math.PI, 0, 0]}
            material={diamondMaterial}
          >
            <coneGeometry args={[0.42, 0.31, 12, 1]} />
          </mesh>

          {/* Lõi đa diện Icosahedron/Octahedron bên trong tăng hiệu ứng lấp lánh (Fire Dispersion) */}
          <mesh position={[0, -0.02, 0]} scale={[0.72, 0.62, 0.72]} material={diamondMaterial}>
            <icosahedronGeometry args={[0.38, 0]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Component xoay chậm + nghiêng nhẹ theo cử chỉ chuột/cảm ứng + tự động load ring.glb nếu có
 */
function RingStageModel() {
  const pivotRef = useRef(null);
  const [customGltfScene, setCustomGltfScene] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    let loadedScene = null;

    const rawPath = (weddingData.ring3D?.glbPath || 'models/ring.glb').replace(
      /^(?:\.\/|\/)+/,
      ''
    );
    const rawBase = import.meta.env.BASE_URL || './';
    const baseUrl = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
    const glbUrl = `${baseUrl}${rawPath}`;

    // Kiểm tra thông minh file ring.glb (xác thực magic header 'glTF' để không bao giờ crash bởi HTML 404/SPA fallback)
    fetch(glbUrl)
      .then((res) => {
        if (!res.ok) return null;
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('text/html')) return null;
        return res.arrayBuffer();
      })
      .then((buffer) => {
        if (isCancelled || !buffer || buffer.byteLength < 20) return;

        // Kiểm tra 4 byte đầu có phải chuẩn nhị phân 'glTF' hoặc JSON '{' hợp lệ không
        const headerBytes = new Uint8Array(buffer, 0, 4);
        const magic = String.fromCharCode(...headerBytes);
        const firstChar = magic.trim()[0];
        const isBinaryGlb = magic === 'glTF';
        const isJsonGltf = firstChar === '{';

        if (!isBinaryGlb && !isJsonGltf) return;

        const loader = new GLTFLoader();
        const resourcePath = glbUrl.substring(0, glbUrl.lastIndexOf('/') + 1);

        loader.parse(
          buffer,
          resourcePath,
          (gltf) => {
            if (isCancelled || !gltf?.scene) {
              disposeObject3D(gltf?.scene);
              return;
            }

            // Tự động căn tâm và chuẩn hóa kích thước mọi file ring.glb khách bỏ vào
            const scene = gltf.scene;
            const box = new THREE.Box3().setFromObject(scene);
            const size = new THREE.Vector3();
            const center = new THREE.Vector3();
            box.getSize(size);
            box.getCenter(center);

            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const targetScale = 2.4 / maxDim;

            scene.position.sub(center);
            const wrapper = new THREE.Group();
            wrapper.add(scene);
            wrapper.scale.setScalar(targetScale);

            loadedScene = wrapper;
            setCustomGltfScene(wrapper);
          },
          () => {
            // Nếu file .glb lỗi định dạng -> giữ nguyên nhẫn Three.js mặc định
          }
        );
      })
      .catch(() => {
        // Không có file public/models/ring.glb -> dùng ProceduralLuxuryRing an toàn
      });

    return () => {
      isCancelled = true;
      if (loadedScene) {
        disposeObject3D(loadedScene);
      }
    };
  }, []);

  // Chuyển động xoay 60fps mượt mà + phản hồi nghiêng nhẹ tinh tế
  useFrame((state, delta) => {
    if (!pivotRef.current) return;
    const speed = weddingData.ring3D?.autoRotateSpeed || 0.65;
    pivotRef.current.rotation.y += delta * speed;

    const targetTiltX = 0.32 + state.pointer.y * 0.14;
    const targetTiltZ = -0.18 - state.pointer.x * 0.14;
    pivotRef.current.rotation.x = THREE.MathUtils.lerp(
      pivotRef.current.rotation.x,
      targetTiltX,
      0.06
    );
    pivotRef.current.rotation.z = THREE.MathUtils.lerp(
      pivotRef.current.rotation.z,
      targetTiltZ,
      0.06
    );
  });

  return (
    <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.38}>
      <group ref={pivotRef} rotation={[0.32, 0.4, -0.18]}>
        {customGltfScene ? (
          <primitive object={customGltfScene} />
        ) : (
          <ProceduralLuxuryRing />
        )}
      </group>
    </Float>
  );
}

/**
 * ErrorBoundary bảo vệ tuyệt đối trên các thiết bị cũ tắt WebGL (không bao giờ trắng trang)
 */
class WebGLSafeBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

function StaticRingSvgFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="w-44 h-44 drop-shadow-[0_0_24px_rgba(212,175,55,0.45)]"
      >
        <circle cx="90" cy="105" r="46" stroke="#D4AF37" strokeWidth="6" />
        <polygon
          points="90,32 108,47 90,64 72,47"
          fill="rgba(243,229,171,0.28)"
          stroke="#F3E5AB"
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}

export default function DiamondRing3D() {
  return (
    <WebGLSafeBoundary fallback={<StaticRingSvgFallback />}>
      <div className="relative w-full h-[300px] sm:h-[370px] select-none">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.35, 4.6], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          {/* Hệ thống đèn Studio trang sức */}
          <ambientLight intensity={0.6} />
          <spotLight
            position={[4, 6, 4]}
            angle={0.4}
            penumbra={0.8}
            intensity={2.4}
            color="#FFF5D6"
          />
          <pointLight position={[-4, -2, 3]} intensity={1.2} color="#F3E5AB" />
          <pointLight position={[0, 3, -3]} intensity={1.4} color="#FFFFFF" />

          {/* Hạt bụi vàng lấp lánh không gian 3D (@react-three/drei Sparkles) */}
          <Sparkles
            count={46}
            scale={[5.2, 3.8, 3.2]}
            size={1.8}
            speed={0.28}
            opacity={0.72}
            color="#F3E5AB"
          />

          {/* Chiếc nhẫn Kim Cương 3D */}
          <RingStageModel />

          {/* Bóng đổ tiếp xúc mờ sang trọng dưới chân nhẫn */}
          <ContactShadows
            position={[0, -1.55, 0]}
            opacity={0.42}
            scale={5.5}
            blur={2.6}
            far={3}
            color="#120205"
          />

          {/* Environment Studio Procedural (tạo phản chiếu kim cương tức thì, không tốn băng thông tải HDR ngoài) */}
          <Environment resolution={256}>
            <group rotation={[-Math.PI / 4, 0, 0]}>
              <Lightformer
                intensity={3.5}
                rotation-x={Math.PI / 2}
                position={[0, 5, -2]}
                scale={[8, 8, 1]}
                color="#FFFFFF"
              />
              <Lightformer
                intensity={2.4}
                rotation-y={Math.PI / 2}
                position={[-5, 2, -1]}
                scale={[10, 2.5, 1]}
                color="#F3E5AB"
              />
              <Lightformer
                intensity={2.6}
                rotation-y={-Math.PI / 2}
                position={[5, 1, 1]}
                scale={[10, 2.5, 1]}
                color="#FFF9E6"
              />
              <Lightformer
                form="ring"
                color="#D4AF37"
                intensity={2.2}
                scale={4}
                position={[0, 2, 4]}
              />
            </group>
          </Environment>
        </Canvas>
      </div>
    </WebGLSafeBoundary>
  );
}

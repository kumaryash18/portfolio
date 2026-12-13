import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader, fragmentShader } from "../shaders/blackHole";

export function BlackHoleBackdrop({ low, fit }: { low: boolean; fit: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAspect: { value: 1 },
      uMouse: { value: new THREE.Vector2() },
      uLow: { value: low ? 1 : 0 },
      uFit: { value: fit },
      uZoom: { value: 1 },
      uPixelSize: { value: 0.001 },
    }),
    [low],
  );
  useFrame((s, dt) => {
    const u = mat.current.uniforms;
    u.uTime.value += dt;
    u.uAspect.value = s.size.width / s.size.height;
    u.uMouse.value.lerp(s.pointer, Math.min(1, dt * 2));
    u.uZoom.value = 10 / s.camera.position.z;
    u.uFit.value = fit;
    u.uPixelSize.value =
      fit /
      (u.uZoom.value *
        Math.max(s.size.height * s.gl.getPixelRatio(), 1));
  });
  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}

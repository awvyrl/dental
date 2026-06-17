import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
precision highp float;
uniform float uTime;
uniform float uShadowScale;
uniform float uThreadThickness;
varying vec2 vUv;
varying float vHeight;
varying vec2 vThreadDir;
varying vec3 vShadowCoord;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float threadWave(vec2 uv, float t, float freq, float amp) {
  float h = hash(uv * freq + 100.0);
  float phase = t * (0.5 + h * 0.5) + h * 6.283;
  return sin(phase + uv.x * 6.283) * amp;
}

void main() {
  vUv = uv;
  vThreadDir = vec2(1.0, 0.05);
  float speed = 0.08;
  float threadScale = 60.0;
  vec2 threadUv = uv * threadScale;
  vec2 id = floor(threadUv);
  vec2 f = fract(threadUv);
  float threadHash = hash(id);
  vec2 offset = vec2(threadHash, hash(id + 100.0)) * 0.4 - 0.2;
  vec2 offset2 = vec2(hash(id + 200.0), hash(id + 300.0)) * 0.4 - 0.2;
  float t = min(1.0, uThreadThickness);
  float thickness = 0.45 * (1.0 - t * 0.2);
  float thread1 = 1.0 - smoothstep(0.0, thickness, abs(f.y - 0.5 + offset.y));
  float thread2 = 1.0 - smoothstep(0.0, thickness * 0.8, abs(f.y - 0.3 + offset2.y));
  float thread = max(thread1, thread2 * 0.7);
  float wave = threadWave(id, uTime * speed, 1.0, 0.8);
  float threadHeight = thread * wave;
  threadHeight += sin(uv.x * 3.0 + uTime * speed * 2.0) * 0.05;
  float finalHeight = threadHeight * uShadowScale;
  vHeight = finalHeight + 0.5;
  vShadowCoord = vec3(uv + offset * 0.01, finalHeight);
  vec3 pos = position;
  pos.z += finalHeight;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const fragmentShader = `
precision highp float;
uniform float uTime;
uniform vec3 uFabricColor;
uniform vec3 uThreadColor;
uniform float uShadowIntensity;
varying vec2 vUv;
varying float vHeight;
varying vec2 vThreadDir;
varying vec3 vShadowCoord;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float threadScale = 60.0;
  vec2 threadUv = vUv * threadScale;
  vec2 id = floor(threadUv);
  vec2 f = fract(threadUv);
  float threadHash = hash(id);
  vec2 offset = vec2(threadHash, hash(id + 100.0)) * 0.4 - 0.2;
  vec2 offset2 = vec2(hash(id + 200.0), hash(id + 300.0)) * 0.4 - 0.2;
  float t = min(1.0, 1.0);
  float thickness = 0.45 * (1.0 - t * 0.2);
  float thread1 = 1.0 - smoothstep(0.0, thickness, abs(f.y - 0.5 + offset.y));
  float thread2 = 1.0 - smoothstep(0.0, thickness * 0.8, abs(f.y - 0.3 + offset2.y));
  float thread = max(thread1, thread2 * 0.7);
  float threadHeight = vHeight - 0.5;
  float dx = dFdx(threadHeight);
  float dy = dFdy(threadHeight);
  vec3 normal = normalize(vec3(-dx * 2.0, -dy * 2.0, 1.0));
  vec3 fabric = uFabricColor * (0.9 + 0.1 * sin(id.x * 0.5) * sin(id.y * 0.5));
  vec3 threadCol = uThreadColor * (0.8 + 0.2 * threadHash);
  float shadow = 0.0;
  float s0 = sin((vShadowCoord.x + vThreadDir.x * 0.00) * 50.0 + (vShadowCoord.y + vThreadDir.y * 0.00) * 3.0) * 0.5 + 0.5;
  float s1 = sin((vShadowCoord.x + vThreadDir.x * 0.03) * 50.0 + (vShadowCoord.y + vThreadDir.y * 0.03) * 3.0) * 0.5 + 0.5;
  float s2 = sin((vShadowCoord.x + vThreadDir.x * 0.06) * 50.0 + (vShadowCoord.y + vThreadDir.y * 0.06) * 3.0) * 0.5 + 0.5;
  float cov0 = smoothstep(0.4, 0.6, s0);
  float cov1 = smoothstep(0.4, 0.6, s1);
  float cov2 = smoothstep(0.4, 0.6, s2);
  vec3 lightDir = normalize(vec3(0.3, 0.5, 1.0));
  float diffuse = max(dot(normal, lightDir), 0.0);
  shadow = mix(1.0, (cov0 + cov1 + cov2) / 3.0, uShadowIntensity);
  float lighting = 0.6 + diffuse * 0.4;
  vec3 col = mix(fabric, threadCol, thread) * lighting * shadow;
  col += 0.02 * sin(vUv.x * 200.0) * sin(vUv.y * 200.0);
  gl_FragColor = vec4(col, 1.0);
  gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(1.0/2.2));
}
`;

function ThreadMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0.0 },
      uFabricColor: { value: new THREE.Vector3(0.88, 0.83, 0.76) },
      uThreadColor: { value: new THREE.Vector3(0.55, 0.40, 0.28) },
      uShadowScale: { value: 0.35 },
      uThreadThickness: { value: 1.0 },
      uShadowIntensity: { value: 0.8 },
    }),
    []
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    uniforms.uTime.value = state.clock.getElapsedTime();

    // Mouse look damping
    const targetX = mouseRef.current.y * 0.06;
    const targetY = mouseRef.current.x * 0.06;
    currentRef.current.x += (targetX - currentRef.current.x) * 0.05;
    currentRef.current.y += (targetY - currentRef.current.y) * 0.05;
    meshRef.current.rotation.x = currentRef.current.x;
    meshRef.current.rotation.y = currentRef.current.y;
  });

  // Scale plane based on viewport
  const planeWidth = Math.max(12, viewport.width * 1.5);
  const planeHeight = Math.max(12, viewport.height * 1.5);

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[planeWidth, planeHeight, 128, 128]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function ThreadWeave() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={Math.min(window.devicePixelRatio, 2)}
        style={{ background: '#E8E0D6' }}
      >
        <ThreadMesh />
      </Canvas>
    </div>
  );
}

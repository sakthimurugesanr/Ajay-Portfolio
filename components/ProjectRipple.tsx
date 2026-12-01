'use client';
import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { MathUtils, TextureLoader, Vector2 } from 'three';

const vertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;
const fragment = `
uniform sampler2D uImage;
uniform vec2 uPointer;
uniform float uTime;
uniform float uRatio;
varying vec2 vUv;
void main() {
  vec2 p = vUv - uPointer;
  float d = length(p * vec2(uRatio, 1.0));
  vec2 uv = (vUv - 0.5) * vec2(1.0, min(1.0, 1.5 / uRatio)) + 0.5;
  uv += normalize(p + vec2(0.0001)) * sin(d * 38.0 - uTime * 5.0) * exp(-d * 4.0) * 0.022;
  gl_FragColor = texture2D(uImage, uv);
}`;

function Surface({ image, pointer }: { image: string; pointer: React.RefObject<{ x: number; y: number }> }) {
  const texture = useLoader(TextureLoader, image);
  const uniforms = useMemo(() => ({
    uImage: { value: texture }, uPointer: { value: new Vector2(.5, .5) }, uTime: { value: 0 }, uRatio: { value: 1.5 },
  }), [texture]);
  const elapsed = useRef(0);
  useFrame(({ size }, delta) => {
    elapsed.current += delta;
    uniforms.uTime.value = elapsed.current;
    uniforms.uRatio.value = size.width / Math.max(size.height, 1);
    const current = uniforms.uPointer.value;
    current.set(MathUtils.damp(current.x, pointer.current.x, 11, delta), MathUtils.damp(current.y, pointer.current.y, 11, delta));
  });
  return <mesh frustumCulled={false}>
    <planeGeometry args={[2, 2]} />
    <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} depthTest={false} toneMapped={false} />
  </mesh>;
}

export default function ProjectRipple({ image, pointer }: { image: string; pointer: React.RefObject<{ x: number; y: number }> }) {
  return <Canvas dpr={1} fallback={null} gl={{ antialias: false, alpha: true }}><Surface image={image} pointer={pointer} /></Canvas>;
}

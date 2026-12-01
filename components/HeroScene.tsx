'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei/core/MeshDistortMaterial';
import { Group, MathUtils, VideoTexture, SRGBColorSpace } from 'three';

function Objects({ touch, tilt }: { touch: boolean; tilt: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<Group>(null);
  const scroll = useRef({ y: 0, velocity: 0 });
  const texture = useMemo(() => {
    const video = document.createElement('video');
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    const map = new VideoTexture(video);
    map.colorSpace = SRGBColorSpace;
    return { video, map };
  }, []);

  useEffect(() => {
    texture.video.src = '/media/afterimage.mp4';
    void texture.video.play().catch(() => {});
    const update = () => {
      scroll.current.velocity = MathUtils.clamp((window.scrollY - scroll.current.y) * .012, -.7, .7);
      scroll.current.y = window.scrollY;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      texture.video.pause();
      texture.video.removeAttribute('src');
      texture.video.load();
      texture.map.dispose();
    };
  }, [texture]);

  const points = useMemo(() => Float32Array.from({ length: (touch ? 48 : 180) * 3 }, (_, index) => Math.sin(index * 2.39996) * 3.6), [touch]);
  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    const input = touch ? tilt.current : pointer;
    scroll.current.velocity *= .94;
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, input.x * .4 + t * .15, 3, delta);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, input.y * .25 + scroll.current.velocity, 3, delta);
    group.current.position.y = Math.sin(t * .8) * .13;
  });
  return <>
    <ambientLight intensity={.7} />
    <directionalLight position={[-3, 4, 3]} intensity={5} color="#f5ffec" />
    <pointLight position={[3, 0, 1]} intensity={38} color="#c6ff00" />
    <pointLight position={[-3, -2, 1]} intensity={16} color="#828cff" />
    <group ref={group}>
      <mesh rotation={[.35, -.5, .3]}>
        <sphereGeometry args={[1.52, touch ? 30 : 64, touch ? 24 : 48]} />
        <MeshDistortMaterial color="#aab3a3" metalness={.52} roughness={.17} distort={.24} speed={1.4} />
      </mesh>
      <mesh position={[2.2, -.85, -.45]} rotation={[.35, .6, .4]}>
        <boxGeometry args={[.62, .62, .62]} />
        <meshBasicMaterial map={texture.map} color="#c2c8af" />
      </mesh>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
        <pointsMaterial color="#def3af" size={.022} transparent opacity={.55} />
      </points>
    </group>
  </>;
}

export default function HeroScene({ active, touch, tilt }: { active: boolean; touch: boolean; tilt: React.RefObject<{ x: number; y: number }> }) {
  return <Canvas frameloop={active ? 'always' : 'never'} dpr={touch ? 1 : [1, 1.65]}
    camera={{ position: [0, 0, 6.5], fov: 45 }} gl={{ alpha: true, antialias: !touch }}
    fallback={null}>
    {active && <Objects touch={touch} tilt={tilt} />}
  </Canvas>;
}

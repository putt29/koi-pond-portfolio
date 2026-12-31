import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import * as THREE from 'three'
import { kois } from './koi'
import { koiFrag, koiVert, waterFrag, waterVert } from './shaders'
import { nav } from '../data/content'

const depths = [.72, .25, .52, .88, .45]

function Scene() {
  const { width, height } = useThree((s) => s.size)
  const count = width < 700 ? 5 : kois.length
  const water = useRef<THREE.ShaderMaterial>(null)
  const fish = useRef<(THREE.Group | null)[]>([])
  const sim = useRef({ t: 0, i: 0, px: 0, py: 0, seen: -9, fx: 0, fy: 0, scare: -9, lx: 0, ly: 0 })
  const state = useRef(kois.map((_, i) => {
    const a = i / kois.length * Math.PI * 2
    return { x: Math.cos(a) * innerWidth * .56, y: Math.sin(a) * innerHeight * .56, a: a + Math.PI, p: i }
  }))
  const waterU = useMemo(() => ({ uT: { value: 0 }, uD: { value: depths[0] }, uS: { value: new THREE.Vector2(1, 1) }, uR: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, -9, 0)) } }), [])
  const fishU = useMemo(() => kois.map(([b, c, d, a2, a3, sc, seed, , girth, tail, metal, scales]) => [0, 1].map((shade) => ({
    c1: { value: new THREE.Color(b) }, c2: { value: new THREE.Color(c) }, c3: { value: new THREE.Color(d) },
    a2: { value: a2 }, a3: { value: a3 }, sc: { value: sc }, seed: { value: seed }, girth: { value: girth }, tail: { value: tail }, metal: { value: metal }, scales: { value: scales }, shade: { value: shade }, uP: { value: 0 }, uL: { value: 0 },
  }))), [])

  useEffect(() => {
    const drop = (x: number, y: number, power: number) => {
      const s = sim.current
      water.current?.uniforms.uR.value[s.i++ % 8].set(x, y, s.t, power)
    }
    const at = (e: PointerEvent) => [e.clientX - innerWidth / 2, innerHeight / 2 - e.clientY]
    const move = (e: PointerEvent) => {
      const s = sim.current, [x, y] = at(e)
      s.px = x; s.py = y; s.seen = s.t
      if (Math.hypot(x - s.lx, y - s.ly) > 70) { drop(x, y, .35); s.lx = x; s.ly = y }
    }
    const down = (e: PointerEvent) => {
      const s = sim.current, [x, y] = at(e)
      drop(x, y, 1); s.fx = x; s.fy = y; s.scare = s.t
    }
    const big = () => { const s = sim.current; drop(0, 0, 2.2); s.fx = 0; s.fy = 0; s.scare = s.t }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down, { passive: true })
    addEventListener('pond:ripple', big)
    return () => { removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pond:ripple', big) }
  }, [])

  useFrame((_, delta) => {
    const dt = Math.min(delta, .05), s = sim.current
    s.t += dt
    const u = water.current?.uniforms
    if (u) {
      let section = 0
      nav.forEach((n, i) => { const el = document.getElementById(n.toLowerCase()); if (el && el.getBoundingClientRect().top < innerHeight / 2) section = i })
      u.uT.value = s.t; u.uS.value.set(width, height)
      u.uD.value = THREE.MathUtils.damp(u.uD.value, depths[section], 1.5, dt)
    }
    state.current.slice(0, count).forEach((f, i) => {
      const g = fish.current[i]
      if (!g) return
      const scared = s.t - s.scare < 1.6 && Math.hypot(f.x - s.fx, f.y - s.fy) < 420
      let tx = Math.sin(s.t * (.07 + i * .006) + i * 2.4) * width * .38
      let ty = Math.cos(s.t * (.09 + i * .004) + i * 1.7) * height * .36
      if (i < 3 && s.t - s.seen < 3) { tx = s.px + Math.cos(i * 2.1) * 90; ty = s.py + Math.sin(i * 2.1) * 90 }
      if (scared) { tx = f.x * 2 - s.fx; ty = f.y * 2 - s.fy }
      let vx = tx - f.x, vy = ty - f.y
      const l = Math.hypot(vx, vy) || 1
      vx /= l; vy /= l
      state.current.slice(0, count).forEach((o, j) => {
        const dx = f.x - o.x, dy = f.y - o.y, d = Math.hypot(dx, dy) || 1
        if (i !== j && d < 170) { vx += dx / d * (170 - d) / 60; vy += dy / d * (170 - d) / 60 }
      })
      const turn = Math.atan2(Math.sin(Math.atan2(vy, vx) - f.a), Math.cos(Math.atan2(vy, vx) - f.a))
      f.a += THREE.MathUtils.clamp(turn, -1, 1) * dt * (scared ? 3.5 : 1.2)
      const speed = scared ? 210 : (32 + (i % 4) * 9) * Math.min(1.8, .5 + l / 250)
      const boost = s.t < 4 ? 2.4 : 1
      f.x += Math.cos(f.a) * speed * boost * dt; f.y += Math.sin(f.a) * speed * boost * dt
      f.p += dt * (3 + speed / 22)
      g.position.set(f.x, f.y, 1 + i * .01); g.rotation.z = f.a
      g.children.forEach((m) => { ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms.uP.value = f.p })
    })
  })

  const scale = width < 700 ? .75 : 1.15
  return (
    <>
      <mesh renderOrder={0}>
        <planeGeometry args={[width, height]} />
        <shaderMaterial ref={water} uniforms={waterU} vertexShader={waterVert} fragmentShader={waterFrag} />
      </mesh>
      {kois.slice(0, count).map((k, i) => (
        <group key={i} ref={(g) => { fish.current[i] = g }} scale={k[7] * scale}>
          {[1, 0].map((shade) => (
            <mesh key={shade} renderOrder={shade ? 1 : 2} position={shade ? [-.1, -.14, 0] : [0, 0, 0]} frustumCulled={false}>
              <planeGeometry args={[1, .7, 40, 10]} />
              <shaderMaterial uniforms={fishU[i][shade]} vertexShader={koiVert} fragmentShader={koiFrag} transparent depthTest={false} depthWrite={false} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>
      ))}
    </>
  )
}

const hasGL = () => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } }

export default function Pond({ paused }: { paused: boolean }) {
  const [ok] = useState(hasGL)
  const [dpr, setDpr] = useState(1.5)
  if (!ok) return <div className="pond fallback" aria-hidden="true" />
  return (
    <div className="pond" aria-hidden="true">
      <Canvas orthographic flat linear camera={{ position: [0, 0, 100], zoom: 1 }} dpr={[1, dpr]} frameloop={paused ? 'demand' : 'always'}>
        <PerformanceMonitor onDecline={() => setDpr(1)} />
        <Scene />
      </Canvas>
    </div>
  )
}

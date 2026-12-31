import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const green = [0.22, 0.5, 0.27], white = [0.99, 0.98, 0.95], pink = [0.95, 0.52, 0.68]

function flower(base: number[], tip: number[]) {
  const pos: number[] = [], tint: number[] = [], idx: number[] = []
  // daun penopang dengan takik
  pos.push(0, 0, -0.1); tint.push(...green)
  for (let i = 0; i <= 32; i++) {
    const a = 0.3 + (i / 32) * 5.7
    pos.push(Math.cos(a) * 1.55, Math.sin(a) * 1.55, -0.1); tint.push(0.36, 0.64, 0.3)
    if (i) idx.push(0, i, i + 1)
  }
  const petal = (a: number, len: number, wide: number, z: number, lift: number, c0: number[], c1: number[]) => {
    const s = pos.length / 3
    for (let i = 0; i <= 8; i++) {
      const u = i / 8, w = Math.sin(Math.PI * Math.pow(u, 0.75)) * wide
      for (let j = -2; j <= 2; j++) {
        const v = j / 2, x = u * len, y = v * w
        pos.push(x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z + u * u * lift + v * v * w * 0.9)
        tint.push(...c0.map((c, k) => (c + (c1[k] - c) * u) * (1 - 0.1 * Math.abs(v))))
      }
    }
    for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) {
      const p = s + i * 5 + j
      idx.push(p, p + 5, p + 1, p + 1, p + 5, p + 6)
    }
  }
  ;[[11, 1.05, 0.24, 0.2], [8, 0.8, 0.22, 0.45], [6, 0.56, 0.17, 0.55]].forEach(([count, len, wide, lift], l) => {
    for (let k = 0; k < count; k++) petal((k / count) * Math.PI * 2 + l * 0.4, len, wide, l * 0.14, lift, base, tip)
  })
  for (let k = 0; k < 18; k++) petal((k / 18) * Math.PI * 2, 0.22 + (k % 2) * 0.08, 0.03, 0.55, 0.15, [0.93, 0.55, 0.08], [1, 0.9, 0.25])
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

const vert = `attribute vec3 tint;varying vec3 vC,vN;void main(){vC=tint;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const frag = `varying vec3 vC,vN;void main(){vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.);float d=max(dot(N,normalize(vec3(-.5,.6,.62))),0.);gl_FragColor=vec4(vC*(.55+.52*d),1.);}`

// x, y (pecahan layar), ukuran, warna
const spots = [[-0.4, 0.27, 30, 0], [0.39, 0.33, 24, 1], [0.42, -0.3, 33, 2], [-0.36, -0.36, 22, 1]]

export default function Lotus() {
  const { width, height } = useThree((s) => s.size)
  const refs = useRef<(THREE.Mesh | null)[]>([])
  const time = useRef(0)
  const shapes = useMemo(() => [flower(white, white), flower(pink, [0.99, 0.76, 0.84]), flower(white, pink)], [])
  useEffect(() => () => shapes.forEach((g) => g.dispose()), [shapes])
  useFrame((_, delta) => {
    time.current += Math.min(delta, 0.05)
    refs.current.forEach((m, i) => {
      if (!m) return
      const t = time.current, [x, y] = spots[i]
      m.position.set(x * width + Math.sin(t * 0.4 + i) * 5, y * height + Math.cos(t * 0.33 + i * 2) * 4, 30)
      m.rotation.z = i + Math.sin(t * 0.25 + i) * 0.08
    })
  })
  const small = width < 700
  return (
    <>
      {spots.slice(0, small ? 3 : 4).map(([x, y, size, c], i) => (
        <mesh key={i} ref={(m) => { refs.current[i] = m }} geometry={shapes[c]} position={[x * width, y * height, 30]} scale={small ? size * 0.7 : size} renderOrder={3}>
          <shaderMaterial vertexShader={vert} fragmentShader={frag} side={THREE.DoubleSide} transparent />
        </mesh>
      ))}
    </>
  )
}

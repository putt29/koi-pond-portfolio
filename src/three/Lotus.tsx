import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const white = [0.99, 0.98, 0.95], pink = [0.95, 0.52, 0.68]

function flower(base: number[], tip: number[]) {
  const pos: number[] = [], tint: number[] = [], idx: number[] = []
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

// Daun di bawah bunga: rumus warna, urat, takik, dan bayangannya sama dengan daun polos di shader air.
const padVert = `varying vec2 w;void main(){vec4 m=modelMatrix*vec4(position,1.);w=m.xy;gl_Position=projectionMatrix*viewMatrix*m;}`
const padFrag = `uniform vec2 c,uS;uniform float s,rot;varying vec2 w;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 d=w-c;float a=atan(d.y,d.x)+rot,l=length(d);
 float m=smoothstep(s+1.5,s-1.5,l)*step(.22,abs(atan(sin(a),cos(a))));
 float sh=.22*smoothstep(s+9.,s-4.,length(d+vec2(-10,14)))*(1.-m);
 vec3 leaf=mix(vec3(.17,.43,.25),vec3(.47,.68,.32),l/s)+.07*pow(abs(cos(a*7.)),20.)+n(w/4.)*.04;
 float al=m+sh;if(al<.01)discard;vec2 uv=w/uS;
 gl_FragColor=vec4(leaf*(m/al)*(1.-dot(uv,uv)*.22),al);}`

// x, y (pecahan layar), ukuran, warna
const spots = [[-0.4, 0.27, 30, 0], [0.29, 0.38, 24, 1], [0.42, -0.3, 33, 2], [-0.36, -0.36, 22, 1]]

export default function Lotus() {
  const { width, height } = useThree((s) => s.size)
  const refs = useRef<(THREE.Group | null)[]>([])
  const time = useRef(0)
  const small = width < 700
  const shapes = useMemo(() => [flower(white, white), flower(pink, [0.99, 0.76, 0.84]), flower(white, pink)], [])
  const pads = useMemo(() => spots.map((_, i) => ({ c: { value: new THREE.Vector2() }, uS: { value: new THREE.Vector2(1, 1) }, s: { value: 40 }, rot: { value: i * 2.1 + 0.6 } })), [])
  useEffect(() => () => shapes.forEach((g) => g.dispose()), [shapes])
  useFrame((_, delta) => {
    time.current += Math.min(delta, 0.05)
    refs.current.forEach((g, i) => {
      if (!g) return
      const t = time.current, [x, y, size] = spots[i]
      g.position.set(x * width + Math.sin(t * 0.4 + i) * 5, y * height + Math.cos(t * 0.33 + i * 2) * 4, 0)
      const u = (g.children[0] as THREE.Mesh).material as THREE.ShaderMaterial
      u.uniforms.c.value.set(g.position.x, g.position.y)
      u.uniforms.uS.value.set(width, height)
      u.uniforms.s.value = size * (small ? 0.7 : 1) * 1.6
      g.children[1].rotation.z = i + Math.sin(t * 0.25 + i) * 0.08
    })
  })
  return (
    <>
      {spots.slice(0, small ? 3 : 4).map(([, , size, c], i) => (
        <group key={i} ref={(g) => { refs.current[i] = g }}>
          <mesh position={[0, 0, 28]} renderOrder={3}>
            <planeGeometry args={[size * 3.2 + 50, size * 3.2 + 50]} />
            <shaderMaterial uniforms={pads[i]} vertexShader={padVert} fragmentShader={padFrag} transparent depthWrite={false} />
          </mesh>
          <mesh geometry={shapes[c]} position={[0, 0, 30]} scale={small ? size * 0.7 : size} renderOrder={4}>
            <shaderMaterial vertexShader={vert} fragmentShader={frag} side={THREE.DoubleSide} transparent />
          </mesh>
        </group>
      ))}
    </>
  )
}

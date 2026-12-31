import * as THREE from 'three'

export type Fish = { x: number; y: number; a: number; w: number; v: number; p: number; bend: number }
export type Sim = { t: number; i: number; px: number; py: number; seen: number; fx: number; fy: number; scare: number; lx: number; ly: number }

// Steering teredam: kecepatan putar dan laju berubah bertahap, ekor menyusul kepala.
export function stepFish(school: Fish[], i: number, s: Sim, width: number, height: number, dt: number) {
  const f = school[i]
  const scared = s.t - s.scare < 1.8 && Math.hypot(f.x - s.fx, f.y - s.fy) < 420
  let tx = Math.sin(s.t * (0.07 + i * 0.006) + i * 2.4) * width * 0.38
  let ty = Math.cos(s.t * (0.09 + i * 0.004) + i * 1.7) * height * 0.36
  const drawn = !scared && i < 3 && s.t - s.seen < 3
  if (drawn) { tx = s.px + Math.cos(i * 2.1) * 80; ty = s.py + Math.sin(i * 2.1) * 80 }
  if (scared) { tx = f.x * 2 - s.fx; ty = f.y * 2 - s.fy }
  const dist = Math.hypot(tx - f.x, ty - f.y) || 1
  let vx = (tx - f.x) / dist, vy = (ty - f.y) / dist
  school.forEach((o, j) => {
    const dx = f.x - o.x, dy = f.y - o.y, d = Math.hypot(dx, dy) || 1
    if (i !== j && d < 170) { vx += (dx / d) * (170 - d) / 70; vy += (dy / d) * (170 - d) / 70 }
  })
  const want = Math.atan2(vy, vx)
  const turn = Math.atan2(Math.sin(want - f.a), Math.cos(want - f.a))
  const max = scared ? 2.6 : 0.95
  f.w = THREE.MathUtils.damp(f.w, THREE.MathUtils.clamp(turn * 1.1, -max, max), scared ? 4 : 2, dt)
  const cruise = (30 + (i % 4) * 8) * (1 + 0.18 * Math.sin(s.t * 0.5 + i * 1.9))
  const speed = scared ? 180 : drawn ? Math.min(cruise * 1.8, Math.max(14, dist * 0.6)) : cruise * (s.t < 4 ? 2.2 : 1)
  f.v = THREE.MathUtils.damp(f.v, speed, scared ? 3 : 1.2, dt)
  f.a += f.w * dt
  f.x += Math.cos(f.a) * f.v * dt
  f.y += Math.sin(f.a) * f.v * dt
  f.p += dt * (2.2 + f.v / 20)
  f.bend = THREE.MathUtils.damp(f.bend, THREE.MathUtils.clamp(f.w, -1.4, 1.4), 2.5, dt)
}

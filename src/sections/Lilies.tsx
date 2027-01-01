import gsap from 'gsap'
import { goTo } from '../motion/useMotion'

// nama, lebar, rotasi, takik (derajat), gepeng, mekar (1 penuh), warna kelopak
const pads: [string, number, number, number, number, number, string, string][] = [
  ['Krisna Bunga', 250, -14, 34, 1, 1, '#ffffff', '#f1f4ee'],
  ['VAMS-IBR', 215, 52, 60, 0.9, 0.55, '#f7abc6', '#fbd6e2'],
  ['Digital Wedding Invitation', 285, 196, 22, 0.94, 1, '#ffffff', '#ef86ad'],
  ['Meadow Coffee', 200, 118, 48, 0.86, 0.6, '#ffffff', '#f6bdd2'],
]

const point = (deg: number, r: number) => `${(Math.cos((deg * Math.PI) / 180) * r).toFixed(1)} ${(Math.sin((deg * Math.PI) / 180) * r).toFixed(1)}`

function leaf(notch: number, seed: number) {
  let d = 'M0 0'
  for (let a = notch / 2; a <= 360 - notch / 2; a += 8) d += `L${point(a, 49 * (1 + 0.035 * Math.sin(a / 23 + seed)))}`
  return `${d}Z`
}

export default function Lilies() {
  return (
    <div className="lilies">
      {pads.map(([name, size, rot, notch, squash, bloom, inner, outer], i) => (
        <button key={name} className="lily" style={{ width: size }} onClick={(e) => {
          gsap.fromTo(e.currentTarget, { scale: 0.85 }, { scale: 1, duration: 0.9, ease: 'elastic.out(1, 0.4)' })
          goTo(`project-${i}`)
        }}>
          <svg viewBox="-55 -55 110 110" aria-hidden="true">
            <defs>
              <radialGradient id={`leaf${i}`}><stop offset="0" stopColor="#86ad55" /><stop offset=".7" stopColor="#347046" /><stop offset="1" stopColor="#1d4c36" /></radialGradient>
              <linearGradient id={`petal${i}`} x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={inner} /><stop offset="1" stopColor={outer} /></linearGradient>
            </defs>
            <g transform={`rotate(${rot}) scale(1 ${squash})`}>
              <path d={leaf(notch, i * 2)} fill={`url(#leaf${i})`} stroke="#9cc46a" strokeWidth=".7" />
              {Array.from({ length: 12 }, (_, k) => notch / 2 + 14 + k * ((332 - notch) / 11)).map((a) => <path key={a} d={`M0 0Q${point(a + 9, 24)} ${point(a, 44)}`} fill="none" stroke="#d5efa966" strokeWidth=".6" />)}
            </g>
            <g transform="translate(16 -24)">
              <g className="bloom">
                {[[10, 22, 7], [8, 16, 6], [6, 11, 4]].map(([n, len, wide], l) => Array.from({ length: n }, (_, k) => (
                  <path key={`${l}-${k}`} transform={`rotate(${bloom < 1 ? -75 + (k * 150) / (n - 1) : (k * 360) / n + l * 20}) scale(${bloom < 1 ? 0.75 : 1} 1)`} d={`M0 0C${wide} ${-len * 0.3} ${wide * 0.7} ${-len * 0.8} 0 ${-len}C${-wide * 0.7} ${-len * 0.8} ${-wide} ${-len * 0.3} 0 0Z`} fill={`url(#petal${i})`} stroke="#c7668a55" strokeWidth=".5" />
                )))}
                {bloom === 1 && <circle r="3.6" fill="#f3b21c" stroke="#ffe27a" strokeWidth="1.6" strokeDasharray="1 1" />}
              </g>
            </g>
          </svg>
          <span>{name}</span>
        </button>
      ))}
    </div>
  )
}

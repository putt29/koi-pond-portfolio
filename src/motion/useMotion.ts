import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const root = document.documentElement

// Gerak kamera: zoom/geser canvas lewat variabel CSS, tanpa render ulang React.
export function goTo(target: string | Element) {
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (!el) return
  dispatchEvent(new Event('pond:ripple'))
  if (reduced()) return el.scrollIntoView()
  gsap.to(window, { duration: 1.4, ease: 'power3.inOut', scrollTo: { y: el, offsetY: 60 }, overwrite: true })
  gsap.timeline().to(root, { '--zoom': 1.16, duration: 0.7, ease: 'power2.inOut' }).to(root, { '--zoom': 1.06, duration: 1, ease: 'power2.out' })
}

export function useMotion() {
  useGSAP(() => {
    if (reduced()) return
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(root, { '--reveal': 0 }, { '--reveal': 1, duration: 2.2 })
      .from('#opening .lettering', { autoAlpha: 0, y: 30, scale: 0.94, filter: 'blur(14px)', duration: 1.4, clearProps: 'filter' }, '-=0.8')
      .from('#opening h1, #opening p, #opening button', { autoAlpha: 0, y: 18, filter: 'blur(10px)', stagger: 0.25, duration: 0.9, clearProps: 'filter' }, '-=0.6')

    gsap.utils.toArray<HTMLElement>('main h2, .panel, .pads').forEach((el) => {
      gsap.from(el, { autoAlpha: 0, y: 50, filter: 'blur(8px)', duration: 1, clearProps: 'filter', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
    })
    gsap.utils.toArray<HTMLElement>('.shot').forEach((el) => {
      gsap.fromTo(el, { y: 14 }, { y: -14, ease: 'none', scrollTrigger: { trigger: el, scrub: true } })
    })
    gsap.fromTo(root, { '--pan': '2%' }, { '--pan': '-2%', ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } })
    gsap.utils.toArray<HTMLElement>('.pad').forEach((pad, i) => {
      gsap.to(pad, { y: -14, rotation: 6, duration: 3 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    })

    // distorsi headline saat gelombang lewat
    const wave = () => { gsap.fromTo('#wave feDisplacementMap', { attr: { scale: 18 } }, { attr: { scale: 0 }, duration: 1.6, ease: 'power2.out', overwrite: true }) }
    addEventListener('pond:ripple', wave)
    addEventListener('pointerdown', wave, { passive: true })
    return () => {
      removeEventListener('pond:ripple', wave)
      removeEventListener('pointerdown', wave)
    }
  })
}

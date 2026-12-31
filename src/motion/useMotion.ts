import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const all = (s: string) => gsap.utils.toArray<HTMLElement>(s)

// GSAP hanya menggerakkan foreground. Kamera dan framing kolam tidak disentuh.
export function goTo(target: string | Element) {
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (!el) return
  dispatchEvent(new Event('pond:ripple'))
  if (reduced()) return el.scrollIntoView()
  gsap.to(window, { duration: 1.2, ease: 'power3.inOut', scrollTo: { y: el, offsetY: 60 }, overwrite: true })
}

export function useMotion() {
  useGSAP(() => {
    if (reduced()) return
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(document.documentElement, { '--reveal': 0 }, { '--reveal': 1, duration: 1.6 })
      .from('#opening .lettering', { autoAlpha: 0, y: 30, scale: 0.94, filter: 'blur(14px)', duration: 1.2, clearProps: 'filter' }, '-=0.6')
      .from('#opening h1, #opening p, #opening button', { autoAlpha: 0, y: 18, filter: 'blur(10px)', stagger: 0.2, duration: 0.8, clearProps: 'filter' }, '-=0.5')
    gsap.to('.hero', { autoAlpha: 0, y: -60, ease: 'none', scrollTrigger: { trigger: '#opening', start: 'top top', end: 'bottom 35%', scrub: true } })

    const when = (trigger: Element) => ({ trigger, start: 'top 90%', toggleActions: 'play none none reverse' })
    // h2 di dalam card sudah dianimasikan oleh [data-stagger], jadi tidak dipilih dua kali
    all('main section > h2, .panel').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 50, duration: 0.9, scrollTrigger: when(el) }))
    all('[data-stagger]').forEach((el) => gsap.from(el.children, { autoAlpha: 0, y: 20, stagger: 0.09, duration: 0.7, scrollTrigger: when(el) }))
    all('.shot, .frame img').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: when(el) }))
    gsap.fromTo('.frame', { yPercent: 4 }, { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.about', scrub: true } })
    all('.pad').forEach((pad, i) => gsap.to(pad, { y: -10, rotation: 8, duration: 3 + i * 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' }))

    const wave = () => { gsap.fromTo('#wave feDisplacementMap', { attr: { scale: 18 } }, { attr: { scale: 0 }, duration: 1.6, ease: 'power2.out', overwrite: true }) }
    addEventListener('pond:ripple', wave)
    addEventListener('pointerdown', wave, { passive: true })
    return () => {
      removeEventListener('pond:ripple', wave)
      removeEventListener('pointerdown', wave)
    }
  })
}

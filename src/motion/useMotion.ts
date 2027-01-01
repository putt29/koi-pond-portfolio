import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin)

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const all = (s: string) => gsap.utils.toArray<HTMLElement>(s)
const wide = '(min-width: 900px) and (min-height: 640px)'

// GSAP hanya menggerakkan foreground. Kamera dan framing kolam tidak disentuh.
export function goTo(target: string | Element) {
  const el = typeof target === 'string' ? document.getElementById(target) : target
  if (!el) return
  dispatchEvent(new Event('pond:ripple'))
  if (reduced()) return el.scrollIntoView()
  gsap.to(window, { duration: 1.2, ease: 'power3.inOut', scrollTo: { y: el, offsetY: el.id === 'profile' ? 0 : 60 }, overwrite: true })
}

export function useMotion() {
  useGSAP(() => {
    if (reduced()) return
    // dibuat paling awal agar jarak pin sudah dihitung oleh trigger di bawahnya
    const mm = gsap.matchMedia()
    mm.add({ pinned: wide, swipe: `not all and ${wide}` }, (context) => {
      const track = document.querySelector<HTMLElement>('.track')!
      const distance = () => track.scrollWidth - innerWidth
      const tween = context.conditions!.pinned
        ? gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '.pinbox', pin: true, scrub: 0.8, start: 'top top', end: () => `+=${distance()}`, invalidateOnRefresh: true } })
        : null
      all('.slide').forEach((slide, i) => {
        const where = i === 0
          ? { trigger: '#profile', start: 'top 75%' }
          : tween ? { trigger: slide, containerAnimation: tween, start: 'left 80%' } : { trigger: slide, scroller: track, horizontal: true, start: 'left 80%' }
        gsap.timeline({ scrollTrigger: { ...where, toggleActions: 'play none none reverse' } })
          .from(slide.firstElementChild, { autoAlpha: 0, y: 40, scale: 0.95, duration: 0.7 })
          .from(slide.querySelectorAll('[data-stagger] > *'), { autoAlpha: 0, y: 18, stagger: 0.06, duration: 0.5 }, '-=0.35')
      })
    })

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .fromTo(document.documentElement, { '--reveal': 0 }, { '--reveal': 1, duration: 1.6 })
      .from('#opening .lettering', { autoAlpha: 0, y: 30, scale: 0.94, filter: 'blur(14px)', duration: 1.2, clearProps: 'filter' }, '-=0.6')
      .from('#opening h1, #opening p, #opening button', { autoAlpha: 0, y: 18, filter: 'blur(10px)', stagger: 0.2, duration: 0.8, clearProps: 'filter' }, '-=0.5')
    gsap.to('.hero', { autoAlpha: 0, y: -60, ease: 'none', scrollTrigger: { trigger: '#opening', start: 'top top', end: 'bottom 35%', scrub: true } })

    const when = (trigger: Element) => ({ trigger, start: 'top 90%', toggleActions: 'play none none reverse' })
    all('main section > h2, .grid .panel').forEach((el) => gsap.from(el, { autoAlpha: 0, y: 50, duration: 0.9, scrollTrigger: when(el) }))
    all('.shot').forEach((el) => gsap.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.1, scrollTrigger: when(el) }))
    gsap.from('.lily', { autoAlpha: 0, scale: 0.6, stagger: 0.15, duration: 0.8, ease: 'back.out(1.6)', scrollTrigger: when(document.querySelector('.lilies')!) })
    gsap.from('.bloom', { scale: 0, svgOrigin: '0 0', stagger: 0.2, duration: 1, delay: 0.4, scrollTrigger: when(document.querySelector('.lilies')!) })
    all('.lily').forEach((pad, i) => gsap.to(pad, { y: -12, rotation: i % 2 ? -4 : 4, duration: 3 + i * 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' }))

    const wave = () => { gsap.fromTo('#wave feDisplacementMap', { attr: { scale: 18 } }, { attr: { scale: 0 }, duration: 1.6, ease: 'power2.out', overwrite: true }) }
    addEventListener('pond:ripple', wave)
    addEventListener('pointerdown', wave, { passive: true })
    return () => {
      mm.revert()
      removeEventListener('pond:ripple', wave)
      removeEventListener('pointerdown', wave)
    }
  })
}

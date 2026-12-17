import { useEffect } from 'react'

// Progressive enhancement: content stays visible without JS/observer support.
export function useMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer
    let targets = []
    const clear = () => {
      observer?.disconnect()
      targets.forEach(el => { el.classList.remove('motion-pending', 'motion-visible'); el.style.removeProperty('--motion-delay') })
      document.documentElement.classList.remove('motion-enabled')
    }
    function setup() {
      clear()
      if (preference.matches || !('IntersectionObserver' in window)) return
      document.documentElement.classList.add('motion-enabled')
      targets = [...document.querySelectorAll('main .section-space .wrap > :not(.intake-panel):not(.lg\\:sticky), main .section-space article, main .section-space ol > li')].filter(el => !el.closest('.intake-panel') && !el.querySelector('.intake-panel') && !(el.matches('.grid') && el.querySelector('article')))
      // Animate only the outermost selected element, avoiding double transforms.
      targets = targets.filter(el => !targets.some(other => other !== el && other.contains(el) && !other.matches('.grid')))
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target,isIntersecting}) => {
          if (isIntersecting) { target.classList.remove('motion-pending'); target.classList.add('motion-visible'); observer.unobserve(target) }
        })
      }, { threshold: 0, rootMargin: '0px 0px -24px 0px' })
      targets.forEach(el => {
        // Never hide content already in view, including anchor-linked sections.
        if (el.getBoundingClientRect().top < window.innerHeight - 24) return
        const siblings = [...el.parentElement.children].filter(x => targets.includes(x))
        el.style.setProperty('--motion-delay', `${Math.min(siblings.indexOf(el), 4)*65}ms`)
        el.classList.add('motion-pending'); observer.observe(el)
      })
    }
    setup(); preference.addEventListener('change', setup)
    return () => { clear(); preference.removeEventListener('change', setup) }
  }, [])
}

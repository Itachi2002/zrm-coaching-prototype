import { useEffect } from 'react'

// Reveal individual headings, content blocks and cards, rather than entire sections.
export function useMotion() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer, targets = []
    function cleanup() {
      observer?.disconnect()
      targets.forEach(el => {el.classList.remove('motion-pending','motion-visible');el.style.removeProperty('--motion-delay')})
      document.documentElement.classList.remove('motion-enabled')
    }
    function setup() {
      cleanup()
      if (media.matches || !('IntersectionObserver' in window)) return
      targets = [...document.querySelectorAll('main .section-space :is(h1,h2,h3,.eyebrow,article,li,img,.motion-item), main .section-space .wrap > p, main .section-space .wrap > div > p, main .section-space .wrap > div > a')]
        .filter(el => !el.closest('.intake-panel, article article, [data-scroll-showcase]') && !el.parentElement.closest('article,li') && !el.closest('details'))
      document.documentElement.classList.add('motion-enabled')
      observer = new IntersectionObserver(entries => {
        entries.forEach(({target,isIntersecting}) => {
          if (!isIntersecting) return
          target.classList.remove('motion-pending');target.classList.add('motion-visible');observer.unobserve(target)
        })
      }, {threshold:0, rootMargin:'0px 0px -45px 0px'})
      targets.forEach(el => {
        const peers = [...el.parentElement.children].filter(x=>targets.includes(x))
        el.style.setProperty('--motion-delay', `${Math.min(peers.indexOf(el),4)*100}ms`)
        if (el.getBoundingClientRect().top < window.innerHeight - 45) return
        el.classList.add('motion-pending');observer.observe(el)
      })
    }
    setup();media.addEventListener('change',setup)
    return ()=>{cleanup();media.removeEventListener('change',setup)}
  },[])
}

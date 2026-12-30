import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import IconGallery from './components/IconGallery'
import Plans from './components/Plans'
import Privacy from './components/Privacy'
import Download from './components/Download'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    let observer: IntersectionObserver | undefined

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in')
              observer?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
      )
      reveals.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`
        observer?.observe(el)
      })
    } else {
      reveals.forEach((el) => el.classList.add('in'))
    }

    return () => {
      observer?.disconnect()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <IconGallery />
        <Plans />
        <Privacy />
        <Download />
      </main>
      <Footer />
    </>
  )
}

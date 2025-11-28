import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Outlet, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

export default function MainLayout() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const lenisRef = useRef(null)
  const rafIdRef = useRef(0)
  const getInitialTheme = () => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') return stored
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    return prefersDark ? 'dark' : 'light'
  }
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const htmlElement = document.documentElement
    htmlElement.classList.add('lenis', 'lenis-smooth')

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      smoothTouch: false,
      gestureOrientation: 'vertical',
    })

    lenisRef.current = lenis

    const raf = (time) => {
      lenis.raf(time)
      rafIdRef.current = requestAnimationFrame(raf)
    }

    rafIdRef.current = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafIdRef.current)
      lenis.destroy()
      htmlElement.classList.remove('lenis', 'lenis-smooth')
    }
  }, [])

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [location.pathname])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.classList.toggle('theme-dark', theme === 'dark')
    root.classList.toggle('theme-light', theme === 'light')
    root.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('theme', theme)
  }, [theme])

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light'

    const applyTheme = () => {
      flushSync(() => {
        setTheme(nextTheme)
      })
    }

    if (typeof document !== 'undefined' && document.startViewTransition) {
      document.startViewTransition(() => {
        applyTheme()
      })
    } else {
      applyTheme()
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-transparent text-[var(--text-primary)]">
      <Header onToggleTheme={handleToggleTheme} theme={theme} />
      <main className="flex-1">
        <div className={isHome ? '' : 'mx-auto w-full max-w-6xl px-6 py-16'}>
          <Outlet context={{ theme }} />
        </div>
      </main>
      <Footer />
    </div>
  )
}

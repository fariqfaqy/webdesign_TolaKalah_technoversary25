import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/articles', label: 'Content' },
  { to: '/contact', label: 'Contact' },
]


export default function Header({ theme = 'light', onToggleTheme = () => {} }) {
  const isDark = theme === 'dark'
  const [menuOpen, setMenuOpen] = useState(false)

  function SunIcon() {
    return (
      <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
        <path
          d="M12 5.25V3M12 21v-2.25M6.364 6.364 4.9 4.9m14.142 14.142-1.465-1.465M5.25 12H3m18 0h-2.25M6.364 17.636 4.9 19.1m14.142-14.142-1.465 1.465M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  function MoonIcon() {
    return (
      <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
        <path
          d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  return (
    <header className="sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl justify-center px-2 sm:px-4 md:px-6 py-2 sm:py-4">
        <div className="relative flex w-full max-w-4xl items-center justify-between gap-2 sm:gap-4 rounded-full border border-[var(--nav-border)] bg-gradient-to-r from-[var(--nav-bg-from)] via-[var(--nav-bg-via)] to-[var(--nav-bg-to)] px-2 sm:px-4 py-1 sm:py-2 shadow-[var(--nav-container-shadow)]">
          <span className="pointer-events-none absolute inset-0 rounded-full border border-white/60 shadow-[0_18px_30px_rgba(40,82,59,0.18)]" aria-hidden="true" />
          <div className="relative z-[1] flex cursor-default items-center gap-0.15 rounded-full px-3 py-1">
            <img alt="TolaKalah" className="h-9 w-auto" src="/logo.png" />
            <span className="text-base font-semibold tracking-wide" style={{ color: '#2e7d32', textShadow: '0 2px 12px #a5d6a7' }}>HomEco</span>
          </div>
          {/* Desktop nav */}
          <nav className="hidden md:flex relative z-[1] ml-auto items-center gap-1 rounded-full bg-transparent p-1">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                className={({ isActive }) =>
                  `rounded-full px-5 py-2 text-sm font-semibold shadow-[var(--nav-item-shadow)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:ring-offset-2 hover:shadow-[var(--nav-hover-shadow)] ${
                    isActive
                      ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)] shadow-[var(--nav-active-shadow)]'
                      : 'text-[var(--nav-link-color)] hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-hover-text)]'
                  }`
                }
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
            <button
              aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              aria-pressed={isDark}
              className="flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold text-[var(--nav-link-color)] shadow-[var(--nav-item-shadow)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:ring-offset-2 hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-hover-text)] hover:shadow-[var(--nav-hover-shadow)]"
              onClick={onToggleTheme}
              type="button"
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
              <span>Theme</span>
            </button>
          </nav>
          {/* Mobile hamburger */}
          <div className="md:hidden ml-auto flex items-center">
            <button
              aria-label="Buka menu"
              className="inline-flex items-center justify-center p-2 rounded-full text-[var(--nav-link-color)] hover:bg-[var(--nav-hover-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--nav-focus-ring)]"
              onClick={() => setMenuOpen(!menuOpen)}
              type="button"
            >
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            {/* Mobile menu drawer */}
            {menuOpen && (
              <div className="absolute top-14 right-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 z-50 animate-fade-in">
                <nav className="flex flex-col py-2">
                  {navigation.map((item) => (
                    <NavLink
                      key={item.to}
                      className={({ isActive }) =>
                        `block px-6 py-3 text-base font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:ring-offset-2 ${
                          isActive
                            ? 'bg-[var(--nav-active-bg)] text-[var(--nav-active-text)]'
                            : 'text-[var(--nav-link-color)] hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-hover-text)]'
                        }`
                      }
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  <button
                    aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
                    aria-pressed={isDark}
                    className="flex items-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-[var(--nav-link-color)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-focus-ring)] focus-visible:ring-offset-2 hover:bg-[var(--nav-hover-bg)] hover:text-[var(--nav-hover-text)]"
                    onClick={() => { onToggleTheme(); setMenuOpen(false); }}
                    type="button"
                  >
                    {isDark ? <SunIcon /> : <MoonIcon />}
                    <span>Theme</span>
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.25s ease;
        }
      `}</style>
    </header>
  )
}

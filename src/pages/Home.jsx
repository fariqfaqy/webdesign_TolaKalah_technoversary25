import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom';
import WasteSortingChart from '../components/WasteSortingChart.jsx'
import LimbahSection from '../components/LimbahSection.jsx';
import '../styles/colase.css';
import Reveal from '../components/Reveal.jsx'
import AnimatedCard3D from '../components/AnimatedCard3D.jsx'
import sampahImg from '../assets/sampah.jpg'
import rumahKacaImg from '../assets/rumahkaca.jpg'
import penyuImg from '../assets/penyu.jpg'
import batreaibekasImg from '../assets/sampah/batreaibekas.jpg'
import botolplastikImg from '../assets/sampah/botolplastik.jpg'
import daunkeringImg from '../assets/sampah/daunkering.jpg'
import kalengbekasImg from '../assets/sampah/kalengbekas.jpg'
import kertasImg from '../assets/sampah/kertas.jpg'
import kulitpisangImg from '../assets/sampah/kulitpisang.jpg'
import sisamakananImg from '../assets/sampah/sisamakanan.jpg'

export default function Home() {
  const { theme = 'light' } = useOutletContext() || {};
  const heroBackground = '/bg.jpg'

  const sampahImages = [
    { src: batreaibekasImg, alt: 'Batre Bekas' },
    { src: botolplastikImg, alt: 'Botol Plastik' },
    { src: daunkeringImg, alt: 'Daun Kering' },
    { src: kalengbekasImg, alt: 'Kaleng Bekas' },
    { src: kertasImg, alt: 'Kertas' },
    { src: kulitpisangImg, alt: 'Kulit Pisang' },
    { src: sisamakananImg, alt: 'Sisa Makanan' },
  ]

  const [renderTest, setRenderTest] = useState(false)

  useEffect(() => {
    setRenderTest(true)
  }, [])

  if (!renderTest) {
    return <div>Loading...</div>
  }

  return (
    <div className={theme === 'dark' ? 'text-white' : ''}>
      <section
        className="relative -mt-20 min-h-screen overflow-visible pt-20 text-white sm:-mt-24 sm:pt-24"
        style={{
          background: "linear-gradient(135deg, #1f3d2c 0%, #4caf50 100%)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
        >
          <svg width="100%" height="100%" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: "absolute", inset: 0 }}>
            <defs>
              <pattern id="leaf" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
                <path d="M60 10 Q80 60 60 110 Q40 60 60 10 Z" fill="#ffffff0a" />
              </pattern>
            </defs>
            <rect width="1440" height="800" fill="url(#leaf)" />
          </svg>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[rgba(18,52,33,0.82)] via-[rgba(26,74,44,0.68)] to-[rgba(33,94,55,0.48)]"
        />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-160px)] w-full max-w-6xl items-center justify-center">
          <div className="w-full flex items-center justify-center">
            <Reveal once={true} className="space-y-6 text-left" variant="fade-right">
              <span className="block w-full text-center text-sm font-semibold uppercase tracking-[0.5em] text-white/85 sm:text-base">
                Edukasi Limbah Rumah Tangga
              </span>
              <div className="flex items-center gap-6 justify-center w-full">
                <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-[0_22px_46px_rgba(30,76,52,0.70)]">
                  <img alt="HomEco" className="h-[5rem] w-auto" src="/logo.png" />
                </span>
                <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl text-center">HomEco</h1>
              </div>
              {/* Typing animation for tagline */}
              <p className="max-w-2xl text-lg text-white/90 sm:text-xl italic text-center mx-auto">
                <TypingText text="Eco Living Starts at Home" speed={100} />
              </p>
              <p className="max-w-2xl text-lg text-white/90 sm:text-xl text-center mx-auto">
                Informasi, Edukasi, dan Solusi untuk mengelola limbah rumah tangga secara bijak.
              </p>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  className="rounded-full bg-white px-9 py-3.5 text-base font-semibold text-[#1f3d2c] shadow-[0_20px_40px_rgba(18,88,52,0.50)] transition hover:bg-[#e0f1e8]"
                  href="/contact"
                >
                  Eksplor Program Kami
                </a>
                <a
                  className="rounded-full border border-white/90 px-9 py-3.5 text-base font-semibold text-white transition hover:bg-white/20"
                  href="/articles"
                >
                  Lihat Artikel Terbaru
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal once={true} variant="fade-up">
        {/* Background hijau gradasi siluet di bawah hero */}
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0"
          style={{
            background: "linear-gradient(120deg, #e6f7ee 0%, #b2e5c7 40%, #4caf50 100%)",
            opacity: 0.45,
            pointerEvents: 'none',
            top: 0,
            left: 0,
            position: 'absolute',
          }}
        />
        {/* Banyak SVG siluet blob hijau gradasi, sampai bawah dan tengah */}
        <svg className="absolute left-[30%] top-[1100px] w-[180px] h-[120px] z-0" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.25, pointerEvents: 'none' }}>
          <svg className="absolute right-[10%] top-[900px] w-[200px] h-[140px] z-0" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.21, pointerEvents: 'none' }}>
            <ellipse cx="100" cy="70" rx="90" ry="60" fill="url(#blobGradient14)" />
            <defs>
              <linearGradient id="blobGradient14" x1="20" y1="20" x2="180" y2="120" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e6f7ee" />
                <stop offset="0.5" stopColor="#4caf50" />
                <stop offset="1" stopColor="#b2e5c7" />
              </linearGradient>
            </defs>
          </svg>
          <svg className="absolute left-[15%] top-[1400px] w-[220px] h-[160px] z-0" viewBox="0 0 220 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.19, pointerEvents: 'none' }}>
            <ellipse cx="110" cy="80" rx="100" ry="70" fill="url(#blobGradient15)" />
            <defs>
              <linearGradient id="blobGradient15" x1="30" y1="30" x2="190" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#4caf50" />
                <stop offset="0.5" stopColor="#b2e5c7" />
                <stop offset="1" stopColor="#e6f7ee" />
              </linearGradient>
            </defs>
          </svg>
          <svg className="absolute right-[20%] top-[1700px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.17, pointerEvents: 'none' }}>
            <svg className="absolute left-[40%] top-[2000px] w-[220px] h-[140px] z-0" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.16, pointerEvents: 'none' }}>
              <ellipse cx="110" cy="70" rx="90" ry="60" fill="url(#blobGradient17)" />
              <defs>
                <linearGradient id="blobGradient17" x1="20" y1="20" x2="200" y2="120" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#e6f7ee" />
                  <stop offset="0.5" stopColor="#4caf50" />
                  <stop offset="1" stopColor="#b2e5c7" />
                </linearGradient>
              </defs>
            </svg>
            <svg className="absolute right-[10%] top-[2200px] w-[180px] h-[120px] z-0" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.15, pointerEvents: 'none' }}>
              <ellipse cx="90" cy="60" rx="80" ry="50" fill="url(#blobGradient18)" />
              <defs>
                <linearGradient id="blobGradient18" x1="10" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4caf50" />
                  <stop offset="0.5" stopColor="#b2e5c7" />
                  <stop offset="1" stopColor="#e6f7ee" />
                </linearGradient>
              </defs>
            </svg>
            <svg className="absolute left-[15%] top-[2400px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.13, pointerEvents: 'none' }}>
              <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient19)" />
              <defs>
                <linearGradient id="blobGradient19" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#b2e5c7" />
                  <stop offset="0.5" stopColor="#e6f7ee" />
                  <stop offset="1" stopColor="#4caf50" />
                </linearGradient>
              </defs>
            </svg>
            <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient16)" />
            <defs>
              <linearGradient id="blobGradient16" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#b2e5c7" />
                <stop offset="0.5" stopColor="#e6f7ee" />
                <stop offset="1" stopColor="#4caf50" />
              </linearGradient>
            </defs>
          </svg>
          <ellipse cx="90" cy="60" rx="80" ry="50" fill="url(#blobGradient11)" />
          <defs>
            <linearGradient id="blobGradient11" x1="10" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4caf50" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[30%] top-[1300px] w-[220px] h-[140px] z-0" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.22, pointerEvents: 'none' }}>
          <ellipse cx="110" cy="70" rx="90" ry="60" fill="url(#blobGradient12)" />
          <defs>
            <linearGradient id="blobGradient12" x1="20" y1="20" x2="200" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6f7ee" />
              <stop offset="0.5" stopColor="#4caf50" />
              <stop offset="1" stopColor="#b2e5c7" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[50%] top-[1500px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.18, pointerEvents: 'none' }}>
          <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient13)" />
          <defs>
            <linearGradient id="blobGradient13" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#e6f7ee" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[20%] top-[420px] w-[220px] h-[140px] z-0" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.23, pointerEvents: 'none' }}>
          <ellipse cx="110" cy="70" rx="90" ry="60" fill="url(#blobGradient8)" />
          <defs>
            <linearGradient id="blobGradient8" x1="20" y1="20" x2="200" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6f7ee" />
              <stop offset="0.5" stopColor="#4caf50" />
              <stop offset="1" stopColor="#b2e5c7" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[25%] top-[520px] w-[180px] h-[120px] z-0" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.21, pointerEvents: 'none' }}>
          <ellipse cx="90" cy="60" rx="80" ry="50" fill="url(#blobGradient9)" />
          <defs>
            <linearGradient id="blobGradient9" x1="10" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4caf50" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[35%] top-[800px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.19, pointerEvents: 'none' }}>
          <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient10)" />
          <defs>
            <linearGradient id="blobGradient10" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#e6f7ee" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[-120px] top-[180px] w-[480px] h-[320px] z-0" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.32, pointerEvents: 'none' }}>
          <path d="M120 60Q180 0 260 40Q340 80 400 120Q460 160 420 220Q380 280 300 300Q220 320 160 280Q100 240 80 180Q60 120 120 60Z" fill="url(#blobGradient)" />
          <defs>
            <linearGradient id="blobGradient" x1="80" y1="40" x2="420" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#4caf50" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[-100px] top-[320px] w-[340px] h-[220px] z-0" viewBox="0 0 340 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.28, pointerEvents: 'none' }}>
          <ellipse cx="170" cy="110" rx="140" ry="80" fill="url(#blobGradient2)" />
          <defs>
            <linearGradient id="blobGradient2" x1="30" y1="30" x2="310" y2="190" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6f7ee" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[40%] top-[600px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.22, pointerEvents: 'none' }}>
          <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient3)" />
          <defs>
            <linearGradient id="blobGradient3" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#e6f7ee" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[-60px] bottom-[120px] w-[180px] h-[120px] z-0" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.18, pointerEvents: 'none' }}>
          <ellipse cx="90" cy="60" rx="80" ry="50" fill="url(#blobGradient4)" />
          <defs>
            <linearGradient id="blobGradient4" x1="10" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4caf50" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[-80px] bottom-[40px] w-[220px] h-[140px] z-0" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.19, pointerEvents: 'none' }}>
          <ellipse cx="110" cy="70" rx="90" ry="60" fill="url(#blobGradient5)" />
          <defs>
            <linearGradient id="blobGradient5" x1="20" y1="20" x2="200" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6f7ee" />
              <stop offset="0.5" stopColor="#4caf50" />
              <stop offset="1" stopColor="#b2e5c7" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[10%] bottom-[-60px] w-[320px] h-[180px] z-0" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.15, pointerEvents: 'none' }}>
          <path d="M80 60Q140 0 220 40Q300 80 260 140Q220 200 140 180Q60 160 80 60Z" fill="url(#blobGradient6)" />
          <defs>
            <linearGradient id="blobGradient6" x1="60" y1="20" x2="280" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#e6f7ee" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[15%] bottom-[-80px] w-[260px] h-[160px] z-0" viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.13, pointerEvents: 'none' }}>
          <ellipse cx="130" cy="80" rx="110" ry="70" fill="url(#blobGradient7)" />
          <defs>
            <linearGradient id="blobGradient7" x1="30" y1="30" x2="230" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4caf50" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[-120px] top-[180px] w-[480px] h-[320px] z-0" viewBox="0 0 480 320" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.32, pointerEvents: 'none' }}>
          <path d="M120 60Q180 0 260 40Q340 80 400 120Q460 160 420 220Q380 280 300 300Q220 320 160 280Q100 240 80 180Q60 120 120 60Z" fill="url(#blobGradient)" />
          <defs>
            <linearGradient id="blobGradient" x1="80" y1="40" x2="420" y2="300" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#4caf50" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute right-[-100px] top-[320px] w-[340px] h-[220px] z-0" viewBox="0 0 340 220" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.28, pointerEvents: 'none' }}>
          <ellipse cx="170" cy="110" rx="140" ry="80" fill="url(#blobGradient2)" />
          <defs>
            <linearGradient id="blobGradient2" x1="30" y1="30" x2="310" y2="190" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e6f7ee" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[40%] top-[600px] w-[260px] h-[180px] z-0" viewBox="0 0 260 180" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.22, pointerEvents: 'none' }}>
          <path d="M60 40Q100 0 180 30Q260 60 220 120Q180 180 100 160Q20 140 60 40Z" fill="url(#blobGradient3)" />
          <defs>
            <linearGradient id="blobGradient3" x1="20" y1="20" x2="240" y2="160" gradientUnits="userSpaceOnUse">
              <stop stopColor="#b2e5c7" />
              <stop offset="0.5" stopColor="#e6f7ee" />
              <stop offset="1" stopColor="#4caf50" />
            </linearGradient>
          </defs>
        </svg>
        <svg className="absolute left-[-60px] bottom-[120px] w-[180px] h-[120px] z-0" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.18, pointerEvents: 'none' }}>
          <ellipse cx="90" cy="60" rx="80" ry="50" fill="url(#blobGradient4)" />
          <defs>
            <linearGradient id="blobGradient4" x1="10" y1="10" x2="170" y2="110" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4caf50" />
              <stop offset="0.5" stopColor="#b2e5c7" />
              <stop offset="1" stopColor="#e6f7ee" />
            </linearGradient>
          </defs>
        </svg>
        {/* Velocity scroll text di atas ISU */}
        <div className="flex flex-col gap-4 items-center justify-center w-full relative z-10">
          <VelocityScrollText
            texts={["Eco Living Starts at Home"]}
            velocity={20}
            className="text-foreground"
            glass
          />
        </div>

        {/* ISU LIMBAH RUMAH TANGGA */}
        <section className={`relative z-20 bg-transparent py-16 ${theme === 'dark' ? 'text-white' : 'text-[var(--text-primary)]'}`}>
          <div className="mx-auto w-full max-w-6xl px-6">
            <Reveal once={false} className="mb-8 text-center" variant="fade-up">
              <div style={{ background: 'linear-gradient(90deg, #e6f7ee 0%, #d9ebe1 100%)', borderRadius: '1rem', padding: '2rem 0' }}>
                <p style={{ color: '#2e7d32', fontWeight: 500, letterSpacing: '0.35em', fontSize: '1rem', marginBottom: '0.5rem' }}>HOMECO</p>
                <h2 style={{ color: '#1f3d2c', fontWeight: 700, fontSize: '2.5rem', textAlign: 'center', textShadow: '0 2px 12px #b2e5c7' }}>
                  Isu Limbah Rumah Tangga di Indonesia
                </h2>
              </div>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
                Limbah rumah tangga berdampak besar pada lingkungan, mulai dari pencemaran air, ancaman satwa, hingga emisi gas rumah kaca. Edukasi dan pengelolaan yang baik sangat diperlukan untuk perubahan positif.
              </p>
            </Reveal>
          </div>
        </section>

        {/* SAMPAH SUNGAI */}
        <Reveal once={false} variant="fade-up">
          <div className={`flex items-center justify-center pt-0 pb-7 gap-10 ${theme === 'dark' ? 'text-white' : ''}`}>
            <AnimatedCard3D className="max-w-xl w-full h-auto relative">
              {/* SVG blob kiri gambar */}
              <svg className="absolute left-[-40px] top-1/2 w-20 h-32 z-10" viewBox="0 0 80 128" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.19, pointerEvents: 'none', transform: 'translateY(-50%)' }}>
                <ellipse cx="40" cy="64" rx="36" ry="56" fill="url(#blobLimbahKiri)" />
                <defs>
                  <linearGradient id="blobLimbahKiri" x1="10" y1="10" x2="70" y2="118" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#e6f7ee" />
                    <stop offset="0.5" stopColor="#4caf50" />
                    <stop offset="1" stopColor="#b2e5c7" />
                  </linearGradient>
                </defs>
              </svg>
              {/* SVG blob kanan gambar */}
              <svg className="absolute right-[-40px] top-1/2 w-20 h-32 z-10" viewBox="0 0 80 128" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.19, pointerEvents: 'none', transform: 'translateY(-50%)' }}>
                <ellipse cx="40" cy="64" rx="36" ry="56" fill="url(#blobLimbahKanan)" />
                <defs>
                  <linearGradient id="blobLimbahKanan" x1="10" y1="10" x2="70" y2="118" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4caf50" />
                    <stop offset="0.5" stopColor="#b2e5c7" />
                    <stop offset="1" stopColor="#e6f7ee" />
                  </linearGradient>
                </defs>
              </svg>
              {/* Bubble kiri bawah tetap di belakang */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full z-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 40% 60%, #fff9a5 70%, #ffe066 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(111,209,255,0.18)',
                  filter: 'blur(1px)',
                }}
              />
              {/* Tambahan SVG blob hijau gradasi di sekitar gambar limbah */}
              <svg className="absolute -top-16 left-1/2 w-32 h-20 z-10" viewBox="0 0 128 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.22, pointerEvents: 'none' }}>
                <ellipse cx="64" cy="40" rx="60" ry="32" fill="url(#blobLimbah1)" />
                <defs>
                  <linearGradient id="blobLimbah1" x1="10" y1="10" x2="120" y2="70" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#e6f7ee" />
                    <stop offset="0.5" stopColor="#4caf50" />
                    <stop offset="1" stopColor="#b2e5c7" />
                  </linearGradient>
                </defs>
              </svg>
              <svg className="absolute top-1/2 -right-16 w-24 h-16 z-10" viewBox="0 0 96 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.18, pointerEvents: 'none' }}>
                <ellipse cx="48" cy="32" rx="44" ry="24" fill="url(#blobLimbah2)" />
                <defs>
                  <linearGradient id="blobLimbah2" x1="10" y1="10" x2="86" y2="54" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#4caf50" />
                    <stop offset="0.5" stopColor="#b2e5c7" />
                    <stop offset="1" stopColor="#e6f7ee" />
                  </linearGradient>
                </defs>
              </svg>
              <svg className="absolute bottom-0 left-1/3 w-28 h-16 z-10" viewBox="0 0 112 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.15, pointerEvents: 'none' }}>
                <ellipse cx="56" cy="32" rx="50" ry="20" fill="url(#blobLimbah3)" />
                <defs>
                  <linearGradient id="blobLimbah3" x1="10" y1="10" x2="102" y2="54" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#b2e5c7" />
                    <stop offset="0.5" stopColor="#e6f7ee" />
                    <stop offset="1" stopColor="#4caf50" />
                  </linearGradient>
                </defs>
              </svg>
              <img
                src={sampahImg}
                alt="Sampah"
                className="shadow-lg w-full h-auto relative z-10"
                style={{ position: 'relative', zIndex: 10 }}
              />
              {/* Bubble kanan atas di depan gambar */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full z-50 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 60% 40%, #7fffd4 70%, #baffc9 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(127,255,212,0.18)',
                  filter: 'blur(1px)',
                  zIndex: 50,
                }}
              />
            </AnimatedCard3D>
            <div className={`max-w-md text-lg ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              <p className={`text-xs uppercase tracking-[0.45em] mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-[#1f3d2c]'}`}>HomEco</p>
              <div className="my-2" />
              <b style={{ fontSize: '1.5rem', color: theme === 'dark' ? 'text-white' : undefined }}>Sampah menyebabkan pencemaran sungai</b>
              <div className="my-4" />
              <span style={{ color: theme === 'dark' ? '#fff' : undefined }}>
                Dalam dua dekade terakhir, volume sampah khususnya plastik dan limbah domestik yang mencemari sungai di seluruh Indonesia terus meningkat. Menurut KLHK (2023), lebih dari 59% sungai di Indonesia berstatus tercemar sedang hingga berat, dengan kontribusi signifikan dari sampah padat, limbah rumah tangga, dan sampah plastik sekali pakai.
              </span>
            </div>
          </div>
        </Reveal>

        {/* PENYU */}
        <Reveal once={false} variant="fade-up">
          <div className={`flex items-center justify-center py-0 gap-5 ${theme === 'dark' ? 'text-white' : ''}`}>
            <div className={`max-w-md text-lg ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              <p className={`text-xs uppercase tracking-[0.45em] mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-[#1f3d2c]'}`}>HomEco</p>
              <div className="my-2" />
              <b style={{ fontSize: '1.5rem', color: theme === 'dark' ? '#fff' : undefined }}>Dampak Sampah Plastik terhadap Kelangsungan Hidup Penyu Laut di Perairan Indonesia</b>
              <div className="my-4" />
              <span style={{ color: theme === 'dark' ? '#fff' : undefined }}>
                Sampah menyebabkan ancaman serius terhadap kelangsungan hidup penyu laut.
                Dalam dua dekade terakhir, paparan sampah khususnya plastik seperti kantong, sedotan, dan jaring terhadap populasi penyu laut di perairan Indonesia terus meningkat. Menurut KLHK (2023), lebih dari 50% penyu yang terdampar di pesisir utara Jawa ditemukan dengan plastik di saluran pencernaannya, dan sekitar 30% kematian penyu laut terkait langsung dengan konsumsi atau keterjeratan dalam sampah plastik.
              </span>
            </div>
            <AnimatedCard3D className="max-w-xl w-full h-auto relative">
              {/* Bubble kiri bawah tetap di belakang */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full z-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 40% 60%, #fff9a5 70%, #ffe066 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(255,249,165,0.18)',
                  filter: 'blur(1px)',
                }}
              />
              <img
                src={penyuImg}
                alt="Penyu"
                className="shadow-lg w-full h-auto relative z-10"
                style={{ position: 'relative', zIndex: 10 }}
              />
              {/* Bubble kanan atas di depan gambar */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full z-50 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 60% 40%, #7fffd4 70%, #baffc9 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(127,255,212,0.18)',
                  filter: 'blur(1px)',
                  zIndex: 50,
                }}
              />
            </AnimatedCard3D>
          </div>
        </Reveal>

        {/* RUMAH KACA */}
        <Reveal once={false} variant="fade-up">
          <div className={`flex items-center justify-center pt-7 pb-7 gap-10 ${theme === 'dark' ? 'text-white' : ''}`}>
            <AnimatedCard3D className="max-w-xl w-full h-auto relative">
              {/* Bubble kiri bawah tetap di belakang */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full z-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 40% 60%, #fff9a5 70%, #ffe066 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(111,209,255,0.18)',
                  filter: 'blur(1px)',
                }}
              />
              <img
                src={rumahKacaImg}
                alt="Rumah Kaca"
                className="shadow-lg w-full h-auto relative z-10"
                style={{ position: 'relative', zIndex: 10 }}
              />
              {/* Bubble kanan atas di depan gambar */}
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full z-50 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at 60% 40%, #7fffd4 70%, #baffc9 100%)',
                  opacity: 0.7,
                  boxShadow: '0 4px 32px 0 rgba(209,111,255,0.18)',
                  filter: 'blur(1px)',
                  zIndex: 50,
                }}
              />
            </AnimatedCard3D>
            <div className={`max-w-md text-lg ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
              <p className={`text-xs uppercase tracking-[0.45em] mb-2 ${theme === 'dark' ? 'text-white/80' : 'text-[#1f3d2c]'}`}>HomEco</p>
              <div className="my-2" />
              <b style={{ fontSize: '1.5rem', color: theme === 'dark' ? '#fff' : undefined }}>Kontribusi Sampah terhadap Emisi Gas Rumah Kaca di Indonesia</b>
              <div className="my-4" />
              <span style={{ color: theme === 'dark' ? '#fff' : undefined }}>
                Sampah berkontribusi signifikan terhadap penguatan efek rumah kaca.
                Dalam dua dekade terakhir, emisi gas rumah kaca khususnya metana (CH₄) dan karbon dioksida (CO₂) dari pengelolaan sampah yang tidak terkendali terus meningkat. Menurut KLHK (2023), sektor pengelolaan sampah menyumbang sekitar 7,2% dari total emisi nasional gas rumah kaca, dengan Tempat Pembuangan Akhir (TPA) open dumping sebagai sumber utama emisi metana akibat dekomposisi sampah organik dalam kondisi anaerob.
              </span>
            </div>
          </div>
        </Reveal>

        {/* Gambar Sampah dengan grid kolase custom */}
        <LimbahSection sampahImages={sampahImages} />
        <Reveal once={false} variant="fade-up">
          <div className="flex justify-start mt-2 mb-10 px-60">
            <a
              href="/articles"
              className="px-6 py-3 bg-green-700 text-white rounded-lg shadow-lg font-semibold hover:bg-green-800 transition flex items-center gap-2"
            >
              Yukk Kelola Limbahmu!!!
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </Reveal>

        {/* Tambahan konten card baru */}
        {/* Velocity scroll text above Data Nasional */}
        <Reveal once={false} variant="fade-up">
          <section className="relative z-10 bg-transparent py-16 text-[var(--text-primary)]">
            <div className="mx-auto w-full max-w-6xl px-6">
              <Reveal once={false} className="mb-8 text-center" variant="fade-up">
                <p className="text-xs uppercase tracking-[0.45em] text-[var(--nav-link-color]">Data Nasional</p>
                <h2 className="mt-2 text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Provinsi Terdepan Memilah Sampah Rumah Tangga
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--text-muted)]">
                  Visualisasi ini menyoroti delapan provinsi dengan persentase tertinggi rumah tangga yang selalu memilah sampah.
                  Gunakan insight ini untuk merancang strategi edukasi yang lebih tajam di daerah dengan kepatuhan rendah.
                </p>
              </Reveal>
              <Reveal once={false} variant="fade-up" delay={120}>
                <WasteSortingChart theme={theme} />
              </Reveal>
            </div>
          </section>
        </Reveal>
        <Reveal once={true} variant="fade-up">
          {/* Velocity scroll text bawah Data Nasional */}
          <div className="flex flex-col gap-4 items-center justify-center w-full">
            <VelocityScrollText
              texts={["Eco Living Starts at Home"]}
              velocity={20}
              className="text-foreground"
              reverse={true}
              glass
            />
          </div>
        </Reveal>
        {/* TypingText component */}
        <style>
          {`
  .animate-blink {
    animation: blink 1s steps(2, start) infinite;
  }
  @keyframes blink {
    to { visibility: hidden; }
  }
`}
        </style>
      </Reveal>
    </div>
  )
}

// Add cn utility if not imported
function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// TypingText component
function TypingText({ text, speed = 70, pause = 1200 }) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    let typing = true;
    const interval = setInterval(() => {
      if (typing) {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i === text.length) {
          typing = false;
          setTimeout(() => {
            typing = true;
            i = 0;
            setDisplayed('');
          }, pause);
        }
      }
    }, speed);
    // Only depend on text and speed for stable array length
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, speed]);
  return <span>{displayed}<span className="animate-blink">|</span></span>;
}

// VelocityScrollText component (support reverse direction, glassmorphism, hover speed, animated text color)
function VelocityScrollText({ texts = [], velocity = 20, className = '', reverse = false, glass = false }) {
  const text = (texts && texts[0]) ? texts[0] : 'Eco Living Starts at Home';
  const [isHover, setIsHover] = useState(false);
  const effectiveVelocity = isHover ? Math.max(velocity / 2, 5) : velocity;
  return (
    <div
      className={cn(
        "w-full flex items-center justify-center",
        glass && "backdrop-blur-md bg-white/10 rounded-xl shadow-lg border border-white/20",
        "transition-all duration-300"
      )}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      style={{ margin: "2px 0" }}
    >
      <div
        className="py-4 flex items-center justify-center w-full overflow-hidden"
        style={{ background: 'transparent' }}
      >
        <div
          className={cn(
            "inline-block",
            className
          )}
          style={{
            animation: `${reverse ? 'scrollTextReverse' : 'scrollText'} ${effectiveVelocity}s linear infinite`,
            fontSize: '2rem',
            fontWeight: 'bold',
            whiteSpace: 'nowrap',
            padding: '0.5rem 0',
            backgroundClip: 'none',
            transition: 'color 0.5s',
          }}
        >
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="animate-gradient-text"
              style={{
                background: 'linear-gradient(90deg, #4caf50, #1f3d2c, #4caf50)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
                animation: 'gradientMove 3s linear infinite',
              }}
            >
              {text}&nbsp;&nbsp;
            </span>
          ))}
        </div>
        <style>
          {`
            @keyframes scrollText {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes scrollTextReverse {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
            @keyframes gradientMove {
              0% { background-position: 0% 50%; }
              100% { background-position: 100% 50%; }
            }
          `}
        </style>
      </div>
    </div>
  );
}

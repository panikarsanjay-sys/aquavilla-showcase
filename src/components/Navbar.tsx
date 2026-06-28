'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ScrollProgressBar() {
  const [width, setWidth] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight > 0) {
        setWidth((window.scrollY / docHeight) * 100)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 h-[2px] bg-[#00b4a0] transition-all duration-75"
      style={{ width: `${width}%`, zIndex: 9999 }}
    />
  )
}

const bubbles = [
  { id: 1, left: '8%', size: '3px', duration: '6.2s', delay: '0.5s', opacity: 0.22 },
  { id: 2, left: '15%', size: '2px', duration: '7.8s', delay: '1.2s', opacity: 0.18 },
  { id: 3, left: '22%', size: '4px', duration: '5.5s', delay: '0.1s', opacity: 0.31 },
  { id: 4, left: '28%', size: '3px', duration: '8.0s', delay: '2.3s', opacity: 0.29 },
  { id: 5, left: '35%', size: '2px', duration: '9.5s', delay: '3.7s', opacity: 0.16 },
  { id: 6, left: '42%', size: '5px', duration: '6.7s', delay: '1.8s', opacity: 0.34 },
  { id: 7, left: '48%', size: '3px', duration: '7.2s', delay: '5.1s', opacity: 0.21 },
  { id: 8, left: '55%', size: '2px', duration: '8.9s', delay: '0.9s', opacity: 0.19 },
  { id: 9, left: '62%', size: '4px', duration: '5.8s', delay: '4.4s', opacity: 0.28 },
  { id: 10, left: '68%', size: '3px', duration: '6.5s', delay: '2.9s', opacity: 0.25 },
  { id: 11, left: '75%', size: '5px', duration: '7.4s', delay: '6.2s', opacity: 0.32 },
  { id: 12, left: '82%', size: '2px', duration: '9.8s', delay: '1.5s', opacity: 0.17 },
  { id: 13, left: '88%', size: '4px', duration: '5.1s', delay: '3.3s', opacity: 0.30 },
  { id: 14, left: '94%', size: '3px', duration: '8.4s', delay: '0.7s', opacity: 0.23 },
  { id: 15, left: '12%', size: '2px', duration: '7.0s', delay: '4.8s', opacity: 0.20 },
  { id: 16, left: '19%', size: '4px', duration: '6.0s', delay: '7.1s', opacity: 0.27 },
  { id: 17, left: '26%', size: '3px', duration: '8.2s', delay: '2.0s', opacity: 0.26 },
  { id: 18, left: '32%', size: '5px', duration: '5.3s', delay: '5.7s', opacity: 0.33 },
  { id: 19, left: '39%', size: '2px', duration: '9.0s', delay: '0.3s', opacity: 0.15 },
  { id: 20, left: '45%', size: '3px', duration: '7.6s', delay: '3.9s', opacity: 0.24 },
  { id: 21, left: '52%', size: '4px', duration: '6.9s', delay: '6.5s', opacity: 0.29 },
  { id: 22, left: '59%', size: '2px', duration: '8.6s', delay: '1.1s', opacity: 0.18 },
  { id: 23, left: '66%', size: '3px', duration: '7.1s', delay: '4.2s', opacity: 0.22 },
  { id: 24, left: '72%', size: '5px', duration: '5.7s', delay: '7.9s', opacity: 0.35 },
  { id: 25, left: '85%', size: '3px', duration: '6.3s', delay: '2.5s', opacity: 0.26 },
]

export function BubbleParticles() {
  return (
    <>
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="global-bubble fixed bottom-0 rounded-full bg-white pointer-events-none"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            zIndex: 1,
            '--b-opacity': b.opacity,
            '--b-duration': b.duration,
            '--b-delay': b.delay,
          } as React.CSSProperties}
        />
      ))}
      <style>{`
        @keyframes globalBubbleFloat {
          0% {
            transform: translateY(105vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: var(--b-opacity);
          }
          90% {
            opacity: var(--b-opacity);
          }
          100% {
            transform: translateY(-10vh) translateX(20px);
            opacity: 0;
          }
        }
        .global-bubble {
          animation: globalBubbleFloat var(--b-duration) linear infinite;
          animation-delay: var(--b-delay);
        }
      `}</style>
    </>
  )
}

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const [isScrolled, setIsScrolled] = useState(false)

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.3 }
    )

    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <nav
      ref={navRef}
      style={{
        backgroundColor: isScrolled ? 'rgba(0,0,0,0.9)' : 'rgba(0,0,0,0)',
        backdropFilter: isScrolled ? 'blur(12px)' : 'none',
        borderBottomColor: isScrolled ? 'rgba(255,255,255,0.05)' : 'transparent',
      }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b transition-all duration-500 opacity-0"
    >
      {/* Logo Left */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
        <Image
          src="/assets/logo.jpg"
          alt="AquaVilla Logo"
          width={40}
          height={40}
          className="rounded-full border border-white/10"
        />
        <span className="font-bebas text-2xl tracking-wider text-white">AQUAVILLA</span>
      </div>

      {/* Nav Links Center */}
      <div className="hidden md:flex items-center gap-8 font-space text-xs uppercase tracking-widest text-secondary">
        <a href="#stats" className="hover:text-white transition-colors cursor-pointer">
          Stats
        </a>
        <a href="#species" className="hover:text-white transition-colors cursor-pointer">
          Species
        </a>
        <a href="#reels" className="hover:text-white transition-colors cursor-pointer">
          Reels
        </a>
        <a href="#contact" className="hover:text-white transition-colors cursor-pointer">
          Contact
        </a>
      </div>

      {/* Green WhatsApp Button Right */}
      <a
        href="https://wa.me/919188302700"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-space text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span>WhatsApp</span>
      </a>
    </nav>
  )
}

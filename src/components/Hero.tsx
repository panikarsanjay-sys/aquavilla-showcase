'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const particles = [
  { id: 1, left: '8%', size: 4, duration: 6.2, delay: 0.5, opacity: 0.3 },
  { id: 2, left: '22%', size: 3, duration: 7.8, delay: 1.2, opacity: 0.2 },
  { id: 3, left: '33%', size: 5, duration: 5.5, delay: 0.1, opacity: 0.35 },
  { id: 4, left: '48%', size: 3, duration: 8.0, delay: 2.3, opacity: 0.4 },
  { id: 5, left: '61%', size: 4, duration: 6.7, delay: 1.8, opacity: 0.3 },
  { id: 6, left: '78%', size: 6, duration: 4.8, delay: 0.9, opacity: 0.25 },
  { id: 7, left: '14%', size: 3, duration: 7.2, delay: 3.1, opacity: 0.35 },
  { id: 8, left: '42%', size: 5, duration: 5.9, delay: 0.2, opacity: 0.25 },
  { id: 9, left: '72%', size: 3, duration: 6.5, delay: 1.5, opacity: 0.4 },
  { id: 10, left: '88%', size: 6, duration: 7.4, delay: 2.7, opacity: 0.2 },
  { id: 11, left: '4%', size: 4, duration: 6.0, delay: 0.8, opacity: 0.3 },
  { id: 12, left: '28%', size: 3, duration: 8.2, delay: 4.0, opacity: 0.25 },
  { id: 13, left: '52%', size: 5, duration: 5.1, delay: 1.1, opacity: 0.3 },
  { id: 14, left: '68%', size: 4, duration: 7.0, delay: 3.5, opacity: 0.35 },
  { id: 15, left: '82%', size: 3, duration: 6.8, delay: 0.3, opacity: 0.4 },
  { id: 16, left: '18%', size: 5, duration: 5.7, delay: 4.8, opacity: 0.2 },
  { id: 17, left: '38%', size: 3, duration: 7.1, delay: 3.9, opacity: 0.3 },
  { id: 18, left: '58%', size: 6, duration: 6.4, delay: 2.1, opacity: 0.25 },
  { id: 19, left: '86%', size: 4, duration: 5.3, delay: 1.4, opacity: 0.35 },
  { id: 20, left: '94%', size: 3, duration: 7.6, delay: 0.7, opacity: 0.4 },
]

export default function Hero() {
  const subtextRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLAnchorElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const arrowRef = useRef<HTMLButtonElement>(null)

  const scrollToCollection = () => {
    const el = document.getElementById('stats')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    // 1. Video cinematic initial zoom
    gsap.fromTo(videoRef.current,
      { scale: 1.08 },
      { scale: 1.0, duration: 3.0, ease: 'power3.out' }
    )

    // 2. Video cinematic scroll: blur slightly and scale up 1.0 -> 1.1 using scrub:1
    gsap.to(videoRef.current, {
      scale: 1.1,
      filter: 'blur(5px)',
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
      }
    })

    // 3. Heading letter-by-letter 3D entrance
    gsap.fromTo('.hero-char',
      { y: 120, opacity: 0, rotateX: -45 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.2,
        stagger: 0.04,
        delay: 0.5,
        ease: 'power4.out',
        transformOrigin: 'top center',
      }
    )

    // 4. Subtext fade-in/slide-up
    gsap.fromTo(subtextRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, delay: 1.2, ease: 'power3.out' }
    )

    // 5. WhatsApp CTA button slide-up
    gsap.fromTo(btnRef.current,
      { y: 30, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1.0, delay: 1.6, ease: 'power3.out' }
    )

    // 6. Scroll arrow fade-in + looping bounce
    gsap.fromTo(arrowRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.0,
        delay: 2.0,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(arrowRef.current, {
            y: 8,
            duration: 1.0,
            yoyo: true,
            repeat: -1,
            ease: 'sine.inOut',
          })
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  const title = "INDIA'S RAREST FISH"
  const words = title.split(' ')

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-center text-center px-4 bg-transparent">
      {/* Fullscreen Video BG */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>

      {/* 50% Dark Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Aquarium Bubbles Particle Effect */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="bubble-particle absolute bottom-0 rounded-full bg-white pointer-events-none"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            zIndex: 12,
            '--bubble-opacity': p.opacity,
            '--bubble-duration': `${p.duration}s`,
            '--bubble-delay': `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}

      {/* Keyframe Styling for Bubbles */}
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(105vh) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: var(--bubble-opacity);
          }
          90% {
            opacity: var(--bubble-opacity);
          }
          100% {
            transform: translateY(-10vh) translateX(15px);
            opacity: 0;
          }
        }
        .bubble-particle {
          animation: floatUp var(--bubble-duration) linear infinite;
          animation-delay: var(--bubble-delay);
        }
      `}</style>

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto flex flex-col items-center gap-6 mt-16">
        {/* Subtle teal radial glow behind header */}
        <div 
          className="absolute top-[20%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0" 
          style={{ 
            background: 'radial-gradient(circle, rgba(0,180,160,0.08) 0%, rgba(0,180,160,0) 70%)', 
            filter: 'blur(30px)' 
          }} 
        />

        {/* 3D letters flex wrapper */}
        <h1
          className="relative z-10 font-bebas text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none tracking-tight text-white select-none flex justify-center gap-[0.22em] overflow-hidden py-2 whitespace-nowrap"
          style={{ perspective: '1000px' }}
        >
          {words.map((word, wIndex) => (
            <span key={wIndex} className="inline-flex gap-[0.02em]">
              {word.split('').map((char, cIndex) => (
                <span key={cIndex} className="inline-block overflow-hidden relative">
                  <span
                    className="hero-char inline-block"
                    style={{
                      transform: 'translateY(120px) rotateX(-45deg)',
                      transformOrigin: 'top center',
                      opacity: 0,
                    }}
                  >
                    {char}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        
        <p
          ref={subtextRef}
          className="relative z-10 font-space text-secondary text-sm md:text-base lg:text-lg max-w-2xl tracking-wider leading-relaxed opacity-0"
          style={{ transform: 'translateY(40px)' }}
        >
          Experience Kolhapur&apos;s largest aquarium facility. Sourcing rare and exotic fish species globally with guaranteed pan-India safe delivery.
        </p>

        <a
          ref={btnRef}
          href="https://wa.me/919188302700"
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-space text-sm font-semibold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(37,211,102,0.2)] mt-4 opacity-0"
          style={{ transform: 'translateY(30px) scale(0.9)' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span>Chat on WhatsApp</span>
        </a>
      </div>

      {/* Scroll Arrow at Bottom */}
      <button
        ref={arrowRef}
        onClick={scrollToCollection}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer group opacity-0"
      >
        <span className="font-space text-[10px] text-secondary uppercase tracking-widest group-hover:text-white transition-colors duration-300">
          Scroll Down
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-secondary group-hover:text-white transition-colors duration-300"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </button>
    </section>
  )
}

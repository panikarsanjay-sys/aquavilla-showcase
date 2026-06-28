'use client'

import { useState, useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reelsData = [
  { id: 1, title: 'AquaVilla Showcase', src: '/assets/reels/AquaVilla (1).mp4', views: '3.2M' },
  { id: 2, title: 'Gangster Fish', src: '/assets/reels/Gangster.mp4', views: '2.1M' },
  { id: 3, title: 'Guess the Fish', src: '/assets/reels/Guess the fish.mp4', views: '1.8M' },
  { id: 4, title: 'Crayfish Habitats', src: '/assets/reels/crayfish.mp4', views: '1.4M' },
  { id: 5, title: 'Hates the Light', src: '/assets/reels/hatesthelight.mp4', views: '54K' },
  { id: 6, title: 'Fish Preferences', src: '/assets/reels/preference.mp4', views: '25.3K' },
]

export default function Reels() {
  const [activeReel, setActiveReel] = useState<string | null>(null)
  const modalVideoRef = useRef<HTMLVideoElement | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)

  const handleOpenModal = (src: string) => {
    setActiveReel(src)
  }

  const handleCloseModal = () => {
    setActiveReel(null)
  }

  useEffect(() => {
    // 1. Heading clipPath reveal
    gsap.fromTo('.reels-heading-wrap',
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
        }
      }
    )

    // 2. Cards slide up + horizontal drift (y:80, x:20) staggered 0.1s
    gsap.fromTo('.reel-card',
      { opacity: 0, y: 80, x: 20 },
      {
        opacity: 0.6, // settled to dim overlay initially
        y: 0,
        x: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reels-track',
          start: 'top 85%',
        }
      }
    )

    // 3. View count badge scales up after card with delay
    gsap.fromTo('.reel-badge',
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        delay: 0.4,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: '.reels-track',
          start: 'top 85%',
        }
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <section id="reels" ref={sectionRef} className="w-full pt-[60px] pb-0 mt-0 bg-transparent relative z-[1]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="mb-16 reels-heading-wrap" style={{ clipPath: 'inset(100% 0 0 0)' }}>
          <p className="font-space text-accent text-xs uppercase tracking-widest mb-3">
            02 / Viral Content
          </p>
          <h2 className="font-bebas text-5xl sm:text-6xl md:text-7xl text-white tracking-wider">
            TRENDING REELS
          </h2>
        </div>

        {/* 6 portrait video cards horizontal row - track group */}
        <div className="reels-track flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scrollbar-thin scrollbar-track-black scrollbar-thumb-white/10 scrollbar-thumb-rounded group/track">
          {reelsData.map((reel) => (
            <div
              key={reel.id}
              onClick={() => handleOpenModal(reel.src)}
              className="reel-card flex-shrink-0 w-[260px] sm:w-[300px] aspect-[9/18] bg-[#080808] border border-white/5 hover:border-accent rounded-2xl overflow-hidden cursor-pointer snap-start relative opacity-0 transition-all duration-500 hover:!scale-[1.05] group-hover/track:scale-[0.97] hover:!opacity-100 group-hover/track:opacity-40"
              style={{ transform: 'translateY(80px) translateX(20px)' }}
            >
              {/* View Count Badge top left - scales in separately */}
              <div className="reel-badge absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-1.5 opacity-0 scale-0">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
                <span className="font-space text-[10px] text-white font-medium tracking-wide">
                  {reel.views}
                </span>
              </div>

              {/* Silent Looping Preview Video */}
              <video
                src={reel.src}
                muted
                loop
                playsInline
                autoPlay
                className="w-full h-full object-cover transition-transform duration-500"
              />

              {/* Gradient Overlay for Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent flex flex-col justify-end p-6 z-10">
                <span className="font-space text-[10px] text-accent uppercase tracking-wider mb-1">
                  Click to Play
                </span>
                <h3 className="font-bebas text-xl text-white tracking-wide">
                  {reel.title}
                </h3>
              </div>

              {/* Play Button Icon on Hover */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 hover:opacity-100 transition-opacity duration-300 z-15">
                <div className="w-12 h-12 rounded-full border border-accent bg-black/60 flex items-center justify-center text-accent">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal with Sound */}
      {activeReel && (
        <div
          onClick={handleCloseModal}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] aspect-[9/16] bg-black border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
          >
            {/* Modal Video */}
            <video
              ref={modalVideoRef}
              src={activeReel}
              autoPlay
              controls
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Close Button */}
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:text-accent hover:border-accent transition-all duration-300 cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

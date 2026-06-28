'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    title: 'Browse & Choose',
    body: 'Explore our collection of rare and exotic species. Each fish is quarantined and health-certified before listing.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
        <path d="M11 8v6M8 11h6"/>
      </svg>
    ),
  },
  {
    num: '02',
    title: 'WhatsApp Inquiry',
    body: 'Chat directly with our aquarists. Get real-time pricing, availability, and expert guidance on tank setup.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Safe Delivery',
    body: 'Your fish is oxygen-packed using professional live fish transit bags and shipped pan-India with guaranteed live arrival.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 3v5h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
]

export default function HowToOrder() {
  const sectionRef   = useRef<HTMLElement>(null)
  const titleWrap    = useRef<HTMLDivElement>(null)
  const titleInner   = useRef<HTMLDivElement>(null)
  const stepRefs     = useRef<(HTMLDivElement | null)[]>([])
  const lineRefs     = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    /*
    const ctx = gsap.context(() => {
      // Title line-mask reveal
      gsap.fromTo(titleInner.current,
        { y: '105%' },
        { y: '0%', duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: titleWrap.current, start: 'top 88%' } }
      )

      // Steps stagger up
      gsap.fromTo(stepRefs.current.filter(Boolean),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.18, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' } }
      )

      // Connector lines draw
      gsap.fromTo(lineRefs.current.filter(Boolean),
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, stagger: 0.2, ease: 'power3.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
    */
  }, [])

  return (
    <section id="how-to-order" ref={sectionRef} style={{
      width: '100%', backgroundColor: 'var(--bg)',
      paddingTop: '110px', paddingBottom: '110px',
      paddingLeft: '48px', paddingRight: '48px',
      position: 'relative', overflow: 'hidden',
      borderTop: '1px solid var(--border)',
    }}>
      {/* Ghost text */}
      <span className="ghost-text" aria-hidden="true">ORDER</span>

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Section label */}
        <p className="section-num" style={{ marginBottom: '12px' }}>
          <span>02</span>How to Order
        </p>

        {/* Heading */}
        <div ref={titleWrap} style={{ overflow: 'hidden', marginBottom: '80px' }}>
          <div ref={titleInner} style={{ transform: 'translateY(0%)' }}>
            <h2 style={{
              fontFamily: 'var(--font-bebas-neue)', color: '#fff',
              fontSize: 'clamp(2.8rem, 7vw, 6rem)',
              lineHeight: 1, letterSpacing: '0.04em',
            }}>
              THREE SIMPLE STEPS
            </h2>
          </div>
        </div>

        {/* Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0', position: 'relative' }}
          className="steps-grid"
        >
          {steps.map((step, i) => (
            <div key={i} style={{ display: 'flex', position: 'relative' }}>
              {/* Step card */}
              <div
                ref={el => { stepRefs.current[i] = el }}
                style={{
                  flex: 1,
                  padding: '40px 40px 40px 0',
                  paddingRight: i < steps.length - 1 ? '48px' : '0',
                }}
              >
                {/* Icon in electric blue ring */}
                <div style={{
                  width: '60px', height: '60px',
                  border: '1px solid rgba(0, 112, 243, 0.35)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent)',
                  marginBottom: '28px',
                  background: 'rgba(0, 112, 243, 0.06)',
                }}>
                  {step.icon}
                </div>

                {/* Step number */}
                <span style={{
                  fontFamily: 'var(--font-bebas-neue)',
                  fontSize: '0.9rem',
                  color: 'var(--accent)',
                  letterSpacing: '0.2em',
                  display: 'block', marginBottom: '10px',
                }}>
                  {step.num}
                </span>

                {/* Title */}
                <h3 style={{
                  fontFamily: 'var(--font-bebas-neue)', color: '#fff',
                  fontSize: '1.8rem', letterSpacing: '0.06em',
                  marginBottom: '14px',
                }}>
                  {step.title}
                </h3>

                {/* Body */}
                <p style={{
                  fontFamily: 'var(--font-space-grotesk)',
                  color: 'rgba(255,255,255,0.38)',
                  fontSize: '0.82rem', lineHeight: '1.75',
                  letterSpacing: '0.02em',
                }}>
                  {step.body}
                </p>
              </div>

              {/* Connector line between steps */}
              {i < steps.length - 1 && (
                <div style={{
                  position: 'absolute', right: 0, top: '72px',
                  width: '1px', height: '48px',
                  backgroundColor: 'rgba(0, 112, 243, 0.25)',
                  transformOrigin: 'top center',
                }}
                  ref={el => { lineRefs.current[i] = el }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: '64px', display: 'flex', alignItems: 'center', gap: '24px' }}>
          <a
            href="https://wa.me/919188302700"
            target="_blank" rel="noopener noreferrer"
            className="btn-pill"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              backgroundColor: '#25D366', color: '#fff',
              fontFamily: 'var(--font-space-grotesk)',
              fontSize: '0.72rem', fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              padding: '15px 32px', textDecoration: 'none',
              transition: 'background-color 0.25s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#128C7E' }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#25D366' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Start Your Order
          </a>
          <p style={{
            fontFamily: 'var(--font-space-grotesk)', color: 'rgba(255,255,255,0.22)',
            fontSize: '0.7rem', letterSpacing: '0.1em',
          }}>
            Typically responds within 2 hours
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

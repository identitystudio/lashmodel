'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const VIDEO_URL = 'https://res.cloudinary.com/dcc6oqxge/video/upload/hero-section-1_qucx36.mp4'
const FADE_DURATION = 0.5

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Maps', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Story', href: '#about' },
  { label: 'Shop', href: '#book' },
]

const maps = [
  {
    name: 'Bare Map',
    desc: 'The "I just want to look awake" daily map. Natural, effortless, and perfectly repeatable. Your everyday eye, already done.',
    wear: 'Fresh daily',
    price: 'From $18',
  },
  {
    name: 'Soft Cat Map',
    desc: 'Lifted, clean, pretty. The safe bestseller that goes with everything and everyone. This is the map that converts.',
    wear: 'Fresh daily',
    price: 'From $20',
  },
  {
    name: 'Icon Map',
    desc: 'Your stacked glam map. The fantasy, the ad winner, the full look — for the days you want to be seen.',
    wear: 'Fresh daily',
    price: 'From $22',
  },
  {
    name: 'Bottom Lash Map',
    desc: 'The finishing touch. Add depth to any map, top to bottom. Complete the look the way it was meant to be seen.',
    wear: 'Add-on',
    price: 'From $12',
  },
]

const galleryItems = [
  { label: 'The Bare Map',     img: '/gallery/The Bare Map.jpg' },
  { label: 'The Soft Cat Map', img: '/gallery/soft-cat-eye-lash.jpg' },
  { label: 'The Icon Map',     img: '/gallery/The Icon Map.jpg' },
  { label: 'The Society Edit', img: '/gallery/The Society Edit.jpg' },
  { label: 'The Weekend Edit', img: '/gallery/The Weekend Edit.jpg' },
  { label: 'The Debutante Map',img: '/gallery/The Debutante Map.jpg' },
]

// ── Scroll animation wrapper ────────────────────────────────────
function AnimateOnScroll({
  children,
  delay = 0,
  className = '',
  direction = 'up',
  style: extraStyle,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  direction?: 'up' | 'left' | 'right'
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const translate = {
    up: 'translateY(32px)',
    left: 'translateX(-32px)',
    right: 'translateX(32px)',
  }[direction]

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...extraStyle,
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ── Main component ──────────────────────────────────────────────
export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let fadingOut = false

    const fadeIn = () => {
      video.style.transition = `opacity ${FADE_DURATION}s ease`
      video.style.opacity = '1'
    }
    const fadeOut = () => {
      video.style.transition = `opacity ${FADE_DURATION}s ease`
      video.style.opacity = '0'
    }

    const handleTimeUpdate = () => {
      if (!video.duration) return
      const t = video.currentTime
      const d = video.duration
      if (t >= d - FADE_DURATION && !fadingOut) { fadingOut = true; fadeOut() }
      if (t < FADE_DURATION && fadingOut)        { fadingOut = false; fadeIn() }
    }

    const handleCanPlay = () => { video.play().catch(() => {}); fadeIn() }

    video.style.opacity = '0'
    video.style.transition = 'none'

    if (video.readyState >= 3) { handleCanPlay() }
    else { video.addEventListener('canplay', handleCanPlay, { once: true }) }

    video.addEventListener('timeupdate', handleTimeUpdate)
    return () => {
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('timeupdate', handleTimeUpdate)
    }
  }, [])

  return (
    <div className="w-full bg-white">

      {/* ── Nav ────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 bg-black border-b border-white/10">
        <div className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
          <a
            href="#home"
            className="text-3xl tracking-tight select-none"
            style={{ fontFamily: 'var(--font-instrument-serif)', color: '#FFFFFF' }}
          >
            SEYEN<sup>®</sup>
          </a>
          <ul className="hidden md:flex items-center gap-8 m-0 p-0 list-none">
            {navItems.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-sm transition-colors hover:text-white"
                  style={{
                    color: label === 'Home' ? '#FFFFFF' : 'rgba(255,255,255,0.55)',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#book"
            className="rounded-full px-6 py-2.5 text-sm text-black transition-transform hover:scale-[1.03]"
            style={{ backgroundColor: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
          >
            Find Your Map
          </a>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────── */}
      <section id="home" className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center">
        <video
          ref={videoRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 0 }}
          src={VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/60 pointer-events-none" />
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32">
          <h1
            className="text-5xl sm:text-7xl md:text-8xl max-w-5xl font-normal animate-fade-rise"
            style={{ fontFamily: 'var(--font-instrument-serif)', lineHeight: 0.95, letterSpacing: '-2.46px', color: '#FFFFFF' }}
          >
            Finished eyes.{' '}
            <em style={{ color: 'rgba(255,255,255,0.55)' }}>Zero guesswork.</em>
          </h1>
          <p
            className="text-base sm:text-lg max-w-xl mt-8 leading-relaxed animate-fade-rise-delay"
            style={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'var(--font-inter)' }}
          >
            Daily underlash maps, already laid out for your eyes. Open. Press. Done.
            Take off the day. Fresh map tomorrow.
          </p>
          <a
            href="#book"
            className="rounded-full px-14 py-5 text-base mt-12 text-black transition-transform hover:scale-[1.03] animate-fade-rise-delay-2 inline-block"
            style={{ backgroundColor: '#FFFFFF', fontFamily: 'var(--font-inter)' }}
          >
            Find Your Map
          </a>
        </div>
      </section>

      {/* ── Maps ───────────────────────────────────────────────── */}
      <section id="services" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">

          <AnimateOnScroll className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              The collection
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-normal"
              style={{ fontFamily: 'var(--font-instrument-serif)', color: '#000000', lineHeight: 1.05, letterSpacing: '-1.5px' }}
            >
              Maps for every{' '}
              <em style={{ color: '#6F6F6F' }}>version of you.</em>
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10">
            {maps.map((m, i) => (
              <AnimateOnScroll key={m.name} delay={i * 80} className="bg-white p-10 flex flex-col gap-4">
                <h3 className="text-2xl font-normal" style={{ fontFamily: 'var(--font-instrument-serif)', color: '#000000' }}>
                  {m.name}
                </h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
                  {m.desc}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-black/10 text-sm" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
                  <span>{m.wear}</span>
                  <span className="text-black font-medium">{m.price}</span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

          <AnimateOnScroll delay={200} className="text-center mt-16">
            <a
              href="#book"
              className="inline-block rounded-full px-10 py-4 text-sm text-white transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: '#000000', fontFamily: 'var(--font-inter)' }}
            >
              Start Your Kit
            </a>
          </AnimateOnScroll>

        </div>
      </section>

      {/* ── The Pack ───────────────────────────────────────────── */}
      <section className="py-32 px-6 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto">

          <AnimateOnScroll className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              Inside every pack
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-normal"
              style={{ fontFamily: 'var(--font-instrument-serif)', color: '#000000', lineHeight: 1.05, letterSpacing: '-1.5px' }}
            >
              Open. Press.{' '}
              <em style={{ color: '#6F6F6F' }}>Go.</em>
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                src: '/brochure/front.jpg',
                alt: 'SEYEN Daily Lash Maps — packet front',
                label: 'The Packet',
                desc: 'Single-use. Pre-mapped. Clean. Everything you need for one fresh wear — no tray, no tools, no guessing.',
              },
              {
                src: '/brochure/back.jpg',
                alt: 'SEYEN Soft Cat Map — the look',
                label: 'The Look',
                desc: 'Every pack shows you exactly how the finished eye looks — before you even open it. Natural. Medium. Glam. Pick yours.',
              },
              {
                src: '/brochure/inside.jpg',
                alt: 'SEYEN lash map — left eye and right eye clusters',
                label: 'The Map',
                desc: 'Left eye. Right eye. Inner corner. Stack. Outer corner. Every cluster is already labeled — zero figuring out which lash goes where.',
              },
            ].map((item, i) => (
              <AnimateOnScroll key={item.label} delay={i * 120} className="flex flex-col gap-5">
                <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: '3/4' }}>
                  <Image src={item.src} alt={item.alt} fill className="object-contain p-6" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.15em] mb-2" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
                    {item.label}
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
                    {item.desc}
                  </p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

        </div>
      </section>

      {/* ── Gallery ────────────────────────────────────────────── */}
      <section id="gallery" className="py-32 px-6 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto">

          <AnimateOnScroll className="text-center mb-20">
            <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              The edits
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-normal"
              style={{ fontFamily: 'var(--font-instrument-serif)', color: '#000000', lineHeight: 1.05, letterSpacing: '-1.5px' }}
            >
              The looks.{' '}
              <em style={{ color: '#6F6F6F' }}>Already laid out.</em>
            </h2>
          </AnimateOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {galleryItems.map((item, i) => (
              <AnimateOnScroll
                key={item.label}
                delay={i * 60}
                className="aspect-square relative overflow-hidden group cursor-pointer bg-black"
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-end p-5">
                  <span
                    className="text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-10"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {item.label}
                  </span>
                </div>
              </AnimateOnScroll>
            ))}
          </div>

        </div>
      </section>

      {/* ── Story ──────────────────────────────────────────────── */}
      <section id="about" className="py-32 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          <AnimateOnScroll direction="left" className="aspect-[3/4] relative w-full overflow-hidden">
            <Image
              src="/brochure/front.jpg"
              alt="SEYEN Daily Lash Maps packet"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={150} direction="right" className="flex flex-col gap-8">
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              The story
            </p>
            <h2
              className="text-4xl sm:text-5xl font-normal"
              style={{ fontFamily: 'var(--font-instrument-serif)', color: '#000000', lineHeight: 1.05, letterSpacing: '-1.5px' }}
            >
              Born from an{' '}
              <em style={{ color: '#6F6F6F' }}>eye doctor's daughter.</em>
            </h2>
            <p className="text-base leading-relaxed" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              I grew up around eye care, so the idea of sleeping in old lash glue never felt like
              beauty to me. Most lash brands make you pick from a tray. SEYEN maps lashes to your
              eyes, then helps you build your signature lash wardrobe.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              Some lashes are made to stay on for days. SEYEN is made for the fresh daily lash girl.
              Put them on. Live your day. Take off the day. Fresh map tomorrow.
            </p>
            <blockquote
              className="text-sm leading-relaxed border-l-2 border-black/20 pl-5"
              style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)', fontStyle: 'italic' }}
            >
              "As an eye doctor, I always encourage patients to remove eye makeup properly and avoid
              sleeping with product buildup around the eyes."
              <br />
              <span className="not-italic font-medium text-black/60">— Dr. [Name], Ophthalmologist</span>
            </blockquote>
            <a
              href="#book"
              className="inline-block self-start rounded-full px-10 py-4 text-sm text-white transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: '#000000', fontFamily: 'var(--font-inter)' }}
            >
              Find Your Map
            </a>
          </AnimateOnScroll>

        </div>
      </section>

      {/* ── Shop ───────────────────────────────────────────────── */}
      <section id="book" className="py-32 px-6 bg-black">
        <div className="max-w-2xl mx-auto text-center flex flex-col items-center gap-10">

          <AnimateOnScroll className="flex flex-col items-center gap-6 w-full">
            <p className="text-xs uppercase tracking-[0.2em]" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              Start your kit
            </p>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl font-normal"
              style={{ fontFamily: 'var(--font-instrument-serif)', color: '#ffffff', lineHeight: 1.05, letterSpacing: '-1.5px' }}
            >
              Your 7-Day{' '}
              <em style={{ color: '#6F6F6F' }}>LashMap Kit.</em>
            </h2>
            <p className="text-base leading-relaxed max-w-md" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
              Pre-sticky underlash clusters, already mapped to your eye shape.
              Open → press → done. One fresh pair per day. Wash them off every night.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll delay={200} className="w-full">
            <form className="w-full flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-full px-6 py-4 text-sm bg-white/10 text-white placeholder-white/40 border border-white/20 outline-none focus:border-white/60 transition-colors"
                style={{ fontFamily: 'var(--font-inter)' }}
              />
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-full px-6 py-4 text-sm bg-white/10 text-white placeholder-white/40 border border-white/20 outline-none focus:border-white/60 transition-colors"
                style={{ fontFamily: 'var(--font-inter)' }}
              />
              <select
                className="w-full rounded-full px-6 py-4 text-sm bg-white/10 text-white/70 border border-white/20 outline-none focus:border-white/60 transition-colors appearance-none"
                style={{ fontFamily: 'var(--font-inter)' }}
                defaultValue=""
              >
                <option value="" disabled>Choose your map</option>
                <option value="bare" className="text-black bg-white">7-Day Bare Map Kit</option>
                <option value="softcat" className="text-black bg-white">7-Day Soft Cat Map Kit</option>
                <option value="icon" className="text-black bg-white">7-Day Icon Map Kit</option>
                <option value="full" className="text-black bg-white">Full Collection (all three)</option>
              </select>
              <button
                type="submit"
                className="w-full rounded-full px-6 py-4 text-sm font-medium bg-white text-black transition-transform hover:scale-[1.02] mt-2"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Start My Kit
              </button>
            </form>
          </AnimateOnScroll>

        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="py-10 px-8 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <span className="text-xl tracking-tight" style={{ fontFamily: 'var(--font-instrument-serif)', color: '#ffffff' }}>
            SEYEN<sup>®</sup>
          </span>
          <p className="text-xs" style={{ color: '#6F6F6F', fontFamily: 'var(--font-inter)' }}>
            © {new Date().getFullYear()} SEYEN Daily Maps. All rights reserved.
          </p>
        </div>
      </footer>

    </div>
  )
}

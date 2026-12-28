'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { LogoImage } from '@/components/ui/LogoImage'

const MADE_IN_JURA_URL = 'https://www.madeinjura.pro/entreprises/oliwood/'

const DEFAULT_TITLE    = 'Le bois, travaillé à votre image.'
const DEFAULT_SUBTITLE = 'Installé à Moirans-en-Montagne, dans le Jura, je conçois et fabrique vos structures bois sur mesure, du devis à la pose.'

function splitTitleWords(text: string) {
  let offset = 0
  return text.split(' ').map(word => {
    const chars = Array.from(word).map((char, i) => ({ char, index: offset + i }))
    offset += chars.length + 1
    return { word, chars }
  })
}

interface HeroSectionProps {
  noel?: boolean
  title?: string | null
  subtitle?: string | null
}

export function HeroSection({ noel = false, title, subtitle }: HeroSectionProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const displayTitle = title || DEFAULT_TITLE
  const titleWords = splitTitleWords(displayTitle)

  useEffect(() => {
    const t = setTimeout(() => contentRef.current?.classList.add('hero-ready'), 120)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="hero-section">

      {/* ── Photo de fond ── */}
      <Image
        src={noel ? '/images/hero-noel.jpg' : '/images/hero.jpg'}
        alt="Structures bois Oli'Wood à Moirans-en-Montagne, Jura"
        fill
        priority
        style={{ objectFit: 'cover' }}
      />

      {/* ── Dégradé sombre côté gauche uniquement ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(90deg, rgba(74,28,1,.9) 0%, rgba(74,28,1,.66) 32%, rgba(74,28,1,.2) 62%, transparent 85%)',
      }} />

      {/* ── Logo Oli'Wood : tombe du haut et se pose à droite du texte ── */}
      <div className="hero-logo" aria-hidden>
        <div className="hero-logo-roll">
          <LogoImage width={380} height={380} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} />
        </div>
      </div>

      {/* ── Badge Made in Jura, en haut à droite ── */}
      <a
        href={MADE_IN_JURA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="hero-jura"
        title="Oli'Wood, adhérent Made in Jura n°160630"
      >
        <Image
          src="/images/made-in-jura.png"
          alt="Made in Jura — adhérent n°160630"
          width={520}
          height={758}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </a>

      {/* ── Contenu, aligné à gauche ── */}
      <div
        ref={contentRef}
        className="hero-content-wrap"
        style={{
          position: 'relative', zIndex: 10, height: '100%',
          display: 'flex', flexDirection: 'column', justifyContent: 'center',
          maxWidth: 620, padding: '0 24px',
          marginLeft: 'clamp(16px, 6vw, 90px)',
        }}
      >
        <span className="hero-eyebrow" style={{
          fontFamily: "'Khand', sans-serif",
          color: 'var(--jaune)',
          fontSize: 'clamp(.8rem, 1.6vw, .95rem)',
          letterSpacing: '.35em',
          textTransform: 'uppercase',
          fontWeight: 600,
          marginBottom: '18px',
        }}>
          Artisan menuisier · Structures bois
        </span>

        <h1
          className="hero-title"
          aria-label={displayTitle}
          style={{
            fontFamily: "'Oleo Script', cursive",
            fontSize: 'clamp(38px, 6vw, 68px)',
            color: 'var(--creme)',
            lineHeight: 1.1,
            marginBottom: '20px',
            perspective: '700px',
          }}
        >
          {titleWords.map(({ chars }, wordIdx) => (
            <span key={wordIdx} aria-hidden="true">
              <span className="hero-word">
                {chars.map(({ char, index }) => (
                  <span
                    key={index}
                    className="hero-char"
                    style={{ animationDelay: `${0.15 + index * 0.032}s` }}
                  >
                    {char}
                  </span>
                ))}
              </span>
              {wordIdx < titleWords.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>

        <p style={{
          fontFamily: "'Khand', sans-serif",
          color: 'var(--creme)',
          fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
          fontWeight: 300,
          lineHeight: 1.5,
          opacity: .9,
          marginBottom: '34px',
        }}>
          {subtitle || DEFAULT_SUBTITLE}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
          <Link href="/realisations" className="btn-ghost-ow" style={{ marginLeft: 0 }}>Mes réalisations</Link>
          <Link href="/devis" className="btn-primary-ow">Devis gratuit →</Link>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          height: 100vh;
          height: 100svh;
          min-height: 600px;
          overflow: hidden;
        }
        .hero-logo {
          position: absolute;
          top: 46vh;
          left: 78%;
          z-index: 12;
          pointer-events: none;
          width: clamp(220px, 23vw, 360px);
          transform: translateX(-50%);
          filter: drop-shadow(0 12px 26px rgba(0, 0, 0, .5));
          animation: logoBounce 1.7s cubic-bezier(.4, 0, .6, 1) .2s both;
        }
        .hero-logo-roll {
          animation: logoRoll 1.7s cubic-bezier(.25, .6, .3, 1) .2s both;
        }
        .hero-jura {
          position: absolute;
          top: clamp(84px, 11vh, 118px);
          right: clamp(16px, 4vw, 54px);
          z-index: 12;
          display: block;
          width: clamp(78px, 9vw, 118px);
          padding: 10px 10px 8px;
          border-radius: 14px;
          background: var(--creme);
          border: 2px solid var(--jaune);
          box-shadow: 0 8px 20px rgba(0, 0, 0, .4);
          animation: juraWiggle 2.6s ease-in-out 2s infinite;
          transition: transform .25s;
        }
        .hero-jura:hover {
          transform: scale(1.08) rotate(0deg);
          animation-play-state: paused;
        }
        @keyframes logoBounce {
          0%   { opacity: 0; transform: translateX(-50%) translateY(-120vh); }
          8%   { opacity: 1; }
          38%  { transform: translateX(-50%) translateY(0); animation-timing-function: ease-out; }
          56%  { transform: translateX(-50%) translateY(-90px); animation-timing-function: ease-in; }
          72%  { transform: translateX(-50%) translateY(0); animation-timing-function: ease-out; }
          85%  { transform: translateX(-50%) translateY(-30px); animation-timing-function: ease-in; }
          96%  { transform: translateX(-50%) translateY(0); }
          100% { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes logoRoll {
          0%   { transform: rotate(-720deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes juraWiggle {
          0%, 58%, 100%       { transform: rotate(0deg) scale(1); }
          63%                 { transform: rotate(-9deg) scale(1.09); }
          68%                 { transform: rotate(8deg) scale(1.09); }
          73%                 { transform: rotate(-7deg) scale(1.07); }
          78%                 { transform: rotate(6deg) scale(1.05); }
          85%                 { transform: rotate(-3deg) scale(1.03); }
        }
        /* Sur mobile, le logo se pose à droite vers le bas des boutons, bien au-dessus du bord. */
        @media (max-width: 767px) {
          .hero-logo {
            top: auto;
            bottom: clamp(84px, 13vh, 136px);
            left: 80%;
            width: 115px;
          }
          .hero-content-wrap {
            padding-top: 84px !important;
            padding-bottom: 72px !important;
          }
          .hero-eyebrow {
            padding-right: 88px;
            letter-spacing: .2em !important;
          }
          .hero-title {
            font-size: clamp(30px, 8.5vw, 44px) !important;
            padding-right: clamp(0px, calc(100vw - 300px), 88px);
          }
        }
        .hero-word {
          display: inline-block;
          white-space: nowrap;
        }
        .hero-char {
          display: inline-block;
          transform-origin: 50% 60%;
          opacity: 0;
          animation: charFlipIn .55s cubic-bezier(.22, 1, .36, 1) forwards;
        }
        @keyframes charFlipIn {
          0%   { opacity: 0; transform: rotateY(-95deg) rotateX(18deg) translateY(12px); }
          65%  { opacity: 1; transform: rotateY(12deg) rotateX(-4deg) translateY(-2px); }
          100% { opacity: 1; transform: rotateY(0deg) rotateX(0deg) translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-logo, .hero-logo-roll, .hero-jura, .hero-char { animation: none; }
          .hero-char { opacity: 1; transform: none; }
        }
        .hero-content-wrap {
          opacity: 0;
          transform: translateY(18px);
        }
        .hero-content-wrap.hero-ready {
          animation: heroAppear 1.1s ease-out .15s forwards;
        }
        @keyframes heroAppear {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}

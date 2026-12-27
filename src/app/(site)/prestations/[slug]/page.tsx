import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getContactInfos } from '@/lib/contact'
import { PRESTATIONS } from '@/lib/prestations'
import { findRealisations } from '@/lib/realisations'

interface PageProps {
  params: { slug: string }
}

export const dynamicParams = false

export function generateStaticParams() {
  return PRESTATIONS.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const prestation = PRESTATIONS.find(p => p.slug === params.slug)
  if (!prestation) return {}
  return { title: prestation.titre, description: prestation.metaDescription }
}

export default async function PrestationPage({ params }: PageProps) {
  const prestation = PRESTATIONS.find(p => p.slug === params.slug)
  if (!prestation) notFound()

  const [realisations, { telephone }] = await Promise.all([
    findRealisations({ category: prestation.category, published: true, limit: 6 }).catch(() => null),
    getContactInfos(),
  ])
  const photos = realisations
    ? realisations.map(r => ({ src: r.thumbUrl || r.imageUrl, alt: r.title }))
    : prestation.photos
  const galerieHref = realisations?.length ? `/realisations?categorie=${prestation.category}` : null

  return (
    <div style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px' }}>
      <div className="wrap" style={{ maxWidth: 1068 }}>
        <span className="eyebrow" style={{ color: 'var(--jaune)' }}>Mes prestations</span>
        <h1 style={{
          fontFamily: "'Oleo Script', cursive",
          fontSize: 'clamp(32px, 5.5vw, 58px)',
          color: 'var(--jaune)', lineHeight: 1.15, marginBottom: '20px',
        }}>
          {prestation.titre}
        </h1>
        <p style={{
          fontFamily: "'Khand', sans-serif",
          fontSize: '20px', fontWeight: 300, lineHeight: 1.6,
          color: 'var(--creme)', maxWidth: 760, marginBottom: '28px',
        }}>
          {prestation.intro}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '48px' }}>
          <Link href="/devis" className="btn-primary-ow">Demander un devis gratuit</Link>
          <a href={`tel:${telephone.replace(/[^+\d]/g, '')}`} className="btn-ghost-ow" style={{ marginLeft: 0 }}>
            Appeler Olivier
          </a>
        </div>

        {photos.length > 0 && (
          <div className="featured-grid" style={{ marginBottom: '48px' }}>
            {photos.map(({ src, alt }) => {
              const image = (
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              )
              return galerieHref
                ? <Link key={src} href={galerieHref} className="card-photo">{image}</Link>
                : <div key={src} className="card-photo">{image}</div>
            })}
          </div>
        )}

        <div className="paper-card" style={{
          fontFamily: "'Khand', sans-serif", fontSize: '19px', lineHeight: 1.6, color: '#53341a',
          display: 'flex', flexDirection: 'column', gap: '22px',
        }}>
          {prestation.points.map(({ titre, texte }) => (
            <div key={titre}>
              <h2 style={{ fontFamily: "'Oleo Script', cursive", fontSize: '25px', color: '#3d2410' }}>{titre}</h2>
              <p>{texte}</p>
            </div>
          ))}
          <div>
            <h2 style={{ fontFamily: "'Oleo Script', cursive", fontSize: '25px', color: '#3d2410' }}>Fabriqué dans mon atelier du Jura</h2>
            <p>
              Je travaille à Moirans-en-Montagne et je vous accompagne du devis à la pose. Pour en savoir plus,
              lisez <Link href="/a-propos" style={{ textDecoration: 'underline' }}>mon histoire</Link> ou
              découvrez <Link href="/a-propos?volet=bois" style={{ textDecoration: 'underline' }}>le bois que je choisis</Link>.
            </p>
          </div>
        </div>

        {galerieHref && (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link href={galerieHref} className="btn-primary-ow">
              Voir toutes les photos
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

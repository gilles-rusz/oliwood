import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import type { Devis } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import { sendDevisEmail } from '@/lib/email'
import { sendDevisPush } from '@/lib/push'
import { verifyRecaptcha } from '@/lib/recaptcha'
import { rateLimit } from '@/lib/rateLimit'

export const maxDuration = 60

const DB_TIMEOUT_MS = 8_000

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Délai de ${ms} ms dépassé`)), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

const schema = z.object({
  // Honeypot
  website: z.string().max(0),

  typeProjet:     z.enum(['CHARPENTE','TERRASSE','PERGOLA','CARPORT','CABANE','RENOVATION','AUTRE']),
  budget:         z.enum(['MOINS_5K','ENTRE_5K_15K','ENTRE_15K_30K','ENTRE_30K_50K','PLUS_50K','A_DEFINIR']).optional(),
  description:    z.string().max(2000).optional(),
  longueur:       z.number().positive().max(200).optional(),
  largeur:        z.number().positive().max(200).optional(),
  hauteur:        z.number().positive().max(200).optional(),
  typeTerrain:    z.string().max(200).optional(),
  implantation:   z.enum(['ADOSSE','AUTOPORTE']).optional(),
  plotsBeton:     z.enum(['OUI','NON']).optional(),
  toiture:        z.string().max(1000).optional(),
  finitionBois:   z.string().max(1000).optional(),
  prenom:         z.string().min(2).max(50),
  nom:            z.string().min(2).max(50),
  email:          z.string().email(),
  telephone:      z.string().optional(),
  adresse:        z.string().max(200).optional(),
  ville:          z.string().optional(),
  recaptchaToken: z.string(),
})

export async function POST(req: NextRequest) {
  // ── Rate limiting ────────────────────────────────────────
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown'
  const limited = await rateLimit(ip, 'contact', 5, 900_000) // 5 requêtes / 15 min
  if (limited) {
    return NextResponse.json({ error: 'Trop de requêtes, réessayez plus tard.' }, { status: 429 })
  }

  // ── Parse body ───────────────────────────────────────────
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Données invalides' }, { status: 400 })
  }

  const data = parsed.data

  // ── Honeypot ─────────────────────────────────────────────
  if (data.website) {
    // Faux succès pour ne pas révéler la détection au bot
    return NextResponse.json({ ok: true })
  }

  // ── reCAPTCHA v3 ─────────────────────────────────────────
  const recaptchaScore = await verifyRecaptcha(data.recaptchaToken)
  if (recaptchaScore < 0.5) {
    return NextResponse.json({ error: 'Vérification échouée. Réessayez.' }, { status: 403 })
  }

  const demande = {
    prenom:       data.prenom,
    nom:          data.nom,
    email:        data.email,
    telephone:    data.telephone || null,
    typeProjet:   data.typeProjet,
    description:  data.description || null,
    budget:       data.budget ?? null,
    longueur:     data.longueur ?? null,
    largeur:      data.largeur ?? null,
    hauteur:      data.hauteur ?? null,
    typeTerrain:  data.typeTerrain || null,
    implantation: data.implantation ?? null,
    plotsBeton:   data.plotsBeton ? data.plotsBeton === 'OUI' : null,
    toiture:      data.toiture || null,
    finitionBois: data.finitionBois || null,
    adresse:      data.adresse || null,
    ville:        data.ville || null,
  }

  // ── Sauvegarde en base ───────────────────────────────────
  let devis: Devis | null = null
  try {
    devis = await withTimeout(prisma.devis.create({
      data: {
        ...demande,
        ipAddress: ip,
        userAgent: req.headers.get('user-agent') ?? null,
        honeypot:  data.website || null,
      },
    }), DB_TIMEOUT_MS)
  } catch (e) {
    console.error('[Contact API] Demande non enregistrée en base:', e)
  }

  // ── Email de notification ────────────────────────────────
  // La demande est reçue dès que la base ou l'email a fonctionné :
  // le visiteur ne voit une erreur que si les deux échouent.
  try {
    await sendDevisEmail(devis ?? demande)
  } catch (e) {
    console.error('[Contact API] Email non envoyé:', e)
    if (!devis) {
      return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
    }
  }

  // ── Notification push (admin installé sur téléphone) ─────
  // Les abonnements sont en base : inutile d'essayer si elle est injoignable.
  if (devis) {
    try {
      await sendDevisPush(devis)
    } catch (e) {
      console.error('[Contact API] Notification push non envoyée:', e)
    }
  }

  return NextResponse.json({ ok: true })
}

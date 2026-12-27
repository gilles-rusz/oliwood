import nodemailer from 'nodemailer'
import type { Devis } from '@prisma/client'

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   Number(process.env.SMTP_PORT ?? 587),
  secure: false,
  connectionTimeout: 8_000,
  greetingTimeout:   8_000,
  socketTimeout:     10_000,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

const IMPLANTATION_LABELS: Record<string, string> = {
  ADOSSE:    'Adossé à une structure existante',
  AUTOPORTE: 'Autoporté',
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function row(label: string, value: string) {
  return `<tr><td style="padding:6px 0; color:#666;">${label}</td>
            <td style="padding:6px 0;">${value}</td></tr>`
}

export type DevisEmail = Pick<
  Devis,
  | 'prenom' | 'nom' | 'email' | 'telephone' | 'adresse' | 'ville'
  | 'typeProjet' | 'description' | 'budget'
  | 'longueur' | 'largeur' | 'hauteur'
  | 'typeTerrain' | 'implantation' | 'plotsBeton' | 'toiture' | 'finitionBois'
> & {
  /** Absent quand la demande n'a pas pu être enregistrée en base. */
  id?: string
}

function dimensions(devis: DevisEmail) {
  const parts = [
    devis.longueur ? `L ${devis.longueur} m` : null,
    devis.largeur ? `l ${devis.largeur} m` : null,
    devis.hauteur ? `H ${devis.hauteur} m` : null,
  ].filter(Boolean)
  return parts.length ? parts.join(' × ') : null
}

export async function sendDevisEmail(demande: DevisEmail) {
  // Les champs viennent d'un formulaire public : ils sont échappés avant d'entrer dans le HTML.
  const devis = Object.fromEntries(
    Object.entries(demande).map(([key, value]) => [key, typeof value === 'string' ? escapeHtml(value) : value]),
  ) as DevisEmail
  const dims = dimensions(devis)

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #c8823c; border-bottom: 1px solid #eee; padding-bottom: 12px;">
        Nouvelle demande de devis OliWood
      </h2>
      ${devis.id ? '' : `<p style="background:#fff4e5; padding:12px; border-left:3px solid #d9480f;">
        <strong>Gardez cet e-mail :</strong> la base de données ne répondait pas, cette demande n'apparaîtra sans doute pas dans l'admin.
      </p>`}
      <table style="width:100%; border-collapse: collapse;">
        <tr><td style="padding:6px 0; color:#666; width:140px;">Prénom / Nom</td>
            <td style="padding:6px 0;"><strong>${devis.prenom} ${devis.nom}</strong></td></tr>
        <tr><td style="padding:6px 0; color:#666;">Email</td>
            <td style="padding:6px 0;"><a href="mailto:${devis.email}">${devis.email}</a></td></tr>
        ${devis.telephone ? `<tr><td style="padding:6px 0; color:#666;">Téléphone</td>
            <td style="padding:6px 0;">${devis.telephone}</td></tr>` : ''}
        ${devis.adresse ? row('Adresse', devis.adresse) : ''}
        ${devis.ville ? row('Ville', devis.ville) : ''}
        <tr><td style="padding:6px 0; color:#666;">Type de projet</td>
            <td style="padding:6px 0;"><strong>${devis.typeProjet}</strong></td></tr>
        ${dims ? row('Dimensions', dims) : ''}
        ${devis.typeTerrain ? row('Terrain actuel', devis.typeTerrain) : ''}
        ${devis.implantation ? row('Implantation', IMPLANTATION_LABELS[devis.implantation]) : ''}
        ${devis.plotsBeton === null ? '' : row('Plots béton', devis.plotsBeton ? 'Oui' : 'Non')}
        ${devis.toiture ? row('Toiture souhaitée', devis.toiture.replace(/\n/g, '<br>')) : ''}
        ${devis.finitionBois ? row('Finition / bois', devis.finitionBois.replace(/\n/g, '<br>')) : ''}
        ${devis.budget ? row('Budget', devis.budget) : ''}
        ${devis.description ? `<tr><td colspan="2" style="padding:12px 0;">
            <p style="color:#666; margin:0 0 6px;">Description :</p>
            <p style="background:#f9f9f9; padding:12px; border-left:3px solid #c8823c; margin:0;">
              ${devis.description.replace(/\n/g, '<br>')}
            </p></td></tr>` : ''}
      </table>
      <p style="color:#999; font-size:12px; margin-top:24px; border-top:1px solid #eee; padding-top:12px;">
        Envoyé le ${new Date().toLocaleString('fr-FR', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Europe/Paris' })}${devis.id ? `, ID : ${devis.id}` : ''}
      </p>
    </div>
  `

  await transporter.sendMail({
    from:    process.env.EMAIL_FROM,
    to:      process.env.EMAIL_TO,
    subject: `[OliWood] Nouveau devis — ${demande.prenom} ${demande.nom} (${demande.typeProjet})`,
    html,
    replyTo: demande.email,
  })
}

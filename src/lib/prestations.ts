import type { Category } from '@prisma/client'

export interface Prestation {
  slug: string
  category: Category
  titre: string
  metaDescription: string
  intro: string
  points: { titre: string; texte: string }[]
  /** Photos livrées avec le site, affichées si la galerie est vide ou injoignable. */
  photos: { src: string; alt: string }[]
}

export const PRESTATIONS: Prestation[] = [
  {
    slug: 'carport',
    category: 'CARPORT',
    titre: 'Carport bois sur mesure dans le Jura',
    metaDescription: 'Carports et abris en bois sur mesure dans le Jura, adossés ou autoportés, fabriqués à Moirans-en-Montagne. Photos de chantiers et devis gratuit.',
    intro: 'Je conçois et fabrique des carports en bois pour protéger vos véhicules, votre matériel ou votre bois de chauffage. Chaque structure est dessinée pour votre terrain et votre maison.',
    points: [
      { titre: 'Adossé ou autoporté', texte: 'Le carport s\'appuie contre votre maison ou tient seul sur ses poteaux, selon la place disponible.' },
      { titre: 'La couverture de votre choix', texte: 'Tuiles, bac acier ou polycarbonate, dans la couleur qui va avec votre toiture.' },
      { titre: 'Ouvert ou fermé', texte: 'Il peut rester ouvert, recevoir un claustra brise-vue ou être fermé par un bardage.' },
    ],
    photos: [
      { src: '/images/realisations/carport/carport-01.jpg', alt: 'Carport adossé avec couverture bac acier' },
      { src: '/images/realisations/carport/carport-02.jpg', alt: 'Carport double avec claustra brise-vue' },
      { src: '/images/realisations/carport/carport-03.jpg', alt: 'Carport fermé avec bardage à claire-voie' },
      { src: '/images/realisations/carport/carport-04.jpg', alt: 'Carport anthracite avec couverture translucide' },
      { src: '/images/realisations/carport/carport-05.jpg', alt: 'Carport bois à toit plat' },
      { src: '/images/realisations/carport/carport-06.jpg', alt: 'Grand carport avec bardage douglas' },
    ],
  },
  {
    slug: 'pergola',
    category: 'PERGOLA',
    titre: 'Pergola bois sur mesure dans le Jura',
    metaDescription: 'Pergolas et abris de terrasse en bois sur mesure dans le Jura, fabriqués à Moirans-en-Montagne. Photos de chantiers et devis gratuit.',
    intro: 'Je conçois et fabrique des pergolas en bois pour abriter votre terrasse, votre cuisine d\'été ou votre salon de jardin. Les dimensions et la couverture s\'adaptent à votre projet.',
    points: [
      { titre: 'Adossée ou autoportée', texte: 'La pergola prolonge la façade de votre maison ou s\'installe seule dans le jardin.' },
      { titre: 'La couverture de votre choix', texte: 'Tuiles, bac acier, polycarbonate ou couverture vitrée, selon la lumière que vous souhaitez garder.' },
      { titre: 'Claustra et éclairage', texte: 'Un claustra brise-vue ou des spots intégrés peuvent être prévus dès la conception.' },
    ],
    photos: [
      { src: '/images/realisations/pergola/pergola-01.jpg', alt: 'Pergola adossée en bois' },
      { src: '/images/realisations/pergola/pergola-02.jpg', alt: 'Pergola avec couverture polycarbonate' },
      { src: '/images/realisations/pergola/pergola-03.jpg', alt: 'Abri de terrasse adossé' },
      { src: '/images/realisations/pergola/pergola-04.jpg', alt: 'Pergola avec claustra brise-vue' },
      { src: '/images/realisations/pergola/pergola-05.jpg', alt: 'Pergola et brise-vue à lames bois' },
      { src: '/images/realisations/pergola/pergola-06.jpg', alt: 'Abri de terrasse sur mesure' },
    ],
  },
  {
    slug: 'terrasse',
    category: 'TERRASSE',
    titre: 'Terrasse bois sur mesure dans le Jura',
    metaDescription: 'Terrasses sur mesure dans le Jura, en bois massif, composite ou exotique, de plain-pied ou surélevées. Photos de chantiers et devis gratuit.',
    intro: 'Je réalise des terrasses en bois massif, composite ou exotique pour agrandir votre espace de vie. Chaque terrasse est étudiée pour votre terrain et votre maison.',
    points: [
      { titre: 'De plain-pied ou surélevée', texte: 'La terrasse suit le niveau de votre maison, avec un garde-corps si la hauteur le demande.' },
      { titre: 'Le bois adapté à votre projet', texte: 'Douglas, bois exotique ou composite, avec la finition que vous préférez.' },
      { titre: 'Pensée avec le reste', texte: 'Elle peut être associée à une pergola, un auvent ou un claustra brise-vue.' },
    ],
    photos: [
      { src: '/images/realisations/terrasse/terrasse-01.jpg', alt: 'Terrasse surélevée avec garde-corps inox' },
      { src: '/images/realisations/terrasse/terrasse-02.jpg', alt: 'Grande terrasse sur ossature bois' },
      { src: '/images/realisations/terrasse/terrasse-03.jpg', alt: 'Terrasse en douglas et gabions' },
      { src: '/images/realisations/terrasse/terrasse-04.jpg', alt: 'Terrasse en bois exotique sous auvent' },
      { src: '/images/realisations/terrasse/terrasse-05.jpg', alt: 'Terrasse bois devant baie vitrée' },
      { src: '/images/realisations/terrasse/terrasse-06.jpg', alt: 'Terrasse d\'angle avec trappe de visite' },
    ],
  },
]

import type { Metadata } from 'next'
import { Cormorant_Garamond, Outfit } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
})

const outfit = Outfit({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-outfit',
})

export const metadata: Metadata = {
  title: 'Plombier 24h/24 Paris & Île-de-France | Dépannage Urgent',
  description: '✓ Plombier professionnel disponible 24h/24 et 7j/7 en Île-de-France. Intervention rapide, devis gratuit, artisan certifié RGE. Appelez maintenant !',
  keywords: 'plombier, plomberie, dépannage urgent, Paris, Île-de-France, fuite eau, débouchage, installation sanitaire',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className={outfit.className}>{children}</body>
    </html>
  )
}

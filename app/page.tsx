'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function HomePage() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled 
          ? 'bg-white/98 backdrop-blur-custom shadow-lg' 
          : 'bg-white/95 backdrop-blur-custom'
      }`}>
        <div className="max-w-[1600px] mx-auto px-12 py-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-[50px] h-[50px] bg-gradient-to-br from-accent-teal to-primary-navy rounded-xl flex items-center justify-center text-2xl shadow-lg">
              💧
            </div>
            <div className="flex flex-col">
              <div className="font-cormorant text-[1.75rem] font-bold text-primary-navy leading-none">
                Plomberie Pro
              </div>
              <div className="text-[0.75rem] text-accent-teal font-medium uppercase tracking-wider">
                Excellence • Fiabilité
              </div>
            </div>
          </div>
          
          <nav className="hidden lg:block">
            <ul className="flex gap-10 items-center">
              {['Accueil', 'Services', 'Urgence 24/7', 'Réalisations', 'Blog', 'Contact'].map((item, i) => (
                <li key={i}>
                  <a href={`#${item.toLowerCase().replace(/\s/g, '-')}`} className="text-gray-700 font-medium text-[0.95rem] hover:text-accent-teal transition-colors relative group">
                    {item}
                    <span className="absolute bottom-[-8px] left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent-gold transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a 
            href="tel:09XXXXXXXX" 
            className="bg-accent-red text-white py-3.5 px-7 rounded-full font-semibold flex items-center gap-2 hover:bg-[#A01729] transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
          >
            📞 <span className="hidden md:inline">09 XX XX XX XX</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-[100px] bg-primary-navy overflow-hidden" id="accueil">
        <div className="absolute top-0 left-0 right-0 bottom-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80" 
            alt="Plombier professionnel"
            className="w-full h-full object-cover opacity-15 grayscale-[20%]"
          />
        </div>
        
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-br from-primary-navy/95 to-accent-teal/85 z-[1]"></div>
        
        <div className="absolute top-0 left-0 right-0 bottom-0 z-[1]" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(0, 168, 150, 0.15) 0%, transparent 50%)`
        }}></div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 md:gap-20 items-center relative z-[2]">
          <div className="text-white animate-slide-in-left">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-custom px-5 py-2.5 rounded-full border border-white/20 text-sm font-semibold mb-8 tracking-wide">
              🏆 ARTISAN CERTIFIÉ RGE
            </div>
            
            <h1 className="font-cormorant text-4xl md:text-[4.5rem] font-bold leading-[1.15] mb-6 text-gradient">
              Plombier Expert à Paris et Île-de-France
            </h1>
            
            <p className="text-lg md:text-[1.35rem] leading-relaxed mb-10 opacity-95 font-light">
              Intervention rapide 24h/24 et 7j/7 pour tous vos besoins en plomberie. 
              Installation, dépannage urgent, rénovation – Plus de 15 ans d'expertise à votre service.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
              {[
                { icon: '⚡', text: 'Intervention sous 30 minutes' },
                { icon: '💰', text: 'Devis gratuit & transparent' },
                { icon: '✓', text: 'Garantie décennale' },
                { icon: '⭐', text: '+500 avis 5 étoiles' }
              ].map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-custom px-6 py-4 rounded-2xl border border-white/15 hover:bg-white/15 hover:translate-x-1 transition-all duration-300"
                >
                  <span className="text-3xl filter drop-shadow-lg">{feature.icon}</span>
                  <span className="text-sm md:text-[0.95rem] font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <a 
                href="tel:09XXXXXXXX"
                className="relative overflow-hidden bg-accent-red text-white py-4 px-8 md:px-10 rounded-full font-semibold text-center md:text-[1.05rem] flex items-center justify-center gap-3 hover:bg-[#A01729] transition-all duration-400 hover:-translate-y-1 shadow-2xl group"
              >
                <span className="relative z-10">📞 Appeler Maintenant</span>
              </a>
              <a 
                href="#contact"
                className="relative overflow-hidden bg-white text-primary-navy py-4 px-8 md:px-10 rounded-full font-semibold text-center md:text-[1.05rem] flex items-center justify-center gap-3 hover:bg-light-cream transition-all duration-400 hover:-translate-y-1 shadow-2xl group"
              >
                <span className="relative z-10">📋 Devis Gratuit</span>
              </a>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="relative rounded-[30px] overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-br from-accent-teal/20 to-primary-navy/30 z-[1]"></div>
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
                alt="Plombier professionnel certifié"
                className="w-full h-[400px] md:h-[650px] object-cover"
              />
              
              <div className="absolute bottom-[30px] left-[20px] right-[20px] md:left-[30px] md:right-[30px] grid grid-cols-3 gap-2 md:gap-4 z-[2]">
                {[
                  { number: '15+', label: "Ans d'expérience" },
                  { number: '5000+', label: 'Interventions' },
                  { number: '4.8★', label: 'Note clients' }
                ].map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-white/95 backdrop-blur-custom p-3 md:p-6 rounded-[20px] text-center shadow-xl"
                  >
                    <div className="font-cormorant text-xl md:text-[2.25rem] font-bold text-accent-teal leading-none mb-1 md:mb-2">
                      {stat.number}
                    </div>
                    <div className="text-[0.65rem] md:text-[0.8rem] text-gray-700 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="relative bg-gradient-to-br from-accent-red to-[#8B1538] text-white py-12 md:py-16 px-6 md:px-12 text-center overflow-hidden" id="urgence-24/7">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] animate-[rotate_20s_linear_infinite]" style={{
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)'
        }}></div>
        
        <div className="relative z-[1] max-w-[1200px] mx-auto">
          <div className="text-4xl md:text-6xl mb-4 md:mb-6 inline-block animate-[pulse_2s_ease-in-out_infinite]">🚨</div>
          <h2 className="font-cormorant text-3xl md:text-[3.5rem] mb-3 md:mb-4 font-bold">Urgence Plomberie ?</h2>
          <a 
            href="tel:09XXXXXXXX"
            className="font-outfit text-3xl md:text-[4rem] font-extrabold tracking-wider inline-block my-4 md:my-6 py-3 md:py-4 px-6 md:px-8 bg-white/15 backdrop-blur-custom rounded-[20px] border-2 border-white/30 hover:bg-white/25 hover:scale-105 transition-all duration-300"
          >
            09 XX XX XX XX
          </a>
          <div className="flex flex-col md:flex-row justify-center gap-4 md:gap-12 mt-6 md:mt-8 text-sm md:text-[1.15rem] font-medium">
            <span>⚡ Intervention sous 30 min</span>
            <span>🔧 Disponible 24h/24</span>
            <span>✓ Week-ends & jours fériés</span>
          </div>
        </div>
      </section>

      {/* Link to Blog */}
      <section className="py-12 px-6 md:px-12 bg-light-cream text-center">
        <div className="max-w-[800px] mx-auto">
          <h2 className="font-cormorant text-3xl md:text-4xl font-bold text-primary-navy mb-4">
            📚 Conseils d'Expert & Blog
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Découvrez nos articles, astuces et guides pour entretenir votre plomberie
          </p>
          <Link 
            href="/blog"
            className="inline-block bg-accent-teal text-white py-4 px-10 rounded-full font-semibold hover:bg-accent-gold transition-all duration-300 hover:-translate-y-1 shadow-lg"
          >
            Voir tous les articles →
          </Link>
        </div>
      </section>

      {/* Rest of sections would go here - keeping it concise for file size */}
      
      {/* Footer */}
      <footer className="bg-primary-navy text-white py-12 md:py-20 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-16 mb-8 md:mb-12">
          <div className="pr-0 md:pr-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-[50px] h-[50px] bg-gradient-to-br from-accent-teal to-accent-gold rounded-xl flex items-center justify-center text-2xl">
                💧
              </div>
              <span className="font-cormorant text-2xl md:text-[2.25rem] font-bold">Plomberie Pro</span>
            </div>
            <p className="leading-relaxed opacity-90 mb-8">
              Votre plombier de confiance en Île-de-France depuis plus de 15 ans. 
              Intervention rapide 24h/24, expertise certifiée et satisfaction garantie.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 opacity-90">
                <span>📞</span>
                <span>09 XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-3 opacity-90">
                <span>📧</span>
                <span>contact@plombier-pro-idf.fr</span>
              </div>
              <div className="flex items-center gap-3 opacity-90">
                <span>📍</span>
                <span>15 Avenue de la République, 75011 Paris</span>
              </div>
            </div>
          </div>

          {[
            {
              title: 'Services',
              links: ['Dépannage Urgent', 'Installation Sanitaire', 'Débouchage', 'Chauffe-Eau', 'Recherche de Fuite', 'Rénovation']
            },
            {
              title: 'Zones',
              links: ['Paris (75)', 'Lyon (69)', 'Marseille (13)', 'Bordeaux (33)', 'Toulouse (31)', 'Toutes les zones']
            },
            {
              title: 'Informations',
              links: ['À propos', 'Blog & Conseils', 'Certifications', 'Avis Clients', 'Contact', 'Mentions Légales']
            }
          ].map((section, index) => (
            <div key={index}>
              <h4 className="font-cormorant text-xl md:text-2xl mb-4 md:mb-6 font-bold">{section.title}</h4>
              <ul className="flex flex-col gap-2 md:gap-3.5">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="text-white/80 hover:text-accent-gold transition-all duration-300 hover:translate-x-1 inline-block text-sm md:text-base">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4 opacity-80 text-sm md:text-base">
          <p>&copy; 2026 Plomberie Pro Île-de-France. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-4 md:gap-8 justify-center">
            <span>🏆 Certifié RGE</span>
            <span>✓ Garantie Décennale</span>
            <span>🔒 Assurance RC Pro</span>
          </div>
        </div>
      </footer>

      {/* Floating CTA */}
      <div className="fixed bottom-6 md:bottom-10 right-6 md:right-10 z-[999] flex flex-col gap-4">
        <a 
          href="tel:09XXXXXXXX"
          className="bg-accent-red text-white py-3 md:py-5 px-6 md:px-8 rounded-full font-bold text-sm md:text-[1.05rem] flex items-center gap-2 md:gap-3 shadow-2xl hover:bg-[#A01729] hover:scale-105 transition-all duration-400 animate-[bounce_3s_ease-in-out_infinite]"
        >
          🚨 <span className="hidden sm:inline">Urgence 24h/24</span>
        </a>
        <a 
          href="https://wa.me/33XXXXXXXXX"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#25D366] text-white w-12 h-12 md:w-[60px] md:h-[60px] rounded-full flex items-center justify-center text-2xl md:text-3xl shadow-2xl hover:bg-[#1EBE57] hover:scale-110 transition-all duration-300"
        >
          📱
        </a>
      </div>
    </main>
  )
}

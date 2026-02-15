'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getAllPosts, getFeaturedPost, getRecentPosts, getAllCategories } from '@/lib/queries'
import { urlFor } from '@/lib/sanity'

interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt: string
  readingTime: number
  category: {
    title: string
    slug: { current: string }
    color: string
  }
  author?: {
    name: string
    image?: any
  }
  mainImage: any
}

interface Category {
  _id: string
  title: string
  slug: { current: string }
  description: string
  color: string
  postCount: number
}

export default function BlogPage() {
  const [featuredPost, setFeaturedPost] = useState<Post | null>(null)
  const [recentPosts, setRecentPosts] = useState<Post[]>([])
  const [allPosts, setAllPosts] = useState<Post[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [featured, recent, all, cats] = await Promise.all([
          getFeaturedPost(),
          getRecentPosts(3),
          getAllPosts(),
          getAllCategories(),
        ])
        
        setFeaturedPost(featured)
        setRecentPosts(recent)
        setAllPosts(all)
        setCategories(cats)
      } catch (error) {
        console.error('Error loading blog data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredPosts = selectedCategory === 'all' 
    ? allPosts 
    : allPosts.filter(post => post.category?.slug?.current === selectedCategory)

  const getCategoryColor = (color: string) => {
    const colors: { [key: string]: string } = {
      teal: 'text-accent-teal',
      red: 'text-accent-red',
      gold: 'text-accent-gold',
      blue: 'text-blue-600',
      green: 'text-green-600',
    }
    return colors[color] || 'text-accent-teal'
  }

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-cream">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent-teal mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium">Chargement des articles...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-light-cream">
      {/* Header */}
      <header className="bg-primary-navy text-white py-20 px-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <div className="inline-block text-accent-gold font-semibold text-sm uppercase tracking-wider mb-4">
            📚 BLOG & CONSEILS
          </div>
          <h1 className="font-cormorant text-6xl font-bold mb-6">
            Articles et Conseils d'Expert
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos guides pratiques, astuces de pro et conseils pour entretenir 
            votre plomberie et prévenir les pannes.
          </p>
        </div>
      </header>

      {/* Categories Filter */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-12 py-6">
          <div className="flex gap-4 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-accent-teal text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tous les articles ({allPosts.length})
            </button>
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => setSelectedCategory(category.slug.current)}
                className={`px-6 py-2.5 rounded-full font-semibold text-sm whitespace-nowrap transition-all ${
                  selectedCategory === category.slug.current
                    ? 'bg-accent-teal text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.title} ({category.postCount})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {featuredPost && selectedCategory === 'all' && (
        <section className="py-16 px-12 bg-white">
          <div className="max-w-[1400px] mx-auto">
            <h2 className="font-cormorant text-4xl font-bold text-primary-navy mb-8">
              ⭐ Article à la Une
            </h2>
            <Link href={`/blog/${featuredPost.slug.current}`}>
              <article className="grid lg:grid-cols-2 gap-10 bg-light-cream rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 group">
                <div className="relative h-[500px] overflow-hidden">
                  {featuredPost.mainImage && (
                    <img
                      src={urlFor(featuredPost.mainImage).width(800).url()}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  )}
                  <div className="absolute top-6 left-6">
                    <span className={`px-5 py-2 rounded-full font-semibold text-sm uppercase tracking-wide bg-white ${getCategoryColor(featuredPost.category?.color)}`}>
                      {featuredPost.category?.title}
                    </span>
                  </div>
                </div>
                
                <div className="p-12 flex flex-col justify-center">
                  <div className="flex gap-6 mb-6 text-gray-600 text-sm">
                    <span className="flex items-center gap-2">
                      📅 {formatDate(featuredPost.publishedAt)}
                    </span>
                    {featuredPost.readingTime && (
                      <span className="flex items-center gap-2">
                        ⏱️ {featuredPost.readingTime} min de lecture
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-cormorant text-4xl font-bold text-primary-navy mb-6 leading-tight group-hover:text-accent-teal transition-colors">
                    {featuredPost.title}
                  </h3>
                  
                  <p className="text-gray-700 text-lg leading-relaxed mb-8">
                    {featuredPost.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-accent-teal font-semibold inline-flex items-center gap-2 group-hover:gap-4 transition-all">
                      Lire l'article complet →
                    </span>
                    
                    {featuredPost.author && (
                      <div className="flex items-center gap-3">
                        {featuredPost.author.image && (
                          <img
                            src={urlFor(featuredPost.author.image).width(50).height(50).url()}
                            alt={featuredPost.author.name}
                            className="w-10 h-10 rounded-full"
                          />
                        )}
                        <span className="text-sm text-gray-600">{featuredPost.author.name}</span>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            </Link>
          </div>
        </section>
      )}

      {/* Recent Posts Grid */}
      <section className="py-16 px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="font-cormorant text-4xl font-bold text-primary-navy mb-12">
            {selectedCategory === 'all' ? 'Derniers Articles' : `Articles : ${categories.find(c => c.slug.current === selectedCategory)?.title}`}
          </h2>
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">Aucun article dans cette catégorie pour le moment.</p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post._id} href={`/blog/${post.slug.current}`}>
                  <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                    <div className="relative h-64 overflow-hidden">
                      {post.mainImage && (
                        <img
                          src={urlFor(post.mainImage).width(500).height(300).url()}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      )}
                      <div className="absolute top-4 left-4">
                        <span className={`px-4 py-1.5 rounded-full font-semibold text-xs uppercase tracking-wide bg-white ${getCategoryColor(post.category?.color)}`}>
                          {post.category?.title}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex gap-4 mb-4 text-gray-600 text-xs">
                        <span>📅 {formatDate(post.publishedAt)}</span>
                        {post.readingTime && (
                          <span>⏱️ {post.readingTime} min</span>
                        )}
                      </div>
                      
                      <h3 className="font-cormorant text-2xl font-bold text-primary-navy mb-3 leading-tight group-hover:text-accent-teal transition-colors">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-700 leading-relaxed mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <span className="text-accent-teal font-semibold inline-flex items-center gap-2 text-sm group-hover:gap-4 transition-all">
                        Lire la suite →
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 px-12 bg-primary-navy text-white">
        <div className="max-w-[800px] mx-auto text-center">
          <h2 className="font-cormorant text-5xl font-bold mb-6">
            Recevez Nos Conseils par Email
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Abonnez-vous à notre newsletter pour recevoir nos derniers articles et 
            conseils d'expert directement dans votre boîte mail.
          </p>
          <form className="flex gap-4 max-w-2xl mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-accent-gold"
            />
            <button
              type="submit"
              className="bg-accent-teal text-white px-10 py-4 rounded-full font-semibold hover:bg-accent-gold transition-all duration-300 whitespace-nowrap"
            >
              S'abonner 📧
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}

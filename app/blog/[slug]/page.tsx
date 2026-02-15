'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getRecentPosts } from '@/lib/queries'
import { urlFor } from '@/lib/sanity'
import { PortableText } from '@portabletext/react'

interface Post {
  _id: string
  title: string
  slug: { current: string }
  publishedAt: string
  excerpt: string
  readingTime: number
  body: any[]
  metaTitle?: string
  metaDescription?: string
  category: {
    title: string
    slug: { current: string }
    color: string
  }
  author: {
    name: string
    image?: any
    bio?: any[]
  }
  mainImage: any
}

const portableTextComponents = {
  types: {
    image: ({ value }: any) => (
      <figure className="my-8">
        <img
          src={urlFor(value).width(1200).url()}
          alt={value.alt || 'Article image'}
          className="w-full rounded-2xl"
        />
        {value.caption && (
          <figcaption className="text-center text-sm text-gray-600 mt-3 italic">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
  },
  block: {
    h2: ({ children }: any) => (
      <h2 className="font-cormorant text-4xl font-bold text-primary-navy mt-12 mb-6">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="font-cormorant text-3xl font-bold text-primary-navy mt-10 mb-5">
        {children}
      </h3>
    ),
    h4: ({ children }: any) => (
      <h4 className="font-semibold text-2xl text-primary-navy mt-8 mb-4">
        {children}
      </h4>
    ),
    normal: ({ children }: any) => (
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        {children}
      </p>
    ),
    blockquote: ({ children }: any) => (
      <blockquote className="border-l-4 border-accent-teal pl-6 py-4 my-8 bg-light-cream rounded-r-xl italic text-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside space-y-3 mb-6 text-lg text-gray-700">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside space-y-3 mb-6 text-lg text-gray-700">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-bold text-primary-navy">{children}</strong>,
    em: ({ children }: any) => <em className="italic">{children}</em>,
    code: ({ children }: any) => (
      <code className="bg-gray-100 px-2 py-1 rounded text-accent-red font-mono text-sm">
        {children}
      </code>
    ),
    link: ({ children, value }: any) => (
      <a
        href={value.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-accent-teal hover:text-accent-gold underline transition-colors"
      >
        {children}
      </a>
    ),
  },
}

export default function BlogPostPage() {
  const params = useParams()
  const slug = params?.slug as string
  
  const [post, setPost] = useState<Post | null>(null)
  const [relatedPosts, setRelatedPosts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadPost() {
      try {
        const [postData, recent] = await Promise.all([
          getPostBySlug(slug),
          getRecentPosts(3),
        ])
        
        setPost(postData)
        setRelatedPosts(recent.filter((p: any) => p.slug.current !== slug))
      } catch (error) {
        console.error('Error loading post:', error)
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      loadPost()
    }
  }, [slug])

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const getCategoryColor = (color: string) => {
    const colors: { [key: string]: string } = {
      teal: 'bg-accent-teal',
      red: 'bg-accent-red',
      gold: 'bg-accent-gold',
      blue: 'bg-blue-600',
      green: 'bg-green-600',
    }
    return colors[color] || 'bg-accent-teal'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-cream">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-accent-teal mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium">Chargement de l'article...</p>
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-light-cream">
        <div className="text-center">
          <h1 className="font-cormorant text-6xl font-bold text-primary-navy mb-4">404</h1>
          <p className="text-xl text-gray-700 mb-8">Article non trouvé</p>
          <Link href="/blog" className="bg-accent-teal text-white px-8 py-4 rounded-full font-semibold hover:bg-accent-gold transition-all">
            Retour au blog
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <article>
        <header className="relative h-[600px] overflow-hidden">
          {post.mainImage && (
            <img
              src={urlFor(post.mainImage).width(1920).height(800).url()}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-12">
            <div className="max-w-[900px] mx-auto">
              <div className="flex items-center gap-4 mb-6">
                <span className={`px-5 py-2 rounded-full text-white font-semibold text-sm uppercase tracking-wide ${getCategoryColor(post.category?.color)}`}>
                  {post.category?.title}
                </span>
                <span className="text-white/90">📅 {formatDate(post.publishedAt)}</span>
                {post.readingTime && (
                  <span className="text-white/90">⏱️ {post.readingTime} min de lecture</span>
                )}
              </div>
              
              <h1 className="font-cormorant text-6xl font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>
              
              {post.excerpt && (
                <p className="text-xl text-white/90 leading-relaxed max-w-3xl">
                  {post.excerpt}
                </p>
              )}
            </div>
          </div>
        </header>

        {/* Author Info */}
        {post.author && (
          <div className="border-b border-gray-200 bg-light-cream">
            <div className="max-w-[900px] mx-auto px-12 py-8">
              <div className="flex items-center gap-4">
                {post.author.image && (
                  <img
                    src={urlFor(post.author.image).width(80).height(80).url()}
                    alt={post.author.name}
                    className="w-16 h-16 rounded-full"
                  />
                )}
                <div>
                  <p className="text-sm text-gray-600">Écrit par</p>
                  <p className="font-bold text-primary-navy text-lg">{post.author.name}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Article Content */}
        <div className="max-w-[900px] mx-auto px-12 py-16">
          <div className="prose prose-lg max-w-none">
            <PortableText 
              value={post.body} 
              components={portableTextComponents}
            />
          </div>

          {/* Share & Back */}
          <div className="mt-16 pt-12 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <Link 
                href="/blog"
                className="text-accent-teal font-semibold inline-flex items-center gap-2 hover:gap-4 transition-all"
              >
                ← Retour au blog
              </Link>
              
              <div className="flex gap-4">
                <button className="w-12 h-12 rounded-full bg-light-cream hover:bg-accent-teal hover:text-white transition-all flex items-center justify-center">
                  📱
                </button>
                <button className="w-12 h-12 rounded-full bg-light-cream hover:bg-accent-teal hover:text-white transition-all flex items-center justify-center">
                  📧
                </button>
                <button className="w-12 h-12 rounded-full bg-light-cream hover:bg-accent-teal hover:text-white transition-all flex items-center justify-center">
                  🔗
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 px-12 bg-light-cream">
          <div className="max-w-[1400px] mx-auto">
            <h2 className="font-cormorant text-4xl font-bold text-primary-navy mb-12">
              Articles Recommandés
            </h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link key={relatedPost._id} href={`/blog/${relatedPost.slug.current}`}>
                  <article className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group">
                    <div className="relative h-56 overflow-hidden">
                      {relatedPost.mainImage && (
                        <img
                          src={urlFor(relatedPost.mainImage).width(500).height(300).url()}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      )}
                    </div>
                    
                    <div className="p-6">
                      <h3 className="font-cormorant text-2xl font-bold text-primary-navy mb-3 leading-tight group-hover:text-accent-teal transition-colors">
                        {relatedPost.title}
                      </h3>
                      
                      <p className="text-gray-700 leading-relaxed mb-4 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      
                      <span className="text-accent-teal font-semibold inline-flex items-center gap-2 text-sm group-hover:gap-4 transition-all">
                        Lire la suite →
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-12 bg-primary-navy text-white text-center">
        <div className="max-w-[800px] mx-auto">
          <h2 className="font-cormorant text-5xl font-bold mb-6">
            Besoin d'un Plombier Expert ?
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Notre équipe est disponible 24h/24 et 7j/7 pour tous vos besoins en plomberie.
          </p>
          <div className="flex justify-center gap-6">
            <a 
              href="tel:09XXXXXXXX"
              className="bg-accent-red text-white px-10 py-4 rounded-full font-semibold hover:bg-[#A01729] transition-all"
            >
              📞 Appeler Maintenant
            </a>
            <Link 
              href="/#contact"
              className="bg-white text-primary-navy px-10 py-4 rounded-full font-semibold hover:bg-light-cream transition-all"
            >
              📧 Demander un Devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

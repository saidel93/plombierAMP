import { client } from './sanity'

// Get all posts
export async function getAllPosts() {
  return client.fetch(
    `*[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      excerpt,
      readingTime,
      "category": category->{
        title,
        slug,
        color
      },
      "author": author->{
        name,
        image
      },
      mainImage
    }`
  )
}

// Get featured post
export async function getFeaturedPost() {
  return client.fetch(
    `*[_type == "post" && featured == true] | order(publishedAt desc)[0] {
      _id,
      title,
      slug,
      publishedAt,
      excerpt,
      readingTime,
      metaTitle,
      metaDescription,
      "category": category->{
        title,
        slug,
        color
      },
      "author": author->{
        name,
        image
      },
      mainImage
    }`
  )
}

// Get recent posts (excluding featured)
export async function getRecentPosts(limit = 3) {
  return client.fetch(
    `*[_type == "post" && featured != true] | order(publishedAt desc)[0...${limit}] {
      _id,
      title,
      slug,
      publishedAt,
      excerpt,
      readingTime,
      "category": category->{
        title,
        slug,
        color
      },
      mainImage
    }`
  )
}

// Get post by slug
export async function getPostBySlug(slug: string) {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      publishedAt,
      excerpt,
      readingTime,
      body,
      metaTitle,
      metaDescription,
      "category": category->{
        title,
        slug,
        color
      },
      "author": author->{
        name,
        image,
        bio
      },
      mainImage
    }`,
    { slug }
  )
}

// Get posts by category
export async function getPostsByCategory(categorySlug: string) {
  return client.fetch(
    `*[_type == "post" && category->slug.current == $categorySlug] | order(publishedAt desc) {
      _id,
      title,
      slug,
      publishedAt,
      excerpt,
      readingTime,
      "category": category->{
        title,
        slug,
        color
      },
      mainImage
    }`,
    { categorySlug }
  )
}

// Get all categories
export async function getAllCategories() {
  return client.fetch(
    `*[_type == "category"] | order(title asc) {
      _id,
      title,
      slug,
      description,
      color,
      "postCount": count(*[_type == "post" && references(^._id)])
    }`
  )
}

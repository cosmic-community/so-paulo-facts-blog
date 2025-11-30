// app/posts/[slug]/page.tsx
import { getPost, getPosts } from '@/lib/cosmic'
import { Post } from '@/types'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import Link from 'next/link'

export async function generateStaticParams() {
  const posts = await getPosts()
  
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug) as Post | null
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.metadata?.title || post.title} | São Paulo Facts Blog`,
    description: post.metadata?.excerpt || 'Read this article on São Paulo Facts Blog',
  }
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = await getPost(slug) as Post | null

  if (!post) {
    notFound()
  }

  const author = post.metadata?.author
  const categories = post.metadata?.categories
  const featuredImage = post.metadata?.featured_image

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Featured Image */}
      {featuredImage && (
        <div className="mb-8 rounded-lg overflow-hidden shadow-xl">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=600&fit=crop&auto=format,compress`}
            alt={post.metadata?.title || post.title}
            className="w-full h-auto"
            width={800}
            height={300}
          />
        </div>
      )}

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
        {post.metadata?.title || post.title}
      </h1>

      {/* Meta Information */}
      <div className="flex flex-wrap items-center gap-4 mb-8 text-gray-600">
        {author && (
          <Link href={`/authors/${author.slug}`} className="flex items-center gap-2 hover:text-accent-600 transition-colors">
            {author.metadata?.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                alt={author.metadata?.name || author.title}
                className="w-10 h-10 rounded-full"
                width={40}
                height={40}
              />
            )}
            <span className="font-medium">{author.metadata?.name || author.title}</span>
          </Link>
        )}
        
        {categories && categories.length > 0 && (
          <div className="flex gap-2">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-200 transition-colors"
              >
                {category.metadata?.name || category.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Excerpt */}
      {post.metadata?.excerpt && (
        <div className="text-xl text-gray-700 mb-8 pb-8 border-b border-gray-200 italic">
          {post.metadata.excerpt}
        </div>
      )}

      {/* Content */}
      <div className="prose-custom">
        <ReactMarkdown>{post.metadata?.content || ''}</ReactMarkdown>
      </div>

      {/* Author Bio */}
      {author && author.metadata?.bio && (
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-2xl font-bold text-primary-900 mb-4">About the Author</h3>
          <div className="flex gap-4">
            {author.metadata.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={author.metadata.name || author.title}
                className="w-20 h-20 rounded-full flex-shrink-0"
                width={100}
                height={100}
              />
            )}
            <div>
              <h4 className="text-xl font-bold text-primary-800 mb-2">
                {author.metadata.name || author.title}
              </h4>
              <p className="text-gray-700 mb-3">{author.metadata.bio}</p>
              <div className="flex gap-4">
                {author.metadata.twitter && (
                  <a
                    href={`https://twitter.com/${author.metadata.twitter.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-600 hover:text-accent-700 transition-colors"
                  >
                    Twitter
                  </a>
                )}
                {author.metadata.linkedin && (
                  <a
                    href={author.metadata.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-600 hover:text-accent-700 transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
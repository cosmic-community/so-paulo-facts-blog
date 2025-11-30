// app/authors/[slug]/page.tsx
import { getAuthor, getAuthors, getPostsByAuthor } from '@/lib/cosmic'
import { Author, Post } from '@/types'
import { notFound } from 'next/navigation'
import PostCard from '@/components/PostCard'

export async function generateStaticParams() {
  const authors = await getAuthors()
  
  return authors.map((author) => ({
    slug: author.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug) as Author | null
  
  if (!author) {
    return {
      title: 'Author Not Found',
    }
  }

  return {
    title: `${author.metadata?.name || author.title} | São Paulo Facts Blog`,
    description: author.metadata?.bio || `Read articles by ${author.metadata?.name || author.title}`,
  }
}

export default async function AuthorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const author = await getAuthor(slug) as Author | null

  if (!author) {
    notFound()
  }

  const posts = await getPostsByAuthor(author.id) as Post[]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Author Header */}
      <div className="mb-12 flex flex-col md:flex-row gap-8 items-start">
        {author.metadata?.photo && (
          <img
            src={`${author.metadata.photo.imgix_url}?w=400&h=400&fit=crop&auto=format,compress`}
            alt={author.metadata?.name || author.title}
            className="w-32 h-32 md:w-48 md:h-48 rounded-full shadow-lg flex-shrink-0"
            width={200}
            height={200}
          />
        )}
        <div className="flex-grow">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            {author.metadata?.name || author.title}
          </h1>
          {author.metadata?.bio && (
            <p className="text-xl text-gray-700 mb-6">
              {author.metadata.bio}
            </p>
          )}
          <div className="flex gap-4">
            {author.metadata?.email && (
              <a
                href={`mailto:${author.metadata.email}`}
                className="px-4 py-2 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors"
              >
                Email
              </a>
            )}
            {author.metadata?.twitter && (
              <a
                href={`https://twitter.com/${author.metadata.twitter.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
              >
                Twitter
              </a>
            )}
            {author.metadata?.linkedin && (
              <a
                href={author.metadata.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Posts by Author */}
      <div>
        <h2 className="text-3xl font-bold text-primary-900 mb-6">
          Articles by {author.metadata?.name || author.title}
        </h2>
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No posts found by this author yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
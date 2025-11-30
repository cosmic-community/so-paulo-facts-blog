import Link from 'next/link'
import { Post } from '@/types'

interface PostCardProps {
  post: Post;
  featured?: boolean;
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const author = post.metadata?.author
  const categories = post.metadata?.categories
  const featuredImage = post.metadata?.featured_image

  if (featured) {
    return (
      <Link href={`/posts/${post.slug}`} className="block group">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
          <div className="md:flex">
            {featuredImage && (
              <div className="md:w-1/2">
                <img
                  src={`${featuredImage.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                  alt={post.metadata?.title || post.title}
                  className="w-full h-64 md:h-full object-cover"
                  width={600}
                  height={400}
                />
              </div>
            )}
            <div className="md:w-1/2 p-8">
              {categories && categories.length > 0 && (
                <div className="flex gap-2 mb-4">
                  {categories.slice(0, 2).map((category) => (
                    <span
                      key={category.id}
                      className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium"
                    >
                      {category.metadata?.name || category.title}
                    </span>
                  ))}
                </div>
              )}
              <h2 className="text-3xl font-bold text-primary-900 mb-4 group-hover:text-accent-600 transition-colors">
                {post.metadata?.title || post.title}
              </h2>
              {post.metadata?.excerpt && (
                <p className="text-gray-700 mb-4 line-clamp-3">
                  {post.metadata.excerpt}
                </p>
              )}
              {author && (
                <div className="flex items-center gap-2 text-gray-600">
                  {author.metadata?.photo && (
                    <img
                      src={`${author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                      alt={author.metadata?.name || author.title}
                      className="w-8 h-8 rounded-full"
                      width={40}
                      height={40}
                    />
                  )}
                  <span className="font-medium">{author.metadata?.name || author.title}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link href={`/posts/${post.slug}`} className="block group">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
        {featuredImage && (
          <img
            src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={post.metadata?.title || post.title}
            className="w-full h-48 object-cover"
            width={400}
            height={250}
          />
        )}
        <div className="p-6 flex-grow flex flex-col">
          {categories && categories.length > 0 && (
            <div className="flex gap-2 mb-3">
              {categories.slice(0, 1).map((category) => (
                <span
                  key={category.id}
                  className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium"
                >
                  {category.metadata?.name || category.title}
                </span>
              ))}
            </div>
          )}
          <h3 className="text-xl font-bold text-primary-900 mb-3 group-hover:text-accent-600 transition-colors">
            {post.metadata?.title || post.title}
          </h3>
          {post.metadata?.excerpt && (
            <p className="text-gray-700 mb-4 line-clamp-3 flex-grow">
              {post.metadata.excerpt}
            </p>
          )}
          {author && (
            <div className="flex items-center gap-2 text-gray-600 mt-auto">
              {author.metadata?.photo && (
                <img
                  src={`${author.metadata.photo.imgix_url}?w=80&h=80&fit=crop&auto=format,compress`}
                  alt={author.metadata?.name || author.title}
                  className="w-8 h-8 rounded-full"
                  width={40}
                  height={40}
                />
              )}
              <span className="text-sm font-medium">{author.metadata?.name || author.title}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
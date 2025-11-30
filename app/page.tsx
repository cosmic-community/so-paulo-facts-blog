import { getPosts, getCategories } from '@/lib/cosmic'
import PostCard from '@/components/PostCard'
import CategoryFilter from '@/components/CategoryFilter'
import Hero from '@/components/Hero'
import { Post, Category } from '@/types'

export const revalidate = 60

export default async function Home() {
  const posts = await getPosts() as Post[]
  const categories = await getCategories() as Category[]

  return (
    <>
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <CategoryFilter categories={categories} />
        
        {/* Featured Post */}
        {posts.length > 0 && posts[0] && (
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-primary-900 mb-6">Featured Post</h2>
            <PostCard post={posts[0]} featured />
          </div>
        )}

        {/* Recent Posts */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary-900 mb-6">Recent Posts</h2>
          {posts.length > 1 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.slice(1).map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No additional posts available.</p>
          )}
        </div>
      </div>
    </>
  )
}
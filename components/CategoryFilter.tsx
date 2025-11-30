'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Category } from '@/types'

interface CategoryFilterProps {
  categories: Category[];
}

export default function CategoryFilter({ categories }: CategoryFilterProps) {
  const pathname = usePathname()

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            pathname === '/'
              ? 'bg-primary-600 text-white'
              : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-300'
          }`}
        >
          All Posts
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              pathname === `/categories/${category.slug}`
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-primary-50 border border-gray-300'
            }`}
          >
            {category.metadata?.name || category.title}
          </Link>
        ))}
      </div>
    </div>
  )
}
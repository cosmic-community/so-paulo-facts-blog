export default function Hero() {
  return (
    <div className="bg-gradient-to-r from-primary-900 to-primary-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            São Paulo Facts & Insights
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto">
            Explore fascinating facts about Brazil's megacity and discover insightful articles on technology, travel, and lifestyle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#posts"
              className="px-8 py-3 bg-accent-600 text-white rounded-lg hover:bg-accent-700 transition-colors font-medium"
            >
              Explore Articles
            </a>
            <a
              href="/categories/travel"
              className="px-8 py-3 bg-white text-primary-900 rounded-lg hover:bg-gray-100 transition-colors font-medium"
            >
              São Paulo Travel Guide
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
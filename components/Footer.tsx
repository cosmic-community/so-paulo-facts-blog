export default function Footer() {
  return (
    <footer className="bg-primary-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">São Paulo Facts Blog</h3>
            <p className="text-gray-300">
              Discover fascinating facts about São Paulo and explore insightful articles on technology, travel, and lifestyle.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-300 hover:text-accent-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/categories/technology" className="text-gray-300 hover:text-accent-400 transition-colors">
                  Technology
                </a>
              </li>
              <li>
                <a href="/categories/travel" className="text-gray-300 hover:text-accent-400 transition-colors">
                  Travel
                </a>
              </li>
              <li>
                <a href="/categories/lifestyle" className="text-gray-300 hover:text-accent-400 transition-colors">
                  Lifestyle
                </a>
              </li>
            </ul>
          </div>

          {/* Powered By */}
          <div>
            <h3 className="text-xl font-bold mb-4">Powered By</h3>
            <p className="text-gray-300 mb-4">
              This blog is powered by Cosmic CMS - a headless CMS that makes content management easy and flexible.
            </p>
            <a
              href="https://www.cosmicjs.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-400 hover:text-accent-300 transition-colors"
            >
              Learn more about Cosmic →
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-primary-800 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} São Paulo Facts Blog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="text-2xl font-serif mb-4 inline-block">
              Astray
            </Link>
          </div>

          {/* Navigation */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">
              Navigation
            </h3>
            <nav className="space-y-2">
              <Link
                href="/"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/blog"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">
              Services
            </h3>
            <nav className="space-y-2">
              <Link
                href="/weddings"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Weddings
              </Link>
              <Link
                href="/engagements"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Engagements
              </Link>
              <Link
                href="/families"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Families
              </Link>
              <Link
                href="/videography"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Videography
              </Link>
            </nav>
          </div>

          {/* Portfolio */}
          <div className="col-span-1">
            <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">
              Portfolio
            </h3>
            <nav className="space-y-2">
              <Link
                href="/portfolio"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                View Portfolio
              </Link>
              <a
                href="https://www.instagram.com/astrayphoto/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-gray-400 hover:text-white transition-colors"
              >
                Instagram
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-gray-400">
              <p>© {new Date().getFullYear()} Astray Photography & Videography</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-white transition-colors"
              >
                Terms + Conditions
              </Link>
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-500">
            <p>
              Site by{" "}
              <a
                href="https://www.instagram.com/sarahkate.studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Sarah Kate Studio
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


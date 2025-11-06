"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Hamburger Menu */}
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 text-gray-700 hover:text-gray-900"
              aria-label="Open menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center">
              <span className="text-xl font-serif text-gray-900">
                Astray
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <Link
                href="/"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                About
              </Link>
              <Link
                href="/weddings"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Weddings
              </Link>
              <Link
                href="/engagements"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Engagements
              </Link>
              <Link
                href="/families"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Families
              </Link>
              <Link
                href="/videography"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Videography
              </Link>
              <Link
                href="/portfolio"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b">
              <span className="text-xl font-serif text-gray-900">Astray</span>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 text-gray-700"
                aria-label="Close menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col p-6 space-y-4">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                About
              </Link>
              <Link
                href="/weddings"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Weddings
              </Link>
              <Link
                href="/engagements"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Engagements
              </Link>
              <Link
                href="/families"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Families
              </Link>
              <Link
                href="/videography"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Videography
              </Link>
              <Link
                href="/portfolio"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Portfolio
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-gray-900 py-2"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}


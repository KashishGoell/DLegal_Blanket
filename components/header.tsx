"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-16 h-16 relative flex-shrink-0">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/D%27Legal%20Blanket%20-Deepak%20Agrawal%20%281%29-43NVAM2PgX4w5y9nfzitFfIrRdR5XT.jpg"
                alt="D'Legal Blanket Logo"
                fill
                className="object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-bold leading-tight">D'Legal Blanket</h1>
              <p className="text-xs text-primary-foreground/75 font-medium tracking-wide">Legal Excellence & Counsel</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-10">
            <Link
              href="/about"
              className="text-sm font-semibold hover:text-accent transition-colors duration-200 relative group"
            >
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/litigation"
              className="text-sm font-semibold hover:text-accent transition-colors duration-200 relative group"
            >
              Litigation
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/corporate-laws"
              className="text-sm font-semibold hover:text-accent transition-colors duration-200 relative group"
            >
              Corporate Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/matrimonial-matters"
              className="text-sm font-semibold hover:text-accent transition-colors duration-200 relative group"
            >
              Matrimonial Matters
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/mortgage-legal-support"
              className="text-sm font-semibold hover:text-accent transition-colors duration-200 relative group"
            >
              Mortgage Legal Support
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-primary-foreground/10 rounded-lg transition-colors"
          >
            <span className="text-2xl">{isOpen ? "✕" : "☰"}</span>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-4 border-t border-primary-foreground/10 pt-4">
            <Link
              href="/about"
              className="text-sm font-semibold hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/litigation"
              className="text-sm font-semibold hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Litigation
            </Link>
            <Link
              href="/corporate-laws"
              className="text-sm font-semibold hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Corporate Services
            </Link>
            <Link
              href="/matrimonial-matters"
              className="text-sm font-semibold hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Matrimonial Matters
            </Link>
            <Link
              href="/mortgage-legal-support"
              className="text-sm font-semibold hover:text-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Mortgage Legal Support
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
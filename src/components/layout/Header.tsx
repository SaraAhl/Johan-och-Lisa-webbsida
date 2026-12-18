
import { Mail } from 'lucide-react'
import { Link } from 'react-router'

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#F8F5EC]/95 shadow-sm backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-[1800px] items-center px-6 py-2 md:px-12 lg:px-16">

        {/* Logotyp */}
        <Link to="/" className="shrink-0">
          <img
            src="/images/logo/logga.png"
            alt="Johan & Lisa Jansson Bygg AB"
            className="h-20 w-auto object-contain md:h-24"
          />
        </Link>

        {/* Navigation */}
        <nav className="ml-auto hidden items-center gap-12 lg:flex">
          <Link
            to="/"
            className="font-medium text-[#304A32] transition hover:text-[#71816A]"
          >
            Startsida
          </Link>

          <Link
            to="/fastigheter"
            className="font-medium text-[#304A32] transition hover:text-[#71816A]"
          >
            Fastigheter
          </Link>

          <Link
            to="/stallplatser"
            className="font-medium text-[#304A32] transition hover:text-[#71816A]"
          >
            Stallplatser
          </Link>

          <Link
            to="/felanmalan"
            className="font-medium text-[#304A32] transition hover:text-[#71816A]"
          >
            Felanmälan
          </Link>

          <Link
            to="/kontakt"
            className="font-medium text-[#304A32] transition hover:text-[#71816A]"
          >
            Kontakt
          </Link>
        </nav>

        {/* Intresseanmälan */}
        <Link
          to="/intresseanmalan"
          className="ml-12 hidden shrink-0 items-center gap-3 rounded-lg bg-[#193D20] px-6 py-3.5 text-white transition duration-300 hover:bg-[#294F30] lg:inline-flex"
        >
          <Mail size={20} strokeWidth={1.7} />

          <span className="font-serif text-base font-medium">
            Intresseanmälan
          </span>
        </Link>

      </div>
    </header>
  )
}

export default Header

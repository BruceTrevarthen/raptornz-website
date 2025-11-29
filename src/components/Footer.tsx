import RaptorLogo from './RaptorLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-raptor-dark border-t border-raptor-steel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <RaptorLogo size="sm" />

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            <a href="#home" className="text-gray-400 hover:text-raptor-orange transition-colors text-sm">
              Home
            </a>
            <a href="#games" className="text-gray-400 hover:text-raptor-orange transition-colors text-sm">
              Games
            </a>
            <a href="#gallery" className="text-gray-400 hover:text-raptor-orange transition-colors text-sm">
              Gallery
            </a>
            <a href="#projects" className="text-gray-400 hover:text-raptor-orange transition-colors text-sm">
              Projects
            </a>
            <a href="#about" className="text-gray-400 hover:text-raptor-orange transition-colors text-sm">
              About
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-gray-500 text-sm">
            © {currentYear} RaptorNZ. All rights reserved.
          </p>
        </div>

        {/* Bottom accent line */}
        <div className="mt-8 pt-8 border-t border-raptor-steel/50">
          <p className="text-center text-gray-600 text-xs">
            Built with passion for gaming. New Zealand.
          </p>
        </div>
      </div>
    </footer>
  );
}

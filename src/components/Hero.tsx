import RaptorLogo from './RaptorLogo';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-raptor-black via-raptor-dark to-raptor-black" />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(255,107,0,0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,107,0,0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />

      {/* Diagonal accent lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-full h-[200%] bg-gradient-to-l from-raptor-orange/5 to-transparent transform rotate-12" />
        <div className="absolute -bottom-1/2 -left-1/4 w-full h-[200%] bg-gradient-to-r from-raptor-orange/5 to-transparent transform -rotate-12" />
      </div>

      {/* Claw mark decorations */}
      <svg
        className="absolute top-20 left-10 w-32 h-64 opacity-10"
        viewBox="0 0 100 200"
        fill="none"
      >
        <path
          d="M20 0 Q30 50, 25 100 Q20 150, 30 200"
          stroke="#ff6b00"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M50 0 Q60 50, 55 100 Q50 150, 60 200"
          stroke="#ff6b00"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M80 0 Q90 50, 85 100 Q80 150, 90 200"
          stroke="#ff6b00"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <svg
        className="absolute bottom-20 right-10 w-32 h-64 opacity-10 transform rotate-180"
        viewBox="0 0 100 200"
        fill="none"
      >
        <path
          d="M20 0 Q30 50, 25 100 Q20 150, 30 200"
          stroke="#ff6b00"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M50 0 Q60 50, 55 100 Q50 150, 60 200"
          stroke="#ff6b00"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M80 0 Q90 50, 85 100 Q80 150, 90 200"
          stroke="#ff6b00"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 animate-fade-in">
        {/* Large logo */}
        <div className="flex justify-center mb-8">
          <RaptorLogo size="xl" showText={false} />
        </div>

        {/* Title */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-wider mb-4">
          <span className="text-white text-glow">RAPTOR</span>
          <span className="text-raptor-orange">NZ</span>
        </h1>

        {/* Tagline */}
        <p className="font-tactical text-xl md:text-2xl text-gray-400 tracking-wide mb-8 max-w-2xl mx-auto">
          Gaming. Creating. Dominating.
        </p>

        {/* Subtitle */}
        <p className="text-gray-500 text-lg mb-12 max-w-xl mx-auto">
          Screenshots, videos, and chronicles from the digital battlefield.
          From the stars of Elite Dangerous to the trenches of Battlefield.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#games" className="btn-primary">
            Explore Games
          </a>
          <a href="#gallery" className="btn-secondary">
            View Gallery
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-raptor-orange"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

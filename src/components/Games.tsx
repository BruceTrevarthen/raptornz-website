const games = [
  {
    id: 'battlefield',
    name: 'Battlefield',
    subtitle: 'Modern Warfare',
    description: 'Intense large-scale warfare with stunning destruction. From infantry tactics to vehicle combat.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop',
    status: 'Active',
    color: 'from-orange-600 to-red-700',
  },
  {
    id: 'starcraft',
    name: 'StarCraft',
    subtitle: 'Real-Time Strategy',
    description: 'Commanding armies across the galaxy. Terran, Zerg, or Protoss. Strategy at its finest.',
    image: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=600&h=400&fit=crop',
    status: 'Veteran',
    color: 'from-blue-600 to-purple-700',
  },
  {
    id: 'elite-dangerous',
    name: 'Elite Dangerous',
    subtitle: 'Space Exploration',
    description: 'Exploring the Milky Way galaxy. Trading, combat, and discovery among the stars.',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&h=400&fit=crop',
    status: 'Explorer',
    color: 'from-cyan-600 to-blue-700',
  },
  {
    id: 'civilization',
    name: 'Civilization',
    subtitle: 'Turn-Based Strategy',
    description: 'Building empires from the stone age to the space age. One more turn syndrome guaranteed.',
    image: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=600&h=400&fit=crop',
    status: 'Emperor',
    color: 'from-amber-600 to-orange-700',
  },
];

export default function Games() {
  return (
    <section id="games" className="py-24 bg-raptor-dark relative">
      {/* Section background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-raptor-black via-transparent to-raptor-black opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">The Arsenal</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Games I play, master, and capture. Each title tells a different story of conquest and adventure.
          </p>
        </div>

        {/* Games grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {games.map((game, index) => (
            <div
              key={game.id}
              className="card-game group rounded-lg overflow-hidden animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${game.color} opacity-60`} />
                <div className="absolute inset-0 bg-gradient-to-t from-raptor-gray to-transparent" />

                {/* Status badge */}
                <span className="absolute top-4 right-4 px-3 py-1 bg-raptor-black/80 text-raptor-orange text-xs font-semibold uppercase tracking-wider rounded">
                  {game.status}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-baseline gap-3 mb-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    {game.name}
                  </h3>
                  <span className="text-raptor-orange text-sm font-medium">
                    {game.subtitle}
                  </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {game.description}
                </p>

                {/* Action link */}
                <a
                  href={`#gallery`}
                  className="inline-flex items-center gap-2 mt-4 text-raptor-orange hover:text-raptor-orange-light transition-colors text-sm font-medium"
                >
                  View Screenshots
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

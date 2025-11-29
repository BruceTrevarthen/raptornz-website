import { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    type: 'image',
    title: 'Battlefield Destruction',
    game: 'Battlefield',
    src: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b0a?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    type: 'image',
    title: 'Space Station Approach',
    game: 'Elite Dangerous',
    src: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    type: 'image',
    title: 'Cosmic Nebula',
    game: 'Elite Dangerous',
    src: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    type: 'image',
    title: 'Tactical Operations',
    game: 'Battlefield',
    src: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    type: 'image',
    title: 'Alien Worlds',
    game: 'StarCraft',
    src: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=400&h=300&fit=crop',
  },
  {
    id: 6,
    type: 'image',
    title: 'Ancient Ruins',
    game: 'Civilization',
    src: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1569003339405-ea396a5a8a90?w=400&h=300&fit=crop',
  },
  {
    id: 7,
    type: 'image',
    title: 'Night Operations',
    game: 'Battlefield',
    src: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop',
  },
  {
    id: 8,
    type: 'image',
    title: 'Deep Space Mining',
    game: 'Elite Dangerous',
    src: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=400&h=300&fit=crop',
  },
];

const filters = ['All', 'Battlefield', 'Elite Dangerous', 'StarCraft', 'Civilization'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.game === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-raptor-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Combat Gallery</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Captured moments from epic battles and stunning discoveries across the gaming universe.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm font-medium uppercase tracking-wider transition-all duration-200 border ${
                activeFilter === filter
                  ? 'bg-raptor-orange text-white border-raptor-orange'
                  : 'bg-transparent text-gray-400 border-raptor-steel hover:border-raptor-orange hover:text-raptor-orange'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="relative aspect-[4/3] overflow-hidden cursor-pointer group animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-raptor-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{item.title}</p>
                <p className="text-raptor-orange text-xs">{item.game}</p>
              </div>
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-raptor-orange transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500">No images found for this filter.</p>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-raptor-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-raptor-orange transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="max-w-5xl max-h-[90vh] animate-fade-in">
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-xl font-display">{selectedImage.title}</h3>
              <p className="text-raptor-orange">{selectedImage.game}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

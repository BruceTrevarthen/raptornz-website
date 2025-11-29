const projects = [
  {
    id: 1,
    title: 'Game Mod Development',
    description: 'Custom modifications and tools for enhancing gameplay experiences across various titles.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    tags: ['Modding', 'Tools', 'Community'],
    status: 'Active',
  },
  {
    id: 2,
    title: 'Stream Overlays',
    description: 'Custom designed overlays and alerts for live streaming with a tactical military aesthetic.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    tags: ['Streaming', 'Design', 'OBS'],
    status: 'In Progress',
  },
  {
    id: 3,
    title: 'Screenshot Tools',
    description: 'Automated screenshot capture and processing tools for in-game photography.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    tags: ['Photography', 'Automation', 'Python'],
    status: 'Planning',
  },
  {
    id: 4,
    title: 'Gaming Community',
    description: 'Building a community hub for New Zealand gamers to connect, compete, and collaborate.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    tags: ['Community', 'Discord', 'Events'],
    status: 'Active',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-raptor-dark relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-raptor-black via-transparent to-raptor-black opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">Projects</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mt-6">
            Creative endeavors and tools in the gaming realm. Building, modding, and enhancing the gaming experience.
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="bg-raptor-gray border border-raptor-steel rounded-lg p-6 transition-all duration-300 hover:border-raptor-orange hover:shadow-lg hover:shadow-raptor-orange/10 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 w-14 h-14 bg-raptor-black rounded-lg flex items-center justify-center text-raptor-orange">
                  {project.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      project.status === 'Active'
                        ? 'bg-green-900/50 text-green-400'
                        : project.status === 'In Progress'
                        ? 'bg-raptor-orange/20 text-raptor-orange'
                        : 'bg-gray-800 text-gray-400'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-gray-500 bg-raptor-black px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

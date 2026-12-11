import { useState, useEffect } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { supabase, Portfolio } from '../lib/supabase';

export default function PortfolioSection() {
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    loadPortfolio();
  }, []);

  const loadPortfolio = async () => {
    const { data } = await supabase
      .from('portfolio')
      .select('*')
      .order('created_at', { ascending: false });

    if (data) {
      setPortfolio(data);
      const uniqueCategories = Array.from(new Set(data.map((item) => item.category)));
      setCategories(['all', ...uniqueCategories]);
    }
  };

  const filteredPortfolio =
    filter === 'all' ? portfolio : portfolio.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="min-h-screen py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#161B22] via-[#0D1117] to-[#161B22]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Our Portfolio</span>
          </h2>
          <p className="text-lg text-[#C9D1D9]/80 max-w-2xl mx-auto">
            Showcasing our latest projects and successful collaborations
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                filter === category
                  ? 'bg-gradient-to-r from-[#00FF88] to-[#00C2FF] text-[#0D1117]'
                  : 'bg-[#161B22] border border-[#30363D] text-[#C9D1D9] hover:border-[#00FF88]'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {filteredPortfolio.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🎨</div>
            <h3 className="text-2xl font-bold text-white mb-2">Coming Soon</h3>
            <p className="text-[#C9D1D9]/70">
              We're working on some amazing projects. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((project, index) => (
              <div
                key={project.id}
                className="card-hover bg-[#161B22] border border-[#30363D] rounded-xl overflow-hidden group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative h-48 bg-gradient-to-br from-[#00FF88]/20 to-[#00C2FF]/20 overflow-hidden">
                  {project.image_url ? (
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl">🖥️</span>
                    </div>
                  )}
                  {project.is_featured && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-[#00FF88] text-[#0D1117] rounded-full flex items-center gap-1 text-sm font-semibold">
                      <Star className="w-4 h-4" />
                      Featured
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#00FF88] transition-colors mb-1">
                        {project.title}
                      </h3>
                      <span className="text-sm text-[#00C2FF]">{project.category}</span>
                    </div>
                    {project.project_link && (
                      <a
                        href={project.project_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-[#00FF88]/10 rounded-lg hover:bg-[#00FF88] hover:text-[#0D1117] transition-all"
                      >
                        <ExternalLink className="w-5 h-5 text-[#00FF88]" />
                      </a>
                    )}
                  </div>

                  <p className="text-[#C9D1D9]/70 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

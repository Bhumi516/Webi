import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import Seo from '../components/Seo';
import { portfolio as portfolioApi } from '../api/client';

export default function Portfolio() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    portfolioApi.getAll()
      .then((res) => setItems(res.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...new Set(items.map((i) => i.category))];
  const filtered = filter === 'All' ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <Seo
        title="Portfolio — Customize Websites"
        description="See websites Webi has customized for restaurants, healthcare, portfolios, education, and more."
        path="/portfolio"
      />
      <section className="section-padding bg-gradient-to-b from-primary-50/50 to-white">
        <div className="container-max text-center">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Webi Portfolio</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Explore customized websites Webi has built for businesses like yours.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-max">
          {categories.length > 1 && (
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    filter === cat
                      ? 'bg-primary-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <p className="text-center text-slate-500">Loading portfolio...</p>
          ) : filtered.length === 0 ? (
            <p className="text-center text-slate-500">No portfolio items yet.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <div key={item.id} className="card overflow-hidden p-0">
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover transition hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-medium uppercase tracking-wide text-primary-600">
                      {item.category}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                    {item.technologies && (
                      <p className="mt-3 text-xs text-slate-500">{item.technologies}</p>
                    )}
                    {item.live_demo_url && item.live_demo_url !== '#' && (
                      <a
                        href={item.live_demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-600 hover:text-primary-700"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

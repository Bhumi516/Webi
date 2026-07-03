import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { testimonials as testimonialsApi } from '../api/client';

export default function TestimonialsSection() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    testimonialsApi.getAll()
      .then((res) => setItems(res.data))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container-max text-center text-slate-500">Loading testimonials...</div>
      </section>
    );
  }

  if (items.length === 0) return null;

  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">What Our Clients Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Real feedback from businesses we've helped grow online.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item.id} className="card">
              <div className="flex gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-600">&ldquo;{item.review}&rdquo;</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                  {item.client_name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{item.client_name}</p>
                  <p className="text-sm text-slate-500">{item.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

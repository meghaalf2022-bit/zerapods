import {ArrowRight, CheckCircle2} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {Link} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {ScrollReveal} from '../components/ScrollReveal';
import {WHY_ZERAPODS} from '../data/content';
import {CATEGORY_SUMMARIES, PRODUCTS} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function HomePage() {
  useDocumentTitle(
    'Zerapods – Modern Audio, Wearables & Everyday Tech',
    'Discover Zerapods wireless earbuds, smartwatches, speakers, GaN chargers, power banks, and everyday electronic accessories priced in Indian rupees.'
  );

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#0B1120] text-white dark:border-slate-800">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <div className="animate-fade-up lg:col-span-6">
            <p className="text-sm font-medium text-[#60A5FA]">
              Zerapods Catalog · Edition 2026
            </p>
            <h1 className="font-display mt-4 text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              Precision hardware built for quiet focus.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Thoughtfully engineered wireless earbuds, smartwatches, desktop speakers, GaN
              chargers, power banks, and everyday carry accessories — priced transparently in
              Indian rupees.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                Shop Collection <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/shop?sort=newest"
                className="inline-flex h-12 items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-6 text-sm font-medium text-slate-200 transition-colors duration-150 hover:border-slate-500 hover:text-white whitespace-nowrap"
              >
                New Arrivals
              </Link>
            </div>
            <p className="mt-6 text-xs text-slate-400">
              16 original products · Local demo storefront · No payments processed
            </p>
          </div>

          <div className="animate-fade-up lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0F172A] shadow-2xl shadow-black/40">
              <img
                src="./images/hero-showcase.svg"
                alt="Zerapods wireless earbuds in an open charging case alongside a smartwatch and portable speaker"
                className="aspect-[4/3] w-full object-cover"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] sm:text-3xl dark:text-white">
                Shop by category
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                Browse six coordinated product families made to work together.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#60A5FA] dark:hover:text-blue-300"
            >
              View all 16 items <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {CATEGORY_SUMMARIES.map((cat) => (
              <Link
                key={cat.category}
                to={`/shop?category=${encodeURIComponent(cat.category)}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-[#131C31]">
                  <img
                    src={cat.image}
                    alt={cat.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-display text-base font-semibold text-[#0B1120] group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                    {cat.category}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
                    {cat.tagline}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Featured Products */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-16 lg:py-20 dark:border-slate-800/80 dark:bg-[#0B1120]/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] sm:text-3xl dark:text-white">
                  Featured products
                </h2>
                <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                  Core essentials across audio, wearables, and high-efficiency charging.
                </p>
              </div>
              <Link
                to="/shop"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#60A5FA]"
              >
                Open full catalog <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] sm:text-3xl dark:text-white">
                New arrivals
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base dark:text-slate-400">
                Recent additions designed for lighter travel and cleaner desks.
              </p>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#60A5FA]"
            >
              Sort by newest <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Reasons to choose Zerapods */}
      <section className="border-t border-slate-200/80 bg-[#0B1120] py-16 text-white lg:py-20 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Why choose Zerapods
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Simple hardware principles without unnecessary clutter or inflated specifications.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {WHY_ZERAPODS.map((reason) => (
                <div
                  key={reason.number}
                  className="border-t border-slate-700/80 pt-5"
                >
                  <span className="tabular-nums text-xs font-semibold text-[#60A5FA]">
                    {reason.number}
                  </span>
                  <h3 className="font-display mt-2 text-lg font-semibold text-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {reason.description}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. Newsletter Section (Demo UI Only) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <ScrollReveal>
          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:grid-cols-12 lg:p-12 dark:border-slate-800 dark:bg-[#0F172A]">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                Newsletter · Demo Only
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0B1120] sm:text-3xl dark:text-white">
                Product notes and new releases.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Preview our signup interface below. This form is strictly a UI demonstration and
                does not store or transmit email addresses to any server.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-[#0B1120] dark:border-blue-900/70 dark:bg-blue-950/50 dark:text-blue-100"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Demo confirmation</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">
                      Thanks for testing the newsletter UI. No email was sent or saved.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubscribed(false)}
                      className="mt-2 text-xs font-medium text-[#2563EB] underline underline-offset-4 dark:text-[#60A5FA]"
                    >
                      Reset form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address (demo only)
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com (demo)"
                    className="h-12 flex-1 rounded-lg border border-slate-300 bg-white px-4 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white dark:placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="h-12 rounded-lg bg-[#0B1120] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                  >
                    Subscribe (Demo)
                  </button>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

import {ArrowRight} from 'lucide-react';
import {Link} from 'react-router-dom';
import {WHY_ZERAPODS} from '../data/content';
import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About – Zerapods',
    'Learn about the Zerapods approach to calm, durable everyday electronic gadgets.'
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-slate-200 pb-10 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">About Zerapods</p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-5xl dark:text-white">
          Quiet design for everyday electronics.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Zerapods is a sample consumer electronics storefront built around clean industrial forms,
          straightforward specifications, and a coordinated palette of deep navy, charcoal, crisp
          white, and electric blue.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#0B1120] dark:border-slate-800">
          <img
            src="./images/hero-showcase.svg"
            alt="Zerapods coordinated hardware collection illustration"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="flex flex-col justify-center space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          <h2 className="font-display text-2xl font-bold text-[#0B1120] dark:text-white">
            Placeholder brand note
          </h2>
          <p>
            Every product name, specification table, SVG illustration, and price in this catalog is
            original sample content prepared for demonstration purposes. No third-party brands,
            invented customer statistics, or fabricated reviews are included.
          </p>
          <p>
            Replace the brand story on this page with your actual company overview, studio
            background, and product engineering philosophy before going live.
          </p>
          <div>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Explore the Catalog <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
        <h2 className="font-display text-2xl font-bold text-[#0B1120] dark:text-white">
          Core principles
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          {WHY_ZERAPODS.map((item) => (
            <div key={item.number} className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <span className="tabular-nums text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {item.number}
              </span>
              <h3 className="font-display mt-2 text-lg font-semibold text-[#0B1120] dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

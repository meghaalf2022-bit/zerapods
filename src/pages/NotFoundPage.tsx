import {ArrowLeft} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found – Zerapods', 'The requested page could not be found.');

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="tabular-nums font-display text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
        Error 404
      </p>
      <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-[#0B1120] sm:text-5xl dark:text-white">
        Page not found
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
        The link you followed may be outdated or mistyped. Head back to the storefront home page or
        explore the full product catalog.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          to="/shop"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-[#0B1120] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0F172A] dark:text-white dark:hover:bg-slate-800"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}

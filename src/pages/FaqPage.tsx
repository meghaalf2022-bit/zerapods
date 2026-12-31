import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {FAQ_ITEMS} from '../data/content';
import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function FaqPage() {
  useDocumentTitle(
    'Frequently Asked Questions – Zerapods',
    'Answers about the Zerapods demo storefront, local storage cart, catalog specs, and placeholder policies.'
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">FAQ</p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-slate-400">
          Key details about browsing this static Zerapods storefront.
        </p>
      </div>

      <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F172A]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const triggerId = `faq-trigger-${idx}`;
          return (
            <div key={item.question}>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
              >
                <span className="font-display text-base font-semibold text-[#0B1120] dark:text-white">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#2563EB] dark:text-[#60A5FA]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-sm text-slate-600 dark:text-slate-400">
        Still have questions? Visit our{' '}
        <Link to="/contact" className="font-medium text-[#2563EB] underline underline-offset-4 dark:text-[#60A5FA]">
          placeholder contact page
        </Link>
        .
      </div>
    </div>
  );
}

import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function ShippingReturnsPage() {
  useDocumentTitle(
    'Shipping & Returns (Placeholder) – Zerapods',
    'Placeholder shipping, dispatch, return, and warranty terms for the Zerapods demo storefront.'
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          Placeholder Policy Text
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Shipping &amp; Returns
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          This page contains sample placeholder text. Replace all shipping rates, timelines, and
          return rules with legally reviewed store policies before accepting real orders.
        </p>
      </div>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            01. Dispatch &amp; Delivery Estimates [Placeholder]
          </h2>
          <p className="mt-2">
            In this demo storefront, standard shipping is calculated as free on sample cart totals
            of ₹2,999 or above, and ₹149 otherwise. Actual carrier partners, serviceable PIN codes,
            and dispatch windows are placeholders and should be defined by the store operator.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            02. Order Tracking [Placeholder]
          </h2>
          <p className="mt-2">
            Because this website runs strictly in the browser without a backend server, demo order
            references generated at checkout are not connected to any courier tracking feed.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            03. Returns &amp; Exchanges [Placeholder]
          </h2>
          <p className="mt-2">
            Replace this section with your official return window, seal/condition eligibility rules,
            hygiene exceptions (such as in-ear tips), refund timelines, and return pickup process.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            04. Warranty Coverage [Placeholder]
          </h2>
          <p className="mt-2">
            Insert your actual limited hardware warranty duration, service center contact details,
            and exclusions for accidental or liquid damage here.
          </p>
        </section>
      </div>
    </div>
  );
}

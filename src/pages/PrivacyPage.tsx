import {useDocumentTitle} from '../hooks/useDocumentTitle';

export function PrivacyPage() {
  useDocumentTitle(
    'Privacy Policy (Placeholder) – Zerapods',
    'Placeholder privacy policy detailing local browser storage in the Zerapods static demo storefront.'
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          Placeholder Policy Text
        </p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          This privacy notice describes the static demonstration build and includes placeholder
          guidance where live store operators must insert legal entity disclosures.
        </p>
      </div>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            01. No Server Collection in Demo Mode
          </h2>
          <p className="mt-2">
            This static website has no backend database, user account system, payment processor, or
            third-party tracking analytics. Forms on the Newsletter, Contact, and Demo Checkout
            pages are strictly client-side previews and do not transmit data over the network.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            02. Local Browser Storage
          </h2>
          <p className="mt-2">
            To preserve your shopping cart, wishlist, and light/dark appearance preference between
            visits, this app writes three keys to your browser’s localStorage:{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
              zerapods-cart-v1
            </code>
            ,{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
              zerapods-wishlist-v1
            </code>
            , and{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
              zerapods-theme
            </code>
            . You can remove them at any time via your browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            03. Fonts &amp; Hosting [Placeholder]
          </h2>
          <p className="mt-2">
            If you deploy this template publicly, disclose your static host (e.g., GitHub Pages,
            Cloudflare Pages, or Netlify) and any external font requests according to applicable
            privacy laws in your jurisdiction.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            04. Privacy Contact [Placeholder]
          </h2>
          <p className="mt-2">
            Replace this contact line with your registered legal entity name, registered address,
            and grievance officer email (currently placeholder:{' '}
            <span className="font-medium">hello@example.com</span>).
          </p>
        </section>
      </div>
    </div>
  );
}

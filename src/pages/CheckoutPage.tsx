import {AlertCircle, ArrowRight, CheckCircle2} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {getProductById} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {formatINR} from '../utils/format';

interface DemoOrderSummary {
  reference: string;
  fullName: string;
  city: string;
  total: number;
  itemCount: number;
}

export function CheckoutPage() {
  useDocumentTitle(
    'Demo Checkout – Zerapods',
    'Demonstration checkout flow with order summary. Collects no payment details.'
  );

  const {cart, cartCount, subtotal, shipping, total, clearCart} = useStore();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [note, setNote] = useState('');
  const [confirmation, setConfirmation] = useState<DemoOrderSummary | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !city.trim() || !postalCode.trim()) return;

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setConfirmation({
      reference: `DEMO-ZP-${randomCode}`,
      fullName: fullName.trim(),
      city: city.trim(),
      total,
      itemCount: cartCount,
    });
    clearCart();
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10 dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#60A5FA]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            Demo Submission Complete
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] dark:text-white">
            Thank you, {confirmation.fullName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            This was a client-side demonstration only. No order was placed, no data was sent to a
            server, and no payment was processed.
          </p>

          <dl className="mx-auto mt-8 max-w-sm space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-left text-sm dark:border-slate-800 dark:bg-[#0B1120]">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Demo reference</dt>
              <dd className="tabular-nums font-semibold text-[#0B1120] dark:text-white">
                {confirmation.reference}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Destination city</dt>
              <dd className="font-medium text-[#0B1120] dark:text-white">{confirmation.city}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500 dark:text-slate-400">Items</dt>
              <dd className="tabular-nums font-medium text-[#0B1120] dark:text-white">
                {confirmation.itemCount}
              </dd>
            </div>
            <div className="flex justify-between gap-4 border-t border-slate-200 pt-2.5 dark:border-slate-800">
              <dt className="font-semibold text-[#0B1120] dark:text-white">Sample total</dt>
              <dd className="tabular-nums font-semibold text-[#0B1120] dark:text-white">
                {formatINR(confirmation.total)}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Return to Shop
            </Link>
            <Link
              to="/"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-[#0B1120] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-white dark:hover:bg-slate-800"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          Demo Checkout
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Order review &amp; demo form
        </h1>
      </div>

      {/* Prominent Demo Notice */}
      <div
        role="note"
        className="mt-6 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-[#0B1120] dark:border-blue-900/70 dark:bg-blue-950/40 dark:text-blue-100"
      >
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Demonstration only:</strong> Do not enter real sensitive information. This form
          never collects card numbers, UPI IDs, bank details, or passwords, and processes zero
          payments.
        </p>
      </div>

      {cart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            No items to check out
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Add at least one gadget to your cart before previewing the demo checkout form.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Browse Catalog <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0F172A]">
              <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-white">
                Sample recipient details
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Use placeholder values to preview the confirmation screen.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="demo-name" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                    Full name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Sample Buyer"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="demo-email" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                    Email address (demo)
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@example.com"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="demo-city" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                    City
                  </label>
                  <input
                    id="demo-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>

                <div>
                  <label htmlFor="demo-pin" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                    PIN / Postal code
                  </label>
                  <input
                    id="demo-pin"
                    type="text"
                    required
                    inputMode="numeric"
                    pattern="[0-9A-Za-z -]{4,10}"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="560001"
                    className="tabular-nums h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="demo-note" className="mb-1.5 block text-sm font-medium text-[#0B1120] dark:text-slate-200">
                    Delivery note (optional)
                  </label>
                  <textarea
                    id="demo-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note for this demo preview"
                    className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
                  />
                </div>
              </div>

              <p className="mt-5 text-xs text-slate-500 dark:text-slate-400">
                Payment step intentionally omitted in this static demo. No card, UPI, or password
                inputs are rendered.
              </p>

              <button
                type="submit"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:w-auto"
              >
                Place Demo Order <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0F172A]">
              <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-white">
                Order summary <span className="tabular-nums text-sm font-normal text-slate-500">({cartCount})</span>
              </h2>

              <ul className="mt-5 divide-y divide-slate-200 dark:divide-slate-800">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  return (
                    <li
                      key={`${item.productId}-${item.selectedColor}`}
                      className="flex items-center gap-3.5 py-3.5"
                    >
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-white dark:bg-[#131C31]">
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-full w-full object-cover"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#0B1120] dark:text-white">
                          {product.name}
                        </p>
                        <p className="tabular-nums text-xs text-slate-500 dark:text-slate-400">
                          {item.selectedColor} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="tabular-nums text-sm font-semibold text-[#0B1120] dark:text-white">
                        {formatINR(product.price * item.quantity)}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-sm dark:border-slate-800">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums font-medium text-[#0B1120] dark:text-white">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <dt>Estimated shipping</dt>
                  <dd className="tabular-nums font-medium text-[#0B1120] dark:text-white">
                    {shipping === 0 ? 'Free' : formatINR(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-semibold text-[#0B1120] dark:border-slate-800 dark:text-white">
                  <dt>Total (sample)</dt>
                  <dd className="tabular-nums">{formatINR(total)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

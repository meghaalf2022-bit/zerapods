import {ArrowRight, Minus, Plus, ShoppingBag, Trash2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {getProductById} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {FREE_SHIPPING_THRESHOLD, formatINR} from '../utils/format';

export function CartPage() {
  useDocumentTitle('Shopping Cart – Zerapods', 'Review items saved in your Zerapods shopping cart.');
  const {cart, cartCount, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart} = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
            Shopping Cart
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            <span className="tabular-nums">{cartCount}</span> {cartCount === 1 ? 'item' : 'items'} saved locally in your browser.
          </p>
        </div>

        {cart.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-slate-500 transition-colors hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400"
          >
            Clear cart
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-400">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            Your cart is currently empty
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Explore our earbuds, smartwatches, speakers, chargers, power banks, and accessories.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Browse Catalog <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#0F172A]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li
                    key={`${item.productId}-${item.selectedColor}`}
                    className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-32 dark:bg-[#131C31]"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {product.category} · {item.selectedColor}
                      </p>
                      <Link
                        to={`/product/${product.id}`}
                        className="font-display mt-0.5 block text-base font-semibold text-[#0B1120] hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
                      >
                        {product.name}
                      </Link>
                      <p className="tabular-nums mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {formatINR(product.price)} each
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                      <p className="tabular-nums font-display text-base font-semibold text-[#0B1120] dark:text-white">
                        {formatINR(product.price * item.quantity)}
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.selectedColor, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-9 w-9 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums w-8 text-center text-sm font-semibold text-[#0B1120] dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.selectedColor, item.quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-9 w-9 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.selectedColor)}
                          aria-label={`Remove ${product.name}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-600 dark:hover:bg-slate-800 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#0F172A]">
              <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-white">
                Order summary
              </h2>

              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {remainingForFreeShipping === 0
                  ? 'Free demo shipping applied on orders of ₹2,999 or more.'
                  : `Add ${formatINR(remainingForFreeShipping)} more for free demo shipping.`}
              </p>

              <dl className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm dark:border-slate-800">
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums font-medium text-[#0B1120] dark:text-white">
                    {formatINR(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300">
                  <dt>Demo shipping</dt>
                  <dd className="tabular-nums font-medium text-[#0B1120] dark:text-white">
                    {shipping === 0 ? 'Free' : formatINR(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-semibold text-[#0B1120] dark:border-slate-800 dark:text-white">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatINR(total)}</dd>
                </div>
              </dl>

              <Link
                to="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Proceed to Demo Checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/shop"
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1120] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-white dark:hover:bg-slate-800"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

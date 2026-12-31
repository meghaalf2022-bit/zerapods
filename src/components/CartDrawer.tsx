import {ArrowRight, Minus, Plus, ShoppingBag, Trash2, X} from 'lucide-react';
import {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {getProductById} from '../data/products';
import {FREE_SHIPPING_THRESHOLD, formatINR} from '../utils/format';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    shipping,
    total,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!isCartDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCartDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isCartDrawerOpen, closeCartDrawer]);

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
    >
      <div
        className="animate-fade-in fixed inset-0 bg-[#070B14]/60 backdrop-blur-[2px]"
        onClick={closeCartDrawer}
        aria-hidden="true"
      />

      <aside className="animate-slide-in-right relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:bg-[#0B1120]">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-white">
            Your Cart <span className="tabular-nums text-sm font-normal text-slate-500">({cartCount})</span>
          </h2>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0B1120] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#131C31] dark:text-slate-300">
            {remainingForFreeShipping === 0 ? (
              <p>Complimentary standard shipping unlocked (demo rule).</p>
            ) : (
              <p>
                Add <span className="tabular-nums font-semibold text-[#0B1120] dark:text-white">{formatINR(remainingForFreeShipping)}</span> more for free demo shipping.
              </p>
            )}
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-[#2563EB] transition-transform duration-300 origin-left"
                style={{
                  transform: `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})`,
                }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="font-display text-base font-semibold text-[#0B1120] dark:text-white">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-[240px] text-sm text-slate-500 dark:text-slate-400">
                Browse the catalog to add earbuds, watches, speakers, or power gear.
              </p>
              <Link
                to="/shop"
                onClick={closeCartDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Explore Shop
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200 dark:divide-slate-800">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                return (
                  <li key={`${item.productId}-${item.selectedColor}`} className="flex gap-4 py-4">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={closeCartDrawer}
                      className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800"
                    >
                      <img
                        src={product.image}
                        alt={product.imageAlt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/product/${product.id}`}
                            onClick={closeCartDrawer}
                            className="font-display block truncate text-sm font-semibold text-[#0B1120] hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {item.selectedColor}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.selectedColor)}
                          aria-label={`Remove ${product.name}`}
                          className="rounded p-1 text-slate-400 transition-colors hover:text-red-600 dark:hover:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.selectedColor, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#0B1120] dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.selectedColor, item.quantity + 1)}
                            aria-label={`Increase quantity of ${product.name}`}
                            className="flex h-8 w-8 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <p className="tabular-nums text-sm font-semibold text-[#0B1120] dark:text-white">
                          {formatINR(product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-[#131C31]">
            <dl className="space-y-2 text-sm">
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
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-semibold text-[#0B1120] dark:border-slate-700 dark:text-white">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatINR(total)}</dd>
              </div>
            </dl>
            <div className="mt-5 grid grid-cols-1 gap-2.5">
              <Link
                to="/checkout"
                onClick={closeCartDrawer}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Demo Checkout <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cart"
                onClick={closeCartDrawer}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-[#0B1120] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1120] dark:text-white dark:hover:bg-slate-800"
              >
                View Full Cart
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

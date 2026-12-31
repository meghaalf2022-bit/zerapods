import {ArrowRight, Heart, ShoppingBag, Trash2} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {getProductById} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {formatINR} from '../utils/format';

export function WishlistPage() {
  useDocumentTitle('Wishlist – Zerapods', 'View products saved to your Zerapods wishlist.');
  const {wishlist, toggleWishlist, addToCart} = useStore();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Wishlist
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          <span className="tabular-nums">{items.length}</span> saved {items.length === 1 ? 'item' : 'items'} stored locally in your browser.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-slate-500 shadow-sm dark:bg-slate-800 dark:text-slate-400">
            <Heart className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#0B1120] dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Tap the heart icon on any product to keep a quick list of favourites here.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Explore Shop <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0F172A]"
            >
              <Link
                to={`/product/${product.id}`}
                className="aspect-[5/4] overflow-hidden bg-slate-100 dark:bg-[#131C31]"
              >
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs text-slate-500 dark:text-slate-400">{product.category}</p>
                <h2 className="font-display mt-1 text-base font-semibold text-[#0B1120] dark:text-white">
                  <Link
                    to={`/product/${product.id}`}
                    className="hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                  >
                    {product.name}
                  </Link>
                </h2>
                <p className="tabular-nums font-display mt-2 text-base font-semibold text-[#0B1120] dark:text-white">
                  {formatINR(product.price)}
                </p>

                <div className="mt-5 flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, 1, product.finish)}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B1120] px-3 text-xs font-medium text-white transition-colors hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    Move to Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-red-300 hover:text-red-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

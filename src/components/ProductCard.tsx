import {Heart, ShoppingBag} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import type {Product} from '../types/product';
import {formatINR} from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({product}: ProductCardProps) {
  const {addToCart, toggleWishlist, isWishlisted} = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5 dark:border-slate-800 dark:bg-[#0F172A] dark:hover:border-slate-700 dark:hover:shadow-black/30">
      <div className="relative aspect-[5/4] overflow-hidden bg-slate-100 dark:bg-[#131C31]">
        <Link
          to={`/product/${product.id}`}
          className="block h-full w-full"
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm backdrop-blur-sm transition-colors duration-150 hover:text-[#2563EB] dark:bg-[#0B1120]/85 dark:text-slate-300 dark:hover:text-[#60A5FA] ${
            saved ? '!text-[#2563EB] dark:!text-[#60A5FA]' : ''
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>{product.category}</span>
          {product.isNew && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">New</span>
            </>
          )}
        </div>

        <h3 className="font-display mt-1.5 text-base font-semibold text-[#0B1120] dark:text-white">
          <Link
            to={`/product/${product.id}`}
            className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 pt-1">
          <p className="tabular-nums font-display text-base font-semibold text-[#0B1120] dark:text-white">
            {formatINR(product.price)}
          </p>
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, product.finish)}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0B1120] px-3.5 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2563EB] whitespace-nowrap shrink-0 dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </article>
  );
}

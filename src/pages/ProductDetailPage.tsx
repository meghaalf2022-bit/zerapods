import {ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {ProductGallery} from '../components/ProductGallery';
import {useStore} from '../context/StoreContext';
import {getProductById, getRelatedProducts} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import {formatINR} from '../utils/format';

export function ProductDetailPage() {
  const {id} = useParams<{id: string}>();
  const product = id ? getProductById(id) : undefined;
  const {addToCart, toggleWishlist, isWishlisted} = useStore();

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.finish ?? '');

  useEffect(() => {
    setQuantity(1);
    setSelectedColor(product?.finish ?? '');
  }, [product?.id, product?.finish]);

  useDocumentTitle(
    product ? `${product.name} – Zerapods` : 'Product Not Found – Zerapods',
    product?.shortDescription ?? 'Browse Zerapods electronic gadgets.'
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold text-[#0B1120] dark:text-white">
          Product not found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          We couldn’t find that item in the Zerapods sample catalog.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Shop
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link to="/" className="hover:text-[#0B1120] dark:hover:text-white">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" className="hover:text-[#0B1120] dark:hover:text-white">
          Shop
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#0B1120] dark:hover:text-white"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#0B1120] dark:text-white">{product.name}</span>
      </nav>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <ProductGallery product={product} />
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.inStock ? 'In stock (demo)' : 'Out of stock'}</span>
            {product.isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#2563EB] dark:text-[#60A5FA]">New Arrival</span>
              </>
            )}
          </div>

          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
            {product.name}
          </h1>

          <p className="tabular-nums font-display mt-4 text-2xl font-semibold text-[#0B1120] dark:text-white">
            {formatINR(product.price)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Demo catalog price in Indian rupees
          </p>

          <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {product.description}
          </p>

          {/* Finish / Color Option Selector */}
          <div className="mt-7">
            <p className="text-xs font-semibold text-[#0B1120] dark:text-white">
              Finish: <span className="font-normal text-slate-600 dark:text-slate-400">{selectedColor}</span>
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.colorOptions.map((color) => {
                const active = color === selectedColor;
                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-pressed={active}
                    className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-blue-950/60 dark:text-blue-200'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {color}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 w-fit items-center rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-[#0F172A]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-full w-11 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums w-10 text-center text-sm font-semibold text-[#0B1120] dark:text-white">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="flex h-full w-11 items-center justify-center text-slate-600 hover:text-[#0B1120] dark:text-slate-300 dark:hover:text-white"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product.id, quantity, selectedColor, true)}
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={saved}
              className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                saved
                  ? 'border-[#2563EB] bg-blue-50 text-[#2563EB] dark:border-[#60A5FA] dark:bg-blue-950/60 dark:text-[#60A5FA]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-[#0F172A] dark:text-slate-300'
              }`}
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Highlights */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <h2 className="font-display text-sm font-semibold text-[#0B1120] dark:text-white">
              Key highlights
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* In the box */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-800">
            <h2 className="font-display text-sm font-semibold text-[#0B1120] dark:text-white">
              In the box
            </h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {product.inTheBox.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Specifications Table */}
      <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-white">
          Technical specifications
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
          <dl className="divide-y divide-slate-200 dark:divide-slate-800">
            <div className="grid grid-cols-1 gap-1 bg-white px-5 py-4 sm:grid-cols-3 sm:gap-4 dark:bg-[#0F172A]">
              <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">Dimensions</dt>
              <dd className="tabular-nums text-sm font-medium text-[#0B1120] sm:col-span-2 dark:text-white">
                {product.dimensions}
              </dd>
            </div>
            {product.specs.map((spec, idx) => (
              <div
                key={spec.label}
                className={`grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-3 sm:gap-4 ${
                  idx % 2 === 0
                    ? 'bg-slate-50/70 dark:bg-[#0B1120]'
                    : 'bg-white dark:bg-[#0F172A]'
                }`}
              >
                <dt className="text-sm font-medium text-slate-500 dark:text-slate-400">{spec.label}</dt>
                <dd className="tabular-nums text-sm font-medium text-[#0B1120] sm:col-span-2 dark:text-white">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16 border-t border-slate-200 pt-12 dark:border-slate-800">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1120] dark:text-white">
            Related products
          </h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap dark:text-[#60A5FA]"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

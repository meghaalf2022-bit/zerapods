import {RotateCcw, Search, SlidersHorizontal, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ProductCard} from '../components/ProductCard';
import {PRODUCT_CATEGORIES, PRODUCTS} from '../data/products';
import {useDocumentTitle} from '../hooks/useDocumentTitle';
import type {ProductCategory, SortOption} from '../types/product';
import {formatINR} from '../utils/format';

const MAX_CATALOG_PRICE = 8000;

export function ShopPage() {
  useDocumentTitle(
    'Shop All Gadgets – Zerapods',
    'Filter and search Zerapods earbuds, smartwatches, speakers, chargers, power banks, and accessories by category and price.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as ProductCategory | null;
  const initialSort = (searchParams.get('sort') as SortOption | null) ?? 'featured';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'All'>(
    initialCategory && PRODUCT_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [sortBy, setSortBy] = useState<SortOption>(
    ['featured', 'price-asc', 'price-desc', 'name-asc', 'newest'].includes(initialSort)
      ? initialSort
      : 'featured'
  );

  const handleCategoryChange = (category: ProductCategory | 'All') => {
    setSelectedCategory(category);
    const next = new URLSearchParams(searchParams);
    if (category === 'All') {
      next.delete('category');
    } else {
      next.set('category', category);
    }
    setSearchParams(next, {replace: true});
  };

  const handleSortChange = (nextSort: SortOption) => {
    setSortBy(nextSort);
    const next = new URLSearchParams(searchParams);
    if (nextSort === 'featured') {
      next.delete('sort');
    } else {
      next.set('sort', nextSort);
    }
    setSearchParams(next, {replace: true});
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(MAX_CATALOG_PRICE);
    setSortBy('featured');
    setSearchParams({}, {replace: true});
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (product.price > maxPrice) return false;
      if (q) {
        const hay = `${product.name} ${product.category} ${product.shortDescription} ${product.finish}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || Number(b.featured) - Number(a.featured));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.isNew) - Number(a.isNew));
        break;
    }
    return sorted;
  }, [searchQuery, selectedCategory, maxPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'All' || maxPrice < MAX_CATALOG_PRICE;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
          Shop Zerapods
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          Browse our full sample catalog of 16 electronic gadgets across six categories.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 space-y-5">
        {/* Category Segmented Filter */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by category"
        >
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            aria-pressed={selectedCategory === 'All'}
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-[#0B1120] text-white dark:bg-[#2563EB]'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#131C31] dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((category) => {
            const count = PRODUCTS.filter((p) => p.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                aria-pressed={active}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#0B1120] text-white dark:bg-[#2563EB]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#131C31] dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {category} <span className="tabular-nums opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Search, Price Range & Sort */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 md:grid-cols-12 md:items-center dark:border-slate-800 dark:bg-[#0F172A]">
          <div className="relative md:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="shop-search" className="sr-only">
              Search products
            </label>
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search earbuds, GaN chargers, speakers..."
              className="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-9 text-sm text-[#0B1120] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-4">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
              <label htmlFor="price-range" className="inline-flex items-center gap-1.5 font-medium">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                Max price
              </label>
              <span className="tabular-nums font-semibold text-[#0B1120] dark:text-white">
                {formatINR(maxPrice)}
              </span>
            </div>
            <input
              id="price-range"
              type="range"
              min={1000}
              max={MAX_CATALOG_PRICE}
              step={250}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-[#2563EB]"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as SortOption)}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-[#0B1120] focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#0B1120] dark:text-white"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest first</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#0B1120] dark:text-white">{filteredProducts.length}</span> of {PRODUCTS.length} products
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#60A5FA]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-[#0F172A]">
          <h2 className="font-display text-lg font-semibold text-[#0B1120] dark:text-white">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Try clearing your search term, raising the max price filter, or choosing All categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

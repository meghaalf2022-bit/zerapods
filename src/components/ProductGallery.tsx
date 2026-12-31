import {useState} from 'react';
import type {Product} from '../types/product';

interface ProductGalleryProps {
  product: Product;
}

interface GalleryView {
  id: 'studio' | 'midnight' | 'detail';
  label: string;
  caption: string;
}

const VIEWS: GalleryView[] = [
  {id: 'studio', label: 'Studio View', caption: 'Standard front elevation illustration'},
  {id: 'midnight', label: 'Dark Stage', caption: 'High-contrast low-light finish preview'},
  {id: 'detail', label: 'Detail Crop', caption: 'Close-up silhouette and port geometry'},
];

export function ProductGallery({product}: ProductGalleryProps) {
  const [activeView, setActiveView] = useState<GalleryView['id']>('studio');
  const current = VIEWS.find((v) => v.id === activeView) ?? VIEWS[0];

  return (
    <div className="space-y-4">
      <div
        className={`relative aspect-[5/4] overflow-hidden rounded-2xl border transition-colors duration-200 ${
          activeView === 'midnight'
            ? 'border-slate-800 bg-[#0B1120]'
            : 'border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#131C31]'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.imageAlt} — ${current.label}`}
          className={`h-full w-full object-cover transition-all duration-300 ease-out ${
            activeView === 'detail' ? 'scale-[1.32]' : 'scale-100'
          } ${activeView === 'midnight' ? 'brightness-[0.88] contrast-[1.08] saturate-[1.15]' : ''}`}
          decoding="async"
        />
        {activeView === 'midnight' && (
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#070B14]/45 via-transparent to-[#2563EB]/15"
            aria-hidden="true"
          />
        )}
        <div className="absolute bottom-3 left-3 rounded-lg bg-[#0B1120]/80 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-sm">
          {current.label} · {product.dimensions}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3" role="tablist" aria-label="Product image views">
        {VIEWS.map((view) => {
          const isSelected = view.id === activeView;
          return (
            <button
              key={view.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveView(view.id)}
              className={`group overflow-hidden rounded-xl border text-left transition-all ${
                isSelected
                  ? 'border-[#2563EB] ring-2 ring-[#2563EB]/25 dark:border-[#60A5FA]'
                  : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
              }`}
            >
              <div
                className={`relative aspect-[5/3] overflow-hidden ${
                  view.id === 'midnight' ? 'bg-[#0B1120]' : 'bg-slate-100 dark:bg-[#131C31]'
                }`}
              >
                <img
                  src={product.image}
                  alt=""
                  aria-hidden="true"
                  className={`h-full w-full object-cover ${
                    view.id === 'detail' ? 'scale-[1.32]' : ''
                  } ${view.id === 'midnight' ? 'brightness-[0.88] contrast-[1.08]' : ''}`}
                />
              </div>
              <p className="bg-white px-2.5 py-2 text-xs font-medium text-slate-700 dark:bg-[#0F172A] dark:text-slate-300">
                {view.label}
              </p>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">{current.caption}</p>
    </div>
  );
}

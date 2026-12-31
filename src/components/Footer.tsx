import {Link} from 'react-router-dom';
import {PRODUCT_CATEGORIES} from '../data/products';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              to="/"
              className="font-display inline-block text-xl font-bold tracking-tight text-[#0B1120] dark:text-white"
            >
              Zerapods
            </Link>
            <p className="max-w-xs text-sm leading-relaxed">
              Modern audio gear, wearables, speakers, chargers, power banks, and everyday carry
              accessories. Static demonstration storefront.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500">
              Placeholder Contact: hello@example.com
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-[#0B1120] dark:text-white">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-[#0B1120] dark:text-white">
              Storefront
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  Demo Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-semibold text-[#0B1120] dark:text-white">
              Company &amp; Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  About Zerapods
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  Contact (Placeholder)
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-returns"
                  className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                >
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Zerapods · Demo catalog with placeholder policies and contact details.</p>
          <p>Client-side only · Prices shown in Indian rupees (₹)</p>
        </div>
      </div>
    </footer>
  );
}

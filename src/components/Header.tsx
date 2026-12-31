import {Heart, Menu, Moon, ShoppingBag, Sun, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link, NavLink, useLocation} from 'react-router-dom';
import {useStore} from '../context/StoreContext';
import {useTheme} from '../context/ThemeContext';

const NAV_LINKS = [
  {to: '/', label: 'Home', end: true},
  {to: '/shop', label: 'Shop', end: false},
  {to: '/about', label: 'About', end: false},
  {to: '/faq', label: 'FAQ', end: false},
  {to: '/contact', label: 'Contact', end: false},
];

export function Header() {
  const {theme, toggleTheme} = useTheme();
  const {cartCount, wishlistCount, openCartDrawer} = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070B14]/95">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-tight text-[#0B1120] whitespace-nowrap shrink-0 dark:text-white"
        >
          Zerapods
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({isActive}) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#0B1120] dark:hover:text-white ${
                  isActive
                    ? 'text-[#2563EB] dark:text-[#60A5FA] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#2563EB] dark:after:bg-[#60A5FA]'
                    : ''
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Utility & shopping actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} items)`}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors duration-150 hover:bg-slate-100 hover:text-[#0B1120] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="tabular-nums absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#2563EB] px-1 text-[10px] font-semibold leading-none text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCartDrawer}
            aria-label={`Open shopping cart (${cartCount} items)`}
            className="relative inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-[#0B1120] px-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1E293B] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8]"
          >
            <ShoppingBag className="h-[17px] w-[17px]" />
            <span className="hidden sm:inline whitespace-nowrap">Cart</span>
            <span className="tabular-nums text-xs font-semibold text-blue-200 dark:text-blue-100">
              ({cartCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 md:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-b border-slate-200 bg-white px-4 pb-5 pt-2 shadow-lg md:hidden dark:border-slate-800 dark:bg-[#0B1120]"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({isActive}) =>
                  `rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#60A5FA]'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="my-2 border-t border-slate-200 dark:border-slate-800" />
            <Link
              to="/wishlist"
              className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Wishlist ({wishlistCount})
            </Link>
            <Link
              to="/cart"
              className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Full Cart ({cartCount})
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

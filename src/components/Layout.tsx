import {useEffect} from 'react';
import {Outlet, useLocation} from 'react-router-dom';
import {CartDrawer} from './CartDrawer';
import {Footer} from './Footer';
import {Header} from './Header';
import {Toast} from './Toast';

export function Layout() {
  const {pathname} = useLocation();

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'auto'});
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B1120] transition-colors duration-150 dark:bg-[#070B14] dark:text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
}

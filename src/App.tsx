import React, { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import type { PerfumeCategory, Product, Route } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { ToastContainer } from './components/ToastContainer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { TesterBoxesPage } from './pages/TesterBoxesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const VALID_ROUTES: Route[] = ['home', 'shop', 'testers', 'checkout', 'about', 'contact', 'admin'];

function getRouteFromHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_ROUTES.includes(hash as Route) ? (hash as Route) : 'home';
}

const AppShell: React.FC = () => {
  const { setPreferredAdminTab, setPendingAdminAction } = useStore();
  const [route, setRoute] = useState<Route>(() => getRouteFromHash());
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: Route) => {
    setRoute(nextRoute);
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openManageProducts = () => {
    setPreferredAdminTab('products');
    setPendingAdminAction({ type: 'none' });
    navigate('admin');
  };

  const openAddProduct = (category?: PerfumeCategory) => {
    setPreferredAdminTab('products');
    setPendingAdminAction({ type: 'add-product', category });
    navigate('admin');
  };

  const openEditProduct = (productId: string) => {
    setInspectedProduct(null);
    setPreferredAdminTab('products');
    setPendingAdminAction({ type: 'edit-product', productId });
    navigate('admin');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-[#F5F2EA]">
      <Navbar route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onInspectProduct={setInspectedProduct}
            onManageProducts={openManageProducts}
            onAddProduct={() => openAddProduct()}
          />
        )}
        {route === 'shop' && (
          <ShopPage
            onInspectProduct={setInspectedProduct}
            onNavigateTesters={() => navigate('testers')}
            onManageProducts={openManageProducts}
            onAddProduct={() => openAddProduct()}
          />
        )}
        {route === 'testers' && (
          <TesterBoxesPage
            onNavigate={navigate}
            onManageProducts={() => openAddProduct('Testers')}
            onInspectProduct={setInspectedProduct}
          />
        )}
        {route === 'checkout' && <CheckoutPage onNavigate={navigate} />}
        {route === 'about' && <AboutPage onNavigate={navigate} />}
        {route === 'contact' && <ContactPage />}
        {route === 'admin' && <AdminPage />}
      </main>

      <Footer onNavigate={navigate} onManageProducts={openManageProducts} />

      <ProductModal
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onEditProduct={openEditProduct}
      />

      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}

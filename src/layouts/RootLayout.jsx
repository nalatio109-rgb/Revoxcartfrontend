import React, { useState, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileDrawer } from './MobileDrawer';
import { QuickContactWidget } from './QuickContactWidget';
import { ConsultationModal } from './ConsultationModal';
import { CartToast } from '../components/cart/CartToast';
import { CartFlyLayer } from '../components/cart/CartFlyLayer';

const getRouteOrder = (pathname) => {
  if (pathname === '/') return 0;
  if (pathname.startsWith('/san-pham')) return 1;
  if (pathname.startsWith('/gioi-thieu')) return 2;
  if (pathname.startsWith('/kien-thuc')) return 3;
  if (pathname.startsWith('/lien-he')) return 4;
  return 5;
};

export const RootLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Determine horizontal slide direction based on navbar tab order
  const prevPathRef = useRef(location.pathname);
  const prevOrderRef = useRef(getRouteOrder(location.pathname));
  const slideDirRef = useRef('none');

  if (location.pathname !== prevPathRef.current) {
    const nextOrder = getRouteOrder(location.pathname);
    slideDirRef.current = nextOrder >= prevOrderRef.current ? 'right' : 'left';
    prevPathRef.current = location.pathname;
    prevOrderRef.current = nextOrder;
  }

  // Scroll to top automatically when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const handleOpenConsultation = (product = null) => {
    setSelectedProductForModal(product);
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
    setSelectedProductForModal(null);
  };

  const pageSlideClass =
    slideDirRef.current === 'right'
      ? 'revox-page-enter-right'
      : slideDirRef.current === 'left'
      ? 'revox-page-enter-left'
      : '';

  return (
    <div className="min-h-screen w-full overflow-x-clip flex flex-col bg-white text-revox-dark">
      {/* Navigation Header */}
      <Navbar
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Main Page Content: overflow-x-clip keeps sticky working while clipping horizontal page slide */}
      <main className={`flex-1 overflow-x-clip ${isHome ? 'pt-0' : 'pt-20 sm:pt-24'}`}>
        <div key={location.pathname} className={pageSlideClass}>
          <Outlet context={{ onOpenConsultation: handleOpenConsultation }} />
        </div>
      </main>

      {/* Rich 4-Column Footer */}
      <Footer onOpenConsultation={() => handleOpenConsultation()} />

      {/* Floating Action Buttons */}
      <QuickContactWidget onOpenConsultation={() => handleOpenConsultation()} />

      {/* Global Consultation & Quote Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={handleCloseConsultation}
        defaultProduct={selectedProductForModal}
      />

      {/* Global Shopping Cart Fly Animation & Toast */}
      <CartFlyLayer />
      <CartToast />
    </div>
  );
};

export default RootLayout;

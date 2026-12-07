import { useState, useEffect, useMemo, useCallback } from 'react';
import { apiService } from '../services/apiService';

/**
 * Shared React hook providing live-synced REVOX products catalogue.
 * Automatically updates across Admin and Storefront whenever products are added, edited, deleted, or reset.
 */
export const useProducts = () => {
  const [products, setProducts] = useState(() => apiService.getProductsSync());
  const [loading, setLoading] = useState(false);

  const refreshProducts = useCallback(async () => {
    setLoading(true);
    try {
      const list = await apiService.getProducts();
      setProducts(list);
    } catch (err) {
      console.warn('[useProducts] refresh failed:', err.message);
      setProducts(apiService.getProductsSync());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiService.getProducts().then((list) => {
      if (active && Array.isArray(list)) {
        setProducts(list);
      }
    });

    const handleSync = () => {
      setProducts(apiService.getProductsSync());
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === 'revox_dynamic_products') {
        setProducts(apiService.getProductsSync());
      }
    };

    window.addEventListener('revox:products-updated', handleSync);
    window.addEventListener('storage', handleStorage);

    return () => {
      active = false;
      window.removeEventListener('revox:products-updated', handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const categories = useMemo(
    () => apiService.getDynamicCategories(products),
    [products]
  );

  return {
    products,
    categories,
    loading,
    refreshProducts
  };
};

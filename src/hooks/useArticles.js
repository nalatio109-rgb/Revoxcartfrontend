import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/apiService';

/**
 * Shared React hook providing live-synced REVOX blog / knowledge articles.
 * Automatically updates across Admin and Storefront whenever articles are added, edited, or deleted.
 */
export const useArticles = () => {
  const [articles, setArticles] = useState(() => apiService.getArticlesSync());
  const [loading, setLoading] = useState(false);

  const refreshArticles = useCallback(async () => {
    setLoading(true);
    try {
      const list = await apiService.getArticles();
      setArticles(list);
    } catch (err) {
      console.warn('[useArticles] refresh failed:', err.message);
      setArticles(apiService.getArticlesSync());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    apiService.getArticles().then((list) => {
      if (active && Array.isArray(list)) {
        setArticles(list);
      }
    });

    const handleSync = () => {
      setArticles(apiService.getArticlesSync());
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === 'revox_dynamic_articles') {
        setArticles(apiService.getArticlesSync());
      }
    };

    window.addEventListener('revox:articles-updated', handleSync);
    window.addEventListener('storage', handleStorage);

    return () => {
      active = false;
      window.removeEventListener('revox:articles-updated', handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return {
    articles,
    loading,
    refreshArticles
  };
};

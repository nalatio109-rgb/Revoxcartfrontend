import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/apiService';

export const useReviews = () => {
  const [reviews, setReviews] = useState(() => apiService.getReviewsSync());
  const [isLoading, setIsLoading] = useState(true);

  const refreshReviews = useCallback(async () => {
    setIsLoading(true);
    try {
      const latest = await apiService.getReviews();
      setReviews(Array.isArray(latest) ? latest : []);
      return latest;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshReviews();

    const handleLocalUpdate = () => {
      setReviews(apiService.getReviewsSync());
    };

    const handleStorage = (e) => {
      if (e.key === 'revox_customer_reviews') {
        setReviews(apiService.getReviewsSync());
        refreshReviews();
      }
    };

    const handleFocus = () => {
      refreshReviews();
    };

    window.addEventListener('revox:reviews-updated', handleLocalUpdate);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('revox:reviews-updated', handleLocalUpdate);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
    };
  }, [refreshReviews]);

  return {
    reviews,
    setReviews,
    isLoading,
    refreshReviews
  };
};

export default useReviews;

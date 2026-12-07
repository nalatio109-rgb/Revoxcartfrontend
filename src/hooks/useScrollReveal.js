import { useEffect, useRef, useState } from 'react';

/**
 * Hook theo dõi phần tử khi cuộn vào viewport
 * Hỗ trợ hiệu ứng lặp lại khi người dùng cuộn qua rồi cuộn lại xem tiếp (triggerOnce: false)
 */
export function useScrollReveal(options = {}) {
  const {
    threshold = 0.05,
    rootMargin = '0px 0px -30px 0px',
    triggerOnce = false // Mặc định lặp lại hiệu ứng mỗi khi lướt tới
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        if (triggerOnce) {
          observer.unobserve(entry.target);
        }
      } else {
        if (!triggerOnce) {
          setIsVisible(false);
        }
      }
    }, {
      threshold,
      rootMargin
    });

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, isVisible];
}

export default useScrollReveal;

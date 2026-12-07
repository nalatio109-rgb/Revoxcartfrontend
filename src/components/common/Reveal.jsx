import React from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const Reveal = ({
  children,
  variant = 'fade-up', // 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'fade'
  delay = 0, // in ms
  duration = 700, // in ms
  className = '',
  as: Component = 'div',
  threshold = 0.05,
  triggerOnce = false, // Lặp lại chuyển động mỗi khi lướt tới
  ...props
}) => {
  const [ref, isVisible] = useScrollReveal({ threshold, triggerOnce });

  const getVariantStyles = () => {
    switch (variant) {
      case 'fade-up':
        return isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10 pointer-events-none';
      case 'fade-down':
        return isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 -translate-y-10 pointer-events-none';
      case 'fade-left':
        return isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 -translate-x-12 sm:-translate-x-16 pointer-events-none';
      case 'fade-right':
        return isVisible 
          ? 'opacity-100 translate-x-0' 
          : 'opacity-0 translate-x-12 sm:translate-x-16 pointer-events-none';
      case 'zoom-in':
        return isVisible 
          ? 'opacity-100 scale-100' 
          : 'opacity-0 scale-95 pointer-events-none';
      case 'fade':
      default:
        return isVisible 
          ? 'opacity-100' 
          : 'opacity-0 pointer-events-none';
    }
  };

  return (
    <Component
      ref={ref}
      className={`transform transition-all will-change-[transform,opacity] ${getVariantStyles()} ${className}`}
      style={{
        transitionDuration: isVisible ? `${duration}ms` : '200ms',
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      {...props}
    >
      {children}
    </Component>
  );
};

/**
 * Component hỗ trợ hiệu ứng hiển thị so le (stagger) cho danh sách hoặc lưới
 * Lặp lại hiệu ứng mỗi khi lướt tới hoặc lướt qua rồi lướt lại
 */
export const StaggerContainer = ({
  children,
  staggerDelay = 120, // delay giữa các phần tử (ms)
  variant = 'fade-up',
  className = '',
  as: Component = 'div',
  threshold = 0.05,
  triggerOnce = false, // Lặp lại khi cuộn lại
  ...props
}) => {
  const [ref, isVisible] = useScrollReveal({ threshold, triggerOnce });

  return (
    <Component ref={ref} className={className} {...props}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;

        const delay = index * staggerDelay;

        const getChildStyles = () => {
          switch (variant) {
            case 'fade-up':
              return isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8 pointer-events-none';
            case 'fade-down':
              return isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 -translate-y-8 pointer-events-none';
            case 'fade-left':
              return isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-8 pointer-events-none';
            case 'fade-right':
              return isVisible 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-8 pointer-events-none';
            case 'zoom-in':
              return isVisible 
                ? 'opacity-100 scale-100' 
                : 'opacity-0 scale-95 pointer-events-none';
            case 'fade':
            default:
              return isVisible 
                ? 'opacity-100' 
                : 'opacity-0 pointer-events-none';
          }
        };

        return (
          <div
            key={child.key || index}
            className={`transform transition-all will-change-[transform,opacity] ${getChildStyles()}`}
            style={{
              transitionDuration: isVisible ? '700ms' : '200ms',
              transitionDelay: isVisible ? `${delay}ms` : '0ms',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {child}
          </div>
        );
      })}
    </Component>
  );
};

export default Reveal;

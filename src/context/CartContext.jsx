import React, { createContext, useContext, useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { apiService } from '../services/apiService';

const CART_STORAGE_KEY = 'revox_shopping_cart';

const CartContext = createContext(null);

const buildCartKey = (productId, selectedColor) => {
  const colorCode = selectedColor?.code || selectedColor?.name || '';
  return colorCode ? `${productId}__${colorCode}` : String(productId);
};

const readStoredCart = () => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && item.productId && item.name)
      .map((item) => ({
        ...item,
        key: item.key || buildCartKey(item.productId, item.selectedColor),
        quantity: Math.max(1, Number(item.quantity) || 1),
        price: Number(item.price) > 0 ? Number(item.price) : 0
      }));
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => readStoredCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [flyingItems, setFlyingItems] = useState([]);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const toastTimerRef = useRef(null);
  const cartIconRef = useRef(null);

  // Persist cart to localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.warn('[REVOX Cart] Failed to save cart:', err.message);
    }
  }, [items]);

  // Sync cart item prices & metadata with latest product catalog
  useEffect(() => {
    let active = true;

    const syncCartWithProducts = (productList) => {
      if (!active || !Array.isArray(productList) || productList.length === 0) return;
      const byId = new Map();
      productList.forEach((p) => {
        if (p?.id) byId.set(p.id, p);
        if (p?._id) byId.set(p._id, p);
      });

      setItems((prev) => {
        let changed = false;
        const next = prev.map((item) => {
          const latest = byId.get(item.productId);
          if (!latest) return item;
          const latestPrice = Number(latest.price) > 0 ? Math.round(Number(latest.price)) : 0;
          const latestName = latest.name || item.name;
          const latestCode = latest.code || item.code;
          const latestCapacity = latest.specifications?.capacity || item.capacity;
          if (
            latestPrice !== item.price ||
            latestName !== item.name ||
            latestCode !== item.code ||
            latestCapacity !== item.capacity
          ) {
            changed = true;
            return {
              ...item,
              price: latestPrice,
              name: latestName,
              code: latestCode,
              capacity: latestCapacity
            };
          }
          return item;
        });
        return changed ? next : prev;
      });
    };

    syncCartWithProducts(apiService.getProductsSync());
    apiService.getProducts().then(syncCartWithProducts).catch(() => {});

    const handleProductsUpdated = () => {
      syncCartWithProducts(apiService.getProductsSync());
    };
    window.addEventListener('revox:products-updated', handleProductsUpdated);
    return () => {
      active = false;
      window.removeEventListener('revox:products-updated', handleProductsUpdated);
    };
  }, []);

  // Sync cart across browser tabs
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === CART_STORAGE_KEY) {
        setItems(readStoredCart());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((product, quantity = 1) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({
      id: Date.now(),
      name: product?.name || 'Sản phẩm REVOX',
      code: product?.code || '',
      imageUrl: product?.imageUrl || product?.image || '/images/products/home/revox-vpl-4kg-800.webp',
      quantity
    });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const toggleCart = useCallback(() => setIsCartOpen((prev) => !prev), []);

  const bumpCart = useCallback(() => {
    setCartBumpKey((prev) => prev + 1);
  }, []);

  const triggerFlyToCart = useCallback((product, sourceEl) => {
    if (typeof window === 'undefined') return;
    const targetEl = cartIconRef.current;
    if (!targetEl || !sourceEl) {
      bumpCart();
      return;
    }

    const sourceRect = sourceEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();

    const startX = sourceRect.left + sourceRect.width / 2;
    const startY = sourceRect.top + sourceRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    const imageUrl =
      (Array.isArray(product?.images) && product.images[0]) ||
      product?.imageUrl ||
      product?.image ||
      '/images/products/home/revox-vpl-4kg-800.webp';

    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setFlyingItems((prev) => [
      ...prev,
      { id, imageUrl, startX, startY, endX, endY }
    ]);
  }, [bumpCart]);

  const removeFlyingItem = useCallback((id) => {
    setFlyingItems((prev) => prev.filter((item) => item.id !== id));
    bumpCart();
  }, [bumpCart]);

  const addItem = useCallback(
    (product, options = {}) => {
      if (!product || !product.id) return;
      const qtyToAdd = Math.max(1, Number(options.quantity) || 1);
      const selectedColor = options.selectedColor
        ? {
            name: options.selectedColor.name || '',
            code: options.selectedColor.code || '',
            hex: options.selectedColor.hex || ''
          }
        : null;

      const key = buildCartKey(product.id, selectedColor);
      const imageUrl =
        (Array.isArray(product.images) && product.images[0]) ||
        product.imageUrl ||
        product.image ||
        '/images/products/home/revox-vpl-4kg-800.webp';

      const latestPrice = Number(product.price) > 0 ? Math.round(Number(product.price)) : 0;

      setItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex !== -1) {
          return prev.map((item, idx) =>
            idx === existingIndex
              ? {
                  ...item,
                  price: latestPrice > 0 ? latestPrice : item.price,
                  name: product.name || item.name,
                  code: product.code || item.code,
                  imageUrl,
                  quantity: item.quantity + qtyToAdd
                }
              : item
          );
        }
        return [
          {
            key,
            productId: product.id,
            code: product.code || '',
            name: product.name || 'Sản phẩm REVOX',
            category: product.category || 'leather',
            categoryName: product.categoryName || 'Sản phẩm REVOX',
            imageUrl,
            capacity: product.specifications?.capacity || '',
            selectedColor,
            price: latestPrice,
            quantity: qtyToAdd,
            addedAt: new Date().toISOString()
          },
          ...prev
        ];
      });

      if (options.sourceEl) {
        triggerFlyToCart(product, options.sourceEl);
      } else {
        bumpCart();
      }

      if (options.openDrawer) {
        setIsCartOpen(true);
      } else if (options.silent !== true) {
        showToast(product, qtyToAdd);
      }
    },
    [showToast, triggerFlyToCart, bumpCart]
  );

  const updateQuantity = useCallback((key, nextQuantity) => {
    const qty = Number(nextQuantity);
    if (!Number.isFinite(qty) || qty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(999, Math.floor(qty)) } : item
      )
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 1), 0),
    [items]
  );

  const hasPricedItems = useMemo(
    () => items.some((item) => Number(item.price) > 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      totalPrice,
      hasPricedItems,
      isCartOpen,
      toast,
      cartIconRef,
      flyingItems,
      cartBumpKey,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast,
      removeFlyingItem
    }),
    [
      items,
      totalItems,
      totalPrice,
      hasPricedItems,
      isCartOpen,
      toast,
      flyingItems,
      cartBumpKey,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      dismissToast,
      removeFlyingItem
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
};

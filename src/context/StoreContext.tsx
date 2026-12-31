import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {getProductById} from '../data/products';
import type {CartItem} from '../types/product';
import {calculateShipping} from '../utils/format';

interface ToastState {
  message: string;
  id: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  isCartDrawerOpen: boolean;
  toast: ToastState | null;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addToCart: (productId: string, quantity?: number, selectedColor?: string, openDrawer?: boolean) => void;
  removeFromCart: (productId: string, selectedColor: string) => void;
  updateQuantity: (productId: string, selectedColor: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  dismissToast: () => void;
}

const CART_KEY = 'zerapods-cart-v1';
const WISHLIST_KEY = 'zerapods-wishlist-v1';

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function loadCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item &&
        typeof item.productId === 'string' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        typeof item.selectedColor === 'string' &&
        Boolean(getProductById(item.productId))
    );
  } catch {
    return [];
  }
}

function loadWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string' && Boolean(getProductById(id)));
  } catch {
    return [];
  }
}

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [cart, setCart] = useState<CartItem[]>(() => (typeof window !== 'undefined' ? loadCart() : []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    typeof window !== 'undefined' ? loadWishlist() : []
  );
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast({message, id: Date.now()});
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);
  const openCartDrawer = useCallback(() => setIsCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setIsCartDrawerOpen(false), []);

  const addToCart = useCallback(
    (productId: string, quantity = 1, selectedColor?: string, openDrawer = false) => {
      const product = getProductById(productId);
      if (!product) return;
      const color = selectedColor || product.finish;
      const safeQty = Math.max(1, Math.min(20, quantity));

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.productId === productId && item.selectedColor === color
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: Math.min(20, updated[existingIndex].quantity + safeQty),
          };
          return updated;
        }
        return [...prev, {productId, quantity: safeQty, selectedColor: color}];
      });

      if (openDrawer) {
        setIsCartDrawerOpen(true);
      } else {
        showToast(`Added ${product.name} to cart`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: string, selectedColor: string) => {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.selectedColor === selectedColor))
      );
      showToast('Removed item from cart');
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: string, selectedColor: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.selectedColor === selectedColor))
      );
      return;
    }
    const clamped = Math.min(20, quantity);
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.selectedColor === selectedColor
          ? {...item, quantity: clamped}
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = getProductById(productId);
      if (!product) return;
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed ${product.name} from wishlist`);
          return prev.filter((id) => id !== productId);
        }
        showToast(`Saved ${product.name} to wishlist`);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
    [cart]
  );

  const shipping = useMemo(() => calculateShipping(subtotal), [subtotal]);
  const total = subtotal + shipping;
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const wishlistCount = wishlist.length;

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      subtotal,
      shipping,
      total,
      isCartDrawerOpen,
      toast,
      openCartDrawer,
      closeCartDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      dismissToast,
    }),
    [
      cart,
      wishlist,
      cartCount,
      wishlistCount,
      subtotal,
      shipping,
      total,
      isCartDrawerOpen,
      toast,
      openCartDrawer,
      closeCartDrawer,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      dismissToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('nexmart-cart')) || [];
        } catch {
            return [];
        }
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const openCart = useCallback(() => setIsCartOpen(true), []);
    const closeCart = useCallback(() => setIsCartOpen(false), []);
    const toggleCart = useCallback(() => setIsCartOpen(prev => !prev), []);

    useEffect(() => {
        localStorage.setItem('nexmart-cart', JSON.stringify(items));
    }, [items]);

    const addToCart = useCallback(async (product, quantity = 1, variant = null) => {
        setIsLoading(true);
        await new Promise(r => setTimeout(r, 400)); // Micro-interaction delay
        setItems(prev => {
            const key = variant ? `${product.id}-${variant.id}` : `${product.id}`;
            const existing = prev.find(i => i.key === key);
            if (existing) {
                return prev.map(i =>
                    i.key === key ? { ...i, quantity: i.quantity + quantity } : i
                );
            }
            return [...prev, {
                key,
                id: product.id,
                name: product.name,
                slug: product.slug,
                image: product.image,
                price: product.price,
                vendor: product.vendor,
                variant,
                quantity,
            }];
        });
        setIsLoading(false);
    }, []);

    const removeFromCart = useCallback((key) => {
        setItems(prev => prev.filter(i => i.key !== key));
    }, []);

    const updateQuantity = useCallback((key, quantity) => {
        if (quantity < 1) return;
        setItems(prev => prev.map(i => i.key === key ? { ...i, quantity } : i));
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);
    const cartSubtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const cartShipping = cartSubtotal > 0 && cartSubtotal < 50 ? 9.99 : 0;
    const cartTax = cartSubtotal * 0.08; // 8% tax
    const cartTotal = cartSubtotal + cartShipping + cartTax;

    return (
        <CartContext.Provider value={{
            items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartSubtotal,
            cartShipping,
            cartTax,
            cartTotal,
            isLoading,
            isCartOpen,
            openCart,
            closeCart,
            toggleCart,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
};

export default CartContext;

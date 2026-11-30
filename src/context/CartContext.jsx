import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

// The cart survives a refresh. Prices here are display-only: checkout charges
// what the Square catalog says, so a stale or edited saved price changes nothing.
const STORAGE_KEY = 'wichdoc-cart';

const loadCart = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved.filter(i => i && i.variationId && i.qty > 0) : [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(loadCart);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
        } catch {
            // Private browsing or full storage: the cart still works, it just won't persist.
        }
    }, [cartItems]);
    const [cartOpen, setCartOpen] = useState(false);
    const [checkoutOpen, setCheckoutOpen] = useState(false);

    const addItem = (item) => {
        // item: { id, variationId, name, priceCents }
        setCartItems(prev => {
            const existing = prev.find(i => i.variationId === item.variationId);
            if (existing) {
                return prev.map(i => i.variationId === item.variationId ? { ...i, qty: i.qty + 1 } : i);
            }
            return [...prev, { ...item, qty: 1 }];
        });
    };

    const removeItem = (variationId) => {
        setCartItems(prev => {
            const existing = prev.find(i => i.variationId === variationId);
            if (!existing) return prev;
            if (existing.qty <= 1) return prev.filter(i => i.variationId !== variationId);
            return prev.map(i => i.variationId === variationId ? { ...i, qty: i.qty - 1 } : i);
        });
    };

    const clearCart = () => setCartItems([]);

    const openCheckout = () => { setCartOpen(false); setCheckoutOpen(true); };

    const cartTotal = cartItems.reduce((sum, i) => sum + i.priceCents * i.qty, 0);
    const itemCount  = cartItems.reduce((sum, i) => sum + i.qty, 0);

    return (
        <CartContext.Provider value={{
            cartItems, cartTotal, itemCount,
            addItem, removeItem, clearCart,
            cartOpen, setCartOpen,
            checkoutOpen, setCheckoutOpen, openCheckout,
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);

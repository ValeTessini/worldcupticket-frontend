import { useEffect, useState, type ReactNode } from 'react';
import { CartContext } from './CartContext';
import { loadCart, saveCart, CART_CLEAR_EVENT } from '../storage';
import { MAX_QTY_PER_LINE, MAX_TICKETS_PER_ORDER } from '../constants';

import type { CartItem } from '../types';

type CartContextProps = {
  children: ReactNode;
};

function isSameLine(item: CartItem, matchId: string, sectorId: string) {
  return item.matchId === matchId && item.sectorId === sectorId;
}

function totalQuantity(items: CartItem[]) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export const CartContextProvider = ({ children }: CartContextProps) => {
  const [items, setItems] = useState<CartItem[]>(loadCart());

  useEffect(() => {
    function handleClear() {
      setItems([]);
    }

    window.addEventListener(CART_CLEAR_EVENT, handleClear);
    return () => window.removeEventListener(CART_CLEAR_EVENT, handleClear);
  }, []);

  // Cada acción persiste de forma síncrona junto con el setState: el checkout
  // navega fuera de la app justo después de clearCart(), y un useEffect
  // reactivo podría no llegar a correr antes de esa navegación.
  function commit(next: CartItem[]) {
    setItems(next);
    saveCart(next);
  }

  function addItem(matchId: string, sectorId: string, quantity: number) {
    const existing = items.find((item) => isSameLine(item, matchId, sectorId));
    const total = totalQuantity(items);

    if (existing) {
      const otherTotal = total - existing.quantity;
      const maxForLine = Math.min(MAX_QTY_PER_LINE, MAX_TICKETS_PER_ORDER - otherTotal);
      const nextQuantity = Math.min(maxForLine, existing.quantity + quantity);
      if (nextQuantity <= 0) {
        return;
      }

      commit(
        items.map((item) =>
          isSameLine(item, matchId, sectorId) ? { ...item, quantity: nextQuantity } : item,
        ),
      );
      return;
    }

    const nextQuantity = Math.min(MAX_QTY_PER_LINE, quantity, MAX_TICKETS_PER_ORDER - total);
    if (nextQuantity <= 0) {
      return;
    }

    commit([...items, { matchId, sectorId, quantity: nextQuantity }]);
  }

  function updateQuantity(matchId: string, sectorId: string, quantity: number) {
    const existing = items.find((item) => isSameLine(item, matchId, sectorId));
    if (!existing) {
      return;
    }

    const otherTotal = totalQuantity(items) - existing.quantity;
    const maxForLine = Math.min(MAX_QTY_PER_LINE, MAX_TICKETS_PER_ORDER - otherTotal);
    const clamped = Math.max(1, Math.min(maxForLine, quantity));
    commit(
      items.map((item) =>
        isSameLine(item, matchId, sectorId) ? { ...item, quantity: clamped } : item,
      ),
    );
  }

  function removeItem(matchId: string, sectorId: string) {
    commit(items.filter((item) => !isSameLine(item, matchId, sectorId)));
  }

  function clearCart() {
    commit([]);
  }

  const itemCount = totalQuantity(items);

  const cartContextValue = {
    items,
    itemCount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={cartContextValue}>{children}</CartContext.Provider>;
};

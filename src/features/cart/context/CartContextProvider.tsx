import { useState, type ReactNode } from 'react';
import { CartContext } from './CartContext';
import { loadCart, saveCart } from '../storage';
import { MAX_QTY_PER_LINE } from '../constants';

import type { CartItem } from '../types';

type CartContextProps = {
  children: ReactNode;
};

function isSameLine(item: CartItem, matchId: string, sectorId: string) {
  return item.matchId === matchId && item.sectorId === sectorId;
}

export const CartContextProvider = ({ children }: CartContextProps) => {
  const [items, setItems] = useState<CartItem[]>(loadCart());

  // Cada acción persiste de forma síncrona junto con el setState: el checkout
  // navega fuera de la app justo después de clearCart(), y un useEffect
  // reactivo podría no llegar a correr antes de esa navegación.
  function commit(next: CartItem[]) {
    setItems(next);
    saveCart(next);
  }

  function addItem(matchId: string, sectorId: string, quantity: number) {
    const existing = items.find((item) => isSameLine(item, matchId, sectorId));

    if (existing) {
      const nextQuantity = Math.min(MAX_QTY_PER_LINE, existing.quantity + quantity);
      commit(
        items.map((item) =>
          isSameLine(item, matchId, sectorId) ? { ...item, quantity: nextQuantity } : item,
        ),
      );
      return;
    }

    commit([...items, { matchId, sectorId, quantity: Math.min(MAX_QTY_PER_LINE, quantity) }]);
  }

  function updateQuantity(matchId: string, sectorId: string, quantity: number) {
    const clamped = Math.max(1, Math.min(MAX_QTY_PER_LINE, quantity));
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

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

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

import { createContext } from 'react';
import type { CartItem } from '../types';

type CartContextType = {
  items: CartItem[];
  itemCount: number;
  addItem: (matchId: string, sectorId: string, quantity: number) => void;
  updateQuantity: (matchId: string, sectorId: string, quantity: number) => void;
  removeItem: (matchId: string, sectorId: string) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextType | null>(null);

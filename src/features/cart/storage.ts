import type { CartItem } from './types';

const CART_KEY = 'wct_cart';
export const CART_CLEAR_EVENT = 'wct:cart-clear';

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error('No se pudo leer el carrito guardado', error);
    return [];
  }
}

export function saveCart(items: CartItem[]) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('No se pudo guardar el carrito', error);
  }
}

export function clearCartStorage() {
  localStorage.removeItem(CART_KEY);
  window.dispatchEvent(new Event(CART_CLEAR_EVENT));
}

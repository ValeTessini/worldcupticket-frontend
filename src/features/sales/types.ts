import type { MatchApi } from '@/features/catalog/types';

export type Ticket = {
  ticketId: string;
  orderId: number;
  matchId: string;
  localTeam: string;
  awayTeam: string;
  stadiumName: string;
  city: string;
  date: string;
  stage: MatchApi['stage'];
  sectorId: string;
  sectorName: string;
  ticketNumber: number;
  quantity: number;
  qrCodeUrl: string;
};

export type TicketValidation = {
  valid: boolean;
  message: string;
  ticket: Ticket | null;
};

export type OrderItem = {
  matchId: string;
  sectorId: string;
  quantity: number;
  unitPrice: number;
};

// El backend hoy solo documenta "PENDING" como valor posible; se tipa laxo
// a propósito en vez de un union cerrado con estados no confirmados.
export type OrderStatus = string;

export type Order = {
  id: number;
  userId: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  refunded?: boolean;
  refundPending?: boolean;
  paymentId?: number | null;
  expiresAt?: string;
};

export type PaymentInfo = {
  initPoint: string;
};

export type CheckoutResponse = {
  order: Order;
  payment: PaymentInfo;
};

import { apiFetch } from '@/shared/api/client';
import { env } from '@/config/env';
import { getToken } from '@/shared/api/token';
import type { Ticket, TicketValidation } from '../types';

export function getTickets() {
  return apiFetch<Ticket[]>('/api/sales/tickets', {
    method: 'GET',
  });
}

export function validateTicket(ticketId: string, signature: string | null) {
  const query = signature ? `?sig=${encodeURIComponent(signature)}` : '';
  return apiFetch<TicketValidation>(`/api/sales/tickets/${encodeURIComponent(ticketId)}/validate${query}`, {
    method: 'GET',
  });
}

// El QR es una imagen binaria, no JSON: no puede pasar por apiFetch (que
// siempre hace response.json()). Necesita su propio fetch con el mismo
// Bearer token para que el navegador lo mande (un <img src> normal no lo hace).
export async function getTicketQrBlob(qrCodeUrl: string): Promise<Blob> {
  const token = getToken();

  const response = await fetch(`${env.apiUrl}${qrCodeUrl}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.blob();
}

export async function getTicketPdfBlob(ticketId: string): Promise<Blob> {
  const token = getToken();

  const response = await fetch(`${env.apiUrl}/api/sales/tickets/${ticketId}/pdf`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.blob();
}

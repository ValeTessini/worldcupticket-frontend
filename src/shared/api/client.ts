import { env } from '@/config/env';
import { getToken } from './token';
import { notifyUnauthorized } from './onUnauthorized';

const CODE_MESSAGES: Record<string, string> = {
  INVALID_CREDENTIALS: 'Email o contraseña incorrectos.',
  EMAIL_ALREADY_REGISTERED: 'Ya existe una cuenta registrada con ese email.',
  TOO_MANY_LOGIN_ATTEMPTS: 'Demasiados intentos fallidos. El acceso quedó bloqueado temporalmente.',
  EMPTY_CART: 'Tu carrito está vacío.',
  MAX_TICKETS_EXCEEDED: 'Solo podés comprar hasta 6 entradas por operación.',
  INSUFFICIENT_STOCK:
    'No hay entradas suficientes para el sector seleccionado. Probá con menos cantidad u otro sector.',
  SECTOR_UNAVAILABLE: 'El sector seleccionado ya no está disponible para este partido.',
  SALES_PAUSED:
    'Las ventas para uno o más partidos están pausadas. Probá con otro partido o intentá más tarde.',
  PAYMENT_UNAVAILABLE:
    'El servicio de pago no está disponible en este momento. Intentá nuevamente en unos segundos.',
  PAYMENT_PROVIDER_UNAVAILABLE:
    'El servicio de pago no está disponible en este momento. Intentá nuevamente en unos segundos.',
  PAYMENT_PROVIDER_ERROR:
    'El servicio de pago no pudo procesar la operación. Intentá nuevamente en unos segundos.',
  INVALID_ORDER_STATE: 'La orden ya no está disponible para completar esta operación.',
  TICKET_NOT_AVAILABLE: 'La entrada todavía no está disponible.',
  VALIDATION_FAILED: 'Revisá los datos ingresados e intentá nuevamente.',
  ACCESS_DENIED: 'No tenés permisos para realizar esta acción.',
  UNAUTHORIZED: 'Tu sesión expiró o las credenciales son incorrectas.',
};

export class ApiError extends Error {
  readonly status: number;
  readonly retryAfter: number | null;
  readonly code?: string;

  constructor(message: string, status: number, retryAfter: number | null, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.retryAfter = retryAfter;
    this.code = code;
  }
}

function statusMessage(status: number) {
  if (status === 400) return 'La solicitud no es válida. Revisá los datos e intentá nuevamente.';
  if (status === 401) return 'Tu sesión expiró o las credenciales son incorrectas.';
  if (status === 403) return 'No tenés permisos para realizar esta acción.';
  if (status === 404) return 'No encontramos el recurso solicitado.';
  if (status === 409) return 'La operación no se pudo completar por una regla de negocio.';
  if (status === 429) return 'Demasiados intentos. Esperá unos minutos antes de volver a intentar.';
  if (status >= 500) return 'El servicio no está disponible en este momento. Intentá nuevamente en unos segundos.';
  return 'No pudimos completar la solicitud. Intentá nuevamente.';
}

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${env.apiUrl}${path}`;
  const token = getToken();

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });
  } catch (error) {
    console.error(error);
    throw new Error('No pudimos conectarnos con el servidor. Revisá tu conexión e intentá nuevamente.', {
      cause: error,
    });
  }

  if (response.status === 401 && token) {
    // hay 401 Y había token → sesión vencida
    notifyUnauthorized();
  }

  if (!response.ok) {
    let serverMessage = '';
    let code: string | undefined;
    try {
      const text = await response.text();
      if (text) {
        try {
          const parsed = JSON.parse(text) as {
            message?: string;
            detail?: string;
            error?: string;
            title?: string;
            code?: string;
          };
          code = parsed.code;
          serverMessage =
            (parsed.code && CODE_MESSAGES[parsed.code]) ||
            parsed.message ||
            parsed.detail ||
            parsed.error ||
            parsed.title ||
            '';
        } catch {
          serverMessage = text;
        }
      }
    } catch {
      serverMessage = '';
    }

    const retryAfterHeader = response.headers.get('Retry-After');
    const retryAfterValue = retryAfterHeader ? Number(retryAfterHeader) : NaN;
    const retryAfter = Number.isFinite(retryAfterValue) && retryAfterValue > 0
      ? retryAfterValue
      : response.status === 429
        ? 300
        : null;

    const serverFailure = response.status >= 500
      || serverMessage === 'Internal Server Error'
      || serverMessage === 'Bad Gateway'
      || serverMessage === 'Service Unavailable'
      || serverMessage === 'Gateway Timeout';
    const message = !serverFailure && serverMessage ? serverMessage : statusMessage(response.status);
    throw new ApiError(message, response.status, retryAfter, code);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

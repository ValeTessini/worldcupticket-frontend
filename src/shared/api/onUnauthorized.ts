/**
 * Puente entre la capa HTTP y la sesión de React.
 * `client.ts` es un módulo plano: no puede usar hooks, así que no tiene forma
 * de llamar al `logout` del AuthContext cuando el backend devuelve un 401.
 * Acá el provider deja registrada su función, y `client.ts` la dispara sin
 * saber quién la escucha.
 */
let handler: (() => void) | null = null;

export function setUnauthorizedHandler(fn: () => void) {
  handler = fn;
}

export function notifyUnauthorized() {
  handler?.();
}

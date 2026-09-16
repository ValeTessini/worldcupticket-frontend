/** "dom, 19 jul" */
export function formatMatchDay(iso: string) {
  const date = new Date(iso);

  return new Intl.DateTimeFormat('es-AR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
}

/** "21:00" — hour12: false, porque es-AR por defecto da "09:00 p. m." */
export function formatMatchTime(iso: string) {
  const date = new Date(iso);

  return new Intl.DateTimeFormat('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

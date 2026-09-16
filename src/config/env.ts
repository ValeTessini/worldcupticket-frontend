const apiUrl = import.meta.env.VITE_API_URL;

if (!apiUrl) {
  throw new Error('Falta VITE_API_URL, copiá .env.example a .env.local');
}

export const env = { apiUrl } as const;

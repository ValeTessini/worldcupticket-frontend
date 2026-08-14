export type Stage = 'Fase de grupos' | 'Octavos' | 'Cuartos' | 'Semifinal' | 'Final';

export type Country = 'Estados Unidos' | 'México' | 'Canadá';

export type Team = {
  /** Código FIFA de 3 letras, ej. 'ARG' */
  code: string;
  name: string;
  /** Color de la camiseta, usado como fondo del badge */
  color: string;
};

export type Match = {
  id: string;
  stage: Stage;
  /** Solo en fase de grupos, ej. 'Grupo C' */
  group?: string;
  /** ISO local, ej. '2026-07-19T16:00' */
  date: string;
  home: Team;
  away: Team;
  stadium: string;
  city: string;
  country: Country;
  /** Precio mínimo en dólares */
  priceFrom: number;
};

import { Link } from 'react-router';

import Logo from '@/shared/components/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2.5 max-w-xs">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Punto de venta oficial de entradas para el Mundial 2026. Estados Unidos, México y
              Canadá.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <FooterColumn
              title="Mundial"
              links={['Partidos', 'Estadios', 'Calendario', 'Grupos']}
            />
            <FooterColumn
              title="Ayuda"
              links={['Preguntas frecuentes', 'Como comprar', 'Rembolsos', 'Contacto']}
            />
            <FooterColumn
              title="Legal"
              links={['Términos y condiciones', 'Privacidad', 'Reventa', 'Cookies']}
            />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 WorldCupTicket. Proyecto de práctica, no afiliado a la FIFA.</p>
          <p>Pagos procesados con Mercado Pago.</p>
        </div>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: string[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <div>
      <h3 className="text-sm font-medium text-foreground">{title}</h3>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}>
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { Link } from 'react-router';

import { Ticket } from 'lucide-react';

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <div className="flex items-center justify-center rounded-lg bg-primary p-1">
        <Ticket className="text-primary-foreground" strokeWidth={2.5} />
      </div>
      <span className="font-display text-lg tracking-wide">WORLDCUPTICKET</span>
    </Link>
  );
}

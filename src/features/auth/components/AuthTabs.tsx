import { NavLink } from 'react-router';

const base = 'rounded-md px-4 py-1.5 text-sm font-semibold transition-colors';
const activeStyles = 'bg-primary text-primary-foreground';
const inactiveStyles = 'text-muted-foreground hover:text-foreground';

function tabStyles({ isActive }: { isActive: boolean }) {
  return `${base} ${isActive ? activeStyles : inactiveStyles}`;
}

export default function AuthTabs() {
  return (
    <div className="inline-flex rounded-lg border border-border bg-card p-1">
      <NavLink to="/login" className={tabStyles}>
        Ingresar
      </NavLink>
      <NavLink to="/register" className={tabStyles}>
        Crear cuenta
      </NavLink>
    </div>
  );
}

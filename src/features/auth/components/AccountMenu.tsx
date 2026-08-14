import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router';
import Dropdown from '@/shared/components/Dropdown';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import DropdownItem from '@/shared/components/DropdownItem';

import { CircleUserRound, Clock, LogOut, Settings, Tickets, User } from 'lucide-react';

function GuestActions({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <Link
        to="/login"
        onClick={onNavigate}
        className="block w-full text-center px-2 py-1 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-medium transition-transform duration-200 hover:scale-105"
      >
        INICIAR SESIÓN
      </Link>

      <hr className="my-0.5 border-border/50" />

      <p className="text-center text-xs">¿no tienes una cuenta?</p>

      <Link
        to="/register"
        onClick={onNavigate}
        className="block w-full text-center px-2 py-1 rounded-full text-xs font-medium transition-transform duration-200 hover:scale-105 hover:bg-secondary"
      >
        REGISTRARSE
      </Link>
    </>
  );
}

function UserActions({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <DropdownItem icon={User} children="Mi perfil" onClick={onNavigate} />
        <DropdownItem icon={Tickets} children="Mis entradas" onClick={onNavigate} />
        <DropdownItem icon={Clock} children="Historial" onClick={onNavigate} />
        <DropdownItem icon={Settings} children="Configuración" onClick={onNavigate} />
      </div>

      <hr className="my-0.1 border-border/50" />

      <div className="flex">
        <DropdownItem icon={LogOut} children="Cerrar sesión" onClick={onNavigate} />
      </div>
    </>
  );
}

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);

  useClickOutside(menuRef, close, open);

  const isLoggedIn = false;

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-9 h-9 cursor-pointer hover:text-primary rounded-full flex items-center justify-center"
      >
        <CircleUserRound size={25} />
      </button>

      {open && (
        <Dropdown>
          {isLoggedIn ? <UserActions onNavigate={close} /> : <GuestActions onNavigate={close} />}
        </Dropdown>
      )}
    </div>
  );
}

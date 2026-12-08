import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router';
import Dropdown from '@/shared/components/Dropdown';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import DropdownItem from '@/shared/components/DropdownItem';
import { useAuthContext } from '../context/useAuthContext';
import Avatar from '@/shared/components/Avatar';

import { CircleUserRound, Clock, LogOut, Settings, Shield, Tickets, User } from 'lucide-react';
import { isAdmin } from '../utils/role';

type UserActionsProps = {
  onNavigate: () => void;
  onLogout: () => void;
};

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

function UserActions({ onNavigate, onLogout }: UserActionsProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <DropdownItem icon={User} onClick={onNavigate}>
          Mi perfil
        </DropdownItem>
        <DropdownItem icon={Tickets} to="/tickets" onClick={onNavigate}>
          Mis entradas
        </DropdownItem>
        <DropdownItem icon={Clock} to="/orders" onClick={onNavigate}>
          Historial
        </DropdownItem>
        {isAdmin() ? (
          <DropdownItem icon={Shield} to="/admin" onClick={onNavigate}>
            Panel admin
          </DropdownItem>
        ) : null}
        <DropdownItem icon={Settings} onClick={onNavigate}>
          Configuración
        </DropdownItem>
      </div>

      <hr className="my-0.5 border-border/50" />
      <DropdownItem icon={LogOut} onClick={onLogout}>
        Cerrar sesión
      </DropdownItem>
    </>
  );
}

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const { user, logout, isAuthenticated, loading } = useAuthContext();

  useClickOutside(menuRef, close, open);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-9 h-9 cursor-pointer hover:text-primary rounded-full flex items-center justify-center"
      >
        {loading ? (
          <div className="size-9 animate-pulse rounded-full bg-secondary" />
        ) : user ? (
          <Avatar name={user.name} lastName={user.lastName} />
        ) : (
          <CircleUserRound size={25} />
        )}
      </button>

      {open && (
        <Dropdown>
          {isAuthenticated ? (
            <UserActions onNavigate={close} onLogout={logout} />
          ) : (
            <GuestActions onNavigate={close} />
          )}
        </Dropdown>
      )}
    </div>
  );
}

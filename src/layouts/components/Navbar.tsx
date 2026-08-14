import Logo from '@/shared/components/Logo';
import AccountMenu from '@/features/auth/components/AccountMenu';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-background border-b border-border">
      <Logo />
      <AccountMenu />
    </nav>
  );
}

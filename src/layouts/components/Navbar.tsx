import Logo from '@/shared/components/Logo';
import AccountMenu from '@/features/auth/components/AccountMenu';
import CartNavLink from '@/features/cart/components/CartNavLink';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 bg-background border-b border-border">
      <Logo />
      <div className="flex items-center gap-2">
        <CartNavLink />
        <AccountMenu />
      </div>
    </nav>
  );
}

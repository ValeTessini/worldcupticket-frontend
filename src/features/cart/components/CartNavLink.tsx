import { Link } from 'react-router';
import { ShoppingCart } from 'lucide-react';
import { useCartContext } from '../context/useCartContext';

export default function CartNavLink() {
  const { itemCount } = useCartContext();

  return (
    <Link
      to="/cart"
      className="relative flex size-9 items-center justify-center rounded-full hover:text-primary"
    >
      <ShoppingCart size={22} />
      {itemCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex size-4.5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
          {itemCount}
        </span>
      )}
    </Link>
  );
}

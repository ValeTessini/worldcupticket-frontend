import { Routes, Route } from 'react-router';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import RequireAuth from '@/features/auth/components/RequireAuth';
import Home from '@/pages/home';
import Login from '@/pages/login';
import Register from '@/pages/register';
import MatchPage from '@/pages/match';
import CartPage from '@/pages/cart';
import OrdersPage from '@/pages/orders';
import OrderDetailPage from '@/pages/order';
import TicketsPage from '@/pages/tickets';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/matches/:id" element={<MatchPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
        </Route>
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route path="*" element={<h1>404 - No encontrado</h1>} />
    </Routes>
  );
}

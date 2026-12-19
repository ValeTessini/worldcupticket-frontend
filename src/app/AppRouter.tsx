import { Routes, Route } from 'react-router';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import AdminLayout from '@/layouts/AdminLayout';
import RequireAuth from '@/features/auth/components/RequireAuth';
import RequireAdmin from '@/features/auth/components/RequireAdmin';
import Home from '@/pages/home';
import Login from '@/pages/login';
import Register from '@/pages/register';
import MatchPage from '@/pages/match';
import CartPage from '@/pages/cart';
import OrdersPage from '@/pages/orders';
import OrderDetailPage from '@/pages/order';
import TicketsPage from '@/pages/tickets';
import PaymentResultPage from '@/pages/payment';
import ProfilePage from '@/pages/profile';
import ValidateTicketPage from '@/pages/validate-ticket';
import AdminDashboard from '@/pages/admin/dashboard';
import AdminMatches from '@/pages/admin/matches';
import AdminStadiums from '@/pages/admin/stadiums';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<RequireAdmin />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="matches" element={<AdminMatches />} />
          <Route path="stadiums" element={<AdminStadiums />} />
        </Route>
      </Route>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/matches/:id" element={<MatchPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/payment/success" element={<PaymentResultPage result="success" />} />
        <Route path="/payment/failure" element={<PaymentResultPage result="failure" />} />
        <Route path="/payment/pending" element={<PaymentResultPage result="pending" />} />
        <Route path="/validate/ticket/:ticketId" element={<ValidateTicketPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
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

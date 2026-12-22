import { Routes, Route } from 'react-router';
import MainLayout from '@/layouts/MainLayout';
import AuthLayout from '@/layouts/AuthLayout';
import Home from '@/pages/home';
import Login from '@/pages/login';
import Register from '@/pages/register';
import MatchPage from '@/pages/match';
import CheckoutPage from '@/pages/checkout';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/matches/:id" element={<MatchPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Route>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route path="*" element={<h1>404 - No encontrado</h1>} />
    </Routes>
  );
}

import { Routes, Route } from 'react-router';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/home';
import Login from '@/pages/login';

export default function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Route>
      <Route path="*" element={<h1>404 - No encontrado</h1>} />
    </Routes>
  );
}

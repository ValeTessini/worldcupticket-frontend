import Navbar from '@/layouts/components/Navbar';
import { Outlet } from 'react-router';
import Footer from './components/Footer';

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

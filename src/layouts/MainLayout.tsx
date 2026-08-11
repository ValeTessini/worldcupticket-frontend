import Navbar from '@/layouts/components/Navbar'
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

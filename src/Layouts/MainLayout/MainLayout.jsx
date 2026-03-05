import { Outlet } from 'react-router-dom'
import Footer from '../../Components/layout/Footer/Footer'
import NavbarComponent from '../../Components/layout/Navbar/Navbar'


export default function MainLayout() {
  return (
    <div>
      <NavbarComponent />
      <Outlet />
      <Footer />
    </div>
  )
}

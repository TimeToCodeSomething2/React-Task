import { Routes, Route } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import EquipmentList from './pages/EquipmentList'
import EquipmentDetail from './pages/EquipmentDetail'
import Solutions from './pages/Solutions'
import About from './pages/About'
import OrdersHistory from './pages/OrdersHistory'
import AdminOrders from './pages/AdminOrders'

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/equipment" element={<EquipmentList />} />
        <Route path="/equipment/:id" element={<EquipmentDetail />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/about" element={<About />} />
        <Route path="/cabinet/orders" element={<OrdersHistory />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
      </Routes>
    </MainLayout>
  )
}

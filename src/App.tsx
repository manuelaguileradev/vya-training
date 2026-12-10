import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Shop from './pages/Shop'
import Show from './pages/Show'
import Training from './pages/Training'

// Cada <Route> relaciona una dirección con una página. Todas comparten el mismo Layout.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="training" element={<Training />} />
        <Route path="show" element={<Show />} />
        <Route path="shop" element={<Shop />} />
        {/* Una dirección que no existe regresa al inicio */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

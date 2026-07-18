import { Route, Routes } from 'react-router-dom'
import './App.css'
import PrivateRoute from './components/auth/PrivateRoute.jsx'
import Layout from './components/layout/Layout.jsx'
import AdminProducts from './pages/AdminProducts.jsx'
import Cart from './pages/Cart.jsx'
import GestionCupones from './pages/GestionCupones.jsx'
import Home from './pages/Home.jsx'
import ItemDetailContainer from './pages/ItemDetailContainer.jsx'
import ItemListContainer from './pages/ItemListContainer.jsx'
import Login from './pages/Login.jsx'
import RF from './pages/RF.jsx'
import Register from './pages/Register.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/rf" element={<RF />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />
        <Route
          path="/carrito"
          element={
            <PrivateRoute>
              <Cart />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminProducts />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/cupones"
          element={
            <PrivateRoute>
              <GestionCupones />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

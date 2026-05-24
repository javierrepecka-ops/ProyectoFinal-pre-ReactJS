import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import ItemDetailContainer from './pages/ItemDetailContainer.jsx'
import ItemListContainer from './pages/ItemListContainer.jsx'
import RF from './pages/RF.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/rf" element={<RF />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App

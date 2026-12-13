import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';

export default function App() {
  return <div className="app-shell"><Header/><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/boutique" element={<Shop/>}/>
    <Route path="/produit/:id" element={<ProductDetails/>}/>
    <Route path="/panier" element={<Cart/>}/>
    <Route path="/commande" element={<Checkout/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="*" element={<main className="empty-state"><h1>Page introuvable</h1><a href="/">Retour à l'accueil</a></main>}/>
  </Routes></div>;
}

import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { cartCount } = useStore();
  return (
    <header className="site-header">
      <Link className="brand" to="/"><span>Maison Élégance</span></Link>
      <nav className="main-nav">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/boutique">Boutique</NavLink>
        <NavLink to="/commande">Commande</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        <Link aria-label="Panier" to="/panier" className="icon-link">🛒<small>{cartCount}</small></Link>
      </div>
    </header>
  );
}

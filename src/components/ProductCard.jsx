import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product, image }) {
  const { addToCart } = useStore();
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/produit/${product.id}`}><img src={image || product.image} alt={product.name} /></Link>
    </div>
    <div className="product-card-info">
      <Link to={`/produit/${product.id}`} className="product-name">{product.name}</Link>
      <div className="product-card-bottom"><strong>{product.price} MAD</strong><button className="mini-cart" onClick={() => addToCart(product)} aria-label="Ajouter au panier">🛒</button></div>
    </div>
  </article>;
}

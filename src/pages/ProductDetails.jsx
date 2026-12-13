import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addToCart } = useStore();
  const navigate = useNavigate();
  if (!product) return <main className="empty-state"><h2>Produit introuvable</h2><Link to="/boutique">Retour à la boutique</Link></main>;
  return <main className="detail-page">
    <div className="breadcrumbs"><Link to="/">Accueil</Link> › <Link to="/boutique">Décoration</Link> › {product.name}</div>
    <div className="detail-layout">
      <div className="gallery"><div className="main-product-image"><img src={product.images[activeImage]} alt={product.name}/></div><div className="thumbnails">{product.images.map((img,i)=><button className={activeImage===i?'active':''} key={i} onClick={()=>setActiveImage(i)}><img src={img} alt={`${product.name} vue ${i+1}`}/></button>)}</div></div>
      <div className="detail-info"><h1>{product.name}</h1><div className="rating"><span>★★★★★</span> ({product.rating}) · {product.reviews} avis</div><div className="detail-price">{product.price} MAD</div><p>{product.description}</p><div className="quantity-block"><strong>Quantité :</strong><div className="quantity-control"><button onClick={()=>setQuantity(q=>Math.max(1,q-1))}>−</button><span>{quantity}</span><button onClick={()=>setQuantity(q=>q+1)}>+</button></div></div><button className="btn btn-dark btn-wide" onClick={()=>{addToCart(product,quantity);navigate('/panier')}}>🛒 Ajouter au panier</button><div className="benefits"><span>♧ Livraison rapide</span><span>▣ Paiement sécurisé</span><span>↺ Retour facile</span></div></div>
    </div>
    <section className="product-about"><h2>À propos du produit</h2><p>{product.description}</p></section>
  </main>;
}

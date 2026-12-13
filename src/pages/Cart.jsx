import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Cart() {
  const { cart, changeQuantity, removeFromCart, subtotal } = useStore();
  const navigate = useNavigate();
  const delivery = 0;
  if (!cart.length) return <main className="empty-state cart-empty"><span className="empty-icon">🛒</span><h1>Votre panier est vide</h1><p>Découvrez nos produits et ajoutez vos coups de cœur.</p><Link className="btn btn-dark" to="/boutique">Découvrir la boutique</Link></main>;
  return <main className="cart-page"><div className="page-title-left"><h1>Mon Panier</h1><p>Vérifiez vos articles avant de passer commande.</p></div><div className="cart-layout"><section className="cart-items">{cart.map(item=><article className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-name"><strong>{item.name}</strong><span>{item.price} MAD</span></div><div className="quantity-control"><button onClick={()=>changeQuantity(item.id,item.quantity-1)}>−</button><span>{item.quantity}</span><button onClick={()=>changeQuantity(item.id,item.quantity+1)}>+</button></div><strong className="line-total">{item.price*item.quantity} MAD</strong><button className="remove-btn" onClick={()=>removeFromCart(item.id)} aria-label="Supprimer">×</button></article>)}</section><aside className="summary-card"><h2>Récapitulatif</h2><div className="summary-line"><span>Sous-total</span><span>{subtotal} MAD</span></div><div className="summary-line total"><strong>Total</strong><strong>{subtotal+delivery} MAD</strong></div><button className="btn btn-dark btn-wide" onClick={()=>navigate('/commande')}>Passer la commande →</button><Link className="continue-shopping" to="/boutique">Continuer mes achats</Link></aside></div></main>;
}

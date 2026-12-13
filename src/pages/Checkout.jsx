import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export default function Checkout() {
  const { cart, subtotal, clearCart } = useStore();
  const [form, setForm] = useState({name:'',email:'',phone:'',address:''});
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();
  const delivery = 0;
  const update = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = e => { e.preventDefault(); if (!cart.length) return; setConfirmed(true); clearCart(); };
  if (confirmed) return <main className="confirmation"><div className="success-mark">✓</div><span className="eyebrow">MAISON ÉLÉGANCE</span><h1>Commande confirmée !</h1><p>Merci pour votre achat. Votre commande a bien été enregistrée.</p><button className="btn btn-dark" onClick={()=>navigate('/')}>Retour à l'accueil</button></main>;
  if (!cart.length) return <main className="empty-state"><h1>Aucune commande à finaliser</h1><p>Votre panier est vide.</p><Link className="btn btn-dark" to="/boutique">Visiter la boutique</Link></main>;
  return <main className="checkout-page"><div className="page-title-left"><h1>Commande</h1><p>Remplissez vos informations pour finaliser votre achat.</p></div><div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><h2>Informations de livraison</h2><div className="form-grid"><label>Nom complet *<input name="name" value={form.name} onChange={update} placeholder="Votre nom" required/></label><label>Email *<input type="email" name="email" value={form.email} onChange={update} placeholder="vous@email.com" required/></label><label>Téléphone *<input type="tel" name="phone" value={form.phone} onChange={update} placeholder="06 12 34 56 78" required/></label><label className="full-field">Adresse complète *<input name="address" value={form.address} onChange={update} placeholder="Votre adresse de livraison" required/></label></div><button className="btn btn-dark btn-wide" type="submit">Confirmer la commande →</button></form><aside className="summary-card order-summary"><h2>Votre commande</h2>{cart.map(item=><div className="order-item" key={item.id}><img src={item.image} alt={item.name}/><div><strong>{item.name}</strong><small>Quantité : {item.quantity}</small></div><b>{item.price*item.quantity} MAD</b></div>)}<div className="summary-line"><span>Sous-total</span><span>{subtotal} MAD</span></div><div className="summary-line total"><strong>Total</strong><strong>{subtotal+delivery} MAD</strong></div></aside></div></main>;
}

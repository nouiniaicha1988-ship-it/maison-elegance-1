import { Link } from 'react-router-dom';
export default function Contact() {
  return <main className="contact-page">
    <div className="page-intro"><h1>Contact</h1><p>Une question avant de choisir votre article ?</p></div>
    <div className="contact-band">
      <section className="contact-card"><h2>Aide à l'achat</h2><p>Pour une question sur un produit ou sur votre commande, contactez la boutique par e-mail.</p><p>E-mail de démonstration<br/><strong>contact@maison-elegance.example</strong></p></section>
      <section className="contact-card"><small>ARTICLE À DÉCOUVRIR</small><h2>Vase Élégant</h2><p><strong>149 MAD</strong></p><p>Consultez les détails de l'article avant de l'ajouter au panier.</p><Link className="btn btn-dark" to="/produit/3">Voir la fiche produit →</Link></section>
    </div>
  </main>;
}

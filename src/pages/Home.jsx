import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const categoryItems = [
  { name: 'Meubles', image: '/images/3.png' },
  { name: 'Luminaires', image: '/images/11.png' },
  { name: 'Décoration', image: '/images/5.png' }
];
export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy"><h1>Make Your<br/>Home Beautiful</h1><p>Découvrez notre collection de décoration moderne pour sublimer votre intérieur.</p><Link className="btn btn-dark" to="/boutique">Découvrir <span>→</span></Link></div>
      <div className="hero-photo"><img src="/images/2.png" alt="Salon moderne beige" /></div>
    </section>
    <section className="section categories-section">
      <div className="section-heading"><div><h2>Nos Catégories</h2></div><Link className="text-link" to="/boutique">Voir tout →</Link></div>
      <div className="category-grid">{categoryItems.map(item => <Link to={`/boutique?categorie=${encodeURIComponent(item.name)}`} className="category-item" key={item.name}><img src={item.image} alt={item.name}/><span>{item.name}</span></Link>)}</div>
    </section>
    <section className="section popular-section">
      <div className="section-heading"><div><h2>Nos Produits Populaires</h2></div><Link className="text-link" to="/boutique">Voir tout →</Link></div>
      <div className="product-grid">{[[0,'/images/6.png'],[3,'/images/7.png'],[2,'/images/9.png']].map(([i,image]) => <ProductCard key={products[i].id} product={products[i]} image={image}/>)}</div>
    </section>
  </>;
}

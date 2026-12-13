import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';


export default function Shop() {
  const [params] = useSearchParams();
  const [category, setCategory] = useState(params.get('categorie') || 'Tous');
  const [price, setPrice] = useState('all');
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => products.filter(p =>
    (category === 'Tous' || p.category === category) &&
    (price === 'all' || (price === 'low' ? p.price < 500 : price === 'mid' ? p.price >= 500 && p.price <= 1000 : p.price > 1000)) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  ), [category, price, search]);
  return <main className="shop-page">
    <div className="page-intro"><span className="eyebrow">LA COLLECTION</span><h1>Nos Produits</h1><p>Trouvez la décoration parfaite pour votre intérieur</p></div>
    <div className="shop-layout">
      <aside className="filters"><h3>Catégories</h3>{categories.map(c => <button key={c} className={`filter-category ${category === c ? 'selected' : ''}`} onClick={() => setCategory(c)}>{c}</button>)}<h3 className="price-title">Prix</h3>{[{v:'all',t:'Tous les prix'},{v:'low',t:'0 – 500 MAD'},{v:'mid',t:'500 – 1000 MAD'},{v:'high',t:'1000+ MAD'}].map(p => <label className="price-option" key={p.v}><input type="radio" name="price" checked={price===p.v} onChange={() => setPrice(p.v)}/>{p.t}</label>)}</aside>
      <section className="shop-results"><div className="search-bar"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher un produit..."/><button aria-label="Rechercher">⌕</button></div><div className="results-caption">{filtered.length} produit(s) trouvé(s)</div>
        {filtered.length ? <div className="product-grid shop-grid">{filtered.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h3>Aucun produit trouvé</h3><p>Essayez une autre recherche ou catégorie.</p><button className="btn btn-dark" onClick={() => {setSearch('');setCategory('Tous');setPrice('all')}}>Réinitialiser</button></div>}
      </section>
    </div>
  </main>;
}

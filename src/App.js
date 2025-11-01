import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCats, setActiveCats] = useState(new Set());

  useEffect(() => {
    // fetch products
    fetch('https://fakestoreapi.com/products')
      .then(r => r.json())
      .then(data => {
        setProducts(data);
        setFiltered(data);
      })
      .catch(err => console.error(err));

    // fetch categories
    fetch('https://fakestoreapi.com/products/categories')
      .then(r => r.json())
      .then(cats => setCategories(cats))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (activeCats.size === 0) {
      setFiltered(products);
    } else {
      setFiltered(
        products.filter(p => activeCats.has(p.category))
      );
    }
  }, [products, activeCats]);

  const toggleCategory = (cat) => {
    const copy = new Set(activeCats);
    if (copy.has(cat)) copy.delete(cat);
    else copy.add(cat);
    setActiveCats(copy);
  };

  return (
    <div className="app"> 
    <Navbar />
      <Header />
      <main className="main-content">
        <aside className="left-col">
          <Filters
            categories={categories}
            activeCats={activeCats}
            onToggleCategory={toggleCategory}
          />
        </aside>
        <section className="right-col">
          <div className="toolbar">
            <h2>Products</h2>
            <div className="toolbar-actions">
              <label>
                Sort:
                <select onChange={() => {}} defaultValue="">
                  <option value="">Default</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          <ProductGrid products={filtered} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;

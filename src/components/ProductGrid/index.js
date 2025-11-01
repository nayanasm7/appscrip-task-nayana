import React from 'react';
import ProductCard from '../ProductCard';
import './index.css'

const ProductGrid = ({ products = [] }) => {
  if (!products || products.length === 0) {
    return <div style={{color:'#6b7280'}}>No products found.</div>;
  }

  return (
    <div className="product-grid" role="list">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
};

export default ProductGrid;

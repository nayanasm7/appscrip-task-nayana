import React from 'react';

import './index.css'

const ProductCard = ({ product }) => {
  return (
    <article className="product-card" role="listitem">
      <img src={product.image} alt={product.title} />
      <p class="title" title={product.title}>{product.title}</p>
        <p class="para">Sign in or create an account to see pricing </p>
        
        <i class="fa-regular fa-heart"></i>
    </article>
  );
};

export default ProductCard;

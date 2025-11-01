import React from 'react';
import './index.css'

const Filters = ({ categories = [], activeCats = new Set(), onToggleCategory = () => {} }) => {
  return (
    <div className="filters" aria-label="Filters">
      <h3>Filters</h3>
      <div>
        <strong>Categories</strong>
        {categories.length === 0 && <p style={{color:'#6b7280'}}>Loading categories...</p>}
        {categories.map(cat => (
          <label key={cat}>
            <input
              type="checkbox"
              checked={activeCats.has(cat)}
              onChange={() => onToggleCategory(cat)}
            />{' '}
            {cat}
          </label>
        ))}
      </div>
      <hr style={{margin:'12px 0'}}/>
      <div>
        <strong>Price</strong>
        <p style={{color:'#6b7280', fontSize:13}}>Price range placeholder</p>
      </div>
    </div>
  );
};

export default Filters;

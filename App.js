import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/2')
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</h2>;
  }

  return (
    <div className="main-container">
      <nav className="navbar">
        <h2 className="logo">MYSHOP</h2>
        <div className="nav-actions">
          <button className="btn-add">+ Add Product</button>
          <div className="cart-icon">
            🛒 <span className="cart-badge">3</span>
          </div>
        </div>
      </nav>

      <div className="content">
        <button className="btn-back">← Back</button>

        <div className="card">
          <div className="card-image">
            <img src={product.image} alt={product.title} />
          </div>

          <div className="card-details">
            <span className="category">{product.category}</span>
            <h1>{product.title}</h1>
            
            <div className="rating-row">
              <span className="stars">⭐️ {product.rating?.rate} / 5</span>
              <span className="reviews">({product.rating?.count} reviews)</span>
            </div>

            <p className="description">{product.description}</p>

            <div className="price-action">
              <span className="price">${product.price}</span>
              <button className="btn-cart">Add to Cart</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;

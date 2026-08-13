import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '2rem' }}>Loading products...</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Product Catalog</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', cursor: 'pointer', background: '#fff' }}
          >
            <img src={product.thumbnail} alt={product.title} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px' }} />
            <h4 style={{ fontSize: '1rem', margin: '0.5rem 0', color: '#333' }}>{product.title}</h4>
            <p style={{ color: 'green', fontWeight: 'bold' }}>${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
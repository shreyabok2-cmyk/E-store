import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product details:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading product details...</div>;
  if (!product || !product.title) return <div style={{ padding: '2rem', textAlign: 'center' }}>Product not found.</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '2rem auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <h1>{product.title}</h1>
      <img src={product.thumbnail} alt={product.title} style={{ width: '100%', maxHeight: '300px', objectFit: 'contain', background: '#f8f9fa', padding: '1rem', borderRadius: '8px' }} />
      <p style={{ fontSize: '1.1rem', margin: '1rem 0', color: '#555' }}>{product.description}</p>
      <h3 style={{ color: '#28a745', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Price: ${product.price}</h3>
      <p style={{ margin: '0.3rem 0' }}><strong>Category:</strong> {product.category}</p>
      <p style={{ margin: '0.3rem 0' }}><strong>Rating:</strong> {product.rating} / 5</p>
    </div>
  );
}
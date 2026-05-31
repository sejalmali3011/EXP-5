import React from 'react';

// Using "destructuring" in the arguments to pull out props directly
const ProductCard = ({ name, price, description, image }) => {
  return (
    <div style={styles.card}>
      <img src={image} alt={name} style={styles.image} />
      <h2 style={styles.title}>{name}</h2>
      <p style={styles.price}>₹{price}</p>
      <p style={styles.desc}>{description}</p>
      <button style={styles.button}>Add to Cart</button>
    </div>
  );
};

// Basic inline styling to make it look decent
const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    margin: '10px',
    width: '250px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    backgroundColor: '#fff'
  },
  // Height increased to 220px
  image: { width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px' }, 
  title: { fontSize: '1.2rem', color: '#333' },
  price: { color: '#2ecc71', fontWeight: 'bold', fontSize: '1.1rem' },
  desc: { fontSize: '0.9rem', color: '#666' },
  button: { backgroundColor: '#3498db', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '5px', cursor: 'pointer' }
};

export default ProductCard;
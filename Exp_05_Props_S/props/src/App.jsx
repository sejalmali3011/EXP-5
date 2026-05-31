import React from 'react';
import ProductCard from './pages/ProductCard';
import bottleImg from './assets/bottle.jpg';
import mugImg from './assets/coffeemug.jpg';
import bagImg from './assets/bag.jpg';
import shirtImg from './assets/linenShirt.webp';

function App ()
{
  // Mock data representing items from a database
  const inventory = [
    {
      id: 1,
      name: "Stainless Steel Water Bottle",
      price: 250.00,
      description: "Vacuum-insulated 1-liter bottle that keeps water cold for up to 24 hours.",
      image: bottleImg
    },
    {
      id: 2,
      name: "Ceramic Coffee Mug",
      price: 120.00,
      description: "Matte-finished 15oz mug with an ergonomic handle for comfortable grip.",
      image: mugImg
    },
    {
      id: 3,
      name: "Water-Resistant Backpack",
      price: 1999.99,
      description: "Compact daily carry bag with a padded compartment for 15-inch laptops.",
      image: bagImg
    },
    {
      id: 4,
      name: "Shirt",
      price: 2999.99,
      description: "Linen plain Shirt",
      image: shirtImg
    }
  ];

  return (
    <div style={ { padding: '40px', fontFamily: 'Arial, sans-serif' } }>
      <h1 style={ { textAlign: 'center' } }>Daily Products</h1>

      {/* Container to display cards side-by-side */ }
      <div style={ { display: 'flex', flexWrap: 'wrap', justifyContent: 'center' } }>
        { inventory.map( ( item ) => (
          <ProductCard
            key={ item.id } // Important for React's performance
            name={ item.name }
            price={ item.price }
            description={ item.description }
            image={ item.image }
          />
        ) ) }
      </div>
    </div>
  );
}

export default App;
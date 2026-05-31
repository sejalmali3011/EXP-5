import React from 'react';


const CardItem = ({ name, description, color, size, price, image }) => (
  <div className="card-container">
    <div className="third-div">
      <div className="one">
        <img src={image} alt={name} />
      </div>
      <div className="two">
        <h3>{name}</h3>
        <h5>{description}</h5>
        <h6>Color: {color} | Size: {size}</h6>
        <h4>${price}</h4>
      </div>
    </div>
    <hr />
  </div>
);

// Sub-component for the Cart wrapper
const MyCart = ({ count, children }) => (
  <div className="second-div">
    <h5>My Cart ({count})</h5>
    <hr />
    {children}
  </div>
);

const products = [
  {
    id: 1,
    name: "T-Shirt",
    description: "Comfortable cotton t-shirt",
    color: "Black",
    size: "M",
    price: 499,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    name: "Jeans",
    description: "Slim fit denim jeans",
    color: "Blue",
    size: "32",
    price: 1299,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    name: "Sneakers",
    description: "Running shoes",
    color: "White",
    size: "9",
    price: 1999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    name: "Jacket",
    description: "Winter jacket",
    color: "Brown",
    size: "L",
    price: 2499,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 5,
    name: "Cap",
    description: "Stylish cap",
    color: "Red",
    size: "Free",
    price: 299,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 6,
    name: "Shirt",
    description: "Formal shirt",
    color: "White",
    size: "M",
    price: 899,
    image: "https://imagescdn.pantaloons.com/img/app/product/1/1059293-19615393.jpg?auto=format&w=450"
  },
  {
    id: 7,
    name: "Watch",
    description: "Analog wrist watch",
    color: "Black",
    size: "Standard",
    price: 1599,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 8,
    name: "Bag",
    description: "Travel backpack",
    color: "Grey",
    size: "Large",
    price: 1799,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 9,
    name: "Sunglasses",
    description: "UV protected sunglasses",
    color: "Black",
    size: "Free",
    price: 699,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 10,
    name: "Shoes",
    description: "Casual shoes",
    color: "Brown",
    size: "8",
    price: 1499,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=150&q=80"
  }
];

export default function App() {
  return (
    <MyCart count={products.length}>
      {products.map((item) => (
        <CardItem key={item.id} {...item} />
      ))}
    </MyCart>
  );
}
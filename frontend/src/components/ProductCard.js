import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    if (isAdding) return;
    
    setIsAdding(true);
    addToCart(product, 1);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
      <div className="relative overflow-hidden">
        <Link to={`/products/${product._id}`}>
          <img 
            src={product.image?.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} 
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
            }}
          />
        </Link>
        
        {/* Overlay buttons */}
        <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-4 transform translate-y-full group-hover:translate-y-0 transition duration-300">
          <div className="flex justify-center space-x-4">
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className="bg-gold text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-yellow-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaShoppingCart />
              <span>{isAdding ? 'Adding...' : 'Add to Cart'}</span>
            </button>
            <Link 
              to={`/products/${product._id}`}
              className="bg-gray-800 text-white px-4 py-2 rounded-full flex items-center space-x-2 hover:bg-gray-700 transition"
            >
              <FaEye />
              <span>View</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-4">
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-gold transition">{product.name}</h3>
        </Link>
        <div className="flex justify-between items-center">
          <span className="text-gold font-bold text-xl">₹{product.price}</span>
          {product.metal && (
            <span className="text-sm text-gray-500 capitalize">{product.metal}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
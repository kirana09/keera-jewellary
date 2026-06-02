import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../utils/api';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaHeart, FaShare, FaStar } from 'react-icons/fa';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await API.get(`/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error('Failed to fetch product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl">Product not found</h2>
        <Link to="/products" className="text-gold hover:underline mt-4 inline-block">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="bg-gray-100 rounded-lg overflow-hidden">
          <img 
            src={product.image?.startsWith('http') ? product.image : `http://localhost:5000${product.image}`} 
            alt={product.name}
            className="w-full h-auto object-cover"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/600x600?text=No+Image';
            }}
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
          
          {/* Rating */}
          <div className="flex items-center mb-4">
            <div className="flex text-gold mr-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
            <span className="text-gray-600">(12 reviews)</span>
          </div>

          {/* Price */}
          <div className="text-3xl text-gold font-bold mb-6">
            ₹{product.price}
          </div>

          {/* Description */}
          <p className="text-gray-700 mb-6 leading-relaxed">
            {product.description}
          </p>

          {/* Metal */}
          {product.metal && (
            <div className="mb-4">
              <span className="font-semibold">Metal: </span>
              <span className="capitalize">{product.metal}</span>
            </div>
          )}

          {/* Stock Status */}
          <div className="mb-6">
            <span className="font-semibold">Availability: </span>
            {product.stock > 0 ? (
              <span className="text-green-600">In Stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block font-semibold mb-2">Quantity:</label>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border rounded-full hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-xl w-12 text-center">{quantity}</span>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 border rounded-full hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 mb-8">
            <button 
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-gold text-white py-3 px-6 rounded-full hover:bg-yellow-600 transition flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaShoppingCart />
              <span>Add to Cart</span>
            </button>
            <button className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              <FaHeart className="text-gray-600" />
            </button>
            <button className="p-3 border border-gray-300 rounded-full hover:bg-gray-100 transition">
              <FaShare className="text-gray-600" />
            </button>
          </div>

          {/* Additional Info */}
          <div className="border-t pt-6">
            <h3 className="font-semibold mb-2">Product Details:</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Handcrafted with precision</li>
              <li>Certified authentic materials</li>
              <li>Lifetime warranty included</li>
              <li>Free shipping worldwide</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
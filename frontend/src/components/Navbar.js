import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { getItemCount } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-3xl font-serif font-bold text-gold">KEERA</span>
            <span className="text-xs tracking-widest text-gray-500 mt-3">JEWELLERY</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-gold transition font-medium">Home</Link>
            <Link to="/products" className="text-gray-700 hover:text-gold transition font-medium">Collections</Link>

            {isAdmin && (
              <Link to="/admin" className="text-gray-700 hover:text-gold transition font-medium">Admin</Link>
            )}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-gold transition">
                  <FaUser className="text-xl" />
                  <span className="hidden md:inline">{user?.name?.split(' ')[0]}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Orders</Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="hidden md:inline-block bg-gold text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
                Sign In
              </Link>
            )}

            <Link to="/cart" className="relative">
              <FaShoppingCart className="text-2xl text-gray-700 hover:text-gold transition" />
              {getItemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getItemCount()}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <Link to="/" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/products" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Collections</Link>
            <Link to="/products?category=rings" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Rings</Link>
            <Link to="/products?category=necklaces" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Necklaces</Link>
            <Link to="/products?category=earrings" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Earrings</Link>
            <Link to="/products?category=bracelets" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Bracelets</Link>
            <Link to="/products?category=watches" className="block py-2 text-gray-700 hover:text-gold" onClick={() => setIsMenuOpen(false)}>Watches</Link>
            
            {!isAuthenticated && (
              <Link to="/login" className="block py-2 text-gold font-semibold" onClick={() => setIsMenuOpen(false)}>Sign In</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
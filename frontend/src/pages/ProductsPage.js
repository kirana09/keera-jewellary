import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import API from '../utils/api';
import ProductCard from '../components/ProductCard';

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [availableMetals, setAvailableMetals] = useState([]);
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    category: '',
    metal: '',
    priceRange: ''
  });
  
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryParam = queryParams.get('category');

  useEffect(() => {
    if (categoryParam) {
      setFilters(prev => ({ ...prev, category: categoryParam }));
    }
    fetchProducts();
  }, [categoryParam]);

  useEffect(() => {
    fetchProducts();
  }, [filters.category, filters.metal]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.metal) params.append('metal', filters.metal);
      
      const { data } = await API.get(`/products?${params.toString()}`);
      setProducts(data);
      
      // Compute available categories and metals based on returned products
      const cats = Array.from(new Set(data.map(p => p.category))).filter(Boolean).sort();
      const metals = Array.from(new Set(data.map(p => p.metal))).filter(Boolean).sort();
      
      setAvailableCategories(cats);
      setAvailableMetals(metals);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const filteredProducts = products.filter(product => {
    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split('-').map(Number);
      if (max) {
        if (product.price < min || product.price > max) return false;
      } else {
        if (product.price < min) return false;
      }
    }
    return true;
  }).sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'newest':
        return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-8 text-center">
        {filters.category ? filters.category.charAt(0).toUpperCase() + filters.category.slice(1) : 'All Collections'}
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-64">
          <div className="bg-white p-6 rounded-lg shadow-md sticky top-24">
            <h2 className="font-semibold text-lg mb-4">Filters</h2>
            
            {/* Categories */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Category</h3>
              <div className="space-y-2">
                {categories.map(cat => (
                  <label key={cat.slug} className={`flex items-center ${filters.metal && !availableCategories.includes(cat.slug) ? 'opacity-50' : ''}`}>
                    <input 
                      type="radio" 
                      name="category"
                      value={cat.slug}
                      checked={filters.category === cat.slug}
                      onChange={(e) => handleFilterChange('category', e.target.value)}
                      className="mr-2"
                      disabled={filters.metal && !availableCategories.includes(cat.slug)}
                    />
                    <span>{cat.name}</span>
                  </label>
                ))}
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    name="category"
                    value=""
                    checked={filters.category === ''}
                    onChange={(e) => handleFilterChange('category', '')}
                    className="mr-2"
                  />
                  <span>All</span>
                </label>
              </div>
            </div>

            {/* Metal */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Metal</h3>
              <div className="space-y-2">
                {['gold', 'silver', 'platinum', 'rose-gold'].map(metal => (
                  <label key={metal} className={`flex items-center ${filters.category && !availableMetals.includes(metal) ? 'opacity-50' : ''}`}>
                    <input 
                      type="radio" 
                      name="metal"
                      value={metal}
                      checked={filters.metal === metal}
                      onChange={(e) => handleFilterChange('metal', e.target.value)}
                      className="mr-2"
                      disabled={filters.category && !availableMetals.includes(metal)}
                    />
                    <span className="capitalize">{metal}</span>
                  </label>
                ))}
                <label className="flex items-center">
                  <input 
                    type="radio" 
                    name="metal"
                    value=""
                    checked={filters.metal === ''}
                    onChange={(e) => handleFilterChange('metal', '')}
                    className="mr-2"
                  />
                  <span>All</span>
                </label>
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <h3 className="font-medium mb-2">Price Range</h3>
              <select 
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="">All Prices</option>
                <option value="0-500">Under ₹500</option>
                <option value="500-1000">₹500 - ₹1,000</option>
                <option value="1000-3000">₹1,000 - ₹3,000</option>
                <option value="3000-5000">₹3,000 - ₹5,000</option>
                <option value="5000">₹5,000+</option>
              </select>
            </div>

            <button 
              onClick={() => {
                setFilters({ category: '', metal: '', priceRange: '' });
                fetchProducts();
              }}
              className="w-full bg-gray-200 text-gray-700 py-2 rounded hover:bg-gray-300 transition"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="text-center py-12">Loading...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No products found</p>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-600">{filteredProducts.length} products found</p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="p-2 border rounded bg-white"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const categories = [
  { name: 'Rings', slug: 'rings' },
  { name: 'Necklaces', slug: 'necklaces' },
  { name: 'Earrings', slug: 'earrings' },
  { name: 'Bracelets', slug: 'bracelets' },
  { name: 'Watches', slug: 'watches' }
];

export default ProductsPage;
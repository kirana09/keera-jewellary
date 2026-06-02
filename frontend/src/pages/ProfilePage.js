import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import { FaUser, FaBox, FaHeart, FaCreditCard } from 'react-icons/fa';

const ProfilePage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders/myorders');
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-serif font-bold mb-8">My Account</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="md:w-64">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center mx-auto mb-2">
                <FaUser className="text-3xl text-white" />
              </div>
              <h2 className="font-semibold">{user?.name}</h2>
              <p className="text-sm text-gray-600">{user?.email}</p>
            </div>
            
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left px-4 py-2 rounded flex items-center space-x-2 ${
                  activeTab === 'profile' ? 'bg-gold text-white' : 'hover:bg-gray-100'
                }`}
              >
                <FaUser />
                <span>Profile</span>
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left px-4 py-2 rounded flex items-center space-x-2 ${
                  activeTab === 'orders' ? 'bg-gold text-white' : 'hover:bg-gray-100'
                }`}
              >
                <FaBox />
                <span>Orders</span>
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full text-left px-4 py-2 rounded flex items-center space-x-2 ${
                  activeTab === 'wishlist' ? 'bg-gold text-white' : 'hover:bg-gray-100'
                }`}
              >
                <FaHeart />
                <span>Wishlist</span>
              </button>
              <button
                onClick={() => setActiveTab('payment')}
                className={`w-full text-left px-4 py-2 rounded flex items-center space-x-2 ${
                  activeTab === 'payment' ? 'bg-gold text-white' : 'hover:bg-gray-100'
                }`}
              >
                <FaCreditCard />
                <span>Payment Methods</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="bg-white rounded-lg shadow p-6">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Profile Information</h2>
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Email</label>
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Phone</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <button className="bg-gold text-white px-6 py-2 rounded hover:bg-yellow-600">
                    Update Profile
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Order History</h2>
                {loading ? (
                  <div>Loading orders...</div>
                ) : orders.length === 0 ? (
                  <p className="text-gray-600">No orders yet.</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <div key={order._id} className="border rounded-lg p-4">
                        <div className="flex justify-between mb-2">
                          <span className="font-semibold">Order #{order._id.slice(-8)}</span>
                          <span className="text-sm text-gray-600">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="text-sm mb-2">
                          Status: <span className="capitalize font-medium">{order.status}</span>
                        </div>
                        <div className="text-sm">
                          Total: <span className="font-bold">₹{order.totalAmount}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">My Wishlist</h2>
                <p className="text-gray-600">Your wishlist is empty.</p>
              </div>
            )}

            {activeTab === 'payment' && (
              <div>
                <h2 className="text-2xl font-bold mb-4">Payment Methods</h2>
                <p className="text-gray-600">No payment methods saved.</p>
                <button className="mt-4 bg-gold text-white px-6 py-2 rounded hover:bg-yellow-600">
                  Add Payment Method
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;

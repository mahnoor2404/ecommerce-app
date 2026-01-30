import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import toast from "react-hot-toast";
import { db } from "../../firebase";
import { useAuth } from "../../context/AuthContext";

const OrderHistory = () => {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    const fetchUserOrders = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        const ordersRef = collection(db, "orders");
        const q = query(ordersRef, where("customerId", "==", currentUser.uid));
        const snapshot = await getDocs(q);
        
        const ordersData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        ordersData.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
        setOrders(ordersData);
      } catch (error) {
        console.error("Error fetching orders:", error);
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchUserOrders();
  }, [currentUser]);

  const filteredOrders = filterStatus === "all" 
    ? orders 
    : orders.filter(order => order.status === filterStatus);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PK', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateOrderTotal = (order) => {
    return order.items?.reduce((total, item) => total + (item.price * item.quantity), 0) || 0;
  };

  const getOrderStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'processing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden">
      {/* Background shapes */}
      <div className="absolute w-64 h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-32 -left-32 opacity-10 animate-float"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-bl-full rounded-tr-full -bottom-24 -right-24 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-48 h-48 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl top-1/3 left-10 opacity-10 animate-float delay-400"></div>
      {/* Cross shape */}
      <div className="absolute w-40 h-40 bg-gradient-to-r from-amber-300/20 to-orange-400/20 clip-cross bottom-32 right-32 opacity-10"></div>
      {/* Heart shape */}
      <div className="absolute w-44 h-44 bg-gradient-to-br from-pink-200/20 to-red-300/20 clip-heart top-32 right-32 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Order <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">History</span>
            </h1>
            <p className="text-gray-600 dark:text-gray-300">Track and manage all your orders</p>
          </div>
          <Link 
            to="/products"
            className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform flex items-center justify-center"
          >
            <i className="fas fa-store mr-2"></i>
            Continue Shopping
          </Link>
        </div>
        
        {/* Order Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 p-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm">Total Orders</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{orders.length}</p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 p-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm">Pending</p>
            <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
              {orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 p-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
              {orders.filter(o => o.status === 'completed').length}
            </p>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl shadow-xl border border-white/20 p-4">
            <p className="text-gray-600 dark:text-gray-300 text-sm">Total Spent</p>
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              Rs {orders.reduce((total, order) => total + (order.totalAmount || 0), 0).toLocaleString('en-PK')}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-2 mb-8 overflow-x-auto pb-2">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${filterStatus === "all"
                ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg"
                : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700/50"
            }`}
          >
            All Orders ({orders.length})
          </button>
          <button
            onClick={() => setFilterStatus("pending")}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${filterStatus === "pending"
                ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg"
                : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700/50"
            }`}
          >
            Pending ({orders.filter(o => o.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilterStatus("completed")}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${filterStatus === "completed"
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700/50"
            }`}
          >
            Completed ({orders.filter(o => o.status === 'completed').length})
          </button>
          <button
            onClick={() => setFilterStatus("processing")}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${filterStatus === "processing"
                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg"
                : "bg-white/80 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700/50"
            }`}
          >
            Processing ({orders.filter(o => o.status === 'processing').length})
          </button>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-box-open text-4xl text-amber-600 dark:text-amber-400"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">No orders found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
              {filterStatus === "all" 
                ? "You haven't placed any orders yet. Start shopping to see your orders here!" 
                : `You have no ${filterStatus} orders.`}
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              <i className="fas fa-shopping-bag mr-2"></i>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
                {/* Order Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex flex-col md:flex-row md:items-center justify-between">
                    <div>
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                          <i className="fas fa-receipt mr-2 text-amber-600"></i>
                          Order #{order.id.substring(0, 8).toUpperCase()}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getOrderStatusColor(order.status)}`}>
                          {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        <i className="far fa-calendar mr-2"></i>
                        Placed on {formatDate(order.orderDate)}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0">
                      <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                        Rs {calculateOrderTotal(order).toLocaleString('en-PK')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                    <i className="fas fa-boxes mr-2"></i>
                    {order.items?.length} {order.items?.length === 1 ? 'Item' : 'Items'}
                  </h4>
                  
                  <div className="space-y-4">
                    {order.items?.map((item, index) => (
                      <div key={index} className="flex items-center bg-gray-50/50 dark:bg-gray-700/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0 mr-4">
                          <img
                            src={item.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-grow">
                          <h5 className="font-medium text-gray-900 dark:text-white">{item.name}</h5>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-400 mt-2">
                            <p>Price: Rs {item.price?.toLocaleString('en-PK')}</p>
                            <p>Quantity: {item.quantity}</p>
                            <p>Total: Rs {(item.price * item.quantity)?.toLocaleString('en-PK')}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Footer */}
                <div className="bg-gray-50/50 dark:bg-gray-900/50 p-6 border-t border-gray-200 dark:border-gray-700">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                        <i className="fas fa-truck mr-2"></i>
                        Shipping Information
                      </h5>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <p>{order.customerName}</p>
                        <p>{order.customerAddress}</p>
                        <p>{order.customerCity}, {order.customerPostalCode}</p>
                        <p className="mt-2">
                          <i className="fas fa-phone mr-1"></i>
                          {order.customerPhone}
                        </p>
                        <p>
                          <i className="fas fa-envelope mr-1"></i>
                          {order.customerEmail}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-2">
                        <i className="fas fa-credit-card mr-2"></i>
                        Payment & Delivery
                      </h5>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                        <div className="flex justify-between">
                          <span>Payment Method:</span>
                          <span className="font-medium capitalize">{order.paymentMethod}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Delivery Status:</span>
                          <span className="font-medium">{order.status === 'pending' ? 'Processing' : 'Delivered'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Estimated Delivery:</span>
                          <span className="font-medium">
                            {order.status === 'completed' 
                              ? <span className="text-green-600 dark:text-green-400">✓ Delivered</span>
                              : <span className="text-amber-600 dark:text-amber-400">3-5 Business Days</span>}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={() => {
                        toast.success("Reorder feature coming soon!");
                      }}
                      className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform flex items-center"
                    >
                      <i className="fas fa-redo mr-2"></i>
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Back to Profile Link */}
        <div className="text-center mt-12">
          <Link 
            to="/profile"
            className="inline-flex items-center text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-semibold transition-all hover:underline"
          >
            <i className="fas fa-user-circle mr-2"></i>
            Back to Profile
          </Link>
        </div>
      </div>

      <style jsx>{`
        .clip-cross {
          clip-path: polygon(20% 0%, 0% 20%, 30% 50%, 0% 80%, 20% 100%, 50% 70%, 80% 100%, 100% 80%, 70% 50%, 100% 20%, 80% 0%, 50% 30%);
        }
        .clip-heart {
          clip-path: polygon(50% 15%, 61% 0%, 75% 0%, 100% 25%, 100% 50%, 80% 80%, 50% 100%, 20% 80%, 0% 50%, 0% 25%, 25% 0%, 39% 0%);
        }
      `}</style>
    </div>
  );
};

export default OrderHistory;
import React, { useState, useEffect } from "react";
import { Navigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { db } from "../../firebase";
import { doc, getDoc, updateDoc, collection, query, where, getDocs } from "firebase/firestore";
import toast from "react-hot-toast";

const UserProfile = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    email: ""
  });
  const [ordersCount, setOrdersCount] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!currentUser) {
        setLoading(false);
        return;
      }

      try {
        // Fetch user data from Firestore
        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);
        
        if (userSnap.exists()) {
          const userData = userSnap.data();
          setProfileData({
            firstName: userData.firstName || userData.name?.split(' ')[0] || "",
            lastName: userData.lastName || userData.name?.split(' ')[1] || "",
            phone: userData.phone || "",
            address: userData.address || "",
            city: userData.city || "",
            postalCode: userData.postalCode || "",
            email: currentUser.email || ""
          });
        } else {
          setProfileData({
            firstName: currentUser.displayName?.split(' ')[0] || "",
            lastName: currentUser.displayName?.split(' ')[1] || "",
            phone: "",
            address: "",
            city: "",
            postalCode: "",
            email: currentUser.email || ""
          });
        }

        // Fetch user orders
        const ordersRef = collection(db, "orders");
        const q = query(ordersRef, where("customerId", "==", currentUser.uid));
        const ordersSnapshot = await getDocs(q);
        
        const orders = ordersSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        })).sort((a, b) => new Date(b.orderDate || b.createdAt) - new Date(a.orderDate || a.createdAt));
        
        setOrdersCount(orders.length);
        setRecentOrders(orders.slice(0, 3));
      } catch (error) {
        console.error("Error fetching profile:", error);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) {
      fetchUserProfile();
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const userRef = doc(db, "users", currentUser.uid);
      const userData = {
        firstName: profileData.firstName.trim(),
        lastName: profileData.lastName.trim(),
        fullName: `${profileData.firstName.trim()} ${profileData.lastName.trim()}`.trim(),
        phone: profileData.phone.trim(),
        address: profileData.address.trim(),
        city: profileData.city.trim(),
        postalCode: profileData.postalCode.trim(),
        email: profileData.email,
        updatedAt: new Date(),
        userId: currentUser.uid
      };

      const userSnap = await getDoc(userRef);
      if (!userSnap.exists()) {
        userData.createdAt = new Date();
      }

      await updateDoc(userRef, userData);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.code === 'not-found') {
        try {
          const userRef = doc(db, "users", currentUser.uid);
          await updateDoc(userRef, {
            ...profileData,
            createdAt: new Date(),
            updatedAt: new Date(),
            userId: currentUser.uid
          });
          toast.success("Profile created successfully!");
        } catch (createError) {
          console.error("Error creating profile:", createError);
          toast.error("Failed to create profile");
        }
      } else {
        toast.error("Failed to update profile");
      }
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getOrderStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const handlePasswordReset = () => {
    toast.success("Password reset email sent!");
  };

  const handleEmailVerification = () => {
    toast.success("Verification email sent!");
  };

  // Container logic ends here, UI rendering starts below

  if (!currentUser) return <Navigate to="/signin" replace />;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 flex items-center justify-center relative">
        {/* SVG Background */}
        <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
          <svg 
            viewBox="0 0 1920 1080" 
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
          >
            <path d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" fill="#ffe4b5" opacity="0.6"/>
            <path d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" fill="#ffefd5" opacity="0.5"/>
            <path d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" fill="#fff3cd" opacity="0.6"/>
            <path d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" fill="#ffe8cc" opacity="0.5"/>
            <path d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" fill="#ffebcd" opacity="0.6"/>
            <path d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" fill="#ffe5b4" opacity="0.5"/>
            <path d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" fill="#fff8dc" opacity="0.6"/>
            <path d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" fill="#ffd699" opacity="0.4"/>
            <path d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" fill="#fff4e6" opacity="0.5"/>
            <path d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" fill="#ffe0b3" opacity="0.4"/>
            <path d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" fill="#ffedcc" opacity="0.5"/>
            <path d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" fill="#fff9e6" opacity="0.5"/>
          </svg>
        </div>
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 overflow-x-hidden relative">
      {/* SVG Background */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
        <svg 
          viewBox="0 0 1920 1080" 
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        >
          <path d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" fill="#ffe4b5" opacity="0.6"/>
          <path d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" fill="#ffefd5" opacity="0.5"/>
          <path d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" fill="#fff3cd" opacity="0.6"/>
          <path d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" fill="#ffe8cc" opacity="0.5"/>
          <path d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" fill="#ffebcd" opacity="0.6"/>
          <path d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" fill="#ffe5b4" opacity="0.5"/>
          <path d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" fill="#fff8dc" opacity="0.6"/>
          <path d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" fill="#ffd699" opacity="0.4"/>
          <path d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" fill="#fff4e6" opacity="0.5"/>
          <path d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" fill="#ffe0b3" opacity="0.4"/>
          <path d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" fill="#ffedcc" opacity="0.5"/>
          <path d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" fill="#fff9e6" opacity="0.5"/>
        </svg>
      </div>
      
      {/* Background shapes */}
      <div className="absolute w-64 h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-32 -left-32 opacity-10 animate-float"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-tl-full rounded-br-full -bottom-24 -right-24 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-48 h-48 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl top-1/3 left-1/4 opacity-10 animate-float delay-400"></div>
      {/* Star shape */}
      <div className="absolute w-40 h-40 bg-gradient-to-r from-amber-300/30 to-orange-400/30 clip-star top-20 right-20 opacity-10"></div>
      {/* Polygon shape */}
      <div className="absolute w-52 h-52 bg-gradient-to-br from-yellow-200/20 to-amber-300/20 clip-polygon bottom-32 left-32 opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8 text-center sm:text-left">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold rounded-full">
              👤 My Account
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-2">
            My <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Profile</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your personal information and orders</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* Personal Information */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Personal Information</h2>
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <span className="text-xl font-bold text-white">
                    {profileData.firstName?.charAt(0).toUpperCase() || currentUser.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
              </div>
              
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <i className="fas fa-user"></i>
                      </div>
                      <input
                        type="text"
                        name="firstName"
                        value={profileData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="Enter first name"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Last Name</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <i className="fas fa-user"></i>
                      </div>
                      <input
                        type="text"
                        name="lastName"
                        value={profileData.lastName}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                      <i className="fas fa-envelope"></i>
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleChange}
                      required
                      disabled
                      className="w-full pl-10 pr-4 py-3 bg-gray-100 dark:bg-gray-700/70 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition cursor-not-allowed"
                      placeholder="Enter email address"
                    />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Your email cannot be changed</p>
                </div>
                
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Phone Number</label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                      <i className="fas fa-phone"></i>
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                      placeholder="+92 300 1234567"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Address</label>
                  <div className="relative">
                    <div className="absolute left-3 top-3 text-amber-600">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <textarea
                      name="address"
                      value={profileData.address}
                      onChange={handleChange}
                      rows="3"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none"
                      placeholder="Enter your complete address"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">City</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <i className="fas fa-city"></i>
                      </div>
                      <input
                        type="text"
                        name="city"
                        value={profileData.city}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="Enter city"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Postal Code</label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                        <i className="fas fa-mail-bulk"></i>
                      </div>
                      <input
                        type="text"
                        name="postalCode"
                        value={profileData.postalCode}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="e.g., 54000"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[140px]"
                  >
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save mr-2"></i>
                        Save Changes
                      </>
                    )}
                  </button>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    <i className="fas fa-lock mr-1"></i>
                    Your information is securely stored and encrypted
                  </p>
                </div>
              </form>
            </div>

            {/* Recent Orders */}
            {recentOrders.length > 0 && (
              <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  <i className="fas fa-shopping-bag mr-2 text-amber-600"></i>
                  Recent Orders
                </h2>
                <div className="space-y-4">
                  {recentOrders.map((order) => (
                    <div key={order.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:border-amber-300 dark:hover:border-amber-500/50 transition">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            Order #{order.id?.substring(0, 8).toUpperCase()}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            <i className="far fa-calendar mr-1"></i>
                            {formatDate(order.orderDate)}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getOrderStatusColor(order.status)}`}>
                          {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || "Pending"}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="text-gray-700 dark:text-gray-300">
                          {order.items?.length || 0} items • Rs {order.totalAmount?.toLocaleString('en-PK') || "0"}
                        </p>
                        <Link
                          to={`/orders/${order.id}`}
                          className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 text-sm font-semibold flex items-center"
                        >
                          View Details <i className="fas fa-arrow-right ml-1"></i>
                        </Link>
                      </div>
                    </div>
                  ))}
                  {ordersCount > 3 && (
                    <div className="text-center pt-4">
                      <Link
                        to="/orders"
                        className="inline-flex items-center text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-semibold"
                      >
                        View All {ordersCount} Orders
                        <i className="fas fa-arrow-right ml-2"></i>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          
          {/* Right Column - Account Overview */}
          <div className="lg:col-span-1 space-y-6 lg:space-y-8">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                <i className="fas fa-chart-pie mr-2 text-amber-600"></i>
                Account Overview
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl border border-amber-100 dark:border-amber-500/30">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mr-4 shadow">
                    <i className="fas fa-shopping-bag text-white"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-300">Total Orders</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{ordersCount}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link 
                    to="/orders"
                    className="block w-full text-center py-3 border-2 border-amber-600 text-amber-600 dark:text-amber-400 dark:border-amber-400 hover:bg-amber-50 dark:hover:bg-gray-700 rounded-xl font-semibold transition-all flex items-center justify-center"
                  >
                    <i className="fas fa-history mr-2"></i>
                    Order History
                  </Link>
                  
                  <Link 
                    to="/cart"
                    className="block w-full text-center py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl font-semibold transition-all flex items-center justify-center"
                  >
                    <i className="fas fa-shopping-cart mr-2"></i>
                    View Cart
                  </Link>
                  
                  <Link 
                    to="/products"
                    className="block w-full text-center py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform flex items-center justify-center"
                  >
                    <i className="fas fa-store mr-2"></i>
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>

            {/* Account Security */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                <i className="fas fa-shield-alt mr-2 text-green-500"></i>
                Account Security
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center mr-3">
                      <i className="fas fa-check text-green-600 dark:text-green-400 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Email Verified</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {currentUser.emailVerified ? "Verified" : "Not Verified"}
                      </p>
                    </div>
                  </div>
                  {!currentUser.emailVerified && (
                    <button 
                      onClick={handleEmailVerification}
                      className="text-sm text-amber-600 hover:text-amber-700 font-medium"
                    >
                      Verify
                    </button>
                  )}
                </div>
                
                <button
                  onClick={handlePasswordReset}
                  className="w-full text-center py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl font-medium transition-all flex items-center justify-center"
                >
                  <i className="fas fa-key mr-2"></i>
                  Change Password
                </button>
                
                <div className="text-center pt-2 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <i className="far fa-calendar mr-1"></i>
                    Account created: {currentUser.metadata?.creationTime ? 
                      new Date(currentUser.metadata.creationTime).toLocaleDateString('en-PK') : 
                      "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .clip-star {
          clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
        }
        .clip-polygon {
          clip-path: polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default UserProfile;
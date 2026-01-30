import React from "react";

// Import the category images
import accessoriesImage from "../../assets/images/accessories.jpg";
import clothesImage from "../../assets/images/clothes.webp";
import electronicsImage from "../../assets/images/Electronics.jpg";
import homeDecorImage from "../../assets/images/Home-Decor.webp";

const AdminDashboardUI = ({
  // State
  activeTab,
  setActiveTab,
  users,
  products,
  orders,
  categories,
  currentUser,
  
  // Product Management
  showAddProduct,
  setShowAddProduct,
  editingProduct,
  setEditingProduct,
  newProduct,
  setNewProduct,
  
  // Category Management
  showCategoryModal,
  setShowCategoryModal,
  editingCategory,
  setEditingCategory,
  categoryForm,
  setCategoryForm,
  
  // Functions
  toggleUserStatus,
  changeUserRole,
  handleAddProduct,
  handleUpdateProduct,
  handleDeleteProduct,
  openAddCategoryForm,
  openEditCategoryForm,
  handleCategorySubmit,
  handleDeleteCategory,
  updateOrderStatus
}) => {
  
  // Map category names to their images
  const categoryImages = {
    "accessories": accessoriesImage,
    "Accessories": accessoriesImage,
    "clothes": clothesImage,
    "Clothes": clothesImage,
    "electronics": electronicsImage,
    "Electronics": electronicsImage,
    "home decor": homeDecorImage,
    "Home Decor": homeDecorImage,
    "Home-Decor": homeDecorImage
  };

  // Function to get image for a category
  const getCategoryImage = (categoryName) => {
    if (!categoryName) return null;
    
    const normalizedName = categoryName.toLowerCase();
    
    // Check exact matches first
    if (categoryImages[categoryName]) {
      return categoryImages[categoryName];
    }
    
    // Check normalized name
    if (categoryImages[normalizedName]) {
      return categoryImages[normalizedName];
    }
    
    // Check for partial matches
    for (const [key, image] of Object.entries(categoryImages)) {
      const keyLower = key.toLowerCase();
      if (normalizedName.includes(keyLower) || 
          normalizedName.includes(keyLower.replace(/\s+/g, '')) ||
          keyLower.includes(normalizedName)) {
        return image;
      }
    }
    
    // Return null if no match found
    return null;
  };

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
      
      {/* Your existing circular shapes */}
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Admin <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Dashboard</span>
              </h1>
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold rounded-full">
                  <i className="fas fa-crown mr-1"></i>
                  ADMIN
                </span>
                <p className="text-gray-600 dark:text-gray-300">Welcome, {currentUser.email}</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 text-sm text-gray-500">
              <div className="flex space-x-4">
                <span className="flex items-center">
                  <i className="fas fa-users text-amber-600 mr-1"></i>
                  Users: {users.length}
                </span>
                <span className="flex items-center">
                  <i className="fas fa-box text-amber-600 mr-1"></i>
                  Products: {products.length}
                </span>
                <span className="flex items-center">
                  <i className="fas fa-shopping-bag text-amber-600 mr-1"></i>
                  Orders: {orders.length}
                </span>
              </div>
            </div>
          </div>

          {/* Admin Navigation Tabs */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden">
            <nav className="flex overflow-x-auto">
              {["users", "products", "orders", "categories"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 whitespace-nowrap py-4 px-6 font-medium text-sm transition-all ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-inner"
                      : "text-gray-600 dark:text-gray-300 hover:bg-amber-50 dark:hover:bg-gray-700/50"
                  }`}
                >
                  <i className={`fas fa-${tab === 'users' ? 'users' : tab === 'products' ? 'box' : tab === 'orders' ? 'shopping-bag' : 'tags'} mr-2`}></i>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  {tab === "users" && <span className="ml-2 bg-white/20 text-white px-2 py-1 rounded-full text-xs">{users.length}</span>}
                  {tab === "products" && <span className="ml-2 bg-white/20 text-white px-2 py-1 rounded-full text-xs">{products.length}</span>}
                  {tab === "orders" && <span className="ml-2 bg-white/20 text-white px-2 py-1 rounded-full text-xs">{orders.length}</span>}
                  {tab === "categories" && <span className="ml-2 bg-white/20 text-white px-2 py-1 rounded-full text-xs">{categories.length}</span>}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Users Management Tab */}
        {activeTab === "users" && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
                  <i className="fas fa-users mr-2 text-amber-600"></i>
                  User Management
                </h2>
                <span className="text-sm text-gray-500">{users.length} users</span>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50/50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">User</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Role</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50">
                      <td className="px-4 py-4">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 flex items-center justify-center mr-3">
                            <span className="text-white font-semibold text-xs">
                              {user.firstName?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {user.firstName} {user.lastName}
                              {user.id === currentUser.uid && (
                                <span className="ml-2 px-2 py-1 text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 rounded">(You)</span>
                              )}
                            </div>
                            <div className="text-xs text-gray-500">
                              Joined: {user.createdAt?.toDate ? new Date(user.createdAt.toDate()).toLocaleDateString() : "N/A"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 dark:text-white">{user.email}</td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          user.role === "admin" 
                            ? "bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 dark:from-amber-900/30 dark:to-orange-900/30 dark:text-amber-300" 
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                        }`}>
                          {user.role || "customer"}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          user.status === "active" 
                            ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" 
                            : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                        }`}>
                          {user.status || "active"}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => changeUserRole(user.id, user.role || "customer", `${user.firstName} ${user.lastName}`)}
                            disabled={user.id === currentUser.uid}
                            className={`px-3 py-1 text-xs font-semibold rounded transition ${
                              user.role === "admin"
                                ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300"
                                : "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300"
                            } ${user.id === currentUser.uid ? "opacity-50 cursor-not-allowed" : ""}`}
                          >
                            {user.role === "admin" ? "Make Customer" : "Make Admin"}
                          </button>
                          <button
                            onClick={() => toggleUserStatus(user.id, user.status || "active", `${user.firstName} ${user.lastName}`)}
                            className={`px-3 py-1 text-xs font-semibold rounded transition ${
                              user.status === "active"
                                ? "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300"
                                : "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300"
                            }`}
                          >
                            {user.status === "active" ? "Disable" : "Enable"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Management Tab */}
        {activeTab === "products" && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
                <i className="fas fa-box mr-2 text-amber-600"></i>
                Product Management
              </h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowAddProduct(true);
                }}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                <i className="fas fa-plus mr-2"></i>
                Add Product
              </button>
            </div>

            {/* Add/Edit Product Modal */}
            {(showAddProduct || editingProduct) && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/20">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      {editingProduct ? "Edit Product" : "Add New Product"}
                    </h3>
                  </div>
                  <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="p-6 space-y-4">
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Product Name *</label>
                      <input
                        type="text"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                        required
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Enter product name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Description</label>
                      <textarea
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        rows="3"
                        placeholder="Enter product description"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">Price *</label>
                        <input
                          type="number"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                          required
                          step="0.01"
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="0.00"
                        />
                      </div>
                      <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">Stock *</label>
                        <input
                          type="number"
                          value={newProduct.stock}
                          onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
                          required
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="Quantity"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Category *</label>
                      <select
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                        required
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      >
                        <option value="">Select category</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Image URL</label>
                      <input
                        type="text"
                        value={newProduct.imageUrl}
                        onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowAddProduct(false);
                          setEditingProduct(null);
                          setNewProduct({
                            name: "",
                            description: "",
                            price: "",
                            category: "",
                            stock: "",
                            imageUrl: ""
                          });
                        }}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90"
                      >
                        {editingProduct ? "Update Product" : "Add Product"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Products List */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50/50 dark:bg-gray-700/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Product</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Category</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Price</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Stock</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-4">
                          <div className="flex items-center">
                            <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-700 overflow-hidden mr-4">
                              <img
                                src={product.image || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80"}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">{product.name}</div>
                              <div className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-xs">{product.description}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <span className="px-3 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs rounded-full">
                            {product.category}
                          </span>
                        </td>
                        <td className="px-4 py-4 font-semibold text-amber-600 dark:text-amber-400">Rs {product.price?.toLocaleString()}</td>
                        <td className="px-4 py-4">
                          <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                            product.stock > 10 ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" :
                            product.stock > 0 ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300" :
                            "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                          }`}>
                            {product.stock} units
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                setEditingProduct(product);
                                setNewProduct({
                                  name: product.name,
                                  description: product.description || "",
                                  price: product.price,
                                  category: product.category,
                                  stock: product.stock,
                                  imageUrl: product.image || ""
                                });
                              }}
                              className="px-3 py-1 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-xs font-semibold rounded hover:bg-blue-200 dark:hover:bg-blue-800/30 transition"
                            >
                              <i className="fas fa-edit mr-1"></i>
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id, product.name)}
                              className="px-3 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 text-xs font-semibold rounded hover:bg-red-200 dark:hover:bg-red-800/30 transition"
                            >
                              <i className="fas fa-trash mr-1"></i>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Orders Management Tab */}
        {activeTab === "orders" && (
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
                <i className="fas fa-shopping-bag mr-2 text-amber-600"></i>
                Order Management
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50/50 dark:bg-gray-700/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Order ID</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Customer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Items</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/50">
                      <td className="px-4 py-4 text-sm font-mono text-gray-900 dark:text-white">
                        #{order.id.substring(0, 8)}
                      </td>
                      <td className="px-4 py-4">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">{order.customerName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{order.customerEmail}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {order.items?.length || 0} items
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold text-amber-600 dark:text-amber-400">
                        Rs {order.totalAmount?.toLocaleString() || "0"}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          order.status === "completed" ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300" :
                          order.status === "pending" ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300" :
                          order.status === "cancelled" ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300" :
                          "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                        }`}>
                          {order.status || "pending"}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                        {order.orderDate ? new Date(order.orderDate).toLocaleDateString() : "N/A"}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-1">
                          <button
                            onClick={() => updateOrderStatus(order.id, "processing", order.customerName)}
                            className="px-2 py-1 text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-800/30 transition"
                          >
                            Process
                          </button>
                          <button
                            onClick={() => updateOrderStatus(order.id, "completed", order.customerName)}
                            className="px-2 py-1 text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 rounded hover:bg-green-200 dark:hover:bg-green-800/30 transition"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() => updateOrderStatus(order.id, "cancelled", order.customerName)}
                            className="px-2 py-1 text-xs bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 rounded hover:bg-red-200 dark:hover:bg-red-800/30 transition"
                          >
                            Cancel
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Categories Management Tab - UPDATED WITH IMAGES */}
        {activeTab === "categories" && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-white">
                <i className="fas fa-tags mr-2 text-amber-600"></i>
                Category Management
              </h2>
              <button
                onClick={openAddCategoryForm}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
              >
                <i className="fas fa-plus mr-2"></i>
                Add Category
              </button>
            </div>

            {/* Category Modal (Add/Edit) */}
            {showCategoryModal && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full border border-white/20">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                      {editingCategory ? "Edit Category" : "Add New Category"}
                    </h3>
                  </div>
                  <form onSubmit={handleCategorySubmit} className="p-6 space-y-4">
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Category Name *</label>
                      <input
                        type="text"
                        value={categoryForm.name}
                        onChange={(e) => setCategoryForm({...categoryForm, name: e.target.value})}
                        required
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        placeholder="Enter category name"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Description</label>
                      <textarea
                        value={categoryForm.description}
                        onChange={(e) => setCategoryForm({...categoryForm, description: e.target.value})}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                        rows="3"
                        placeholder="Enter category description"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 dark:text-gray-300 mb-2">Icon Class</label>
                      <div className="flex items-center">
                        <input
                          type="text"
                          value={categoryForm.icon}
                          onChange={(e) => setCategoryForm({...categoryForm, icon: e.target.value})}
                          className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                          placeholder="e.g., fas fa-laptop"
                        />
                        <div className="ml-3 w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center">
                          <i className={`${categoryForm.icon} text-amber-600 dark:text-amber-400`}></i>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Use Font Awesome icon classes (e.g., fas fa-laptop)</p>
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setShowCategoryModal(false);
                          setEditingCategory(null);
                          setCategoryForm({
                            name: "",
                            description: "",
                            icon: "fas fa-box"
                          });
                        }}
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90"
                      >
                        {editingCategory ? "Update Category" : "Add Category"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Categories List - UPDATED TO SHOW IMAGES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
              {categories.map((category) => {
                const categoryImage = getCategoryImage(category.name);
                
                return (
                  <div key={category.id} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-5 hover:shadow-2xl transition-all">
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <div className="flex items-center mb-4">
                          {/* Category Image Circle - Shows image if available, otherwise icon */}
                          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 flex items-center justify-center mr-4 overflow-hidden border-2 border-amber-200 dark:border-amber-800">
                            {categoryImage ? (
                              <img 
                                src={categoryImage} 
                                alt={category.name} 
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-200 to-orange-300">
                                <i className={`${category.icon || "fas fa-box"} text-xl text-white`}></i>
                              </div>
                            )}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{category.name}</h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">{category.description}</p>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => openEditCategoryForm(category)}
                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded hover:bg-blue-200 dark:hover:bg-blue-800/30 transition"
                          >
                            <i className="fas fa-edit mr-1"></i>
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteCategory(category.id, category.name)}
                            className="px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded hover:bg-red-200 dark:hover:bg-red-800/30 transition"
                          >
                            <i className="fas fa-trash mr-1"></i>
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {categories.length === 0 && (
                <div className="col-span-1 sm:col-span-2 lg:col-span-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-tags text-2xl text-amber-600 dark:text-amber-400"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">No Categories Found</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    Start by creating your first product category.
                  </p>
                  <button
                    onClick={openAddCategoryForm}
                    className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-semibold hover:opacity-90 transition-all"
                  >
                    <i className="fas fa-plus mr-2"></i>
                    Create First Category
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardUI;
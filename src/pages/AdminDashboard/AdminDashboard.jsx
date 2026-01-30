import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { db } from "../../firebase.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  addDoc,
  getDoc
} from "firebase/firestore";
import toast from "react-hot-toast";
import AdminDashboardUI from "./AdminDashboardUI.jsx";

const AdminDashboard = () => {
  const { currentUser, isAdmin, checkAdminRole, loading } = useAuth();
  const [activeTab, setActiveTab] = useState("users");
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [adminLoading, setAdminLoading] = useState(true);
  const [verifiedAdmin, setVerifiedAdmin] = useState(false);
  
  // Product Management States
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    imageUrl: ""
  });
  
  // Category Management States
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    icon: "fas fa-box"
  });

  // Verify admin status on component mount
  useEffect(() => {
    const verifyAdminAccess = async () => {
      if (!currentUser) {
        setAdminLoading(false);
        return;
      }

      const adminCheck = await checkAdminRole();
      setVerifiedAdmin(adminCheck);
      
      if (adminCheck) {
        // Load all data
        fetchUsers();
        fetchProducts();
        fetchOrders();
        fetchCategories();
      }
      
      setAdminLoading(false);
    };

    if (!loading) {
      verifyAdminAccess();
    }
  }, [currentUser, loading, isAdmin, checkAdminRole]);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "users"));
      const usersData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(usersData);
    } catch (error) {
      toast.error("Failed to fetch users");
    }
  };

  // Fetch all products
  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "products"));
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData);
    } catch (error) {
      toast.error("Failed to fetch products");
    }
  };

  // Fetch all orders
  const fetchOrders = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "orders"));
      const ordersData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setOrders(ordersData.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate)));
    } catch (error) {
      toast.error("Failed to fetch orders");
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "categories"));
      const categoriesData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCategories(categoriesData);
    } catch (error) {
      console.log("Categories collection doesn't exist or is empty");
      setCategories([]);
    }
  };

  // Toggle user status
  const toggleUserStatus = async (userId, currentStatus, userName) => {
    try {
      const userRef = doc(db, "users", userId);
      const newStatus = currentStatus === "active" ? "disabled" : "active";
      
      await updateDoc(userRef, {
        status: newStatus,
        updatedAt: new Date()
      });
      
      toast.success(`${userName} ${newStatus === "active" ? "enabled" : "disabled"} successfully!`);
      fetchUsers();
    } catch (error) {
      toast.error("Failed to update user status");
    }
  };

  // Change user role
  const changeUserRole = async (userId, currentRole, userName) => {
    try {
      const userRef = doc(db, "users", userId);
      const newRole = currentRole === "admin" ? "customer" : "admin";
      
      await updateDoc(userRef, {
        role: newRole,
        updatedAt: new Date()
      });
      
      toast.success(`${userName} role changed to ${newRole}!`);
      fetchUsers();
    } catch (error) {
      toast.error("Failed to change user role");
    }
  };

  // Add new product
  const handleAddProduct = async (e) => {
    e.preventDefault();
    
    try {
      // Add product to Firestore
      await addDoc(collection(db, "products"), {
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        stock: parseInt(newProduct.stock),
        image: newProduct.imageUrl || "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80",
        createdAt: new Date(),
        updatedAt: new Date(),
        status: "active"
      });
      
      toast.success("Product added successfully!");
      setShowAddProduct(false);
      setNewProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        imageUrl: ""
      });
      fetchProducts();
    } catch (error) {
      toast.error("Failed to add product");
    }
  };

  // Update product
  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    
    try {
      const productRef = doc(db, "products", editingProduct.id);
      
      await updateDoc(productRef, {
        name: newProduct.name,
        description: newProduct.description,
        price: parseFloat(newProduct.price),
        category: newProduct.category,
        stock: parseInt(newProduct.stock),
        image: newProduct.imageUrl || editingProduct.image,
        updatedAt: new Date()
      });
      
      toast.success("Product updated successfully!");
      setEditingProduct(null);
      setNewProduct({
        name: "",
        description: "",
        price: "",
        category: "",
        stock: "",
        imageUrl: ""
      });
      fetchProducts();
    } catch (error) {
      toast.error("Failed to update product");
    }
  };

  // Delete product
  const handleDeleteProduct = async (productId, productName) => {
    if (!window.confirm(`Are you sure you want to delete "${productName}"?`)) return;
    
    try {
      await deleteDoc(doc(db, "products", productId));
      toast.success("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      toast.error("Failed to delete product");
    }
  };

  // Open category form for adding
  const openAddCategoryForm = () => {
    setEditingCategory(null);
    setCategoryForm({
      name: "",
      description: "",
      icon: "fas fa-box"
    });
    setShowCategoryModal(true);
  };

  // Open category form for editing
  const openEditCategoryForm = (category) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description || "",
      icon: category.icon || "fas fa-box"
    });
    setShowCategoryModal(true);
  };

  // Handle category form submit (both add and edit)
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingCategory) {
        // Update existing category
        const categoryRef = doc(db, "categories", editingCategory.id);
        await updateDoc(categoryRef, {
          name: categoryForm.name,
          description: categoryForm.description,
          icon: categoryForm.icon,
          updatedAt: new Date()
        });
        toast.success("Category updated successfully!");
      } else {
        // Add new category
        await addDoc(collection(db, "categories"), {
          name: categoryForm.name,
          description: categoryForm.description,
          icon: categoryForm.icon,
          createdAt: new Date(),
          updatedAt: new Date()
        });
        toast.success("Category added successfully!");
      }
      
      // Reset form and close modal
      setShowCategoryModal(false);
      setEditingCategory(null);
      setCategoryForm({
        name: "",
        description: "",
        icon: "fas fa-box"
      });
      
      // Refresh categories list
      fetchCategories();
    } catch (error) {
      toast.error("Failed to save category");
      console.error("Error saving category:", error);
    }
  };

  // Delete category
  const handleDeleteCategory = async (categoryId, categoryName) => {
    // Check if any products are using this category
    const productsInCategory = products.filter(product => 
      product.category?.toLowerCase() === categoryName.toLowerCase()
    );
    
    if (productsInCategory.length > 0) {
      toast.error(`Cannot delete "${categoryName}" because it has ${productsInCategory.length} product(s). Please reassign products first.`);
      return;
    }
    
    if (!window.confirm(`Are you sure you want to delete "${categoryName}" category?`)) return;
    
    try {
      await deleteDoc(doc(db, "categories", categoryId));
      toast.success("Category deleted successfully!");
      fetchCategories();
    } catch (error) {
      toast.error("Failed to delete category");
      console.error("Error deleting category:", error);
    }
  };

  // Update order status with stock reduction
  const updateOrderStatus = async (orderId, newStatus, customerName) => {
    try {
      const orderRef = doc(db, "orders", orderId);
      const orderSnap = await getDoc(orderRef);
      const orderData = orderSnap.data();
      
      // If status is being changed to "completed", reduce stock
      if (newStatus === "completed" && orderData.status !== "completed") {
        // Reduce stock for each item in the order
        for (const item of orderData.items) {
          const productRef = doc(db, "products", item.id);
          const productSnap = await getDoc(productRef);
          
          if (productSnap.exists()) {
            const product = productSnap.data();
            const newStock = Math.max(0, product.stock - item.quantity);
            
            await updateDoc(productRef, {
              stock: newStock,
              updatedAt: new Date()
            });
            
            // If stock reaches 0, update status to out_of_stock
            if (newStock === 0) {
              await updateDoc(productRef, {
                status: "out_of_stock"
              });
            }
          }
        }
      }
      
      // If status is being changed from "completed" to something else, restore stock
      if (orderData.status === "completed" && newStatus !== "completed") {
        // Restore stock for each item in the order
        for (const item of orderData.items) {
          const productRef = doc(db, "products", item.id);
          const productSnap = await getDoc(productRef);
          
          if (productSnap.exists()) {
            const product = productSnap.data();
            const newStock = product.stock + item.quantity;
            
            await updateDoc(productRef, {
              stock: newStock,
              status: "active",
              updatedAt: new Date()
            });
          }
        }
      }
      
      // Update order status
      await updateDoc(orderRef, {
        status: newStatus,
        updatedAt: new Date()
      });
      
      toast.success(`Order status updated to ${newStatus} for ${customerName}`);
      fetchOrders();
      fetchProducts(); // Refresh products to show updated stock
    } catch (error) {
      console.error("Error updating order status:", error);
      toast.error("Failed to update order status");
    }
  };

  // Show loading
  if (loading || adminLoading) {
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
          <p className="text-gray-600 dark:text-gray-300">Loading Admin Dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect if not logged in
  if (!currentUser) {
    return <Navigate to="/signin" replace />;
  }

  // If not admin
  if (!verifiedAdmin) {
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
        
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl p-8 max-w-md text-center border border-white/20 relative z-10">
          <div className="w-16 h-16 bg-gradient-to-r from-red-100 to-pink-100 dark:from-red-900/30 dark:to-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-ban text-2xl text-red-600"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Admin access required.
          </p>
          <a 
            href="/" 
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full font-semibold hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
          >
            <i className="fas fa-home mr-2"></i>
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  // Pass all data and functions to UI component
  return (
    <AdminDashboardUI
      // State
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      users={users}
      products={products}
      orders={orders}
      categories={categories}
      currentUser={currentUser}
      
      // Product Management
      showAddProduct={showAddProduct}
      setShowAddProduct={setShowAddProduct}
      editingProduct={editingProduct}
      setEditingProduct={setEditingProduct}
      newProduct={newProduct}
      setNewProduct={setNewProduct}
      
      // Category Management
      showCategoryModal={showCategoryModal}
      setShowCategoryModal={setShowCategoryModal}
      editingCategory={editingCategory}
      setEditingCategory={setEditingCategory}
      categoryForm={categoryForm}
      setCategoryForm={setCategoryForm}
      
      // Functions
      toggleUserStatus={toggleUserStatus}
      changeUserRole={changeUserRole}
      handleAddProduct={handleAddProduct}
      handleUpdateProduct={handleUpdateProduct}
      handleDeleteProduct={handleDeleteProduct}
      openAddCategoryForm={openAddCategoryForm}
      openEditCategoryForm={openEditCategoryForm}
      handleCategorySubmit={handleCategorySubmit}
      handleDeleteCategory={handleDeleteCategory}
      updateOrderStatus={updateOrderStatus}
    />
  );
};

export default AdminDashboard;
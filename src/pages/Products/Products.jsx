import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { db } from "../../firebase";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import ProductsUI from "./ProductsUI";

const Products = () => {
  // State management
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);

  // Hooks
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const location = useLocation();

  // Get search query from URL
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search');

  // Fetch detailed product information
  const fetchProductDetails = async (productId) => {
    try {
      const productRef = doc(db, "products", productId);
      const productSnap = await getDoc(productRef);
      
      if (productSnap.exists()) {
        return {
          id: productSnap.id,
          ...productSnap.data()
        };
      }
      return null;
    } catch (error) {
      console.error("Error fetching product details:", error);
      return null;
    }
  };

  // Fetch products from Firebase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const productData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        setProducts(productData);
        setFilteredProducts(productData);
        
        if (searchQuery) {
          setSearchTerm(searchQuery);
          const filtered = productData.filter(product =>
            product.name?.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setFilteredProducts(filtered);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery]);

  // Handle search functionality
  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (!term.trim()) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name?.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  };

  // Handle add to cart with authentication check
  const handleAddToCart = async (product) => {
    if (!currentUser) {
      setSelectedProduct(product);
      setShowLoginModal(true);
      return;
    }
    
    await addToCart(product, 1);
  };

  // Handle quick view
  const handleQuickView = async (product) => {
    // Show loading state
    setQuickViewProduct({ ...product, loading: true });
    setShowQuickView(true);
    
    // Fetch detailed product information
    const detailedProduct = await fetchProductDetails(product.id);
    
    if (detailedProduct) {
      setQuickViewProduct({
        ...detailedProduct,
        description: detailedProduct.description || "No description available for this product.",
        loading: false
      });
    } else {
      setQuickViewProduct({
        ...product,
        description: "No description available for this product.",
        loading: false
      });
    }
  };

  // Close quick view modal
  const closeQuickView = () => {
    setShowQuickView(false);
    setQuickViewProduct(null);
  };

  // Handle add to cart from quick view
  const handleAddToCartFromQuickView = async () => {
    if (quickViewProduct) {
      await handleAddToCart(quickViewProduct);
    }
  };

  // Clear search functionality
  const clearSearch = () => {
    setSearchTerm("");
    setFilteredProducts(products);
  };

  // Get product image
  const getProductImage = (product) => {
    if (product.image && product.image.trim() !== '' && product.image !== "null") {
      return product.image;
    }
    
    return "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
  };

  // Pass all state and handlers to UI component
  return (
    <ProductsUI
      loading={loading}
      filteredProducts={filteredProducts}
      searchTerm={searchTerm}
      handleSearch={handleSearch}
      clearSearch={clearSearch}
      handleAddToCart={handleAddToCart}
      showLoginModal={showLoginModal}
      setShowLoginModal={setShowLoginModal}
      selectedProduct={selectedProduct}
      products={products}
      quickViewProduct={quickViewProduct}
      showQuickView={showQuickView}
      onQuickView={handleQuickView}
      onCloseQuickView={closeQuickView}
      onAddToCartFromQuickView={handleAddToCartFromQuickView}
      getProductImage={getProductImage}
    />
  );
};

export default Products;
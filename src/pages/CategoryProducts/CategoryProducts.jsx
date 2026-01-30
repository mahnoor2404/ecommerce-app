// C:\Ecommerce-app\ecommerce-app\src\pages\CategoryProducts\CategoryProducts.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase";
import { collection, getDocs, doc, getDoc } from "firebase/firestore";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import LoginModal from "../../components/LoginModal/LoginModal";
import toast from "react-hot-toast";
import CategoryProductsUI from "./CategoryProductsUI";

const CategoryProducts = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categoryName, setCategoryName] = useState("");
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortOption, setSortOption] = useState("featured");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        
        if (!categoryId) {
          setCategoryName("Unknown Category");
          setProducts([]);
          setFilteredProducts([]);
          setLoading(false);
          return;
        }
        
        const formattedCategoryName = categoryId
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        setCategoryName(formattedCategoryName);
        
        const productsRef = collection(db, "products");
        const querySnapshot = await getDocs(productsRef);
        
        const allProducts = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        const filteredProducts = allProducts.filter(product => {
          if (!product.category) return false;
          
          const productCategory = product.category.toLowerCase();
          const urlCategory = categoryId.toLowerCase();
          const formattedCategory = formattedCategoryName.toLowerCase();
          
          const matches = (
            productCategory === urlCategory ||
            productCategory === formattedCategory ||
            productCategory.includes(urlCategory) ||
            productCategory.includes(formattedCategory) ||
            (urlCategory.includes('fashion') && (productCategory.includes('fashion') || productCategory.includes('clothes') || productCategory.includes('clothing') || productCategory.includes('shirt'))) ||
            (urlCategory.includes('electronic') && (productCategory.includes('electronic') || productCategory.includes('gadget') || productCategory.includes('tech'))) ||
            (urlCategory.includes('home') && (productCategory.includes('home') || productCategory.includes('decor') || productCategory.includes('living') || productCategory.includes('furniture'))) ||
            (urlCategory.includes('accessor') && (productCategory.includes('accessor') || productCategory.includes('jewelry') || productCategory.includes('watch') || productCategory.includes('bag') || productCategory.includes('sunglasses'))) ||
            urlCategory.includes(productCategory) ||
            formattedCategory.includes(productCategory)
          );
          
          return matches;
        });
        
        setProducts(filteredProducts);
        setFilteredProducts(filteredProducts);
        
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
        setProducts([]);
        setFilteredProducts([]);
      } finally {
        setLoading(false);
      }
    };

    if (categoryId) {
      fetchProducts();
    }
  }, [categoryId]);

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

  // Sort products based on selected option
  const sortProducts = (option) => {
    let sorted = [...filteredProducts];
    
    switch (option) {
      case "price-low-to-high":
        sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-high-to-low":
        sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "name-a-z":
        sorted.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
        break;
      case "name-z-a":
        sorted.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
        break;
      case "stock-high-to-low":
        sorted.sort((a, b) => (b.stock || 0) - (a.stock || 0));
        break;
      default: // "featured"
        // Keep original order (as fetched)
        break;
    }
    
    setFilteredProducts(sorted);
  };

  useEffect(() => {
    sortProducts(sortOption);
  }, [sortOption]);

  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  const handleAddToCart = async (product) => {
    if (!currentUser) {
      setSelectedProduct(product);
      setShowLoginModal(true);
      return;
    }
    
    await addToCart(product, 1);
  };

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

  const closeQuickView = () => {
    setShowQuickView(false);
    setQuickViewProduct(null);
  };

  const handleAddToCartFromQuickView = async () => {
    if (quickViewProduct) {
      await handleAddToCart(quickViewProduct);
    }
  };

  const getProductImage = (product) => {
    if (product.image && product.image.trim() !== '' && product.image !== "null") {
      return product.image;
    }
    
    return "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&q=80";
  };

  // Props to pass to UI component
  const uiProps = {
    loading,
    products: filteredProducts,
    categoryName,
    sortOption,
    showLoginModal,
    selectedProduct,
    quickViewProduct,
    showQuickView,
    onSortChange: handleSortChange,
    onAddToCart: handleAddToCart,
    onQuickView: handleQuickView,
    onCloseQuickView: closeQuickView,
    onAddToCartFromQuickView: handleAddToCartFromQuickView,
    onCloseModal: () => setShowLoginModal(false),
    getProductImage
  };

  return <CategoryProductsUI {...uiProps} />;
};

export default CategoryProducts;
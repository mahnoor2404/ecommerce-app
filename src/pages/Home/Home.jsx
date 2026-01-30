// C:\Ecommerce-app\ecommerce-app\src\pages\Home\Home.jsx
import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { collection, getDocs, limit, query, doc, getDoc } from "firebase/firestore";
import toast from "react-hot-toast";
import HomeUI from "./HomeUI";
import clothesImg from "../../assets/images/clothes.webp";
import electronicsImg from "../../assets/images/Electronics.jpg";
import accessoriesImg from "../../assets/images/accessories.jpg";
import homeDecorImg from "../../assets/images/Home-Decor.webp";

const Home = () => {
  const [countdown, setCountdown] = useState({
    days: 12,
    hours: 5,
    minutes: 32,
    seconds: 18
  });

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { addToCart } = useCart();
  const { currentUser } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showQuickView, setShowQuickView] = useState(false);

  // Fetch categories from Firebase
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const categoriesRef = collection(db, "categories");
        const querySnapshot = await getDocs(categoriesRef);
        
        const categoryData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        const mappedCategories = categoryData.map(cat => {
          let icon, color;
          const catName = cat.name?.toLowerCase() || "";
          
          if (catName.includes('fashion') || catName.includes('clothes') || catName.includes('clothing')) {
            icon = "fas fa-tshirt";
            color = "from-pink-400/60 to-purple-400/60";
          } else if (catName.includes('electronic') || catName.includes('gadget') || catName.includes('electronics')) {
            icon = "fas fa-laptop";
            color = "from-blue-400/60 to-indigo-400/60";
          } else if (catName.includes('home') || catName.includes('living') || catName.includes('decor')) {
            icon = "fas fa-couch";
            color = "from-green-400/60 to-teal-400/60";
          } else if (catName.includes('accessor') || catName.includes('accessories')) {
            icon = "fas fa-gem";
            color = "from-yellow-400/60 to-orange-400/60";
          } else if (catName.includes('sports')) {
            icon = "fas fa-futbol";
            color = "from-red-400/60 to-orange-400/60";
          } else if (catName.includes('books')) {
            icon = "fas fa-book";
            color = "from-indigo-400/60 to-purple-400/60";
          } else {
            icon = "fas fa-shopping-bag";
            color = "from-gray-400/60 to-gray-500/60";
          }
          
          let backgroundImage = "";
          if (catName.includes('fashion') || catName.includes('clothes') || catName.includes('clothing')) {
            backgroundImage = clothesImg;
          } else if (catName.includes('electronic') || catName.includes('electronics')) {
            backgroundImage = electronicsImg;
          } else if (catName.includes('accessor') || catName.includes('accessories')) {
            backgroundImage = accessoriesImg;
          } else if (catName.includes('home') || catName.includes('decor')) {
            backgroundImage = homeDecorImg;
          } else {
            backgroundImage = clothesImg;
          }
          
          return {
            id: cat.id,
            name: cat.name || "Unnamed Category",
            icon,
            description: cat.description || "Explore collection",
            color,
            backgroundImage,
            route: `/category/${cat.name?.toLowerCase().replace(/\s+/g, '-')}`
          };
        });
        
        setCategories(mappedCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([
          { 
            id: "fashion", 
            name: "Fashion", 
            icon: "fas fa-tshirt", 
            description: "Trendy Clothing", 
            color: "from-pink-400/60 to-purple-400/60",
            backgroundImage: clothesImg,
            route: "/category/fashion"
          },
          { 
            id: "electronics", 
            name: "Electronics", 
            icon: "fas fa-laptop", 
            description: "Latest Gadgets", 
            color: "from-blue-400/60 to-indigo-400/60",
            backgroundImage: electronicsImg,
            route: "/category/electronics"
          },
          { 
            id: "home", 
            name: "Home & Living", 
            icon: "fas fa-couch", 
            description: "Decor & More", 
            color: "from-green-400/60 to-teal-400/60",
            backgroundImage: homeDecorImg,
            route: "/category/home-decor"
          },
          { 
            id: "accessories", 
            name: "Accessories", 
            icon: "fas fa-gem", 
            description: "Style Essentials", 
            color: "from-yellow-400/60 to-orange-400/60",
            backgroundImage: accessoriesImg,
            route: "/category/accessories"
          }
        ]);
      }
    };

    fetchCategories();
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        let { days, hours, minutes, seconds } = prev;
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          days--;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Fetch all products from Firebase
  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const productsRef = collection(db, "products");
        const q = query(productsRef, limit(8));
        const querySnapshot = await getDocs(q);
        
        const productData = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));
        
        setFeaturedProducts(productData);
        setFilteredProducts(productData);
      } catch (error) {
        console.error("Error fetching products:", error);
        toast.error("Failed to load products");
        setFeaturedProducts([]);
        setFilteredProducts([]);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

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

  // Filter products by category
  const filterByCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    
    if (categoryId === "all") {
      setFilteredProducts(featuredProducts);
    } else {
      const selectedCat = categories.find(cat => cat.id === categoryId);
      if (!selectedCat) {
        setFilteredProducts([]);
        return;
      }
      
      const filtered = featuredProducts.filter(product => {
        if (!product.category) return false;
        
        const productCategory = product.category.toLowerCase().trim();
        const selectedCategoryName = selectedCat.name.toLowerCase().trim();
        
        return productCategory === selectedCategoryName || 
               productCategory.includes(selectedCategoryName) ||
               selectedCategoryName.includes(productCategory);
      });
      
      setFilteredProducts(filtered);
    }
    
    setTimeout(() => {
      const featuredSection = document.getElementById('featured-products');
      if (featuredSection) {
        featuredSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  // Handle add to cart
  const handleAddToCart = async (product) => {
    if (!currentUser) {
      setSelectedProduct(product);
      setShowLoginModal(true);
      return;
    }

    const success = await addToCart(product, 1);
    if (success) {
      toast.success(`${product.name} added to cart!`);
    }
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

  // Get product image
  const getProductImage = (product) => {
    if (product.image && product.image.trim() !== '' && product.image !== "null") {
      return product.image;
    }
    
    return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgZmlsbD0iI2YzZjNmMyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiNjM2MzYzMiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBJbWFnZTwvdGV4dD48L3N2Zz4=';
  };

  // Get product rating
  const getProductRating = () => {
    return 4.0;
  };

  // Handle newsletter subscription
  const handleNewsletterSubscribe = () => {
    toast.success("Subscribed successfully!");
  };

  // Handle social media click
  const handleSocialMediaClick = (platform) => {
    toast(`${platform} link clicked (design only)`);
  };

  // Handle footer link click
  const handleFooterLinkClick = (linkName) => {
    toast(`${linkName} link clicked (design only)`);
  };

  return (
    <HomeUI
      // State
      countdown={countdown}
      featuredProducts={featuredProducts}
      loadingProducts={loadingProducts}
      selectedCategory={selectedCategory}
      filteredProducts={filteredProducts}
      categories={categories}
      showLoginModal={showLoginModal}
      selectedProduct={selectedProduct}
      quickViewProduct={quickViewProduct}
      showQuickView={showQuickView}
      
      // Handlers
      handleAddToCart={handleAddToCart}
      filterByCategory={filterByCategory}
      setShowLoginModal={setShowLoginModal}
      getProductImage={getProductImage}
      getProductRating={getProductRating}
      handleNewsletterSubscribe={handleNewsletterSubscribe}
      handleSocialMediaClick={handleSocialMediaClick}
      handleFooterLinkClick={handleFooterLinkClick}
      onQuickView={handleQuickView}
      onCloseQuickView={closeQuickView}
      onAddToCartFromQuickView={handleAddToCartFromQuickView}
    />
  );
};

export default Home;
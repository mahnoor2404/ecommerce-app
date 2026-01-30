// C:\Ecommerce-app\ecommerce-app\src\pages\CategoriesPage\CategoriesPage.jsx
import React from "react";
import CategoriesPageUI from "./CategoriesPageUI";

const CategoriesPage = () => {
  // Data and business logic
  const categories = [
    {
      name: "Clothes",
      path: "/category/clothes",
      description: "Trendy styles for everyone",
      image: require("../../assets/images/clothes.webp"),
      color: "from-pink-400 via-purple-400 to-indigo-500"
    },
    {
      name: "Electronics",
      path: "/category/electronics",
      description: "Latest tech & gadgets",
      image: require("../../assets/images/Electronics.jpg"),
      color: "from-blue-400 via-cyan-400 to-teal-500"
    },
    {
      name: "Accessories",
      path: "/category/accessories",
      description: "Complete your style",
      image: require("../../assets/images/accessories.jpg"),
      color: "from-amber-400 via-orange-400 to-red-500"
    },
    {
      name: "Home & Living",
      path: "/category/home-living",
      description: "Beautiful home essentials",
      image: require("../../assets/images/Home-Decor.webp"),
      color: "from-green-400 via-emerald-400 to-teal-500"
    },
    {
      name: "Sports",
      path: "/category/sports",
      description: "Fitness & outdoor gear",
      icon: "fas fa-futbol",
      color: "from-red-400 via-orange-400 to-yellow-500"
    },
    {
      name: "Books",
      path: "/category/books",
      description: "Knowledge & entertainment",
      icon: "fas fa-book",
      color: "from-indigo-400 via-purple-400 to-pink-500"
    }
  ];

  // Business logic functions
  const getPlaceholderImage = (categoryName) => {
    switch(categoryName.toLowerCase()) {
      case "sports":
        return "https://images.unsplash.com/photo-1579952363873-27f1bddcd08e?w=400&q=80";
      case "books":
        return "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w-400&q=80";
      default:
        return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&q=80";
    }
  };

  return (
    <CategoriesPageUI 
      categories={categories}
      getPlaceholderImage={getPlaceholderImage}
    />
  );
};

export default CategoriesPage;
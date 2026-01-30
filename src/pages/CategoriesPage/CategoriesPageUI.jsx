// C:\Ecommerce-app\ecommerce-app\src\pages\CategoriesPage\CategoriesPageUI.jsx
import React from "react";
import { Link } from "react-router-dom";

const CategoriesPageUI = ({ categories, getPlaceholderImage }) => {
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
      <div className="absolute w-48 h-48 sm:w-64 sm:h-64 bg-amber-300 rounded-full -top-24 -left-24 sm:-top-32 sm:-left-32 opacity-10 animate-float"></div>
      <div className="absolute w-40 h-40 sm:w-56 sm:h-56 bg-orange-300 rounded-full top-1/3 -right-16 sm:-right-20 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-32 h-32 sm:w-48 sm:h-48 bg-yellow-300 rounded-full bottom-12 left-1/4 opacity-10 animate-float delay-400"></div>

      {/* Hero Header */}
      <div className="relative bg-gradient-to-r from-amber-600/90 via-orange-600/90 to-amber-600/90 dark:from-amber-900/90 dark:via-orange-900/90 dark:to-amber-900/90 text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-block mb-4 animate-fade-in-up">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
              ✨ Explore Collections
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fade-in-up delay-200">
            Shop by <span className="bg-gradient-to-r from-amber-300 to-orange-300 bg-clip-text text-transparent">Category</span>
          </h1>
          <p className="text-lg sm:text-xl text-amber-100 mb-8 animate-fade-in-up delay-400">
            Browse all our premium product categories
          </p>
          <Link 
            to="/"
            className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-all hover:scale-105 transform animate-fade-in-up delay-600"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Home
          </Link>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            All <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Categories</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our carefully curated collections designed to elevate your lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={category.path}
              className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-300 block border border-white/20 hover:border-amber-200 dark:hover:border-amber-500/30"
            >
              <div className={`relative bg-gradient-to-br ${category.color} h-48 sm:h-56 flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition duration-300"></div>
                
                {/* Animated background circle */}
                <div className="absolute w-32 h-32 bg-white/20 rounded-full group-hover:scale-150 transition-transform duration-500"></div>
                
                {/* Category Content */}
                <div className="relative z-10 transform group-hover:scale-110 transition duration-300">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-white/40 shadow-lg group-hover:border-white/60 transition-all duration-300">
                    {category.image ? (
                      // Use imported image for categories that have one
                      <img
                        src={category.image.default || category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      // Use placeholder for categories without specific images
                      <div className="w-full h-full bg-gradient-to-br from-white/30 to-white/10 backdrop-blur-sm flex items-center justify-center">
                        <i className={`${category.icon} text-5xl sm:text-6xl text-white drop-shadow-lg`}></i>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="p-5 sm:p-6 text-center">
                <h3 className="font-bold text-xl sm:text-2xl mb-2 text-gray-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                  {category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm sm:text-base">
                  {category.description}
                </p>
                <span className="inline-flex items-center text-amber-600 dark:text-amber-400 font-semibold hover:text-amber-700 dark:hover:text-amber-300 transition group-hover:translate-x-2">
                  Browse Collection
                  <i className="fas fa-arrow-right ml-2 group-hover:ml-3 transition-all"></i>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 dark:from-amber-900/20 dark:via-orange-900/20 dark:to-amber-900/20 rounded-2xl p-6 sm:p-8 border border-amber-200/30 dark:border-amber-500/20">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Can't find what you're looking for?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Explore our complete collection with thousands of products across all categories
            </p>
            <Link 
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full hover:opacity-90 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              <i className="fas fa-search mr-2"></i>
              View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-8 sm:pt-10 pb-6 sm:pb-8 mt-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Logo & Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 w-10 h-10 rounded-lg flex items-center justify-center">
                  <i className="fas fa-store text-white text-lg"></i>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  ShopLuxe
                </span>
              </div>
              <p className="text-sm text-gray-400">
                Your premium destination for quality products. We deliver excellence with every purchase.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                {["Home", "All Products", "Categories", "About Us", "Contact Us"].map((item) => (
                  <li key={item}>
                    <a 
                      href="#" 
                      onClick={(e) => { e.preventDefault(); }}
                      className="text-sm text-gray-400 hover:text-amber-400 transition flex items-center"
                    >
                      <i className="fas fa-chevron-right text-xs mr-2"></i> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-bold mb-4 text-white">Need Help?</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <i className="fas fa-envelope text-amber-400 mr-3"></i>
                  <span className="text-sm text-gray-400">support@shopluxe.com</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-phone text-amber-400 mr-3"></i>
                  <span className="text-sm text-gray-400">+92 300 1234567</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-clock text-amber-400 mr-3"></i>
                  <span className="text-sm text-gray-400">24/7 Customer Support</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-500">
              © {new Date().getFullYear()} ShopLuxe. All rights reserved. | Designed with <i className="fas fa-heart text-red-500 mx-1"></i> for premium shopping
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CategoriesPageUI;
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import Navbar from "./components/Navbar/Navbar"; 
import Home from "./pages/Home/Home";
import Signin from "./pages/Signin/Signin";
import Signup from "./pages/Signup/Signup";
import UserProfile from "./pages/UserProfile/UserProfile";
import AdminDashboard from "./pages/AdminDashboard/AdminDashboard";
import CartPage from "./pages/CartPage/CartPage";
import CategoryProducts from "./pages/CategoryProducts/CategoryProducts";
import CheckoutPage from "./pages/CheckoutPage/CheckoutPage";
import Products from "./pages/Products/Products";
import OrderHistory from "./pages/OrderHistory/OrderHistory";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <>
      {/* Toaster configuration to prevent duplicates */}
      <Toaster
        position="top-right"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
            padding: '16px',
            fontSize: '14px',
            maxWidth: '400px',
            wordBreak: 'break-word'
          },
          success: {
            duration: 2000,
            style: {
              background: '#10B981',
              color: '#fff',
            },
          },
          error: {
            duration: 3000,
            style: {
              background: '#EF4444',
              color: '#fff',
            },
          },
        }}
      />
      
      <AuthProvider>
        <CartProvider>
          <Router>
            <Navbar />
            <main className="min-h-screen">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/signin" element={<Signin />} />
                <Route path="/signup" element={<Signup />} />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <UserProfile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute admin>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/category/:categoryId" element={<CategoryProducts />} />
                <Route
                  path="/checkout"
                  element={
                    <ProtectedRoute>
                      <CheckoutPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="/products" element={<Products />} />
                <Route
                  path="/orders"
                  element={
                    <ProtectedRoute>
                      <OrderHistory />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>
          </Router>
        </CartProvider>
      </AuthProvider>
    </>
  );
}

export default App;
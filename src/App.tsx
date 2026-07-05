import { BrowserRouter, Routes, Route } from "react-router-dom";

import { useCartSync } from "./hooks/useCartSync";

import Home from './pages/Home'
import Cart from './pages/Cart'
import Login from "./pages/Login";
import Register from './pages/Register'
import Navigation from './components/Navigation'
import ProductDetails from "./pages/ProductDetails";
import ProductManager from "./pages/ProductManager"
import SaleBanner from "./components/SaleBanner";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import ScrollToTop from "./effects/ScrollToTop";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import Footer from "./components/Footer";

function App() {
  useCartSync()

  return (
    // Enables client-side routing for smooth navigation between pages without a full browser refresh
    <BrowserRouter>
    <ScrollToTop />
      {/* Renders on every page by living outside the Routes component */}
      <Navigation />
      <SaleBanner />

      {/* Maps URL paths to the components that should be rendered */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/profile" element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        <Route path="/orders" element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          } 
        />
        <Route path="/orders/:id" element={
            <ProtectedRoute>
              <OrderDetails />
            </ProtectedRoute>
          } 
        />
        <Route path="/admin" element={
        <AdminRoute>
          <ProductManager />
        </AdminRoute>
      }
      />
      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App
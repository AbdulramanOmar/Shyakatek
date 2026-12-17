import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import CheckoutSuccess from "./pages/CheckoutSuccess";
import CheckoutCancel from "./pages/CheckoutCancel";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NotFound from "./pages/NotFound";
import Dashborad from "./pages/Dashborad";
import DashboradProducts from "./pages/DashboradProducts";
import LayoutDashborad from "./components/LayoutDashborad";
import DashboardOrders from "./pages/DashboardOrders";
import DashboardPayments from "./pages/DashboardPayments";
import MyOrders from "./pages/MyOrders";
import DashboardLogin from "./pages/DashboardLogin";
import DashboardStaff from "./pages/DashboardStaff";
import DashboardUsers from "./pages/DashboardUsers";
import DashboardUserDetails from "./pages/DashboardUserDetails";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <main>
     
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop" element={<Shop />} />
            <Route path="About" element={<About />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="checkout/success" element={<CheckoutSuccess />} />
            <Route path="checkout/cancel" element={<CheckoutCancel />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="my-orders" element={<MyOrders />} />
            <Route path="profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="/dashboard/login" element={<DashboardLogin />} />
          <Route path="/dashboard" element={<LayoutDashborad />}>
            <Route index element={<Dashborad />} />
            <Route path="products" element={<DashboradProducts />} />
            <Route path="orders" element={<DashboardOrders />} />
            <Route path="payments" element={<DashboardPayments />} />
            <Route path="users" element={<DashboardUsers />} />
            <Route path="users/:id" element={<DashboardUserDetails />} />
            <Route path="staff" element={<DashboardStaff />} />
          </Route>
        </Routes>
      </Router>
    </main>
  );
};

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Topnav from "./Components/Subcom/Topnav";
import Footer from "./Components/Subcom/Footer";
import Women from "./Components/Pages/Women";
import Home from "./Components/Pages/Home";
import Mens from "./Components/Pages/Mens";
import Kids from "./Components/Pages/Kids";
import ProductDetails from "./Components/Pages/ProductDetails";
import Cart from "./Components/Subcom/Cart";
import Login from "./Components/Subcom/Login";
import Checkout from "./Components/Subcom/Checkout";

function App() {
  return (
    <BrowserRouter>
      <Topnav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="women" element={<Women />} />
        <Route path="kids" element={<Kids />} />
        <Route path="/product/:category/:index" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

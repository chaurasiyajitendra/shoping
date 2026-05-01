import { Route, Routes } from "react-router"
import Home from "./fecaturs/shop/pages/Home"
import Login from "./fecaturs/Auth/Pages/Login"
import SingleProduct from "./fecaturs/shop/components/SingleProduct"
import Cart from "./fecaturs/shop/pages/Cart"
import { ToastContainer } from "react-toastify"
import Payment from "./fecaturs/shop/components/Payment"
import WishList from "./fecaturs/shop/components/WishList"

const App = () => {
  return (
    <>
    <ToastContainer position="top-right" autoClose={2000} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/products/:category" element={<Home />} />
        <Route path="/product/:id" element={<SingleProduct />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/pay" element={<Payment />} />
        <Route path="/list" element={<WishList />} />
      </Routes>
    </>
  )
}

export default App
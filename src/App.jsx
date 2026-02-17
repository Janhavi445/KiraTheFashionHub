import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/user/Home";
import Contact from "./pages/user/Contact";

import Order from "./pages/user/Order";
import Wishtlist from "./pages/user/Wishtlist";
import MyAccount from "./pages/user/MyAccount";

import Collection from "./pages/user/Collection";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import AddProduct from "./pages/admin/AddProduct";
import AllProduct from "./pages/admin/AllProduct";
import UserLayout from "./layouts/UserLayout";
import { Bounce, ToastContainer } from "react-toastify";
import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Cart from "./pages/user/Cart";



function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <Routes>

        <Route element={<UserLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<Contact />} />

          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<Order />} />
          <Route path='/myaccount' element={<MyAccount />} />
          <Route path='/wishlist' element={<Wishtlist />} />
          <Route path='/collection' element={<Collection />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='addproduct' element={<AddProduct />} />
          <Route path='addproduct/:id?' element={<AddProduct />} />
          <Route path='allproduct' element={<AllProduct />} />
        </Route>

        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
  
        {/* <Route path='/' element={<Home />} /> */}
      </Routes>
    </BrowserRouter>

  );
}

export default App;

import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login.jsx"
import Register from "./pages/Register.jsx"
import AdminDashboard from "./pages/AdminDashboard"
import AddDevice from "./pages/AddDevice"
import AdminRegister from "./pages/AdminRegister.jsx"
import Adminlogin from "./pages/Adminlogin.jsx"
import AdminCreateNotification from "./pages/AdminCreateNotification.jsx"
import Products from "./pages/Products.jsx"
import About from "./pages/About.jsx"
import Services from "./pages/Services.jsx"
import Profile from "./pages/Profile.jsx"
import Notification from "./pages/Notification.jsx"
import AuthProfile from "./pages/AuthProfile.jsx"
import Cart from "./pages/Cart.jsx"
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/admin/dashboard" element={<AdminDashboard/>}/>
        <Route path="/admin/dashboard/AddDevice" element={<AddDevice/>}/>
        <Route path="/admin/register" element={<AdminRegister/>}/>
        <Route path="/admin/login" element={<Adminlogin/>}/>
        <Route path="/admin/Cnotify" element={<AdminCreateNotification/>}/>
        <Route path="/product" element={<Products/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/Service" element={<Services/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/notification" element={<Notification/>}/>
        <Route path="/authprofile" element={<AuthProfile/>}/>
        <Route path="/cart" element={<Cart/>}/>
      </Routes>
    </div>
  )
}

export default App
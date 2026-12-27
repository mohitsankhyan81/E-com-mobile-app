
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [cartCount, setCartCount] = useState(0)

  const fetchCart = async () => {
    try {
      const response = await axios.get(
        "https://e-com-mobile-app.onrender.com/api/cart",
        { withCredentials: true }
      )

      const cart = response.data.cart || response.data.data || response.data

      const count = cart.totalItems ??
        cart.items?.reduce((total, item) => total + item.quantity, 0) ?? 0

      setCartCount(count)
    } catch (error) {
      console.log("Cart fetch error:", error)
    }
  }

  useEffect(() => {
    fetchCart()

    const updateCart = () => fetchCart()

    window.addEventListener("cartUpdated", updateCart)

    return () => {
      window.removeEventListener("cartUpdated", updateCart)
    }
  }, [])

  const navLinks = [
    { name: 'Home', path: '/', icon: '⌂' },
    { name: 'Products', path: '/product', icon: '▣' },
    { name: 'About', path: '/about', icon: '♡' },
    { name: 'Service', path: '/service', icon: '⚙' },
    { name: 'Profile', path: '/authprofile', icon: '♙' },
  ]

  return (
    <>
      <nav className="w-full bg-white px-5 py-3 flex items-center justify-between shadow-sm">

        <Link to="/" className="text-2xl font-bold text-gray-900">
          Phonol<span className="text-blue-600">.</span>
        </Link>

        <div className="flex items-center gap-5">

          <button
            className="text-xl text-gray-700 relative"
            onClick={() => navigate("/notification")}
          >
            ♧
            <span className="absolute top-0 right-0 w-2 h-2 bg-blue-600 rounded-full" />
          </button>

          <button
            className="text-xl text-gray-700 relative"
            onClick={() => navigate("/cart")}
          >
            🛒

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 min-w-5 h-5 px-1 flex items-center justify-center rounded-full bg-red-600 text-white text-[10px] font-bold">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </nav>

      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-1 py-2 z-50">
        <div className="flex items-center justify-around">
          {navLinks.map((item) => {
            const active = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1 min-w-0 flex-1 text-[10px] font-medium transition ${
                  active ? 'text-blue-600' : 'text-gray-500'
                }`}
              >
                <span className="text-xl leading-none">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}

export default Navbar

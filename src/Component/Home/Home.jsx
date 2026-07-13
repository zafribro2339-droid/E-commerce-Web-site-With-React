import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Banner from '../Banner/Banner'
import Products from '../Products/Products'
import Cart from '../Cart/Cart'
import Wishlist from '../Wishlist/Wishlist'

const Home = () => {
  const [searchterm, setSearchterm] = useState('')
  const [isscrolled, setIsScrolled] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isWishlistOpen, setIsWishlistOpen] = useState(false)

  // 🛒 کارٹ اور 💖 وش لسٹ کی لائیو اسٹیٹس
  const [cartItems, setCartItems] = useState([])
  const [wishlistItems, setWishlistItems] = useState([])

  // ➕ کارٹ میں آئٹم ایڈ کرنے کا فنکشن
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const isExist = prevItems.find((item) => item.id === product.id)
      if (isExist) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prevItems, { ...product, quantity: 1 }]
    })
    setIsCartOpen(true) // پروڈکٹ ایڈ ہوتے ہی کارٹ سائڈبار کھلے گا
  }

  // ➖ کارٹ مقدار (Quantity) تبدیل کرنے کا فنکشن
  const updateQuantity = (id, type) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id === id) {
          const newQty = type === 'plus' ? item.quantity + 1 : item.quantity - 1
          return newQty > 0 ? { ...item, quantity: newQty } : item
        }
        return item
      })
    )
  }

  // 🗑️ کارٹ سے ریموو کرنے کا فنکشن
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  // 💖 وش لسٹ میں ایڈ/ٹوگل کرنے کا فنکشن
  const toggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const isExist = prevItems.find((item) => item.id === product.id)
      if (isExist) {
        // اگر پہلے سے وش لسٹ میں ہے تو ریموو کر دو
        return prevItems.filter((item) => item.id !== product.id)
      }
      // اگر نہیں ہے تو شامل کر دو
      return [...prevItems, { ...product, date: new Date().toLocaleDateString() }]
    })
  }


  const removeFromWishlist = (id) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

 
  const clearAllWishlist = () => setWishlistItems([])

  const closeWishlist = () => setIsWishlistOpen(false)

  useEffect(() => {
    const navbarchange = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', navbarchange)
    return () => window.removeEventListener('scroll', navbarchange)
  }, [])

  const handlescroll = () => {
    const section = document.getElementById('product-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div>
      <Navbar 
        handlescroll={handlescroll}
        toggleCart={() => setIsCartOpen(!isCartOpen)}
        toggleWishlist={() => setIsWishlistOpen(!isWishlistOpen)}
        setSearchterm={setSearchterm}
        isscrolled={isscrolled} 
        cartCount={cartItems.reduce((total, item) => total + item.quantity, 0)}
        wishlistCount={wishlistItems.length}
      />

      <Banner />

    
      <Products 
        searchterm={searchterm} 
        addToCart={addToCart} 
        toggleWishlist={toggleWishlist}
        wishlistItems={wishlistItems}
      />

    
      <Cart 
        isCartOpen={isCartOpen}
        closeCart={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />

    
      <Wishlist 
        isWishlistOpen={isWishlistOpen} 
        closeWishlist={closeWishlist} 
        wishlistItems={wishlistItems}
        removeFromWishlist={removeFromWishlist}
        clearAllWishlist={clearAllWishlist}
        addToCart={addToCart}
      />
    </div>
  )
}

export default Home
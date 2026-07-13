import React from 'react';
import { Search, ShoppingBasket } from 'lucide-react';
import { FaHeart } from 'react-icons/fa';
import Logo from '../../assets/Logo.png'; // Assuming Logo.png exists in src/assets

const Navbar = ({ handlescroll, setSearchterm, isscrolled, toggleCart, toggleWishlist }) => {
  return (
    <header className={`fixed top-0 w-full z-30 ${isscrolled ? 'shadow-lg' : ``}`}>
      <nav className='w-full flex items-center justify-between px-6 py-3'>
        <a className='flex w-12 h-12 bg-zinc-100 rounded-full p-2' href="/">
          <img src={Logo} alt="Logo" className='w-full h-full object-contain' />
        </a>

        <div className='flex items-center gap-4'>
          <div className='flex items-center bg-zinc-100 rounded-full px-3 py-1.5'>
            <input
              type="text"
              name="Search"
              placeholder="Search..."
              id="Search"
              autoComplete='off'
              className='bg-transparent outline-none text-sm w-32 sm:w-48'
              onFocus={handlescroll}
              onChange={(e) => setSearchterm(e.target.value)}
            />
            <button aria-label="Search">
              <Search strokeWidth={1} size={20} />
            </button>
          </div>

          <button aria-label="Wishlist" onClick={toggleWishlist}>
            <FaHeart />
          </button>

          <button aria-label="Basket" onClick={toggleCart}>
            <ShoppingBasket size={20} />
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
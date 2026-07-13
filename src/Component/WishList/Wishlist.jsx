import React from 'react'
import Sweater from '../../assets/Sweater.png'   // ✅ Capital "S"
import { FaTrashAlt, FaMinus, FaPlus } from "react-icons/fa";
const Wishlist = ({ isWishlistOpen, closeWishlist }) => {
    return (
        <div className={`bg-zinc-100 fixed top-0 bottom-0 right-0 left-auto z-40 w-[400px] border-l border-zinc-300 py-7 flex flex-col justify-between gap-5 transform transition-transform duration-300 ${isWishlistOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Heading */}
            <div>
                <h3 className='text-3xl font-bold text-zinc-800  text-center'>Your Wishlist</h3>
            </div>
            {/* Wishlist Items */}
            <div className='flex-1'>
                <div className='flex items-center gap-3 bg-white px-5 py-1 border-y border-zinc-300'>
                    <div className='w-20 h-20 '>
                        {/* Item Img */}
                        <img src={Sweater} alt="Sweater" className='h-full w-full object-contain' />
                    </div>
                    {/* Product Details */}
                    <div className='flex-1 '>
                        <div className='flex justify-between'>
                            <h4 className='font-semibold text-zinc-800 text-lg'>
                                Sweater
                            </h4>
                            <p>Date</p>
                             </div>

                        <div className='flex justify-between'>
                            <span>$0.00</span>
                            <button className='bg-blue-600 text-white text-sm py-1 px-3 rounded-lg cursor-pointer active:bg-blue-900'>Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>
            {/* Button */}
            <div className='flex gap-x-2 px-10'>
                <button className='bg-blue-600 text-white flex-1 h-[7vh] text-center p-2 cursor-pointer rounded active:bg-blue-950' onClick={closeWishlist}>Close</button>
            </div>

        </div>
    )
}

export default Wishlist

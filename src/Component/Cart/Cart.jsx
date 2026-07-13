import React from 'react'
import { FaTrashAlt, FaMinus, FaPlus } from "react-icons/fa";

const Cart = ({ isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart }) => {
    const subTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = subTotal > 0 ? 5.00 : 0;
    const orderTotal = subTotal + shipping;

    return (
        <div className={`bg-zinc-100 fixed top-0 bottom-0 right-0 left-auto z-40 w-[400px] border-l border-zinc-300 py-7 flex flex-col justify-between gap-5 transform transition-transform duration-300 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            {/* Heading */}
            <div>
                <h3 className='text-3xl font-bold text-zinc-800  text-center'>Your Cart</h3>
            </div>

            {/* CartItems */}
            <div className='flex-1 overflow-y-auto'>
                {cartItems.length === 0 ? (
                    <p className='text-center text-zinc-500 mt-10'>Your cart is empty</p>
                ) : (
                    cartItems.map(item => (
                        <div key={item.id} className='flex items-center gap-3 bg-white px-5 py-3 border-y border-zinc-200'>
                            <div className='w-20 h-20 flex-shrink-0'>
                                <img src={item.image} alt={item.name} className='h-full w-full object-contain' />
                            </div>
                            <div className='flex-1'>
                                <div className='flex justify-between items-start'>
                                    <h4 className='font-semibold text-zinc-800 text-base line-clamp-2 max-w-[180px]'>
                                        {item.name}
                                    </h4>
                                    <button onClick={() => removeFromCart(item.id)} className='w-7 h-7 bg-red-100 hover:bg-red-600 rounded-full text-red-600 hover:text-white flex items-center justify-center transition-colors cursor-pointer'>
                                        <FaTrashAlt size={12} />
                                    </button>
                                </div>
                                <div className='flex justify-between items-center mt-2'>
                                    <span className='font-bold text-zinc-700'>${item.price.toFixed(2)}</span>
                                    <div className='flex items-center gap-3'>
                                        <button onClick={() => updateQuantity(item.id, 'minus')} className='w-7 h-7 bg-blue-100 rounded-full text-blue-600 flex items-center justify-center cursor-pointer active:bg-blue-200'>
                                            <FaMinus size={12} />
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 'plus')} className='w-7 h-7 bg-blue-100 rounded-full text-blue-600 flex items-center justify-center cursor-pointer active:bg-blue-200'>
                                            <FaPlus size={12} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>


            {/* Total */}
            <div className='px-10  border-y border-zinc-300'>
                {/* 1 */}
                <div className='flex justify-between pt-2'>
                    <span className='text-zinc-800'>SubTotal</span>
                    <span className='text-zinc-800'>${subTotal.toFixed(2)}</span>
                </div>

                {/* 2 */}
                <div className='flex justify-between py-2'>
                    <span className='text-zinc-800 '>Shipping & Handling</span>
                    <span className='text-zinc-800'>${shipping.toFixed(2)}</span>
                </div>

                {/* 3 */}
                <div className='flex justify-between pb-2'>
                    <span className=' font-bold text-lg text-blue-700'>Order Total</span>
                    <span className='font-bold text-lg text-blue-700'>${orderTotal.toFixed(2)}</span>
                </div>
            </div>

            {/* Button */}
            <div className='flex gap-x-2 px-10'>
                <button className='bg-blue-600 text-white  flex-1 h-[7vh] text-center p-2 cursor-pointer rounded  active:bg-blue-950' onClick={closeCart}>Close</button>
                <button className='bg-blue-600 text-white flex-1 h-[7vh] text-center p-2 cursor-pointer rounded  active:bg-blue-950'>Checkout</button>
            </div>

        </div>
    )
}

export default Cart

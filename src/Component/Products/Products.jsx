import React, { useState } from 'react'
import ProductList from './ProductList'
import { FaHeart } from "react-icons/fa";


const Products = ({ searchterm, addToCart }) => {

    // Line 7: Fixed space typo (' OnSale' -> 'On Sale')
    const categories = ['All', 'Mens', 'Womens', 'Kids', 'newArrival', 'On Sale']
    const [activeTab, setActiveTab] = useState('All')
    const filteredItems = ProductList.filter(item => {
        const matchCategory = (activeTab === 'All') ||
            (activeTab === 'New Arrival' && item.newArrival) ||
            (activeTab === 'On Sale' && item.onSale) ||
            (activeTab === item.category)

        const matchesCateogry = item.name.toLowerCase().includes(searchterm.toLowerCase());

        return matchCategory && matchesCateogry;

    })
    const renderProducts = filteredItems.map((product) => {
        return (
            //Card
            <div key={product.id} className='bg-zinc-100 rounded-lg p-5  border-zinc-300'>
                <div className='flex items-center justify-between mb-2'>
                    <button className='text-3xl text-zinc-300'>
                        <FaHeart />
                    </button>
                    <div>
                        {(product.onSale || product.newArrival) && (
                            <span className={`px-3 py-1 text-white
                             ${product.onSale ? 'bg-red-600' : 'bg-green-600'}`}>
                                {product.onSale ? 'On Sale' : 'New Arrival'}
                            </span>
                        )}

                    </div>
                </div>
                {/* product immg  */}
                <div className=' w-full h-[30vh] mb-4 overflow-hidden'>
                    <img className='object-cover' src={product.image} alt="" />
                </div>

                {/*product details   */}
                <div className='text-center'>
                    <h3 className='text-[1.4rem] font-semibold'> {product.name}</h3>
                    <div className='mt-1 mb-5'>

                        {
                            product.onSale && (
                                <span className='text-zinc-600 font-semibold text-lg  line-through mr-8'>${product.oldPrice.toFixed(2)}</span>
                            )
                        }
                        <span className='text-blue-600 font-bold text-2xl'>${product.price.toFixed(2)}</span>

                    </div>
                    <button onClick={() => addToCart(product)} className='bg-blue-600 text-white text-lg py-3 w-full rounded-lg cursor-pointer active:bg-blue-900'>
                        Add to Cart
                    </button>
                </div>
            </div>
        )
    })
    return (
        <section id='product-section' className='max-w-[1300px] mx-auto px-12 py-10'>
            {/* Tabes */}
            <div className='flex gap-3 justify-center items-center mt-8'>
                {categories.map((category) => {
                    return (
                        <button
                            key={category}
                            className={`px-8 py-2 rounded-full text-lg cursor-pointer transition-colors 
                    ${activeTab === category ? 'bg-blue-600 text-white' : 'bg-zinc-100 text-zinc-800'}`
                            }
                            onClick={() => setActiveTab(category)}
                        >
                            {category}
                        </button>
                    )
                })}
            </div>
            {/* prodect lesting */}

            <div className='grid grid-cols-4 gap-9 mt-12'>

                {
          filteredItems.length===0?
          <p className='text-center col-span-4 text-lg'>No products found</p>:       renderProducts
                }      </div>

        </section>
    )
}

export default Products
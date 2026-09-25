import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/Shopcontext'
import Title from './Title'
import Product_item from './Product_item'

const Bestseller = () => {
  const {products} = useContext(ShopContext)
  const [bestSeller,setBestSaller] = useState([])

  useEffect(()=>{
    const bestProduct = products.filter((item)=>(item.bestseller))
    setBestSaller(bestProduct.slice(0,5))
  },[products])
  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
      <Title text1={'BEST'} text2={'SELLERS'}/>
      <p className='w-3/4  m-auto text-xs sm:text-sm md:text-base text-gray-600'>A paragraph is a self-contained unit of writing that consists of one or more sentences focused on a single main idea or</p>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 gap-y-6'>
        {
          bestSeller.map((item,index)=> (
            <Product_item key={index} id={item._id} name={item.name} image={item.image} price={item.price}></Product_item>
          ))
        }
      </div>
    </div>
  )
}

export default Bestseller

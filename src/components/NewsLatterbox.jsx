import React from 'react'

const NewsLatterbox = () => {
  const submitHandler = (event)=>{
    event.preventDefault();
  }
  return (
    <div className='text-center'>
    <p className='text-2xl font-medium text-gray-800'>Subscribe Now & Get 20% Off</p>
    <p className='text-gray-400 mt-3'>A paragraph is a self-contained unit of writing that consists of one or more sentences focused on a single main idea or</p>
      <form onSubmit={submitHandler} className='w-full sm:w-1/2 flex items-center gap-3 m-auto my-6 border pl-3'>
        <input type='email' placeholder='Enter your Email' className='w-full sm:flex-1 outline-none '></input>
        <button type='submit' className='bg-black text-white text-xs px-10 py-4 cursor-pointer'>SUBSCRIBE</button>
      </form>
    </div>
  )
}

export default NewsLatterbox

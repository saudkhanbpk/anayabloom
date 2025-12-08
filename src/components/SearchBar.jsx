import React from 'react'

const SearchBar = () => {
  return (
    <div className='flex justify-center items-center text-white'>
        <input className='w-2/3 px-2 py-1 rounded-3xl border focus:outline-gray-200' type="text" placeholder='Search'/>
        <button className='ml-2 px-4 py-1 rounded-3xl border cursor-pointer active:scale-95'> Search </button>
    </div>
  )
}

export default SearchBar
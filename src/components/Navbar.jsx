import React from 'react'
import { Menu , Search , User , Handbag } from 'lucide-react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='pl-12 pr-18 py-8 text-green-500'>
        <div  className='flex items-center justify-between'>
            <div className='flex gap-6 items-center'>
              <Link to="/menu"> <Menu /> </Link>  
                <h1 className='text-4xl roboto-slab'> AnayaBloom </h1>
            </div>
            <div className='flex gap-8 cursor-pointer'>
                <Link to="/searchbar"> <Search /> </Link>
                <Link to="/login"> <User /> </Link>
                <Link to="/handbag"> <Handbag /> </Link>
            </div>
        </div>
    </div>
  )
}

export default Navbar
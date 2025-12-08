
import { Link } from "react-router-dom"

const Footer2 = () => {
  return (
    <div className='text-center flex flex-col items-center mt-8 py-4'>
        <h2 className='text-2xl my-2'> Get the Latest Trends First </h2>
        <input className='w-1/3 p-2 my-2 border-b outline-0 placeholder:text-center' type="email" placeholder='Enter Your Email' />
        <div className="mb-8">
            <ul className='flex gap-4 justify-center my-2'>
                <li> <Link className="active:text-blue-500" to='https://www.facebook.com' target="_blank"> Facebook </Link> </li> |
                <li> <Link className="active:text-blue-500" to='https://www.instagram.com' target="_blank"> Instagram </Link> </li> |
                <li> <Link className="active:text-blue-500" to='https://www.tiktok.com' target="_blank"> Tiktok </Link> </li> |
                <li> <Link className="active:text-blue-500" to='https://www.youtube.com' target="_blank"> Youtube </Link> </li> |
                <li> <Link className="active:text-blue-500" to='https://www.pinterest.com' target="_blank"> Pinterest  </Link> </li>
            </ul>
        </div>

        <div className="bg-black text-white w-full h-80 flex justify-between items-center p-5">
            <div>
                <ul className='flex flex-col gap-1 items-start p-6'>
                    <li> <Link className="active:text-blue-500 hover:underline"> Shopping Guide </Link> </li>
                    <li> <Link className="active:text-blue-500 hover:underline"> Log In/Sign Up </Link> </li> 
                    <li> <Link className="active:text-blue-500 hover:underline"> Exchange & Returns </Link> </li> 
                    <li> <Link className="active:text-blue-500 hover:underline"> Shipping & Deliveries </Link> </li> 
                    <li> <Link className="active:text-blue-500 hover:underline"> How to buy  </Link> </li>
                    <li> <Link className="active:text-blue-500 hover:underline"> Payment  </Link> </li>
                </ul>
            </div>
            <div className="">
                <h2 className="text-5xl"> AnayaBloom</h2>
            </div>

            <div>
                <ul className='flex flex-col gap-1 items-start p-6'>
                    <li> <Link className="active:text-blue-500 hover:underline"> About Us </Link> </li>
                    <li> <Link className="active:text-blue-500 hover:underline"> Retail Store </Link> </li> 
                    <li> <Link className="active:text-blue-500 hover:underline"> Contact Us </Link> </li> 
                </ul>
            </div>
        </div>
        <h2 className="bg-black text-white w-full pb-6 pl-16"> @ Copyrights Reserved by AnayaBloom 2025 </h2>
    </div>
  )
}

export default Footer2
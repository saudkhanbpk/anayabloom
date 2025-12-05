import { X } from "lucide-react"
import { useState } from "react";
import { Link } from "react-router-dom";

const Handbag = () => {

  const pictures = [
    {
        img: 'https://media.istockphoto.com/id/1177233807/photo/african-american-man-in-knitted-sweater-holding-hands-in-pockets-smiling-and-looking-at.jpg?s=612x612&w=0&k=20&c=-Plno1P3NpuV__IaENZhqVDZg771-Tc1jvIKQlEpXmA=',
        name: 'Basic Zipper Hoddie',
        color: '6 Colors | Regular Fit | Men',
        price: '7,990'
    },
    {
        img: 'https://media.istockphoto.com/id/846714182/photo/smiling-handsome-dude.jpg?s=612x612&w=0&k=20&c=iM7KjsIhpvbBY4lrh6usxpkAe5UlaDHHhUEFFTaUas0=',
        name: 'Basic Zipper Hoddie',
        color: '2 Colors | Regular Fit | Men',
        price: '6,990'
    },
    {
        img: 'https://www.shutterstock.com/image-photo/handsome-middle-age-man-wearing-260nw-2224386301.jpg',
        name: 'Basic Zipper Hoddie',
        color: '8 Colors | Regular Fit | Men',
        price: '4,990'
    },
    {
        img: 'https://i.pinimg.com/236x/2c/ef/da/2cefda44a80e855305751b247ab883d0.jpg',
        name: 'Basic Zipper Hoddie',
        color: '5 Colors | Regular Fit | Men',
        price: '9,990'
    },
    {
        img: 'https://media.istockphoto.com/id/1177233807/photo/african-american-man-in-knitted-sweater-holding-hands-in-pockets-smiling-and-looking-at.jpg?s=612x612&w=0&k=20&c=-Plno1P3NpuV__IaENZhqVDZg771-Tc1jvIKQlEpXmA=',
        name: 'Basic Zipper Hoddie',
        color: '6 Colors | Regular Fit | Men',
        price: '7,990'
    },
    {
        img: 'https://media.istockphoto.com/id/846714182/photo/smiling-handsome-dude.jpg?s=612x612&w=0&k=20&c=iM7KjsIhpvbBY4lrh6usxpkAe5UlaDHHhUEFFTaUas0=',
        name: 'Basic Zipper Hoddie',
        color: '2 Colors | Regular Fit | Men',
        price: '6,990'
    },
    {
        img: 'https://www.shutterstock.com/image-photo/handsome-middle-age-man-wearing-260nw-2224386301.jpg',
        name: 'Basic Zipper Hoddie',
        color: '8 Colors | Regular Fit | Men',
        price: '4,990'
    },
    {
        img: 'https://i.pinimg.com/236x/2c/ef/da/2cefda44a80e855305751b247ab883d0.jpg',
        name: 'Basic Zipper Hoddie',
        color: '5 Colors | Regular Fit | Men',
        price: '9,990'
    },
    {
        img: 'https://media.istockphoto.com/id/1177233807/photo/african-american-man-in-knitted-sweater-holding-hands-in-pockets-smiling-and-looking-at.jpg?s=612x612&w=0&k=20&c=-Plno1P3NpuV__IaENZhqVDZg771-Tc1jvIKQlEpXmA=',
        name: 'Basic Zipper Hoddie',
        color: '6 Colors | Regular Fit | Men',
        price: '7,990'
    },
    {
        img: 'https://media.istockphoto.com/id/846714182/photo/smiling-handsome-dude.jpg?s=612x612&w=0&k=20&c=iM7KjsIhpvbBY4lrh6usxpkAe5UlaDHHhUEFFTaUas0=',
        name: 'Basic Zipper Hoddie',
        color: '2 Colors | Regular Fit | Men',
        price: '6,990'
    },
    {
        img: 'https://www.shutterstock.com/image-photo/handsome-middle-age-man-wearing-260nw-2224386301.jpg',
        name: 'Basic Zipper Hoddie',
        color: '8 Colors | Regular Fit | Men',
        price: '4,990'
    },
    {
        img: 'https://i.pinimg.com/236x/2c/ef/da/2cefda44a80e855305751b247ab883d0.jpg',
        name: 'Basic Zipper Hoddie',
        color: '5 Colors | Regular Fit | Men',
        price: '9,990'
    }
    
  ]

  const [open, setOpen] = useState(false);

  return (
    <div className='absolute top-0 right-0 min-h-screen w-100 bg-gray-200 z-50 overflow-x-hidden'> 
      <div>
       <Link to='/'> <X className="ml-auto mr-2 mt-2 active:text-blue-500" /> </Link>
        <h2 className='ml-4 uppercase font-normal'> Added to Your Basket </h2>
        <h2 className="text-center uppercase font-light text-sm mt-6"> Your Basket is Currently Empty </h2>
        <button className="mx-2 w-full p-2 uppercase font-light text-sm mt-4 bg-black text-white cursor-pointer active:scale-95"> Continue Shopping </button>
        <h2 className="text-center uppercase font-light text-sm mt-6"> You May Also Like </h2>
      </div>

      <div className="grid grid-cols-3 w-full h-100 border-box mt-2">

        {pictures.map((pictures,index) => (
          <img key={index} src={pictures.img} className={`${index > 2 ? 'border-t-0' : ''} mr-2 border border-r-0 w-full h-70 object-cover`} alt="" />
        ))}
        
      </div>
      
    </div>
  )
}

export default Handbag

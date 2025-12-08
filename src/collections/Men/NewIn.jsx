import { Square, Columns2, Grid2X2, ListFilter  } from "lucide-react"
import { useState } from "react";
import Filter from "../Filter";
import Footer2 from "../../components/Footer2";

const Men = () => {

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

    const [column, setColumn] = useState(4);

    const [showFilter, setShowFilter] = useState(false);

  return (
    <div>
        <div className="flex justify-between pl-12">
            <h2> Men Ws'25 New In</h2>
            <div className="flex pr-19">
                <div className="flex gap-2">
                    <Square onClick={()=> { setColumn(2)}} size={16} className="cursor-pointer active:text-blue-500" />
                    <Columns2 onClick={()=> { setColumn(4)}} size={16} className="cursor-pointer active:text-blue-500" />
                    <Grid2X2 onClick={()=> { setColumn(6)}} size={16} className="cursor-pointer active:text-blue-500" />
                </div>
                <div className="pl-8">
                      <ListFilter 
                        size={16} 
                        className="cursor-pointer"
                        onClick={()=> setShowFilter(true)}
                    />
                    
                    <Filter show={showFilter} onClose={() => setShowFilter(false)} />
                </div>
            </div>
        </div>
        <div className="flex gap-4 justify-center pt-2 font-light mb-2">
            <h2 className="cursor-pointer hover:font-semibold"> All </h2>
            <h2 className="cursor-pointer hover:font-semibold"> SweatShirts </h2>
            <h2 className="cursor-pointer hover:font-semibold"> Sweaters </h2>
            <h2 className="cursor-pointer hover:font-semibold"> OutWear </h2>
            <h2 className="cursor-pointer hover:font-semibold"> Shirts </h2>
            <h2 className="cursor-pointer hover:font-semibold"> T-Shirts </h2>
        </div>

        <div className={`grid ${column == 4 ? 'grid-cols-4' : `${column == 2 ? 'grid-cols-2' : 'grid-cols-6' }`} w-full min-h-screen box-border`}>
            {pictures.map((picture,index) => (
                <div key={index} className={`${index > 3 ? 'border border-t-0 border-r-0' : 'border border-r-0' }`}> 
                    <img src={picture.img} alt="" className="w-full h-100 object-cover" />
                    <div className="flex flex-col p-4 border-t">
                        <h2 className="text-sm"> {picture.name} </h2>
                        <h2 className="text-xs text-gray-400 mb-2"> {picture.color} </h2>
                        <h2 className="text-sm"> PKR {picture.price} </h2>
                    </div>
                </div>
            ))}
        </div>
        <Footer2 />
    </div>
  )
}

export default Men
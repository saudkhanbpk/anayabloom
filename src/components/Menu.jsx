import { X } from "lucide-react"
import { Link } from "react-router-dom"
import Clothing from "./Clothing"
import SpecialPrices from "./SpecialPrices"

const Menu = () => {
  return (
    <div className="fixed inset-0 h-screen w-1/4 bg-white z-50 flex flex-col gap-0 overflow-y-scroll pb-8">
      <div className="flex gap-2">
        <Link to="/" className="active:text-blue-600"> <X /> </Link>
        <Link to="/" className="active:text-blue-600"> <h2 className="text-4xl"> AnayaBloom </h2> </Link>
      </div>
      <div className="uppercase flex gap-6 ml-8 mt-16">
        <Link className="active:text-blue-600"> Men </Link>
        <Link className="active:text-blue-600"> WoMen </Link>
        <Link className="active:text-blue-600"> Juniors </Link>
      </div>
      
      <hr className="border-b border-gray-200 mt-2" />
      <div className="flex flex-col uppercase pl-12 gap-2 font-normal mt-12">
        <div> 
            <Link to='/men'> <span className="hover:font-medium hover:scale-120 origin-left"> New In  </span></Link>
        </div>  
        <div> 
            <Link to='/men/men-in-layers'> <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> In Layers  </span> </Link>
            <sup className="animate-pulse text-red-500"> New </sup> 
        </div>  
        <div> 
            <Link to='/men/men-going-out'> <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> Going Out  </span> </Link>
            <sup className="animate-pulse text-red-500"> New </sup>
        </div>
        <div> 
            <Link to='/men/men-otr-lab'> <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> Otr Lab Winter Fall 25 </span> </Link>
            <sup className="animate-pulse text-red-500"> New </sup>
        </div>
      </div>

      <hr className="border-b border-gray-200 mt-2" />

      <div className="flex flex-col uppercase pl-12 gap-2 font-normal mt-6">
        <Link to='/men/men-essentials'>  <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> Essentials  </span> </Link>
        <Link to='/men/men-artisanal'> <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> Artisanal  </span> </Link>
        <Link to='/men/men-otr-lab2'> <span className="cursor-pointer hover:font-medium hover:scale-120 origin-left"> Otr Lab  </span> </Link>
      </div>

      <hr className="border-b border-gray-200 mt-2" />

      <Clothing />

      <div className="flex flex-col uppercase pl-12 gap-2 font-normal mt-6">
        <span className="cursor-pointer hover:scale-120 origin-left"> Footwear  </span>
        <span className="cursor-pointer hover:scale-120 origin-left"> Fragrances  </span>
        <span className="cursor-pointer hover:scale-120 origin-left"> Accessories  </span>
      </div> 

      <SpecialPrices /> 

      <div className="flex flex-col uppercase pl-12 gap-2 font-normal mt-6">
        <span className="cursor-pointer hover:scale-120 origin-left"> Winter Clearence  </span>
      </div>

      <div className="flex flex-col uppercase pl-12 gap-2 font-normal mt-6">
        <span className="cursor-pointer hover:scale-120 origin-left"> Track Your Order  </span>
        <span className="cursor-pointer hover:scale-120 origin-left"> Scan Barcode  </span>
      </div>      

    </div>
  )
}

export default Menu
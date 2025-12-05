import { ChevronUp , ChevronDown} from "lucide-react"
import { useState } from "react"

const Clothing = () => {

    const [open,setOpen] = useState(false);

  return (
    <div>
        <div className="flex justify-between pt-4 pr-4 uppercase pl-12 cursor-pointer"
            onClick={()=> setOpen(!open)}>
            <h2 className="cursor-pointer hover:scale-120 origin-left text-red-600"> Special Prices </h2>
            {open ? (<ChevronUp className="transition text-red-600" />) : (<ChevronDown className="transition text-red-600" />)}
        </div>

        {open && (
        <div className="flex flex-col list-none pt-4 pl-16 uppercase gap-2">
            <li className="cursor-pointer hover:scale-120 origin-left"> View All </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> SweatShirts | Hoddies </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> OuterWear </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> T-Shirts </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Shirts </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Polos </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Jeans </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Trousers </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> ActiveWear </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Shorts </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Footwear </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> UnderWear </li>
            <li className="cursor-pointer hover:scale-120 origin-left"> Accessories </li>
        </div>
        )}
    </div>
  )
}

export default Clothing
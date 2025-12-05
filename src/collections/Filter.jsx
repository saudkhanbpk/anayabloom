import { X , ChevronUp, ChevronDown} from "lucide-react"

const Filter = ({show,onClose}) => {

    const data = [
        {
            name: 'Color'
        },
        {
            name: 'Product Type'
        },
        {
            name: 'Size'
        },
        {
            name: 'Season'
        },
        {
            name: 'Price'
        },
        {
            name: 'Gender'
        },
        {
            name: 'Fit Type'
        },
        {
            name: 'Sort'
        }
    ]

  return (
    <div className={`fixed top-0 right-0 h-screen w-80 bg-stone-50 transform transition-transform 
         duration-300 ${show ? 'translate-x-0' : 'translate-x-full'}`}>
        
        <X size={20} className="cursor-pointer fixed right-0 m-4 active:text-blue-500" onClick={onClose} />

        <h2 className="m-8 mt-16 font-semibold"> Filters </h2>

        {data.map((data,index) => (
            <div key={index} className="flex justify-between mx-8 space-y-4 text-xs">
                <h2> {data.name} </h2> <ChevronDown size={14} />
            </div>
        ))}

        
        
    </div>
  )
}

export default Filter
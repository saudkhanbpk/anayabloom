import React from 'react'

const InLayers = () => {
  return (
    <div>
      <img className="w-full h-screen object-cover" src="https://img.freepik.com/free-photo/young-handsome-man-walking-down-street_1303-24594.jpg?semt=ais_se_enriched&w=740&q=80" alt="" />
      <div className='flex justify-around items-center uppercase my-8'>
        <h2 className='font-sm text-gray-600'> New Arrivals </h2>
        <h2 className='text-3xl font-semibold'> In Layers </h2>
        <h2 className='font-sm text-gray-600'> Winter 25/26 </h2>
      </div>
      <p className='w-180 text-gray-700 text-xs mx-auto text-center mb-10'> Utility meets ease in a study of texture and tone. Padded forms, crisp denim,
          and burshed wool blend into a refined winter palette - Contemporary Silhouettes 
          that shift seamlessly between laid-back days and evenings out.
      </p>
      <div className='grid grid-cols-2 mx-4'>
        <img src="https://img.freepik.com/free-photo/young-handsome-man-walking-down-street_1303-24594.jpg?semt=ais_se_enriched&w=740&q=80" alt="" />
        <img src="https://img.freepik.com/free-photo/young-handsome-man-walking-down-street_1303-24594.jpg?semt=ais_se_enriched&w=740&q=80" alt="" />
      </div>
    </div>
  )
}

export default InLayers
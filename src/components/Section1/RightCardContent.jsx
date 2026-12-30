import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-7 flex flex-col justify-between'>
        <h2 className='h-10 w-10 rounded-full flex justify-center items-center text-xl font-medium bg-white'>{props.id+1}</h2>
        <div>
          <p className='leading-normal text-white mb-10 text-shadow-2xs'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Delectus inventore placeat commodi labore eligendi cum.</p>
          <div className='flex justify-between'>
            <button className='bg-blue-600 text-white font-semibold px-6 py-1 rounded-full'>{props.tag}</button>
            <button className='bg-blue-600 text-white font-semibold px-3 py-1 rounded-full'><i className="ri-arrow-right-line"></i></button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent

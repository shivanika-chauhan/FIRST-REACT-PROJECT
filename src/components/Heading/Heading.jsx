import React from 'react'

const Heading = (props) => {
  return (
    <div className='mx-auto w-fit text-center'>
      <h2 className=' text-zinc-800 md:text-5xl text-[2.5rem] font-bold'>
        <span className='text-orange-500'>{props.highlight}
        </span> {props.heading}
        
      </h2>
      <div className='w-[140px] h-1 bg-orange-300 mt-3 md:mt-6 ml-auto'></div>
    </div>
  )
}

export default Heading

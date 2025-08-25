import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaShieldAlt } from "react-icons/fa";
import { FaLeaf, FaSeedling } from 'react-icons/fa6';

const Values = () => {
  // Left side values (pehle 2)
  const leftValues = value.slice(0, 2).map(item => {
    return (
      <div key={item.id} className='flex md:flex-row-reverse items-center gap-7'>
        <div>
          <span className='bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full flex justify-center items-center text-3xl text-white'>
            {item.icon}
          </span>
        </div>
        <div className='md:text-right'>
          <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-4'>{item.para}</p>
        </div>
      </div>
    )
  });

  // Right side values (baaki 2)
  const rightValues = value.slice(2).map(item => {
    return (
      <div key={item.id} className='flex items-center gap-7'>
        <div>
          <span className='bg-gradient-to-b from-orange-400 to-orange-500 w-16 h-16 rounded-full flex justify-center items-center text-3xl text-white'>
            {item.icon}
          </span>
        </div>
        <div>
          <h3 className='text-zinc-800 text-2xl font-bold'>{item.title}</h3>
          <p className='text-zinc-600 mt-4'>{item.para}</p>
        </div>
      </div>
    )
  });

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="our" heading="values" />

        {/* 3 column grid */}
        <div className="flex md:flex-row flex-col gap-10 md:gap-15 mt-15">
          
          {/* left values */}
          <div className='flex flex-col justify-between gap-10 md:gap-15 md:min-h-[400px]'>
            {leftValues}
          </div>

          {/* center image */}
          <div className='flex justify-center md:w-auto w-full my-10 md:my-0'>
            <img src="/images/2.png" alt="Values" className="max-h-[300px] md:max-h-[400px] object-contain mx-auto" />
          </div>

          {/* right values */}
          <div className='flex flex-col justify-between gap-10 md:gap-15 md:min-h-[400px]'>
            {rightValues}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Values;

const value = [
  {
    id: 1,
    title: 'Trust',
    para: 'It is a long established fact that a render will be distracted by the readable.',
    icon: <FaHeart />
  },
  {
    id: 2,
    title: 'Always Fresh',
    para: 'It is a long established fact that a render will be distracted by the readable.',
    icon: <FaLeaf />
  },
  {
    id: 3,
    title: 'Food Safety',
    para: 'It is a long established fact that a render will be distracted by the readable.',
    icon: <FaShieldAlt />
  },
  {
    id: 4,
    title: '100% Organic',
    para: 'It is a long established fact that a render will be distracted by the readable.',
    icon: <FaSeedling />
  },
]

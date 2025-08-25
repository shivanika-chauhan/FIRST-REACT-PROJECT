import React from 'react'
import Heading from '../Heading/Heading'
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1Filled />,
    title: 'Sourcing',
    para: 'It is a long establishing fact that a reader',
    icon: <PiPlant />
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: 'Manufacturing',
    para: 'It is a long establishing fact that a reader',
    icon: <PiFactory />
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: 'Quality Control',
    para: 'It is a long establishing fact that a reader',
    icon: <SlBadge />
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: 'Logistics',
    para: 'It is a long establishing fact that a reader',
    icon: <BsTruck />
  },
]

const Process = () => {
  const renderSteps = steps.map(item => {
    return (
      <div 
        key={item.id} 
        className={`basis-[300px] flex-1 ${item.id % 2 === 0 ? 'md:mt-0' : 'md:mt-40'}`}
      >
        {/* Number Circle */}
        <span
          className="w-20 h-20 text-7xl bg-zinc-800 text-white 
                     outline-offset-8 outline-zinc-700 outline-dashed 
                     flex rounded-full justify-center items-center mb-6 mx-auto"
        >
          {item.number}
        </span>

        {/* Icon + Text */}
        <div className="flex items-start gap-x-5">
<span 
  className="flex items-center justify-center 
             w-16 h-16 rounded-full 
             bg-gradient-to-b from-orange-400 to-orange-500 
             text-white text-3xl shadow-md">
  {item.icon}
</span>

          <div>
            <h4 className="text-zinc-800 text-2xl font-bold">{item.title}</h4>
            <p className="text-zinc-600 mt-2">{item.para}</p>
          </div>
        </div>
      </div>
    )
  })

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <div className="w-fit mr-auto">
          <Heading highlight="our" heading="Process" />
        </div>

        {/* Steps in row */}
        <div className="flex  gap-y-16 justify-between flex-wrap md:pt-48 mt-10 md:mt-20">
          {renderSteps}
        </div>
      </div>
    </section>
  )
}

export default Process

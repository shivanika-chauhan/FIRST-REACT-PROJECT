import React from 'react'
import Heading from '../Heading/Heading'
import { Link } from 'react-router-dom'


const Category = () => {
  const renderCards = category.map(card => {
    return (
      <div key={card.id} className="flex-1 basis-[300px]">
        {/* Image Section */}
        <div className="-mb-10 w-full min-h-[30vh] relative">
          <img
            src={card.image}
            className="absolute bottom-0 w-full h-auto object-contain"
            alt={card.title}
          />
        </div>

        {/* Content Section */}
        <div className="bg-zinc-100 pt-[70px] p-8 rounded-xl text-center">
          <h3 className="text-zinc-800 text-3xl font-bold">{card.title}</h3>
          <p className="text-zinc-600 mt-3 mb-9">{card.description}</p>
      <Link to={card.path} className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8
     py-3 rounded-lg md: text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer'>See All</Link>
        </div>
      </div>
    )
  })

  return (
    <section>
      <div className="max-w-[1400px] mx-auto px-10 py-20">
        <Heading highlight="shop" heading="by Category" />

        {/* category cards */}
        <div className="flex gap-10 mt-10 md:mt-15 flex-wrap">{renderCards}</div>
      </div>
    </section>
  )
}

export default Category

// Category Data
const category = [
  {
    id: 1,
    title: 'Fruits & Veggies',
    description: '"Freshly picked, naturally vibrant, and bursting with flavor — our fruits and veggies bring farm goodness straight to your table."',
    image: '/images/fruits-and-veggies.png',
    path: '/fruits'
  },

  {
    id: 2,
    title: 'Dairy & Eggs',
    description: '"Pure, farm-fresh dairy and wholesome eggs delivered daily to ensure quality, taste, and nutrition in every bite."',
    image: '/images/dairy-and-eggs.png',
    path: '/dairy'
  },
  {
    id: 3,
    title: 'Meat & Seafood',
    description: '"Premium cuts and fresh seafood, sourced daily to bring rich flavor, quality, and freshness straight to your plate."',
    image: '/images/meat-and-seafood.png',
    path: '/seefood'
  },
]

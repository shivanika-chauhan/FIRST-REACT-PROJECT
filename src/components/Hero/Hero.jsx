import React from 'react'
import Button from '../Button/Button'

const Hero = () => {
  return (
    <section className="pt-[14vh]">
      <div className="max-w-[1400px] mx-auto px-10 md:flex-row flex-col flex items-center md:pt-10 min-h-screen">
        {/* Hero Content */}
        <div className="flex-1">
          <span className="bg-orange-100 text-orange-500 text-lg px-4 rounded-full">
            Export Best Quality...
          </span>
          <h1 className="md:text-7xl text-5xl/14 leading-tight mt-4 font-bold">
            Tasty Organic <br />
            <span className="text-orange-500">Fruits </span> &{" "}
            <span className="text-orange-500">Veggies</span>
            <br />
            In your City
          </h1>
          <p className="text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10">
            Bred for a high content of beneficial substance. Our products are fresh and healthy.
          </p>
          <Button content="Shop Now" />
        </div>

        {/* Hero Image */}
        <div className="flex-1">
          <img src="/images/grocery.png" alt="Grocery" />
        </div>
      </div>
    </section>
  )
}

export default Hero

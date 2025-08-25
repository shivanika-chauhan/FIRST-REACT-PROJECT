import React from 'react'

const Discount = () => {
  return (
<section 
  className="bg-zinc-100 bg-right bg-contain bg-no-repeat"
  style={{ backgroundImage: "url('/images/fresh-fruits.jpg')" }}
>
        <div className='md:bg-transparent bg-zinc-100 py-10 max-w-[1400px] mx-auto px-10 flex md:flex-row flex-col'>
        <span className='md:text-9xl text-5xl text-orange-500 font-bold transform h-fit md:self-center md:-rotate-90'>20%</span>
        <div className='max-w-[700px]'>
         <h3 className='md:text-7xl text-4xl  text-zinc-800 font-bold '>First Order Discount</h3>
         <p className="text-zinc-600 my-6">
  Grab the best deals of the season! We are offering exclusive discounts 
  on fresh fruits, organic veggies, dairy products, and much more. 
  Shop your daily essentials at unbeatable prices and enjoy top-quality 
  products delivered right to your doorstep. Hurry—these special offers 
  are available for a limited time only. Don’t miss the chance to save big 
  while keeping your family healthy and happy. 
</p>
            <button content='Get a Discount'>

            </button>

            </div>
        </div>
    </section>
  )
}

export default Discount

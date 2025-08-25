import React from 'react'
import Heading from '../Heading/Heading'
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { LiaStarSolid } from "react-icons/lia";

const review = [
  {
    id: 1,
    name: 'Emily Johnson',
    profession: 'Food Blogger',
    rating: 3,
    para: 'I love how fresh and flavorful the food always tastes here. The variety is amazing, though sometimes the delivery could be faster.',
    image: '/images/customer1.jpg'
  },
  {
    id: 2,
    name: 'David Smith',
    profession: 'Chef',
    rating: 4,
    para: 'As a chef, I can truly appreciate the attention to detail in every dish. The ingredients are always top-notch and well-prepared.',
    image: '/images/customer2.jpg'
  },
  {
    id: 3,
    name: 'Sophia Brown',
    profession: 'Nutritionist',
    rating: 5,
    para: 'Healthy and delicious at the same time! I often recommend this place to my clients because the meals are both balanced and satisfying.',
    image: '/images/customer3.jpg'
  },
  {
    id: 4,
    name: 'Michael Lee',
    profession: 'Restaurant Owner',
    rating: 4,
    para: 'The flavors are authentic and remind me of home-cooked meals. Presentation is beautiful and service is generally excellent.',
    image: '/images/customer4.jpg'
  },
  {
    id: 5,
    name: 'Olivia Davis',
    profession: 'Food Critic',
    rating: 5,
    para: 'A truly delightful experience every single time. The consistency in taste, quality, and service makes this one of my top recommendations.',
    image: '/images/customer5.jpg'
  }
]

const Testimonials = () => {
  return (
    <section>
      <div className='max-w-[1400px] px-10 mx-auto py-20'>
        
        {/* Heading */}
        <Heading highlight="Customers" heading="Saying" />

        {/* Navigation Buttons */}
        <div className='py-5 flex justify-end gap-x-3 '>
          <button className='custom-prev text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center
           bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
            <IoIosArrowBack />
          </button >
          <button className=' custom-next text-2xl text-zinc-800 rounded-lg w-11 h-11 flex justify-center items-center
           bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
            <IoIosArrowForward />
          </button>
        </div>

        {/* Swiper */}
        <Swiper 
          navigation={{
            nextEl:".custom-next",
            prevEl: ".custom-prev"
          }}
          loop={true}
          breakpoints={{
            640:{slidesPerView:1, spaceBetween:20},
            768:{slidesPerView: 2,  spaceBetween:20},
            1024:{slidesPerView:3, spaceBetween:20}
          }}
          modules={[Navigation]} 
          className="mySwiper"
        >
          {
            review.map(item => (
              <SwiperSlide key={item.id} className='bg-zinc-100 rounded-xl p-8'>
                <div className='flex gap-5 items-center'>
                  
                  {/* Avatar */}
                  <div className="w-16 h-16 rounded-full bg-red-500 outline outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                    <img src={item.image} alt={item.name} className='w-full h-full object-cover' />
                  </div>
                  
                  {/* User Info */}
                  <div>
                    <h5 className='text-xl font-bold'>{item.name}</h5>
                    <p className='text-zinc-600'>{item.profession}</p>
                    <span className='flex text-yellow-400 mt-2 text-xl gap-1'>
                      {Array.from({length: item.rating}, (_, index) => (
                        <LiaStarSolid key={index} />
                      ))}
                    </span>
                  </div>
                </div>

                {/* Review */}
                <div className='mt-10 min-h-[15vh]'>
                  <p className='text-zinc-600'>
                    {item.para}
                  </p>
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>

      </div>
    </section>
  )
}

export default Testimonials

import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'

const Fruits = () => {
  return (
    <div>
      <CategoryPage
        title="Fruits & Veggies"
        bgImage="/images/fruits-banner.jpg" categories={['Fruits', 'Vegetables']}
      />
    </div>
  )
}

export default Fruits

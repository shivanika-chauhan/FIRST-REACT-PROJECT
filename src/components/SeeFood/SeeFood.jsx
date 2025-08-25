import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'

const SeeFood = () => {
  return (
    <div>
      <CategoryPage
        title="Meat & Seafood"
        bgImage="/images/a.jpg" categories={['Meat', 'SeaFood']}
      />
    </div>
  )
}

export default SeeFood

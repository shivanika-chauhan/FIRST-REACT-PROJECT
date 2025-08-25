import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
const AllProducts = () => {
  return (
    <div>
      <CategoryPage
        title="All Products"
        bgImage="/images/b.jpg" categories={['All']}
      />
    </div>
  )
}

export default AllProducts

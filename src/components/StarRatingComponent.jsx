import React from 'react'
import StarRating from './StarRating'

const StarRatingComponent = () => {
  const handleRate = (rating) => {
    alert(`Rated with ${rating} stars`);
  }
  return (
    <div style={{ margin: '40px' }}>
      <h3>Rate this item:</h3>
      <StarRating totalStars = {5} onRate={handleRate} />
    </div>
  )
}

export default StarRatingComponent
import React, { useState } from 'react'

const StarRating = ({totalStart = 5, onRate}) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
  return (
    <div style={{display: 'flex', gap: '8'}}>
        {[...Array(totalStart)].map((_, index) => {
            const starValue = index + 1;
            return (
                <span
                    key={starValue}
                    style={{
                        cursor: 'pointer',
                        fontSize: '2rem',
                        color: starValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'
                    }}
                    onClick={()=>{
                        setRating(starValue);
                       if (onRate) onRate(starValue);
                    }}
                    onMouseEnter={()=> setHover(starValue)}
                    onMouseLeave={()=> setHover(0)}
                    role='radio'
                    aria-checked={rating === starValue}
                    tabIndex={0}
                > &#9733;
                </span>
            )
        })}
    </div>
  )
}

export default StarRating
import React, { useContext, useState } from 'react'
import './ImageCarousel.css'
import { PhotosContext } from './PhotosProvider';

const ImageCarousel = () => {
    const { photos} = useContext(PhotosContext);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleNext =() =>{
        setActiveIndex(prev =>(
            prev === photos.length -1 ? 0 : prev +1
        ))
    }
    const handlePrev =() =>{
        setActiveIndex(prev =>(
            prev === 0 ? photos.length -1 : prev -1
        ))
    }
    const goToSlide = (index) =>{   
        setActiveIndex(index);
    }
  return (
    <div className='carousel'>
        <button onClick={handlePrev} className="carousel-btn prev">Prev</button>
        <img src={photos[activeIndex].url} alt=""  className='carousel-img'/>
        <button className="carousel-btn next" onClick={handleNext}>Next</button>
        <div className='carousel-dots'>
            {photos.map((img, index)=>(
                <span key={index}
                className={`dot ${index === activeIndex ? 'active' : ''}`}
                onClick={()=>goToSlide(index)}></span>
            ))}
        </div>
    </div>
  )
}

export default ImageCarousel
import React from 'react'
import { Link } from 'react-router-dom'

const HomePage = () => {
    return (
        <>
            <h1>React components</h1>
            <h3>Please select a component</h3>
            <ul>
                <li><Link to="/autocomplete">Autocomplete</Link></li>
                <li><Link to="/photo-gallery">Photo Gallery</Link></li>
                <li><Link to="/image-carousel">Image Carousel</Link></li>
                <li><Link to="/tooltip">Tooltip Component</Link></li>
                <li><Link to="/star-rating">Star rating widget</Link></li>
            </ul>
        </>
    )
}

export default HomePage
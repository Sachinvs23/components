import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './components/HomePage'
import Autocomplete from './components/Autocomplete'
import PhotoGallery from './components/PhotoGallery'
import ImageCarousel from './components/ImageCarousel'
import StarRatingComponent from './components/StarRatingComponent'
import { PhotosProvider } from './components/PhotosProvider'
import TooltipComponent from './components/TooltipComponent'

function App() {

  return (
      <PhotosProvider>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/autocomplete' element={<Autocomplete />} />
      <Route path='/photo-gallery' element={<PhotoGallery />} />
      <Route path='/image-carousel' element={<ImageCarousel />} />
      <Route path='/tooltip' element={<TooltipComponent />} />
      <Route path='/star-rating' element={<StarRatingComponent />} />
    </Routes>
    </BrowserRouter> 
      </PhotosProvider>
  )
}

export default App

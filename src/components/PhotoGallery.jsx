import React, { useContext } from 'react';
import { PhotosContext } from './PhotosProvider';


function PhotoGallery() {
  const { photos } = useContext(PhotosContext);
  return (
    <div style={galleryStyles}>
      {photos.map(photo => (
        <div key={photo.id} style={photoItemStyles}>
          <img
            src={photo.url}
            alt={photo.alt}
            style={photoStyles}
            />
          <p>Author: {photo.alt}</p>
        </div>
      ))}
    </div>
  );
}

const galleryStyles = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '16px',
  padding: '16px',
};

const photoItemStyles = {
  overflow: 'hidden',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
};

const photoStyles = {
  width: '100%',
  height: 'auto',
  display: 'block',
};

export default PhotoGallery;

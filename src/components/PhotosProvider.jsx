import { createContext, useEffect, useState } from "react";

export const PhotosContext = createContext();

export const PhotosProvider = ({ children }) => {
    const [photos, setPhotos] = useState([]);
  useEffect(() => {
    // In a real app, fetch photos from an API
    fetch('https://picsum.photos/v2/list')
    .then(res => res.json())
    .then(data => {
      setPhotos(data.map(photo => ({
        id: photo.id,
        url: photo.download_url,
        alt: photo.author
      })));
    })
    .catch((err)=>{ console.error(err)});
  }, []);

  return (
    <PhotosContext.Provider value={{ photos }}>
        {children}
        </PhotosContext.Provider>
  );
}
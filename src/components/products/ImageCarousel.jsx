import { useState } from 'react'

function ImageCarousel({ images, alt }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((index) => (index - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentIndex((index) => (index + 1) % images.length)
  }

  return (
    <div className="image-carousel">
      <button
        type="button"
        className="carousel-btn carousel-btn-prev"
        onClick={goToPrevious}
        aria-label="Imagen anterior"
      >
        ‹
      </button>

      <div className="carousel-viewport">
        <img src={images[currentIndex]} alt={`${alt} - vista ${currentIndex + 1}`} />
      </div>

      <button
        type="button"
        className="carousel-btn carousel-btn-next"
        onClick={goToNext}
        aria-label="Imagen siguiente"
      >
        ›
      </button>

      <div className="carousel-indicators">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={index === currentIndex ? 'active' : ''}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Ver imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageCarousel

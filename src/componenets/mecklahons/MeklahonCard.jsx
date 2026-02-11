import React, { useState }  from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { deleteMeklahon } from '../../redux/actions/mecklahons/mecklahonActions'

const MeklahonCard = ({ name, description, imageGallery, id }) => {
  const dispatch = useDispatch()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prevIndex) =>
      prevIndex === imageGallery.length - 1 ? 0 : prevIndex + 1
    )
  }

  const previousImage = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? imageGallery.length - 1 : prevIndex - 1
    )
  }
  return (
    <div className="col" style={{ height: '500px' }}>
      <div className="card h-100">
        <div className="card-body">
          <h1 className="card-title h4 mb-3">{name}</h1>
        </div>
        <div id="carouselExample" className="carousel slide">
          <div className="carousel-inner">
            {imageGallery.map((image, index) => (
              <div key={index} className={`carousel-item ${index === currentImageIndex ? 'active' : ''}`} style={{ height: '300px' }}>
                <img src={image.image} className="d-block w-100 h-100" style={{ objectFit: 'cover' }} alt={name} />
              </div>
            ))}
          </div>
          {imageGallery.length > 1 && (
            <>
              <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev" onClick={previousImage}>
                <i className="bi bi-arrow-left-circle-fill fs-3 text-dark"></i>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next" onClick={nextImage}>
                <i className="bi bi-arrow-right-circle-fill fs-3 text-dark"></i>
                <span className="visually-hidden">Next</span>
              </button>
            </>
          )}
        </div>
        <div className="card-body">
          <p className="card-text text-muted mb-0" style={{ fontSize: '1.1rem' }}>{description}</p>
        </div>
        <div className="card-footer d-flex justify-content-between">
          <button
            className="btn btn-danger"
            onClick={() => dispatch(deleteMeklahon(id))}
          >
            מחק
          </button>
          <Link
            to={`/mecklahon/edit/${id}`}
            className="btn btn-primary"
          >
            ערוך
          </Link>
        </div>
      </div>
    </div>
  )
}

export default MeklahonCard
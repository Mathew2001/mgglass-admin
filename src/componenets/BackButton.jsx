import React from 'react'
import { Link } from 'react-router-dom'

const BackButton = ({ className }) => {
  return (
    <div>
      <Link to='/' className={`btn btn-secondary ${className || ''}`}>
        חזור לדף הבית
      </Link>
    </div>
  )
}

export default BackButton
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllReviews, getReviewsByIsApproved } from '../../redux/actions/reviewActions'
import { useEffect } from 'react'
import Reviews from './Reviews'
import Search from '../Search'

const ReviewsButton = () => {
  const dispatch = useDispatch()
  const { reviews, reviewsByIsApproved } = useSelector((state) => state.reviewReducer)
  const [isApproved, setIsApproved] = useState(false)
  const [isUnapproved, setIsUnapproved] = useState(false)
  useEffect(() => {
    dispatch(getAllReviews())
    dispatch(getReviewsByIsApproved())
  }, [dispatch])

  
  const reviewsByIsNotApproved = reviews.filter((review) => !review.isApproved) || []
  
  const HandleButtons = (action) => {
    switch(action) {
      case 'approved':
        setIsApproved(!isApproved)
        setIsUnapproved(false)
        break
      case 'unapproved':
        setIsApproved(false)
        setIsUnapproved(!isUnapproved)
        break
      case 'all':
        setIsApproved(false)
        setIsUnapproved(false)
        break
    }
  }
  return (
    <div className="container mt-5" dir="rtl">
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('all')}>כל הביקורות</button>
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('approved')}>ביקורות מאושרות</button>
      <button className="btn btn-primary m-2" onClick={() => HandleButtons('unapproved')}>ביקורות ממתינות לאישור</button>
      <Search data={reviews} searchBy="userName" cardComponent="ReviewCard" />
      <Reviews reviews={reviews} title="כל הביקורות" />
      {isApproved && (
        <Reviews reviews={reviewsByIsApproved} title="ביקורות מאושרות" />
      )}
      {isUnapproved && (
        <Reviews reviews={reviewsByIsNotApproved} title="ביקורות ממתינות לאישור" />
      )}
    </div>
  )
}

export default ReviewsButton
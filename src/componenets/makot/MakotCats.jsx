import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMakotCat } from '../../redux/actions/makot/makotCatActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackButton from '../BackButton'
import ROUTES from '../../const'
import MakotCatCard from './MakotCatCard'

const MakotCats = () => {
  const dispatch = useDispatch()
  const { makotCats } = useSelector((state) => state.makotCatReducer)
  useEffect(() => {
    dispatch(getAllMakotCat())
  }, [])

  return (
    <div className="container mt-4" dir="rtl">
      {makotCats && makotCats.length > 0 ?
        makotCats.map((makotCat) => (
          <MakotCatCard key={makotCat._id} name={makotCat?.name?.he} id={makotCat._id} />
        )) : <h1>לא נמצאו קטגוריות מעקות</h1>}
    </div>
  )
}

export default MakotCats
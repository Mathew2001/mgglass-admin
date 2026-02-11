import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllMeklahonCat } from '../../redux/actions/mecklahons/mecklahonCatActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackButton from '../BackButton'
import ROUTES from '../../const'
import MecklahonCatCard from './MecklahonCatCard'

const MecklahonCats = () => {
  const dispatch = useDispatch()
  const { mecklahonCats } = useSelector((state) => state.mecklahonCatReducer)
  useEffect(() => {
    dispatch(getAllMeklahonCat())
  }, [])

  // const names = mecklahonCats.map((mecklahonCat) => mecklahonCat?.name?.he)
  // console.log(names)
  return (
    <div className="container mt-4" dir="rtl">
      {mecklahonCats && mecklahonCats.length > 0 ?
        mecklahonCats.map((mecklahonCat) => (
          <MecklahonCatCard key={mecklahonCat._id} name={mecklahonCat?.name?.he} id={mecklahonCat._id} />
        )) : <h1>לא נמצאו קטגוריות מקלחונים</h1>}
    </div>
  )
}

export default MecklahonCats
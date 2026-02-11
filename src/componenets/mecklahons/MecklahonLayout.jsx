import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ROUTES from '../../const'
import MecklahonCats from './MecklahonCats'
import BackButton from '../BackButton'
import Search from '../Search'
import { useSelector, useDispatch } from 'react-redux'
import { getAllMeklahon } from '../../redux/actions/mecklahons/mecklahonActions'

const MecklahonLayout = () => {
  const dispatch = useDispatch()
  const { mecklahons } = useSelector((state) => state.mecklahonReducer)
  useEffect(() => {
    dispatch(getAllMeklahon())
  }, [dispatch])
  return (
    <div className="container" dir="rtl">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>מקלחונים</h1>
      </div>
      <nav className="navbar d-flex justify-content-between">
        <div className="d-flex">
          <Link
            to={ROUTES.MECKLAHON_ADD}
            className="btn btn-primary m-2 px-4 py-2"
          >
            הוסף מקלחון
          </Link>
          <Link
            to={ROUTES.MECKLAHON_CAT_ADD}
            className="btn btn-success m-2 px-4 py-2"
          >
            הוסף קטגוריה
          </Link>
        </div>
      </nav>
      <Search data={mecklahons} searchBy="name" cardComponent="MeklahonCard" />
      <MecklahonCats />
    </div>
  )
}

export default MecklahonLayout
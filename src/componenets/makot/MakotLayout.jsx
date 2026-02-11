import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ROUTES from '../../const'
import MakotCats from './MakotCats'
import BackButton from '../BackButton'
import { useSelector, useDispatch } from 'react-redux'
import { getAllMakot } from '../../redux/actions/makot/makotActions'
import Search from '../Search'

const MakotLayout = () => {
  const dispatch = useDispatch()
  const { makots } = useSelector((state) => state.makotReducer)
  
  useEffect(() => {
    dispatch(getAllMakot())
  }, [dispatch])
  return (
    <div className="container" dir="rtl">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>מעקות</h1>
      </div>
      <nav className="navbar d-flex justify-content-between">
        <div className="d-flex">
          <Link
            to={ROUTES.MAKOT_ADD}
            className="btn btn-primary m-2 px-4 py-2"
          >
            הוסף מעקה
          </Link>
          <Link
            to={ROUTES.MAKOT_CAT_ADD}
            className="btn btn-success m-2 px-4 py-2"
          >
            הוסף קטגוריה
          </Link>
        </div>
      </nav>
      <Search data={makots} searchBy="name" cardComponent="MakotCard" />
      <MakotCats />
    </div>
  )
}

export default MakotLayout
import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import ROUTES from '../../const'
import PergolaCats from './PergolaCats'
import Search from '../Search'
import { useSelector, useDispatch } from 'react-redux'
import { getAllPergola } from '../../redux/actions/pergolas/pergolaActions'

const PergolaLayout = () => {
  const dispatch = useDispatch()
  const { pergolas } = useSelector((state) => state.pergolaReducer)
  useEffect(() => {
    dispatch(getAllPergola())
  }, [dispatch])


  return (
    <div className="container" dir="rtl">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>פרגולות</h1>
      </div>
      <nav className="navbar d-flex justify-content-between">
        <div className="d-flex">
          <Link
            to={ROUTES.PERGOLA_ADD}
            className="btn btn-primary m-2 px-4 py-2"
          >
            הוסף פרגולה
          </Link>
          <Link
            to={ROUTES.PERGOLA_CAT_ADD}
            className="btn btn-success m-2 px-4 py-2"
          >
            הוסף קטגוריה
          </Link>
        </div>
      </nav>
      <Search data={pergolas} searchBy="name" cardComponent="PergolaCard" />
      <PergolaCats />
    </div>
  )
}

export default PergolaLayout
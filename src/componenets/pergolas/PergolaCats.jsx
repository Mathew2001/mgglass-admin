import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllPergolaCat } from '../../redux/actions/pergolas/pergolaCatActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import BackButton from '../BackButton'
import ROUTES from '../../const'
import PergolaCatCard from './PergolaCatCard'

const PergolaCats = () => {
  const dispatch = useDispatch()
  const { pergolaCats } = useSelector((state) => state.pergolaCatReducer)
  useEffect(() => {
    dispatch(getAllPergolaCat())
  }, [])

  return (
    <div className="container mt-4" dir="rtl">
      {pergolaCats && pergolaCats.length > 0 ?
        pergolaCats.map((pergolaCat) => (
          <PergolaCatCard key={pergolaCat._id} name={pergolaCat?.name?.he} id={pergolaCat._id} />
        )) : <h1>לא נמצאו קטגוריות פרגולות</h1>}
    </div>
  )
}

export default PergolaCats
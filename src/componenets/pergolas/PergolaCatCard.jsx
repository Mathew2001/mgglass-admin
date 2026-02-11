import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletePergolaCat } from '../../redux/actions/pergolas/pergolaCatActions'
import { getPergolaByCatId, getAllPergola } from '../../redux/actions/pergolas/pergolaActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PergolaCard from './PergolaCard'
import SwiperItems from '../SwiperItems'

const PergolaCatCard = ({ name, id }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllPergola())
    if (id) {
      dispatch(getPergolaByCatId(id))
    }
  }, [dispatch, id])
  const { pergolas } = useSelector((state) => state.pergolaReducer)
  const pergolasByCatId = pergolas.filter(pergola => pergola?.pergolaCatId === id)
  return (
    <div className="card mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h2 className="mb-0">{name}</h2>
        <div className="d-flex align-items-center">
          <button
            className="btn btn-danger"
            onClick={() => dispatch(deletePergolaCat(id))}
          >
            מחק
          </button>
          <Link
            to={`/pergolaCat/edit/${id}`}
            className="btn btn-primary me-2"
          >
            ערוך
          </Link>
        </div>
      </div>
      <div className="card-body container">
        <SwiperItems items={pergolasByCatId} renderItems={(item, index) => (
          <PergolaCard name={item.name.he} description={item.description.he} imageGallery={item.imageGallery} id={item._id} />
        )} />
      </div>
    </div>
  )
}

export default PergolaCatCard
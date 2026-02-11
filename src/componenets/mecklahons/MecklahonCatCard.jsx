import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteMeklahonCat } from '../../redux/actions/mecklahons/mecklahonCatActions'
import { getMeklahonByCatId , getAllMeklahon} from '../../redux/actions/mecklahons/mecklahonActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import MeklahonCard from './MeklahonCard'
import SwiperItems from '../SwiperItems'

const MecklahonCatCard = ({ name, id }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllMeklahon())
    if(id){
      dispatch(getMeklahonByCatId(id))
    }
  }, [dispatch, id])
  const { mecklahons} = useSelector((state) => state.mecklahonReducer)
  const mecklahonsByCatId = mecklahons.filter(mecklahon => mecklahon.mecklahonCatId === id)
  return (
    <div className="card mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h2 className="mb-0">{name}</h2>
        <div className="d-flex align-items-center">
          <button 
            className="btn btn-danger" 
            onClick={() => dispatch(deleteMeklahonCat(id))}
          >
            מחק
          </button>
          <Link 
            to={`/mecklahonCat/edit/${id}`} 
            className="btn btn-primary me-2"
          >
            ערוך
          </Link>
        </div>
      </div>
      <div className="card-body container">
        <SwiperItems items={mecklahonsByCatId} renderItems={(item, index) => (
            <MeklahonCard name={item.name.he} description={item.description.he} imageGallery={item.imageGallery} id={item._id} />
        )} />
      </div>
    </div>
  )
}

export default MecklahonCatCard
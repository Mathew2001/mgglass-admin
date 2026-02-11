import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteMakotCat } from '../../redux/actions/makot/makotCatActions'
import { getMakotByCatId , getAllMakot} from '../../redux/actions/makot/makotActions'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import MakotCard from './MakotCard'
import SwiperItems from '../SwiperItems'

const MakotCatCard = ({ name, id }) => {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(getAllMakot())
    if(id){
      dispatch(getMakotByCatId(id))
    }
  }, [dispatch, id])
  const { makots} = useSelector((state) => state.makotReducer)
  const makotsByCatId = makots.filter(makot => makot.makotCatId === id)
  return (
    <div className="card mb-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h2 className="mb-0">{name}</h2>
        <div className="d-flex align-items-center">
          <button 
            className="btn btn-danger" 
            onClick={() => dispatch(deleteMakotCat(id))}
          >
            מחק
          </button>
          <Link 
            to={`/makotCat/edit/${id}`} 
            className="btn btn-primary me-2"
          >
            ערוך
          </Link>
        </div>
      </div>
      <div className="card-body container">
        <SwiperItems items={makotsByCatId} renderItems={(item, index) => (
            <MakotCard name={item.name.he} description={item.description.he} imageGallery={item.imageGallery} id={item._id} />
        )} />
      </div>
    </div>
  )
}

export default MakotCatCard
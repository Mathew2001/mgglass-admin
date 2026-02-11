import React, { useEffect } from 'react'
import { Outlet, Link } from 'react-router-dom'
import ROUTES from '../const'
import Sidebar from './sidebar/Sidebar'
import { useDispatch, useSelector } from 'react-redux'
import { getBusiness } from '../redux/actions/businessActions'
import { getAllPages } from '../redux/actions/PageActions'
const Layout = () => { 
  const dispatch = useDispatch()
  const { business } = useSelector((state) => state.businessReducer)
  const { pages } = useSelector((state) => state.pageReducer);

    useEffect(() => {
      dispatch(getBusiness());
      dispatch(getAllPages());
  }, [dispatch]);

  if(!business){
    return <div>Loading...</div>;
  }
  if(!pages){
    return <div>Loading...</div>;
  }
    return (
      <div className="container-fluid d-flex" dir="rtl">
      <Sidebar businessId={business._id}/>
      <main className="container-fluid flex-grow-1" style={{ marginRight: '16.66%' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import routes from './routes/routes'
import Layout from './componenets/Layout'
import { Suspense } from 'react'
import ROUTES from './const'
import Login from './componenets/Login'
import PrivateRoute from './routes/PrivateRoute'
import { refreshToken } from './redux/actions/userActions'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import MecklahonLayout from './componenets/mecklahons/MecklahonLayout'
function App() {
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(refreshToken())
  }, [dispatch] )
  return (
    <BrowserRouter>
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route element={<Layout />} >
            <Route index element={<MecklahonLayout />} />
            {routes.map((route) => (
              route.element?(
                <Route key={route.path} path={route.path} element={<route.element />} />
              ) : null
            ))}
          </Route>
        </Route>
      </Routes>
    </Suspense>
    </BrowserRouter>
  )
}

export default App;

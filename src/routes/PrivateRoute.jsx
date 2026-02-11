import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import ROUTES from "../const";

const PrivateRoute = () => {
  const { accessToken, userInfo, initialized, loading } = useSelector((state) => state.userReducer)
  
  // ⏳ Still checking auth (e.g. refresh token request)
  // Show loading if:
  // 1. Not initialized yet (waiting for first refresh attempt)
  // 2. Currently loading AND we have authentication indicators (refresh in progress)
  if (!initialized) {
    return <div>Loading...</div>;
  }
  
  // If loading but we have authentication indicators, keep showing loading (refresh might be in progress)
  if (loading) {
    return <div>Loading...</div>;
  }

  // ❌ Not authenticated - only redirect if we're absolutely sure there's no authentication
  // This handles the case where refresh failed but token might still be valid
  const isAuth = !!accessToken || !!userInfo;
  return isAuth ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
};

export default PrivateRoute;

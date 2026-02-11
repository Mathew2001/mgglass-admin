import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { logout } from "../../redux/actions/userActions";
import ROUTES from "../../const";

const LogOutButton = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN);
  }
  return (
    <div className="d-flex justify-content-end p-4">
      <Link to="#" onClick={handleLogout} className="btn btn-primary">יציאה</Link>
    </div>
  )
}
export default LogOutButton
import ROUTES from "../../const";
import LinkButton from "../buttons/LinkButton";
import LogOutButton from "../buttons/LogOutButton";
import { useSelector, useDispatch } from "react-redux";
import { USER_ROLES } from "../../const";
import { getUserByRole } from "../../redux/actions/userActions";
import { useEffect } from "react";


const SidebarRoutes = ({ businessId}) => {

  const { userInfo } = useSelector((state) => state.userReducer);

  if(!userInfo){
    return <div>Loading...</div>;
  }
  const isAdmin = userInfo?.role === USER_ROLES.SUPER_ADMIN;
  return (
    <div>
      <div className="mb-4">
        <h3 className="h5 mb-4">העסק שלי</h3>
        <ul>
          <li className="mb-2">
            <LinkButton
              text="העסק שלי"
              to={`business/edit/${businessId}`}
              className="btn btn-primary w-100 fw-bold shadow py-2"
            />
          </li>
        </ul>
      </div>
      <div className="mb-4">
        <h3 className="h5 mb-4">פורטל</h3>
        <ul>
          <li className="mb-2">
            <LinkButton
              text="המקלחונים שלי"
              to={`${ROUTES.MECKLAHON_LAYOUT}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
          <li className="mb-2">
            <LinkButton
              text="הפרגולות שלי"
              to={`${ROUTES.PERGOLA_LAYOUT}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
          <li className="mb-2">
            <LinkButton
              text="המעקות שלי"
              to={`${ROUTES.MAKOT_LAYOUT}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
          <li className="mb-2">
            <LinkButton
              text="ביקורות"
              to={`${ROUTES.REVIEW_LAYOUT}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
          <li className="mb-2">
            <LinkButton
              text="הודעות"
              to={`${ROUTES.CONTACT_US_LAYOUT}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
        </ul>
      </div>
      {isAdmin && (
        <ul>
          <h3 className="h5 mb-4">דפים</h3>
          <li className="mb-2">
            <LinkButton
              text="דפים"
              to={`${ROUTES.ADMIN_PAGES}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
          <li className="mb-2">
            <LinkButton
              text="דף חדש"
              to={`${ROUTES.ADMIN_NEW_PAGE}`}
              className="btn btn-outline-primary w-100 fw-bold shadow-sm py-2"
            />
          </li>
      </ul>
      )}
      <div className="mb-4">
        <LogOutButton />
      </div>
    </div>
  )
}

export default SidebarRoutes;
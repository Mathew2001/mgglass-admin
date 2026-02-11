import { lazy } from 'react'
import ROUTES from '../const'
const NewMecklahon = lazy(() => import('../componenets/mecklahons/NewMecklahon'))
const NewMecklahonCat = lazy(() => import('../componenets/mecklahons/NewMecklahonCat'))
const MecklahonCats = lazy(() => import('../componenets/mecklahons/MecklahonCats'))
const MecklahonLayout = lazy(() => import('../componenets/mecklahons/MecklahonLayout'))
const NewPergola = lazy(() => import('../componenets/pergolas/NewPergola'))
const NewPergolaCat = lazy(() => import('../componenets/pergolas/NewPergolaCat'))
const PergolaCats = lazy(() => import('../componenets/pergolas/PergolaCats'))
const PergolaLayout = lazy(() => import('../componenets/pergolas/PergolaLayout'))
const NewMakot = lazy(() => import('../componenets/makot/NewMakot'))
const NewMakotCat = lazy(() => import('../componenets/makot/NewMakotCat'))
const MakotCats = lazy(() => import('../componenets/makot/MakotCats'))
const MakotLayout = lazy(() => import('../componenets/makot/MakotLayout'))
const ReviewsButton = lazy(() => import('../componenets/reviews/ReviewsButton'))
const ContactUsButton = lazy(() => import('../componenets/contact-us/ContactUsButton'))
const Business = lazy(() => import('../componenets/Business'))
const NewPage = lazy(() => import('../componenets/pages/NewPage'))
const Pages = lazy(() => import('../componenets/pages/Pages'))

const routes =[
{
  path: ROUTES.BUSINESS_EDIT,
  element: Business,
},
{
  path: ROUTES.MECKLAHON_ADD,
  element: NewMecklahon,
},
{
  path: ROUTES.MECKLAHON_EDIT,
  element: NewMecklahon,
},
{
  path: ROUTES.MECKLAHON_CAT_ADD,
  element: NewMecklahonCat,
},
{
  path: ROUTES.MECKLAHON_CAT_EDIT,
  element: NewMecklahonCat,
},
{
  path: ROUTES.MECKLAHON_CATS,
  element: MecklahonCats,
},
{
  path: ROUTES.MECKLAHON_LAYOUT,
  element: MecklahonLayout,
},
{
  path: ROUTES.PERGOLA_ADD,
  element: NewPergola,
},
{
  path: ROUTES.PERGOLA_EDIT,
  element: NewPergola,
},
{
  path: ROUTES.PERGOLA_CAT_ADD,
  element: NewPergolaCat,
},
{
  path: ROUTES.PERGOLA_CAT_EDIT,
  element: NewPergolaCat,
},
{
  path: ROUTES.PERGOLA_CATS,
  element: PergolaCats,
},
{
  path: ROUTES.PERGOLA_LAYOUT,
  element: PergolaLayout,
},
{
  path: ROUTES.MAKOT_ADD,
  element: NewMakot,
},
{
  path: ROUTES.MAKOT_EDIT,
  element: NewMakot,
},
{
  path: ROUTES.MAKOT_CAT_ADD,
  element: NewMakotCat,
},
{
  path: ROUTES.MAKOT_CAT_EDIT,
  element: NewMakotCat,
},
{
  path: ROUTES.MAKOT_CATS,
  element: MakotCats,
},
{
  path: ROUTES.MAKOT_LAYOUT,
  element: MakotLayout,
},
{
  path: ROUTES.REVIEW_LAYOUT,
  element: ReviewsButton
},
{
  path: ROUTES.CONTACT_US_LAYOUT,
  element: ContactUsButton,
},
{
  path: ROUTES.ADMIN_NEW_PAGE,
  element: NewPage,
},
{
  path: ROUTES.ADMIN_EDIT_PAGE,
  element: NewPage,
},
{
  path: ROUTES.ADMIN_PAGES,
  element: Pages,
},
]

export default routes;
import { useDispatch } from 'react-redux'
import { createMeklahon, updateMeklahon } from '../redux/actions/mecklahons/mecklahonActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'
const useMecklahonSubmit = (id) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    control,
  } = useForm()

  const onSubmit = ({name, description, imageGallery, mecklahonCatId}) => {
    if(id){
      dispatch(updateMeklahon(id, {name: name, mecklahonCatId: mecklahonCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MECKLAHON_LAYOUT)
    } else {
      
      dispatch(createMeklahon({name: name, mecklahonCatId: mecklahonCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MECKLAHON_LAYOUT)
    }
  }
  return {
    handleSubmit,
    register,
    errors,
    onSubmit,
    reset,
    control,
  }
}

export default useMecklahonSubmit;

import { useDispatch } from 'react-redux'
import { createMeklahonCat, updateMeklahonCat } from '../redux/actions/mecklahons/mecklahonCatActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'
const useMecklahonCatSubmit = (id) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    control,
  } = useForm()

  const onSubmit = ({name, description, imageGallery}) => {
    if(id){
      dispatch(updateMeklahonCat(id, {name: name, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MECKLAHON_LAYOUT)
    } else {
      dispatch(createMeklahonCat({name: name, description: description, imageGallery: imageGallery}))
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

export default useMecklahonCatSubmit;
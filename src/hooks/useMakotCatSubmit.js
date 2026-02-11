import { useDispatch } from 'react-redux'
import { createMakotCat, updateMakotCat } from '../redux/actions/makot/makotCatActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'

const useMakotCatSubmit = (id) => {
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
      dispatch(updateMakotCat(id, {name: name, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MAKOT_LAYOUT)
    } else {
      dispatch(createMakotCat({name: name, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MAKOT_LAYOUT)
    }
  }
  return { handleSubmit, register, errors, onSubmit, reset, control }
}
export default useMakotCatSubmit
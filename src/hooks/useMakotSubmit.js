import { useDispatch } from 'react-redux'
import { createMakot, updateMakot } from '../redux/actions/makot/makotActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'

const useMakotSubmit = (id) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    control,
  } = useForm()

  const onSubmit = ({name, makotCatId, description, imageGallery}) => {
    if(id){
      dispatch(updateMakot(id, {name: name, makotCatId: makotCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MAKOT_LAYOUT)
    } else {
      
      dispatch(createMakot({name: name, makotCatId: makotCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.MAKOT_LAYOUT)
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

export default useMakotSubmit;

import { useDispatch } from 'react-redux'
import { createPergola, updatePergola } from '../redux/actions/pergolas/pergolaActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'
const usePergolaSubmit = (id) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
    control,
  } = useForm()

  const onSubmit = ({name, description, imageGallery, pergolaCatId}) => {
    if(id){
      dispatch(updatePergola(id, {name: name, pergolaCatId: pergolaCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.PERGOLA_LAYOUT)
    } else {
      
      dispatch(createPergola({name: name, pergolaCatId: pergolaCatId, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.PERGOLA_LAYOUT)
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

export default usePergolaSubmit;

import { useDispatch } from 'react-redux'
import { createPergolaCat, updatePergolaCat } from '../redux/actions/pergolas/pergolaCatActions'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import ROUTES from '../const'
const usePergolaCatSubmit = (id) => {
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
      dispatch(updatePergolaCat(id, {name: name, description: description, imageGallery: imageGallery}))
      navigate(ROUTES.PERGOLA_LAYOUT)
    } else {
      dispatch(createPergolaCat({name: name, description: description, imageGallery: imageGallery}))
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

export default usePergolaCatSubmit;
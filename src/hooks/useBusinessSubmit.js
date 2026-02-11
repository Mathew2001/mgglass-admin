import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { updateBusiness} from "../redux/actions/businessActions";
import { useNavigate } from "react-router-dom";
import ROUTES from "../const";
const useBusinessSubmit = (id) => {
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors }, reset, control, setValue } = useForm();
  const navigate = useNavigate();

  const onSubmit =({businessName,businessAddress,businessPhone,businessWhatsapp,businessEmail,businessLogo,businessHours}) => {
    if(id){
      dispatch(updateBusiness(id,{businessName,businessAddress,businessPhone,businessWhatsapp,businessEmail,businessLogo,businessHours}));
      navigate(ROUTES.HOME);
    }else{
      console.log("All fields are required.");
    }
  }
  return {
    onSubmit,
    register,
    handleSubmit,
    errors,
    reset,
    control,
    setValue,
  }
}

export default useBusinessSubmit;
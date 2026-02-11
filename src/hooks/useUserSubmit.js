import { useForm } from 'react-hook-form'
import { login, verifyOTP } from '../redux/actions/userActions'
import { useDispatch, useSelector } from 'react-redux'
import ROUTES from '../const'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const useUserSubmit = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { accessToken, requiresOTP, otpEmail } = useSelector((state) => state.userReducer)
  
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm()

  const {
    handleSubmit: handleSubmitOTP,
    register: registerOTP,
    formState: { errors: errorsOTP },
    reset: resetOTP,
  } = useForm()

  // Navigate when login is successful
  useEffect(() => {
    if (accessToken && !requiresOTP) {
      navigate(ROUTES.MECKLAHON_LAYOUT)
    }
  }, [accessToken, requiresOTP, navigate])

  // Reset OTP form when it becomes visible to ensure it's empty
  useEffect(() => {
    if (requiresOTP) {
      resetOTP({ 
        otp: '' 
      }, {
        keepValues: false,
        keepErrors: false,
        keepDirty: false,
        keepIsSubmitted: false,
        keepTouched: false,
        keepIsValid: false,
        keepSubmitCount: false,
      })
    }
  }, [requiresOTP, resetOTP])

  const onSubmit = ({email, password}) => {
    try {
      dispatch(login({email, password}))
    } catch (error) {
      console.log(error)
    }
  }

  const onSubmitOTP = ({otp}) => {
    try {
      if (otpEmail) {
        dispatch(verifyOTP({email: otpEmail, otp}))
      }
    } catch (error) {
      console.log(error)
    }
  }

  return {
    handleSubmit,
    register,
    errors,
    onSubmit,
    reset,
    handleSubmitOTP,
    registerOTP,
    errorsOTP,
    onSubmitOTP,
  }
}

export default useUserSubmit
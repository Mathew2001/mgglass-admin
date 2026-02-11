import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Form from './inputs/forms/Form'
import SubForm from './inputs/forms/SubForm'
import InputArea from './inputs/InputArea'
import useUserSubmit from '../hooks/useUserSubmit'
import { useSelector, useDispatch } from 'react-redux'
import { requestPasswordReset, verifyResetOTP, resetPassword } from '../redux/actions/userActions'

const Login = () => {
  const dispatch = useDispatch()
  const [showForgotPassword, setShowForgotPassword] = useState(false)
  const [resetStep, setResetStep] = useState('email') // 'email', 'code', 'password'
  const { register, handleSubmit, errors, onSubmit, registerOTP, handleSubmitOTP, errorsOTP, onSubmitOTP } = useUserSubmit();
  const { requiresOTP, otpEmail, passwordResetEmail, passwordResetSuccess, resetOTPVerified, verifiedResetOTP, loading, error } = useSelector((state) => state.userReducer)
  
  // Move to code step when password reset email is received
  useEffect(() => {
    if (passwordResetEmail && showForgotPassword && resetStep === 'email') {
      setResetStep('code')
    }
  }, [passwordResetEmail, showForgotPassword, resetStep])

  // Move to password step when OTP is verified
  useEffect(() => {
    console.log(resetOTPVerified)
    if (resetOTPVerified && showForgotPassword) {
      setResetStep('password')
    }
  }, [resetOTPVerified, showForgotPassword])

  // Clear password reset state when going back to login
  useEffect(() => {
    if (!showForgotPassword) {
      setResetStep('email')
    }
  }, [showForgotPassword])

  // Clear error when step changes
  useEffect(() => {
    // Error will be cleared by the reducer, but we can also clear it here if needed
  }, [resetStep])
  
  const {
    handleSubmit: handleSubmitRequest,
    register: registerRequest,
    formState: { errors: errorsRequest },
    reset: resetRequest,
  } = useForm()

  const {
    handleSubmit: handleSubmitCode,
    register: registerCode,
    formState: { errors: errorsCode },
    reset: resetCode,
  } = useForm()

  const {
    handleSubmit: handleSubmitReset,
    register: registerReset,
    formState: { errors: errorsReset },
    reset: resetReset,
  } = useForm()

  // Reset forms when step changes
  useEffect(() => {
    if (resetStep === 'email') {
      resetRequest({ email: '' })
    } else if (resetStep === 'code') {
      resetCode({ otp: '' })
    } else if (resetStep === 'password') {
      resetReset({ newPassword: '', confirmPassword: '' })
    }
  }, [resetStep, resetRequest, resetCode, resetReset])

  const onSubmitRequest = ({email}) => {
    try {
      dispatch(requestPasswordReset({email}))
    } catch (error) {
      console.log(error)
    }
  }

  const onSubmitCode = ({otp}) => {
    try {
      if (passwordResetEmail) {
        dispatch(verifyResetOTP({email: passwordResetEmail, otp}))
      } else {
        // If no email, show error and go back to email step
        alert('Please enter your email first')
        setResetStep('email')
      }
    } catch (error) {
      console.log(error)
    }
  }

  const onSubmitReset = ({newPassword, confirmPassword}) => {
    try {
      if (newPassword !== confirmPassword) {
        alert('Passwords do not match')
        return
      }
      if (passwordResetEmail && verifiedResetOTP) {
        dispatch(resetPassword({email: passwordResetEmail, otp: verifiedResetOTP, newPassword}))
      }
    } catch (error) {
      console.log(error)
    }
  }

  // Handle password reset success
  useEffect(() => {
    if (passwordResetSuccess) {
      setTimeout(() => {
        setShowForgotPassword(false)
        setResetStep('email')
      }, 3000)
    }
  }, [passwordResetSuccess])

  // Email step
  if (showForgotPassword && resetStep === 'email') {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className="mb-3">
            <button 
              className="btn btn-link text-decoration-none" 
              onClick={() => setShowForgotPassword(false)}
            >
              ← Back to Login
            </button>
          </div>
          <Form subForms={[
            {
              title: 'Forgot Password',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    register: registerRequest,
                    name: "email",
                    label: "Email",
                    type: "email",
                    placeholder: "Enter your email",
                    rules: { required: true }
                  }
                }
              ]
            }
          ]}
            renderSubForms={(subForm, index) => (
              <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
            )}
            handleSubmit={handleSubmitRequest}
            onSubmit={onSubmitRequest}
            buttonText={loading ? "Sending..." : "Send Reset Code"}
            buttonClass="btn-gray-light col-12"
          />
          {error && <div className="alert alert-danger mt-3">{error}</div>}
        </div>
      </div>
    )
  }

  // Code verification step
  if (showForgotPassword && resetStep === 'code') {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className="mb-3">
            <button 
              className="btn btn-link text-decoration-none" 
              onClick={() => {
                setResetStep('email')
              }}
            >
              ← Back
            </button>
          </div>
          <Form subForms={[
            {
              title: 'Enter Verification Code',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    register: registerCode,
                    name: "otp",
                    label: "Verification Code",
                    type: "text",
                    placeholder: "Enter 6-digit code",
                    rules: { 
                      required: true,
                      pattern: {
                        value: /^\d{6}$/,
                        message: 'Please enter a valid 6-digit code'
                      }
                    }
                  }
                }
              ]
            }
          ]}
            renderSubForms={(subForm, index) => (
              <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
            )}
            handleSubmit={handleSubmitCode}
            onSubmit={onSubmitCode}
            buttonText={loading ? "Verifying..." : "Verify Code"}
            buttonClass="btn-gray-light col-12"
          />
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          {passwordResetEmail ? (
            <div className="text-center mt-3">
              <p className="text-muted">A reset code has been sent to {passwordResetEmail}</p>
            </div>
          ) : (
            <div className="text-center mt-3">
              <p className="text-muted">Please check your email for the reset code.</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Password reset step
  if (showForgotPassword && resetStep === 'password') {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div className="mb-3">
            <button 
              className="btn btn-link text-decoration-none" 
              onClick={() => {
                setResetStep('code')
              }}
            >
              ← Back
            </button>
          </div>
          <Form subForms={[
            {
              title: 'Reset Password',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    register: registerReset,
                    name: "newPassword",
                    label: "New Password",
                    type: "password",
                    placeholder: "Enter new password",
                    rules: { 
                      required: true,
                      minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters'
                      }
                    }
                  }
                },
                {
                  component: InputArea,
                  props: {
                    register: registerReset,
                    name: "confirmPassword",
                    label: "Confirm Password",
                    type: "password",
                    placeholder: "Confirm new password",
                    rules: { required: true }
                  }
                }
              ]
            }
          ]}
            renderSubForms={(subForm, index) => (
              <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
            )}
            handleSubmit={handleSubmitReset}
            onSubmit={onSubmitReset}
            buttonText={loading ? "Resetting..." : "Reset Password"}
            buttonClass="btn-gray-light col-12"
          />
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          {passwordResetSuccess && (
            <div className="alert alert-success mt-3">
              Password reset successfully! Redirecting to login...
            </div>
          )}
        </div>
      </div>
    )
  }

  if (requiresOTP) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <Form subForms={[
            {
              title: 'Enter Verification Code',
              gridCols: 1,
              children: [
                {
                  component: InputArea,
                  props: {
                    register: registerOTP,
                    name: "otp",
                    label: "Verification Code",
                    type: "text",
                    placeholder: "Enter 6-digit code",
                    rules: { 
                      required: true,
                      pattern: {
                        value: /^\d{6}$/,
                        message: 'Please enter a valid 6-digit code'
                      }
                    }
                  }
                }
              ]
            }
          ]}
            renderSubForms={(subForm, index) => (
              <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
            )}
            handleSubmit={handleSubmitOTP}
            onSubmit={onSubmitOTP}
            buttonText="Verify Code"
            buttonClass="btn-gray-light col-12"
          />
          {error && <div className="alert alert-danger mt-3">{error}</div>}
          <div className="text-center mt-3">
            <p className="text-muted">A verification code has been sent to {otpEmail}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center">
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <Form subForms={[
          {
            title: 'Login',
            gridCols: 1,
            children: [
              {
                component: InputArea,
                props: {
                  register: register,
                  name: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "Email",
                  rules: { required: true }
                }
              },
              {
                component: InputArea,
                props: {
                  register: register,
                  name: "password",
                  label: "Password",
                  type: "password",
                  placeholder: "Password",
                  rules: { required: true }
                }
              }
            ]
          }
        ]}
          renderSubForms={(subForm, index) => (
            <SubForm key={index} title={subForm.title} children={subForm.children} gridCols={subForm.gridCols} />
          )}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          buttonText={loading ? "Signing in..." : "Sign in to Admin Portal"}
          buttonClass="btn-gray-light col-12"
        />
        {error && <div className="alert alert-danger mt-3">{error}</div>}
        <div className="text-center mt-3">
          <button 
            className="btn btn-link text-decoration-none" 
            onClick={() => setShowForgotPassword(true)}
            disabled={loading}
          >
            Forgot Password?
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
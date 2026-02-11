import { USER_ACTIONS } from "../actions/userActions";


const initialState = {
  userInfo: null,
  accessToken: null, // Initialize from localStorage
  initialized: false,
  loading: false,
  error: null,
  requiresOTP: false,
  otpEmail: null,
  passwordResetEmail: null,
  passwordResetSuccess: false,
  resetOTPVerified: false,
  verifiedResetOTP: null, // Store the verified OTP for password reset
}

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_ACTIONS.USER_LOADING:
      return { ...state, loading: true, error: null };
    case USER_ACTIONS.LOGIN_SUCCESS:
      return { ...state, userInfo: action.payload.user, accessToken: action.payload.accessToken, loading: false, error: null, initialized: true };
    case USER_ACTIONS.LOGIN_FAIL:
      return { ...state, loading: false, error: action.payload, initialized: true , userInfo: null, accessToken: null, requiresOTP: false};
    case USER_ACTIONS.OTP_REQUIRED:
      return { ...state, loading: false, requiresOTP: true, otpEmail: action.payload.email, error: null };
    case USER_ACTIONS.VERIFY_OTP_SUCCESS:
      return { ...state, userInfo: action.payload.user, accessToken: action.payload.accessToken, loading: false, error: null, requiresOTP: false, otpEmail: null, initialized: true };
    case USER_ACTIONS.VERIFY_OTP_FAIL:
      return { ...state, loading: false, error: action.payload, requiresOTP: true };
    case USER_ACTIONS.PASSWORD_RESET_REQUEST_SUCCESS:
      // Only set email if it exists in the response (user exists)
      // If user doesn't exist, backend returns success message but no email for security
      return { 
        ...state, 
        loading: false, 
        passwordResetEmail: action.payload.email || null, 
        error: null,
        resetOTPVerified: false,
        verifiedResetOTP: null
      };
    case USER_ACTIONS.PASSWORD_RESET_REQUEST_FAIL:
      return { 
        ...state, 
        loading: false, 
        error: action.payload,
        passwordResetEmail: null,
        resetOTPVerified: false,
        verifiedResetOTP: null
      };
    case USER_ACTIONS.VERIFY_RESET_OTP_SUCCESS:
      return { ...state, loading: false, resetOTPVerified: true, verifiedResetOTP: action.payload.otp, error: null };
    case USER_ACTIONS.VERIFY_RESET_OTP_FAIL:
      return { ...state, loading: false, error: action.payload, resetOTPVerified: false, verifiedResetOTP: null };
    case USER_ACTIONS.PASSWORD_RESET_SUCCESS:
      return { ...state, loading: false, error: null, passwordResetEmail: null, passwordResetSuccess: true, resetOTPVerified: false, verifiedResetOTP: null };
    case USER_ACTIONS.PASSWORD_RESET_FAIL:
      return { ...state, loading: false, error: action.payload };
    case USER_ACTIONS.LOGOUT_SUCCESS:
      return { ...state, userInfo: null, accessToken: null, loading: false, error: null, initialized: true };
    case USER_ACTIONS.LOGOUT_FAIL:
      return { ...state, loading: false, error: action.payload, initialized: false , userInfo: null, accessToken: null};
    case USER_ACTIONS.REFRESH_TOKEN_SUCCESS:
      return { ...state, userInfo: action.payload.user, accessToken: action.payload.accessToken, loading: false, error: null, initialized: true };
    case USER_ACTIONS.REFRESH_TOKEN_FAIL:
      return { ...state, loading: false, error: action.payload, initialized: true , userInfo: null, accessToken: null};
    case USER_ACTIONS.GET_USER_SUCCESS:
      return { ...state, userInfo: action.payload, loading: false, error: null, initialized: true };
    case USER_ACTIONS.GET_USER_FAIL:
      return { ...state, loading: false, error: action.payload, initialized: true };
    default:
      return state;
  }
}

export default userReducer
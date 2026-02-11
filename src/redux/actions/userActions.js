import userServices from "../services/userServices";

export const USER_ACTIONS = {
    USER_LOADING: "USER_LOADING",
    LOGIN_SUCCESS: "LOGIN_SUCCESS",
    LOGIN_FAIL: "LOGIN_FAIL",
    OTP_REQUIRED: "OTP_REQUIRED",
    VERIFY_OTP_SUCCESS: "VERIFY_OTP_SUCCESS",
    VERIFY_OTP_FAIL: "VERIFY_OTP_FAIL",
    PASSWORD_RESET_REQUEST_SUCCESS: "PASSWORD_RESET_REQUEST_SUCCESS",
    PASSWORD_RESET_REQUEST_FAIL: "PASSWORD_RESET_REQUEST_FAIL",
    PASSWORD_RESET_SUCCESS: "PASSWORD_RESET_SUCCESS",
    PASSWORD_RESET_FAIL: "PASSWORD_RESET_FAIL",
    VERIFY_RESET_OTP_SUCCESS: "VERIFY_RESET_OTP_SUCCESS",
    VERIFY_RESET_OTP_FAIL: "VERIFY_RESET_OTP_FAIL",
    LOGOUT_SUCCESS: "LOGOUT_SUCCESS",
    LOGOUT_FAIL: "LOGOUT_FAIL",
    REFRESH_TOKEN_SUCCESS: "REFRESH_TOKEN_SUCCESS",
    REFRESH_TOKEN_FAIL: "REFRESH_TOKEN_FAIL",
    GET_USER_SUCCESS: "GET_USER_SUCCESS",
    GET_USER_FAIL: "GET_USER_FAIL",
}

export const login = ({email, password}) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.login({email, password});
        if(res){
            if(res.requiresOTP) {
                dispatch({ type: USER_ACTIONS.OTP_REQUIRED, payload: res });
            } else {
                const accessToken = res.accessToken || res.token;
                if(accessToken) {
                    localStorage.setItem("accessToken", accessToken);
                }
                dispatch({ type: USER_ACTIONS.LOGIN_SUCCESS, payload: res });
            }
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.LOGIN_FAIL, payload: error?.response?.data?.message || "login failed" });
    }
}

export const verifyOTP = ({email, otp}) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.verifyOTP({email, otp});
        if(res){
            const accessToken = res.accessToken || res.token;
            if(accessToken) {
                localStorage.setItem("accessToken", accessToken);
            }
            dispatch({ type: USER_ACTIONS.VERIFY_OTP_SUCCESS, payload: res });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.VERIFY_OTP_FAIL, payload: error?.response?.data?.message || "OTP verification failed" });
    }
}

export const requestPasswordReset = ({email}) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.requestPasswordReset({email});
        if(res){
            // Always dispatch success, even if email is not in response (user doesn't exist - security)
            // Include the email from the request so we can use it for verification

            dispatch({ 
                type: USER_ACTIONS.PASSWORD_RESET_REQUEST_SUCCESS, 
                payload: res 
            });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.PASSWORD_RESET_REQUEST_FAIL, payload: error?.response?.data?.message || "Password reset request failed" });
    }
}

export const verifyResetOTP = ({email, otp}) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.verifyResetOTP({email, otp});
        console.log(res)
        console.log(otp)
        if(res && res.verified){
            dispatch({ type: USER_ACTIONS.VERIFY_RESET_OTP_SUCCESS, payload: { res, otp } });
        } else {
            dispatch({ type: USER_ACTIONS.VERIFY_RESET_OTP_FAIL, payload: "Invalid verification code" });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.VERIFY_RESET_OTP_FAIL, payload: error?.response?.data?.message || "OTP verification failed" });
    }
}

export const resetPassword = ({email, otp, newPassword}) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.resetPassword({email, otp, newPassword});
        if(res){
            dispatch({ type: USER_ACTIONS.PASSWORD_RESET_SUCCESS, payload: res });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.PASSWORD_RESET_FAIL, payload: error?.response?.data?.message || "Password reset failed" });
    }
}

export const logout = () => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.logout();
        if(res){
            localStorage.removeItem("accessToken");
            dispatch({ type: USER_ACTIONS.LOGOUT_SUCCESS, payload: res });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.LOGOUT_FAIL, payload: error?.response?.data?.message || "logout failed" });
    }
}

export const refreshToken = () => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.refreshToken();
        
        // Check if user is authenticated
        if (res.authenticated && res.accessToken) {
            const accessToken = res.accessToken || res.token;
            if(accessToken) {
                localStorage.setItem("accessToken", accessToken);
            }
            
            const user = res.user;
            // If we have a token, proceed even if user data is missing (edge case)
            if(accessToken) {
                dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_SUCCESS, payload: { user: user || null, accessToken } });
            } else {
                // No token in response - clear and fail
                localStorage.removeItem("accessToken");
                dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_FAIL, payload: null });
            }
        } else {
            // Refresh token expired or invalid, but don't clear accessToken yet
            // The accessToken might still be valid - let API calls handle 401/403
            // Only clear if this is a first visit (no token in localStorage)
            const existingToken = localStorage.getItem("accessToken");
            if (!existingToken) {
                // First visit - no tokens at all
                dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_FAIL, payload: null });
            } else {
                // We have an accessToken - keep it, refresh just failed
                // The token will be validated on next API call
                dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_FAIL, payload: null });
            }
        }
    } catch (error) {
        // Only show error if it's not a "no token" scenario
        const errorMessage = error?.response?.data?.message;
        const existingToken = localStorage.getItem("accessToken");
        
        if (errorMessage && !errorMessage.includes("No refresh token") && !errorMessage.includes("No valid refresh token")) {
            // Real error - but only clear if we don't have a token
            // If we have a token, it might still be valid
            if (!existingToken) {
                localStorage.removeItem("accessToken");
            }
            dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_FAIL, payload: errorMessage });
        } else {
            // No token is expected on first visit - only clear if no token exists
            if (!existingToken) {
                localStorage.removeItem("accessToken");
            }
            dispatch({ type: USER_ACTIONS.REFRESH_TOKEN_FAIL, payload: null });
        }
    }
}

export const getUserByRole = (role) => async (dispatch) => {
    dispatch({ type: USER_ACTIONS.USER_LOADING });
    try {
        const res = await userServices.getUserByRole(role);
        if(res){
            dispatch({ type: USER_ACTIONS.GET_USER_SUCCESS, payload: res });
        }
    } catch (error) {
        dispatch({ type: USER_ACTIONS.GET_USER_FAIL, payload: error?.response?.data?.message || "get user failed" });
    }
}

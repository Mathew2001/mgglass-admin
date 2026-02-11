import businessServices from "../services/businessServices"

export const BUSINESS_ACTIONS = {
    BUSINESS_LOADING: "BUSINESS_LOADING",
    GET_BUSINESS_SUCCESS: "GET_BUSINESS_SUCCESS",
    GET_BUSINESS_FAIL: "GET_BUSINESS_FAIL",
    UPDATE_BUSINESS_SUCCESS: "UPDATE_BUSINESS_SUCCESS",
    UPDATE_BUSINESS_FAIL: "UPDATE_BUSINESS_FAIL",
}

export const getBusiness = () => async (dispatch) => {
    dispatch({ type: BUSINESS_ACTIONS.BUSINESS_LOADING })
    try {
        const res = await businessServices.getBusiness()
        if(res){
            dispatch({ type: BUSINESS_ACTIONS.GET_BUSINESS_SUCCESS, payload: res })
        }
    } catch (error) {
        dispatch({ type: BUSINESS_ACTIONS.GET_BUSINESS_FAIL, payload: error?.response?.data?.message || "get business failed" })
    }
}

export const updateBusiness = (id, {businessName,businessAddress,businessPhone,businessWhatsapp,businessEmail,businessLogo,businessHours}) => async (dispatch) => {
    dispatch({ type: BUSINESS_ACTIONS.BUSINESS_LOADING })
    try {
        const res = await businessServices.updateBusiness(id, {businessName,businessAddress,businessPhone,businessWhatsapp,businessEmail,businessLogo,businessHours})
        if(res){
            dispatch({ type: BUSINESS_ACTIONS.UPDATE_BUSINESS_SUCCESS, payload: res })
        }
    } catch (error) {
        dispatch({ type: BUSINESS_ACTIONS.UPDATE_BUSINESS_FAIL, payload: error?.response?.data?.message || "update business failed" })
    }
}


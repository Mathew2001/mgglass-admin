import makotServices from "../../services/makot/makotServices";

export const MAKOT_ACTIONS = {
  CREATE_MAKOT_SUCCESS: "CREATE_MAKOT_SUCCESS",
  CREATE_MAKOT_FAIL: "CREATE_MAKOT_FAIL",
  UPDATE_MAKOT_SUCCESS: "UPDATE_MAKOT_SUCCESS",
  UPDATE_MAKOT_FAIL: "UPDATE_MAKOT_FAIL",
  GET_MAKOT_BY_ID_SUCCESS: "GET_MAKOT_BY_ID_SUCCESS",
  GET_MAKOT_BY_ID_FAIL: "GET_MAKOT_BY_ID_FAIL",
  GET_ALL_MAKOT_SUCCESS: "GET_ALL_MAKOT_SUCCESS",
  GET_ALL_MAKOT_FAIL: "GET_ALL_MAKOT_FAIL",
  DELETE_MAKOT_SUCCESS: "DELETE_MAKOT_SUCCESS",
  DELETE_MAKOT_FAIL: "DELETE_MAKOT_FAIL",
  GET_MAKOT_BY_CAT_ID_SUCCESS: "GET_MAKOT_BY_CAT_ID_SUCCESS",
  GET_MAKOT_BY_CAT_ID_FAIL: "GET_MAKOT_BY_CAT_ID_FAIL",
}

export const createMakot = ({name, description, imageGallery, makotCatId}) => async (dispatch) => {
  try {
    console.log(name, description, imageGallery, makotCatId)
    const res = await makotServices.createMakot({name, description, imageGallery, makotCatId});
    if(res){
    dispatch({ type: MAKOT_ACTIONS.CREATE_MAKOT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.CREATE_MAKOT_FAIL, payload: error?.response?.data?.message || "create makot failed" });
  }
}

export const updateMakot = (id, {name, description, imageGallery, makotCatId}) => async (dispatch) => {
  try {
    const res = await makotServices.updateMakot(id, {name, description, imageGallery, makotCatId});
    if(res){
      dispatch({ type: MAKOT_ACTIONS.UPDATE_MAKOT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.UPDATE_MAKOT_FAIL, payload: error?.response?.data?.message || "update makot failed" });
  }
}

export const getMakotById = (id) => async (dispatch) => {
  try {
    const res = await makotServices.getMakotById(id);
    if(res){
      dispatch({ type: MAKOT_ACTIONS.GET_MAKOT_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.GET_MAKOT_BY_ID_FAIL, payload: error?.response?.data?.message || "get makot by id failed" });
  }
}

export const getAllMakot = () => async (dispatch) => {
  try {
    const res = await makotServices.getAllMakot();
    if(res){
      dispatch({ type: MAKOT_ACTIONS.GET_ALL_MAKOT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.GET_ALL_MAKOT_FAIL, payload: error?.response?.data?.message || "get all makot failed" });
  }
}

export const deleteMakot = (id) => async (dispatch) => {
  try {
    const res = await makotServices.deleteMakot(id);
    if(res){
      dispatch({ type: MAKOT_ACTIONS.DELETE_MAKOT_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.DELETE_MAKOT_FAIL, payload: error?.response?.data?.message || "delete makot failed" });
  }
}

export const getMakotByCatId = (id) => async (dispatch) => {
  try {
    const res = await makotServices.getMakotByCatId(id);
    if(res){
      dispatch({ type: MAKOT_ACTIONS.GET_MAKOT_BY_CAT_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_ACTIONS.GET_MAKOT_BY_CAT_ID_FAIL, payload: error?.response?.data?.message || "get makot by cat id failed" });
  }
}

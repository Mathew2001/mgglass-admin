import makotCatServices from "../../services/makot/makotCatServices";

export const MAKOT_CAT_ACTIONS = {
  CREATE_MAKOT_CAT_SUCCESS: "CREATE_MAKOT_CAT_SUCCESS",
  CREATE_MAKOT_CAT_FAIL: "CREATE_MAKOT_CAT_FAIL",
  UPDATE_MAKOT_CAT_SUCCESS: "UPDATE_MAKOT_CAT_SUCCESS",
  UPDATE_MAKOT_CAT_FAIL: "UPDATE_MAKOT_CAT_FAIL",
  GET_MAKOT_CAT_BY_ID_SUCCESS: "GET_MAKOT_CAT_BY_ID_SUCCESS",
  GET_MAKOT_CAT_BY_ID_FAIL: "GET_MAKOT_CAT_BY_ID_FAIL",
  GET_ALL_MAKOT_CAT_SUCCESS: "GET_ALL_MAKOT_CAT_SUCCESS",
  GET_ALL_MAKOT_CAT_FAIL: "GET_ALL_MAKOT_CAT_FAIL",
  DELETE_MAKOT_CAT_SUCCESS: "DELETE_MAKOT_CAT_SUCCESS",
  DELETE_MAKOT_CAT_FAIL: "DELETE_MAKOT_CAT_FAIL",
}

export const createMakotCat = ({name, description, imageGallery}) => async (dispatch) => {
  try {
    console.log(name)
    const res = await makotCatServices.createMakotCat({name, description, imageGallery});
    if(res){
      dispatch({ type: MAKOT_CAT_ACTIONS.CREATE_MAKOT_CAT_SUCCESS, payload: res });
    }else{console.log("yes")}
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_CAT_ACTIONS.CREATE_MAKOT_CAT_FAIL, payload: error?.response?.data?.message || "create makot cat failed" });
  }
}

export const updateMakotCat = (id, {name, description, imageGallery}) => async (dispatch) => {
  try {
    const res = await makotCatServices.updateMakotCat(id, {name, description, imageGallery});
    if(res){
      dispatch({ type: MAKOT_CAT_ACTIONS.UPDATE_MAKOT_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_CAT_ACTIONS.UPDATE_MAKOT_CAT_FAIL, payload: error?.response?.data?.message || "update makot cat failed" });
  }
}

export const getMakotCatById = (id) => async (dispatch) => {
  try {
    const res = await makotCatServices.getMakotCatById(id);
    if(res){
      dispatch({ type: MAKOT_CAT_ACTIONS.GET_MAKOT_CAT_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_CAT_ACTIONS.GET_MAKOT_CAT_BY_ID_FAIL, payload: error?.response?.data?.message || "get makot cat by id failed" });
  }
}   

export const getAllMakotCat = () => async (dispatch) => {
  try {
    const res = await makotCatServices.getAllMakotCat();

    if(res){
      dispatch({ type: MAKOT_CAT_ACTIONS.GET_ALL_MAKOT_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_CAT_ACTIONS.GET_ALL_MAKOT_CAT_FAIL, payload: error?.response?.data?.message || "get all makot cat failed" });
  }
}

export const deleteMakotCat = (id) => async (dispatch) => {
  try {
    const res = await makotCatServices.deleteMakotCat(id);
    if(res){
      dispatch({ type: MAKOT_CAT_ACTIONS.DELETE_MAKOT_CAT_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MAKOT_CAT_ACTIONS.DELETE_MAKOT_CAT_FAIL, payload: error?.response?.data?.message || "delete makot cat failed" });
  }
}
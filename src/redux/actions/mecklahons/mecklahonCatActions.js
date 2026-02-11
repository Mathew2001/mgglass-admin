import mecklahonCatServices from "../../services/mecklahons/mecklahonCatServices";

export const MECKLAHON_CAT_ACTIONS = {
  CREATE_MECKLAHON_CAT_SUCCESS: "CREATE_MECKLAHON_CAT_SUCCESS",
  CREATE_MECKLAHON_CAT_FAIL: "CREATE_MECKLAHON_CAT_FAIL",
  UPDATE_MECKLAHON_CAT_SUCCESS: "UPDATE_MECKLAHON_CAT_SUCCESS",
  UPDATE_MECKLAHON_CAT_FAIL: "UPDATE_MECKLAHON_CAT_FAIL",
  GET_MECKLAHON_CAT_BY_ID_SUCCESS: "GET_MECKLAHON_CAT_BY_ID_SUCCESS",
  GET_MECKLAHON_CAT_BY_ID_FAIL: "GET_MECKLAHON_CAT_BY_ID_FAIL",
  GET_ALL_MECKLAHON_CAT_SUCCESS: "GET_ALL_MECKLAHON_CAT_SUCCESS",
  GET_ALL_MECKLAHON_CAT_FAIL: "GET_ALL_MECKLAHON_CAT_FAIL",
  DELETE_MECKLAHON_CAT_SUCCESS: "DELETE_MECKLAHON_CAT_SUCCESS",
  DELETE_MECKLAHON_CAT_FAIL: "DELETE_MECKLAHON_CAT_FAIL",
}

export const createMeklahonCat = ({name, description, imageGallery}) => async (dispatch) => {
  try {
    console.log(name)
    const res = await mecklahonCatServices.createMeklahonCat({name, description, imageGallery});
    if(res){
      dispatch({ type: MECKLAHON_CAT_ACTIONS.CREATE_MECKLAHON_CAT_SUCCESS, payload: res });
    }else{console.log("yes")}
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_CAT_ACTIONS.CREATE_MECKLAHON_CAT_FAIL, payload: error?.response?.data?.message || "create meklahon cat failed" });
  }
}

export const updateMeklahonCat = (id, {name, description, imageGallery}) => async (dispatch) => {
  try {
    const res = await mecklahonCatServices.updateMeklahonCat(id, {name, description, imageGallery});
    if(res){
      dispatch({ type: MECKLAHON_CAT_ACTIONS.UPDATE_MECKLAHON_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_CAT_ACTIONS.UPDATE_MECKLAHON_CAT_FAIL, payload: error?.response?.data?.message || "update meklahon cat failed" });
  }
}

export const getMeklahonCatById = (id) => async (dispatch) => {
  try {
    const res = await mecklahonCatServices.getMeklahonCatById(id);
    if(res){
      dispatch({ type: MECKLAHON_CAT_ACTIONS.GET_MECKLAHON_CAT_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_CAT_ACTIONS.GET_MECKLAHON_CAT_BY_ID_FAIL, payload: error?.response?.data?.message || "get meklahon cat by id failed" });
  }
}   

export const getAllMeklahonCat = () => async (dispatch) => {
  try {
    const res = await mecklahonCatServices.getAllMeklahonCat();
    if(res){
      dispatch({ type: MECKLAHON_CAT_ACTIONS.GET_ALL_MECKLAHON_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_CAT_ACTIONS.GET_ALL_MECKLAHON_CAT_FAIL, payload: error?.response?.data?.message || "get all meklahon cat failed" });
  }
}

export const deleteMeklahonCat = (id) => async (dispatch) => {
  try {
    const res = await mecklahonCatServices.deleteMeklahonCat(id);
    if(res){
      dispatch({ type: MECKLAHON_CAT_ACTIONS.DELETE_MECKLAHON_CAT_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_CAT_ACTIONS.DELETE_MECKLAHON_CAT_FAIL, payload: error?.response?.data?.message || "delete meklahon cat failed" });
  }
}
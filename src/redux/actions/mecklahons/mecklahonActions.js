import mecklahonServices from "../../services/mecklahons/mecklahonServices";

export const MECKLAHON_ACTIONS = {
  CREATE_MECKLAHON_SUCCESS: "CREATE_MECKLAHON_SUCCESS",
  CREATE_MECKLAHON_FAIL: "CREATE_MECKLAHON_FAIL",
  UPDATE_MECKLAHON_SUCCESS: "UPDATE_MECKLAHON_SUCCESS",
  UPDATE_MECKLAHON_FAIL: "UPDATE_MECKLAHON_FAIL",
  GET_MECKLAHON_BY_ID_SUCCESS: "GET_MECKLAHON_BY_ID_SUCCESS",
  GET_MECKLAHON_BY_ID_FAIL: "GET_MECKLAHON_BY_ID_FAIL",
  GET_ALL_MECKLAHON_SUCCESS: "GET_ALL_MECKLAHON_SUCCESS",
  GET_ALL_MECKLAHON_FAIL: "GET_ALL_MECKLAHON_FAIL",
  DELETE_MECKLAHON_SUCCESS: "DELETE_MECKLAHON_SUCCESS",
  DELETE_MECKLAHON_FAIL: "DELETE_MECKLAHON_FAIL",
  GET_MECKLAHON_BY_CAT_ID_SUCCESS: "GET_MECKLAHON_BY_CAT_ID_SUCCESS",
  GET_MECKLAHON_BY_CAT_ID_FAIL: "GET_MECKLAHON_BY_CAT_ID_FAIL",
}

export const createMeklahon = ({name, description, imageGallery, mecklahonCatId}) => async (dispatch) => {
  try {
    console.log(name, description, imageGallery, mecklahonCatId)
    const res = await mecklahonServices.createMeklahon({name, description, imageGallery, mecklahonCatId});
    if(res){
    dispatch({ type: MECKLAHON_ACTIONS.CREATE_MECKLAHON_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.CREATE_MECKLAHON_FAIL, payload: error?.response?.data?.message || "create meklahon failed" });
  }
}

export const updateMeklahon = (id, {name, description, imageGallery, mecklahonCatId}) => async (dispatch) => {
  try {
    const res = await mecklahonServices.updateMeklahon(id, {name, description, imageGallery, mecklahonCatId});
    if(res){
      dispatch({ type: MECKLAHON_ACTIONS.UPDATE_MECKLAHON_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.UPDATE_MECKLAHON_FAIL, payload: error?.response?.data?.message || "update meklahon failed" });
  }
}

export const getMeklahonById = (id) => async (dispatch) => {
  try {
    const res = await mecklahonServices.getMeklahonById(id);
    if(res){
      dispatch({ type: MECKLAHON_ACTIONS.GET_MECKLAHON_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.GET_MECKLAHON_BY_ID_FAIL, payload: error?.response?.data?.message || "get meklahon by id failed" });
  }
}

export const getAllMeklahon = () => async (dispatch) => {
  try {
    const res = await mecklahonServices.getAllMeklahon();
    if(res){
      dispatch({ type: MECKLAHON_ACTIONS.GET_ALL_MECKLAHON_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.GET_ALL_MECKLAHON_FAIL, payload: error?.response?.data?.message || "get all meklahon failed" });
  }
}

export const deleteMeklahon = (id) => async (dispatch) => {
  try {
    const res = await mecklahonServices.deleteMeklahon(id);
    if(res){
      dispatch({ type: MECKLAHON_ACTIONS.DELETE_MECKLAHON_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.DELETE_MECKLAHON_FAIL, payload: error?.response?.data?.message || "delete meklahon failed" });
  }
}

export const getMeklahonByCatId = (id) => async (dispatch) => {
  try {
    const res = await mecklahonServices.getMeklahonByCatId(id);
    if(res){
      dispatch({ type: MECKLAHON_ACTIONS.GET_MECKLAHON_BY_CAT_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: MECKLAHON_ACTIONS.GET_MECKLAHON_BY_CAT_ID_FAIL, payload: error?.response?.data?.message || "get meklahon by cat id failed" });
  }
}

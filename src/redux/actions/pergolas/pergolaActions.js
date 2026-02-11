import pergolaServices from "../../services/pergolas/pergolaServices";

export const PERGOLA_ACTIONS = {
  CREATE_PERGOLA_SUCCESS: "CREATE_PERGOLA_SUCCESS",
  CREATE_PERGOLA_FAIL: "CREATE_PERGOLA_FAIL",
  UPDATE_PERGOLA_SUCCESS: "UPDATE_PERGOLA_SUCCESS",
  UPDATE_PERGOLA_FAIL: "UPDATE_PERGOLA_FAIL",
  GET_PERGOLA_BY_ID_SUCCESS: "GET_PERGOLA_BY_ID_SUCCESS",
  GET_PERGOLA_BY_ID_FAIL: "GET_PERGOLA_BY_ID_FAIL",
  GET_ALL_PERGOLA_SUCCESS: "GET_ALL_PERGOLA_SUCCESS",
  GET_ALL_PERGOLA_FAIL: "GET_ALL_PERGOLA_FAIL",
  DELETE_PERGOLA_SUCCESS: "DELETE_PERGOLA_SUCCESS",
  DELETE_PERGOLA_FAIL: "DELETE_PERGOLA_FAIL",
  GET_PERGOLA_BY_CAT_ID_SUCCESS: "GET_PERGOLA_BY_CAT_ID_SUCCESS",
  GET_PERGOLA_BY_CAT_ID_FAIL: "GET_PERGOLA_BY_CAT_ID_FAIL",
}

export const createPergola = ({name, description, imageGallery, pergolaCatId}) => async (dispatch) => {
  try {
    console.log(name, description, imageGallery, pergolaCatId)
    const res = await pergolaServices.createPergola({name, description, imageGallery, pergolaCatId});
    if(res){
    dispatch({ type: PERGOLA_ACTIONS.CREATE_PERGOLA_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.CREATE_PERGOLA_FAIL, payload: error?.response?.data?.message || "create pergola failed" });
  }
}

export const updatePergola = (id, {name, description, imageGallery, pergolaCatId}) => async (dispatch) => {
  try {
    const res = await pergolaServices.updatePergola(id, {name, description, imageGallery, pergolaCatId});
    if(res){
      dispatch({ type: PERGOLA_ACTIONS.UPDATE_PERGOLA_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.UPDATE_PERGOLA_FAIL, payload: error?.response?.data?.message || "update pergola failed" });
  }
}

export const getPergolaById = (id) => async (dispatch) => {
  try {
    const res = await pergolaServices.getPergolaById(id);
    if(res){
      dispatch({ type: PERGOLA_ACTIONS.GET_PERGOLA_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.GET_PERGOLA_BY_ID_FAIL, payload: error?.response?.data?.message || "get pergola by id failed" });
  }
}

export const getAllPergola = () => async (dispatch) => {
  try {
    const res = await pergolaServices.getAllPergola();
    if(res){
      dispatch({ type: PERGOLA_ACTIONS.GET_ALL_PERGOLA_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.GET_ALL_PERGOLA_FAIL, payload: error?.response?.data?.message || "get all pergola failed" });
  }
}

export const deletePergola = (id) => async (dispatch) => {
  try {
    const res = await pergolaServices.deletePergola(id);
    if(res){
      dispatch({ type: PERGOLA_ACTIONS.DELETE_PERGOLA_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.DELETE_PERGOLA_FAIL, payload: error?.response?.data?.message || "delete pergola failed" });
  }
}

export const getPergolaByCatId = (id) => async (dispatch) => {
  try {
    const res = await pergolaServices.getPergolaByCatId(id);
    if(res){
      dispatch({ type: PERGOLA_ACTIONS.GET_PERGOLA_BY_CAT_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_ACTIONS.GET_PERGOLA_BY_CAT_ID_FAIL, payload: error?.response?.data?.message || "get pergola by cat id failed" });
  }
}

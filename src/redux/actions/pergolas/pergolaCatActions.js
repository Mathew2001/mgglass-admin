import pergolaCatServices from "../../services/pergolas/pergolaCatServices";

export const PERGOLA_CAT_ACTIONS = {
  CREATE_PERGOLA_CAT_SUCCESS: "CREATE_PERGOLA_CAT_SUCCESS",
  CREATE_PERGOLA_CAT_FAIL: "CREATE_PERGOLA_CAT_FAIL",
  UPDATE_PERGOLA_CAT_SUCCESS: "UPDATE_PERGOLA_CAT_SUCCESS",
  UPDATE_PERGOLA_CAT_FAIL: "UPDATE_PERGOLA_CAT_FAIL",
  GET_PERGOLA_CAT_BY_ID_SUCCESS: "GET_PERGOLA_CAT_BY_ID_SUCCESS",
  GET_PERGOLA_CAT_BY_ID_FAIL: "GET_PERGOLA_CAT_BY_ID_FAIL",
  GET_ALL_PERGOLA_CAT_SUCCESS: "GET_ALL_PERGOLA_CAT_SUCCESS",
  GET_ALL_PERGOLA_CAT_FAIL: "GET_ALL_PERGOLA_CAT_FAIL",
  DELETE_PERGOLA_CAT_SUCCESS: "DELETE_PERGOLA_CAT_SUCCESS",
  DELETE_PERGOLA_CAT_FAIL: "DELETE_PERGOLA_CAT_FAIL",
}

export const createPergolaCat = ({name, description, imageGallery}) => async (dispatch) => {
  try {
    console.log(name)
    const res = await pergolaCatServices.createPergolaCat({name, description, imageGallery});
    if(res){
      dispatch({ type: PERGOLA_CAT_ACTIONS.CREATE_PERGOLA_CAT_SUCCESS, payload: res });
    }else{console.log("yes")}
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_CAT_ACTIONS.CREATE_PERGOLA_CAT_FAIL, payload: error?.response?.data?.message || "create pergola cat failed" });
  }
}

export const updatePergolaCat = (id, {name, description, imageGallery}) => async (dispatch) => {
  try {
    const res = await pergolaCatServices.updatePergolaCat(id, {name, description, imageGallery});
    if(res){
      dispatch({ type: PERGOLA_CAT_ACTIONS.UPDATE_PERGOLA_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_CAT_ACTIONS.UPDATE_PERGOLA_CAT_FAIL, payload: error?.response?.data?.message || "update pergola cat failed" });
  }
}

export const getPergolaCatById = (id) => async (dispatch) => {
  try {
    const res = await pergolaCatServices.getPergolaCatById(id);
    if(res){
      dispatch({ type: PERGOLA_CAT_ACTIONS.GET_PERGOLA_CAT_BY_ID_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_CAT_ACTIONS.GET_PERGOLA_CAT_BY_ID_FAIL, payload: error?.response?.data?.message || "get pergola cat by id failed" });
  }
}   

export const getAllPergolaCat = () => async (dispatch) => {
  try {
    const res = await pergolaCatServices.getAllPergolaCat();
    if(res){
      dispatch({ type: PERGOLA_CAT_ACTIONS.GET_ALL_PERGOLA_CAT_SUCCESS, payload: res });
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_CAT_ACTIONS.GET_ALL_PERGOLA_CAT_FAIL, payload: error?.response?.data?.message || "get all pergola cat failed" });
  }
}

export const deletePergolaCat = (id) => async (dispatch) => {
  try {
    const res = await pergolaCatServices.deletePergolaCat(id);
    if(res){
      dispatch({ type: PERGOLA_CAT_ACTIONS.DELETE_PERGOLA_CAT_SUCCESS, payload: res });
      window.location.reload();
    }
  } catch (error) {
    console.log(error);
    dispatch({ type: PERGOLA_CAT_ACTIONS.DELETE_PERGOLA_CAT_FAIL, payload: error?.response?.data?.message || "delete pergola cat failed" });
  }
}
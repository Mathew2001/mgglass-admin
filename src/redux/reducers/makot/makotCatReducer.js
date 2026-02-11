import { MAKOT_CAT_ACTIONS } from "../../actions/makot/makotCatActions";

const initialState = {
  makotCats: [],
  makotCat: null,
  loading: false,
  error: null,
}

const makotCatReducer = (state = initialState, action) => {
  switch (action.type) {
    case MAKOT_CAT_ACTIONS.CREATE_MAKOT_CAT_SUCCESS:
      return {
        ...state,
        makotCats: [...state.makotCats, action.payload],
        loading: false,
        error: null,
      }
    case MAKOT_CAT_ACTIONS.CREATE_MAKOT_CAT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_CAT_ACTIONS.UPDATE_MAKOT_CAT_SUCCESS:
      return {
        ...state,
        makotCats: state.makotCats.map(makotCat => makotCat._id === action.payload? action.payload : makotCat),
        loading: false,
        error: null,
      }
    case MAKOT_CAT_ACTIONS.UPDATE_MAKOT_CAT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_CAT_ACTIONS.GET_MAKOT_CAT_BY_ID_SUCCESS:
      return {
        ...state,
        makotCat: action.payload,
        loading: false,
        error: null,
      }
     case MAKOT_CAT_ACTIONS.GET_MAKOT_CAT_BY_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_CAT_ACTIONS.GET_ALL_MAKOT_CAT_SUCCESS:
      return {
        ...state,
        makotCats: action.payload,
        loading: false,
        error: null,
      }
    case MAKOT_CAT_ACTIONS.GET_ALL_MAKOT_CAT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_CAT_ACTIONS.DELETE_MAKOT_CAT_SUCCESS:
      return {
        ...state,
        makotCats: state.makotCats.filter(makotCat => makotCat._id !== action.payload),
        loading: false,
        error: null,
      }
    case MAKOT_CAT_ACTIONS.DELETE_MAKOT_CAT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    default:
      return state;
  }
}

export default makotCatReducer;
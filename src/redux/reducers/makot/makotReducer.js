import { MAKOT_ACTIONS } from "../../actions/makot/makotActions";

const initialState = {
  makots: [],
  makot: null,
  makotsByCatId: [],
  loading: false,
  error: null,
}

const makotReducer = (state = initialState, action) => {
  switch (action.type) {
    case MAKOT_ACTIONS.CREATE_MAKOT_SUCCESS:
      return {
        ...state,
        makots: [...state.makots, action.payload],
        loading: false,
        error: null,
      }
    case MAKOT_ACTIONS.CREATE_MAKOT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.UPDATE_MAKOT_SUCCESS:
      return {
        ...state,
        makots: state.makots.map(makot => makot._id === action.payload? action.payload : makot),
        loading: false,
        error: null,
      }
    case MAKOT_ACTIONS.UPDATE_MAKOT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.GET_MAKOT_BY_ID_SUCCESS:
      return {
        ...state,
        makot: action.payload,
        loading: false,
        error: null,
      }
    case MAKOT_ACTIONS.GET_MAKOT_BY_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.GET_ALL_MAKOT_SUCCESS:
      return {
        ...state,
        makots: action.payload,
        loading: false,
        error: null,
      }
    case MAKOT_ACTIONS.GET_ALL_MAKOT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.DELETE_MAKOT_SUCCESS:
      return {
        ...state,
        makots: state.makots.filter(makot => makot._id !== action.payload),
        loading: false,
        error: null,
      }
    case MAKOT_ACTIONS.DELETE_MAKOT_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.GET_MAKOT_BY_CAT_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MAKOT_ACTIONS.GET_MAKOT_BY_CAT_ID_SUCCESS:
      return {
        ...state,
        makotsByCatId: action.payload,
        loading: false,
        error: null,
      }
    default:
      return state;
  }
}

export default makotReducer;

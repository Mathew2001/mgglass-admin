import { PERGOLA_ACTIONS } from "../../actions/pergolas/pergolaActions";

const initialState = {
  pergolas: [],
  pergola: null,
  pergolasByCatId: [],
  loading: false,
  error: null,
}

const pergolaReducer = (state = initialState, action) => {
  switch (action.type) {
    case PERGOLA_ACTIONS.CREATE_PERGOLA_SUCCESS:
      return {
        ...state,
        pergolas: [...state.pergolas, action.payload],
        loading: false,
        error: null,
      }
    case PERGOLA_ACTIONS.CREATE_PERGOLA_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.UPDATE_PERGOLA_SUCCESS:
      return {
        ...state,
        pergolas: state.pergolas.map(pergola => pergola._id === action.payload? action.payload : pergola),
        loading: false,
        error: null,
      }
    case PERGOLA_ACTIONS.UPDATE_PERGOLA_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.GET_PERGOLA_BY_ID_SUCCESS:
      return {
        ...state,
        pergola: action.payload,
        loading: false,
        error: null,
      }
    case PERGOLA_ACTIONS.GET_PERGOLA_BY_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.GET_ALL_PERGOLA_SUCCESS:
      return {
        ...state,
        pergolas: action.payload,
        loading: false,
        error: null,
      }
    case PERGOLA_ACTIONS.GET_ALL_PERGOLA_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.DELETE_PERGOLA_SUCCESS:
      return {
        ...state,
        pergolas: state.pergolas.filter(pergola => pergola._id !== action.payload),
        loading: false,
        error: null,
      }
    case PERGOLA_ACTIONS.DELETE_PERGOLA_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.GET_PERGOLA_BY_CAT_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case PERGOLA_ACTIONS.GET_PERGOLA_BY_CAT_ID_SUCCESS:
      return {
        ...state,
        pergolasByCatId: action.payload,
        loading: false,
        error: null,
      }
    default:
      return state;
  }
}

export default pergolaReducer;

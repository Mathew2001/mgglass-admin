import { MECKLAHON_ACTIONS } from "../../actions/mecklahons/mecklahonActions";

const initialState = {
  mecklahons: [],
  mecklahon: null,
  mecklahonsByCatId: [],
  loading: false,
  error: null,
}

const mecklahonReducer = (state = initialState, action) => {
  switch (action.type) {
    case MECKLAHON_ACTIONS.CREATE_MECKLAHON_SUCCESS:
      return {
        ...state,
        mecklahons: [...state.mecklahons, action.payload],
        loading: false,
        error: null,
      }
    case MECKLAHON_ACTIONS.CREATE_MECKLAHON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.UPDATE_MECKLAHON_SUCCESS:
      return {
        ...state,
        mecklahons: state.mecklahons.map(mecklahon => mecklahon._id === action.payload? action.payload : mecklahon),
        loading: false,
        error: null,
      }
    case MECKLAHON_ACTIONS.UPDATE_MECKLAHON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.GET_MECKLAHON_BY_ID_SUCCESS:
      return {
        ...state,
        mecklahon: action.payload,
        loading: false,
        error: null,
      }
    case MECKLAHON_ACTIONS.GET_MECKLAHON_BY_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.GET_ALL_MECKLAHON_SUCCESS:
      return {
        ...state,
        mecklahons: action.payload,
        loading: false,
        error: null,
      }
    case MECKLAHON_ACTIONS.GET_ALL_MECKLAHON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.DELETE_MECKLAHON_SUCCESS:
      return {
        ...state,
        mecklahons: state.mecklahons.filter(mecklahon => mecklahon._id !== action.payload),
        loading: false,
        error: null,
      }
    case MECKLAHON_ACTIONS.DELETE_MECKLAHON_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.GET_MECKLAHON_BY_CAT_ID_FAIL:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }
    case MECKLAHON_ACTIONS.GET_MECKLAHON_BY_CAT_ID_SUCCESS:
      return {
        ...state,
        mecklahonsByCatId: action.payload,
        loading: false,
        error: null,
      }
    default:
      return state;
  }
}

export default mecklahonReducer;

import { 
  GET_ALL_PAGES_SUCCESS,
  GET_ALL_PAGES_FAIL,
  GET_PAGE_BY_SLUG_SUCCESS,
  GET_PAGE_BY_SLUG_FAIL,
  GET_PAGE_BY_ID_SUCCESS,
  GET_PAGE_BY_ID_FAIL,
  CREATE_PAGE_SUCCESS,
  CREATE_PAGE_FAIL,
  UPDATE_PAGE_SUCCESS,
  UPDATE_PAGE_FAIL,
  DELETE_PAGE_SUCCESS,
  DELETE_PAGE_FAIL,
  LOADING_PAGE,
} from "../actions/PageActions";

const initialState = {
  pages: [],
  pageBySlug: null,
  pageById: null,
  loading: false,
  error: null,
};

const pageReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOADING_PAGE:
      return { ...state, loading: true, error: null };
    case GET_ALL_PAGES_SUCCESS:
      return { ...state, pages: action.payload,pageById: null,pageBySlug: null, loading: false, error: null };
    case GET_ALL_PAGES_FAIL:
      return { ...state, error: action.payload, loading: false };
    case GET_PAGE_BY_SLUG_SUCCESS:
      return { ...state, pageBySlug: action.payload,pageById: null, loading: false, error: null };
    case GET_PAGE_BY_SLUG_FAIL:
      return { ...state, error: action.payload, loading: false };
    case GET_PAGE_BY_ID_SUCCESS:
      return { ...state, pageById: action.payload, loading: false, error: null };
    case GET_PAGE_BY_ID_FAIL:
      return { ...state, error: action.payload, loading: false };
    case CREATE_PAGE_SUCCESS:
      return { ...state, pages: [...state.pages, action.payload], loading: false, error: null };
    case CREATE_PAGE_FAIL:
      return { ...state, error: action.payload, loading: false };
    case UPDATE_PAGE_SUCCESS:
      return { ...state, pages: state.pages.map((page) => page._id === action.payload._id ? action.payload : page), loading: false, error: null };
    case UPDATE_PAGE_FAIL:
      return { ...state, error: action.payload, loading: false };
    case DELETE_PAGE_SUCCESS:
      return { ...state, pages: state.pages.filter((page) => page._id !== action.payload), loading: false, error: null };
    case DELETE_PAGE_FAIL:
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

export default pageReducer;
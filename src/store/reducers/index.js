// Define the initial state
export const initialState = {
  leftPanel: false,
  rightPanel: false,
  user: null,
  userLoading: false,
  userError: null,
  selectedCoin: 'gold',
  // Add other initial state properties as needed
};

// Define a reducer function
export function reducer(state, action) {
  switch (action.type) {
    case 'SET_LEFT_PANEL':
      return { ...state, leftPanel: action.payload };
    case 'SET_RIGHT_PANEL':
      return { ...state, rightPanel: action.payload };
    // Add other actions as needed
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_USER_LOADING':
      return { ...state, userLoading: action.payload };
    case 'SET_USER_ERROR':
      return { ...state, userError: action.payload };
    case 'SET_SELECTED_COIN':
      return { ...state, selectedCoin: action.payload };
    default:
      return state;
  }
}

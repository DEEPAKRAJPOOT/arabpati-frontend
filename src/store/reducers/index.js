// Define the initial state
export const initialState = {
  leftPanel: false,
  rightPanel: false,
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
    default:
      return state;
  }
}

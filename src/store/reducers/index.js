// Define the initial state
export const initialState = {
  user: null,
  // Add other initial state properties as needed
};

// Define a reducer function
export function reducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    // Add other actions as needed
    default:
      return state;
  }
}

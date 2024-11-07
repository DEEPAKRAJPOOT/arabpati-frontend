'use client';
import { createContext, useReducer, useContext } from 'react';
import { initialState, reducer } from './reducers';

// Create context
const StateContext = createContext();

// Create the provider component
export function StateProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StateContext.Provider value={{ state, dispatch }}>
      {children}
    </StateContext.Provider>
  );
}

// Custom hook for consuming the context
export const useStateContext = () => useContext(StateContext);

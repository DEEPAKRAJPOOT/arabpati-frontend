'use client';

import { useStateContext } from '@/store';

function HomePage() {
  const { state, dispatch } = useStateContext();
  // reducer example
  return (
    <div>
      {state.user ? (
        <p>Welcome, {state.user.name}</p>
      ) : (
        <p>No user logged in</p>
      )}
      <button
        onClick={() =>
          dispatch({ type: 'SET_USER', payload: { name: 'Jane Doe' } })
        }
      >
        Log in
      </button>
    </div>
  );
}

export default HomePage;

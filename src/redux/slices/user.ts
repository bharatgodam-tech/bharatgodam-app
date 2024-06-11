import { createSlice } from '@reduxjs/toolkit';
export type AuthState = {
   loggedIn: boolean;
   user: {};
   token: string | null;
   role: string;
};

const initialState: AuthState = {
   loggedIn: false,
   user: {},
   token: null,
   role: '',
};

const user = createSlice({
   name: 'user',
   initialState,
   reducers: {
      updateLoggedIn: (state, { payload }) => {
         state.loggedIn = payload;
      },
      setToken: (state, { payload }) => {
         state.token = payload;
      },
      setRole: (state, { payload }) => {
         state.role = payload;
      },
   },
});

export const { updateLoggedIn, setToken, setRole } = user.actions;
export default user.reducer;
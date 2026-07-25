import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import axios from "axios";
import { REHYDRATE } from "redux-persist";

export const saveProfile = createAsyncThunk("saveProfile", async (data) => {

  });


  export const resetProfile = createAsyncThunk("resetProfile", async (data) => {

  });


  const initialState = {
    user: {},
    isLoggedIn: false,
  }
  
  export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        signIn: (state, action) => {
          state.user ={...state.user, ...action.payload}
          console.log("Sign In " ,   state.user)
          state.isLoggedIn = true
          //return  state.user
        },
        signOut: (state) => {
          state.user = {}
          state.isLoggedIn = false
        }
      },
      extraReducers: (builder) => {
        builder.addCase(REHYDRATE, (state) => {
          if (!state.user) {
            state.isLoggedIn = false
          }
        })
   }


  
})


  
  // Action creators are generated for each case reducer function
 // export const { saveProfile, resetProfile } = authSlice.actions;
 export const {signIn, signOut}= authSlice.actions;
  export default authSlice.reducer;
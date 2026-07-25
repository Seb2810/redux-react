import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk, isRejectedWithValue } from "@reduxjs/toolkit";
import axios from "axios";

const POST_URL = "https://648c3b3f8620b8bae7ec8260.mockapi.io/crud";

//fetch by name
//https://648c3b3f8620b8bae7ec8260.mockapi.io/crud?name=tahira

export const showUser = createAsyncThunk("showUser", async (data) => {
    try {
      const response = await axios.get(POST_URL, data);
      console.log(response.data);
      return response.data;
    } catch (error) {
      return isRejectedWithValue(error.response);
    }
  });

  export const showUserId = createAsyncThunk("userDetail/showUserId", async (data ) => {

    console.log('********Name is in date => search by name : ' , data , '******************')
    //console.log('url : ' ,   https://648c3b3f8620b8bae7ec8260.mockapi.io/crud?name=${name})
    try {
      const response = await axios.get(
        `https://648c3b3f8620b8bae7ec8260.mockapi.io/crud?name=${data}`,
        data
      );
      console.log(response.data);
      return response.data;
    } catch (error) {
      return isRejectedWithValue(error.response);
    }
  });

  export const createUser = createAsyncThunk("createUser", async (data) => {
    try {
      const response = await axios.post(POST_URL, data);
      console.log(response.data);
      return response.data;
    } catch (error) {
      return isRejectedWithValue(error.response);
    }
  });

  export const deleteUser = createAsyncThunk("deleteUser", async (id) => {
    try {
      const response = await axios.delete(
        `https://648c3b3f8620b8bae7ec8260.mockapi.io/crud/${id}`
      );
      return response.data;
    } catch (error) {
      return isRejectedWithValue(error.response);
    }
  });

  // update User
export const updateUser = createAsyncThunk("updateUser", async (data) => {
  try {
    const response = await axios.put(`https://648c3b3f8620b8bae7ec8260.mockapi.io/crud/${data.id}`, data)
    
  
    console.log(response.data);
    return response.data;
  } catch (error) {
    return isRejectedWithValue(error.response);
  }
});


export const showUserById = createAsyncThunk("userDetail/showUserById", async (data ) => {

  console.log('********search by id : ' , data , '******************')
  //console.log('url : ' ,   https://648c3b3f8620b8bae7ec8260.mockapi.io/crud?name=${name})
  try {
    const response = await axios.get(
      `https://648c3b3f8620b8bae7ec8260.mockapi.io/crud?id=${data}`,
      data
    );
    console.log(response.data);
    return response.data;
  } catch (error) {
    return isRejectedWithValue(error.response);
  }
});
  

//create Slice
export const userDetail = createSlice({
  name: "userDetail",
  initialState: {
    users: [],
    loading: false,
    error: null,
    searchData: [],
    nameuser:[],
    named:''
  },
  reducers: {
    searchUser: (state, action) => {
        state.searchData = action.payload;
      },
  },
  extraReducers:  (builder) => {
    builder
    .addCase(showUser.pending , (state, action) => {
        state.loading = true;
      })
      .addCase(showUser.fulfilled , (state, action) => {
        state.loading = false;
        state.users = action.payload;
        console.log(state.users);
      })
      .addCase(showUser.rejected , (state, action) => {
        state.loading = true;
        state.users = action.payload;
      })
      .addCase(showUserId.pending , (state, action) => {
        state.loading = true;
      })
      .addCase(showUserId.fulfilled , (state, action) => {
        state.loading = false;
        state.nameuser = action.payload;
        console.log(state.nameuser);
      })
      .addCase(showUserId.rejected , (state, action) => {
        state.loading = true;
        state.nameuser = action.payload;
      })
      .addCase(createUser.pending  , (state, action) => {
        state.loading = true;
      })
      .addCase(createUser.fulfilled ,(state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(createUser.rejected , (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(deleteUser.pending ,(state, action) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled , (state, action) => {
        state.loading = false;
  
        const { id } = action.payload;
  
        if (id) {
          state.users = state.users.filter((element) => element.id !== id);
        }
  
        console.log("delete action", action.payload);
      })
      .addCase(deleteUser.rejected , (state, action) => {
        state.loading = true;
        state.users = action.payload;
      })
      .addCase(updateUser.pending , (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled , (state, action) => {
        state.loading = false;
       // state.users = action.payload
        state.users = state.users.map((element) =>
         element.id === action.payload.id ? action.payload : element
       );
      })
      .addCase(updateUser.rejected , (state, action) => {
        state.loading = false;
        state.error = action.payload.message;
      })
      .addCase(showUserById.pending , (state, action) => {
        state.loading = true;
      })
      .addCase(showUserById.fulfilled , (state, action) => {
        state.loading = false;
        state.nameuser = action.payload;
        console.log(state.nameuser);
      })
      .addCase(showUserById.rejected , (state, action) => {
        state.loading = true;
        state.nameuser = action.payload;
      })
  }


})

export default userDetail.reducer;
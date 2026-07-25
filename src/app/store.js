import { configureStore } from "@reduxjs/toolkit";
import userDetail from "./../features/UserSlice";
import authSlice from  "./../features/ConnectionSlice";
//persistence
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist";
import { combineReducers } from 'redux';

const persistConfig = {
  key: "auth", // Key for the persisted state in storage
  storage, // Storage engine (e.g., localStorage)
  whitelist: ["auth"], // Array of reducers to persist (only 'auth' in this case)
  blacklist:["app"]
};

// combine all reducers
const reducers = combineReducers({
  app: userDetail,
  auth: authSlice
})

export const persistedReducer = persistReducer(persistConfig, reducers);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
})

})
//middleware: (getDefaultMiddleware) => getDefaultMiddleware({serializableCheck:false}).concat(sagaMiddleware),
//export const persistor = persistStore(store);


export default store
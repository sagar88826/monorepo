import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./slices/authSlice";
import { postsSlice } from "./slices/postsSlice";
import { themeSlice } from "./slices/themeSlice";
import { uiSlice } from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    posts: postsSlice.reducer,
    theme: themeSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

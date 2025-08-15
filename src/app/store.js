import {configureStore} from "@reduxjs/toolkit";
import user from "../features/user/userSlice.js";
import stats from "../features/friends/statsSlice.js";

export const store = configureStore({
    reducer: {
        user, stats
    }
})
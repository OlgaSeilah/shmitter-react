import {createSlice} from "@reduxjs/toolkit";

const statsSlice = createSlice({
    name: "stats",
    initialState: {
        followers: 25,
        following: 5,
    },
    reducers: {
        increaseFriendsNumber: (state, action) => {
            state[action.payload.friendsType] += action.payload.delta;
        },
        decreaseFriendsNumber: (state, action) => {
            const field = action.payload.friendsType;
            state[field] - action.payload.delta === 0 ? state[field] = 0 : state[field] -= action.payload.delta;
        },
    }
})

export const {increaseFriendsNumber, decreaseFriendsNumber} = statsSlice.actions;
export default statsSlice.reducer;
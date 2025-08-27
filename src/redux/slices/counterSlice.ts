import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    followers: 0,
    subscribers: 0,
};

const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        incrementFollowers: (state) => {
            state.followers += 1;
        },
        decrementFollowers: (state) => {
            if (state.followers > 0) {
                state.followers -= 1;
            }
        },
        incrementSubscribers: (state) => {
            state.subscribers += 1;
        },
        decrementSubscribers: (state) => {
            if (state.subscribers > 0) {
                state.subscribers -= 1;
            }
        },
    },
});

export const counterActions = counterSlice.actions;
export const counterReducer = counterSlice.reducer;

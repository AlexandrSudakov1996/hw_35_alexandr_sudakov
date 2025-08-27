import { createSlice } from "@reduxjs/toolkit";

export type UserStat = {
    name: string
    avatar: string
}

const initialState: UserStat = {
    name: "User",
    avatar: "https://png.pngtree.com/png-clipart/20211121/original/pngtree-funny-avatar-vector-icons-png-png-image_6948004.png",
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        changeName: (state, action) => {
            state.name = action.payload || state.name
        },
        changeAvatar: (state, action) => {
            state.avatar = action.payload || state.avatar
        },
    },
})

export const userActions = userSlice.actions
export const userReducer = userSlice.reducer
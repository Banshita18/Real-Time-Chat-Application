import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  authUser: JSON.parse(localStorage.getItem("authUser")) || null,
  botId: "695fbe67fa7b7ecf535f170c",
  other_users: "",
  selectedUser: "",
  onlineUsers: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setAuthUser: (state, action) => {
            state.authUser =action.payload;
        },
        setOtherUsers: (state, action) => {
            state.other_users = action.payload;
        },
        setSelectedUser: (state, action) => {
            state.selectedUser = action.payload
        },
        setOnlineUsers: (state, action) => {
            state.onlineUsers = action.payload;
        }
    }
})
export const { setAuthUser, setOtherUsers, setSelectedUser, setOnlineUsers} = userSlice.actions
export default userSlice

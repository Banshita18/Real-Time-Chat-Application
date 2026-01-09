import React from 'react'
import Messages from './Messages.jsx'
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from '../redux/userSlice.jsx';

function OtherUser({ user }) {
  const dispatch = useDispatch();
  const selectedUser = useSelector(state => state.user.selectedUser);
  const selectedUserHandler = async (e) => {
    try {
      e.preventDefault();
      dispatch(setSelectedUser(user))
      if (!selectedUser?._id) return;
      console.log(user)
    } catch (error) {
      console.log("error in otherUser handler ", error)
    }
  }

  const onlineUsers = useSelector((state) => state.user.onlineUsers);
  const isOnline = onlineUsers.includes(user._id);
  console.log(`isOnline, ${isOnline}, ${onlineUsers}`);

  return (
    <div className="w-full space-y-2 py-1 " onClick={selectedUserHandler}>
      <div
        className={`flex items-center gap-3 p-3 cursor-pointer shadow-sm border border-gray-200 rounded-xl transition-all duration-300
  ${
    selectedUser?._id === user?._id
      ? "bg-linear-to-br from-indigo-400 via-purple-300 to-pink-400 text-white backdrop-blur-md shadow-md"
      : "bg-white/60 backdrop-blur-sm hover:bg-linear-to-br hover:from-indigo-300 hover:via-purple-300 hover:to-pink-300 hover:text-white"
  }`}
      >
        <img
          src={user.profilePhoto}
          alt="User avatar"
          className="w-10 h-10 rounded-full object-cover border border-gray-200"
        />

        <div className="flex-1">
          <p className="font-medium text-gray-800">{user.fullname}</p>
          <p  className={`text-xs font-medium
            ${
              isOnline
                ? "text-green-600"
                : "text-gray-500"
            }`}>{isOnline? "Online" : "Offline"}</p>
        </div>
      </div>
    </div>
  );
}

export default OtherUser

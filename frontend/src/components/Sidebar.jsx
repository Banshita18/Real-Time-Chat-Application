
import React, { useState } from "react";
import { RiSearchLine } from "react-icons/ri";
import OtherUsers from "./OtherUsers";
import Logout from "./Logout";
import Profile from "./Profile";
import { useDispatch, useSelector } from "react-redux";
import { setOtherUsers } from "../redux/userSlice";
import toast from "react-hot-toast";
import Chatbot from "./Chatbot";

function Sidebar() {
  const otherUser = useSelector((state) => state.user.other_users);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();

  const searchHandler = (e) => {
    e.preventDefault();
    const conversationUser = otherUser?.find((user) =>
      user.fullname.toLowerCase().includes(search.toLowerCase())
    ); 

    if (conversationUser) {
      dispatch(setOtherUsers([conversationUser]));
    } else {
      toast.error("User not found");
    }
  };

  return (
    <div
      className="
      h-screen
      flex flex-col
      bg-linear-to-br from-indigo-400 via-purple-400 to-pink-400
      p-3 sm:p-4
    "
    >
      {/* 🔍 Search Bar */}
      <form onSubmit={searchHandler}>
        <div className="flex items-center gap-2 bg-white rounded-xl shadow px-3 py-2">
          <RiSearchLine className="text-blue-600 text-lg" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            placeholder="Search users..."
            className="flex-1 outline-none text-sm"
          />
          <button
            type="submit"
            className="hidden sm:block bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm"
          >
            Search
          </button>
        </div>
      </form>

      {/* Divider */}
      <div className="my-3 text-center">
        <span className="text-sm font-semibold text-gray-800">USERS</span>
      </div>

      {/* 👥 Users List (Scrollable) */}
      <div className="flex-1 overflow-y-auto pr-1">
        <OtherUsers />
      </div>

      {/* ⬇ Bottom Actions */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <Logout />
        <Profile />
        <Chatbot/>
      </div>
    </div>
  );
}

export default Sidebar;

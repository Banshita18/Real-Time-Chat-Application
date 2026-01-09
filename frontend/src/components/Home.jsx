import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import MessageContainer from "./MessageContainer";

function Home() {
  const authUser = useSelector((state) => state.user.authUser);
  const selectedUser = useSelector((state) => state.user.selectedUser);
  const navigate = useNavigate();


  if (!authUser) {
    return (
      <div className="h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500">
        <div className="bg-white/90 backdrop-blur-lg p-6 sm:p-10 rounded-2xl shadow-2xl text-center max-w-md w-full">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
            Welcome to ChatApp 
          </h1>

          <p className="text-gray-600 mb-6 text-sm sm:text-base">
            Connect instantly with friends and start meaningful conversations.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="w-full py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>

          <p className="text-sm text-gray-500 mt-4">
            Don’t have an account?
            <span
              onClick={() => navigate("/signup")}
              className="text-indigo-600 cursor-pointer font-medium ml-1 hover:underline"
            >
              Sign up
            </span>
          </p>
        </div>
      </div>
    );
  }


  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div
        className={`
          w-full sm:w-80 md:w-96
          ${selectedUser ? "hidden sm:block" : "block"}
        `}
      >
        <Sidebar />
      </div>
      

      {/* Message Container */}
      <div
        className={`
          flex-1
          ${selectedUser ? "block" : "hidden sm:block"}
        `}
      >
        <MessageContainer />
      </div>
    </div>
  );
}

export default Home;


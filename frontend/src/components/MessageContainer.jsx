// import React from 'react'
// import Messages from './Messages';
// import SendInput from './SendInput';
// import { useSelector } from 'react-redux';


// function MessageContainer() {
//   const user = useSelector(state => state.user.selectedUser);
//   const authUser = useSelector(state => state.user.authUser)


//   console.log(authUser , "auth")
//    if (!user) {
//      return (
//        <div className="flex flex-col items-center justify-center h-full bg-linear-to-br from-indigo-300 via-purple-300 to-pink-300 text-center px-4">
//          <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold mb-4">
//            {authUser?.username?.[0]?.toUpperCase() || "U"}
//          </div>

//          <p className="text-2xl font-semibold text-gray-800">
//            Hi, {authUser?.fullname} 
//          </p>

//          <p className="mt-2 text-sm text-gray-600 max-w-sm">
//            Choose a conversation from the left to start chatting
//          </p>
//        </div>
//      );
//    }

//   return (
 
//       <div>
//         <div className="flex items-center gap-3 p-3 rounded-xl bg-white  cursor-pointer transition-all shadow-sm border border-gray-200">
//           <img
//             src={
//               user.profilePhoto ||
//               "https://static.vecteezy.com/system/resources/thumbnails/057/068/323/small/single-fresh-red-strawberry-on-table-green-background-food-fruit-sweet-macro-juicy-plant-image-photo.jpg"
//             }
//             alt="User avatar"
//             className="w-10 h-10 rounded-full object-cover border border-gray-200"
//           />

//           <div className="flex-1">
//             <p className="font-medium text-gray-800">{user.fullname}</p>
//             <p className="text-xs text-gray-500">{user.username}</p>
//           </div>
//         </div>
//         <Messages />
//         <SendInput />
//       </div>

//   );
// }

// export default MessageContainer

import React from "react";
import Messages from "./Messages";
import SendInput from "./SendInput";
import { useSelector } from "react-redux";

function MessageContainer() {
  const user = useSelector((state) => state.user.selectedUser);
  const authUser = useSelector((state) => state.user.authUser);

  // 👉 No chat selected
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-linear-to-br from-indigo-300 via-purple-300 to-pink-300 text-center px-4">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold mb-4">
          {authUser?.username?.[0]?.toUpperCase() || "U"}
        </div>

        <p className="text-xl sm:text-2xl font-semibold text-gray-800">
          Hi, {authUser?.fullname} 👋
        </p>

        <p className="mt-2 text-sm text-gray-600 max-w-sm">
          Choose a conversation from the left to start chatting
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* 🧑 Chat Header */}
      <div
        className="
  flex items-center gap-3 p-3
  bg-white/70
  backdrop-blur-md
  shadow-[0_6px_12px_rgba(0,0,0,0.08)]
  hover:shadow-[0_10px_18px_rgba(0,0,0,0.12)]
  transition-all duration-300
  cursor-pointer
  border-b border-white/40
"
      >
        <img
          src={user.profilePhoto}
          alt="User avatar"
          className="w-10 h-10 rounded-full object-cover border border-gray-200"
        />
        <div className="flex-1">
          <p className="font-medium text-gray-800">{user.fullname}</p>
          <p className="text-xs text-gray-500">@{user.username}</p>
        </div>
      </div>

      <Messages />

      <SendInput />
    </div>
  );
}

export default MessageContainer;

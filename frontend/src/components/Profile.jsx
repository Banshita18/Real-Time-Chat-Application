import React from "react";
import { useSelector } from "react-redux";

function Profile() {
  const user = useSelector((state) => state.user.authUser);

  if (!user) return null;

  return (
    <div className="w-full max-w-sm mx-auto flex items-center gap-2 bg-white rounded-lg shadow-sm px-3 py-2 overflow-hidden">
      {/* Profile Image */}
      <img
        src={
          user?.profilePhoto ||
          "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff"
        }
        alt="Profile"
        className="w-9 h-9 shrink-0 rounded-full object-cover border border-blue-200"
      />

      {/* Name */}
      <h2 className="text-sm font-medium text-gray-800 truncate min-w-0">
        {user?.fullname || "User"}
      </h2>
    </div>
  );
}

export default Profile;

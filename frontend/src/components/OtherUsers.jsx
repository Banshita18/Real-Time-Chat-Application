import React from 'react'
import useGetOtherUsers from '../hooks/useGetOtherUsers';
import { useSelector } from 'react-redux';
import OtherUser from "./OtherUser";

function OtherUsers() {
  useGetOtherUsers();

  const otherUsers = useSelector((state) => state.user.other_users);
  console.log("other users", otherUsers)
  if (!otherUsers) return;

  return (
    <>
      <div className="h-[550px] overflow-y-auto">
        {otherUsers?.map((user) => {
         return <OtherUser key={user._id} user={user } />;
        })}

        
      </div>
    </>
  );
}

export default OtherUsers

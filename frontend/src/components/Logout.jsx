import { RiLogoutBoxLine } from "react-icons/ri";
import axios from "axios"
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { setAuthUser, setOtherUsers, setSelectedUser } from "../redux/userSlice";
import { setMessages } from "../redux/messageSlice";
import { useDispatch } from "react-redux";

function LogoutButton() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const logoutHandler = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/v1/user/logout");
      navigate("/")
      if (res.data.success) {
        toast.success("Logout successfully ")
      }
       dispatch(setAuthUser(null));
       dispatch(setMessages(null));
       dispatch(setOtherUsers(null));
      dispatch(setSelectedUser(null));
      localStorage.removeItem("authUser");
      console.log(res)
    } catch (error) {
      console.log("error in loogout Handler", error)
    }
  }
  return (
    <div className="pt-3">
      <button onClick={logoutHandler}
        className="flex items-center gap-2 px-4 py-2 rounded-lg 
                 bg-red-50 text-red-600 
                 hover:bg-red-100 hover:text-red-700
                 transition duration-200 shadow-sm"
      >
        <RiLogoutBoxLine size={20} />
        <span className="font-medium">Logout</span>
      </button>
    </div>
  );
}

export default LogoutButton;

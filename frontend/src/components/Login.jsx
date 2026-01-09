import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setAuthUser } from "../redux/userSlice";


function Login() {
  const [user, setUser] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const onSubmitHandler = async (e) => {
      try {
          e.preventDefault();
      const res = await axios.post(
        "http://localhost:8080/api/v1/user/login",
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
        );
        dispatch(setAuthUser(res.data))
        localStorage.setItem("authUser", JSON.stringify(res.data));
        // console.log("hcvhdfvhjvdfhjvdhvdhcvhdvcd", res.data);
      if (res.data.success) {
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log("error in login", error);
      toast.error(error.response.data.message);
      }
  };
  return (
    <div>
      <div className="min-h-screen  bg-linear-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center p-6">
        <form
          onSubmit={onSubmitHandler}
          className="
      w-full max-w-md 
      bg-white/30 
      backdrop-blur-xl 
      shadow-lg 
      rounded-3xl 
      p-8 
      border border-white/40 
    "
        >
          <h2 className="text-3xl font-bold text-center text-pink-600 mb-8 drop-shadow">
            Login
          </h2>

          {/* Username */}
          <div className="mb-5">
            <label className="block mb-2 font-medium text-pink-700">
              Username
            </label>
            <input
              value={user.username}
              onChange={(e) => setUser({ ...user, username: e.target.value })}
              type="text"
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none transition"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block mb-2 font-medium text-pink-700">
              Password
            </label>
            <input
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              type="password"
              className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="
        w-full py-3 
        bg-blue-700
        text-white 
        font-semibold 
        rounded-xl 
        shadow-lg 
        backdrop-blur-md 
        hover:bg-blue-500
        transition
      "
          >
            Login
          </button>
          <p className="p-2 flex items-center justify-center">
            Already have an account ?
            <Link to="/signup" className="text-pink-600 font-semibold ml-3">
              Signup
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;

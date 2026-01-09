import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
function Signup() {
  const [user, setUser] = useState({
    fullname: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
    const navigate = useNavigate();
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const res = await axios.post(
        "http://localhost:8080/api/v1/user/register",
        user,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
        );
         if (res.data.success) {
           navigate("/login");
           toast.success(res.data.message);
         }
        console.log("response", res.data);
      console.log(user);
    } catch (error) {
        console.log("error in signup", error);
         toast.error(error.response.data.message);
      }
      setUser({
        fullname: "",
        username: "",
        password: "",
        confirmPassword: "",
        email: "",
      });
  };
  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center p-6">
      <form
        onSubmit={onSubmitHandler}
        action=""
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
          Create Account
        </h2>

        {/* Fullname */}
        <div className="mb-5">
          <label className="block mb-2 font-medium text-pink-700">
            Full Name
          </label>
          <input
            value={user.fullname}
            onChange={(e) => setUser({ ...user, fullname: e.target.value })}
            type="text"
            className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none transition"
          />
        </div>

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

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-2 font-medium text-pink-700">Email</label>
          <input
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            type="email"
            className="w-full px-4 py-2 rounded-xl border border-white/40 bg-white/50 backdrop-blur-md focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none transition"
          />
        </div>

        {/* Password */}
        <div className="mb-5">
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

        {/* Confirm Password */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">
            Confirm Password
          </label>
          <input
            value={user.confirmPassword}
            onChange={(e) =>
              setUser({ ...user, confirmPassword: e.target.value })
            }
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
        transition"
        >
          Sign Up
        </button>
        <p className="p-2 flex items-center justify-center">
          Don't have an account ?
          <Link to="/login" className="text-pink-600 font-semibold ml-3">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;

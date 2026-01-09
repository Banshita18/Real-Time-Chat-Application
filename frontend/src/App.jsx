import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSocket } from "./redux/socketSlice";
import { io } from "socket.io-client";
import { setOnlineUsers } from "./redux/userSlice";

function App() {
  const authUser = useSelector((state) => state.user.authUser);
  const dispatch = useDispatch();

  useEffect(() => {
    let socket;
    if (authUser) {
      socket = io("http://localhost:8080", {
        withCredentials: true,
        query: {
          userId: authUser._id,
        },
      });
      console.log("Socket connected");


      socket.on("connect", () => {
        console.log("Socket connected with id:", socket.id);
        dispatch(setSocket(socket));
      });
      socket.on("getOnlineUsers", (onlineUsers) => {
        dispatch(setOnlineUsers(onlineUsers));
      });
    } else {
      if (socket) {
        socket.disconnect();
        dispatch(setSocket(null));
        console.log("Socket disconnected");
      }
    }
  }, [authUser]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/login",
      element: <Login />,
    },
  ]);

  return (
    <>
      <div>
        <RouterProvider router={router}></RouterProvider>
      </div>
    </>
  );
}

export default App;

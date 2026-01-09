import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from '../redux/messageSlice';

const useRealTimeMessage = () => {
    const {socket} = useSelector((state) => state.socket);
    const messages = useSelector((state) => state.messages.messages);
    
    const dispatch = useDispatch();

  useEffect(() => {
      socket.on("newMessage", (newMessage) => {
          dispatch(setMessages([...messages, newMessage]));
      })
       return () => socket?.off("newMessage");
  }, [setMessages, messages]);
};

export default useRealTimeMessage;

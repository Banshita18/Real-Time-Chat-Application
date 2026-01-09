import axios from 'axios';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setMessages } from '../redux/messageSlice';

function useGetMessages() {
    const receiver = useSelector(state => state.user.selectedUser)
    const dispatch = useDispatch();
    // console.log("receiver", receiver);
    useEffect(() => {
        const fetchMessages = async () => {
    try {
        axios.defaults.withCredentials = true;
        if (!receiver?._id) return;
      const res = await axios.get(
        `http://localhost:8080/api/v1/message/get/${receiver?._id}`
        );
        
        dispatch(setMessages(res.data?.conversation?.messages));
       console.log("messages", res.data.conversation);
    } catch (error) {
      console.log("error in fetching messages", error);
    }
  };
      fetchMessages();
  }, [receiver])
}

export default useGetMessages

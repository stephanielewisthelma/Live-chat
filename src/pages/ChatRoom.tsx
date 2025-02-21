import { useEffect, useState } from "react";
import useSocket from "../config/useWebSocket";
import ChatBubble from "../components/ChatBubble";
import { JWT_User, SplitObj } from "../config/interface";
import { FiSend } from "react-icons/fi";
import { jwtDecode } from "jwt-decode";

const ChatRoom = () => {
  const {messages, sendMessage} = useSocket();
  const [msgInput, setMsgInput] = useState("");
  const [splitMsg, setSplitMsg] = useState<SplitObj[]>([]);
  const [user, setUser] = useState<JWT_User|null>(null);
  
  
  useEffect(()=>{
    const getToken = localStorage.getItem('liveChatToken');
    if(getToken) {
      const currentUser:JWT_User = jwtDecode(getToken);
      setUser(currentUser);
    }
  },[]);
  
  useEffect(()=>{
    for (let index = 0; index < messages.length; index++) {
      if(index === messages.length-1) {
        const splitMsg = messages[index].split(":~:");
        const splitMessages: SplitObj = {
          id: splitMsg[0],
          name: splitMsg[1],
          message: splitMsg[2]
        }
        setSplitMsg((msg)=> [...msg, splitMessages]);
      }
      
    }
  },[messages]);

  const handleMessage = ()=>{
    sendMessage(msgInput);
    setMsgInput('');
  };

  return (
    <>
      <div className="chatroom-grid">
          <div className="members-panel"></div>

          <div className="chats-display">

            <div className="chat-area">
              {
                splitMsg.map((msg, index)=>(
                  <div className="chat-message-div" key={index}
                    style={{justifyContent: msg.id === user?.id? 'start':'end'}} >

                    <ChatBubble id={msg.id} name={msg.name} message={msg.message} />
                  </div>
                ))
              }
            </div>

            <div className="chat-input-div">
              <input className="chat-input" type="text" placeholder="Type a message ..." 
              onChange={(e)=>{ setMsgInput(e.target.value) }} value={msgInput} />

              <button className="send-msg-butn" onClick={handleMessage}>
                <FiSend className="send-icon"/>
              </button>
            </div>
          </div>
      </div>
    </>
  )
}

export default ChatRoom;
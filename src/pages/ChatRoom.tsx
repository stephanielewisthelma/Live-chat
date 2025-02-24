import { useEffect, useState } from "react";
import ChatBubble from "../components/ChatBubble";
import { DB_Message, JWT_User, JWT_User_null, room, WSmessage } from "../config/interface";
import { FiSend } from "react-icons/fi";
import { jwtDecode } from "jwt-decode";
import useSocket from "../config/useWebSocket.ts";
import { CiSearch } from "react-icons/ci";
import axios from "axios";
const URL = "http://localhost:8000"

const ChatRoom = () => {
  const {sendMessage, isUserTyping, typingUsers, userList} = useSocket();
  const [msgInput, setMsgInput] = useState("");
  const [user, setUser] = useState<JWT_User>(JWT_User_null);
  const [savedMessages, setSavedMessages] = useState<DB_Message[]>([]);

  const messageData: WSmessage = {
    message: msgInput,
    sender: user,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  useEffect(()=>{
    const getToken = localStorage.getItem('liveChatToken');
    if(getToken) {
      const currentUser:JWT_User = jwtDecode(getToken);
      setUser(currentUser);
    }
  },[]);
  
  const newMessage = {
    userId: user.id,
    text: msgInput
  }

  const handleMessage = async ()=>{
    if(msgInput !== '') {
      await axios.post(`${URL}/api/messages/newMessage`, newMessage)
      .then((response)=>{
        setSavedMessages((message)=> [...message, response.data as DB_Message])
        // sendMessage(room, messageData);
        console.log(response.data);
      })
      setMsgInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!e.shiftKey && e.key === "Enter") {
      e.preventDefault();

      if(msgInput !== '') {
        sendMessage(room, messageData);
        setMsgInput('');
      }
    }
  };

  return (
    <>
      <div className="chatroom-grid">
          <div className="members-panel">
            <div className="members-panel-top">
              <div className="logo-section">
                <h4>Participants</h4>
              </div>

              <div className="search-bar">
                <input type="text" placeholder="Search" />
                <div className="search-icon-div">
                  <CiSearch id="search-icon" />
                </div>
              </div>
            </div>

            <div className="members-panel-bottom">
              <div className="list-of-participants">

                {
                  userList &&
                  userList.map((connectedUser, index)=>(
                    <div className="participant-wrapper" key={index}>
                      <div className="participant-image" style={{backgroundImage:`url()`}}></div>
                      <div className="participant-info-wrapper">
                        <h4> {connectedUser.user.name} </h4>
                        <p> online </p>
                      </div>
                    </div>
                  ))
                }

              </div>
            </div>
          </div>

          <div className="chats-display">

            <div className="chat-area">
              {
                savedMessages.map((msgObject, index)=>(
                  <div className="chat-message-div" key={index}
                    style={{justifyContent: msgObject.id === user?.id? 'end':'start'}} >
                    {/* {
                      user &&
                      <ChatBubble user={user} data={msgObject} />
                    } */}
                  </div>
                ))
              }
              <div className="users-typing">
                {
                  typingUsers &&
                  typingUsers.length <= 1 ?
                  typingUsers.map((user, index)=>(
                    <p id="users-typing-txt" key={index}>
                      {user} is tying ...
                    </p>
                  ))
                  :
                  <p id="users-typing-txt">
                    { `${typingUsers[0]} and others are typing ...` }
                  </p>
                }
              </div>
            </div>

            <div className="chat-input-div">
              <textarea className="chat-input" placeholder="Type a message ..."
              value={msgInput}
              onChange={(e)=>{
                setMsgInput(e.target.value);
                isUserTyping();
              }}
              onKeyDown={handleKeyDown} ></textarea>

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
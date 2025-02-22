import { useEffect, useState } from "react";
import useSocket from "../config/useWebSocket";
import ChatBubble from "../components/ChatBubble";
import { JWT_User, SplitObj } from "../config/interface";
import { FiSend } from "react-icons/fi";
import { jwtDecode } from "jwt-decode";

const ChatRoom = () => {
  const {messages, sendMessage} = useSocket();
  const [msgInput, setMsgInput] = useState("");
  const demoMessages: SplitObj[] = [
    {id: 'cm7dp1m3c0000ftk0eabb4s62', name: 'Uche', message: 'Hey man'}, 
    {id: 'cm7eh54p10000fth47c9kipu9', name: 'John Wick', message: "Sorry, can't talk right now bro"}, 
    {id: 'cm7eh54p10000fth47c9kipu9', name: 'John Wick', message: "I'm looking for my dog"}
  ]
  const [splitMsg, setSplitMsg] = useState<SplitObj[]>(demoMessages);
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
    if(msgInput !== '') {
      sendMessage(msgInput);
      setMsgInput('');
    }
  };

  return (
    <>
      <div className="chatroom-grid">
          <div className="members-panel">
            <div className="members-panel-top">
              <div className="logo-section">
                <h3>Participants</h3>
              </div>

              <div className="search-bar">
                <input type="text" placeholder="Search" />
              </div>
            </div>

            <div className="members-panel-bottom">
              <div className="list-of-participants">
                <div className="participant-wrapper">
                  <div className="participant-image"></div>
                  <div className="participant-info-wrapper">
                    <h4> John Wick </h4>
                    <p> online </p>
                  </div>
                </div>

                <div className="participant-wrapper">
                  <div className="participant-image"></div>
                  <div className="participant-info-wrapper">
                    <h4> John Wick </h4>
                    <p> online </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="chats-display">

            <div className="chat-area">
              {
                splitMsg.map((msg, index)=>(
                  <div className="chat-message-div" key={index}
                    style={{justifyContent: msg.id === user?.id? 'start':'end'}} >
                    {
                      user &&
                      <ChatBubble userId={user.id} data={msg} />
                    }
                  </div>
                ))
              }
            </div>

            <div className="chat-input-div">
              <textarea className="chat-input" placeholder="Type a message ..."
              onChange={(e)=>{ setMsgInput(e.target.value) }} value={msgInput}></textarea>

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
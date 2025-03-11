import { useEffect, useRef, useState } from "react";
import ChatBubble from "../components/ChatBubble";
import { DB_Message, DB_Null_Message, JWT_User, JWT_User_null, MessageEdit, messageEdit_null, room } from "../config/interface";
import { FiSend } from "react-icons/fi";
import { jwtDecode } from "jwt-decode";
import useSocket from "../config/useWebSocket.ts";
import { CiSearch } from "react-icons/ci";
import { RiSettings3Line } from "react-icons/ri";
import { FiUser } from "react-icons/fi";
import { HiOutlineLogout } from "react-icons/hi";
import { SlOptionsVertical } from "react-icons/sl";
import axios from "axios";
import { useNavigate } from "react-router-dom";
const URL = "http://localhost:8000"

const ChatRoom = () => {
  const {sendMessage, isUserTyping, typingUsers, userList, messages, setMessages, deleteMessage, editMessage} = useSocket();
  const navigate = useNavigate();
  const [msgInput, setMsgInput] = useState("");
  const [user, setUser] = useState<JWT_User>(JWT_User_null);
  const [dropDown, setDropDown] = useState(false);
  const [bubbledropDown, setBubbleDropDown] = useState<DB_Message|null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editingMessage, setEditingMessage] = useState<MessageEdit>(messageEdit_null);
  const chatRef = useRef<HTMLDivElement|null>(null);
  
  useEffect(()=>{
      chatRef.current?.scrollIntoView({behavior:'smooth'});
  },[messages])


  useEffect(()=>{
    const getToken = localStorage.getItem('liveChatToken');
    if(getToken) {
      const currentUser:JWT_User = jwtDecode(getToken);
      setUser(currentUser);
    }else{ navigate('/login') }
  },[]);

  useEffect(()=>{
    const getMessages = async ()=>{
      await axios.get(`${URL}/api/messages/getMessages/${room}`)
      .then((response)=>{
        setMessages(response.data as DB_Message[]);
      })
    };
    getMessages();
  },[]);

  const handleBubble = (data: DB_Message)=>{
    setBubbleDropDown(data);
  }

  const handleDelete = async (id: string)=>{
    await axios.delete(`${URL}/api/messages/delete/${id}`)
    .then(()=>{
      setBubbleDropDown(DB_Null_Message);
      deleteMessage(id);
    })
  };

  const prepareEdit = async (id: string, msg: string)=>{
    setEditingMessage((current)=>({...current, messageId: id, text: msg}));
    setEditMode(true);
    setBubbleDropDown(DB_Null_Message);
  };
  
  const handleEditedMessage = async ()=>{
    await axios.patch(`${URL}/api/messages/editMessage`, editingMessage)
    .then((response)=>{
      editMessage(response.data as DB_Message);
      setEditingMessage(messageEdit_null);
      setEditMode(false);
    })
    
  };
  
  const newMessage = {
    userId: user.id,
    text: msgInput
  }

  const handleMessage = async ()=>{
    if(msgInput !== '') {
      await axios.post(`${URL}/api/messages/newMessage`, newMessage)
      .then((response)=>{
        sendMessage(room, response.data as DB_Message);
      })
      setMsgInput('');
    }
  };

  const handleKeyDownMain = async (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!e.shiftKey && e.key === "Enter") {
      e.preventDefault();

      if(msgInput !== '') {
        await axios.post(`${URL}/api/messages/newMessage`, newMessage)
        .then((response)=>{
          sendMessage(room, response.data as DB_Message);
        })
        setMsgInput('');
      }
    }
  };

  const handleKeyDownEdit = async (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (!e.shiftKey && e.key === "Enter") {
      e.preventDefault();

      if(editingMessage.text !== '') {
        await axios.patch(`${URL}/api/messages/editMessage`, editingMessage)
        .then((response)=>{
          editMessage(response.data as DB_Message);
          setEditingMessage(messageEdit_null);
          setEditMode(false);
        })
      }
    }
  };

  const handleLogout = ()=>{
    localStorage.removeItem('liveChatToken');
    navigate('/login');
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
                    <div className="participant-image" style={{backgroundImage: `url(${connectedUser.user.thumbnail})`}}></div>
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

        <div className="chats-display" onClick={()=>{
          if(bubbledropDown && bubbledropDown.id.length > 1){
            setBubbleDropDown(null);
          }
          if(dropDown) { setDropDown(false); }
        }}>

          <div className="chat-area-top-bar">
            <div className="chatroom-info">
              <h4>General Chatroom</h4>
              <p>{userList.length >= 1 && userList.length} 
                {userList.length === 1 && " member online"} 
                {userList.length < 1 || userList.length > 1 && " members online"}
              </p>
            </div>
            <div className="top-bar-options" onClick={()=> setDropDown(!dropDown)}>
              <SlOptionsVertical id="settings-icon" />
            </div>
          </div>

          <div className={`top-bar-drop-down`} style={{display: dropDown? 'flex':'none'}}>
            <div className="upper-dropdown">
              <div className="top-bar-drop-down-option" onClick={()=> setDropDown(false)}>
                <FiUser id="settings-icon" />
                <p>Profile</p>
              </div>
              <div className="top-bar-drop-down-option" onClick={()=> setDropDown(false)}>
                <RiSettings3Line id="settings-icon"/>
                <p>Settings</p>
              </div>
            </div>
            <div className="lower-dropdown">
              <div className="top-bar-drop-down-option top-bar-drop-down-option2" onClick={()=> handleLogout()}>
                <HiOutlineLogout id="settings-icon"/>
                <p>Logout</p>
              </div>
            </div>
          </div>

          <div className="chat-area">
            <div className="chat-messages-wrapper">
              {
                messages.map((msgObject, index)=>(
                  <div className="chat-message-div" key={index}
                    style={{justifyContent: msgObject.user.id === user?.id? 'end':'start'}} >
                    {
                      user &&
                      <ChatBubble user={user} data={msgObject} bubbbleDropdown={handleBubble} 
                        currentBubble={bubbledropDown!} deleteMsg={handleDelete} editMsg={prepareEdit}
                      />
                    }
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
            <div className="auto-scroll-ref" ref={chatRef}></div>
          </div>

          {
            editMode?
            <div className="chat-input-div">
              <textarea className="chat-input" placeholder="Type a message ..."
              value={editingMessage.text}
              onChange={(e)=>{
                setEditingMessage((current)=>({...current, text: e.target.value}));
                isUserTyping();
              }}
              onKeyDown={handleKeyDownEdit} ></textarea>

              <button className="send-msg-butn" onClick={handleEditedMessage}>
                <FiSend className="send-icon"/>
              </button>
            </div>
            :
            <div className="chat-input-div">
              <textarea className="chat-input" placeholder="Type a message ..."
              value={msgInput}
              onChange={(e)=>{
                setMsgInput(e.target.value);
                isUserTyping();
              }}
              onKeyDown={handleKeyDownMain} ></textarea>

              <button className="send-msg-butn" onClick={handleMessage}>
                <FiSend className="send-icon"/>
              </button>
            </div>
          }
        </div>
      </div>
    </>
  )
}

export default ChatRoom;
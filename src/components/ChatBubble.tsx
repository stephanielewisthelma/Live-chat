import { useState } from "react";
import { DB_Message, JWT_User } from "../config/interface";
import { CiMenuKebab } from "react-icons/ci";

interface Props {
  user: JWT_User;
  data: DB_Message
}

const ChatBubble = ({user, data}: Props) => {
  const [dropDown, setDropDown] = useState(false);

  return (
    <>
      <div className="bubble-wrap" 
        style={{borderBottomRightRadius: data.user.id === user.id? '':'10px',
          borderBottomLeftRadius: data.user.id === user.id? '':'0'
        }}>
        <h4> {data.user.id === user.id? 'You' : data.user.name} </h4>

        <p> {data.text} </p>

        <div className="bubble-options" onClick={()=> setDropDown(!dropDown)}>
          <CiMenuKebab />
        </div>

        <div className={`bubble-dropdown ${dropDown ? 'bubb-appear': 'bubb-disappear'}`}>
          <div className="bubble-dropdown-option" onClick={()=> setDropDown(false)}>
            <p>Edit</p>
          </div>
          <div className="bubble-dropdown-option" onClick={()=> setDropDown(false)}>
            <p>Delete</p>
          </div>
        </div>

        <div className="time-stamp">
          <p> {new Date(data.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} </p>
        </div>
      </div>
    </>
  )
}

export default ChatBubble
import { DB_Message, DB_Null_Message, JWT_User } from "../config/interface";
import { CiMenuKebab } from "react-icons/ci";


interface Props {
  user: JWT_User;
  data: DB_Message;
  bubbbleDropdown: (data: DB_Message)=>void;
  currentBubble: DB_Message;
  deleteMsg: (id: string)=>void;
  editMsg: (id: string, msg: string)=>void;
}

const ChatBubble = ({user, data, bubbbleDropdown, currentBubble, deleteMsg, editMsg}: Props) => {

  return (
    <>
      <div className="bubble-wrap" 
        style={{borderBottomRightRadius: data.user.id === user.id? '':'10px',
          borderBottomLeftRadius: data.user.id === user.id? '':'0'
        }}>
        <h4> {data.user.id === user.id? 'You' : data.user.name} </h4>

        <p> {data.text} </p>

        {
          data.userId === user.id &&
          <div className="bubble-options" onClick={()=>{
            if(currentBubble?.id === data.id) {
              bubbbleDropdown(DB_Null_Message);
            }else{
              bubbbleDropdown(data);
            }
          }}>
            <CiMenuKebab />
          </div>
        }

        <div className={`bubble-dropdown ${currentBubble?.id === data.id? 'bubb-appear': 'bubb-disappear'}`}>

          <div className="bubble-dropdown-option" onClick={()=>{ editMsg(data.id, data.text); }}>
            <p>Edit</p>
          </div>

          <div className="bubble-dropdown-option" onClick={async()=>{ deleteMsg(data.id); }}>
            <p>Delete</p>
          </div>

        </div>

        {
          data.edited?
          <div className="is-edited"><p>Edited</p></div>
          :
          <div className="is-edited"></div>
        }

        <div className="time-stamp">
          <p> {new Date(data.createdAt!).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} </p>
        </div>
      </div>
    </>
  )
}

export default ChatBubble
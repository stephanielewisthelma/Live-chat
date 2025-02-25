import { DB_Message, JWT_User } from "../config/interface";

interface Props {
  user: JWT_User;
  data: DB_Message
}

const ChatBubble = ({user, data}: Props) => {
  return (
    <>
      <div className="bubble-wrap"
        style={{borderBottomRightRadius: data.user.id === user.id? '':'10px',
          borderBottomLeftRadius: data.user.id === user.id? '':'0'
        }}>
        <h4> {data.user.id === user.id? 'You' : data.user.name} </h4>

        <p> {data.text} </p>

        <div className="time-stamp">
          <p> {new Date(data.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} </p>
        </div>
      </div>
    </>
  )
}

export default ChatBubble
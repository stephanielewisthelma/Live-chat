import { DB_Message, JWT_User, WSmessage } from "../config/interface";

interface Props {
  user: JWT_User;
  data: DB_Message
}

const ChatBubble = ({user, data}: Props) => {
  return (
    <>
      <div className="bubble-wrap"
        style={{backgroundColor: data.sender.id === user.id? '#403D52':'#2C2B3C',
          borderBottomRightRadius: data.id === user.id? '':'10px',
          borderBottomLeftRadius: data.id === user.id? '':'0'
        }}>
        <h4> {data.} </h4>

        <p> {data.message} </p>

        <div className="time-stamp">
          <p> {data.time} </p>
        </div>
      </div>
    </>
  )
}

export default ChatBubble
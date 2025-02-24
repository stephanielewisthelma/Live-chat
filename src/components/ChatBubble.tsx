import { WSmessage } from "../config/interface";

interface Props {
  userId: string;
  data: WSmessage
}

const ChatBubble = ({userId, data}: Props) => {
  return (
    <>
      <div className="bubble-wrap"
        style={{backgroundColor: data.sender.id === userId? '#403D52':'#2C2B3C',
          borderBottomRightRadius: data.sender.id === userId? '':'10px',
          borderBottomLeftRadius: data.sender.id === userId? '':'0'
        }}>
        <h4> {data.sender.name} </h4>

        <p> {data.message} </p>

        <div className="time-stamp">
          <p> {data.time} </p>
        </div>
      </div>
    </>
  )
}

export default ChatBubble
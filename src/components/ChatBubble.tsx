import { SplitObj } from "../config/interface";

interface Props {
  userId: string;
  data: SplitObj
}

const ChatBubble = ({userId, data}: Props) => {
  return (
    <>
      <div className="bubble-wrap"
        style={{backgroundColor: data.id === userId? '#403D52':'#2C2B3C'}}>
        <h4> {data.name} </h4>

        <p> {data.message} </p>
      </div>
    </>
  )
}

export default ChatBubble
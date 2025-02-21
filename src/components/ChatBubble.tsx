import { SplitObj } from "../config/interface";


const ChatBubble = (data: SplitObj) => {
  return (
    <>
        {/* <div className="chat-line"></div> */}
        <div className="bubble-wrap">
            <h4> {data.name} </h4>

            <p> {data.message} </p>
        </div>
    </>
  )
}

export default ChatBubble
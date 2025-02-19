
interface Props {
    name: string;
    message: string;
    color: string;
}

const ChatBubble = ({ name, message, color}: Props) => {
  return (
    <>
        <div className="chat-line"></div>
        <div className="bubble-wrap">
            <h4> John Wick </h4>

            <p>
                Welcome to live chat. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi velit saepe 
                repellendus reiciendis porro ea modi ut veniam itaque cumque.
            </p>
        </div>
    </>
  )
}

export default ChatBubble
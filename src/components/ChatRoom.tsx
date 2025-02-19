import ChatBubble from "./ChatBubble";

const ChatRoom = () => {
  return (
    <>
        <div className="chatroom-grid">
            <div className="members-panel"></div>

            <div className="chats-display">
                <ChatBubble />
            </div>
        </div>
    </>
  )
}

export default ChatRoom;
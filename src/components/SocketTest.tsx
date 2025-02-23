// import { useEffect, useState } from "react";
// import useSocket from "../config/useWebSocket";

// interface SplitObj {
//     id: string;
//     name: string;
//     message: string;
// }

// const SocketChat= () => {
//     const { messages, sendMessage } = useSocket();
//     const [input, setInput] = useState("");
//     const [splitMsg, setSplitMsg] = useState<SplitObj[]>([]);


//     useEffect(()=>{
//         messages.forEach((msg)=>{
//             const splitMsg = msg.split(":~:");
//             const splitMessages: SplitObj = {
//                 id: splitMsg[0],
//                 name: splitMsg[1],
//                 message: splitMsg[2]
//             }
//             setSplitMsg((msg)=> [...msg, splitMessages]);
//         })  
//     },[messages]);

//     const handleSend = () => {
//         if (input.trim()) {
//             sendMessage(input);
//             setInput("");
//         }
//     };

//     return (
//         <div style={{ padding: "20px", fontFamily: "Arial" }}>
//             <h2>Socket.io Chat</h2>
//             <div style={{ border: "1px solid #ccc", padding: "10px", height: "200px", overflowY: "auto" }}>
//                 {splitMsg.map((msg, index) => (
//                     <div key={index}>{msg.message}</div>
//                 ))}
//             </div>
//             <input
//                 type="text"
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 placeholder="Type a message..."
//                 style={{ padding: "5px", marginRight: "5px" }}
//             />
//             <button onClick={handleSend}>Send</button>
//         </div>
//     );
// };

// export default SocketChat;

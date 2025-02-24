import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { JWT_User, room, WS_User, WSmessage } from "./interface";

const SOCKET_URL = "http://localhost:8000";

const useSocket = () => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<WSmessage[]>([]);
    const [currentUser, setCurrentUser] = useState<JWT_User|null>(null);
    const [typingUsers, setTypingUsers] = useState<string[]>([]);
    const [typing, setTyping] = useState(false);
    const [userList, setUserList] = useState<WS_User[]>([]);

    
    useEffect(() => {
        
        const userSocket = io(SOCKET_URL);
        
        userSocket.on("connect", () => {
            console.log("Connected to WebSocket server");
            const getUser = localStorage.getItem('liveChatToken');
            if(getUser) {
                const userInfo = jwtDecode(getUser) as JWT_User;
                setCurrentUser(userInfo);
                userSocket.emit("join-room", room, userInfo);
            }
        });
        
        userSocket.on("joined-users", (data: WS_User[])=>{
            setUserList(data);
        });

        userSocket.on("message", (data: WSmessage) => {
            setMessages((current) => [...current, data]);
        });

        userSocket.on("typing", (user)=>{
            typingUsers.includes(user)? null : setTypingUsers((users)=> [...users, user]);
            console.log(user);
        });

        userSocket.on("notTyping", (user)=>{
            setTypingUsers(typingUsers.filter((typingUser)=> typingUser !== user));
        })

        userSocket.on("disconnect", () => {
            console.log("Disconnected from WebSocket server");
        });

        setSocket(userSocket);

        return () => {
            userSocket.disconnect();
        };
    }, []);


    const sendMessage = (room: string, data: WSmessage) => {
        if (socket) {
            socket.emit("message", room, data.message, data.sender, data.time);
        }
    };

    const isUserTyping = ()=>{
        if(socket && currentUser && !typing) {
            setTyping(true);
            socket.emit("typing", currentUser.name);
            
            setTimeout(() => {
                setTyping(false);
                socket.emit("notTyping", currentUser.name);
            }, 2000);
        }
    };


    return { messages, sendMessage, isUserTyping, typingUsers, userList };
};

export default useSocket;

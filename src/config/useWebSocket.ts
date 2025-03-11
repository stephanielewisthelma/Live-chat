import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { DB_Message, JWT_User, room, WS_User } from "./interface";

const SOCKET_URL = "http://localhost:8000";

const useSocket = () => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<DB_Message[]>([]);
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

        userSocket.on("message", (data: DB_Message) => {
            setMessages((current) => [...current, data]);
        });

        userSocket.on("typing", (user)=>{
            typingUsers.includes(user)? null : setTypingUsers((users)=> [...users, user]);
        });

        userSocket.on("notTyping", (user)=>{
            setTypingUsers(typingUsers.filter((typingUser)=> typingUser !== user));
        })

        userSocket.on("edited-message", (msg: DB_Message)=>{
            setMessages((current)=> current.map((message)=> message.id === msg.id? {...message, text: msg.text, edited: msg.edited}: message ));
        })

        userSocket.on("deleted-Message", (id)=>{
            setMessages((current)=> current.filter((message)=> message.id !== id));
        })

        userSocket.on("disconnect", () => {
            console.log("Disconnected from WebSocket server");
        });

        setSocket(userSocket);

        return () => {
            userSocket.disconnect();
        };
    }, []);


    const sendMessage = (room: string, data: DB_Message) => {
        if (socket) {
            socket.emit("message", room, data);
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

    const deleteMessage = (id: string)=>{
        if(socket) {
            socket.emit("delete-Message", room, id);
        }
    };

    const editMessage = (message: DB_Message)=>{
        if(socket) {
            socket.emit("edit-message", room, message);
        }
    };


    return { messages, setMessages, sendMessage, isUserTyping, typingUsers, userList, deleteMessage, editMessage };
};

export default useSocket;

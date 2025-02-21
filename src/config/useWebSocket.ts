import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { JWT_User } from "./interface";

const SOCKET_URL = "http://localhost:8000";

const useSocket = () => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [messages, setMessages] = useState<string[]>([]);
    const [user, setUser] = useState<JWT_User | null>(null);

    useEffect(() => {
        const userSocket = io(SOCKET_URL);

        const getUser = localStorage.getItem('liveChatToken');
        if(getUser) {
            const userInfo: JWT_User = jwtDecode(getUser);
            setUser(userInfo);
        }

        userSocket.on("connect", () => {
            console.log("Connected to WebSocket server");
        });

        userSocket.on("message", (message: string) => {
            setMessages((current) => [...current, message]);
        });

        userSocket.on("disconnect", () => {
            console.log("Disconnected from WebSocket server");
        });

        setSocket(userSocket);

        return () => {
            userSocket.disconnect();
        };
    }, []);

    const sendMessage = (message: string) => {
        if (socket) {
            const messageObj = `${user?.id}:~:${user?.name}:~:${message}`;
            socket.emit("message", messageObj);
        }
    };

    return { messages, sendMessage };
};

export default useSocket;

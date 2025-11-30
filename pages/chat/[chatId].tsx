import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

interface IMessage {
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
  chatId?: string;
}

export default function ChatPage() {
  const router = useRouter();
  const { chatId } = router.query;

  const [userId, setUserId] = useState<string | null>(null);
  const adminId = "6912fb7bbf3f7ea3b4e368ca"; // REAL ADMIN ID

  const [messages, setMessages] = useState<IMessage[]>([]);
  const [text, setText] = useState("");

  // ---------------- Load userId from localStorage ----------------
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedId = localStorage.getItem("userId");
      setUserId(storedId);
    }
  }, []);

  // ---------------- Setup Socket ----------------
  useEffect(() => {
    if (!chatId || !userId) return;

    if (!socket) {
      socket = io("http://localhost:8000");
    }

    socket.emit("join", { chatId, userId });

    fetchMessages();

    socket.on("message", (msg: IMessage) => {
      if (msg.chatId !== chatId) return;
      setMessages(prev => [...prev, msg]);
    });

    return () => {
      socket?.off("message");
    };
  }, [chatId, userId]);

  // ---------------- Get old messages ----------------
  async function fetchMessages() {
    const res = await fetch(`http://localhost:8000/api/chat/${chatId}/messages`);
    const data: IMessage[] = await res.json();
    setMessages(data);
  }

  // ---------------- Send message ----------------
  function send() {
    if (!text.trim() || !userId) return;

    socket?.emit("sendMessage", {
      chatId,
      senderId: userId,
      receiverId: adminId,
      message: text
    });

    setText("");
  }

  // ---------------- Render UI ----------------
  return (
    <div style={{ padding: 20 }}>

      {!userId ? (
        <p>Loading...</p>
      ) : (
        <>
          <div style={{ height: 300, overflowY: "auto", border: "1px solid #ccc" }}>
            {messages.map((m, i) => (
              <p key={i}>
                <b>{m.senderId === userId ? "You" : "Admin"}</b>: {m.message}
              </p>
            ))}
          </div>

          <div style={{ marginTop: 10 }}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type message..."
            />
            <button onClick={send}>Send</button>
          </div>
        </>
      )}

    </div>
  );
}

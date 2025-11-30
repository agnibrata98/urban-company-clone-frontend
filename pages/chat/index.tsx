// pages/chat/index.tsx

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import axios from "axios";
import { Box, Chip, IconButton, Paper, TextField, Typography } from "@mui/material";
import { Chat as ChatIcon, Send as SendIcon } from '@mui/icons-material';

let socket: Socket;

export default function UserChat() {
  const [chatId, setChatId] = useState<string>("");
  const [messages, setMessages] = useState<any[]>([]);
  const [text, setText] = useState("");
  const [adminId, setAdminId] = useState<string>("");


  const userId = typeof window !== "undefined" ? localStorage.getItem("userId") : "";
  // const adminId = "673f00d09e274d71d87fa000"; // your admin's ObjectId

  // -------------------------------
  // 1. Start or Load chat
  // -------------------------------
  // const startChat = async () => {
  //   const res = await axios.post("http://localhost:8000/api/chat/start", {
  //     userId,
  //     adminId,
  //   });

  //   setChatId(res.data._id);
  // };

  const startChat = async () => {
    const res = await axios.post("http://localhost:8000/api/chat/start", {
      userId,
    });

    const chat = res.data;

    // admin = the participant that is not user
    const other = chat.participants.find((p: string) => p !== userId);

    setAdminId(other);
    setChatId(chat._id);
};

  // -------------------------------
  // 2. Socket Setup
  // -------------------------------
  useEffect(() => {
    startChat();
  }, []);

  useEffect(() => {
    if (!chatId || !adminId) return;  // <-- ensure both ready

  socket = io("http://localhost:8000");

  socket.emit("join", { chatId, userId });

  socket.on("message", (msg) => {
    setMessages((prev) => [...prev, msg]);
  });

  loadMessages();

  return () => {
    socket.disconnect();
  };
  }, [chatId, adminId]);

  // -------------------------------
  // 3. Load Previous Messages
  // -------------------------------
  const loadMessages = async () => {
    const res = await axios.get(`http://localhost:8000/api/chat/${chatId}/messages`);
    setMessages(res.data);
  };

  // -------------------------------
  // 4. Send Message
  // -------------------------------
  // const sendMessage = () => {
  //   if (!text.trim()) return;

  //   socket.emit("sendMessage", {
  //     chatId,
  //     senderId: userId,
  //     receiverId: adminId,
  //     message: text,
  //   });

  //   setText("");
  // };


  const sendMessage = () => {
  if (!socket) {
    console.warn("Socket not ready yet");
    return;
  }

  if (!adminId) {
    console.warn("Admin ID not loaded yet");
    return;
  }

  if (!text.trim()) return;

  socket.emit("sendMessage", {
    chatId,
    senderId: userId,
    receiverId: adminId,
    message: text,
  });

  setText("");
};


  return (
    // <div style={{ padding: 20 }}>
    //   <h2>User Chat with Admin</h2>

    //   <div
    //     style={{
    //       border: "1px solid #ccc",
    //       height: 350,
    //       overflowY: "auto",
    //       padding: 10,
    //       marginBottom: 10,
    //     }}
    //   >
    //     {messages.map((msg, idx) => (
    //       <div key={idx}>
    //         <b>{msg.senderId === userId ? "You" : "Admin"}:</b> {msg.message}
    //       </div>
    //     ))}
    //   </div>

    //   <div style={{ display: "flex", gap: 10 }}>
    //     <input
    //       style={{ flex: 1, padding: 8 }}
    //       value={text}
    //       onChange={(e) => setText(e.target.value)}
    //       placeholder="Type a message..."
    //     />
    //     <button onClick={sendMessage} disabled={!socket || !adminId} style={{ padding: "8px 15px" }}>
    //       Send
    //     </button>
    //   </div>
    // </div>


    <div style={{ padding: 20, maxWidth: 800, margin: '100px auto' }}>
  <Paper elevation={3} sx={{ p: 0, overflow: 'hidden' }}>
    {/* Header */}
    <Box sx={{ 
      bgcolor: 'primary.main', 
      color: 'white', 
      p: 2, 
      display: 'flex', 
      alignItems: 'center',
      gap: 1
    }}>
      <ChatIcon />
      <Typography variant="h6" component="h2">
        Support Chat
      </Typography>
      <Chip 
        label="Online" 
        size="small" 
        sx={{ 
          bgcolor: 'success.main', 
          color: 'white',
          ml: 'auto'
        }} 
      />
    </Box>

    {/* Messages Area */}
    <Box sx={{ 
      height: 350, 
      overflowY: 'auto', 
      p: 2,
      bgcolor: 'grey.50',
      display: 'flex',
      flexDirection: 'column',
      gap: 1.5
    }}>
      {messages.map((msg, idx) => (
        <Box
          key={idx}
          sx={{
            display: 'flex',
            justifyContent: msg.senderId === userId ? 'flex-end' : 'flex-start',
            mb: 1
          }}
        >
          <Paper
            elevation={1}
            sx={{
              p: 1.5,
              maxWidth: '70%',
              bgcolor: msg.senderId === userId ? 'primary.main' : 'white',
              color: msg.senderId === userId ? 'white' : 'text.primary',
              borderRadius: 2,
              borderTopLeftRadius: msg.senderId === userId ? 12 : 2,
              borderTopRightRadius: msg.senderId === userId ? 2 : 12,
            }}
          >
            <Typography variant="caption" display="block" sx={{ 
              opacity: 0.8, 
              mb: 0.5,
              color: msg.senderId === userId ? 'primary.light' : 'text.secondary'
            }}>
              {msg.senderId === userId ? 'You' : 'Admin'}
            </Typography>
            <Typography variant="body2">
              {msg.message}
            </Typography>
          </Paper>
        </Box>
      ))}
    </Box>

    {/* Input Area */}
    <Box sx={{ 
      p: 2, 
      borderTop: 1, 
      borderColor: 'grey.200',
      display: 'flex',
      gap: 1,
      alignItems: 'center'
    }}>
      <TextField
        fullWidth
        variant="outlined"
        size="small"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your message..."
        onKeyPress={(e) => {
          if (e.key === 'Enter' && text.trim() && socket && adminId) {
            sendMessage();
          }
        }}
        disabled={!socket || !adminId}
      />
      <IconButton 
        onClick={sendMessage} 
        disabled={!socket || !adminId || !text.trim()}
        color="primary"
        sx={{ 
          bgcolor: 'primary.main',
          color: 'white',
          '&:hover': {
            bgcolor: 'primary.dark'
          },
          '&.Mui-disabled': {
            bgcolor: 'grey.300'
          }
        }}
      >
        <SendIcon />
      </IconButton>
    </Box>
  </Paper>
</div>
  );
}

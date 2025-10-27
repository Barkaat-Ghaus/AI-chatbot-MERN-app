// src/components/ChatArea.jsx
import React, { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm"; // supports tables, lists, etc.
import { Box, Paper, Typography, Stack } from "@mui/material";
import { useChatStore } from "../store.js";

const ChatArea = () => {
  const { chat } = useChatStore();
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when a new message appears
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chat]);

  return (
    <Box
      sx={{
        mt: 3,
        mx: "auto",
        width: { xs: "95%", md: "80%" },
        height: "72vh",
        overflowY: "auto",
        p: 2,
        backgroundColor: "transparent",
        borderRadius: 2,
        "&::-webkit-scrollbar": { width: "6px" },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#999",
          borderRadius: "10px",
        },
      }}
    >
      <Stack spacing={2}>
        {chat.length === 0 ? (
          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            sx={{ mt: 10 }}
          >
            👋 Ask something to start chatting!
          </Typography>
        ) : (
          chat.map((msg, index) => (
            <Box key={index}>
              {/* User Message */}
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  backgroundColor: "#1976d2",
                  color: "white",
                  alignSelf: "flex-end",
                  maxWidth: "80%",
                  ml: "auto",
                  borderRadius: "20px 20px 0px 20px",
                }}
              >
                <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
                  You
                </Typography>
                <Typography variant="body1">{msg.question}</Typography>
              </Paper>

              {/* AI Response */}
              <Paper
                elevation={3}
                sx={{
                  p: 2,
                  backgroundColor: "#f5f5f5",
                  alignSelf: "flex-start",
                  maxWidth: "80%",
                  mr: "auto",
                  borderRadius: "20px 20px 20px 0px",
                  mt: 1,
                }}
              >
                <Typography variant="subtitle2" color="text.secondary">
                  AI
                </Typography>
                <Box sx={{ mt: 1,paddingX:2,lineHeight: '1.2em' }}>
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      table: (props) => (
                        <Box
                          component="table"
                          sx={{
                            borderCollapse: "collapse",
                            width: "100%",
                            "& td, & th": {
                              border: "1px solid #ccc",
                              padding: "6px 8px",
                            },
                          }}
                          {...props}
                        />
                      ),
                    }}
                  >
                    {msg.answer}
                  </ReactMarkdown>
                </Box>
                {/* <Typography variant="body1">
                  {msg.answer}
                </Typography> */}
              </Paper>
            </Box>
          ))
        )}
        <div ref={chatEndRef} />
      </Stack>
    </Box>
  );
};

export default ChatArea;

// src/components/InputField.jsx
import React from "react";
import { Box, TextField, Button, Stack } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useChatStore } from "../store.js"

const InputField = () => {
  const { inputValue, setInputValue, sendMessage, loading } = useChatStore();

  const handleSend = () => {
    if (!inputValue.trim() || loading) return;
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !loading) handleSend();
  };

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: "15px",
        left: 0,
        right: 0,
        width: "80%",
        marginX: "auto",
        display: "flex",
        justifyContent: "center",
        zIndex: 10,
      }}
    >
      <Stack direction="row" spacing={1} sx={{ width: "100%" }}>
        <TextField
          sx={{
            "& .MuiInputBase-input": { fontSize: "1.1rem" },
            backgroundColor: "white",
            color: "black",
            borderRadius: "32px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "32px",
            },
          }}
          fullWidth
          variant="outlined"
          placeholder={loading ? "AI is thinking..." : "Ask me anything..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
        <Button
          variant="contained"
          color="primary"
          endIcon={<SendIcon />}
          onClick={handleSend}
          disabled={loading || !inputValue.trim()}
          sx={{
            px: 3,
            borderRadius: "32px",
            textTransform: "none",
            fontSize: "1rem",
          }}
        >
          {loading ? "..." : "Send"}
        </Button>
      </Stack>
    </Box>
  );
};

export default InputField;

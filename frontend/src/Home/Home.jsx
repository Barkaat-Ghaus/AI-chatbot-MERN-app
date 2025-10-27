import React from "react";
import { Paper, Typography, Button, Box, Stack, Avatar } from "@mui/material";

import InputField from "../Inputfield/InputField";
import Header from "../Header/Header";
import ChatArea from "../Chatarea/ChatArea";

const Home = () => {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          height: "100vh",
          borderRadius: "16px",
          width: "98%",
        }}
      >
        <Header/>
        <ChatArea/>
        <InputField />
      </Box>
    </>
  );
};

export default Home;

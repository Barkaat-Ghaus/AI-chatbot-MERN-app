import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Home from "./Home/Home";
import Header from "./Header/Header";

export default function App() {
  return (
    <>
      <Box sx={{display:"flex",flexDirection:"column"}}>
        <Home />
      </Box>
    </>
  );
}

import React from "react";
import { Link, Link as RouterLink } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import {
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Stack,
  Button,
  styled,
} from "@mui/material";

const Header = () => {

    const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "transparent",
        width: "100vw",
        padding:"0px"
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <Typography fontStyle={"italic"} variant="h5" color="#1976d2">
          ShatApp
        </Typography>
        <Stack sx={{ display: "flex", flexDirection: "row", gap: "20px" }}>
          <Button
            sx={{ color: "white", fontSize: "18px", textTransform: "none" }}
          >
            Resources
          </Button>
          <Button component={Link} to="/signup" 
            sx={{ color: "white", fontSize: "18px", textTransform: "none" }}
          >
            Signup
          </Button>{" "}
          <Button onClick={handleLogout} sx={{ backgroundColor: "#1976d2", borderRadius: "32px" }}>
            <LogoutIcon sx={{ color: "white", fontSize: "30px" }} />
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

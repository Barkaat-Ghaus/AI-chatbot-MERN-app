import React from "react";
import { Link } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Grid,
  Stack,
  Button,
  styled,
} from "@mui/material";
import FeaturedPlayListIcon from "@mui/icons-material/FeaturedPlayList";
const AuthHeader = () => {
  // const GridList = styled("Grid")({
  //   cursor: "pointer",
  // padding:"10px",
  // marginLeft:"10px",
  //   borderRadius: "16px",
  //   transition: "background-color 0.3s ease-in-out",
  //   "&:hover": {
  //     backgroundColor: "#1d4e89",
  //   },
  // });
  return (
    <AppBar
      elevation={0}
      position="static"
      sx={{
        //  background: 'linear-gradient(to right,#A855F7, #6366F1)',
        backgroundColor: "transparent",
        borderRadius: "16px",
        width: "98%",
        margin: "1%",
        paddingX: "40px",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Stack sx={{ display: "flex", flexDirection: "row", gap: "15px" }}>
          {/* <FeaturedPlayListIcon fontSize="medium" /> */}
          <Typography fontStyle={"italic"} variant="h5" color="#1976d2">
            ShatApp
          </Typography>
        </Stack>

        <Stack sx={{ display: "flex", flexDirection: "row", gap: "20px" }}>
          {" "}
          <Button
            component={Link}
            to="/"
            sx={{ color: "white", fontSize: "18px", textTransform: "none" }}
          >
            Home
          </Button>{" "}
          <Button
            component={Link}
            to="/login"
            sx={{ color: "white", fontSize: "18px", textTransform: "none" }}
          >
            Login
          </Button>
          <Button
            component={Link}
            to="/signup"
           sx={{ color: "white", fontSize: "18px", textTransform: "none" }}
          >
            Signup
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default AuthHeader;

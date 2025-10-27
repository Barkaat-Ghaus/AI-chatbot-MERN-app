import React, { useState } from "react";
import { Link } from "react-router-dom";

import { useForm } from "react-hook-form";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Stack,
} from "@mui/material";
import AuthHeader from "./AuthHeader";

const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log("Request data:", data);

      const r = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const res = await r.json();

      if (!r.ok) {
        console.error("Login failed:", res.message);
        alert(res.message);
        return;
      }

       window.location.href = "/";
      localStorage.setItem("token", res.token);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <>
      <AuthHeader/>
      <Box
        sx={{
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            // background: 'linear-gradient(to right, #A855F7, #6366F1, #3B82F6)',
            height: "100%",
            width: { sm: "100%", xs: "100%", md: "25%" },
            margin:"25px",
            padding: "30px 20px",
            display: "flex",
            borderRadius: "32px",
            flexDirection: "column",
            gap:"25px"
          }}
        >
          <Typography variant="h4" sx={{ textAlign: "center" }}>
            Login
          </Typography>
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            {" "}
            <TextField
              type="email"
              label="Email"
              {...register("email", {
                required: { value: true, message: "Email is Required" },
              })}
            />
            <TextField
              type="password"
              label="Password"
              {...register("password", {
                required: { value: true, message: "Please Enter Password" },
                minLength: {
                  value: 4,
                  message: "Minimun eight Character is Required",
                },
              })}
            />
            <Typography variant="body1" color="red" sx={{ mt: 1 }}>
              {errors.email?.message || errors.password?.message}
            </Typography>
            <Button 
           sx={{border: '1.5px solid #1976d2' }}
            disabled={isSubmitting} type="submit" variant="outlined">
              Login
            </Button>
          </form>

          <Stack>
            <Typography
              variant="body2"
              color="initial"
              sx={{ textAlign: "center", fontSize: "18px" }}
            >
              Don't have account?{" "}
              <Button
                sx={{ fontSize: "15px", color: "#6366F1", fontWeight: "bold" }}
                component={Link}
                to="/Signup"
                color="white"
              >
                Signup
              </Button>
            </Typography>
          </Stack>
        </Paper>
      </Box>
    </>
  );
};

export default Login;

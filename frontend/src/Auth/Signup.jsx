import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Box,
} from "@mui/material";
import AuthHeader from "./AuthHeader";
const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors ,isSubmitting},
  } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log("Attempting to sign up:", data);
      const r = await fetch("http://localhost:3001/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      const res = await r.json();

      if (!r.ok) {
        console.error("Signup failed:", res.message);
        alert(res.message);
        return;
      }

      console.log("Signup success:", res);
      alert("Signup successful! Please login.");
      reset(); // Clear the form
    } catch (error) {
      console.error("Error:", error);
    }
  };
  return (
    <>
      <AuthHeader />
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
            height: "100%",
            width: { sm: "100%", xs: "100%", md: "25%" },
            margin: "25px",
            padding: "30px 20px",
            display: "flex",
             borderRadius: "32px",
            flexDirection: "column",
            gap: "25px",
          }}
        >
          <Typography variant="h4" sx={{ textAlign: "center" }}>
            Signup
          </Typography>
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            {" "}
            <TextField
              type="text"
              label="Name"
              {...register("name", {
                required: { value: true, message: "Please Enter Your Name" },
                minLength: {
                  value: 4,
                  message: "Minimun Four character is Required in Name",
                },
              })}
            />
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
                  message: "password must contain eight character",
                },
              })}
            />
            <Typography variant="body1" color="error" sx={{ mt: 1 }}>
              {errors.email?.message ||
                errors.password?.message ||
                errors.name?.message}
            </Typography>
            <Button
             sx={{border: '1.5px solid #1976d2' }}
            disabled={isSubmitting}
             type="submit" variant="outlined">
              Sign Up
            </Button>
          </form>

          <Stack>
            <Typography
              variant="body2"
              color="initial"
              sx={{ textAlign: "center", fontSize: "18px" }}
            >
              Already have account?
              <Button
                sx={{ fontSize: "15px",color:"#6366F1",fontWeight:"bold" }}
                component={Link}
                to="/login"
                color="white"
              >
                Login
              </Button>
            </Typography>
          </Stack>
        </Paper>
      </Box>
    </>
  );
};

export default Signup;

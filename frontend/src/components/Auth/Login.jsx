import React, { useState } from "react";
import {
  Container,
  Card,
  Typography,
  TextField,
  Button,
  Box,
  IconButton,
  MenuItem,
} from "@mui/material";
import { FaRedo } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [role, setRole] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminNumber, setAdminNumber] = useState("");
  const [captcha, setCaptcha] = useState("abc12");
  const [enteredCaptcha, setEnteredCaptcha] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const refreshCaptcha = () => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let newCaptcha = "";
    for (let i = 0; i < 5; i++) {
      newCaptcha += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptcha(newCaptcha);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (enteredCaptcha !== captcha) {
      setError("Captcha mismatch");
      return;
    }

    try {
      const endpoint = "http://localhost:8080/api/login";

      const payload = {
        email: email.trim().toLowerCase(),
        password,
        ...(role === "Admin" && { adminid: adminNumber }),
      };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess("Login successful!");
        if (role === "Admin") {
          navigate("/admin/dashboard");
        } else {
          localStorage.setItem("publicEmail", email.trim().toLowerCase());
          navigate("/public/dashboard");
        }
      } else {
        setError(data || "Login failed");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: `url("/assets/child.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Container
        maxWidth="sm"
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          borderRadius: 3,
          boxShadow: 5,
          padding: 4,
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom align="center">
          {role} Login
        </Typography>

        <Box mb={2}>
          <TextField
            fullWidth
            select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <MenuItem value="Admin">Admin</MenuItem>
            <MenuItem value="Public">Public</MenuItem>
          </TextField>
        </Box>

        <Box mb={2}>
          <TextField
            label="Email ID"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Box>

        <Box mb={2}>
          <TextField
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Box>

        {/* {role === "Admin" && (
          <Box mb={2}>
            <TextField
              label="Admin Number"
              fullWidth
              value={adminNumber}
              onChange={(e) => setAdminNumber(e.target.value)}
            />
          </Box>
        )} */}

        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography fontWeight="bold" fontSize="18px">
            {captcha}
          </Typography>
          <IconButton onClick={refreshCaptcha}>
            <FaRedo />
          </IconButton>
        </Box>

        <Box mb={2}>
          <TextField
            label="Enter Captcha"
            fullWidth
            value={enteredCaptcha}
            onChange={(e) => setEnteredCaptcha(e.target.value)}
          />
        </Box>

        {error && (
          <Typography color="error" align="center" mb={1}>
            {error}
          </Typography>
        )}
        {success && (
          <Typography color="success.main" align="center" mb={1}>
            {success}
          </Typography>
        )}

        <Button fullWidth variant="contained" onClick={handleLogin}>
          LOGIN
        </Button>
      </Container>
    </Box>
  );
};

export default LoginPage;

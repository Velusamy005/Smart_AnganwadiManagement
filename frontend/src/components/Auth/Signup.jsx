import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
  InputLabel,
  FormControl,
  Paper,
  Alert,
} from "@mui/material";

const Signup = () => {
  const [role, setRole] = useState("Public");
  const [formData, setFormData] = useState({});
  const [childId, setChildId] = useState("");
  const [adminId, setAdminId] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    generateId(role);
  }, [role]);

  const generateId = (selectedRole) => {
    const prefix = selectedRole === "Public" ? "CHILD" : "ADMIN";
    const uniqueId = prefix + "_" + Date.now();
    selectedRole === "Public" ? setChildId(uniqueId) : setAdminId(uniqueId);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    setRole(selectedRole);
    setFormData({});
    setMessage("");
    generateId(selectedRole);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      role,
      adminId: role === "Public" ? childId : adminId,
    };

    try {
      const res = await fetch("http://localhost:8080/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setMessage("Registered successfully!");
      } else {
        const errorText = await res.text();
        setMessage(errorText || "Registration failed.");
      }
    } catch (err) {
      setMessage("Error connecting to server.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f7f7",
        backgroundImage: `url("/assets/Register.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Paper elevation={6} sx={{ padding: 4, width: 700, height: 700, borderRadius: 4, opacity: 0.9 }}>
        <Typography
          variant="h5"
          gutterBottom
          align="center"
          sx={{
            backgroundColor: "#3ec1ff",
            fontWeight: "bold",
            color: "black",
            padding: 1,
            borderRadius: 2,
          }}
        >
          Sign Up
        </Typography>

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Role</InputLabel>
          <Select value={role} label="Role" onChange={handleRoleChange}>
            <MenuItem value="Public">Public</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
          </Select>
        </FormControl>

        <form onSubmit={handleSubmit}>
          {role === "Public" && (
            <>
              <TextField
                name="first_name"
                label="First Name"
                required
                sx={{ mb: 2, width: "45%", marginRight: 7 }}
                onChange={handleChange}
              />
              <TextField
                name="last_name"
                label="Last Name"
                required
                sx={{ mb: 2, width: "45%" }}
                onChange={handleChange}
              />
              <TextField
                name="age"
                type="number"
                label="Age"
                required
                sx={{ mb: 2, width: "45%", marginRight: 7 }}
                onChange={handleChange}
              />
              <TextField
                name="date_of_birth"
                label="Date of Birth"
                type="date"
                InputLabelProps={{ shrink: true }}
                required
                sx={{ mb: 2, width: "45%" }}
                onChange={handleChange}
              />
              <FormControl sx={{ mb: 2, width: "45%" }}>
                <InputLabel>Gender</InputLabel>
                <Select name="gender" label="Gender" onChange={handleChange} required>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                </Select>
              </FormControl>
              <TextField
                name="guardian_name"
                label="Parent/Guardian Name"
                fullWidth
                required
                sx={{ mb: 2 }}
                onChange={handleChange}
              />
              <TextField
                name="email"
                type="email"
                label="Email ID"
                fullWidth
                required
                sx={{ mb: 1 }}
                onChange={handleChange}
              />
              <TextField
                name="password"
                type="password"
                label="Password"
                fullWidth
                required
                sx={{ mb: 2 }}
                onChange={handleChange}
              />
            </>
          )}

          {role === "Admin" && (
            <>
              <TextField
                name="email"
                type="email"
                label="Admin Email ID"
                fullWidth
                required
                sx={{ mb: 2 }}
                onChange={handleChange}
              />
              <TextField
                name="password"
                type="password"
                label="Admin Password"
                fullWidth
                required
                sx={{ mb: 2 }}
                onChange={handleChange}
              />
            </>
          )}

          <Button variant="contained" color="primary" type="submit" fullWidth sx={{ mt: 1 }}>
            Submit
          </Button>
        </form>

        {message && (
          <Alert severity="info" sx={{ mt: 2 }}>
            {message}
          </Alert>
        )}
      </Paper>
    </Box>
  );
};

export default Signup;

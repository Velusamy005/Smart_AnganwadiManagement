import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Alert,
  Divider,
} from "@mui/material";

const ChildEntry = () => {
  const [view, setView] = useState("register"); // "register" or "view"
  const [formData, setFormData] = useState({});
  const [childList, setChildList] = useState([]);
  const [message, setMessage] = useState("");

  const [childId, setChildId] = useState("");

  useEffect(() => {
    if (view === "view") {
      fetchAllChildren();
    } else {
      generateChildId();
    }
  }, [view]);

  const generateChildId = () => {
    const uniqueId = "CHILD_" + Date.now();
    setChildId(uniqueId);
  };

  const handleFormChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    const payload = {
      ...formData,
      role: "Public",
      id: childId,
    };

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Child registered successfully!");
        setFormData({});
        generateChildId();
      } else {
        setMessage(data.message || "Registration failed.");
      }
    } catch (err) {
      setMessage("Server connection error.");
    }
  };

  const fetchAllChildren = async () => {
    try {
      const res = await fetch("http://localhost:5000/children");
      const data = await res.json();
      if (res.ok) {
        setChildList(data);
      } else {
        setMessage("Failed to fetch children.");
      }
    } catch (err) {
      setMessage("Error connecting to server.");
    }
  };

  return (
    <Box sx={{ backgroundColor: "#F9FAFB", p: 4, minHeight: "100vh" }}>
      <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", color: "#1E293B" }}>
        Child Entry Details
      </Typography>

      <Box sx={{ mb: 3, display: "flex", gap: 2 }}>
        <Button
          variant={view === "register" ? "contained" : "outlined"}
          onClick={() => setView("register")}
          sx={{ textTransform: "none" }}
        >
          To Register
        </Button>
        <Button
          variant={view === "view" ? "contained" : "outlined"}
          onClick={() => setView("view")}
          sx={{ textTransform: "none" }}
        >
          Registered
        </Button>
      </Box>

      {view === "register" && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Register New Child
          </Typography>
          <form onSubmit={handleSubmit}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
              <TextField name="first_name" label="First Name" required fullWidth onChange={handleFormChange} />
              <TextField name="last_name" label="Last Name" required fullWidth onChange={handleFormChange} />
              <TextField name="age" label="Age" type="number" required fullWidth onChange={handleFormChange} />
              <TextField
                name="date_of_birth"
                label="Date of Birth"
                type="date"
                required
                InputLabelProps={{ shrink: true }}
                fullWidth
                onChange={handleFormChange}
              />
              <FormControl fullWidth required>
                <InputLabel>Gender</InputLabel>
                <Select name="gender" onChange={handleFormChange}>
                  <MenuItem value="Male">Male</MenuItem>
                  <MenuItem value="Female">Female</MenuItem>
                </Select>
              </FormControl>
              <TextField name="guardian_name" label="Parent/Guardian Name" required fullWidth onChange={handleFormChange} />
              <TextField name="email" label="Email" type="email" required fullWidth onChange={handleFormChange} />
              <TextField name="password" label="Password" type="password" required fullWidth onChange={handleFormChange} />
            </Box>
            <Button
              type="submit"
              variant="contained"
              sx={{ mt: 2, backgroundColor: "#10B981", "&:hover": { backgroundColor: "#059669" } }}
            >
              Register Child
            </Button>
          </form>
          {message && <Alert sx={{ mt: 2 }}>{message}</Alert>}
        </Paper>
      )}

      {view === "view" && (
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Registered Children
          </Typography>
          {childList.map((child, index) => (
            <Paper key={index} sx={{ p: 2, mb: 2, borderLeft: "5px solid #3b82f6" }}>
              <Typography><strong>Child ID:</strong>{child.child_id} </Typography>

              <Typography><strong>Name:</strong> {child.name}</Typography>
              <Typography><strong>Date of Birth:</strong> {child.date_of_birth}</Typography>
              <Typography><strong>Parent Name:</strong> {child.parent_name}</Typography>
              <Typography><strong>Date of Registration:</strong> {child.date_of_registration}</Typography>
            </Paper>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ChildEntry;

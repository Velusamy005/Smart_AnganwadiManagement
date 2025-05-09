import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Divider,
} from "@mui/material";
const GrowthMeasurement = () => {
  const [childId, setChildId] = useState("");
  const [childValid, setChildValid] = useState(false);
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleValidateChild = async () => {
    setError(""); setSuccess("");
    setChildValid(false); setBmi(null); setStatus("");

    if (!childId.trim()) {
      setError("Please enter a valid Child ID.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/child/${childId}`);
      const data = await res.json();
      res.ok ? setChildValid(true) : setError(data.message || "Child not found.");
    } catch {
      setError("Failed to connect to server.");
    }
  };

  const handleCheckBMI = async () => {
    setError(""); setSuccess("");
    if (!height || !weight) {
      setError("Please enter both height and weight.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/growth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          child_id: childId,
          height_cm: parseFloat(height),
          weight_kg: parseFloat(weight),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setBmi(data.bmi);
        setStatus(data.status);
      } else {
        setError(data.message || "Error checking BMI.");
      }
    } catch {
      setError("Server error while checking BMI.");
    }
  };

  const handleSave = async () => {
    try {
      const res = await fetch("http://localhost:5000/growth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          child_id: childId,
          height_cm: parseFloat(height),
          weight_kg: parseFloat(weight),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess("Growth data saved successfully.");
        setHeight("");
        setWeight("");
        setBmi(null);
        setStatus("");
      } else {
        setError(data.message || "Error saving data.");
      }
    } catch {
      setError("Server error while saving growth data.");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>Growth Measurement</Typography>

      <Box display="flex" gap={2} mb={2} alignItems="center">
        <TextField
          label="Child ID"
          variant="outlined"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
        />
        <Button variant="contained" onClick={handleValidateChild}>
          Validate Child
        </Button>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {childValid && (
        <>
          <Divider sx={{ mb: 2 }} />

          <Box display="flex" flexDirection="column" gap={2} maxWidth={400}>
            <TextField
              label="Height (cm)"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <TextField
              label="Weight (kg)"
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
            <Button variant="contained" onClick={handleCheckBMI}>
              Check BMI & Status
            </Button>
          </Box>
        </>
      )}

      {bmi && (
        <Paper elevation={3} sx={{ p: 3, mt: 3 }}>
          <Typography><strong>BMI:</strong> {bmi}</Typography>
          <Typography><strong>Status:</strong> {status}</Typography>
          <Button variant="contained" sx={{ mt: 2 }} onClick={handleSave}>
            Save Data
          </Button>
        </Paper>
      )}
    </Box>
  );
};

export default GrowthMeasurement;

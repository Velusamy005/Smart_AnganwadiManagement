
import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
  Divider,
  Avatar,
  Alert,
} from "@mui/material";
import FeedbackOutlinedIcon from "@mui/icons-material/FeedbackOutlined";
import SendIcon from "@mui/icons-material/Send";
import PersonIcon from "@mui/icons-material/Person";

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    child_name: "",
    message: "",
  });

  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.name || !formData.email || !formData.child_name || !formData.message) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5000/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccessMsg(data.message);
        setFormData({
          name: "",
          email: "",
          child_name: "",
          message: "",
        });
      } else {
        setErrorMsg(data.message || "Submission failed.");
      }
    } catch (err) {
      setErrorMsg("An error occurred. Please try again.");
    }
  };

  return (
    <Paper elevation={4} sx={{ p: 4,backgroundColor:"#e6f3ff" }}>
      <Box display="flex" alignItems="center" mb={3}>
        <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
          <FeedbackOutlinedIcon />
        </Avatar>
        <Typography variant="h5">Feedback / Grievance</Typography>
      </Box>

      <Divider sx={{ mb: 3 }} />

      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="name"
            label="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="email"
            label="Email"
            variant="outlined"
            value={formData.email}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            name="child_name"
            label="Child's Name"
            value={formData.child_name}
            onChange={handleChange}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            fullWidth
            multiline
            rows={4}
            name="message"
            label="Feedback / Message"
            value={formData.message}
            onChange={handleChange}
          />
        </Grid>
      </Grid>

      {successMsg && <Alert severity="success" sx={{ mt: 3 }}>{successMsg}</Alert>}
      {errorMsg && <Alert severity="error" sx={{ mt: 3 }}>{errorMsg}</Alert>}

      <Box mt={4} textAlign="right">
        <Button
          variant="contained"
          color="primary"
          endIcon={<SendIcon />}
          onClick={handleSubmit}
        >
          Submit Feedback
        </Button>
      </Box>
    </Paper>
  );
};

export default Feedback;

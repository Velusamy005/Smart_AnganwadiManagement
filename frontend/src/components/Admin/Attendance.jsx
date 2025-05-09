import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";

const Attendance = () => {
  const [childId, setChildId] = useState("");
  const [status, setStatus] = useState("Present");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [attendanceMarked, setAttendanceMarked] = useState(false);
  const [attendanceHistory, setAttendanceHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const todayDate = new Date().toISOString().split("T")[0]; // yyyy-mm-dd

  const handleMarkAttendance = async () => {
    setError("");
    setSuccess("");
    setAttendanceMarked(false);

    if (!childId.trim()) {
      setError("Please enter a valid Child ID.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/attendance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          child_id: childId,
          date: todayDate,
          status: status,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Attendance marked successfully.");
        setAttendanceMarked(true);
      } else {
        setError(data.message || "Failed to mark attendance.");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  const handleShowHistory = async () => {
    setError("");
    setAttendanceHistory([]);
    setShowHistory(false);

    if (!childId.trim()) {
      setError("Please enter a valid Child ID.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/attendance/${childId}`
      );
      const data = await response.json();

      if (response.ok) {
        setAttendanceHistory(data);
        setShowHistory(true);
      } else {
        setError(data.message || "No attendance history found.");
      }
    } catch (err) {
      setError("Failed to fetch attendance history.");
    }
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Mark Attendance
      </Typography>

      <Box display="flex" gap={2} mb={2} alignItems="center">
        <TextField
          label="Child ID"
          variant="outlined"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
          fullWidth
        />

        <FormControl fullWidth >
          <InputLabel>Status</InputLabel>
          <Select
            value={status}
            label="Status"
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value="Present">Present</MenuItem>
            <MenuItem value="Absent">Absent</MenuItem>
          </Select>
        </FormControl>
        
        <Button variant="contained" onClick={handleMarkAttendance}>
          Mark Attendance
        </Button>
      </Box>

      {attendanceMarked && (
        <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
          <Typography><strong>Date:</strong> {todayDate}</Typography>

          
        </Paper>
      )}

      {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}

      <Button
        variant="outlined"
        onClick={handleShowHistory}
        sx={{ mt: 3 }}
      >
        Show Attendance History
      </Button>

      {showHistory && (
        <Paper elevation={3} sx={{ padding: 2, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Attendance History
          </Typography>
          {attendanceHistory.length === 0 ? (
            <Typography>No records found.</Typography>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceHistory.map((record, index) => (
                  <TableRow key={index}>
                    <TableCell>{record.date}</TableCell>
                    <TableCell>{record.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default Attendance;

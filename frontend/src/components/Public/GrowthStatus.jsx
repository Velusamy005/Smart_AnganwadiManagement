import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  Divider,
  Chip,
  Stack,
  Tabs,
  Tab,
} from "@mui/material";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const GrowthStatus = () => {
  const [childId, setChildId] = useState("");
  const [bmiInfo, setBmiInfo] = useState(null);
  const [bmiHistory, setBmiHistory] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [error, setError] = useState("");
  const [tab, setTab] = useState(0);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const handleFetch = async () => {
    setError("");
    setBmiInfo(null);
    setAttendance([]);
    setBmiHistory([]);

    if (!childId.trim()) {
      setError("Please enter a valid Child ID.");
      return;
    }

    try {
      const [bmiRes, bmiHistRes] = await Promise.all([
        fetch(`http://localhost:5000/growth/latest/${childId}`),
        fetch(`http://localhost:5000/growth/history/${childId}`),
      ]);

      const bmiData = await bmiRes.json();
      const histData = await bmiHistRes.json();

      if (bmiRes.ok) setBmiInfo(bmiData);
      else setError(bmiData.message || "Could not fetch BMI info.");

      if (bmiHistRes.ok) setBmiHistory(histData);
      else setError(histData.message || "Could not fetch BMI history.");

      // Handle attendance
      const localAttendance = JSON.parse(localStorage.getItem("attendance")) || {};
      const presentDates = localAttendance[childId] || [];

      if (presentDates.length === 0) return;

      const start = new Date(presentDates[0]);
      const today = new Date();
      const allDates = [];

      for (let d = new Date(start); d <= today; d.setDate(d.getDate() + 1)) {
        const dateClone = new Date(d);
        const dateStr = dateClone.toISOString().split("T")[0];
        allDates.push({
          date: dateStr,
          status: presentDates.includes(dateStr) ? "Present" : "Absent",
        });
      }

      setAttendance(allDates);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to connect to server.");
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "normal":
        return "success";
      case "obese":
        return "error";
      case "underweight":
        return "warning";
      default:
        return "default";
    }
  };

  const filteredHistory = (bmiHistory || [])
    .filter((entry) => {
      if (!entry?.date) return false;
      const recordDate = new Date(entry.date).toISOString().split("T")[0];
      return (!fromDate || recordDate >= fromDate) && (!toDate || recordDate <= toDate);
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Please enter your ward's Child ID to fetch Growth Status
      </Typography>

      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Child ID"
          variant="outlined"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={handleFetch}>
          Fetch Status
        </Button>
      </Box>

      <Tabs value={tab} onChange={(_, newVal) => setTab(newVal)} sx={{ mb: 2 }}>
        <Tab label="Status" />
        <Tab label="Chart" />
      </Tabs>

      {error && <Alert severity="error">{error}</Alert>}

      {/* TAB: STATUS */}
      {tab === 0 && (
        <>
          {bmiInfo && (
            <Paper elevation={3} sx={{ p: 3, mb: 2, backgroundColor: "#FFFF" }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <MonitorWeightIcon color="primary" />
                <Typography variant="h6">BMI Status</Typography>
              </Stack>
              <Divider sx={{ my: 1 }} />
              <Typography><strong>BMI:</strong> {bmiInfo.bmi}</Typography>
              <Typography sx={{ display: "flex", alignItems: "center" }}>
                <strong>Status:</strong>
                <Chip
                  label={bmiInfo.status}
                  color={getStatusColor(bmiInfo.status)}
                  size="small"
                  sx={{ ml: 1 }}
                />
              </Typography>
              <Typography>
                <strong>Recorded On:</strong>{" "}
                {new Date(bmiInfo.date_recorded).toLocaleDateString()}
              </Typography>
              {["obese", "underweight"].includes(bmiInfo.status.toLowerCase()) && (
                <Alert severity="warning" sx={{ mt: 2 }}>
                  BMI indicates <strong>{bmiInfo.status}</strong>. Please engage your ward in physical activities!
                </Alert>
              )}
            </Paper>
          )}

          {attendance.length > 0 && (
            <Paper elevation={3} sx={{ p: 3 ,backgroundColor: "#FFFF"}}>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <EventAvailableIcon color="primary" />
                <Typography variant="h6">Attendance Records</Typography>
              </Stack>
              <Divider sx={{ my: 1 ,color: "ffff"}} />
              {attendance.map((record, idx) => (
                <Typography key={idx}>
                  {record.status === "Present" ? "✅" : "❌"} {record.date} - {record.status}
                </Typography>
              ))}
              <Typography mt={2} fontStyle="italic">
                Last marked: {attendance[attendance.length - 1]?.date} (
                {attendance[attendance.length - 1]?.status})
              </Typography>
            </Paper>
          )}
        </>
      )}

      {/* TAB: CHART */}
      {tab === 1 && (
        <Paper elevation={3} sx={{ p: 3, mb: 2 }}>
          <Typography variant="h6" mb={2}>BMI Trend Chart</Typography>
          <Stack direction="row" spacing={2} mb={2}>
            <TextField
              label="From Date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
            <TextField
              label="To Date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
            />
          </Stack>

          {filteredHistory.length === 0 ? (
            <Typography>No BMI records found for selected range.</Typography>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={filteredHistory}>
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="bmi" barSize={20} fill="#90caf9" name="BMI Value" />
                <Line type="monotone" dataKey="bmi" stroke="#1976d2" name="BMI Trend" />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </Paper>
      )}
    </Box>
  );
};

export default GrowthStatus;

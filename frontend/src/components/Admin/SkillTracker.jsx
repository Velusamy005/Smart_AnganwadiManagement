import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Checkbox,
  FormControlLabel,
  Divider,
  CircularProgress,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const SkillTracker = () => {
  const [childId, setChildId] = useState("");
  const [milestones, setMilestones] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [initialSelected, setInitialSelected] = useState(new Set());

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");
  const [dob, setDob] = useState(null);
  const [childAgeMonths, setChildAgeMonths] = useState(null);

  const fetchMilestones = async () => {
    setLoading(true);
    setMessage("");
    setError("");
    try {
      const res = await fetch(`http://localhost:5000/skills/${childId}`);
      const data = await res.json();
      if (res.ok) {
        const completedIds = new Set(data.milestones.filter(m => m.completed).map(m => m.id));
        setMilestones(data.milestones);
        setSelected(completedIds);
        setInitialSelected(new Set(completedIds));
        if (data.date_of_birth) {
          setDob(data.date_of_birth);
          const dobDate = new Date(data.date_of_birth);
          const today = new Date();
          const months =
            (today.getFullYear() - dobDate.getFullYear()) * 12 +
            (today.getMonth() - dobDate.getMonth());
          setChildAgeMonths(months);
        }
      } else {
        setError(data.message || "Failed to fetch milestones.");
      }
    } catch (err) {
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = (id) => {
    const newSelected = new Set(selected);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelected(newSelected);
  };

  const handleSubmit = async () => {
    setMessage("");
    setError("");
    try {
      const res = await fetch(`http://localhost:5000/skills/update/${childId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          completed_ids: Array.from(selected),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Skill progress saved successfully!");
        setLastUpdated(new Date().toLocaleString());
      } else {
        setError(data.message || "Failed to save progress.");
      }
    } catch (err) {
      setError("Server error while saving progress.");
    }
  };

  const groupedMilestones = milestones.reduce((acc, curr) => {
    acc[curr.age_months] = acc[curr.age_months] || [];
    acc[curr.age_months].push(curr);
    return acc;
  }, {});
  

  const overdueCount = milestones.filter(
    (m) =>
      childAgeMonths !== null &&
      parseInt(m.age_months) < childAgeMonths &&
      !selected.has(m.id)
  ).length;

  const dueNowCount = milestones.filter(
    (m) =>
      childAgeMonths !== null &&
      parseInt(m.age_months) === childAgeMonths &&
      !selected.has(m.id)
  ).length;

  const notDueCount = milestones.filter(
    (m) => childAgeMonths !== null && parseInt(m.age_months) > childAgeMonths
  ).length;

  const completedCount = selected.size;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        🧠 Skill Development Tracker
      </Typography>

      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Child ID"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={fetchMilestones}>
          Fetch Milestones
        </Button>
      </Box>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}
      {message && <Alert severity="success">{message}</Alert>}

      {milestones.length > 0 && (
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography variant="body1" gutterBottom>
            ✅ {selected.size} of {milestones.length} milestones completed
          </Typography>
          {lastUpdated && (
            <Typography variant="caption" color="textSecondary">
              Last Updated: {lastUpdated}
            </Typography>
          )}
          

          {childAgeMonths !== null && (overdueCount > 0 || dueNowCount > 0) && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              There are skills that are due or overdue based on the child's age.
            </Alert>
          )}

          {Object.entries(groupedMilestones).map(([age, group]) => {
            const groupAge = parseInt(age);
            //const isGroupDue = childAgeMonths !== null && groupAge <= childAgeMonths;
            const isGroupOverdue = group.some(
              (m) =>
                childAgeMonths !== null &&
                m.age_months < childAgeMonths &&
                !selected.has(m.id)
            );
            const isGroupDueNow = group.some(
              (m) =>
                childAgeMonths !== null &&
                m.age_months === childAgeMonths &&
                !selected.has(m.id)
            );
            return (
              <Accordion
                key={age}
                sx={{
                  my: 1,
                  border: isGroupOverdue
                    ? "2px solid red"
                    : isGroupDueNow
                    ? "2px solid orange"
                    : "1px solid #ccc",
                  bgcolor: isGroupOverdue
                    ? "#ffe6e6"
                    : isGroupDueNow
                    ? "#fff8e1"
                    : "inherit",
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1">{age} Months</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  {group.map((m) => {

                    const isOverdue = childAgeMonths !== null && m.age_months < childAgeMonths && !selected.has(m.id);
                    const isDueNow = childAgeMonths !== null && m.age_months === childAgeMonths && !selected.has(m.id);
                    const isDueOrOverdue = isOverdue || isDueNow;

                                

                    
                    
                    const textColor = isDueOrOverdue ? "error.main" : "textPrimary";
                    const fontWeight = isDueOrOverdue ? "bold" : "normal";
                    

                    return (
                      <Box key={m.id}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selected.has(m.id)}
                              onChange={() => handleToggle(m.id)}
                            />
                          }
                          label={
                            <Typography color={textColor} fontWeight={fontWeight}>
                              {m.category} - {m.description}
                            </Typography>
                          }
                        />
                        <Divider />
                      </Box>
                    );
                  })}
                </AccordionDetails>
              </Accordion>
            );
          })}

          <Button
            variant="contained"
            color="success"
            sx={{ mt: 2 }}
            onClick={handleSubmit}
          >
            Save Progress
          </Button>
        </Paper>
      )}
    </Box>
  );
};

export default SkillTracker;

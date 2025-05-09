import React, { useState } from "react";
import {
  Box, Typography, TextField, Button, Paper, Divider, Alert, Accordion,
  AccordionSummary, AccordionDetails, CircularProgress
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const SkillStatus = () => {
  const [childId, setChildId] = useState("");
  const [milestones, setMilestones] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [childAgeMonths, setChildAgeMonths] = useState(null);

  const fetchMilestones = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`http://localhost:5000/skills/${childId}`);
      const data = await res.json();
      if (res.ok) {
        const completedIds = new Set(data.milestones.filter(m => m.completed).map(m => m.id));
        setMilestones(data.milestones);
        setSelected(completedIds);
        if (data.date_of_birth) {
          const dob = new Date(data.date_of_birth);
          const today = new Date();
          const months = (today.getFullYear() - dob.getFullYear()) * 12 + (today.getMonth() - dob.getMonth());
          setChildAgeMonths(months);
        }
      } else {
        setError(data.message || "Failed to fetch.");
      }
    } catch {
      setError("Server error.");
    } finally {
      setLoading(false);
    }
  };

  const grouped = milestones.reduce((acc, m) => {
    acc[m.age_months] = acc[m.age_months] || [];
    acc[m.age_months].push(m);
    return acc;
  }, {});

  return (
    <Box>
      <Typography variant="h5" gutterBottom>📊 Skill Progress Overview</Typography>
      <Box display="flex" gap={2} mb={2}>
        <TextField label="Child ID" value={childId} onChange={(e) => setChildId(e.target.value)} fullWidth />
        <Button variant="contained" onClick={fetchMilestones}>Fetch</Button>
      </Box>

      {loading && <CircularProgress />}
      {error && <Alert severity="error">{error}</Alert>}

      {milestones.length > 0 && (
        <Paper sx={{ p: 2 }}>
          <Typography variant="body1" gutterBottom>
            ✅ {selected.size} of {milestones.length} milestones completed
          </Typography>
          {Object.entries(grouped).map(([age, group]) => (
            <Accordion key={age}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>{age} Months</Typography>
              </AccordionSummary>
              <AccordionDetails>
                {group.map((m) => {
                  const isOverdue = childAgeMonths !== null && m.age_months < childAgeMonths && !selected.has(m.id);
                  const isDueNow = childAgeMonths !== null && m.age_months === childAgeMonths && !selected.has(m.id);
                  const textColor = isOverdue || isDueNow ? "error.main" : "text.primary";
                  const fontWeight = isOverdue || isDueNow ? "bold" : "normal";
                  return (
                    <Box key={m.id} mb={1}>
                      <Typography color={textColor} fontWeight={fontWeight}>
                        • {m.category} - {m.description} {selected.has(m.id) && "✅"}
                      </Typography>
                      <Divider />
                    </Box>
                  );
                })}
              </AccordionDetails>
            </Accordion>
          ))}
        </Paper>
      )}
    </Box>
  );
};

export default SkillStatus;

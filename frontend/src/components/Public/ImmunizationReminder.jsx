// src/components/Public/ImmunizationReminder.jsx

import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  TextField,
  Paper,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
  Stack,
} from "@mui/material";
import VaccinesIcon from "@mui/icons-material/Vaccines";

const ImmunizationReminder = () => {
  const [childId, setChildId] = useState("");
  const [vaccines, setVaccines] = useState([]);
  const [error, setError] = useState("");

  const fetchVaccines = async () => {
    setError("");
    setVaccines([]);

    if (!childId.trim()) {
      setError("Please enter a valid Child ID.");
      return;
    }

    try {
      const res = await fetch(`http://localhost:5000/immunization/${childId}`);
      const data = await res.json();
      if (res.ok) {
        setVaccines(data);
      } else {
        setError(data.message || "Failed to fetch immunization schedule.");
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    }
  };

  const getUrgencyColor = (weeks) => {
    if (weeks <= 1) return "error";
    if (weeks <= 4) return "warning";
    return "success";
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Immunization Reminder
      </Typography>

      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Child ID"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
          fullWidth
        />
        <Button variant="contained" onClick={fetchVaccines}>
          Show Upcoming Vaccines
        </Button>
      </Box>

      {error && <Typography color="error">{error}</Typography>}

      {vaccines.length > 0 && (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Upcoming Vaccinations
          </Typography>
          <List>
            {vaccines.map((vaccine, idx) => (
              <React.Fragment key={idx}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <VaccinesIcon color="primary" />
                        <Typography variant="subtitle1" fontWeight={600}>
                          {vaccine.name || "Unnamed Vaccine"}
                        </Typography>
                        {vaccine.weeks !==undefined && (
                          <Chip
                            size="small"
                            label={`Due in ${vaccine.weeks} weeks`}
                            color={getUrgencyColor(vaccine.weeks)}
                          />
                        )}
                        
                      </Stack>
                    }
                    secondary={
                      <>
                        <Typography variant="body2">{vaccine.details || "No details available"}</Typography>
                        <Typography variant="caption">Age Group: {vaccine.agegroup|| "Not Specified"}</Typography>
                      </>
                    }
                  />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
};

export default ImmunizationReminder;

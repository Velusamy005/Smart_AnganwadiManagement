import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Divider,
  Grid,
  Card,
  CardContent,
  TextField,
  Chip,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Link,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import FeedbackIcon from "@mui/icons-material/Feedback";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EmojiFoodBeverageIcon from "@mui/icons-material/EmojiFoodBeverage";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import ExtensionIcon from "@mui/icons-material/Extension";
import { CenterFocusStrong } from "@mui/icons-material";

const RecentHappenings = () => {
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/stats")
      .then((res) => {
        setStats({
          totalChildren: res.data.total_children,
          feedbacks: res.data.recent_feedback,
          foodChart: res.data.food_chart,
          mindGames: res.data.mind_games,
        });
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredFeedbacks = stats?.feedbacks?.filter((fb) =>
    fb.child_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ backgroundColor: "#0000", p: 3 , width: '100%', mt: -2 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        🌟 What's Happening in this Week?
      </Typography>
      <Divider sx={{ mb: 2 }} />

    <Grid container spacing={5}>
       

        

        {/* Weekly Food Chart and Mind Games */}
        {/* Weekly Activities - Full Width */}
        <Grid item xs={6}>
          <Card elevation={6} sx={{ borderRadius: 3, backgroundColor: "#000080 " ,width: '140%' }}>
          <CardContent>
      <Typography variant="h6" gutterBottom sx={{color:"#FFFFFF"}} >
        <EmojiFoodBeverageIcon sx={{ mr: 1 ,color:"#ffff"}} />
        Weekly Activities 🍽️🎮
      </Typography>

      {stats?.foodChart
        ?.filter((entry) => !entry.toLowerCase().startsWith("sunday"))
        .map((entry, idx) => {
          const [day, menu] = entry.split(":");
          return (
            <Accordion key={idx} sx={{ backgroundColor: "#FFFFFF" }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography fontWeight="bold">{day.trim()}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography sx={{ display: "flex", alignItems: "center" }}>
                      <RestaurantIcon color="warning" sx={{ mr: 1 }} />
                      <strong>Menu:</strong> {menu.trim()}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography sx={{ display: "flex", alignItems: "center" }}>
                      <ExtensionIcon color="success" sx={{ mr: 1 }} />
                      <strong>Mind Game:</strong>{" "}
                      {stats.mindGames && stats.mindGames[idx % stats.mindGames.length]}
                    </Typography>
                  </Grid>
                </Grid>
              </AccordionDetails>
            </Accordion>
          );
        })}
    </CardContent>
  </Card>
</Grid>

{/* Three Cards in One Row, Equal Spacing */}
<Grid item xs={12} container spacing={11}>
  <Grid item xs={12} md={4}>
    <Card elevation={4} sx={{ borderRadius: 3 ,backgroundColor: "#353E43" ,color:"#ffff" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <FeedbackIcon sx={{ mr: 1 }} />
          Parent Feedbacks 💬
        </Typography>

        <TextField
          fullWidth
          label="Search by Child Name"
          variant="outlined"
          color="#FFFF00"
          size="small"
          sx={{ my: 2 , input: { color: "#FFFFFF" },
          label: { color: "#FFFFFF" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#FFFFFF" },
            "&:hover fieldset": { borderColor: "#FFFFFF" },
            "&.Mui-focused fieldset": { borderColor: "#FFFFFF" },}}}
          InputLabelProps={{ style: { color: "#FFFFFF" } }}  
          onChange={(e) => setSearch(e.target.value)}
        />

        <Box sx={{ maxHeight: 300, overflowY: "auto", pr: 1 }}>
          {filteredFeedbacks?.length > 0 ? (
            filteredFeedbacks.map((fb, index) => (
              <Paper
                key={index}
                elevation={2}
                sx={{
                  p: 2,
                  mb: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {fb.child_name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {fb.message}
                  </Typography>
                </Box>
                <Chip
                  icon={<CalendarMonthIcon />}
                  label={new Date(fb.submitted).toLocaleDateString()}
                  color="info"
                  sx={{ ml: 2 }}
                />
              </Paper>
            ))
          ) : (
            <Typography>No feedback found.</Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  </Grid>

  <Grid item xs={12} md={4}>
    <Card elevation={4} sx={{ borderRadius: 3 ,backgroundColor: "#353E43" }}>
    <CardContent sx={{ textAlign: "center" }}>
        <Typography variant="h6" gutterBottom sx={{color:"#FFFF"}}>
          🧒 Total Children Registered
        </Typography>
        {stats?.totalChildren !== undefined ? (
          <Typography variant="h2" color="#FFFFFF" >
            {stats.totalChildren}
          </Typography>
        ) : (
          <Typography>Loading...</Typography>
        )}
      </CardContent>
    </Card>
  </Grid>

  <Grid item xs={12} md={4}>
    <Card elevation={4} sx={{ borderRadius: 3 ,backgroundColor: "#353E43" }}>
      <CardContent>
        <Typography variant="h6" gutterBottom sx={{color:"#FFFFFF"}}>
          📚 Official ICDS Resources
        </Typography>
        <ul style={{ paddingLeft: 20 }}>
          <li>
            <Link
              href="https://icds.tn.gov.in/icdstn/noon_meal.html"
              target="_blank"
              rel="noopener"
              underline="hover"
            >
              Tamil Nadu Weekly Food Chart
            </Link>
          </li>
          <li>
            <Link
              href="https://icds.tn.gov.in/icdstn/education.html"
              target="_blank"
              rel="noopener"
              underline="hover"
            >
              ECCE & Aadi Paadi Vilaiyadu Curriculum
            </Link>
          </li>
        </ul>
      </CardContent>
    </Card>
  </Grid>
</Grid>
</Grid>


    </Box>
  );
};

export default RecentHappenings;

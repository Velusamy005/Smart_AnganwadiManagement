
import React, { useState } from "react";
// import image from "../../../public/assets/Welcome.png";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Button,
  CssBaseline,
  Card,
  CardContent,
  SliderMarkLabel,
} from "@mui/material";
import {
  ShowChart as ShowChartIcon,
  EventNote as EventNoteIcon,
  Feedback as FeedbackIcon,
  Vaccines as VaccinesIcon,
  StackedLineChart,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import GrowthStatus from "./GrowthStatus";
import RecentHappenings from "./RecentHappenings";
import Feedback from "./Feedback";
import ImmunizationReminder from "./ImmunizationReminder";
import SkillStatus from "./SkillStatus";

const PublicDashboard = () => {
  const [selectedSection, setSelectedSection] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("publicUserEmail");
    navigate("/");
  };

  const renderSection = () => {
    switch (selectedSection) {
      case "GrowthStatus":
        return <GrowthStatus />;
      case "RecentHappenings":
        return <RecentHappenings />;
      case "Feedback":
        return <Feedback />;
      case "Immunization":
        return <ImmunizationReminder />;
      case "SkillStatus":
        return <SkillStatus />;
      default:
        return (
          <Card
          style={{ backgroundColor: '#00FFFF', minHeight: '500vh', padding: '20px' }}
          >
            <CardContent >
              <Typography variant="h4" gutterBottom >
                👋 Welcome to the Public Dashboard
              </Typography>
              <Typography variant="body1" paragraph>
                This portal provides an overview of your child's growth, attendance, immunizations, and a space to share feedback or grievances.
              </Typography>
              <Typography variant="body1">
                Use the menu on the left to get started!
              </Typography>
              {/* <Box sx={{ flex: 1 }}>
            <img src={image} alt="Welcome" style={{ maxWidth: "100%", height: "auto" }} />
          </Box> */}
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar position="fixed" sx={{ zIndex: 1201, backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" noWrap>
            Public Dashboard
          </Typography>
          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Paper
        elevation={3}
        sx={{
          width: 250,
          padding: 2,
          pt: 10,
          boxSizing: "border-box",
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          bgcolor: "#FFFF00",
          
        }}
      >
        <Divider sx={{ mb: 2 }} />
        <List>
          <ListItem disablePadding>
            <ListItemButton
              selected={selectedSection === "GrowthStatus"}
              onClick={() => setSelectedSection("GrowthStatus")}
            >
              <ListItemIcon><ShowChartIcon /></ListItemIcon>
              <ListItemText primary="Child Growth Status" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              selected={selectedSection === "RecentHappenings"}
              onClick={() => setSelectedSection("RecentHappenings")}
            >
              <ListItemIcon><EventNoteIcon /></ListItemIcon>
              <ListItemText primary="Weekly Center Highlights" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              selected={selectedSection === "Feedback"}
              onClick={() => setSelectedSection("Feedback")}
            >
              <ListItemIcon><FeedbackIcon /></ListItemIcon>
              <ListItemText primary="Feedback / Grievances" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              selected={selectedSection === "Immunization"}
              onClick={() => setSelectedSection("Immunization")}
            >
              <ListItemIcon><VaccinesIcon /></ListItemIcon>
              <ListItemText primary="Immunization Reminder" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              selected={selectedSection === "SkillStatus"}
              onClick={() => setSelectedSection("SkillStatus")}
            >
              <ListItemIcon><StackedLineChart /></ListItemIcon>
              <ListItemText primary="SkillStatus" />
            </ListItemButton>
          </ListItem>
        </List>
      </Paper>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          padding: 4,
          pl: "280px",
          pt: "100px",
          bgcolor: "#00FFFF",
          width: "100%",
        }}
      >
        {renderSection()}
      </Box>
    </Box>
  );
};

export default PublicDashboard;

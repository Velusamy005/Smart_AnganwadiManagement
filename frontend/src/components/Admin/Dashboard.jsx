import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Divider,
  Toolbar,
  AppBar,
  CssBaseline,
  Button,
  Card,
  CardContent,
  ListItemIcon,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import ChildEntry from "./ChildEntry";
import GrowthMeasurement from "./GrowthMeasurement";
import Attendance from "./Attendance";
import FaceAttendance from "./FaceAttendance";
import SkillTracker from "./SkillTracker";

// Icons
import ChildCareIcon from "@mui/icons-material/ChildCare";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import FaceIcon from "@mui/icons-material/Face";
import PsychologyIcon from "@mui/icons-material/Psychology";

const drawerWidth = 240;

const Dashboard = () => {
  const [selectedSection, setSelectedSection] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("publicUserEmail");
    navigate("/");
  };

  const renderSection = () => {
    switch (selectedSection) {
      case "ChildEntry":
        return <ChildEntry />;
      case "GrowthMeasurement":
        return <GrowthMeasurement />;
      case "Attendance":
        return <Attendance />;
      case "SmartAttendance":
        return <FaceAttendance />;
      case "SkillTracker":
        return <SkillTracker />;
      default:
        return (
          <Card
            sx={{
              maxWidth: 600,
              mx: "auto",
              mt: 4,
              boxShadow: 4,
              borderRadius: 2,
              backgroundColor: "#ffffff",
            }}
          >
            <CardContent>
              <Typography variant="h4" gutterBottom sx={{ color: "#1E293B" }}>
                Welcome, Admin!
              </Typography>
              <Typography variant="body1" sx={{ color: "#4B5563" }}>
                Select an option from the sidebar to manage child records,
                growth, and attendance.
              </Typography>
            </CardContent>
          </Card>
        );
    }
  };

  const sections = [
    { label: "Child Entry Details", key: "ChildEntry", icon: <ChildCareIcon /> },
    { label: "Growth Measurement", key: "GrowthMeasurement", icon: <MonitorWeightIcon /> },
    { label: "Attendance", key: "Attendance", icon: <EventAvailableIcon /> },
    { label: "Smart Attendance", key: "SmartAttendance", icon: <FaceIcon /> },
    { label: "Skill Tracker", key: "SkillTracker", icon: <PsychologyIcon /> },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/* Top AppBar */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: 1201,
          backgroundColor: "#1E293B",
          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Admin Dashboard
          </Typography>
          <Button
            onClick={handleLogout}
            sx={{
              backgroundColor: "#10B981",
              color: "#fff",
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#059669",
              },
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#111827",
            color: "#E5E7EB",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto", paddingTop: 1 }}>
          <List>
            {sections.map(({ label, key, icon }) => (
              <ListItem key={key} disablePadding>
                <ListItemButton
                  selected={selectedSection === key}
                  onClick={() => setSelectedSection(key)}
                  sx={{
                    color: selectedSection === key ? "#1E3A8A" : "#E5E7EB",
                    "&.Mui-selected": {
                      backgroundColor: "#E0F2FE",
                      borderLeft: "4px solid #0EA5E9",
                    },
                    "&:hover": {
                      backgroundColor: "#374151",
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: selectedSection === key ? "#1E3A8A" : "#9CA3AF" }}>
                    {icon}
                  </ListItemIcon>
                  <ListItemText primary={label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider sx={{ backgroundColor: "#334155" }} />
        </Box>
      </Drawer>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#F9FAFB",
          p: 3,
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        {renderSection()}
      </Box>
    </Box>
  );
};

export default Dashboard;


import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  useMediaQuery,
} from "@mui/material";
import {
  Login,
  HowToReg,
  AdminPanelSettings,
  PeopleAlt,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import ImageSlider from "../components/Shared/ImageSlider"; // ✅ Reusable slider

const Home = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

 
  return (
    <Box sx={{ backgroundColor: "#f5f5f5", pb: 6,backgroundColor: "#00FFFF" }}>
      {/* ✅ Reusable ImageSlider — only on Home */}
      <ImageSlider />

      {/* Welcome Section
      <Container sx={{ textAlign: "center", mt: 6 , }}>
        <Typography variant="h4" fontWeight={600} gutterBottom>
          Welcome to the Child Growth Monitoring Portal
        </Typography>
        <Typography variant="body1" sx={{ mb: 5 }}>
          A digital initiative to monitor children's health, nutrition, and attendance.
        </Typography>

        
      </Container> */}
    </Box>
  );
};

export default Home;

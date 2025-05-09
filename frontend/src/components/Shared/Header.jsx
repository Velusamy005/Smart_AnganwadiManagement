import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Button, Box , Grid, IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { ArrowBackIos, ArrowForwardIos } from "@mui/icons-material";
import logo from "../../assets/logo2.png";
import ImageSlider from "./ImageSlider";


const CustomAppBar = styled(AppBar)({
  backgroundColor: "#da6521",
  color: "#333",
  boxShadow: "none",
  padding: "5px 50px",
});

const NavButton = styled(Button)({
  color: "#fff",
  textTransform: "capitalize",
  fontSize: "16px",
  margin: "0 15px",
  
  "&:hover": {
    color: "black",
  },
});





const AuthButton = styled(Button)({
  backgroundColor: "#ADD8E6",
  color: "black",
  textTransform: "capitalize",
  fontSize: "14px",
  borderRadius: "6px",
  padding: "6px 16px",
  marginLeft: "50px",
  "&:hover": {
    backgroundColor: "#87CEEB",
  },
});

const AuthButtonsContainer = styled(Grid)({
  display: "flex",
  justifyContent: "flex-end",
  gap: "10px",
});

const ButtonContainer = styled("div")({
  position: "absolute",
  top: "50%",
  width: "100%",
  display: "flex",
  justifyContent: "space-between",
  transform: "translateY(-50%)",
  padding: "0 20px",
});


const Header = () => {
  const navigate = useNavigate();

  return (
    <CustomAppBar position="static">
      <Toolbar>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          width="100%"
        >
          {/* Logo - Left */}
          <Box display="flex" alignItems="center">
            <img src={logo} alt="Logo" style={{ height: "35px" }} />
          </Box>

          {/* Nav Buttons - Center */}
          <Box display="flex" justifyContent="flex-start" ml={-65}>
            {["Home", "Service", "Roles & Responsibilities"].map((text) => (
              <NavButton
                key={text}
                onClick={() => {
                  if (text === "Home") navigate("/");
                  else if (text === "Service") navigate("/service");
                  else if (text === "Roles & Responsibilities") navigate("/contact");
                }}
              >
                {text}
              </NavButton>
            ))}
          </Box>

          {/* Login/Signup - Right */}
          <Box display="flex" justifyContent="flex-end">
            <AuthButton onClick={() => navigate("/login")}>Login</AuthButton>
            <AuthButton onClick={() => navigate("/signup")}>Signup</AuthButton>
          </Box>
        </Box>
      </Toolbar>
    </CustomAppBar>
  );
};

export default Header;
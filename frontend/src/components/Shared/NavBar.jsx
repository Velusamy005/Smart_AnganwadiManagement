import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Radio,
  RadioGroup,
  FormControlLabel,
  Typography,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NavBar = () => {
  const [openLogin, setOpenLogin] = useState(false);
  const [openSignup, setOpenSignup] = useState(false);
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  const handleLoginClick = () => {
    setRole('');
    setOpenLogin(true);
  };
  const handleSignupClick = () => {
    setRole('');
    setOpenSignup(true);
  };

  const handleRoleSelect = (e) => setRole(e.target.value);

  const handleLoginProceed = () => {
    if (role === 'Admin') navigate('/admin-login');
    else if (role === 'Public') navigate('/public-login');
    setOpenLogin(false);
  };

  const handleSignupProceed = () => {
    if (role === 'Admin') navigate('/admin-signup');
    else if (role === 'Public') navigate('/public-signup');
    setOpenSignup(false);
  };

  return (
    <>
      {/* AppBar Nav */}
      <AppBar position="static" sx={{ backgroundColor: '#1E293B' }}>
        <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {/* Left Nav */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button sx={{ color: '#fff', textTransform: 'none' }}>Home</Button>
            <Button sx={{ color: '#fff', textTransform: 'none' }}>Services</Button>
            <Button sx={{ color: '#fff', textTransform: 'none' }}>Roles & Responsibilities</Button>
          </Box>

          {/* Right Auth */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={handleLoginClick}
              sx={{
                backgroundColor: '#3B82F6',
                color: '#fff',
                '&:hover': { backgroundColor: '#2563EB' },
                textTransform: 'none',
              }}
            >
              Login
            </Button>
            <Button
              onClick={handleSignupClick}
              sx={{
                backgroundColor: '#10B981',
                color: '#fff',
                '&:hover': { backgroundColor: '#059669' },
                textTransform: 'none',
              }}
            >
              Sign Up
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Login Role Dialog */}
      <Dialog open={openLogin} onClose={() => setOpenLogin(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Select Role for Login</DialogTitle>
        <DialogContent>
          <RadioGroup onChange={handleRoleSelect} value={role}>
            <FormControlLabel value="Admin" control={<Radio />} label="Admin" />
            <FormControlLabel value="Public" control={<Radio />} label="Public" />
          </RadioGroup>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenLogin(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleLoginProceed}
            disabled={!role}
            sx={{ backgroundColor: '#3B82F6' }}
          >
            Proceed
          </Button>
        </DialogActions>
      </Dialog>

      {/* Signup Role Dialog */}
      <Dialog open={openSignup} onClose={() => setOpenSignup(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Select Role for Sign Up</DialogTitle>
        <DialogContent>
          <RadioGroup onChange={handleRoleSelect} value={role}>
            <FormControlLabel value="Admin" control={<Radio />} label="Admin" />
            <FormControlLabel value="Public" control={<Radio />} label="Public" />
          </RadioGroup>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenSignup(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSignupProceed}
            disabled={!role}
            sx={{ backgroundColor: '#10B981' }}
          >
            Proceed
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default NavBar;

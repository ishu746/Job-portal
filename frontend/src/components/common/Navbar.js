import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Menu,
  MenuItem,
  Avatar,
  IconButton,
  Badge,
  Tooltip,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import {
  AccountCircle,
  Work,
  Notifications,
  Menu as MenuIcon,
  Close
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
  const { user, logout, hasRole } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    handleClose();
  };

  const getDashboardLink = () => {
    if (hasRole('ROLE_EMPLOYER')) {
      return '/employer/dashboard';
    } else if (hasRole('ROLE_JOB_SEEKER')) {
      return '/jobseeker/dashboard';
    }
    return '/';
  };

  // Use stored avatar if available (fallback to initials)
  const localAvatar = typeof window !== 'undefined' ? localStorage.getItem('avatarDataUrl') : null;

  const navItems = (
    <>
      <Button color="inherit" component={Link} to="/" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Home
      </Button>
      <Button color="inherit" component={Link} to="/jobs" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Find Jobs
      </Button>
      <Button color="inherit" component={Link} to="/pages" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Pages
      </Button>
      <Button color="inherit" component={Link} to="/company" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Company
      </Button>
      <Button color="inherit" component={Link} to="/blog" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Blog
      </Button>
      <Button color="inherit" component={Link} to="/contact" sx={{ mx: 1.25, color: '#05323a', fontWeight: 600 }}>
        Contact
      </Button>
      {user && (
        <>
          <Button color="inherit" component={Link} to={getDashboardLink()} sx={{ mx: 1.25, color: '#05323a' }}>
            Dashboard
          </Button>
        </>
      )}
    </>
  );

  return (
    <AppBar position="sticky" elevation={2}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', py: 1, px: { xs: 2, md: 4 } }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }} onClick={() => navigate('/')}>
          <Box sx={{
            width: 44,
            height: 44,
            borderRadius: 2,
            background: 'linear-gradient(180deg, #06b6d4 0%, #0ea5a4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 800,
            fontSize: 18
          }}>J</Box>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 800,
              color: '#05323a',
              ml: 0.5,
              letterSpacing: '-0.5px'
            }}
          >
            JOBES
          </Typography>
        </Box>

        {/* Desktop Navigation - centered */}
        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
            {navItems}
          </Box>
        )}

        {/* Right Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Notifications */}
          {user && (
            <Tooltip title="Notifications">
              <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}>
                <Badge badgeContent={2} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
            </Tooltip>
          )}

          {/* Auth Menu */}
          {user ? (
            <>
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
                color="inherit"
                sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.15)' } }}
              >
                <Avatar
                  src={localAvatar || user?.avatarUrl}
                  sx={{
                    width: 36,
                    height: 36,
                      bgcolor: 'rgba(0,0,0,0.04)',
                      color: 'white',
                      fontWeight: 600,
                      border: '2px solid rgba(255,255,255,0.12)'
                  }}
                >
                  {!localAvatar && !user?.avatarUrl && user.firstName?.charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                keepMounted
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                <MenuItem onClick={handleClose} component={Link} to="/profile">
                  <AccountCircle sx={{ mr: 1 }} /> Profile
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Notifications sx={{ mr: 1 }} /> Notifications
                </MenuItem>
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login" sx={{ mx: 0.5, color: '#05323a' }}>
                Sign In
              </Button>
              <Button
                variant="contained"
                component={Link}
                to="/register"
                sx={{
                  ml: 1,
                  bgcolor: 'linear-gradient(90deg, #06b6d4 0%, #0ea5a4 100%)',
                  color: 'white',
                  '&:hover': { boxShadow: '0 8px 20px rgba(6,182,212,0.18)' }
                }}
              >
                Post Job
              </Button>
            </>
          )}

          {/* Mobile Menu */}
          {isMobile && (
            <IconButton
              color="inherit"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              sx={{ ml: 1 }}
            >
              {mobileMenuOpen ? <Close /> : <MenuIcon />}
            </IconButton>
          )}
        </Box>
      </Toolbar>

      {/* Mobile Menu */}
      {isMobile && mobileMenuOpen && (
        <Box sx={{ bgcolor: 'rgba(0,0,0,0.1)', p: 2 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {navItems}
          </Box>
        </Box>
      )}
    </AppBar>
  );
};

export default Navbar;

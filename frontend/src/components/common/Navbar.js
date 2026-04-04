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
  useTheme,
  Divider
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import {
  AccountCircle,
  Work,
  Notifications,
  Menu as MenuIcon,
  Close,
  Settings,
  Logout as LogoutIcon,
  Dashboard,
  Brightness7,
  Brightness4
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { useThemeMode } from '../../contexts/ThemeContext';

const Navbar = () => {
  const { user, logout, hasRole } = useAuth();
  const { isDarkMode, toggleMode } = useThemeMode();
  const navigate = useNavigate();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  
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
      <Button
        color="inherit"
        component={Link}
        to="/"
        sx={{
          mx: 1.25,
          color: '#05323a',
          fontWeight: 700,
          fontSize: '0.95rem',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: -2,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease',
            transformOrigin: 'right'
          },
          '&:hover::after': {
            transform: 'scaleX(1)',
            transformOrigin: 'left'
          }
        }}
      >
        Home
      </Button>
      <Button
        color="inherit"
        component={Link}
        to="/jobs"
        sx={{
          mx: 1.25,
          color: '#05323a',
          fontWeight: 700,
          fontSize: '0.95rem',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: -2,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease',
            transformOrigin: 'right'
          },
          '&:hover::after': {
            transform: 'scaleX(1)',
            transformOrigin: 'left'
          }
        }}
      >
        Find Jobs
      </Button>

      <Button
        color="inherit"
        component={Link}
        to="/company"
        sx={{
          mx: 1.25,
          color: '#05323a',
          fontWeight: 700,
          fontSize: '0.95rem',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: -2,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease',
            transformOrigin: 'right'
          },
          '&:hover::after': {
            transform: 'scaleX(1)',
            transformOrigin: 'left'
          }
        }}
      >
        About Us
      </Button>
      <Button
        color="inherit"
        component={Link}
        to="/contact"
        sx={{
          mx: 1.25,
          color: '#05323a',
          fontWeight: 700,
          fontSize: '0.95rem',
          position: 'relative',
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: -2,
            left: 0,
            right: 0,
            height: 2,
            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease',
            transformOrigin: 'right'
          },
          '&:hover::after': {
            transform: 'scaleX(1)',
            transformOrigin: 'left'
          }
        }}
      >
        Contact Us
      </Button>
      {user && (
        <Button
          color="inherit"
          component={Link}
          to={getDashboardLink()}
          sx={{
            mx: 1.25,
            color: '#05323a',
            fontWeight: 700,
            fontSize: '0.95rem',
            position: 'relative',
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: -2,
              left: 0,
              right: 0,
              height: 2,
              background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
              transform: 'scaleX(0)',
              transition: 'transform 0.3s ease',
              transformOrigin: 'right'
            },
            '&:hover::after': {
              transform: 'scaleX(1)',
              transformOrigin: 'left'
            }
          }}
        >
          Dashboard
        </Button>
      )}
    </>
  );

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        background: 'linear-gradient(180deg, #ffffff 0%, #f9fafb 100%)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        backdropFilter: 'blur(10px)',
        backgroundClip: 'border-box'
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          py: 1.5,
          px: { xs: 2, md: 4 },
          minHeight: 64
        }}
      >
        {/* Logo */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            cursor: 'pointer',
            transition: 'transform 0.3s ease',
            '&:hover': {
              transform: 'scale(1.02)'
            }
          }}
          onClick={() => navigate('/')}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              background: 'linear-gradient(135deg, #06b6d4 0%, #ff7a00 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 900,
              fontSize: 20,
              boxShadow: '0 8px 20px rgba(6, 182, 212, 0.2)',
              transition: 'all 0.3s ease',
              '&:hover': {
                boxShadow: '0 12px 30px rgba(6, 182, 212, 0.3)',
                transform: 'translateY(-2px)'
              }
            }}
          >
            J
          </Box>
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 900,
              background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.5px',
              fontSize: '1.3rem'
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
          {/* Dark Mode Toggle */}
          <Tooltip title={isDarkMode ? "Light mode" : "Dark mode"}>
            <IconButton
              onClick={toggleMode}
              sx={{
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.1)',
                  color: 'primary.main'
                }
              }}
            >
              {isDarkMode ? (
                <Brightness7 sx={{ color: '#fbbf24' }} />
              ) : (
                <Brightness4 sx={{ color: '#06b6d4' }} />
              )}
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          {user && (
            <Tooltip title="Notifications">
              <IconButton
                color="inherit"
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                    transform: 'scale(1.1)'
                  }
                }}
              >
                <Badge badgeContent={2} color="error" overlap="circular">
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
                sx={{
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    bgcolor: 'rgba(6, 182, 212, 0.1)'
                  }
                }}
              >
                <Avatar
                  src={localAvatar || user?.avatarUrl}
                  sx={{
                    width: 36,
                    height: 36,
                    bgcolor: 'linear-gradient(135deg, #06b6d4 0%, #ff7a00 100%)',
                    color: 'white',
                    fontWeight: 700,
                    border: '2px solid rgba(255,255,255)',
                    boxShadow: '0 4px 12px rgba(6, 182, 212, 0.15)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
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
                PaperProps={{
                  sx: {
                    mt: 1.5,
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
                    borderRadius: 2,
                    border: '1px solid rgba(0, 0, 0, 0.08)'
                  }
                }}
              >
                <MenuItem
                  onClick={handleClose}
                  component={Link}
                  to="/profile"
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(6, 182, 212, 0.1)',
                      color: 'primary.main'
                    }
                  }}
                >
                  <AccountCircle sx={{ mr: 1.5, color: 'primary.main' }} />
                  <Typography fontWeight={600}>Profile</Typography>
                </MenuItem>
                <MenuItem
                  onClick={handleClose}
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(6, 182, 212, 0.1)',
                      color: 'primary.main'
                    }
                  }}
                >
                  <Notifications sx={{ mr: 1.5, color: 'info.main' }} />
                  <Typography fontWeight={600}>Notifications</Typography>
                </MenuItem>
                <MenuItem
                  onClick={handleClose}
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(6, 182, 212, 0.1)',
                      color: 'primary.main'
                    }
                  }}
                >
                  <Settings sx={{ mr: 1.5, color: 'action.active' }} />
                  <Typography fontWeight={600}>Settings</Typography>
                </MenuItem>
                <Divider sx={{ my: 0.5 }} />
                <MenuItem
                  onClick={handleLogout}
                  sx={{
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      bgcolor: 'rgba(239, 68, 68, 0.1)',
                      color: 'error.main'
                    }
                  }}
                >
                  <LogoutIcon sx={{ mr: 1.5, color: 'error.main' }} />
                  <Typography fontWeight={600}>Logout</Typography>
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                color="inherit"
                component={Link}
                to="/login"
                sx={{
                  mx: 0.5,
                  color: '#05323a',
                  fontWeight: 700,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: '#06b6d4'
                  }
                }}
              >
                Sign In
              </Button>
              <Button
                variant="contained"
                component={Link}
                to="/register"
                sx={{
                  ml: 1,
                  background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                  color: 'white',
                  fontWeight: 700,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  borderRadius: 2,
                  px: 2.5,
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    boxShadow: '0 8px 24px rgba(6, 182, 212, 0.3)',
                    transform: 'translateY(-2px)'
                  }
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
              sx={{
                ml: 1,
                color: '#05323a',
                transition: 'all 0.3s ease',
                '&:hover': {
                  color: '#06b6d4'
                }
              }}
            >
              {mobileMenuOpen ? <Close /> : <MenuIcon />}
            </IconButton>
          )}
        </Box>
      </Toolbar>

      {/* Mobile Menu */}
      {isMobile && mobileMenuOpen && (
        <Box
          sx={{
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(0, 0, 0, 0.08)',
            p: 2,
            animation: 'slideDown 0.3s ease-out'
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {navItems}
          </Box>
        </Box>
      )}
    </AppBar>
  );
};

export default Navbar;

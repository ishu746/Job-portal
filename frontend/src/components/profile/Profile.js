import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Grid,
  Avatar,
  Divider,
  Alert,
  Paper,
  Chip,
  Input,
  LinearProgress,
  Tab,
  Tabs,
  Tooltip,
  Fade,
  Slide
} from '@mui/material';
import {
  Edit,
  Save,
  Close,
  CloudUpload,
  Person,
  Work,
  Email,
  Phone,
  EmojiEventsOutlined,
  TrendingUp
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import userService from '../../services/userService';
import LoadingSpinner from '../common/LoadingSpinner';

const Profile = () => {
  const { hasRole } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedTab, setSelectedTab] = useState(0);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    headline: '',
    bio: '',
    skills: '',
    experience: '',
    companyName: '',
    companyDescription: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await userService.getProfile();
      const profileData = response.data;
      setProfile(profileData);
      setFormData({
        firstName: profileData.firstName || '',
        lastName: profileData.lastName || '',
        email: profileData.email || '',
        phoneNumber: profileData.phoneNumber || '',
        headline: profileData.headline || '',
        bio: profileData.bio || '',
        skills: profileData.skills || '',
        experience: profileData.experience || '',
        companyName: profileData.companyName || '',
        companyDescription: profileData.companyDescription || ''
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getProfileCompletion = () => {
    const fields = ['firstName', 'lastName', 'email', 'headline', 'bio', 'skills', 'experience'];
    let completed = 0;
    fields.forEach(field => {
      if (formData[field]) completed++;
    });
    return Math.round((completed / fields.length) * 100);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      console.log('Saving profile with data:', formData);

      const cleanedData = {};
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== '') {
          cleanedData[key] = formData[key];
        }
      });

      console.log('Cleaned data for API:', cleanedData);

      const response = await userService.updateProfile(cleanedData);
      console.log('Profile update success:', response.data);

      setSuccess('Profile updated successfully!');
      setEditing(false);
      await fetchProfile();
    } catch (err) {
      console.error('Profile update error:', err);
      setError(err.response?.data?.message || err.response?.data || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: profile.firstName || '',
      lastName: profile.lastName || '',
      email: profile.email || '',
      phoneNumber: profile.phoneNumber || '',
      headline: profile.headline || '',
      bio: profile.bio || '',
      skills: profile.skills || '',
      experience: profile.experience || '',
      companyName: profile.companyName || '',
      companyDescription: profile.companyDescription || ''
    });
    setEditing(false);
    setError('');
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    const allowedTypes = ['.pdf', '.doc', '.docx'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    if (!allowedTypes.includes(fileExtension)) {
      setError('Only PDF, DOC, and DOCX files are allowed');
      return;
    }

    setUploading(true);
    try {
      const formDataObj = new FormData();
      formDataObj.append('resume', file);

      await userService.uploadResume(formDataObj);
      setSuccess('Resume uploaded successfully!');
      await fetchProfile();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!profile) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">Profile not found</Alert>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        background: 'linear-gradient(180deg, #ffffff 0%, #f8fafb 100%)',
        minHeight: '100vh',
        pt: 2,
        pb: 6
      }}
    >
      <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
        {error && (
          <Fade in={true}>
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: 2,
                border: '1px solid rgba(244, 67, 54, 0.2)',
                boxShadow: '0 4px 20px rgba(244, 67, 54, 0.1)'
              }}
            >
              {error}
            </Alert>
          </Fade>
        )}
        {success && (
          <Fade in={true}>
            <Alert
              severity="success"
              sx={{
                mb: 3,
                borderRadius: 2,
                border: '1px solid rgba(76, 175, 80, 0.2)',
                boxShadow: '0 4px 20px rgba(76, 175, 80, 0.1)'
              }}
            >
              {success}
            </Alert>
          </Fade>
        )}

        {/* Modernized Profile Header */}
        <Slide in={true} direction="down" timeout={500}>
          <Paper
            sx={{
              p: { xs: 3, md: 5 },
              mb: 4,
              background: 'linear-gradient(135deg, #06b6d4 0%, #ff7a00 100%)',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(6, 182, 212, 0.2)',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -50,
                right: -50,
                width: 200,
                height: 200,
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%'
              }
            }}
          >
            <Grid container spacing={3} sx={{ position: 'relative', zIndex: 1 }}>
              <Grid item xs={12} md={10} sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
                {/* Avatar with Upload Overlay */}
                <Box sx={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar
                    sx={{
                      width: { xs: 100, md: 140 },
                      height: { xs: 100, md: 140 },
                      fontSize: { xs: '40px', md: '56px' },
                      border: '5px solid white',
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      fontWeight: 900,
                      boxShadow: '0 12px 30px rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {formData.firstName?.charAt(0).toUpperCase()}
                  </Avatar>
                  <label htmlFor="avatar-upload" style={{ position: 'absolute', right: -4, bottom: -4 }}>
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        if (file.size > 5 * 1024 * 1024) {
                          setError('Image must be less than 5MB');
                          return;
                        }

                        try {
                          setUploading(true);
                          const fd = new FormData();
                          fd.append('avatar', file);

                          await userService.uploadAvatar(fd).then(async (res) => {
                            setSuccess('Avatar uploaded successfully');
                            await fetchProfile();
                          }).catch(async (err) => {
                            console.warn('uploadAvatar failed, falling back to local preview:', err);
                            const reader = new FileReader();
                            reader.onload = () => {
                              localStorage.setItem('avatarDataUrl', reader.result);
                              setSuccess('Avatar set locally (no server endpoint)');
                              fetchProfile();
                              setUploading(false);
                            };
                            reader.readAsDataURL(file);
                          });
                        } catch (err) {
                          console.error('Avatar upload error:', err);
                          setError('Failed to upload avatar');
                        } finally {
                          setUploading(false);
                        }
                      }}
                    />
                    <Tooltip title="Change avatar">
                      <Button
                        component="span"
                        variant="contained"
                        size="small"
                        sx={{
                          minWidth: 0,
                          p: 1.5,
                          bgcolor: 'rgba(255, 255, 255, 0.25)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.3)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            bgcolor: 'rgba(255, 255, 255, 0.35)',
                            transform: 'scale(1.05)'
                          }
                        }}
                      >
                        <CloudUpload sx={{ color: 'white' }} />
                      </Button>
                    </Tooltip>
                  </label>
                </Box>

                {/* Profile Info */}
                <Box sx={{ flex: 1 }}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 900,
                      mb: 1,
                      fontSize: { xs: '1.75rem', md: '2.5rem' },
                      letterSpacing: '-0.5px'
                    }}
                  >
                    {formData.firstName} {formData.lastName}
                  </Typography>

                  {formData.headline && (
                    <Typography
                      variant="h6"
                      sx={{
                        opacity: 0.95,
                        mb: 2,
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        background: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(10px)',
                        padding: '8px 16px',
                        borderRadius: 2,
                        display: 'inline-block'
                      }}
                    >
                      {formData.headline}
                    </Typography>
                  )}

                  {/* Contact Info */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 2 }}>
                    {formData.email && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, opacity: 0.9 }}>
                        <Email sx={{ fontSize: 18 }} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {formData.email}
                        </Typography>
                      </Box>
                    )}
                    {formData.phoneNumber && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, opacity: 0.9 }}>
                        <Phone sx={{ fontSize: 18 }} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {formData.phoneNumber}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* Profile Completion Badge */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 2.5 }}>
                    <Chip
                      icon={<TrendingUp />}
                      label={`${getProfileCompletion()}% Complete`}
                      sx={{
                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        backdropFilter: 'blur(10px)'
                      }}
                    />
                    <LinearProgress
                      variant="determinate"
                      value={getProfileCompletion()}
                      sx={{
                        width: 150,
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        '& .MuiLinearProgress-bar': {
                          borderRadius: 3,
                          background: 'linear-gradient(90deg, #fff 0%, rgba(255, 255, 255, 0.8) 100%)'
                        }
                      }}
                    />
                  </Box>
                </Box>
              </Grid>

              {/* Edit Button */}
              <Grid item xs={12} md={2} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'flex-end' }, alignItems: 'flex-start' }}>
                <Tooltip title={editing ? 'Discard changes' : 'Edit your profile'}>
                  <Button
                    variant="contained"
                    startIcon={editing ? <Close /> : <Edit />}
                    onClick={() => (editing ? handleCancel() : setEditing(true))}
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.25)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                      color: 'white',
                      fontWeight: 700,
                      px: 2.5,
                      py: 1.5,
                      textTransform: 'none',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.35)',
                        transform: 'translateY(-2px)',
                        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.15)'
                      }
                    }}
                  >
                    {editing ? 'Cancel' : 'Edit'}
                  </Button>
                </Tooltip>
              </Grid>
            </Grid>
          </Paper>
        </Slide>

        {/* Modern Tabs */}
        <Slide in={true} direction="up" timeout={700}>
          <Paper
            sx={{
              mb: 4,
              p: 1,
              background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
            }}
          >
            <Tabs
              value={selectedTab}
              onChange={(e, val) => setSelectedTab(val)}
              aria-label="profile tabs"
              sx={{
                '& .MuiTabs-indicator': { display: 'none' },
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: 'text.secondary',
                  borderRadius: 2,
                  mx: 0.5,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    color: 'primary.main',
                    bgcolor: 'rgba(6, 182, 212, 0.05)'
                  }
                },
                '& .MuiTab-root.Mui-selected': {
                  color: 'white',
                  background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                  boxShadow: '0 8px 20px rgba(6, 182, 212, 0.2)'
                }
              }}
            >
              <Tab label="About" icon={<Person sx={{ mr: 1 }} />} />
              <Tab label="Experience" icon={<Work sx={{ mr: 1 }} />} />
              <Tab label="Skills" icon={<EmojiEventsOutlined sx={{ mr: 1 }} />} />
              {hasRole('ROLE_JOB_SEEKER') && <Tab label="Resume" icon={<CloudUpload sx={{ mr: 1 }} />} />}
            </Tabs>
          </Paper>
        </Slide>

        {/* About Tab */}
        {selectedTab === 0 && (
          <Fade in={true}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 800,
                        mb: 3,
                        pb: 2,
                        borderBottom: '2px solid #06b6d4'
                      }}
                    >
                      Basic Information
                    </Typography>

                    <Grid container spacing={2.5}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="First Name"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          disabled={!editing}
                          variant={editing ? 'outlined' : 'filled'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Last Name"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          disabled={!editing}
                          variant={editing ? 'outlined' : 'filled'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={!editing}
                          variant={editing ? 'outlined' : 'filled'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          fullWidth
                          label="Phone Number"
                          name="phoneNumber"
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          disabled={!editing}
                          variant={editing ? 'outlined' : 'filled'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Professional Headline"
                          name="headline"
                          placeholder="E.g., Full Stack Developer at Tech Co"
                          value={formData.headline}
                          onChange={handleChange}
                          disabled={!editing}
                          variant={editing ? 'outlined' : 'filled'}
                          helperText="A catchy title that describes your professional role"
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          label="Professional Bio"
                          name="bio"
                          placeholder="Tell us about yourself, your achievements, and career goals..."
                          value={formData.bio}
                          onChange={handleChange}
                          disabled={!editing}
                          multiline
                          rows={4}
                          variant={editing ? 'outlined' : 'filled'}
                          sx={{
                            '& .MuiOutlinedInput-root': {
                              borderRadius: 2,
                              transition: 'all 0.3s ease'
                            }
                          }}
                        />
                      </Grid>

                      {editing && (
                        <Grid item xs={12}>
                          <Box sx={{ display: 'flex', gap: 2, pt: 1 }}>
                            <Button
                              variant="contained"
                              startIcon={<Save />}
                              onClick={handleSave}
                              disabled={saving}
                              sx={{
                                background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                                fontWeight: 700,
                                px: 3,
                                py: 1.5,
                                borderRadius: 2,
                                textTransform: 'none',
                                fontSize: '0.95rem',
                                '&:hover': {
                                  boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                                  transform: 'translateY(-2px)'
                                }
                              }}
                            >
                              {saving ? 'Saving...' : 'Save Changes'}
                            </Button>
                            <Button
                              variant="outlined"
                              onClick={handleCancel}
                              sx={{
                                borderColor: 'divider',
                                borderWidth: 2,
                                fontWeight: 700,
                                px: 3,
                                py: 1.5,
                                borderRadius: 2,
                                textTransform: 'none',
                                fontSize: '0.95rem'
                              }}
                            >
                              Cancel
                            </Button>
                          </Box>
                        </Grid>
                      )}
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Experience Tab - Timeline Style */}
        {selectedTab === 1 && (
          <Fade in={true}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, pb: 2, borderBottom: '2px solid #06b6d4' }}>
                      <Work sx={{ fontSize: 32, color: 'primary.main' }} />
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        Work Experience
                      </Typography>
                    </Box>

                    <TextField
                      fullWidth
                      label="Experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      disabled={!editing}
                      multiline
                      rows={6}
                      placeholder="Describe your work experience, achievements, and career highlights..."
                      variant={editing ? 'outlined' : 'filled'}
                      helperText="Include company names, job titles, dates, and key accomplishments"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease'
                        }
                      }}
                    />
                    {editing && (
                      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                        <Button
                          variant="contained"
                          startIcon={<Save />}
                          onClick={handleSave}
                          sx={{
                            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                            fontWeight: 700,
                            px: 3,
                            py: 1.5,
                            borderRadius: 2,
                            textTransform: 'none',
                            fontSize: '0.95rem',
                            '&:hover': {
                              boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                              transform: 'translateY(-2px)'
                            }
                          }}
                        >
                          Save
                        </Button>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Skills Tab - Modern Chips */}
        {selectedTab === 2 && (
          <Fade in={true}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, pb: 2, borderBottom: '2px solid #06b6d4' }}>
                      <EmojiEventsOutlined sx={{ fontSize: 32, color: 'primary.main' }} />
                      <Typography variant="h5" sx={{ fontWeight: 800 }}>
                        Skills & Certifications
                      </Typography>
                    </Box>

                    <TextField
                      fullWidth
                      label="Your Skills"
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      disabled={!editing}
                      multiline
                      rows={3}
                      placeholder="e.g. JavaScript, React, Node.js, Python (comma separated)"
                      variant={editing ? 'outlined' : 'filled'}
                      helperText="List your technical and professional skills separated by commas"
                      sx={{
                        mb: 3,
                        '& .MuiOutlinedInput-root': {
                          borderRadius: 2,
                          transition: 'all 0.3s ease'
                        }
                      }}
                    />

                    {formData.skills && !editing && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, mb: 2, color: 'text.secondary' }}>
                          Skills Preview ({formData.skills.split(',').length})
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {formData.skills.split(',').map((skill, idx) => (
                            <Chip
                              key={idx}
                              label={skill.trim()}
                              sx={{
                                fontWeight: 700,
                                background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(255, 122, 0, 0.1) 100%)',
                                color: 'primary.main',
                                border: '1.5px solid #06b6d4',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                                  color: 'white',
                                  boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)',
                                  transform: 'translateY(-2px)'
                                }
                              }}
                            />
                          ))}
                        </Box>
                      </Box>
                    )}

                    {editing && (
                      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                        <Button
                          variant="contained"
                          startIcon={<Save />}
                          onClick={handleSave}
                          sx={{
                            background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                            fontWeight: 700,
                            px: 3,
                            py: 1.5,
                            borderRadius: 2,
                            textTransform: 'none',
                            fontSize: '0.95rem',
                            '&:hover': {
                              boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                              transform: 'translateY(-2px)'
                            }
                          }}
                        >
                          Save
                        </Button>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Fade>
        )}

        {/* Resume Tab - Improved Upload */}
        {selectedTab === 3 && hasRole('ROLE_JOB_SEEKER') && (
          <Fade in={true}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card
                  sx={{
                    borderRadius: 3,
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafb 100%)',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 40px rgba(0, 0, 0, 0.12)',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        mb: 3,
                        p: 3,
                        borderRadius: 3,
                        background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.1) 0%, rgba(255, 122, 0, 0.05) 100%)',
                        border: '2px dashed #06b6d4'
                      }}
                    >
                      <CloudUpload
                        sx={{
                          fontSize: 64,
                          color: 'primary.main',
                          mb: 2,
                          opacity: 0.8
                        }}
                      />
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                        Upload Your Resume
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {profile.resumePath
                          ? `âœ… Current: ${profile.resumePath.split('/').pop()}`
                          : 'ðŸ“„ No resume uploaded yet'}
                      </Typography>
                    </Box>

                    <label htmlFor="resume-upload">
                      <Input
                        id="resume-upload"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileUpload}
                        style={{ display: 'none' }}
                      />
                      <Button
                        variant="contained"
                        component="span"
                        startIcon={<CloudUpload />}
                        disabled={uploading}
                        size="large"
                        sx={{
                          background: 'linear-gradient(90deg, #06b6d4 0%, #ff7a00 100%)',
                          fontWeight: 700,
                          px: 4,
                          py: 2,
                          borderRadius: 2,
                          textTransform: 'none',
                          fontSize: '1rem',
                          '&:hover': {
                            boxShadow: '0 8px 20px rgba(6, 182, 212, 0.3)',
                            transform: 'translateY(-2px)'
                          }
                        }}
                      >
                        {uploading ? 'Uploading...' : 'Choose File'}
                      </Button>
                    </label>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600 }}>
                      âœ“ Accepted formats: PDF, DOC, DOCX
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                      âœ“ Maximum file size: 10MB
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Fade>
        )}
      </Container>
    </Box>
  );
}

export default Profile;

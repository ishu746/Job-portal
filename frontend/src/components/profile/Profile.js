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
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Edit,
  Save,
  Cancel,
  CloudUpload,
  Person,
  Work,
  School,
  WorkspacePremium,
  CheckCircle,
  Close,
  GitHub,
  LinkedIn
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import userService from '../../services/userService';
import LoadingSpinner from '../common/LoadingSpinner';

const Profile = () => {
  const { user, hasRole } = useAuth();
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
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {/* Profile Header */}
      <Paper
        sx={(theme) => ({
          p: 4,
          mb: 4,
          background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
          color: 'white',
          position: 'relative'
        })}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
              sx={{
                width: 120,
                height: 120,
                fontSize: '48px',
                border: '4px solid white',
                bgcolor: 'rgba(255,255,255,0.2)',
                fontWeight: 700
              }}
            >
              {formData.firstName?.charAt(0).toUpperCase()}
            </Avatar>
              {/* Avatar upload button overlay */}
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

                      // Try server upload; if it fails (no endpoint), fallback to local preview
                      await userService.uploadAvatar(fd).then(async (res) => {
                        setSuccess('Avatar uploaded successfully');
                        await fetchProfile();
                      }).catch(async (err) => {
                        console.warn('uploadAvatar failed, falling back to local preview:', err);
                        // Fallback: read file as data URL and store locally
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
                <Button
                  component="span"
                  variant="contained"
                  size="small"
                  sx={{ minWidth: 0, p: 1, bgcolor: 'rgba(255,255,255,0.2)', '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' } }}
                >
                  <CloudUpload sx={{ color: 'white' }} />
                </Button>
              </label>
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {formData.firstName} {formData.lastName}
              </Typography>
              <Typography variant="h6" sx={{ opacity: 0.9, mb: 2, fontWeight: 400 }}>
                {formData.headline || 'Add your professional headline'}
              </Typography>
              <Chip
                icon={<CheckCircle />}
                label={`${getProfileCompletion()}% Complete`}
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 500 }}
              />
            </Box>
          </Box>
          <Tooltip title={editing ? 'Cancel changes' : 'Edit profile'}>
            <Button
              variant="contained"
              startIcon={editing ? <Close /> : <Edit />}
              onClick={() => (editing ? handleCancel() : setEditing(true))}
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                color: 'white',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
              }}
            >
              {editing ? 'Cancel' : 'Edit'}
            </Button>
          </Tooltip>
        </Box>

        {/* Progress Bar */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>Profile Completion</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>{getProfileCompletion()}%</Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={getProfileCompletion()}
            sx={{
              height: 8,
              borderRadius: 4,
              backgroundColor: 'rgba(255,255,255,0.2)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                backgroundColor: '#10b981'
              }
            }}
          />
        </Box>
      </Paper>

      {/* Tabs */}
      <Paper sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={selectedTab}
          onChange={(e, val) => setSelectedTab(val)}
          aria-label="profile tabs"
        >
          <Tab label="About" icon={<Person />} iconPosition="start" />
          <Tab label="Experience" icon={<Work />} iconPosition="start" />
          <Tab label="Skills & Certs" icon={<WorkspacePremium />} iconPosition="start" />
          {hasRole('ROLE_JOB_SEEKER') && <Tab label="Resume" icon={<CloudUpload />} iconPosition="start" />}
        </Tabs>
      </Paper>

      {/* Tab Content */}
      {selectedTab === 0 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Basic Information
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      disabled={!editing}
                      variant={editing ? 'outlined' : 'standard'}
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
                      variant={editing ? 'outlined' : 'standard'}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!editing}
                      variant={editing ? 'outlined' : 'standard'}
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
                      variant={editing ? 'outlined' : 'standard'}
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
                      variant={editing ? 'outlined' : 'standard'}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Bio"
                      name="bio"
                      placeholder="Tell us about yourself"
                      value={formData.bio}
                      onChange={handleChange}
                      disabled={!editing}
                      multiline
                      rows={4}
                      variant={editing ? 'outlined' : 'standard'}
                    />
                  </Grid>

                  {editing && (
                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Button
                          variant="contained"
                          startIcon={<Save />}
                          onClick={handleSave}
                          disabled={saving}
                        >
                          {saving ? 'Saving...' : 'Save Changes'}
                        </Button>
                        <Button variant="outlined" onClick={handleCancel}>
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
      )}

      {selectedTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Work Experience
                </Typography>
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
                  variant={editing ? 'outlined' : 'standard'}
                />
                {editing && (
                  <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                    <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
                      Save
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {selectedTab === 2 && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  Skills & Certifications
                </Typography>
                <TextField
                  fullWidth
                  label="Skills"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  disabled={!editing}
                  multiline
                  rows={4}
                  placeholder="e.g. JavaScript, React, Node.js, Python (comma separated)"
                  variant={editing ? 'outlined' : 'standard'}
                />
                {formData.skills && !editing && (
                  <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {formData.skills.split(',').map((skill, idx) => (
                      <Chip key={idx} label={skill.trim()} variant="outlined" />
                    ))}
                  </Box>
                )}
                {editing && (
                  <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                    <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
                      Save
                    </Button>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {selectedTab === 3 && hasRole('ROLE_JOB_SEEKER') && (
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ p: 4, textAlign: 'center' }}>
                <CloudUpload sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Upload Your Resume
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  {profile.resumePath
                    ? `Current: ${profile.resumePath.split('/').pop()}`
                    : 'No resume uploaded yet'}
                </Typography>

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
                  >
                    {uploading ? 'Uploading...' : 'Choose File'}
                  </Button>
                </label>

                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
                  Accepted formats: PDF, DOC, DOCX (Max 10MB)
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default Profile;

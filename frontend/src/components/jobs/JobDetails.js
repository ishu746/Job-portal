import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Box,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  LocationOn,
  Work,
  AttachMoney,
  Schedule,
  Business,
  Email,
  Phone
} from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import jobService from '../../services/jobService';
import LoadingSpinner from '../common/LoadingSpinner';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [openApplyDialog, setOpenApplyDialog] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await jobService.getJobById(id);
      setJob(response.data);
    } catch (error) {
      console.error('Error fetching job details:', error);
      setError('Failed to load job details');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!hasRole('ROLE_JOB_SEEKER')) {
      setError('Only job seekers can apply for jobs');
      return;
    }

    setApplying(true);
    try {
      await jobService.applyForJob(id, { coverLetter });
      setApplicationStatus('success');
      setOpenApplyDialog(false);
      setCoverLetter('');
    } catch (error) {
      setApplicationStatus('error');
      setError(error.response?.data?.message || 'Failed to apply for job');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!job) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">Job not found</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {applicationStatus === 'success' && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Application submitted successfully!
        </Alert>
      )}

      <Card>
        <CardContent sx={{ p: 4 }}>
          {/* Job Header */}
          <Box sx={{ mb: 4 }}>
            <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <Grid item xs={12} md={8}>
                <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 800 }}>
                  {job.title}
                </Typography>
                <Typography variant="h6" color="text.secondary" gutterBottom sx={{ fontWeight: 700 }}>
                  {job.companyName}
                </Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <Box>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={() => setOpenApplyDialog(true)}
                    disabled={!user || !hasRole('ROLE_JOB_SEEKER')}
                    sx={{ mr: 1, bgcolor: 'primary.main' }}
                  >
                    Apply Now
                  </Button>
                  <Button variant="outlined" size="large">
                    Save Job
                  </Button>
                </Box>
              </Grid>
            </Grid>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <LocationOn sx={{ fontSize: 20, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">{job.location}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Work sx={{ fontSize: 20, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">{job.jobType}</Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <AttachMoney sx={{ fontSize: 20, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">
                    ${job.salary?.toLocaleString() || 'Not specified'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Schedule sx={{ fontSize: 20, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2">{job.experienceLevel}</Typography>
                </Box>
              </Grid>
            </Grid>

            {/* Apply Button */}
            <Box sx={{ mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => setOpenApplyDialog(true)}
                disabled={!user || !hasRole('ROLE_JOB_SEEKER')}
                sx={{ mr: 2 }}
              >
                Apply Now
              </Button>
              <Button variant="outlined" size="large">
                Save Job
              </Button>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Job Description */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Job Description
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line', mb: 2 }}>
              {job.description}
            </Typography>
          </Box>

          {/* Requirements */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Requirements
            </Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
              {job.requirements}
            </Typography>
          </Box>

          {/* Skills */}
          {job.skills && job.skills.length > 0 && (
            <Box sx={{ mb: 4 }}>
              <Typography variant="h6" gutterBottom>
                Required Skills
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {job.skills.map((skill, index) => (
                  <Chip key={index} label={skill} variant="outlined" />
                ))}
              </Box>
            </Box>
          )}

          {/* Company Info */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              About the Company
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Business sx={{ fontSize: 20, mr: 1, color: 'text.secondary' }} />
              <Typography variant="body1">{job.companyName}</Typography>
            </Box>
            {job.employer?.companyDescription && (
              <Typography variant="body2" color="text.secondary">
                {job.employer.companyDescription}
              </Typography>
            )}
          </Box>

          {/* Job Details */}
          <Box>
            <Typography variant="h6" gutterBottom>
              Job Details
            </Typography>
            <List>
              <ListItem disablePadding>
                <ListItemText
                  primary="Posted Date"
                  secondary={new Date(job.createdAt).toLocaleDateString()}
                />
              </ListItem>
              {job.applicationDeadline && (
                <ListItem disablePadding>
                  <ListItemText
                    primary="Application Deadline"
                    secondary={new Date(job.applicationDeadline).toLocaleDateString()}
                  />
                </ListItem>
              )}
              <ListItem disablePadding>
                <ListItemText
                  primary="Experience Level"
                  secondary={job.experienceLevel}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemText
                  primary="Employment Type"
                  secondary={job.jobType}
                />
              </ListItem>
            </List>
          </Box>
        </CardContent>
      </Card>

      {/* Apply Dialog */}
      <Dialog open={openApplyDialog} onClose={() => setOpenApplyDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Apply for {job.title}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Your profile information and resume will be sent to the employer along with your application.
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Cover Letter (Optional)"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
            placeholder="Tell the employer why you're interested in this position..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenApplyDialog(false)}>Cancel</Button>
          <Button
            onClick={handleApply}
            variant="contained"
            disabled={applying}
          >
            {applying ? 'Applying...' : 'Submit Application'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default JobDetails;

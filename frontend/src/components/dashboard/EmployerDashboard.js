import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Grid, Card, CardContent, Button, Box, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton,
  Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Select, LinearProgress,
  Tab, Tabs
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Add, Edit, Delete, Visibility, TrendingUp, People, Work, MoreVert,
  CheckCircle, Schedule, Close, BarChart, PieChart
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import jobService from '../../services/jobService';
import userService from '../../services/userService';
import LoadingSpinner from '../common/LoadingSpinner';

const EmployerDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);

  // ------ Applicants dialog ------
  const [appDialogOpen, setAppDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applications, setApplications] = useState([]);

  const navigate = useNavigate();
  const theme = useTheme();

  useEffect(() => { fetchEmployerJobs(); }, []);

  const fetchEmployerJobs = async () => {
    setLoading(true);
    try {
      const res = await jobService.getEmployerJobs();
      setJobs(res.data || []);
    } catch (error) {
      setJobs([]);
      console.error(error);
    }
    setLoading(false);
  };

  // Show applicants for a job
  const handleViewApplicants = async (jobId) => {
    const res = await jobService.getJobApplications(jobId);
    setApplications(res.data || []);
    setSelectedJob(jobId);
    setAppDialogOpen(true);
  };

  // Status change
  const handleStatusChange = async (jobId, appId, newStatus) => {
    await jobService.updateApplicationStatus(jobId, appId, newStatus);
    handleViewApplicants(jobId); // refresh dialog
  };

  // Download resume for a user (authenticated request -> blob)
  const handleDownloadResume = async (userId, name) => {
    if (!userId) return alert('No resume available');
    try {
      const res = await userService.getResume(userId);
      const contentDisposition = res.headers && (res.headers['content-disposition'] || res.headers['Content-Disposition']);
      let filename = (name || 'resume');
      if (contentDisposition) {
        const match = /filename="?([^";]+)"?/i.exec(contentDisposition);
        if (match && match[1]) filename = match[1];
      } else {
        const ct = res.headers['content-type'] || '';
        const ext = ct.includes('pdf') ? '.pdf' : ct.includes('officedocument') || ct.includes('word') || ct.includes('msword') ? '.docx' : '.bin';
        if (!filename.endsWith(ext)) filename += ext;
      }

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Resume download error', err);
      alert('Unable to download resume.');
    }
  };

  // Delete job
  const handleDeleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      await jobService.deleteJob(jobId);
      fetchEmployerJobs();
    }
  };

  // Stats
  const getActiveJobsCount = () => jobs.filter(j => j.job?.active).length;
  const getTotalApplications = () => jobs.reduce((sum, j) => sum + (j.totalApplications || 0), 0);
  const getSelectedCount = () => jobs.reduce((sum, j) => sum + (applications.filter(a => a.application?.status === 'SELECTED').length || 0), 0);
  const pendingApplications = applications.filter(a => a.application?.status === 'PENDING').length;

  if (loading) return <LoadingSpinner />;

  const StatCard = ({ icon: Icon, title, value, color, trend }) => (
    <Card sx={{
      background: `linear-gradient(135deg, ${color}20 0%, ${color}10 100%)`,
      borderLeft: `4px solid ${color}`,
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: `0 12px 24px ${color}30`
      }
    }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              {value}
            </Typography>
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', color: 'success.main' }}>
                <TrendingUp sx={{ fontSize: 16, mr: 0.5 }} />
                <Typography variant="caption">{trend}</Typography>
              </Box>
            )}
          </Box>
          <Box sx={{ 
            width: 56, 
            height: 56, 
            borderRadius: '12px',
            background: color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Icon sx={{ fontSize: 28 }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
            Employer Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Welcome back! Here's your hiring overview
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          size="large"
          onClick={() => navigate('/employer/post-job')}
          sx={(t) => ({
            background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
            boxShadow: `0 8px 16px ${theme.palette.primary.main}33`
          })}
        >
          Post New Job
        </Button>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Work}
            title="Total Jobs"
            value={jobs.length}
            color={theme.palette.primary.main}
            trend="10% increase"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={CheckCircle}
            title="Active Jobs"
            value={getActiveJobsCount()}
            color={theme.palette.success.main}
            trend="On track"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={People}
            title="Applications"
            value={getTotalApplications()}
            color={theme.palette.secondary.main}
            trend="+20 this week"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={Schedule}
            title="Pending Review"
            value={pendingApplications}
            color={theme.palette.warning.main}
            trend="Action needed"
          />
        </Grid>
      </Grid>

      {/* Tabs */}
      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={selectedTab}
          onChange={(e, val) => setSelectedTab(val)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label={`Posted Jobs (${jobs.length})`} />
          <Tab label="Analytics & Performance" />
        </Tabs>

        {/* Tab 1: Posted Jobs */}
        {selectedTab === 0 && (
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: 'background.default' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Location</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Job Type</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Posted Date</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Applications</TableCell>
                  <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jobs
                  .filter(j => j.job)
                  .map(({ job, totalApplications }) => (
                    <TableRow key={job.id} sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                      <TableCell sx={{ fontWeight: 500 }}>{job.title}</TableCell>
                      <TableCell>{job.location}</TableCell>
                      <TableCell>
                        <Chip
                          label={job.jobType}
                          size="small"
                          variant="outlined"
                          sx={{ fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          icon={job.active ? <CheckCircle /> : <Close />}
                          label={job.active ? 'Active' : 'Inactive'}
                          color={job.active ? 'success' : 'default'}
                          size="small"
                          sx={{ fontWeight: 500 }}
                        />
                      </TableCell>
                      <TableCell>
                        {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : '--'}
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => handleViewApplicants(job.id)}
                          startIcon={<People />}
                          sx={{ fontWeight: 500 }}
                        >
                          {totalApplications}
                        </Button>
                      </TableCell>
                      <TableCell>
                        <IconButton size="small" component={Link} to={`/jobs/${job.id}`} title="View">
                          <Visibility fontSize="small" />
                        </IconButton>
                        <IconButton size="small" component={Link} to={`/employer/edit-job/${job.id}`} title="Edit">
                          <Edit fontSize="small" />
                        </IconButton>
                        <IconButton size="small" onClick={() => handleDeleteJob(job.id)} title="Delete" color="error">
                          <Delete fontSize="small" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                {jobs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                      <Box>
                        <Work sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                        <Typography color="text.secondary">
                          No jobs posted yet. Start by posting your first job!
                        </Typography>
                        <Button
                          variant="contained"
                          startIcon={<Add />}
                          onClick={() => navigate('/employer/post-job')}
                          sx={{ mt: 2 }}
                        >
                          Post New Job
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Tab 2: Analytics */}
        {selectedTab === 1 && (
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                      <BarChart sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Applications by Status
                    </Typography>
                    {['PENDING', 'SELECTED', 'REJECTED', 'ONGOING'].map((status, idx) => {
                      const count = applications.filter(a => a.application?.status === status).length;
                      const percentage = applications.length > 0 ? (count / applications.length) * 100 : 0;
                      return (
                        <Box key={status} sx={{ mb: 2 }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>{status}</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{count}</Typography>
                          </Box>
                          <LinearProgress
                            variant="determinate"
                            value={percentage}
                            sx={{
                              height: 8,
                              borderRadius: 4,
                              backgroundColor: 'rgba(0,0,0,0.1)',
                              '& .MuiLinearProgress-bar': {
                                borderRadius: 4,
                                background: ['#fbbf24', '#10b981', '#ef4444', '#3b82f6'][idx]
                              }
                            }}
                          />
                        </Box>
                      );
                    })}
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%' }}>
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                      <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Performance Metrics
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">Avg. Response Time</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>2.3 days</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={70} />
                      </Box>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">Application Rate</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>85%</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={85} />
                      </Box>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">Hire Rate</Typography>
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>32%</Typography>
                        </Box>
                        <LinearProgress variant="determinate" value={32} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        )}
      </Paper>

      {/* Applicants Dialog */}
      <Dialog open={appDialogOpen} onClose={() => setAppDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>Applicants</DialogTitle>
        <DialogContent>
          <Table size="small">
            <TableHead sx={{ bgcolor: 'background.default' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600 }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Skills</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Resume</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {applications.map(app => (
                <TableRow key={app.application?.id} sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                  <TableCell sx={{ fontWeight: 500 }}>
                    {(app.jobSeekerProfile?.firstName || '') + ' ' + (app.jobSeekerProfile?.lastName || '')}
                  </TableCell>
                  <TableCell>{app.jobSeekerProfile?.email}</TableCell>
                  <TableCell>
                    <Chip
                      label={app.application?.status || 'PENDING'}
                      size="small"
                      color={
                        app.application?.status === 'SELECTED'
                          ? 'success'
                          : app.application?.status === 'REJECTED'
                          ? 'error'
                          : app.application?.status === 'ONGOING'
                          ? 'info'
                          : 'warning'
                      }
                      variant="filled"
                    />
                  </TableCell>
                  <TableCell>{app.jobSeekerProfile?.skills}</TableCell>
                  <TableCell>
                    {app.jobSeekerProfile?.id || app.jobSeekerProfile?._id ? (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleDownloadResume(app.jobSeekerProfile.id || app.jobSeekerProfile._id, (app.jobSeekerProfile?.firstName || '') + '_' + (app.jobSeekerProfile?.lastName || ''))}
                        startIcon={<Visibility />}
                      >
                        View
                      </Button>
                    ) : (
                      <Typography variant="body2" color="text.secondary">No Resume</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Select
                      value={app.application?.status || 'PENDING'}
                      size="small"
                      onChange={e =>
                        handleStatusChange(selectedJob, app.application.id, e.target.value)
                      }
                      sx={{ fontWeight: 500 }}
                    >
                      <MenuItem value="PENDING">Pending</MenuItem>
                      <MenuItem value="SELECTED">Selected</MenuItem>
                      <MenuItem value="REJECTED">Rejected</MenuItem>
                      <MenuItem value="ONGOING">Ongoing</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
              {applications.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                    <Typography color="text.secondary">No applications yet</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAppDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default EmployerDashboard;

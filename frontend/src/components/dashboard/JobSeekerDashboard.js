import React, { useState, useEffect } from 'react';
import {
  Container, Typography, Grid, Card, CardContent, Box, Paper, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Chip, Button
} from '@mui/material';
import { Work, Assignment, CheckCircle, Cancel, HourglassEmpty, Bolt } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import jobService from '../../services/jobService';
import LoadingSpinner from '../common/LoadingSpinner';

const JobSeekerDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    selected: 0,
    rejected: 0,
    ongoing: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await jobService.getMyApplications();
      const data = response.data;

      // 🔥 FILTER OUT DELETED JOBS
      const validApps = data.filter(app => app.job && app.job.id);

      // ✅ Set filtered applications
      setApplications(validApps);

      // ✅ Calculate stats using filtered data
      setStats({
        total: validApps.length,
        pending: validApps.filter(app => app.status === 'PENDING').length,
        selected: validApps.filter(app => app.status === 'SELECTED').length,
        rejected: validApps.filter(app => app.status === 'REJECTED').length,
        ongoing: validApps.filter(app => app.status === 'ONGOING').length
      });

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'SELECTED': return 'success';
      case 'REJECTED': return 'error';
      case 'ONGOING': return 'info';
      default: return 'default';
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4">Job Seeker Dashboard</Typography>
        <Button variant="contained" component={Link} to="/jobs">
          Browse Jobs
        </Button>
      </Box>
      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
              <Assignment sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
              <Box>
                <Typography variant="h6">Total</Typography>
                <Typography variant="h3">{stats.total}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={2.25}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
              <Work sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
              <Box>
                <Typography variant="h6">Pending</Typography>
                <Typography variant="h3">{stats.pending}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={2.25}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
              <CheckCircle sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
              <Box>
                <Typography variant="h6">Selected</Typography>
                <Typography variant="h3">{stats.selected}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={2.25}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
              <Cancel sx={{ fontSize: 40, color: 'error.main', mr: 2 }} />
              <Box>
                <Typography variant="h6">Rejected</Typography>
                <Typography variant="h3">{stats.rejected}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={2.25}>
          <Card>
            <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
              <HourglassEmpty sx={{ fontSize: 40, color: 'info.main', mr: 2 }} />
              <Box>
                <Typography variant="h6">Ongoing</Typography>
                <Typography variant="h3">{stats.ongoing}</Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Applications Table */}
      <Paper>
        <Typography variant="h6" sx={{ p: 2 }}>
          My Job Applications
        </Typography>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell><Typography variant="h6">Job Title</Typography></TableCell>
                <TableCell><Typography variant="h6">Company</Typography></TableCell>
                <TableCell><Typography variant="h6">Location</Typography></TableCell>
                <TableCell><Typography variant="h6">Applied Date</Typography></TableCell>
                <TableCell><Typography variant="h6">Status</Typography></TableCell>
                <TableCell><Typography variant="h6">Actions</Typography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {applications.map((application) => {
                if (!application.job) {
                  return (
                    <TableRow key={application.id}>
                      <TableCell colSpan={6} align="center">
                        ⚠️ This job is no longer available
                      </TableCell>
                    </TableRow>
                  );
                }

                return (
                  <TableRow key={application.id}>
                    <TableCell>{application.job.title}</TableCell>
                    <TableCell>{application.job.companyName}</TableCell>
                    <TableCell>{application.job.location}</TableCell>
                    <TableCell>
                      {new Date(application.appliedAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={application.status}
                        color={getStatusColor(application.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Button size="small" component={Link} to={`/jobs/${application.job.id}`}>
                        View Job
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        {applications.length === 0 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="body1" color="text.secondary">
              No applications yet. Start applying for jobs!
            </Typography>
            <Button variant="contained" component={Link} to="/jobs" sx={{ mt: 2 }}>
              Browse Jobs
            </Button>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default JobSeekerDashboard;

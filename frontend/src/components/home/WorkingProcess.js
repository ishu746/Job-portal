import React from 'react';
import { Container, Box, Typography, Grid, Card } from '@mui/material';

const steps = [
  { title: 'Account Create', desc: 'Create your account be confident & safely.', icon: '1' },
  { title: 'Create Resume', desc: 'Build your resume to attract employers.', icon: '2' },
  { title: 'Find Jobs', desc: 'Search and filter thousands of jobs.', icon: '3' },
  { title: 'Apply Jobs', desc: 'Apply and track applications easily.', icon: '4' }
];

const WorkingProcess = () => (
  <Container maxWidth="lg" sx={{ py: 8 }}>
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 700 }}>JOBES Working Process</Typography>
      <Typography color="text.secondary">To choose your trending job dream & to make future bright.</Typography>
    </Box>

    <Grid container spacing={3}>
      {steps.map((s, idx) => (
        <Grid item xs={12} sm={6} md={3} key={idx}>
          <Card sx={{ p: 3, textAlign: 'center' }}>
            <Box sx={{ width: 64, height: 64, borderRadius: '50%', bgcolor: 'primary.light', mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 20, mb: 2 }}>{s.icon}</Box>
            <Typography sx={{ fontWeight: 700, mb: 1 }}>{s.title}</Typography>
            <Typography variant="body2" color="text.secondary">{s.desc}</Typography>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default WorkingProcess;
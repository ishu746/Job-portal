import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { Bolt } from '@mui/icons-material';

const Company = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 2 }}>JOBES</Typography>
      <Typography variant="body1" color="text.secondary">
        <p>JOBES is a modern job portal dedicated to connecting talented professionals with trusted employers across multiple industries. Our platform simplifies the hiring process by bringing job seekers and recruiters together in one secure, efficient, and user-friendly environment.</p>

        <p>We aim to bridge the gap between opportunity and talent by providing verified job listings, smart search tools, and career-focused resources. Whether you are a fresher starting your career or an experienced professional seeking growth, JOBES helps you find the right opportunity faster.</p>

        <p>For employers, we offer a powerful recruitment platform to post jobs, manage applications, and discover qualified candidates with ease. Our mission is to make recruitment transparent, reliable, and accessible for businesses of all sizes.</p>

        <h2>Our Key Services</h2>

        Job posting and recruitment solutions

        Resume search and candidate matching

        Career guidance and job alerts

        Secure and verified job listings

        <h2>Our Mission</h2>

        To empower job seekers and employers by creating a trusted, efficient, and inclusive employment ecosystem.

        <h2>Our Vision</h2>

        To become a leading digital employment platform that drives career growth and organizational success globally      </Typography>
    </Container>
  );
};

export default Company;

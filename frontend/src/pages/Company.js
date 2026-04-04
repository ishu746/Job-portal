import React from "react";
import { Container, Typography, Box, Grid, Card, CardContent } from "@mui/material";
import { Work, Description, TrackChanges, Verified } from "@mui/icons-material";

const features = [
  {
    icon: <Work fontSize="large" color="primary" />,
    title: "Smart Job Matching",
    desc: "Get job recommendations based on your skills and profile.",
  },
  {
    icon: <Description fontSize="large" color="primary" />,
    title: "Resume Upload",
    desc: "Upload and manage your resume easily for quick applications.",
  },
  {
    icon: <TrackChanges fontSize="large" color="primary" />,
    title: "Application Tracking",
    desc: "Track your job application status in real-time.",
  },
  {
    icon: <Verified fontSize="large" color="primary" />,
    title: "Verified Jobs",
    desc: "Apply only to trusted and verified job listings.",
  },
];

const Company = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      
      {/* Title */}
      <Typography variant="h3" fontWeight="bold" textAlign="center" gutterBottom>
        About JOBES
      </Typography>

      {/* Intro */}
      <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4 }}>
        JOBES is a smart job portal that connects candidates with the right opportunities using
        skill-based matching and a simple application process.
      </Typography>

      {/* Features Section */}
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
        Key Features
      </Typography>

      <Grid container spacing={3} sx={{ mb: 5 }}>
        {features.map((feature, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              sx={{
                textAlign: "center",
                p: 2,
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent>
                {feature.icon}
                <Typography variant="h6" sx={{ mt: 1 }}>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Stats */}
      <Box textAlign="center" sx={{ mb: 5 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Platform Stats
        </Typography>
        <Typography variant="body1">
          👤 500+ Users &nbsp; | &nbsp; 💼 100+ Jobs &nbsp; | &nbsp; 🏢 20+ Companies
        </Typography>
      </Box>

      {/* How it works */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          How It Works
        </Typography>
        <Typography>1. Create Profile</Typography>
        <Typography>2. Upload Resume</Typography>
        <Typography>3. Apply for Jobs</Typography>
        <Typography>4. Track Application Status</Typography>
      </Box>

      {/* Mission */}
      <Box textAlign="center">
        <Typography variant="h6" fontWeight="bold">
          Our Mission
        </Typography>
        <Typography variant="body2" color="text.secondary">
          To simplify job searching and help candidates become job-ready through intelligent features.
        </Typography>
      </Box>

    </Container>
  );
};

export default Company;
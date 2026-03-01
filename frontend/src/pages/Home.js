import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Work,
  Business,
  Search,
  CheckCircle,
  TrendingUp,
  Speed,
  Security,
  Star,
  ExpandMore
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import TrendingCategories from '../components/home/TrendingCategories';
import FeaturedJobs from '../components/home/FeaturedJobs';
import Testimonials from '../components/home/Testimonials';
import Companies from '../components/home/Companies';
import WorkingProcess from '../components/home/WorkingProcess';
import programmingSvg from '../assets/svg/programming.svg';
import designSvg from '../assets/svg/design.svg';
import dataSvg from '../assets/svg/data.svg';
import engineeringSvg from '../assets/svg/engineering.svg';
import { grey } from '@mui/material/colors';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    if (searchTerm) {
      navigate(`/jobs?search=${searchTerm}`);
    }
  };

  const testimonials = [
    { name: 'Sarah Johnson', role: 'Software Engineer', image: '👩‍💼', text: 'Found my dream job in just 2 weeks!', rating: 5 },
    { name: 'Mark Chen', role: 'Product Manager', image: '👨‍💼', text: 'Amazing platform with great opportunities', rating: 5 },
    { name: 'Emma Davis', role: 'UX Designer', image: '👩‍🎨', text: 'Best job portal I\'ve used so far', rating: 4.5 }
  ];

  const faqs = [
    {
      question: 'How do I create an account?',
      answer: 'Click on the Sign Up button in the navbar. Fill in your details, choose your role (Job Seeker or Employer), and you\'re ready to go!'
    },
    {
      question: 'How can employers post jobs?',
      answer: 'Employers can post jobs directly from their dashboard. Simply fill in the job details and publish. Your job will be visible to thousands of job seekers.'
    },
    {
      question: 'Is there any fee for using the platform?',
      answer: 'Job seekers can use the platform for free. Employers have flexible pricing plans starting with a free tier.'
    },
    {
      question: 'How long does it take to get hired?',
      answer: 'The timeline varies, but most candidates find suitable positions within 2-4 weeks of active searching.'
    }
  ];

  return (
    <Box>
      {/* Hero Section with Gradient */}
      <Box
        sx={{
          background: 'linear-gradient(180deg, #04251f 0%, #0b3b34 40%, #073a35 100%)',
          color: 'white',
          py: { xs: 8, md: 14 },
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={5}>
              <Box sx={{ width: '100%', textAlign: 'left' }}>
                <Typography variant="h2" component="h1" sx={{ fontWeight: 900, fontSize: { xs: '1.75rem', md: '3.5rem' }, mb: 2 }}>
                  To Choose Your Level
                  <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>Best Dream Career.</Box>
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.85)', mb: 4 }}>
                  2400 Peoples are daily search in this portal, 100 user added job portal!
                </Typography>

                {/* Search Card */}
                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', bgcolor: 'white', borderRadius: 3, p: 1.5, boxShadow: '0 10px 30px rgba(2,6,23,0.12)' }}>
                    <TextField
                      placeholder="What jobs are you look"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      variant="standard"
                      sx={{ flex: 1, '& .MuiInputBase-input': { pl: 2 } }}
                      InputProps={{ disableUnderline: true }}
                    />
                    <Button variant="text" sx={{ minWidth: 140, color: '#065b55' }}>Category</Button>
                    <Button variant="contained" onClick={handleSearch} sx={{ bgcolor: 'primary.main', color: 'white', px: 3, borderRadius: 2 }}>
                      <Search sx={{ mr: 1 }} />
                      Search
                    </Button>
                  </Box>

                  <Box sx={{ mt: 2, color: 'rgba(255,255,255,0.85)' }}>
                    <Typography variant="caption" sx={{ mr: 1 }}>Suggested Tag:</Typography>
                    {['Engineering', 'Marketing', 'UI/UX Design', 'Data Analyst', 'Programming'].map((t, i) => (
                      <Button key={i} size="small" variant="text" sx={{ color: 'rgba(255,255,255,0.9)', textTransform: 'none', ml: 1 }}>{t}</Button>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={10} md={6}>
              {/* RIGHT IMAGE COLUMN (exact as screenshot) */}
              <Box
                sx={{
                  position: "relative",
                  width: 420,
                  height: 520,
                  display: "flex",
                  justifyContent: "center",
                }}
              >

              {/* BIG CENTER TALL IMAGE */}
              <Box
                sx={{
                  position: "absolute",
                  top: 20,
                  right: -100,
                  width: 240,
                  height: 380,
                  borderRadius: 1,
                  overflow: "hidden",
                  boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&w=900"
                  alt="main-people"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>

              {/* bottom-RIGHT SMALL IMAGE */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 60,
                  right: -300,
                  width: 180,
                  height: 240,
                  borderRadius: 1,
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?auto=format&w=600"
                  alt="top-small"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>

              {/* BOTTOM-left SMALL IMAGE */}
              <Box
                sx={{
                  position: "absolute",
                  bottom: 60,
                  left: 80,
                  width: 180,
                  height: 120,
                  borderRadius: 1,
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&w=600"
                  alt="bottom-small"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>

              {/* LEFT LARGE GROUP SITTING IMAGE */}
              <Box
                sx={{
                  position: "absolute",
                  top: 80,
                  left: 80,
                  width: 180,
                  height: 240,
                  borderRadius: 1,
                  overflow: "hidden",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&w=600"
                  alt="sitting-group"
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Box>

              {/* TEAL 2400+ JOBS CARD */}
              <Box
                sx={{
                  position: "absolute",
                  top: 80,
                  right: -300,
                  width: 180,
                  height: 120,
                  borderRadius: 1,
                  bgcolor: "#00B4B7",
                  color: "#fff",
                  p: 2,
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.18)",
                }}
              >
                <Typography sx={{ fontSize: 28, fontWeight: 800 }}>2400+</Typography>
                <Typography sx={{ fontSize: 13, opacity: 0.95 }}>New Job Listed!</Typography>
              </Box>

              {/* 21K MEMBERS CARD (bottom-left) */}
              <Box
                sx={{
                  position: "absolute",

                  right: -100,
                  width: 240,
                  bottom: 5,
                  bgcolor: "#fff",
                  borderRadius: 1,
                  px: 2,
                  py: 1.2,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Box sx={{ display: "flex", mb: 1 }}>
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&w=80"
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "2px solid white",
                    }}
                  />
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&w=80"
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "2px solid white",
                      ml: -1.5,
                    }}
                  />
                  <Box
                    component="img"
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&w=80"
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: "2px solid white",
                      ml: -1.5,
                    }}
                  />
                </Box>

                <Typography sx={{ fontWeight: 700, fontSize: 14, color: "gray" }}> 21k</Typography>
                <Typography sx={{ fontSize: 12, color: "gray" }}>
                  Peoples Joined!
                </Typography>
              </Box>

            </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Additional demo-like sections */}
      <TrendingCategories />
      <FeaturedJobs />
      <WorkingProcess />
      <Companies />

      {/* Testimonials (keeps similar styling) */}
      <Testimonials />

      {/* Testimonials Section */}
      <Box sx={{ bgcolor: 'background.default', py: 12 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
              What Our Users Say
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
              Success stories from job seekers and employers
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {testimonials.map((testimonial, idx) => (
              <Grid item xs={12} md={4} key={idx}>
                <Card
                  sx={{
                    p: 3,
                    height: '100%',
                    background: 'linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)',
                    border: '1px solid rgba(0,0,0,0.08)'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Typography sx={{ fontSize: 40, mr: 2 }}>
                      {testimonial.image}
                    </Typography>
                    <Box>
                      <Typography sx={{ fontWeight: 600 }}>{testimonial.name}</Typography>
                      <Typography variant="caption" color="text.secondary">{testimonial.role}</Typography>
                    </Box>
                  </Box>
                  <Rating value={testimonial.rating} readOnly sx={{ mb: 2 }} />
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                    "{testimonial.text}"
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FAQ Section */}
      <Container maxWidth="md" sx={{ py: 12 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            Frequently Asked Questions
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Find answers to common questions
          </Typography>
        </Box>

        <Box>
          {faqs.map((faq, idx) => (
            <Accordion key={idx} sx={{ mb: 1 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography sx={{ fontWeight: 600 }}>{faq.question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary">{faq.answer}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>

      {/* Final CTA Section */}
      <Box
        sx={(theme) => ({
          color: 'white',
          py: 10,
          textAlign: 'center'
        })}
      >
        <Container maxWidth="lg">
          {/* Card-like CTA centered and full-width within container */}
          <Box
            sx={(theme) => ({
              mx: 'auto',
              width: '100%',
              maxWidth: 1000,
              // Use the hero's dark green gradient for the CTA card
              background: 'linear-gradient(180deg, #04251f 0%, #0b3b34 40%, #073a35 100%)',
              color: 'white',
              borderRadius: 2,
              p: { xs: 4, md: 6 },
              boxShadow: '0 10px 40px rgba(2,6,23,0.22)',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              '&:hover': {
                transform: 'translateY(-6px) scale(1.01)',
                boxShadow: '0 18px 50px rgba(2,6,23,0.28)'
              }
            })}
          >
            <Typography variant="h3" component="h2" sx={{ fontWeight: 700, mb: 1, color: 'white' }}>
              Ready to Get Started?
            </Typography>
            <Typography variant="h6" sx={{ mb: 3, fontWeight: 300, opacity: 0.95, color: 'rgba(255,255,255,0.95)' }}>
              Join thousands of job seekers and employers who trust our platform
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/register"
                sx={(t) => ({
                  bgcolor: 'secondary.main',
                  color: 'white',
                  fontWeight: 600,
                  px: 4,
                  '&:hover': {
                    bgcolor: 'secondary.dark',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                })}
              >
                Sign Up Now
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/login"
                sx={{
                  borderColor: 'rgba(255,255,255,0.9)',
                  color: 'rgba(255,255,255,0.95)',
                  fontWeight: 600,
                  px: 4,
                  '&:hover': {
                    bgcolor: 'rgba(255,255,255,0.12)',
                    borderColor: 'white'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Sign In
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;

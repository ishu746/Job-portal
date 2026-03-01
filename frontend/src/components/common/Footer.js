import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  Stack,
  Divider,
  TextField,
  Button,
  IconButton
} from '@mui/material';
import {
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Email,
  Phone,
  LocationOn
} from '@mui/icons-material';

const Footer = () => {
  const [email, setEmail] = React.useState('');

  const handleNewsletterSubscribe = () => {
    if (email) {
      console.log('Subscribed:', email);
      setEmail('');
    }
  };

  return (
    <Box component="footer" sx={(theme) => ({ background: `linear-gradient(180deg, #0b0b0b 0%, #0f1722 100%)`, mt: 8, color: 'white', position: 'relative' })}>
      <Container maxWidth="lg" sx={{ py: 10, position: 'relative' }}>
        <Grid container spacing={4}>
          {/* About Company */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
              About Company
            </Typography>
            <Stack spacing={1}>
              <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                Contact Us
              </Link>
              <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                Terms & Condition
              </Link>
              <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                Privacy & Policy
              </Link>
              <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                Candidate Listing
              </Link>
            </Stack>
          </Grid>

          {/* For Candidate's */}
          <Grid item xs={12} sm={6} md={3}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'white' }}>
                For Candidates
            </Typography>
            <Stack spacing={1}>
                <Link href="#/jobs" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Browse Jobs
                </Link>
                <Link href="#/profile" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Upload Resume
                </Link>
                <Link href="#/profile" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Profile
                </Link>
                <Link href="#/dashboard" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Dashboard
                </Link>
            </Stack>
          </Grid>

          {/* For Employer's */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'white' }}>
                For Employers
            </Typography>
            <Stack spacing={1}>
                <Link href="#/post-job" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Post a Job
                </Link>
                <Link href="#/candidates" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Browse Candidates
                </Link>
                <Link href="#/packages" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Job Packages
                </Link>
                <Link href="#/employer" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
                  Employer Dashboard
                </Link>
            </Stack>
          </Grid>

          {/* Social / Follow column (replaces download app) */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'white' }}>
              Follow JOBES
            </Typography>
            <Stack spacing={1} sx={{ mb: 2 }}>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                Stay connected — follow us on social media for updates and opportunities.
              </Typography>
              <Stack direction="row" spacing={1}>
                <IconButton
                  aria-label="facebook"
                  sx={(t) => ({ width: 44, height: 44, p: 0, color: 'white', borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)', transition: 'all 0.25s ease', '&:hover': { transform: 'translateY(-4px)', bgcolor: `linear-gradient(90deg, ${t.palette.primary.light}, ${t.palette.primary.main})` } })}
                >
                  <Facebook />
                </IconButton>
                <IconButton
                  aria-label="twitter"
                  sx={(t) => ({ width: 44, height: 44, p: 0, color: 'white', borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)', transition: 'all 0.25s ease', '&:hover': { transform: 'translateY(-4px)', bgcolor: `linear-gradient(90deg, ${t.palette.info.light}, ${t.palette.info.main})` } })}
                >
                  <Twitter />
                </IconButton>
                <IconButton
                  aria-label="linkedin"
                  sx={(t) => ({ width: 44, height: 44, p: 0, color: 'white', borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)', transition: 'all 0.25s ease', '&:hover': { transform: 'translateY(-4px)', bgcolor: `linear-gradient(90deg, ${t.palette.secondary.light}, ${t.palette.secondary.main})` } })}
                >
                  <LinkedIn />
                </IconButton>
                <IconButton
                  aria-label="instagram"
                  sx={(t) => ({ width: 44, height: 44, p: 0, color: 'white', borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)', transition: 'all 0.25s ease', '&:hover': { transform: 'translateY(-4px)', bgcolor: `linear-gradient(90deg, ${t.palette.error.light}, ${t.palette.error.main})` } })}
                >
                  <Instagram />
                </IconButton>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 5, borderColor: 'rgba(255,255,255,0.12)' }} />

        {/* Support + center logo + links */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, position: 'relative' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Phone sx={{ color: 'rgba(255,255,255,0.9)' }} />
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600 }}>
              Support Line: <Box component="span" sx={{ color: 'secondary.main', ml: 1 }}>+099-035 7398 3465</Box>
            </Typography>
          </Box>

          {/* Center circular logo */}
            <Box sx={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: -44 }}>
            <Box sx={(theme) => ({ width: 88, height: 88, borderRadius: '50%', background: theme.palette.background.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.2)', border: `3px solid ${theme.palette.primary.main}` })}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography sx={{ fontWeight: 800, color: (t) => t.palette.primary.main }}>JOBES</Typography>
                <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>Job Portal</Typography>
              </Box>
            </Box>
          </Box>

          <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
            <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
              Privacy Policy
            </Link>
            <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
              Terms of Services
            </Link>
            <Link href="#" underline="none" sx={{ color: 'rgba(255,255,255,0.85)', '&:hover': { color: 'primary.light' } }}>
              Our Sitemap
            </Link>
          </Stack>
        </Box>

        {/* Bottom copyright and social row (spaced below the circle) */}
        <Box sx={{ mt: 8, pt: 4, borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
            © 2025 JOBES. All rights reserved. Design By Egenslab
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)', mr: 1 }}>Follow JOBES:</Typography>
            <IconButton size="small" aria-label="facebook" sx={(t) => ({ width: 36, height: 36, p: 0, color: 'white', bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '50%', border: `1px solid rgba(255,255,255,0.06)`, '&:hover': { bgcolor: `linear-gradient(90deg, ${t.palette.primary.light}, ${t.palette.primary.main})`, transform: 'translateY(-3px)' } })}>
              <Facebook fontSize="small" />
            </IconButton>
            <IconButton size="small" aria-label="twitter" sx={(t) => ({ width: 36, height: 36, p: 0, color: 'white', bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '50%', border: `1px solid rgba(255,255,255,0.06)`, '&:hover': { bgcolor: `linear-gradient(90deg, ${t.palette.info.light}, ${t.palette.info.main})`, transform: 'translateY(-3px)' } })}>
              <Twitter fontSize="small" />
            </IconButton>
            <IconButton size="small" aria-label="linkedin" sx={(t) => ({ width: 36, height: 36, p: 0, color: 'white', bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '50%', border: `1px solid rgba(255,255,255,0.06)`, '&:hover': { bgcolor: `linear-gradient(90deg, ${t.palette.secondary.light}, ${t.palette.secondary.main})`, transform: 'translateY(-3px)' } })}>
              <LinkedIn fontSize="small" />
            </IconButton>
            <IconButton size="small" aria-label="instagram" sx={(t) => ({ width: 36, height: 36, p: 0, color: 'white', bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '50%', border: `1px solid rgba(255,255,255,0.06)`, '&:hover': { bgcolor: `linear-gradient(90deg, ${t.palette.error.light}, ${t.palette.error.main})`, transform: 'translateY(-3px)' } })}>
              <Instagram fontSize="small" />
            </IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;

import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import programmingSvg from '../../assets/svg/programming.svg';
import designSvg from '../../assets/svg/design.svg';
import engineeringSvg from '../../assets/svg/engineering.svg';

const featured = [
  { title: 'UI/UX Engineer', company: 'Germain Group Ltd', salary: '$80 - $110 / month', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=60' },
  { title: 'React JS Developer', company: 'UX.UI Company', salary: '$80K - $110K / month', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60' },
  { title: 'WordPress Developer', company: 'Markoian Ltd', salary: '$60 - $80 / month', img: 'https://images.unsplash.com/photo-1536305030016-41f2e2ea5a8d?auto=format&fit=crop&w=800&q=60' }
];

const FeaturedJobs = () => (
  <Container maxWidth="lg" sx={{ py: 8 }}>
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 700 }}>JOBES Latest Job</Typography>
      <Typography color="text.secondary">To choose your trending job dream & to make future bright.</Typography>
    </Box>

    <Grid container spacing={3}>
      {featured.map((j, idx) => (
        <Grid item xs={12} md={4} key={idx}>
          <Card sx={{ overflow: 'hidden', '&:hover img': { transform: 'scale(1.06)' } }}>
            <Box sx={{ overflow: 'hidden', height: 200 }}>
              <Box component="img" src={j.img} alt={j.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} onError={(e)=>{ e.target.onerror=null; e.target.src='https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60'; }} />
            </Box>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>{j.title}</Typography>
              <Typography variant="subtitle2" color="text.secondary">{j.company}</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                <Typography variant="subtitle2" color="success.main" sx={{ fontWeight: 700 }}>{j.salary}</Typography>
                <Button variant="contained" size="small">Apply Now</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default FeaturedJobs;
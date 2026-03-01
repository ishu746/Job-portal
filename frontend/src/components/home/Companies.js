import React from 'react';
import { Container, Box, Typography, Grid, Card } from '@mui/material';
import company1 from '../../assets/svg/company1.svg';
import company2 from '../../assets/svg/company2.svg';
import company3 from '../../assets/svg/company3.svg';

const companies = [
  { name: 'Norland Group', location: 'New-York, USA', vacancies: 14, logo: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=400&q=60' },
  { name: 'UI.UX Company Ltd', location: 'Dhaka, Bangladesh', vacancies: 20, logo: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=400&q=60' },
  { name: 'Germain Group Ltd', location: 'Dhaka, Bangladesh', vacancies: 40, logo: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=60' }
];

const Companies = () => (
  <Container maxWidth="lg" sx={{ py: 8 }}>
    <Box sx={{ textAlign: 'center', mb: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 700 }}>Top Level Recruiters</Typography>
      <Typography color="text.secondary">Find the best companies and their current vacancies</Typography>
    </Box>

    <Grid container spacing={3}>
      {companies.map((c, idx) => (
        <Grid item xs={12} md={4} key={idx}>
          <Card sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, transition: 'transform 0.25s ease', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 30px rgba(2,6,23,0.08)' } }}>
            <Box component="img" src={c.logo} alt={c.name} sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1 }} onError={(e)=>{ e.target.onerror=null; e.target.src='https://images.unsplash.com/photo-1557800636-894a64c1696f?auto=format&fit=crop&w=400&q=60'; }} />
            <Box>
              <Typography sx={{ fontWeight: 700 }}>{c.name}</Typography>
              <Typography variant="caption" color="text.secondary">{c.location}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>{c.vacancies} Vacancies</Typography>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Container>
);

export default Companies;
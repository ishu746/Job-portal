import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';

const Pages = () => {
  const items = [
    { title: 'About Us', path: '/pages/about' },
    { title: 'Pricing', path: '/pages/pricing' },
    { title: 'How it works', path: '/pages/how-it-works' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>Pages</Typography>
      <Grid container spacing={3}>
        {items.map((it) => (
          <Grid item xs={12} md={4} key={it.path}>
            <Card>
              <CardContent>
                <Typography variant="h6">{it.title}</Typography>
                <Box sx={{ mt: 2 }}>
                  <Link to={it.path}>View</Link>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Pages;

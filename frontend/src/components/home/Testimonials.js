import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, Rating } from '@mui/material';

const testimonials = [
  { name: 'Jordan Miycol', role: 'UI/UX Engineer', text: 'Found my dream job in just 2 weeks!', rating: 5 },
  { name: 'Jacoline Frangly', role: 'React Developer', text: 'Amazing platform with great opportunities', rating: 5 },
  { name: 'Alex Brown', role: 'Product Manager', text: 'Best job portal I\'ve used so far', rating: 4 }
];

const Testimonials = () => (
  <Box sx={{ bgcolor: 'background.default', py: 8 }}>
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>Feedback Of Users</Typography>
        <Typography color="text.secondary">Success stories from job seekers and employers</Typography>
      </Box>

      <Grid container spacing={3}>
        {testimonials.map((t, idx) => (
          <Grid item xs={12} md={4} key={idx}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
                  <Box sx={{ fontSize: 40 }}>{'👤'}</Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{t.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{t.role}</Typography>
                  </Box>
                </Box>
                <Rating value={t.rating} readOnly sx={{ mb: 2 }} />
                <Typography variant="body2" color="text.secondary">"{t.text}"</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

export default Testimonials;
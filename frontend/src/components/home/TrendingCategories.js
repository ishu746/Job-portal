import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import engineeringSvg from '../../assets/svg/engineering.svg';
import marketingSvg from '../../assets/svg/marketing.svg';
import designSvg from '../../assets/svg/design.svg';
import dataSvg from '../../assets/svg/data.svg';
import programmingSvg from '../../assets/svg/programming.svg';

const categories = [
  { title: 'Engineering', count: 240, img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60' },
  { title: 'Marketing', count: 44, img: 'https://unsplash.com/photos/white-printing-paper-with-marketing-strategy-text-yktK2qaiVHI' },
  { title: 'UI/UX Design', count: 45, img: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=60' },
  { title: 'Data Analyst', count: 57, img: 'https://images.unsplash.com/photo-1508873699372-7ae3f5d7b3f9?auto=format&fit=crop&w=800&q=60' },
  { title: 'Programming', count: 95, img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60' },
];

const TrendingCategories = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 700 }}>Trending Jobs Category</Typography>
        <Typography color="text.secondary">To choose your trending job dream & to make future bright.</Typography>
      </Box>

      <Grid container spacing={3}>
        {categories.map((c, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card sx={{ display: 'flex', gap: 2, alignItems: 'center', p: 2, transition: 'transform 0.25s ease, box-shadow 0.25s ease', '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 12px 30px rgba(2,6,23,0.12)' } }}>
              <Box sx={{ width: 90, height: 70, overflow: 'hidden', borderRadius: 1 }}>
                <Box component="img" src={c.img} alt={c.title} sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.45s ease' }} onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60'; }} />
              </Box>
              <CardContent sx={{ p: 0 }}>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{c.title}</Typography>
                <Typography variant="caption" color="text.secondary">Job Available: {c.count}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 4 }}>
        <Button variant="text" color="primary" >Explore More</Button>
      </Box>
    </Container>
  );
};

export default TrendingCategories;

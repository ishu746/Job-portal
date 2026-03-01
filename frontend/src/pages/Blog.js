import React from 'react';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';

const Blog = () => {
  const posts = [
    { id: 1, title: 'How to write a winning resume' },
    { id: 2, title: 'Top 10 interview tips' }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" sx={{ mb: 3 }}>Blog</Typography>
      <Grid container spacing={3}>
        {posts.map(p => (
          <Grid item xs={12} md={6} key={p.id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Blog;

import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

const GOLD = '#f5c518';

export default function MovieCard({ movie }) {
  const { title = 'Untitled', rating, poster, description } = movie;
  const hasRating = rating !== undefined && rating !== null && rating !== '';

  const [failedPoster, setFailedPoster] = React.useState(null);
  const showPoster = Boolean(poster) && failedPoster !== poster;

  return (
    <Card
      elevation={0}
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 345,
        aspectRatio: '2 / 3',
        borderRadius: '24px',
        overflow: 'hidden',
        color: '#fff',
        bgcolor: '#0f1014',
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 12px 32px rgba(0,0,0,0.28)',
        transition: 'transform .4s ease, box-shadow .4s ease',
        '@media (hover: hover)': {
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 28px 56px rgba(0,0,0,0.45)',
          },
          '&:hover .movie-poster': { transform: 'scale(1.07)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          '&, & .movie-poster': { transition: 'none' },
          '&:hover, &:hover .movie-poster': { transform: 'none' },
        },
      }}
    >
      {showPoster ? (
        <CardMedia
          component="img"
          className="movie-poster"
          image={poster}
          alt={`${title} poster`}
          loading="lazy"
          onError={() => setFailedPoster(poster)}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform .7s ease',
          }}
        />
      ) : (
       
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            fontSize: 120,
            fontWeight: 800,
            color: 'rgba(255,255,255,0.12)',
            background: 'linear-gradient(145deg, #2a2d3a, #0f1014)',
          }}
        >
          {title.charAt(0).toUpperCase()}
        </Box>
      )}

     
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to top, rgba(8,9,12,0.97) 0%, rgba(8,9,12,0.85) 28%, rgba(8,9,12,0) 62%)',
        }}
      />

      {hasRating && (
        <Box
          aria-label={`Rating: ${rating} out of 10`}
          role="img"
          sx={{
            position: 'absolute',
            top: 16,
            right: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 0.75,
            px: 1.5,
            py: 0.75,
            borderRadius: 999,
            bgcolor: 'rgba(15,16,20,0.55)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.16)',
          }}
        >
          <Box component="span" sx={{ color: GOLD, fontSize: 16, lineHeight: 1 }}>
            ★
          </Box>
          <Typography component="span" sx={{ fontSize: 14, fontWeight: 700 }}>
            {rating}
          </Typography>
          <Typography component="span" sx={{ fontSize: 12, opacity: 0.65 }}>
            /10
          </Typography>
        </Box>
      )}

      <Box sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: 3 }}>
        <Box sx={{ width: 36, height: 3, borderRadius: 2, bgcolor: GOLD, mb: 1.5 }} />
        <Typography
          component="h3"
          sx={{
            fontSize: 24,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            mb: description ? 1 : 0,
          }}
        >
          {title}
        </Typography>

        {description && (
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255,255,255,0.72)',
              lineHeight: 1.6,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {description}
          </Typography>
        )}
      </Box>
    </Card>
  );
}
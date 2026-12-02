import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import MovieCard from './MovieCard';
import moviesData from '../../Data/Movie';

const GOLD = '#f5c518';
const PER_PAGE = 4;
const STORAGE_KEY = 'movies';

// Films enregistrés par le dashboard, sinon les films par défaut
function loadMovies() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : moviesData;
  } catch {
    return moviesData;
  }
}

export default function MovieList({ movies }) {
  const [storedMovies] = React.useState(loadMovies);
  const allMovies = movies ?? storedMovies;

  const [order, setOrder] = React.useState('asc'); // 'asc' = A–Z, 'desc' = Z–A
  const [visibleCount, setVisibleCount] = React.useState(PER_PAGE);

  // Tri alphabétique par titre (sur une copie, sans modifier les données)
  const sortedMovies = React.useMemo(() => {
    const list = [...allMovies].sort((a, b) =>
      (a.title || '').localeCompare(b.title || '', undefined, {
        sensitivity: 'base',
        numeric: true,
      })
    );
    return order === 'asc' ? list : list.reverse();
  }, [allMovies, order]);

  const visibleMovies = sortedMovies.slice(0, visibleCount);
  const hasMore = visibleCount < sortedMovies.length;

  const toggleOrder = () => setOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  const showMore = () => setVisibleCount((count) => count + PER_PAGE);

  return (
    <Box
      component="section"
      sx={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        px: { xs: 2, sm: 4, lg: 6 },
        py: { xs: 4, md: 7 },
        color: '#fff',
        background:
          'radial-gradient(ellipse at top, #1b1e2b 0%, #0b0c10 55%, #07080a 100%)',
      }}
    >
      <Box sx={{ maxWidth: 1320, mx: 'auto' }}>
        <Box
          component="header"
          sx={{
            mb: { xs: 3, md: 5 },
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography
              sx={{
                color: GOLD,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                mb: 1,
              }}
            >
              À l'affiche
            </Typography>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: 30, md: 44 },
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Films tendance
            </Typography>
          </Box>

          {/* Bouton de tri A–Z / Z–A */}
          <Button
            onClick={toggleOrder}
            variant="outlined"
            aria-label={`Trier les films, ordre actuel ${
              order === 'asc' ? 'A à Z' : 'Z à A'
            }`}
            sx={{
              color: GOLD,
              borderColor: 'rgba(245,197,24,0.5)',
              borderRadius: 999,
              px: 3,
              py: 1,
              textTransform: 'none',
              fontWeight: 700,
              '&:hover': { bgcolor: 'rgba(245,197,24,0.12)', borderColor: GOLD },
            }}
          >
            Trier : {order === 'asc' ? 'A → Z' : 'Z → A'}
          </Button>
        </Box>

        {/* 1 carte par ligne sur téléphone, 2 sur tablette, 4 sur ordinateur */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 345px)',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))',
            },
            justifyContent: 'center',
            gap: { xs: 3, md: 2, lg: 3.5 },
          }}
        >
          {visibleMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </Box>

        {hasMore && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
            <Button
              variant="contained"
              size="large"
              onClick={showMore}
              sx={{
                bgcolor: GOLD,
                color: '#0b0c10',
                fontWeight: 700,
                borderRadius: 999,
                px: 5,
                '&:hover': { bgcolor: '#ffd633' },
              }}
            >
              Show film
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}
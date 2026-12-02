import * as React from 'react';
import { Link } from 'react-router-dom'; // Link for navigation
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import moviesData from '../Data/Movie';

const STORAGE_KEY = 'movies'; // Define the storage key for localStorage

function loadMovies() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : moviesData;
  } catch {
    return moviesData;
  }
}
const GOLD = '#f5c518';
const GOLD_GRADIENT = 'linear-gradient(135deg, #ffe58a 0%, #f5c518 50%, #c8930a 100%)';
const SIDEBAR_WIDTH = 250;

const drawerPaper = {
  width: SIDEBAR_WIDTH,
  bgcolor: '#0f1014',
  backgroundImage: 'none',
  borderRight: '1px solid rgba(255,255,255,0.08)',
  color: '#fff',
};

const NAV = [{ label: 'Dashboard', icon: '▦' }];



const panelSx = {
  borderRadius: '20px',
  p: 3,
  bgcolor: 'rgba(255,255,255,0.035)',
  border: '1px solid rgba(255,255,255,0.08)',
};

const fieldSx = {
  mb: 2,
  '& .MuiInputBase-root': { color: '#fff', borderRadius: '12px' },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.6)' },
  '& .MuiInputLabel-root.Mui-focused': { color: GOLD },
  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.16)' },
  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.3)' },
  '& .Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: GOLD },
};



function SidebarContent({ active, onSelect }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', p: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4, px: 1 }}>
        <Box
          aria-hidden
          sx={{
            width: 40,
            height: 40,
            borderRadius: '12px',
            display: 'grid',
            placeItems: 'center',
            background: GOLD_GRADIENT,
            color: '#0b0c10',
            boxShadow: '0 6px 20px rgba(245,197,24,0.35)',
          }}
        >
          ▶
        </Box>
        <Typography sx={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>
          Movie<Box component="span" sx={{ color: GOLD }}>Admin</Box>
        </Typography>
      </Box>

      <Typography
        sx={{
          px: 1,
          mb: 1,
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.4)',
        }}
      >
        MENU
      </Typography>

      {NAV.map((item) => {
        const isActive = active === item.label;
        return (
          <Button
            key={item.label}
            onClick={() => onSelect(item.label)}
            sx={{
              justifyContent: 'flex-start',
              gap: 1.5,
              py: 1.3,
              px: 2,
              mb: 0.5,
              borderRadius: '12px',
              textTransform: 'none',
              fontSize: 15,
              fontWeight: 600,
              color: isActive ? '#0b0c10' : 'rgba(255,255,255,0.72)',
              background: isActive ? GOLD_GRADIENT : 'transparent',
              '&:hover': isActive
                ? {}
                : { bgcolor: 'rgba(255,255,255,0.07)', color: '#fff' },
            }}
          >
            <span aria-hidden>{item.icon}</span>
            {item.label}
          </Button>
        );
      })}

      <Box sx={{ flexGrow: 1 }} />

      <Box
        sx={{
          p: 2,
          borderRadius: '16px',
          bgcolor: 'rgba(245,197,24,0.08)',
          border: '1px solid rgba(245,197,24,0.22)',
        }}
      >
        <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>Need help?</Typography>
        <Typography sx={{ fontSize: 12.5, color: 'rgba(255,255,255,0.6)' }}>
          Check the documentation or contact support.
        </Typography>
      </Box>
    </Box>
  );
}

function StatCard({ label, value, delta, icon }) {
  const positive = delta >= 0;
  return (
    <Box sx={panelSx}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography sx={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', mb: 1 }}>
            {label}
          </Typography>
          <Typography sx={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.02em' }}>
            {value}
          </Typography>
        </Box>
        <Box
          aria-hidden
          sx={{
            width: 44,
            height: 44,
            borderRadius: '14px',
            display: 'grid',
            placeItems: 'center',
            fontSize: 20,
            bgcolor: 'rgba(245,197,24,0.12)',
            border: '1px solid rgba(245,197,24,0.25)',
          }}
        >
          {icon}
        </Box>
      </Box>
      <Typography
        sx={{
          mt: 1.5,
          fontSize: 13,
          fontWeight: 600,
          color: positive ? '#4ade80' : '#f87171',
        }}
      >
        {positive ? '▲' : '▼'} {Math.abs(delta)}%
        <Box component="span" sx={{ color: 'rgba(255,255,255,0.45)', fontWeight: 400 }}>
          {' '}
          vs last month
        </Box>
      </Typography>
    </Box>
  );
}



function AddMovieDialog({ open, onClose, onAdd }) {
  const empty = { title: '', rating: '', poster: '', description: '' };
  const [form, setForm] = React.useState(empty);

  const change = (field) => (event) =>
    setForm((prev) => ({ ...prev, [field]: event.target.value }));

  const close = () => {
    setForm(empty);
    onClose();
  };

  const submit = () => {
    if (!form.title.trim()) return;
    onAdd({
      id: Date.now(),
      title: form.title.trim(),
      rating: form.rating === '' ? null : Number(form.rating),
      poster: form.poster.trim(),
      description: form.description.trim(),
    });
    close();
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            bgcolor: '#0f1014',
            backgroundImage: 'none',
            color: '#fff',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        },
      }}
    >
      <DialogTitle sx={{ fontWeight: 800 }}>Add a movie</DialogTitle>
      <DialogContent sx={{ pt: '8px !important' }}>
        <TextField
          fullWidth
          required
          label="Title"
          value={form.title}
          onChange={change('title')}
          sx={fieldSx}
        />
        <TextField
          fullWidth
          label="Rating (0 to 10)"
          type="number"
          value={form.rating}
          onChange={change('rating')}
          slotProps={{ htmlInput: { min: 0, max: 10, step: 0.1 } }}
          sx={fieldSx}
        />
        <TextField
          fullWidth
          label="Poster URL"
          value={form.poster}
          onChange={change('poster')}
          sx={fieldSx}
        />
        <TextField
          fullWidth
          multiline
          minRows={3}
          label="Description"
          value={form.description}
          onChange={change('description')}
          sx={{ ...fieldSx, mb: 0 }}
        />
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={close} sx={{ color: 'rgba(255,255,255,0.7)', textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          onClick={submit}
          disabled={!form.title.trim()}
          variant="contained"
          sx={{
            textTransform: 'none',
            fontWeight: 700,
            borderRadius: 999,
            px: 3,
            bgcolor: GOLD,
            color: '#0b0c10',
            '&:hover': { bgcolor: '#ffd633' },
            '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)' },
          }}
        >
          Add movie
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default function Dashboard() {
  const [movies, setMovies] = React.useState(loadMovies);
  const [query, setQuery] = React.useState('');
  const [active, setActive] = React.useState('Dashboard');
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const rated = movies.filter((m) => typeof m.rating === 'number');
  const average = rated.length
    ? (rated.reduce((sum, m) => sum + m.rating, 0) / rated.length).toFixed(1)
    : '-';

  const filtered = movies.filter((m) =>
    (m.title || '').toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleSelect = (label) => {
    setActive(label);
    setMobileOpen(false);
  };
const addMovie = (movie) => {
    const updatedMovies = [movie, ...movies];
    setMovies(updatedMovies);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMovies)); // Save to localStorage
  };

  const removeMovie = (id) => {
    const updatedMovies = movies.filter((m) => m.id !== id);
    setMovies(updatedMovies);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMovies)); // Update localStorage
  };


  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        color: '#fff',
        background: 'radial-gradient(ellipse at top, #1b1e2b 0%, #0b0c10 55%, #07080a 100%)',
      }}
    >
      {/* Sidebar : ordinateur */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': drawerPaper,
        }}
      >
        <SidebarContent active={active} onSelect={handleSelect} />
      </Drawer>

      {/* Sidebar : téléphone et tablette */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: 'block', md: 'none' }, '& .MuiDrawer-paper': drawerPaper }}
      >
        <SidebarContent active={active} onSelect={handleSelect} />
      </Drawer>

      {/* Contenu */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          px: { xs: 2, sm: 4 },
          py: { xs: 2.5, md: 4 },
        }}
      >
        {/* Back to Home button */}
        <Box sx={{ mb: 2 }}>
          <Button
            component={Link}
            to="/"
            variant="outlined"
            sx={{
              color: GOLD,
              borderColor: GOLD,
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: 999,
              '&:hover': { bgcolor: GOLD, color: '#0b0c10', borderColor: GOLD },
            }}
          >
            ← Back to Home
          </Button>
        </Box>

        {/* Barre du haut */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mb: 4,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '12px',
              }}
            >
              ☰
            </IconButton>
            <Box>
              <Typography
                sx={{
                  color: GOLD,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                }}
              >
                Admin
              </Typography>
              <Typography
                component="h1"
                sx={{ fontSize: { xs: 26, md: 34 }, fontWeight: 800, letterSpacing: '-0.03em' }}
              >
                {active}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
              <Typography sx={{ fontSize: 14, fontWeight: 700 }}>Admin</Typography>
              <Typography sx={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                admin@movieapp.com
              </Typography>
            </Box>
            <Avatar sx={{ bgcolor: GOLD, color: '#0b0c10', fontWeight: 800 }}>A</Avatar>
          </Box>
        </Box>

        {/* Statistiques */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(2, 1fr)',
            },
            gap: 3,
            mb: 3,
          }}
        >
          <StatCard label="Total movies" value={movies.length} delta={12.5} icon="🎬" />
          <StatCard label="Average rating" value={average} delta={3.2} icon="★" />
         
        </Box>

    
           

        {/* Tableau des films */}
        <Box sx={panelSx}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              mb: 2.5,
            }}
          >
            <Typography sx={{ fontSize: 18, fontWeight: 700 }}>Movies</Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <TextField
                size="small"
                placeholder="Search a movie..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                sx={{
                  minWidth: { xs: 0, sm: 240 },
                  flexGrow: { xs: 1, sm: 0 },
                  '& .MuiInputBase-root': { color: '#fff', borderRadius: 999 },
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.16)',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.3)',
                  },
                  '& .Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: GOLD },
                }}
              />
              <Button
                variant="contained"
                onClick={() => setDialogOpen(true)}
                sx={{
                  textTransform: 'none',
                  fontWeight: 700,
                  borderRadius: 999,
                  px: 3,
                  bgcolor: GOLD,
                  color: '#0b0c10',
                  '&:hover': { bgcolor: '#ffd633' },
                }}
              >
                + Add movie
              </Button>
            </Box>
          </Box>

          <TableContainer>
            <Table size="medium">
              <TableHead>
                <TableRow>
                  {['Movie', 'Rating', 'Actions'].map((head, i) => (
                    <TableCell
                      key={head}
                      align={i === 2 ? 'right' : 'left'}
                      sx={{
                        color: 'rgba(255,255,255,0.5)',
                        fontSize: 12,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        borderBottom: '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {filtered.map((movie) => {
                  const published = typeof movie.rating === 'number';
                  return (
                    <TableRow key={movie.id} hover sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' } }}>
                      <TableCell sx={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Avatar
                            variant="rounded"
                            src={movie.poster || undefined}
                            alt={movie.title}
                            sx={{
                              width: 40,
                              height: 56,
                              borderRadius: '8px',
                              bgcolor: '#2a2d3a',
                              color: 'rgba(255,255,255,0.6)',
                              fontWeight: 800,
                            }}
                          >
                            {(movie.title || '?').charAt(0).toUpperCase()}
                          </Avatar>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>
                              {movie.title}
                            </Typography>
                            <Typography
                              noWrap
                              sx={{
                                color: 'rgba(255,255,255,0.45)',
                                fontSize: 12.5,
                                maxWidth: { xs: 140, md: 360 },
                              }}
                            >
                              {movie.description}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell sx={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        {published ? (
                          <Box component="span" sx={{ fontWeight: 700 }}>
                            <Box component="span" sx={{ color: GOLD }}>★ </Box>
                            {movie.rating}
                          </Box>
                        ) : (
                          '-'
                        )}
                      </TableCell>
                     
                      <TableCell
                        align="right"
                        sx={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                      >
                        <Button
                          size="small"
                          onClick={() => removeMovie(movie.id)}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 600,
                            color: '#f87171',
                            borderRadius: 999,
                            '&:hover': { bgcolor: 'rgba(248,113,113,0.12)' },
                          }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}

                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={3}
                      align="center"
                      sx={{ color: 'rgba(255,255,255,0.5)', py: 5, borderBottom: 'none' }}
                    >
                      No movies found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      <AddMovieDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onAdd={addMovie}
      />
    </Box>
  );
}
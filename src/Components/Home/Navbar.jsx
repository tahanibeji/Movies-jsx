import * as React from 'react';
import { Link } from 'react-router-dom';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField'; // Import TextField

const GOLD = '#f5c518';
const GOLD_GRADIENT =
  'linear-gradient(135deg, #ffe58a 0%, #f5c518 50%, #c8930a 100%)';

const LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Movies', href: '/#movies' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar({ isAuth = false }) {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: '#0b0c10',
        backgroundImage: 'none',
        borderBottom: '1px solid rgba(245,197,24,0.3)',
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1200,
          width: '100%',
          mx: 'auto',
          justifyContent: 'space-between',
          minHeight: { xs: 64, md: 80 },
        }}
      >
        <Box
          component={Link}
          to="/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '12px',
              display: 'grid',
              placeItems: 'center',
              background: GOLD_GRADIENT,
              color: '#0b0c10',
            }}
          >
            ▶
          </Box>

          <Typography sx={{ fontSize: 21, fontWeight: 800, color: 'white' }}>
            Movie
            <Box component="span" sx={{ color: GOLD }}>
              App
            </Box>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <TextField // Adjusted TextField for larger size
            variant="outlined"
            placeholder="Search..."
            size="small"
            sx={{
              bgcolor: 'white',
              borderRadius: '5px',
              width: '300px', // Set a larger width
              '& .MuiOutlinedInput-root': {
                '& fieldset': {
                  borderColor: 'rgba(245,197,24,0.3)',
                },
                '&:hover fieldset': {
                  borderColor: GOLD,
                },
              },
            }}
          />

          {LINKS.map((link) => (
            <Button
              key={link.label}
              component="a"
              href={link.href}
              sx={{
                color: 'white',
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': { color: GOLD },
                display: { xs: 'none', sm: 'inline-flex' },
              }}
            >
              {link.label}
            </Button>
          ))}

          <Button
            component={Link}
            to={isAuth ? '/dashboard' : '/login'}
            sx={{
              background: GOLD_GRADIENT,
              color: '#0b0c10',
              borderRadius: '25px',
              px: 3,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { opacity: 0.85 },
            }}
          >
            {isAuth ? 'Dashboard' : 'Sign In'}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
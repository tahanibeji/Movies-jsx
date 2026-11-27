import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useScrollTrigger from '@mui/material/useScrollTrigger';

const GOLD = '#f5c518';
const GOLD_GRADIENT = 'linear-gradient(135deg, #ffe58a 0%, #f5c518 50%, #c8930a 100%)';

const LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Movies', href: '#movies' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState('Home');
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 10 });

  const select = (label) => {
    setActive(label);
    setOpen(false);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: scrolled ? 'rgba(9,10,14,0.78)' : '#0b0c10',
        backgroundImage: 'none',
        backdropFilter: 'blur(18px) saturate(160%)',
        WebkitBackdropFilter: 'blur(18px) saturate(160%)',
        boxShadow: scrolled ? '0 12px 32px rgba(0,0,0,0.45)' : 'none',
        transition: 'background-color .3s ease, box-shadow .3s ease',
        // fine ligne dorée sous la barre
        '&::after': {
          content: '""',
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(245,197,24,0.55), transparent)',
        },
      }}
    >
      <Toolbar
        sx={{
          width: '100%',
          maxWidth: 1320,
          mx: 'auto',
          boxSizing: 'border-box',
          justifyContent: 'space-between',
          minHeight: { xs: 64, md: 80 },
        }}
      >
        {/* Logo */}
        <Box
          component="a"
          href="#"
          onClick={() => select('Home')}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }}
        >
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
              fontSize: 16,
              boxShadow: '0 6px 20px rgba(245,197,24,0.35)',
            }}
          >
            ▶
          </Box>
          <Typography
            component="span"
            sx={{ fontSize: 21, fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}
          >
            Movie
            <Box component="span" sx={{ color: GOLD }}>
              App
            </Box>
          </Typography>
        </Box>

        {/* Liens : tablette et ordinateur */}
        <Box
          component="nav"
          sx={{
            display: { xs: 'none', sm: 'flex' },
            gap: 0.5,
            p: 0.6,
            borderRadius: 999,
            bgcolor: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.09)',
          }}
        >
          {LINKS.map((link) => {
            const isActive = active === link.label;
            return (
              <Button
                key={link.label}
                href={link.href}
                onClick={() => select(link.label)}
                aria-current={isActive ? 'page' : undefined}
                sx={{
                  px: { sm: 2, md: 3 },
                  borderRadius: 999,
                  textTransform: 'none',
                  fontWeight: 600,
                  color: isActive ? '#0b0c10' : 'rgba(255,255,255,0.72)',
                  background: isActive ? GOLD_GRADIENT : 'transparent',
                  transition: 'color .25s ease, background-color .25s ease',
                  '&:hover': {
                    color: isActive ? '#0b0c10' : '#fff',
                    ...(!isActive && { bgcolor: 'rgba(255,255,255,0.08)' }),
                  },
                }}
              >
                {link.label}
              </Button>
            );
          })}
        </Box>

        {/* Bouton menu : téléphone */}
        <IconButton
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          sx={{
            display: { xs: 'inline-flex', sm: 'none' },
            width: 40,
            height: 40,
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '12px',
          }}
        >
          ☰
        </IconButton>
      </Toolbar>

      {/* Menu latéral : téléphone */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              p: 2,
              bgcolor: '#0f1014',
              backgroundImage: 'none',
              borderLeft: '1px solid rgba(245,197,24,0.25)',
            },
          },
        }}
      >
        <IconButton
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          sx={{ alignSelf: 'flex-end', color: '#fff', mb: 2 }}
        >
          ✕
        </IconButton>
        {LINKS.map((link) => (
          <Button
            key={link.label}
            href={link.href}
            onClick={() => select(link.label)}
            sx={{
              justifyContent: 'flex-start',
              py: 1.5,
              px: 2,
              mb: 0.5,
              borderRadius: '12px',
              textTransform: 'none',
              fontSize: 17,
              fontWeight: 600,
              color: active === link.label ? GOLD : '#fff',
              bgcolor: active === link.label ? 'rgba(245,197,24,0.1)' : 'transparent',
            }}
          >
            {link.label}
          </Button>
        ))}
      </Drawer>
    </AppBar>
  );
}
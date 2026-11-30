
import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ setIsAuth }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuth(false);
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h2>
          Movie<span style={{ color: '#f5c518' }}>App</span>
        </h2>

        <button style={styles.logout} onClick={handleLogout}>
          Logout
        </button>
      </header>

      <main style={styles.content}>
        <h1>Welcome to your Dashboard!</h1>
        <p style={{ color: '#aaa' }}>
          Manage your movie experience.
        </p>

        <div style={styles.cards}>
          <div style={styles.card}>
            <h2>Movies</h2>
            <p>Explore your movie collection.</p>
          </div>

          <div style={styles.card}>
            <h2>Favorites</h2>
            <p>Discover your favorite movies.</p>
          </div>

          <div style={styles.card}>
            <h2>Categories</h2>
            <p>Explore different movie genres.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0b0c10',
    color: 'white',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 6%',
    background: '#17191f',
    borderBottom: '1px solid #333',
  },
  logout: {
    background: '#f5c518',
    border: 'none',
    padding: '12px 25px',
    borderRadius: '20px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
  content: {
    padding: '50px 6%',
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '40px',
  },
  card: {
    background: '#17191f',
    border: '1px solid #333',
    borderLeft: '4px solid #f5c518',
    borderRadius: '12px',
    padding: '25px',
  },
};

export default Dashboard;


import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Login({ setIsAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    setIsAuth(true);
    navigate('/dashboard');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.logo}>
          Movie<span style={{ color: '#f5c518' }}>App</span>
        </h1>

        <h2>Welcome Back!</h2>
        <p style={styles.text}>Sign in to your account</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <input
            style={styles.input}
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button style={styles.button} type="submit">
            Sign In
          </button>
        </form>

        <p style={styles.footer}>
          Discover your favorite movies.
        </p>

        <Link to="/" style={styles.link}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0b0c10',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    color: 'white',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    width: '350px',
    maxWidth: '85%',
    padding: '35px',
    background: '#17191f',
    border: '1px solid #333',
    borderRadius: '18px',
    boxShadow: '0 15px 40px rgba(0,0,0,0.5)',
  },
  logo: {
    textAlign: 'center',
    fontSize: '28px',
    marginBottom: '30px',
  },
  text: {
    color: '#aaa',
    marginBottom: '25px',
  },
  input: {
    width: '100%',
    boxSizing: 'border-box',
    padding: '14px',
    marginTop: '10px',
    marginBottom: '20px',
    background: '#0b0c10',
    border: '1px solid #444',
    borderRadius: '8px',
    color: 'white',
  },
  button: {
    width: '100%',
    padding: '14px',
    background: '#f5c518',
    border: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
  footer: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: '25px',
  },
  link: {
    display: 'block',
    textAlign: 'center',
    color: '#f5c518',
    textDecoration: 'none',
    marginTop: '20px',
  },
};

export default Login;

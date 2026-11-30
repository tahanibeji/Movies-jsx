
import React from 'react';

import Navbar from '../Components/Home/Navbar';
import MovieList from '../Components/Home/MovieList';

function Home({ isAuth }) {
  return (
    <>
      <Navbar isAuth={isAuth} />

      <MovieList />
    </>
  );
}

export default Home;

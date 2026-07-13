import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProduct from './components/FeaturedProduct';
import Trending from './components/Trending';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProduct />
      <Trending />
      <Footer />
    </>
  );
}

export default App;

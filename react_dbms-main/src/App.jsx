import React from 'react';
import Header from './components/Header';
import RecipeGrid from './components/RecipeGrid';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    //  <div className="app"  >
    <div>
      <Header />
      {/* <main className="main-content"> */}
        <RecipeGrid />
      {/* </main> */}
      <Footer />
    </div>
  );
}

export default App;

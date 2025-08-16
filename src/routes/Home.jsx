import React from 'react'
import Navbar from '../components/Navbar/Navbar';
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className='Home'>
      <Navbar />
      <h1>Home Sayfası</h1>
      <p>Hoş geldiniz!</p>

      <button >
        <Link to="/enterprises">Enterprices</Link>
      </button>

    </div>
  )
}

export default Home


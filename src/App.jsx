import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './component/Header.jsx'
import Pizza from './component/Pizza.jsx';
import Order from './component/Order.jsx'
import Footer from './component/Footer.jsx';
import AddCart from './component/AddCart.jsx';

function App(selectedPizza, pizzaSize, order) {
  

  
  return (
    <>
      <Header />
      <Order />
      <Footer/>
    </>
  )
}

export default App

import React from 'react'
import Header from './Auth/Header'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Footer from './Auth/Footer'
import Register from './Auth/Register'
import Login from './Auth/Login'
import Index from './Page/Index'
import Home from './Page/Home'
import Menu from './Page/Menu'
import CategoryGrid from './Page/Category'
import Card from './Page/Card'
import { useState } from 'react'
import Dashbord from './Admin/dashbord'

function App() {
const [cart, setcart] = useState([]);
const [showCart, setShowCart] = useState(false);

const addToCart = (product) => {
  setCartItems(prev => {
    const existing = prev.find(item => item.id === product.id);
    if (existing) {
      return prev.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    return [...prev, { ...product, quantity: 1 }];
  });
  setShowCart(true); // Automatically open cart when item is added
};

const updateQuantity = (id, delta) => {
  setCartItems(prev => prev.map(item => {
    if (item.id === id) {
      const newQty = Math.max(1, item.quantity + delta);
      return { ...item, quantity: newQty };
    }
    return item;
  }));
};

const removeItem = (id) => {
  setCartItems(prev => prev.filter(item => item.id !== id));
};
  function Havenavber(){
    return (
      <div>
        <Header/>
        <Outlet/>
        <Footer/>
      </div>
    )
  }
function Notnavber(){
  return (
    <Outlet/>
  )
}
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Notnavber/>}>
            <Route path='/login' element={<Login/>} />
            <Route path='/sigin' element={<Register/>} />
            <Route path='/' element={<Index/>} />
            <Route path='/admin' element={<Dashbord/>}/>
          </Route>
          <Route element={<Havenavber/>}>
             <Route path='/home' element={<Home/>} /> 
             <Route path='/menu' element={<Menu addcart={setcart}/>} /> 
             <Route path='/category' element={<CategoryGrid/>} /> 
             <Route path='/card' element={<Card cartItems={cart}/>} /> 
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App

import React from 'react'
import Navbar from './components/navbar'

import Footer from './components/Footer'
import Home from '../pages/Home'
import Band from '../pages/Band'
import Tour from '../pages/Tour'
import Contact from '../pages/Contact'

import { BrowserRouter, Route, Routes } from 'react-router-dom'



function App() {


  return (
      <>
     <BrowserRouter basename="/SPA_Website">
     <Navbar/>
     <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/band' element={<Band/>}/>
          <Route path='/tour' element={<Tour/>}/>
          <Route path="/contact" element={<Contact/>}/>
     </Routes>
     <Footer/>
     </BrowserRouter>
      </>
  )
}

export default App;
 
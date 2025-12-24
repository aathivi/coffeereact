import React from 'react'
import Header from './Pages/Header'
import Home from './Pages/Home'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Flavours from './Pages/Flavours'
import Manufacture from './Pages/Manufacture'
import Price from './Pages/Price'
import Reg from './Pages/Login/Reg'



const App = () => {

  return (
   <>
   <Router>
   <Header/>
   <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/contact' element={<Contact/>}></Route>
    <Route path='/flavours' element={<Flavours/>}></Route>
    <Route path='/manufactures' element={<Manufacture/>}></Route>
    <Route path='/price' element={<Price/>}></Route>
    <Route path='/login' element={ <Reg/> }></Route>

   </Routes>
    </Router>
   
   </>
  )
}

export default App
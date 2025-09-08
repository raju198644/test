import React from 'react'
import Login from './Authentication/Login/Login'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Login1 from './Authentication/Login1/Login1'
import './App.css'
import Home from './Pages/Home/Home'
import Book from './Pages/Book/Book'
import Dynamic from './Pages/Dynamic/Dynamic'
import Payment from './Pages/Payment/Payment'
const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/login' element={<Login/>}/>
          <Route path='/' element={<Login1/>} />
          <Route path='/Home' element={<Home/>}/>
          <Route path='/Book' element={<Book/>}/>
          <Route path='/Book/:id' element={<Dynamic/>}/>
          <Route path='/Payment' element={<Payment/>}/>
        </Routes>
      </Router>
      
    </div>
  )
}

export default App

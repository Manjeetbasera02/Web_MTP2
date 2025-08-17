
import './App.css'
import Header from './components/Header/Header'
import Question1 from './components/Questions/Question1/Question1'
import Question2 from './components/Questions/Question2/Question2'
import Question3 from './components/Questions/Question3/Question3'
import Question4 from './components/Questions/Question4/Question4'
import Question5 from './components/Questions/Question5/Question5'
import Question7 from './components/Questions/Question7/Question7'
import Home from './components/Home/Home'

import axios from 'axios'

import { BrowserRouter, Routes, Route } from "react-router-dom";

axios. defaults. baseURL = 'http://localhost:3000';
axios.defaults.withCredentials = true;


function App() {
  
  return (
    <BrowserRouter>
    
    <Header />
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/question1' element={<Question1/>}></Route>
      <Route path='/question2' element={<Question2/>}></Route>
      <Route path='/question3' element={<Question3/>}></Route>
      <Route path='/question4' element={<Question4/>}></Route>
      <Route path='/question5' element={<Question5/>}></Route>
      <Route path='/question7' element={<Question7/>}></Route>
    </Routes>
    
    </BrowserRouter>
    
  )
}

export default App

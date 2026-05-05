import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import Register from './pages/components/Registration.jsx'
import Login from './pages/components/Login.jsx'
import Home from './pages/Home'
const App = () => {
  return (
<BrowserRouter>
<Routes>
  <Route     path="/" element={<Home/>} />
<Route     path="/register" element={<Register/>} />
<Route     path="/login" element={<Login/>} />
  </Routes>



</BrowserRouter>
  )
}

export default App
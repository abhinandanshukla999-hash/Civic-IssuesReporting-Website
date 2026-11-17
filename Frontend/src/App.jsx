
import React from 'react'
import Login from './Components/Login'
import Nav from './Components/Nav'
import About from './Components/About';
import CreateAccount from './Components/CreateAccount';
import { BrowserRouter,Routes,Route } from 'react-router-dom';

function App() {
  return (
   
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Nav/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/CreateAccount' element={<CreateAccount/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 

import React from 'react'
import Spinner from './Components/Spinner';
import Login from './Components/Login'
import Nav from './Components/Nav'
import Report from './Components/Report';
import Home from './Components/Home';
import About from './Components/About';
import Error from './Components/Error'
import CreateAccount from './Components/CreateAccount';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (

    <BrowserRouter>
      <Routes>
         
        <Route path='/' element={<CreateAccount />} />
        <Route path='/login' element={<Login />} />
        <Route path='/Login/Spinner' element={<Spinner/>}/>

        {/* <Route element={<ProtectedRoute />}> */}

          <Route path='/about' element={<About />} />

          <Route path='/home' element={<Home />} />
          <Route path='/report' element={<Report />} />
          <Route path='*' element={<Error/>}/>
        {/* </Route> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

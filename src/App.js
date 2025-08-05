import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './comp/header';
import Footer from './comp/footer';
import Home from './pages/home';
import About from './pages/about';
import Contact from './pages/contact';
import Country from './pages/country';
import Service from './pages/service';
import Register from './pages/register';
import Login from './pages/login';
import Forgot from './pages/forgot';
import Add from './pages/add';
import Dash from './pages/dashboard'
import Change from './pages/change';
function App() {
  return (
    <Router>
  <Header/>
<Routes>
  <Route exact path='/' element={<Home/>} />
  <Route exact path='/about' element={<About/>} />
  <Route exact path='/contact' element={<Contact/>} />
  <Route exact path='/service' element={<Service/>} />
<Route exact path='/country' element={<Country/>} />
<Route exact path='/register' element={<Register/>} />
<Route exact path='/login' element={<Login/>} />
<Route exact path='/forgot' element={<Forgot/>} />
<Route exact path='/add' element={<Add/>} />
<Route exact path='/change' element={<Change/>} />
<Route exact path='/dashboard' element={<Dash/>} />
</Routes>
<Footer/>
</Router>
  );
}

export default App;

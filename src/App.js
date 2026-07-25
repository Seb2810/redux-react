
import './App.css';
import {  Routes, Route } from "react-router-dom";
import { BrowserRouter } from 'react-router-dom';
import Navbar from "./compnents/Navbar";
import Home from "./compnents/Home";
import Single from "./compnents/Single";
import Welcome from "./compnents/Welcom";
import Searchbar from "./compnents/Searchbar"
import Create from "./compnents/Create"
import Update from "./compnents/update"
import Connected from "./compnents/ConnectPersist"

function App() {
  return (
    <BrowserRouter>
        <Navbar />
        <Searchbar/>
        <Connected/>
    <Routes>
         <Route path='/' element={<Welcome/>} />
         <Route path='/all' element={<Home/>} />
         <Route path='/add' element={<Create/>} />
         <Route path='/single/:name' element={<Single/>} />
         <Route path='/update/:id' element={<Update/>} />
       </Routes>
       </BrowserRouter>
  );
}

export default App;

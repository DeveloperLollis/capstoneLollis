
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from "react";
import Navbar from "./components/Navbar/Navbar"
import Error from "./components/Pages/Error/Error"
import List from "./components/Pages/List/List"
import Home from "./components/Pages/Home/Home"
import PendingList from "./components/Pages/PendingList/PendingList"
import Vacation from "./components/Pages/Vacation/Vacations"
import LoginForm from './components/Pages/LoginForm/LoginForm';
import Cabin from './components/Pages/Cabin/Cabin'
import Skiing from './components/Pages/Skiing/Skiing';
import Europe from './components/Pages/Europe/Europe';
function App() {


  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/vacation' element={<Vacation />} />
          <Route path='/login' element={<LoginForm />} />
          <Route path='/list' element={<List />} />
          <Route path='/pendingList' element={<PendingList />} />
          <Route path='/cabin' element={<Cabin />} />
          <Route path='/skiing' element={<Skiing />} />
          <Route path='/europe' element={<Europe />} />
          <Route path='*' element={<Error />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PetListing from './pages/PetListing';
import PetDetails from './pages/PetDetails';
import ContactUs from './pages/ContactUs';
import Blog from './pages/Blog';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddPet from './pages/AddPet';
import MyPetRequests from './pages/MyPetRequests';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pet-listing" element={<PetListing />} />
          <Route path="/pet/:id" element={<PetDetails />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-pet" element={<AddPet />} />
          <Route path="/my-pet-requests" element={<MyPetRequests />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
